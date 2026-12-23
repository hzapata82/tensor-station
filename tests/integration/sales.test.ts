import { describe, expect, it } from "vitest";
import { prisma } from "@/lib/db";
import { addDays, dayRange, localDate } from "@/lib/time";
import { bookPublic } from "@/server/booking";
import { saveProduct, saveSupply } from "@/server/catalog";
import { addPayment, addSaleExpense, cancelSale, createExpense, createSale, fillMissingCosts, getReport, getSale, listSales } from "@/server/sales";
import { input, newBusiness, product, recipe, sell, sellable, unit } from "../helpers";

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
  it("la venta de una cita registra venta, costo y cobro una sola vez", async () => {
    const { b, crema, facial } = await setup();
    const booking = await bookPublic(b, { itemId: facial, date: addDays(today, 5), time: "10:00", name: "Ana", email: "ana@prueba.test", phone: "1" });
    const results = await Promise.allSettled([1, 2].map(() => sell(b, facial, "1", { bookingId: booking.id, clientId: booking.clientId, paid: "200" })));
    expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1);
    expect((await prisma.booking.findUniqueOrThrow({ where: { id: booking.id } })).status).toBe("COMPLETED");

    // Un cambio posterior de costo no altera lo vendido.
    await saveSupply(b.id, crema, { kind: "MATERIAL", name: "Crema", unitId: await unit(b.id, "ml"), amount: "9", quantity: "1" });
    const report = await getReport(b.id, range);
    expect([report.revenue, report.recipeCost, report.profit, report.cashIn, report.receivable].map(Number)).toEqual([600, 100, 500, 200, 400]);
  });

  it("no permite cobrar de más, ni con dos cobros simultáneos", async () => {
    const { b, facial } = await setup();
    await expect(sell(b, facial, "1", { paid: "601" })).rejects.toThrow("mayor");
    const sale = await sell(b, facial, "1", { paid: "0" });
    const results = await Promise.allSettled([1, 2].map(() => addPayment(b.id, sale.id, { amount: "400", method: "CARD" })));
    expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1);
  });
});

it("comprar un insumo afecta la caja, no la utilidad; la renta afecta ambas", async () => {
  const { b, facial } = await setup();
  await sell(b, facial);
  await createExpense(b, { kind: "INPUT", concept: "Crema", amount: "1000", date: today });
  await createExpense(b, { kind: "FIXED", concept: "Renta", amount: "300", date: today });
  const report = await getReport(b.id, range);
  expect(Number(report.profit)).toBe(200); // 600 - 100 - 300
  expect(Number(report.cash)).toBe(-700); // 600 - 1300
});

it("avisa cuando una venta no tiene costo completo", async () => {
  const b = await newBusiness();
  const p = await sellable(b.id, "PRODUCT", "Sin receta", "50");
  await sell(b, p, "2");
  const report = await getReport(b.id, range);
  expect(report.missingCost).toBe(1);
  expect((await prisma.saleLine.findFirstOrThrow({ where: { businessId: b.id } })).unitCost).toBeNull();
});

it("el IVA incluido en el precio no cuenta como ganancia, y queda congelado en la venta", async () => {
  const b = await newBusiness();
  const values = product({ name: "Con IVA", unitId: await unit(b.id, "pza"), price: "116", chargesIva: true, costSource: "DIRECT", amount: "40" });
  const item = await saveProduct(b.id, null, values);
  await sell(b, item.id);
  await saveProduct(b.id, item.id, { ...values, chargesIva: false });
  const report = await getReport(b.id, range);
  expect([report.revenue, report.iva, report.profit].map(Number)).toEqual([116, 16, 60]);
});

describe("detalle de una venta", () => {
  it("junta productos y servicios, con el desglose de costos y los gastos propios", async () => {
    const { b, facial } = await setup();
    const caja = await input(b.id, "MATERIAL", "Caja", "pza", "5");
    const jabon = await sellable(b.id, "PRODUCT", "Jabón", "80");
    await recipe(b.id, jabon, "10", [[caja, "10"]]); // $5 cada uno
    const { id } = await createSale(b, {
      lines: [{ itemId: facial, quantity: "1", unitPrice: "550" }, { itemId: jabon, quantity: "3", unitPrice: "80" }],
      name: "Ana",
      paid: "500",
      method: "CARD",
    });
    await addSaleExpense(b.id, id, { concept: "Envío", amount: "60" });

    const sale = (await getSale(b.id, id))!;
    expect([sale.total, sale.cost, sale.extra, sale.profit, sale.balance].map(Number)).toEqual([790, 115, 60, 615, 290]);
    expect(sale.client?.name).toBe("Ana");
    const parts = sale.lines.flatMap((l) => l.costs).map((c) => [c.name, Number(c.quantity), c.unit, Number(c.unitCost)]);
    expect(parts).toEqual(expect.arrayContaining([["Crema", 50, "ml", 2], ["Caja", 3, "pza", 5]]));
    // El reporte y el detalle cuentan lo mismo.
    const report = await getReport(b.id, range);
    expect([report.profit, report.cash].map(Number)).toEqual([615, 440]);
  });

  it("expresa el costo en la unidad de la receta, y la merma aumenta la cantidad", async () => {
    const b = await newBusiness();
    const harina = await input(b.id, "MATERIAL", "Harina", "kg", "20");
    const pan = await sellable(b.id, "PRODUCT", "Pan", "30");
    await recipe(b.id, pan, "1", [[harina, "90", "10", "g"]]);
    const sale = (await getSale(b.id, (await sell(b, pan, "2")).id))!;
    const [part] = sale.lines[0].costs;
    expect([Number(part.quantity), part.unit, Number(part.unitCost), Number(sale.cost)]).toEqual([200, "g", 0.02, 4]);
  });

  it("completa solo los costos que faltaban", async () => {
    const { b, crema, facial } = await setup();
    const sinCosto = await sellable(b.id, "PRODUCT", "Kit", "100");
    const { id } = await createSale(b, { lines: [facial, sinCosto].map((itemId) => ({ itemId, quantity: "1", unitPrice: "100" })), method: "CASH" });
    expect((await getSale(b.id, id))!.profit).toBeNull();
    await saveSupply(b.id, crema, { kind: "MATERIAL", name: "Crema", unitId: await unit(b.id, "ml"), amount: "9", quantity: "1" });
    await recipe(b.id, sinCosto, "1", [[crema, "1"]]);
    await fillMissingCosts(b.id, id);
    expect((await getSale(b.id, id))!.lines.map((l) => Number(l.unitCost)).sort((x, y) => x - y)).toEqual([9, 100]);
  });

  it("una venta cancelada sale de todos los totales y libera su cita", async () => {
    const { b, facial } = await setup();
    const booking = await bookPublic(b, { itemId: facial, date: addDays(today, 5), time: "10:00", name: "Ana", email: "ana@prueba.test", phone: "1" });
    const { id } = await sell(b, facial, "1", { bookingId: booking.id, paid: "100" });
    await addSaleExpense(b.id, id, { concept: "Comisión", amount: "20" });
    await expect(sell(b, facial, "1", { bookingId: booking.id })).rejects.toThrow("ya tiene una venta");
    await cancelSale(b.id, id);
    await expect(addPayment(b.id, id, { amount: "1", method: "CASH" })).rejects.toThrow("cancelada");
    const report = await getReport(b.id, range);
    expect([report.revenue, report.profit, report.cash, report.receivable].map(Number)).toEqual([0, 0, 0, 0]);
    await sell(b, facial, "1", { bookingId: booking.id });
  });

  it("filtra por tipo, cliente y saldo, y respeta la fecha indicada", async () => {
    const { b, facial } = await setup();
    const jabon = await sellable(b.id, "PRODUCT", "Jabón", "80");
    await sell(b, facial, "1", { paid: "0", name: "Ana" });
    await sell(b, jabon, "1", { date: addDays(today, -40) });
    const names = async (filter: Parameters<typeof listSales>[1]) => (await listSales(b.id, filter)).map((s) => s.lines[0].item.name);
    expect(await names({})).toEqual(["Facial", "Jabón"]);
    expect(await names({ range })).toEqual(["Facial"]);
    expect(await names({ kind: "PRODUCT" })).toEqual(["Jabón"]);
    expect(await names({ unpaid: true })).toEqual(["Facial"]);
    await expect(sell(b, jabon, "1", { date: addDays(today, 1) })).rejects.toThrow("futura");
  });
});
