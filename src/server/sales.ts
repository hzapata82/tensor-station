import { z } from "zod";
import { Prisma, type PaymentMethod } from "@/generated/prisma/client";
import { prisma } from "@/lib/db";
import { UserError } from "@/lib/errors";
import { decimal, id, isoDate, money, optional, paymentMethod, requiredText } from "@/lib/schemas";
import { toInstant } from "@/lib/time";
import { loadCosts } from "./costing";

interface NewSale {
  clientId: string | null;
  bookingId?: string;
  itemId: string;
  quantity: string;
  unitPrice: Prisma.Decimal;
  paid: string;
  method: PaymentMethod;
}

/** Congela precio y costo del momento: los cambios posteriores no alteran esta venta. */
export async function recordSale(tx: Prisma.TransactionClient, businessId: string, sale: NewSale) {
  const total = sale.unitPrice.times(sale.quantity).toDecimalPlaces(2);
  if (total.lt(sale.paid)) throw new UserError("El cobro no puede ser mayor que el total");
  const costs = await loadCosts(tx, businessId);
  const { chargesIva, business } = await tx.item.findFirstOrThrow({ where: { id: sale.itemId, businessId }, select: { chargesIva: true, business: { select: { ivaPct: true } } } });
  const created = await tx.sale.create({ data: { businessId, clientId: sale.clientId, bookingId: sale.bookingId } });
  await tx.saleLine.create({
    data: {
      businessId,
      saleId: created.id,
      itemId: sale.itemId,
      quantity: sale.quantity,
      unitPrice: sale.unitPrice,
      unitCost: costs.get(sale.itemId) ?? null,
      ivaPct: chargesIva ? business.ivaPct : 0,
    },
  });
  if (Number(sale.paid) > 0)
    await tx.payment.create({ data: { businessId, saleId: created.id, amount: sale.paid, method: sale.method } });
  return created;
}

export const saleInput = z.object({
  itemId: id,
  clientId: optional(id),
  quantity: decimal("la cantidad", { exclusive: true, max: 1e6 }),
  paid: optional(money("el monto cobrado")),
  method: paymentMethod,
});

/** Venta directa, sin cita. */
export async function createSale(businessId: string, input: z.input<typeof saleInput>) {
  const data = saleInput.parse(input);
  return prisma.$transaction(async (tx) => {
    const item = await tx.item.findFirst({ where: { id: data.itemId, businessId, isActive: true, deletedAt: null, kind: { in: ["PRODUCT", "SERVICE"] } } });
    if (!item?.price) throw new UserError("Ese concepto no está a la venta");
    if (data.clientId && !(await tx.client.findFirst({ where: { id: data.clientId, businessId } })))
      throw new UserError("No encontramos ese cliente");
    return recordSale(tx, businessId, {
      ...data,
      unitPrice: item.price,
      paid: data.paid ?? item.price.times(data.quantity).toFixed(2),
    });
  });
}

const totals = (sale: { lines: { quantity: Prisma.Decimal; unitPrice: Prisma.Decimal }[]; payments: { amount: Prisma.Decimal }[] }) => {
  const total = sale.lines.reduce((s, l) => s.plus(l.unitPrice.times(l.quantity).toDecimalPlaces(2)), new Prisma.Decimal(0));
  const paid = sale.payments.reduce((s, p) => s.plus(p.amount), new Prisma.Decimal(0));
  return { total, paid, balance: total.minus(paid) };
};

export const paymentInput = z.object({ amount: money("el monto", true), method: paymentMethod });

export async function addPayment(businessId: string, saleId: string, input: z.input<typeof paymentInput>) {
  const data = paymentInput.parse(input);
  await prisma.$transaction(async (tx) => {
    // Bloquea la venta para que dos cobros simultáneos no superen el saldo.
    await tx.$queryRaw`SELECT id FROM sales WHERE id = ${saleId} FOR UPDATE`;
    const sale = await tx.sale.findFirst({ where: { id: saleId, businessId }, include: { lines: true, payments: true } });
    if (!sale) throw new UserError("No encontramos esa venta");
    if (totals(sale).balance.lt(data.amount)) throw new UserError("El cobro no puede ser mayor que el saldo");
    await tx.payment.create({ data: { ...data, businessId, saleId } });
  });
}

export const expenseInput = z.object({
  kind: z.enum(["FIXED", "INPUT"], "Selecciona el tipo de gasto"),
  concept: requiredText("el concepto"),
  amount: money("el monto", true),
  date: isoDate,
});

export async function createExpense(business: { id: string; timezone: string }, input: z.input<typeof expenseInput>) {
  const { date, ...data } = expenseInput.parse(input);
  return prisma.expense.create({ data: { ...data, businessId: business.id, spentAt: toInstant(date, 12 * 60, business.timezone) } });
}

/**
 * Dos lecturas del mismo periodo. Utilidad: ventas sin IVA, menos costo de receta, menos gastos
 * fijos. Caja: cobros menos todo lo pagado. No se mezclan, para no restar un insumo al
 * comprarlo y otra vez al usarlo.
 */
export async function getReport(businessId: string, range: { gte: Date; lt: Date }) {
  const [sales, payments, expenses, all] = await Promise.all([
    prisma.sale.findMany({
      where: { businessId, soldAt: range },
      include: { client: true, payments: true, lines: { include: { item: true } } },
      orderBy: { soldAt: "desc" },
    }),
    prisma.payment.aggregate({ where: { businessId, paidAt: range }, _sum: { amount: true } }),
    prisma.expense.findMany({ where: { businessId, spentAt: range }, orderBy: { spentAt: "desc" } }),
    prisma.sale.findMany({ where: { businessId }, select: { lines: true, payments: true } }),
  ]);

  const zero = new Prisma.Decimal(0);
  const byItem = new Map<string, { name: string; quantity: Prisma.Decimal; revenue: Prisma.Decimal }>();
  let revenue = zero;
  let iva = zero;
  let recipeCost = zero;
  let missingCost = 0;
  for (const line of sales.flatMap((s) => s.lines)) {
    const amount = line.unitPrice.times(line.quantity).toDecimalPlaces(2);
    revenue = revenue.plus(amount);
    iva = iva.plus(amount.minus(amount.div(line.ivaPct.div(100).plus(1))).toDecimalPlaces(2));
    if (line.unitCost) recipeCost = recipeCost.plus(line.unitCost.times(line.quantity));
    else missingCost++;
    const entry = byItem.get(line.itemId) ?? { name: line.item.name, quantity: zero, revenue: zero };
    byItem.set(line.itemId, { ...entry, quantity: entry.quantity.plus(line.quantity), revenue: entry.revenue.plus(amount) });
  }
  const sum = (list: typeof expenses) => list.reduce((s, e) => s.plus(e.amount), zero);
  const fixed = sum(expenses.filter((e) => e.kind === "FIXED"));
  const cashIn = payments._sum.amount ?? zero;
  const cashOut = sum(expenses);
  return {
    revenue,
    iva,
    recipeCost,
    missingCost,
    fixed,
    profit: revenue.minus(iva).minus(recipeCost).minus(fixed),
    cashIn,
    cashOut,
    cash: cashIn.minus(cashOut),
    receivable: all.reduce((s, sale) => s.plus(totals(sale).balance), zero),
    byItem: [...byItem.values()].sort((a, b) => b.revenue.comparedTo(a.revenue)),
    sales: sales.map((s) => ({ ...s, ...totals(s) })),
    expenses,
  };
}
