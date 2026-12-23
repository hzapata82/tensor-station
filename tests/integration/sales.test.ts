import { describe, expect, it } from "vitest";
import { prisma } from "@/lib/db";
import { addDays, dayRange, localDate } from "@/lib/time";
import { bookPublic, completeBooking } from "@/server/booking";
import { saveProduct, saveSupply } from "@/server/catalog";
import { addPayment, createExpense, createSale, getReport } from "@/server/sales";
import { input, newBusiness, product, recipe, sellable, unit } from "../helpers";

const today = localDate(new Date(), "America/Mexico_City");
const range = dayRange(today, today, "America/Mexico_City");

async function setup() {
  const b = await newBusiness();
  const crema = await input(b.id, "MATERIAL", "Crema", "ml", "2");
  const facial = await sellable(b.id, "SERVICE", "Facial", "600", "60");
  await recipe(b.id, facial, "1", [[crema, "50"]]);
  return { b, crema, facial };
}

describe("de la reserva al ingreso", () => {
  it("completar una cita registra venta, costo y cobro una sola vez", async () => {
    const { b, crema, facial } = await setup();
    const booking = await bookPublic(b, { itemId: facial, date: addDays(today, 5), time: "10:00", name: "Ana", email: "ana@prueba.test", phone: "1" });
    const results = await Promise.allSettled([1, 2].map(() => completeBooking(b.id, booking.id, { paid: "200", method: "CASH" })));
    expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1);

    // Un cambio posterior de costo no altera lo vendido.
    await saveSupply(b.id, crema, { kind: "MATERIAL", name: "Crema", unitId: await unit(b.id, "ml"), amount: "9", quantity: "1" });
    const report = await getReport(b.id, range);
    expect([report.revenue, report.recipeCost, report.profit, report.cashIn, report.receivable].map(Number)).toEqual([600, 100, 500, 200, 400]);
  });

  it("no permite cobrar de más, ni con dos cobros simultáneos", async () => {
    const { b, facial } = await setup();
    await expect(createSale(b.id, { itemId: facial, quantity: "1", paid: "601", method: "CASH" })).rejects.toThrow("mayor");
    const sale = await createSale(b.id, { itemId: facial, quantity: "1", paid: "0", method: "CASH" });
    const results = await Promise.allSettled([1, 2].map(() => addPayment(b.id, sale.id, { amount: "400", method: "CARD" })));
    expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1);
  });
});

it("comprar un insumo afecta la caja, no la utilidad; la renta afecta ambas", async () => {
  const { b, facial } = await setup();
  await createSale(b.id, { itemId: facial, quantity: "1", method: "CASH" });
  await createExpense(b, { kind: "INPUT", concept: "Crema", amount: "1000", date: today });
  await createExpense(b, { kind: "FIXED", concept: "Renta", amount: "300", date: today });
  const report = await getReport(b.id, range);
  expect(Number(report.profit)).toBe(200); // 600 - 100 - 300
  expect(Number(report.cash)).toBe(-700); // 600 - 1300
});

it("avisa cuando una venta no tiene costo completo", async () => {
  const b = await newBusiness();
  const p = await sellable(b.id, "PRODUCT", "Sin receta", "50");
  await createSale(b.id, { itemId: p, quantity: "2", method: "CASH" });
  const report = await getReport(b.id, range);
  expect(report.missingCost).toBe(1);
  expect((await prisma.saleLine.findFirstOrThrow({ where: { businessId: b.id } })).unitCost).toBeNull();
});

it("el IVA incluido en el precio no cuenta como ganancia, y queda congelado en la venta", async () => {
  const b = await newBusiness();
  const values = product({ name: "Con IVA", unitId: await unit(b.id, "pza"), price: "116", chargesIva: true, costSource: "DIRECT", amount: "40" });
  const item = await saveProduct(b.id, null, values);
  await createSale(b.id, { itemId: item.id, quantity: "1", method: "CASH" });
  await saveProduct(b.id, item.id, { ...values, chargesIva: false });
  const report = await getReport(b.id, range);
  expect([report.revenue, report.iva, report.profit].map(Number)).toEqual([116, 16, 60]);
});
