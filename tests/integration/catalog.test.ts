import { describe, expect, it } from "vitest";
import { prisma } from "@/lib/db";
import { addDays, localDate } from "@/lib/time";
import { bookPublic, completeBooking } from "@/server/booking";
import { deleteItem, moveToSupplies, saveProduct, saveSupply } from "@/server/catalog";
import { createSale } from "@/server/sales";
import { deleteUnit, listUnits, saveUnit } from "@/server/units";
import { costOf, input, newBusiness, product, recipe, sellable, unit } from "../helpers";

describe("unidades", () => {
  it("un negocio nuevo trae las comunes, y una unidad propia puede partir de otra derivada", async () => {
    const { id: b } = await newBusiness();
    expect((await listUnits(b)).map((u) => u.name)).toEqual(["Gramo", "Hora", "Kilogramo", "Litro", "Mililitro", "Minuto", "Pieza"]);
    await saveUnit(b, null, { name: "Costal", symbol: "costal", baseUnitId: await unit(b, "kg"), factor: "25" });
    const harina = await input(b, "MATERIAL", "Harina", "costal", "500");
    const pan = await sellable(b, "PRODUCT", "Pan", "30");
    await recipe(b, pan, "1", [[harina, "500", "0", "g"]]);
    expect(Number(await costOf(b, pan))).toBeCloseTo(10);
  });

  it("no admite nombres repetidos, ni con otras mayúsculas", async () => {
    const { id: b } = await newBusiness();
    await expect(saveUnit(b, null, { name: "gramo", symbol: "gr" })).rejects.toThrow("Ya tienes una unidad");
  });

  it("se renombra siempre, pero en uso no se borra ni cambia de equivalencia", async () => {
    const { id: b } = await newBusiness();
    const [kg, g, l] = await Promise.all(["kg", "g", "L"].map((s) => unit(b, s)));
    await input(b, "MATERIAL", "Harina", "kg", "20");
    await saveUnit(b, kg, { name: "Kilo", symbol: "k", baseUnitId: g, factor: "1000" });
    await expect(saveUnit(b, kg, { name: "Kilo", symbol: "k", baseUnitId: g, factor: "900" })).rejects.toThrow("Harina");
    await expect(deleteUnit(b, kg)).rejects.toThrow("Harina");
    await expect(deleteUnit(b, g)).rejects.toThrow("Kilo");
    await deleteUnit(b, l);
    await saveUnit(b, null, { name: "Litro", symbol: "lt" }); // el nombre quedó libre
  });
});

describe("insumos", () => {
  it("se guardan completos y no aceptan quedar a medias", async () => {
    const { id: b } = await newBusiness();
    const values = { kind: "MATERIAL" as const, name: "Aceite", unitId: await unit(b, "L"), amount: "90", quantity: "2" };
    await expect(saveSupply(b, null, { ...values, amount: "" })).rejects.toThrow("cuánto pagas");
    await expect(saveSupply(b, null, { ...values, unitId: "" })).rejects.toThrow("unidad");
    const { id } = await saveSupply(b, null, values);
    expect(Number(await costOf(b, id))).toBe(45);
    await saveSupply(b, id, { ...values, name: "Aceite de oliva" });
    expect(await prisma.itemCost.count({ where: { itemId: id } })).toBe(1); // el costo no cambió
  });

  it("al corregir la unidad, las recetas toman la nueva solo si no se convierten", async () => {
    const { id: b } = await newBusiness();
    const caja = await input(b, "MATERIAL", "Caja", "g", "3");
    const pan = await sellable(b, "PRODUCT", "Pan", "30");
    await recipe(b, pan, "1", [[caja, "2"]]);
    const edit = async (symbol: string, amount: string) => saveSupply(b, caja, { kind: "MATERIAL", name: "Caja", unitId: await unit(b, symbol), amount, quantity: "1" });
    await edit("kg", "3000");
    expect(Number(await costOf(b, pan))).toBe(6); // siguen siendo 2 g
    await edit("pza", "5");
    expect(Number(await costOf(b, pan))).toBe(10); // ahora son 2 piezas
  });
});

describe("productos y servicios", () => {
  it("rechaza una cantidad en una unidad que no corresponde al insumo", async () => {
    const { id: b } = await newBusiness();
    const crema = await input(b, "MATERIAL", "Crema", "ml", "2");
    const pan = await sellable(b, "PRODUCT", "Pan", "30");
    await expect(recipe(b, pan, "1", [[crema, "1", "0", "h"]])).rejects.toThrow("Revisa la unidad de Crema");
  });

  it("si la receta falla no se guarda nada del producto", async () => {
    const { id: b } = await newBusiness();
    const unitId = await unit(b, "pza");
    await expect(saveProduct(b, null, product({ name: "A medias", unitId, lines: [{ itemId: crypto.randomUUID(), unitId, quantity: "1", wastePct: "0" }] }))).rejects.toThrow("ya no existe");
    expect(await prisma.item.count({ where: { businessId: b } })).toBe(0);
  });

  it("guardar sin cambiar la receta no crea otra versión", async () => {
    const { id: b } = await newBusiness();
    const crema = await input(b, "MATERIAL", "Crema", "ml", "2");
    const pan = await sellable(b, "PRODUCT", "Pan", "30");
    await recipe(b, pan, "1", [[crema, "5"]]);
    await recipe(b, pan, "1", [[crema, "5.0"]]);
    expect(await prisma.recipe.count({ where: { itemId: pan } })).toBe(1);
  });

  it("al pasar de costo directo a receta vacía no conserva el costo anterior", async () => {
    const { id: b } = await newBusiness();
    const values = product({ name: "Shampoo", unitId: await unit(b, "pza"), costSource: "DIRECT", amount: "120", quantity: "2" });
    const { id } = await saveProduct(b, null, values);
    expect(Number(await costOf(b, id))).toBe(60);
    await saveProduct(b, id, { ...values, costSource: "RECIPE" });
    expect(await costOf(b, id)).toBeNull();
  });
});

describe("borrar y mover", () => {
  it("no borra lo que forma parte de una receta; lo demás libera su nombre", async () => {
    const { id: b } = await newBusiness();
    const crema = await input(b, "MATERIAL", "Crema", "ml", "2");
    const facial = await sellable(b, "SERVICE", "Facial", "600", "60");
    await recipe(b, facial, "1", [[crema, "5"]]);
    await expect(deleteItem(b, crema)).rejects.toThrow("Facial");
    await deleteItem(b, facial);
    await deleteItem(b, crema);
    await input(b, "MATERIAL", "Crema", "ml", "3");
    await expect(createSale(b, { itemId: facial, quantity: "1", method: "CASH" })).rejects.toThrow("no está a la venta");
  });

  it("una cita pendiente de un servicio borrado todavía se puede cobrar con su costo", async () => {
    const b = await newBusiness();
    const crema = await input(b.id, "MATERIAL", "Crema", "ml", "2");
    const facial = await sellable(b.id, "SERVICE", "Facial", "600", "60");
    await recipe(b.id, facial, "1", [[crema, "5"]]);
    const date = addDays(localDate(new Date(), b.timezone), 5);
    const booking = await bookPublic(b, { itemId: facial, date, time: "10:00", name: "Ana", email: "ana@prueba.test", phone: "1" });
    await deleteItem(b.id, facial);
    await completeBooking(b.id, booking.id, { paid: "600", method: "CASH" });
    expect(Number((await prisma.saleLine.findFirstOrThrow({ where: { businessId: b.id } })).unitCost)).toBe(10);
  });

  it("mueve a insumos lo que se registró en el lugar equivocado y conserva el monto escrito", async () => {
    const { id: b } = await newBusiness();
    const harina = await sellable(b, "SERVICE", "Harina", "500", "30");
    await moveToSupplies(b, harina);
    const item = await prisma.item.findUniqueOrThrow({ where: { id: harina } });
    expect([item.kind, Number(item.price), item.unitId]).toEqual(["MATERIAL", 500, null]);
  });
});
