import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/db";
import { UserError } from "@/lib/errors";
import { decimal, id, money, optional, optionalText, requiredText } from "@/lib/schemas";
import { loadCosts } from "./costing";

export const itemInput = z
  .object({
    kind: z.enum(["MATERIAL", "LABOR", "EQUIPMENT", "PRODUCT", "SERVICE"], "Selecciona el tipo"),
    name: requiredText("el nombre"),
    description: optionalText,
    unit: requiredText("la unidad", 20),
    price: optional(money("el precio")),
    durationMinutes: optional(z.coerce.number<string>("Revisa la duración").int("Revisa la duración").min(5, "La duración mínima es de 5 minutos").max(720, "La duración máxima es de 12 horas")),
  })
  .refine((v) => v.kind !== "SERVICE" || (v.price !== null && v.durationMinutes !== null), "Un servicio necesita precio y duración");

const duplicate = (error: unknown) =>
  error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";

export async function createItem(businessId: string, input: z.input<typeof itemInput>) {
  const data = itemInput.parse(input);
  try {
    return await prisma.item.create({ data: { ...data, businessId } });
  } catch (error) {
    if (duplicate(error)) throw new UserError("Ya tienes un concepto con ese nombre");
    throw error;
  }
}

export async function updateItem(businessId: string, itemId: string, input: z.input<typeof itemInput> & { isActive: boolean }) {
  const data = itemInput.parse(input);
  try {
    const { count } = await prisma.item.updateMany({
      where: { id: itemId, businessId },
      data: { ...data, isActive: input.isActive },
    });
    if (!count) throw new UserError("No encontramos ese concepto");
  } catch (error) {
    if (duplicate(error)) throw new UserError("Ya tienes un concepto con ese nombre");
    throw error;
  }
}

export const costInput = z.object({
  amount: decimal("el costo"),
  // Si se compra en otra presentación: 1 frasco = 500 ml.
  purchaseUnit: optionalText,
  factor: optional(decimal("el contenido", { exclusive: true })),
});

/** Registra un costo nuevo sin borrar los anteriores. */
export async function setCost(businessId: string, itemId: string, input: z.input<typeof costInput>) {
  const { amount, purchaseUnit, factor } = costInput.parse(input);
  if (Boolean(purchaseUnit) !== Boolean(factor)) throw new UserError("Indica la presentación de compra y cuánto contiene");
  await prisma.$transaction(async (tx) => {
    if (!(await tx.item.findFirst({ where: { id: itemId, businessId } }))) throw new UserError("No encontramos ese concepto");
    if (purchaseUnit && factor) {
      await tx.unitConversion.upsert({
        where: { itemId_unit: { itemId, unit: purchaseUnit } },
        create: { businessId, itemId, unit: purchaseUnit, factor },
        update: { factor },
      });
    }
    await tx.itemCost.create({ data: { businessId, itemId, unitCost: new Prisma.Decimal(amount).div(factor ?? 1) } });
  });
}

export const recipeInput = z.object({
  yieldQty: decimal("el rendimiento", { exclusive: true }),
  lines: z
    .array(
      z.object({
        itemId: id,
        quantity: decimal("la cantidad de cada insumo", { exclusive: true }),
        wastePct: decimal("la merma", { max: 99, places: 2 }),
      }),
    )
    .max(200, "La receta tiene demasiados insumos")
    .refine((lines) => new Set(lines.map((l) => l.itemId)).size === lines.length, "Cada insumo debe aparecer una sola vez"),
});

/** Guarda la receta como versión nueva. Sin líneas, el concepto se queda sin receta. */
export async function saveRecipe(businessId: string, itemId: string, input: z.input<typeof recipeInput>) {
  const { yieldQty, lines } = recipeInput.parse(input);
  await prisma.$transaction(async (tx) => {
    // Un guardado a la vez por negocio: dos recetas simultáneas podrían formar un ciclo juntas.
    await tx.$queryRaw`SELECT id FROM businesses WHERE id = ${businessId} FOR UPDATE`;
    const ids = [...new Set([itemId, ...lines.map((l) => l.itemId)])];
    if ((await tx.item.count({ where: { businessId, id: { in: ids } } })) !== ids.length)
      throw new UserError("Alguno de los insumos no existe");

    const last = await tx.recipe.findFirst({ where: { businessId, itemId }, orderBy: { version: "desc" } });
    await tx.recipe.updateMany({ where: { businessId, itemId, isActive: true }, data: { isActive: false } });
    if (lines.length) {
      const recipe = await tx.recipe.create({ data: { businessId, itemId, yieldQty, version: (last?.version ?? 0) + 1 } });
      await tx.recipeLine.createMany({ data: lines.map((l) => ({ ...l, businessId, recipeId: recipe.id })) });
    }
    await loadCosts(tx, businessId); // lanza un error y revierte si quedó un ciclo
  });
}
