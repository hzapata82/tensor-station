import { randomUUID } from "node:crypto";
import { prisma } from "@/lib/db";
import { createBusiness, saveSchedule } from "@/server/business";
import { saveProduct, saveSupply } from "@/server/catalog";
import { loadCosts } from "@/server/costing";
import { createSale } from "@/server/sales";
import { listUnits, saveUnit } from "@/server/units";

/** Cada prueba crea su propio negocio, así que pueden correr a la vez. */
export async function newBusiness(name = "Negocio", timezone = "America/Mexico_City") {
  const user = await prisma.user.create({ data: { id: randomUUID(), name: "Dueña", email: `${randomUUID()}@prueba.test` } });
  const business = await createBusiness(user.id, { name: `${name} ${user.id.slice(0, 8)}`, timezone });
  await saveSchedule(
    business.id,
    [0, 1, 2, 3, 4, 5, 6].map((dayOfWeek) => ({ dayOfWeek, opens: "09:00", closes: "18:00", breakStart: "13:00", breakEnd: "14:00" })),
  );
  return business;
}

type Kind = "MATERIAL" | "LABOR" | "EQUIPMENT" | "PRODUCT" | "SERVICE";

/** Unidad por su abreviatura; la crea si el negocio no la tiene. */
export async function unit(businessId: string, symbol: string) {
  const find = async () => (await listUnits(businessId)).find((u) => u.symbol === symbol)?.id;
  return (await find()) ?? (await saveUnit(businessId, null, { name: symbol, symbol }), (await find())!);
}

export async function input(businessId: string, kind: Kind, name: string, symbol: string, cost = "") {
  const unitId = await unit(businessId, symbol);
  if (kind === "PRODUCT" || kind === "SERVICE") return (await saveProduct(businessId, null, product({ kind, name, unitId, ...(cost && { costSource: "DIRECT", amount: cost }) }))).id;
  return (await saveSupply(businessId, null, { kind, name, unitId, amount: cost, quantity: "1" })).id;
}

type ProductInput = Parameters<typeof saveProduct>[2];

export const product = (values: Partial<ProductInput> & { name: string }): ProductInput => ({
  kind: "PRODUCT",
  costSource: "RECIPE",
  yieldQty: "1",
  lines: [],
  chargesIva: false,
  considersIsr: false,
  isActive: true,
  ...values,
});

export const sellable = async (businessId: string, kind: "PRODUCT" | "SERVICE", name: string, price: string, durationMinutes = "") =>
  (await saveProduct(businessId, null, product({ kind, name, price, durationMinutes, unitId: await unit(businessId, "pza") }))).id;

/** Cambia la receta y conserva lo demás. Cada línea usa la unidad del insumo, salvo que se indique otra. */
export async function recipe(businessId: string, itemId: string, yieldQty: string, lines: [id: string, quantity: string, wastePct?: string, symbol?: string][]) {
  const item = await prisma.item.findUniqueOrThrow({ where: { id: itemId } });
  const used = await prisma.item.findMany({ where: { id: { in: lines.map(([id]) => id) } } });
  await saveProduct(
    businessId,
    itemId,
    product({
      kind: item.kind as "PRODUCT" | "SERVICE",
      name: item.name,
      unitId: item.unitId,
      price: item.price?.toString(),
      durationMinutes: item.durationMinutes?.toString(),
      yieldQty,
      lines: await Promise.all(
        lines.map(async ([id, quantity, wastePct = "0", symbol]) => ({
          itemId: id,
          quantity,
          wastePct,
          unitId: symbol ? await unit(businessId, symbol) : used.find((u) => u.id === id)?.unitId,
        })),
      ),
    }),
  );
}

export const costOf = async (businessId: string, itemId: string) => (await loadCosts(prisma, businessId)).get(itemId) ?? null;

type SaleInput = Parameters<typeof createSale>[1];

/** Venta de un solo concepto a su precio de lista. */
export async function sell(business: { id: string; timezone: string }, itemId: string, quantity = "1", values: Partial<SaleInput> = {}) {
  const item = await prisma.item.findUniqueOrThrow({ where: { id: itemId } });
  return createSale(business, { lines: [{ itemId, quantity, unitPrice: item.price!.toString() }], method: "CASH", ...values });
}
