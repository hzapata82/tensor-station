import { randomUUID } from "node:crypto";
import { prisma } from "@/lib/db";
import { createBusiness, saveSchedule } from "@/server/business";
import { createItem, saveRecipe, setCost } from "@/server/catalog";
import { loadCosts } from "@/server/costing";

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

export async function input(businessId: string, kind: Kind, name: string, unit: string, cost?: string) {
  const item = await createItem(businessId, { kind, name, unit, price: "", durationMinutes: "" });
  if (cost) await setCost(businessId, item.id, { amount: cost });
  return item.id;
}

export const sellable = async (businessId: string, kind: Kind, name: string, price: string, durationMinutes = "") =>
  (await createItem(businessId, { kind, name, unit: "pieza", price, durationMinutes })).id;

export const recipe = (businessId: string, itemId: string, yieldQty: string, lines: [string, string, string?][]) =>
  saveRecipe(businessId, itemId, { yieldQty, lines: lines.map(([id, quantity, wastePct = "0"]) => ({ itemId: id, quantity, wastePct })) });

export const costOf = async (businessId: string, itemId: string) => (await loadCosts(prisma, businessId)).get(itemId) ?? null;
