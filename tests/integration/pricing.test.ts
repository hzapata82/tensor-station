import { describe, expect, it } from "vitest";
import { breakdown, suggestPrice, type Taxes } from "@/lib/pricing";

const cases: [string, Taxes, number][] = [
  ["sin impuestos", { ivaPct: 0, isr: null }, 100], // 60 / (1 − 0.40)
  ["con IVA", { ivaPct: 16, isr: null }, 116],
  ["con ISR sobre lo cobrado", { ivaPct: 0, isr: { basis: "INCOME", pct: 2.5 } }, 104.35], // 60 / (1 − 0.40 − 0.025)
  ["con ISR sobre la ganancia", { ivaPct: 0, isr: { basis: "PROFIT", pct: 30 } }, 140], // gana 80, paga 24, quedan 56 = 40 % de 140
  ["con IVA e ISR", { ivaPct: 16, isr: { basis: "PROFIT", pct: 30 } }, 162.4],
];

describe("precio sugerido con 60 de costo y 40 % de margen", () => {
  it.each(cases)("%s", (_, taxes, expected) => {
    const price = suggestPrice(60, 40, taxes)!;
    expect(price).toBe(expected);
    // El desglose del precio sugerido devuelve el margen pedido.
    expect(breakdown(price, 60, taxes).marginPct).toBeCloseTo(40, 1);
  });

  it("no inventa un precio cuando margen e ISR consumen todo", () => {
    expect(suggestPrice(60, 80, { ivaPct: 0, isr: { basis: "PROFIT", pct: 30 } })).toBeNull();
  });

  it("vender con pérdida no genera ISR sobre la ganancia", () => {
    expect(breakdown(50, 60, { ivaPct: 0, isr: { basis: "PROFIT", pct: 30 } })).toMatchObject({ isr: 0, profit: -10 });
  });
});
