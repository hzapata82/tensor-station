import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/db";
import { isDuplicate, UserError } from "@/lib/errors";
import { decimal, id, isoDate, money, optional, optionalText, paymentMethod, requiredText } from "@/lib/schemas";
import { localDate, toInstant } from "@/lib/time";
import { resolveClient } from "./business";
import { loadCostSheet } from "./costing";

type Decimal = Prisma.Decimal;
type Tx = Prisma.TransactionClient;
type BusinessRef = { id: string; timezone: string };

const zero = new Prisma.Decimal(0);
const sum = (values: Decimal[]) => values.reduce((total, v) => total.plus(v), zero);

// ─── Registro ──────────────────────────────────────────────────

const saleDate = isoDate.optional();

/** El instante de una operación: ahora si es de hoy, o el mediodía del día indicado. */
function instantOf(date: string | undefined, timezone: string) {
  const now = new Date();
  const today = localDate(now, timezone);
  if (!date || date === today) return now;
  if (date > today) throw new UserError("La fecha no puede ser futura");
  return toInstant(date, 12 * 60, timezone);
}

export const saleInput = z.object({
  lines: z
    .array(z.object({ itemId: z.uuid("Elige qué vendiste en cada renglón, o quita el renglón"), quantity: decimal("la cantidad", { exclusive: true, max: 1e6 }), unitPrice: money("el precio") }))
    .min(1, "Agrega al menos un producto o servicio")
    .max(100, "La venta tiene demasiados renglones"),
  clientId: optional(id),
  name: optionalText, // cliente nuevo
  phone: optionalText,
  bookingId: optional(id),
  date: saleDate,
  notes: optionalText,
  paid: optional(money("el monto cobrado")), // vacío = se pagó completo
  method: paymentMethod,
});

/** Registra una venta. Precio, IVA y costos quedan congelados: los cambios posteriores no la alteran. */
export async function createSale(business: BusinessRef, input: z.input<typeof saleInput>) {
  const businessId = business.id;
  const { lines, bookingId, date, notes, paid, method, ...person } = saleInput.parse(input);
  const soldAt = instantOf(date, business.timezone);
  const total = sum(lines.map((l) => new Prisma.Decimal(l.unitPrice).times(l.quantity).toDecimalPlaces(2)));
  if (paid && total.lt(paid)) throw new UserError("El cobro no puede ser mayor que el total");

  try {
    return await prisma.$transaction(async (tx) => {
      const booking = bookingId ? await tx.booking.findFirst({ where: { id: bookingId, businessId, status: { in: ["CONFIRMED", "COMPLETED"] } } }) : null;
      if (bookingId && !booking) throw new UserError("Esa cita no está disponible para registrar una venta");

      const items = await tx.item.findMany({
        where: {
          businessId,
          id: { in: lines.map((l) => l.itemId) },
          kind: { in: ["PRODUCT", "SERVICE"] },
          // El servicio de una cita se puede cobrar aunque ya no se ofrezca.
          OR: [{ isActive: true, deletedAt: null }, { id: booking?.itemId ?? "" }],
        },
      });
      const { ivaPct } = await tx.business.findUniqueOrThrow({ where: { id: businessId }, select: { ivaPct: true } });
      const client = await resolveClient(tx, businessId, person);
      const sale = await tx.sale.create({ data: { businessId, clientId: client?.id ?? null, bookingId, notes, soldAt } });
      const costOf = await loadCostSheet(tx, businessId);
      for (const line of lines) {
        const item = items.find((i) => i.id === line.itemId);
        if (!item) throw new UserError("Alguno de los productos o servicios ya no está a la venta");
        const { unitCost, parts } = costOf(item.id, new Prisma.Decimal(line.quantity));
        const { id: saleLineId } = await tx.saleLine.create({ data: { ...line, businessId, saleId: sale.id, unitCost, ivaPct: item.chargesIva ? ivaPct : 0 } });
        await tx.saleLineCost.createMany({ data: parts.map((p) => ({ ...p, businessId, saleLineId })) });
      }
      if (booking) await tx.booking.update({ where: { id: booking.id }, data: { status: "COMPLETED" } });
      const amount = paid ?? total.toFixed(2);
      if (Number(amount) > 0) await tx.payment.create({ data: { businessId, saleId: sale.id, amount, method, paidAt: soldAt } });
      return sale;
    });
  } catch (error) {
    if (bookingId && isDuplicate(error)) throw new UserError("Esa cita ya tiene una venta registrada");
    throw error;
  }
}

/** Bloquea la venta mientras se cambia: así dos cobros simultáneos no superan el saldo. */
async function lockSale(tx: Tx, businessId: string, saleId: string) {
  await tx.$queryRaw`SELECT id FROM sales WHERE id = ${saleId} FOR UPDATE`;
  const sale = await tx.sale.findFirst({ where: { id: saleId, businessId }, include: { lines: true, payments: true } });
  if (!sale) throw new UserError("No encontramos esa venta");
  if (sale.cancelledAt) throw new UserError("Esa venta está cancelada");
  return sale;
}

export const paymentInput = z.object({ amount: money("el monto", true), method: paymentMethod });

export async function addPayment(businessId: string, saleId: string, input: z.input<typeof paymentInput>) {
  const data = paymentInput.parse(input);
  await prisma.$transaction(async (tx) => {
    const sale = await lockSale(tx, businessId, saleId);
    if (totals(sale).balance.lt(data.amount)) throw new UserError("El cobro no puede ser mayor que el saldo");
    await tx.payment.create({ data: { ...data, businessId, saleId } });
  });
}

/** Una venta cancelada se conserva a la vista, pero sale de todos los totales. Su cita queda libre para otra venta. */
export async function cancelSale(businessId: string, saleId: string) {
  await prisma.$transaction(async (tx) => {
    await lockSale(tx, businessId, saleId);
    await tx.sale.update({ where: { id: saleId }, data: { cancelledAt: new Date(), bookingId: null } });
  });
}

/** Completa con los costos de hoy las líneas que no tenían. Las que ya tenían costo no cambian. */
export async function fillMissingCosts(businessId: string, saleId: string) {
  await prisma.$transaction(async (tx) => {
    const sale = await lockSale(tx, businessId, saleId);
    const costOf = await loadCostSheet(tx, businessId);
    for (const line of sale.lines.filter((l) => l.unitCost === null)) {
      const { unitCost, parts } = costOf(line.itemId, line.quantity);
      await tx.saleLineCost.deleteMany({ where: { businessId, saleLineId: line.id } });
      await tx.saleLineCost.createMany({ data: parts.map((p) => ({ ...p, businessId, saleLineId: line.id })) });
      await tx.saleLine.update({ where: { id: line.id }, data: { unitCost } });
    }
  });
}

export const expenseInput = z.object({
  kind: z.enum(["FIXED", "INPUT"], "Selecciona el tipo de gasto"),
  concept: requiredText("el concepto"),
  amount: money("el monto", true),
  date: isoDate,
});

export async function createExpense(business: BusinessRef, input: z.input<typeof expenseInput>) {
  const { date, ...data } = expenseInput.parse(input);
  return prisma.expense.create({ data: { ...data, businessId: business.id, spentAt: toInstant(date, 12 * 60, business.timezone) } });
}

export const saleExpenseInput = z.object({ concept: requiredText("el concepto"), amount: money("el monto", true) });

/** Gasto propio de una venta, como un envío o una comisión. Cuenta en la fecha de la venta, junto a su ingreso. */
export async function addSaleExpense(businessId: string, saleId: string, input: z.input<typeof saleExpenseInput>) {
  const data = saleExpenseInput.parse(input);
  await prisma.$transaction(async (tx) => {
    const sale = await lockSale(tx, businessId, saleId);
    await tx.expense.create({ data: { ...data, businessId, saleId, kind: "SALE", spentAt: sale.soldAt } });
  });
}

export async function deleteSaleExpense(businessId: string, saleId: string, expenseId: string) {
  await prisma.$transaction(async (tx) => {
    await lockSale(tx, businessId, saleId);
    const { count } = await tx.expense.deleteMany({ where: { id: expenseId, businessId, saleId } });
    if (!count) throw new UserError("No encontramos ese gasto");
  });
}

// ─── Consulta ──────────────────────────────────────────────────

interface LineAmounts {
  quantity: Decimal;
  unitPrice: Decimal;
  unitCost: Decimal | null;
  ivaPct: Decimal;
}

/** Lo que deja una línea. Sin costo conocido, costo y ganancia son null. */
export function lineTotals(line: LineAmounts) {
  const total = line.unitPrice.times(line.quantity).toDecimalPlaces(2);
  const iva = total.minus(total.div(line.ivaPct.div(100).plus(1))).toDecimalPlaces(2);
  const cost = line.unitCost && line.unitCost.times(line.quantity).toDecimalPlaces(2);
  return { total, iva, cost, profit: cost && total.minus(iva).minus(cost) };
}

const totals = (sale: { lines: LineAmounts[]; payments: { amount: Decimal }[] }) => {
  const total = sum(sale.lines.map((l) => lineTotals(l).total));
  const paid = sum(sale.payments.map((p) => p.amount));
  return { total, paid, balance: total.minus(paid) };
};

const withDetail = { client: true, payments: { orderBy: { paidAt: "asc" } }, expenses: { orderBy: { createdAt: "asc" } }, lines: { include: { item: true } } } satisfies Prisma.SaleInclude;
type SaleWithDetail = Prisma.SaleGetPayload<{ include: typeof withDetail }>;

/** Los números de una venta. Si falta algún costo, costo y ganancia son null. */
function summarize<T extends SaleWithDetail>(sale: T) {
  const lines = sale.lines.map(lineTotals);
  const iva = sum(lines.map((l) => l.iva));
  const extra = sum(sale.expenses.map((e) => e.amount));
  const cost = lines.every((l) => l.cost) ? sum(lines.map((l) => l.cost!)) : null;
  const { total, paid, balance } = totals(sale);
  return { ...sale, total, paid, balance, iva, extra, cost, profit: cost && total.minus(iva).minus(cost).minus(extra) };
}

export type SaleSummary = ReturnType<typeof summarize<SaleWithDetail>>;

export interface SaleFilter {
  range?: { gte: Date; lt: Date };
  kind?: "PRODUCT" | "SERVICE";
  clientId?: string;
  /** Solo las que tienen saldo pendiente. */
  unpaid?: boolean;
}

/** Ventas, de la más reciente a la más antigua. Incluye las canceladas, para poder consultarlas. */
export async function listSales(businessId: string, { range, kind, clientId, unpaid }: SaleFilter, take?: number): Promise<SaleSummary[]> {
  const sales = await prisma.sale.findMany({
    where: { businessId, soldAt: range, clientId, ...(unpaid && { cancelledAt: null }), ...(kind && { lines: { some: { item: { kind } } } }) },
    include: withDetail,
    orderBy: [{ soldAt: "desc" }, { createdAt: "desc" }],
    take,
  });
  const list = sales.map(summarize);
  return unpaid ? list.filter((s) => s.balance.gt(0)) : list;
}

/** Cuánto ha comprado y cuánto debe cada cliente. */
export async function clientTotals(businessId: string, clientIds: string[]) {
  const sales = await prisma.sale.findMany({ where: { businessId, clientId: { in: clientIds }, cancelledAt: null }, select: { clientId: true, lines: true, payments: true } });
  const result = new Map<string, { total: Decimal; balance: Decimal }>();
  for (const sale of sales) {
    const { total, balance } = totals(sale);
    const known = result.get(sale.clientId!);
    result.set(sale.clientId!, { total: total.plus(known?.total ?? 0), balance: balance.plus(known?.balance ?? 0) });
  }
  return result;
}

export async function getSale(businessId: string, saleId: string) {
  const sale = await prisma.sale.findFirst({
    where: { id: saleId, businessId },
    include: { ...withDetail, booking: true, lines: { include: { item: true, costs: true } } },
  });
  return sale && summarize(sale);
}

/**
 * Dos lecturas del mismo periodo. Utilidad: ventas sin IVA, menos su costo, menos los gastos de
 * cada venta y los fijos. Caja: cobros menos todo lo pagado. No se mezclan, para no restar un
 * insumo al comprarlo y otra vez al usarlo.
 */
export async function getReport(businessId: string, range: { gte: Date; lt: Date }) {
  const valid = { cancelledAt: null };
  const [sales, payments, expenses, all] = await Promise.all([
    prisma.sale.findMany({ where: { businessId, soldAt: range, ...valid }, select: { lines: { include: { item: true } } } }),
    prisma.payment.aggregate({ where: { businessId, paidAt: range, sale: valid }, _sum: { amount: true } }),
    prisma.expense.findMany({ where: { businessId, spentAt: range, OR: [{ saleId: null }, { sale: valid }] }, orderBy: { spentAt: "desc" } }),
    prisma.sale.findMany({ where: { businessId, ...valid }, select: { lines: true, payments: true } }),
  ]);

  const lines = sales.flatMap((s) => s.lines);
  const amounts = lines.map(lineTotals);
  const byItem = new Map<string, { id: string; name: string; quantity: Decimal; revenue: Decimal }>();
  lines.forEach((line, i) => {
    const entry = byItem.get(line.itemId) ?? { id: line.itemId, name: line.item.name, quantity: zero, revenue: zero };
    byItem.set(line.itemId, { ...entry, quantity: entry.quantity.plus(line.quantity), revenue: entry.revenue.plus(amounts[i].total) });
  });
  const revenue = sum(amounts.map((a) => a.total));
  const iva = sum(amounts.map((a) => a.iva));
  const recipeCost = sum(amounts.map((a) => a.cost ?? zero));
  const spent = (kind: string) => sum(expenses.filter((e) => e.kind === kind).map((e) => e.amount));
  const saleExpenses = spent("SALE");
  const fixed = spent("FIXED");
  const cashIn = payments._sum.amount ?? zero;
  const cashOut = sum(expenses.map((e) => e.amount));
  return {
    revenue,
    iva,
    recipeCost,
    missingCost: amounts.filter((a) => a.cost === null).length,
    saleExpenses,
    fixed,
    profit: revenue.minus(iva).minus(recipeCost).minus(saleExpenses).minus(fixed),
    cashIn,
    cashOut,
    cash: cashIn.minus(cashOut),
    receivable: sum(all.map((sale) => totals(sale).balance)),
    byItem: [...byItem.values()].sort((a, b) => b.revenue.comparedTo(a.revenue)),
    expenses,
  };
}
