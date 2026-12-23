import { randomUUID } from "node:crypto";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/db";
import { isDuplicate, UserError } from "@/lib/errors";
import { decimal, id, optional, requiredText } from "@/lib/schemas";
import type { UnitOption } from "@/lib/units";

const INITIAL: [name: string, symbol: string, base?: string, factor?: number][] = [
  ["Gramo", "g"],
  ["Kilogramo", "kg", "Gramo", 1000],
  ["Mililitro", "ml"],
  ["Litro", "L", "Mililitro", 1000],
  ["Minuto", "min"],
  ["Hora", "h", "Minuto", 60],
  ["Pieza", "pza"],
];

/** Un negocio nuevo empieza con las unidades más comunes; luego las cambia a su gusto. */
export async function createInitialUnits(tx: Prisma.TransactionClient, businessId: string) {
  const ids = new Map(INITIAL.map(([name]) => [name, randomUUID() as string]));
  await tx.unit.createMany({
    data: INITIAL.map(([name, symbol, base, factor]) => ({
      id: ids.get(name)!,
      businessId,
      name,
      symbol,
      baseUnitId: base && ids.get(base),
      factor: factor ?? 1,
    })),
  });
}

export async function listUnits(businessId: string): Promise<UnitOption[]> {
  const units = await prisma.unit.findMany({ where: { businessId, deletedAt: null }, orderBy: { name: "asc" } });
  return units.map((u) => ({ id: u.id, name: u.name, symbol: u.symbol, rootId: u.baseUnitId ?? u.id, factor: Number(u.factor) }));
}

/** Dónde se usa una unidad: conceptos vigentes y recetas activas. */
const usedBy = (businessId: string, unitId: string): Prisma.ItemWhereInput => ({
  businessId,
  deletedAt: null,
  OR: [{ unitId }, { recipes: { some: { isActive: true, lines: { some: { unitId } } } } }],
});

export const lockBusiness = (tx: Prisma.TransactionClient, businessId: string) =>
  tx.$queryRaw`SELECT id FROM businesses WHERE id = ${businessId} FOR UPDATE`;

export const unitInput = z
  .object({
    name: requiredText("el nombre de la unidad", 30),
    symbol: requiredText("la abreviatura", 12),
    baseUnitId: optional(id),
    factor: optional(decimal("la equivalencia", { exclusive: true })),
  })
  .refine((v) => !v.baseUnitId || v.factor, "Escribe a cuánto equivale");

export async function saveUnit(businessId: string, unitId: string | null, input: z.input<typeof unitInput>) {
  const { name, symbol, baseUnitId, factor } = unitInput.parse(input);
  try {
    await prisma.$transaction(async (tx) => {
      await lockBusiness(tx, businessId);
      const current = unitId ? await tx.unit.findFirst({ where: { id: unitId, businessId, deletedAt: null }, include: { derived: { where: { deletedAt: null } } } }) : null;
      if (unitId && !current) throw new UserError("No encontramos esa unidad");

      let equivalence: { baseUnitId: string | null; factor: Prisma.Decimal } = { baseUnitId: null, factor: new Prisma.Decimal(1) };
      if (baseUnitId) {
        const base = await tx.unit.findFirst({ where: { id: baseUnitId, businessId, deletedAt: null } });
        if (!base) throw new UserError("No encontramos la unidad de la equivalencia");
        // Un costal de 25 kg se guarda como 25,000 g: todo queda a un paso de su raíz.
        const root = base.baseUnitId ?? base.id;
        if (root === unitId) throw new UserError("Una unidad no puede equivaler a sí misma");
        equivalence = { baseUnitId: root, factor: base.factor.times(factor!) };
      }

      if (!current) {
        await tx.unit.create({ data: { businessId, name, symbol, ...equivalence } });
        return;
      }
      if (current.baseUnitId !== equivalence.baseUnitId || !current.factor.eq(equivalence.factor)) {
        if (current.derived.length) throw new UserError(`${current.derived.map((d) => d.name).join(", ")} se calcula a partir de esta unidad. Cambia primero su equivalencia`);
        const users = await tx.item.findMany({ where: usedBy(businessId, current.id), select: { name: true }, take: 3 });
        if (users.length) throw new UserError(`Cambiar la equivalencia alteraría los costos de ${users.map((i) => i.name).join(", ")}. Crea otra unidad`);
      }
      await tx.unit.update({ where: { id: current.id }, data: { name, symbol, ...equivalence } });
    });
  } catch (error) {
    if (isDuplicate(error)) throw new UserError("Ya tienes una unidad con ese nombre");
    throw error;
  }
}

export async function deleteUnit(businessId: string, unitId: string) {
  await prisma.$transaction(async (tx) => {
    await lockBusiness(tx, businessId);
    const unit = await tx.unit.findFirst({ where: { id: unitId, businessId, deletedAt: null }, include: { derived: { where: { deletedAt: null } } } });
    if (!unit) throw new UserError("No encontramos esa unidad");
    if (unit.derived.length) throw new UserError(`No se puede borrar: ${unit.derived.map((d) => d.name).join(", ")} se calcula a partir de ella`);
    const users = await tx.item.findMany({ where: usedBy(businessId, unitId), select: { name: true }, take: 3 });
    if (users.length) throw new UserError(`No se puede borrar: se usa en ${users.map((i) => i.name).join(", ")}`);
    await tx.unit.update({ where: { id: unitId }, data: { deletedAt: new Date() } });
  });
}
