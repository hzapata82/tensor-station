export interface Taxes {
  /** IVA que se agrega al precio, en %. 0 = el precio no lleva IVA. */
  ivaPct: number;
  /** ISR estimado, en %. INCOME: sobre lo cobrado sin IVA (RESICO). PROFIT: sobre la ganancia. */
  isr: { basis: "INCOME" | "PROFIT"; pct: number } | null;
}

/**
 * Precio al cliente que deja `marginPct` de cada peso cobrado sin IVA, ya descontados el
 * costo y el ISR. Es null si el margen y el ISR juntos no dejan nada para cubrir el costo.
 */
export function suggestPrice(cost: number, marginPct: number, { ivaPct, isr }: Taxes): number | null {
  const margin = marginPct / 100;
  const rate = isr ? isr.pct / 100 : 0;
  const left = 1 - margin - rate;
  if (left <= 0) return null;
  // PROFIT: (1 − r)(N − C) = mN. INCOME: N − C − rN = mN.
  const net = isr?.basis === "PROFIT" ? (cost * (1 - rate)) / left : cost / left;
  // Hacia arriba, para que el redondeo no baje el margen.
  return Math.ceil(Number((net * (1 + ivaPct / 100) * 100).toFixed(4))) / 100;
}

export interface Breakdown {
  iva: number;
  isr: number;
  profit: number;
  marginPct: number;
}

/** Qué pasa con cada peso del precio. */
export function breakdown(price: number, cost: number, { ivaPct, isr }: Taxes): Breakdown {
  const net = price / (1 + ivaPct / 100);
  const base = isr?.basis === "PROFIT" ? Math.max(0, net - cost) : net;
  const tax = isr ? (base * isr.pct) / 100 : 0;
  const profit = net - cost - tax;
  return { iva: price - net, isr: tax, profit, marginPct: net > 0 ? (profit / net) * 100 : 0 };
}

/** Impuestos que aplican a un concepto, según la configuración del negocio. */
export const taxesFor = (
  item: { chargesIva: boolean; considersIsr: boolean },
  business: { ivaPct: number; isrBasis: "INCOME" | "PROFIT" | null; isrPct: number },
): Taxes => ({
  ivaPct: item.chargesIva ? business.ivaPct : 0,
  isr: item.considersIsr && business.isrBasis ? { basis: business.isrBasis, pct: business.isrPct } : null,
});
