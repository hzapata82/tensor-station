import { Prisma, type PrismaClient } from "@/generated/prisma/client";
import { UserError } from "@/lib/errors";

const Decimal = Prisma.Decimal;
type Decimal = Prisma.Decimal;
export type Db = PrismaClient | Prisma.TransactionClient;

export interface CostNode {
  id: string;
  name: string;
  unitCost: Decimal | null;
  /** Equivalencia de su unidad: 1000 si se mide en kilogramos y la raíz es el gramo. */
  factor: Decimal;
  recipe: { yieldQty: Decimal; lines: { itemId: string; quantity: Decimal; factor: Decimal; wastePct: Decimal }[] } | null | undefined;
}

/** Lo que se consume para aprovechar `quantity` con una merma dada: 30 ml con 10 % son 33.33 ml. */
export const consumed = (quantity: Decimal, wastePct: Decimal) =>
  quantity.div(new Decimal(1).minus(wastePct.div(100)));

/**
 * Costo por unidad de cada concepto. Con receta, es la suma de sus líneas entre
 * el rendimiento; sin ella, su último costo. Es null si falta el costo de algún insumo:
 * un cero escondería el hueco e inflaría el margen.
 */
export function unitCosts(nodes: CostNode[]): Map<string, Decimal | null> {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const done = new Map<string, Decimal | null>();
  const path = new Set<string>();

  function visit(id: string): Decimal | null {
    const known = done.get(id);
    if (known !== undefined) return known;
    const node = byId.get(id);
    if (!node) throw new Error(`Concepto desconocido: ${id}`);
    if (path.has(id)) throw new UserError(`La receta forma un ciclo: "${node.name}" terminaría siendo insumo de sí mismo`);

    path.add(id);
    let cost = node.unitCost;
    if (node.recipe) {
      let total: Decimal | null = new Decimal(0);
      for (const line of node.recipe.lines) {
        // Se visitan todas las líneas aunque falte un costo, para detectar cualquier ciclo.
        const unit = visit(line.itemId);
        total = unit && total ? total.plus(consumed(line.quantity, line.wastePct).times(line.factor).div(byId.get(line.itemId)!.factor).times(unit)) : null;
      }
      cost = total && total.div(node.recipe.yieldQty);
    }
    path.delete(id);
    done.set(id, cost);
    return cost;
  }

  for (const node of nodes) visit(node.id);
  return done;
}

export async function loadCosts(db: Db, businessId: string) {
  const items = await db.item.findMany({
    where: { businessId },
    select: {
      id: true,
      name: true,
      unit: { select: { factor: true } },
      costs: { where: { effectiveFrom: { lte: new Date() } }, orderBy: { effectiveFrom: "desc" }, take: 1 },
      recipes: { where: { isActive: true }, include: { lines: { include: { unit: { select: { factor: true } } } } } },
    },
  });
  const one = new Decimal(1);
  return unitCosts(
    items.map((i) => ({
      id: i.id,
      name: i.name,
      factor: i.unit?.factor ?? one,
      unitCost: i.costs[0]?.unitCost ?? null,
      recipe: i.recipes[0] && { yieldQty: i.recipes[0].yieldQty, lines: i.recipes[0].lines.map((l) => ({ ...l, factor: l.unit?.factor ?? one })) },
    })),
  );
}
