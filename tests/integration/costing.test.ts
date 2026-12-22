import { describe, expect, it } from "vitest";
import { prisma } from "@/lib/db";
import { setCost } from "@/server/catalog";
import { costOf, input, newBusiness, recipe, sellable } from "../helpers";

describe("el mismo modelo sirve para tres negocios distintos", () => {
  it("estética: limpieza facial con merma y una mezcla propia", async () => {
    const { id: b } = await newBusiness("Estética");
    const crema = await input(b, "MATERIAL", "Crema", "ml", "2");
    const guantes = await input(b, "MATERIAL", "Guantes", "par", "4");
    const hora = await input(b, "LABOR", "Hora de esteticista", "hora", "150");
    const arcilla = await input(b, "MATERIAL", "Arcilla", "g", "0.12");
    const mascarilla = await input(b, "PRODUCT", "Mascarilla preparada", "porción");
    await recipe(b, mascarilla, "10", [[arcilla, "500"], [hora, "0.5"]]);
    const facial = await sellable(b, "SERVICE", "Limpieza facial", "600", "60");
    await recipe(b, facial, "1", [[crema, "30", "10"], [guantes, "1"], [hora, "1"], [mascarilla, "1"]]);

    expect((await costOf(b, mascarilla))?.toFixed(2)).toBe("13.50");
    expect((await costOf(b, facial))?.toFixed(2)).toBe("234.17");
  });

  it("panadería: tres niveles de recetas, rendimiento por lote y compra por costal", async () => {
    const { id: b } = await newBusiness("Panadería");
    const harina = await input(b, "MATERIAL", "Harina", "g");
    await setCost(b, harina, { amount: "500", purchaseUnit: "costal", factor: "25000" }); // $0.02 por g
    const mantequilla = await input(b, "MATERIAL", "Mantequilla", "g", "0.2");
    const horno = await input(b, "EQUIPMENT", "Horno", "hora", "40");
    const panadero = await input(b, "LABOR", "Hora de panadero", "hora", "80");
    const masa = await input(b, "PRODUCT", "Masa", "g");
    await recipe(b, masa, "1500", [[harina, "1000"], [mantequilla, "500"], [panadero, "0.5"]]); // 160 / 1500
    const croissant = await sellable(b, "PRODUCT", "Croissant", "35");
    await recipe(b, croissant, "20", [[masa, "1500", "5"], [horno, "0.5"]]);
    const caja = await sellable(b, "PRODUCT", "Caja de 6", "190");
    await recipe(b, caja, "1", [[croissant, "6"]]);

    // 160 / 0.95 = 168.421 de masa, más 20 de horno, entre 20 piezas.
    expect((await costOf(b, croissant))?.toFixed(4)).toBe("9.4211");
    expect((await costOf(b, caja))?.toFixed(4)).toBe("56.5263");
    const conversion = await prisma.unitConversion.findFirstOrThrow({ where: { itemId: harina } });
    expect(Number(conversion.factor)).toBe(25000);
  });

  it("consultoría: solo horas-hombre de dos perfiles", async () => {
    const { id: b } = await newBusiness("Consultoría");
    const senior = await input(b, "LABOR", "Hora sénior", "hora", "900");
    const analista = await input(b, "LABOR", "Hora de analista", "hora", "300");
    const diagnostico = await sellable(b, "SERVICE", "Diagnóstico", "12000", "90");
    await recipe(b, diagnostico, "1", [[senior, "4"], [analista, "10"]]);
    expect((await costOf(b, diagnostico))?.toFixed(2)).toBe("6600.00");
  });
});

describe("reglas de las recetas", () => {
  it("un insumo sin costo deja el total desconocido, no en cero", async () => {
    const { id: b } = await newBusiness();
    const sinCosto = await input(b, "MATERIAL", "Sin costo", "g");
    const conCosto = await input(b, "MATERIAL", "Con costo", "g", "1");
    const producto = await sellable(b, "PRODUCT", "Producto", "10");
    await recipe(b, producto, "1", [[sinCosto, "1"], [conCosto, "1"]]);
    expect(await costOf(b, producto)).toBeNull();
  });

  it("rechaza ciclos directos e indirectos y conserva la receta anterior", async () => {
    const { id: b } = await newBusiness();
    const base = await input(b, "MATERIAL", "Base", "g", "3");
    const a = await input(b, "PRODUCT", "A", "pieza");
    const c = await input(b, "PRODUCT", "C", "pieza");
    await recipe(b, a, "1", [[base, "1"]]);
    await recipe(b, c, "1", [[a, "2"]]);
    await expect(recipe(b, a, "1", [[c, "1"]])).rejects.toThrow("ciclo");
    await expect(recipe(b, a, "1", [[a, "1"]])).rejects.toThrow("ciclo");
    expect((await costOf(b, c))?.toString()).toBe("6");
  });

  it("dos recetas guardadas a la vez no pueden formar un ciclo", async () => {
    const { id: b } = await newBusiness();
    const x = await input(b, "PRODUCT", "X", "pieza", "1");
    const y = await input(b, "PRODUCT", "Y", "pieza", "1");
    const results = await Promise.allSettled([recipe(b, x, "1", [[y, "1"]]), recipe(b, y, "1", [[x, "1"]])]);
    expect(results.map((r) => r.status).sort()).toEqual(["fulfilled", "rejected"]);
  });

  it("guarda versiones y permite quitar la receta", async () => {
    const { id: b } = await newBusiness();
    const base = await input(b, "MATERIAL", "Base", "g", "3");
    const p = await input(b, "PRODUCT", "P", "pieza");
    await recipe(b, p, "1", [[base, "1"]]);
    await recipe(b, p, "1", [[base, "2"]]);
    expect((await costOf(b, p))?.toString()).toBe("6");
    await recipe(b, p, "1", []);
    expect(await costOf(b, p)).toBeNull();
    expect(await prisma.recipe.count({ where: { itemId: p } })).toBe(2);
  });
});
