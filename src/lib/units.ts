/** Unidad lista para el navegador. `rootId` identifica a las que se convierten entre sí. */
export interface UnitOption {
  id: string;
  name: string;
  symbol: string;
  rootId: string;
  factor: number;
}

/** Dos unidades se convierten si comparten raíz. Sin unidad (servicios) solo equivale a sí misma. */
export const compatible = (a: UnitOption | undefined, b: UnitOption | undefined) => a?.rootId === b?.rootId;

/** Cuántas `to` hay en una `from`: de kilogramo a gramo son 1000. */
export const convert = (from: UnitOption | undefined, to: UnitOption | undefined) => (from?.factor ?? 1) / (to?.factor ?? 1);
