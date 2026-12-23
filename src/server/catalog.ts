import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/db";
import { isDuplicate, UserError } from "@/lib/errors";
import { decimal, id, money, optional, optionalText, requiredText } from "@/lib/schemas";
import { loadCosts } from "./costing";
import { lockBusiness } from "./units";

type Tx = Prisma.TransactionClient;

export const SUPPLY_KINDS = ["MATERIAL", "LABOR", "EQUIPMENT"] as const;
export const PRODUCT_KINDS = ["SERVICE", "PRODUCT"] as const;

// ─── Piezas comunes ────────────────────────────────────────────

/** Un cambio al catálogo a la vez por negocio: así dos recetas no forman un ciclo ni se borra un insumo en uso. */
async function change<T>(businessId: string, name: string, fn: (tx: Tx) => Promise<T>) {
  try {
    return await prisma.$transaction(async (tx) => {
      await lockBusiness(tx, businessId);
      return fn(tx);
    });
  } catch (error) {
    if (isDuplicate(error)) throw new UserError(`Ya tienes algo llamado "${name}" en tus insumos, productos o servicios`);
    throw error;
  }
}

async function findItem(tx: Tx, businessId: string, itemId: string, kinds: readonly Prisma.ItemGetPayload<object>["kind"][]) {
  const item = await tx.item.findFirst({ where: { id: itemId, businessId, kind: { in: [...kinds] }, deletedAt: null } });
  if (!item) throw new UserError("No lo encontramos. Quizá ya lo borraste");
  return item;
}

async function findUnit(tx: Tx, businessId: string, unitId: string) {
  const unit = await tx.unit.findFirst({ where: { id: unitId, businessId, deletedAt: null } });
  if (!unit) throw new UserError("Selecciona la unidad");
  return { id: unit.id, rootId: unit.baseUnitId ?? unit.id };
}

/** Registra lo que se pagó, solo si cambió. Los costos anteriores se conservan. */
async function recordCost(tx: Tx, businessId: string, itemId: string, amount: string, quantity: string) {
  const unitCost = new Prisma.Decimal(amount).div(quantity).toDecimalPlaces(6);
  const last = await tx.itemCost.findFirst({ where: { businessId, itemId }, orderBy: { effectiveFrom: "desc" } });
  if (last?.unitCost.eq(unitCost) && last.amount?.eq(amount) && last.quantity?.eq(quantity)) return;
  await tx.itemCost.create({ data: { businessId, itemId, amount, quantity, unitCost } });
}

/** Si la unidad nueva no se convierte a la anterior, las recetas conservan el número y toman la nueva. */
async function followUnit(tx: Tx, businessId: string, itemId: string, unit: { id: string; rootId: string } | null) {
  const lines = await tx.recipeLine.findMany({ where: { businessId, itemId, recipe: { isActive: true } }, include: { unit: true } });
  const stale = lines.filter((l) => (l.unit ? (l.unit.baseUnitId ?? l.unit.id) : null) !== (unit?.rootId ?? null));
  if (stale.length) await tx.recipeLine.updateMany({ where: { businessId, id: { in: stale.map((l) => l.id) } }, data: { unitId: unit?.id ?? null } });
}

// ─── Insumos ───────────────────────────────────────────────────

export const supplyInput = z.object({
  kind: z.enum(SUPPLY_KINDS, "Selecciona el tipo"),
  name: requiredText("el nombre"),
  unitId: z.uuid("Selecciona la unidad"),
  amount: money("cuánto pagas"),
  quantity: decimal("la cantidad que recibes", { exclusive: true }),
});

/** Un insumo siempre queda completo: qué es, en qué se mide y cuánto cuesta. */
export async function saveSupply(businessId: string, itemId: string | null, input: z.input<typeof supplyInput>) {
  const { amount, quantity, unitId, ...data } = supplyInput.parse(input);
  return change(businessId, data.name, async (tx) => {
    const unit = await findUnit(tx, businessId, unitId);
    if (itemId) await findItem(tx, businessId, itemId, SUPPLY_KINDS);
    const values = { ...data, unitId, price: null }; // el precio es de lo que se vende
    const item = itemId
      ? await tx.item.update({ where: { id: itemId }, data: values })
      : await tx.item.create({ data: { ...values, businessId } });
    await recordCost(tx, businessId, item.id, amount, quantity);
    await followUnit(tx, businessId, item.id, unit);
    return item;
  });
}

// ─── Productos y servicios ─────────────────────────────────────

const recipeLines = z
  .array(
    z.object({
      itemId: z.uuid("Elige el insumo de cada renglón, o quita el renglón"),
      unitId: optional(id),
      quantity: decimal("la cantidad de cada insumo", { exclusive: true }),
      wastePct: decimal("la merma", { max: 99, places: 2 }),
    }),
  )
  .max(200, "La receta tiene demasiados insumos")
  .refine((lines) => new Set(lines.map((l) => l.itemId)).size === lines.length, "Un insumo está repetido. Déjalo en un solo renglón");

export const productInput = z
  .object({
    kind: z.enum(PRODUCT_KINDS, "Selecciona si es producto o servicio"),
    name: requiredText("el nombre"),
    description: optionalText,
    unitId: optional(id),
    durationMinutes: optional(z.coerce.number<string>("Revisa la duración").int("Revisa la duración").min(5, "La duración mínima es de 5 minutos").max(720, "La duración máxima es de 12 horas")),
    price: optional(money("el precio")),
    marginPct: optional(decimal("el margen", { max: 99, places: 2 })),
    chargesIva: z.boolean(),
    considersIsr: z.boolean(),
    isActive: z.boolean(),
    // RECIPE: el costo sale de los insumos. DIRECT: se captura, porque se compra hecho o se subcontrata.
    costSource: z.enum(["RECIPE", "DIRECT"]),
    yieldQty: optional(decimal("cuánto rinde la receta", { exclusive: true })),
    lines: recipeLines,
    amount: optional(money("cuánto te cuesta")),
    quantity: optional(decimal("la cantidad que recibes", { exclusive: true })),
  })
  .refine((v) => v.kind !== "SERVICE" || v.durationMinutes !== null, "Escribe cuánto dura el servicio")
  .refine((v) => v.kind !== "SERVICE" || v.price !== null, "Escribe el precio de venta")
  .refine((v) => v.kind !== "PRODUCT" || v.unitId !== null, "Selecciona la unidad en que lo vendes")
  .refine((v) => v.costSource !== "DIRECT" || v.amount !== null, "Escribe cuánto te cuesta");

type RecipeLines = z.output<typeof recipeLines>;

async function saveRecipe(tx: Tx, businessId: string, itemId: string, yieldQty: string, lines: RecipeLines) {
  const items = await tx.item.findMany({ where: { businessId, deletedAt: null, id: { in: lines.map((l) => l.itemId) } }, include: { unit: true } });
  const units = new Map((await tx.unit.findMany({ where: { businessId, deletedAt: null } })).map((u) => [u.id, u.baseUnitId ?? u.id]));
  for (const line of lines) {
    const item = items.find((i) => i.id === line.itemId);
    if (!item) throw new UserError("Alguno de los insumos ya no existe");
    const root = line.unitId === null ? null : units.get(line.unitId);
    if (root !== (item.unit ? (item.unit.baseUnitId ?? item.unit.id) : null)) throw new UserError(`Revisa la unidad de ${item.name}`);
  }

  const last = await tx.recipe.findFirst({ where: { businessId, itemId }, orderBy: { version: "desc" }, include: { lines: true } });
  const same =
    last?.isActive &&
    last.yieldQty.eq(yieldQty) &&
    last.lines.length === lines.length &&
    lines.every((l) => last.lines.some((o) => o.itemId === l.itemId && o.unitId === l.unitId && o.quantity.eq(l.quantity) && o.wastePct.eq(l.wastePct)));
  if (same) return;

  await tx.recipe.updateMany({ where: { businessId, itemId, isActive: true }, data: { isActive: false } });
  if (!lines.length) return;
  const recipe = await tx.recipe.create({ data: { businessId, itemId, yieldQty, version: (last?.version ?? 0) + 1 } });
  await tx.recipeLine.createMany({ data: lines.map((l) => ({ ...l, businessId, recipeId: recipe.id })) });
}

/** Guarda todo junto: datos, receta o costo directo, y precio. */
export async function saveProduct(businessId: string, itemId: string | null, input: z.input<typeof productInput>) {
  const { costSource, yieldQty, lines, amount, quantity, ...data } = productInput.parse(input);
  const isService = data.kind === "SERVICE";
  return change(businessId, data.name, async (tx) => {
    const unit = isService ? null : await findUnit(tx, businessId, data.unitId!);
    if (itemId) await findItem(tx, businessId, itemId, PRODUCT_KINDS);
    const values = { ...data, unitId: unit?.id ?? null, durationMinutes: isService ? data.durationMinutes : null };
    const item = itemId
      ? await tx.item.update({ where: { id: itemId }, data: values })
      : await tx.item.create({ data: { ...values, businessId } });

    if (costSource === "DIRECT") {
      await saveRecipe(tx, businessId, item.id, "1", []);
      await recordCost(tx, businessId, item.id, amount!, isService ? "1" : (quantity ?? "1"));
    } else {
      // Sin esto, una receta vacía heredaría un costo capturado antes.
      await tx.itemCost.deleteMany({ where: { businessId, itemId: item.id } });
      await saveRecipe(tx, businessId, item.id, isService ? "1" : (yieldQty ?? "1"), lines);
    }
    await followUnit(tx, businessId, item.id, unit);
    await loadCosts(tx, businessId); // lanza un error y revierte si quedó un ciclo
    return item;
  });
}

/** Corrige algo que se registró como producto o servicio y en realidad se compra. */
export async function moveToSupplies(businessId: string, itemId: string) {
  await change(businessId, "", async (tx) => {
    await findItem(tx, businessId, itemId, PRODUCT_KINDS);
    if (await tx.recipe.count({ where: { businessId, itemId, isActive: true } })) throw new UserError("Tiene una receta. Quita sus insumos y guarda antes de moverlo");
    if (await tx.booking.count({ where: { businessId, itemId, status: "CONFIRMED" } })) throw new UserError("Tiene citas pendientes, así que debe seguir como servicio");
    await tx.item.update({ where: { id: itemId }, data: { kind: "MATERIAL", durationMinutes: null } });
  });
}

/** Lo borrado deja de aparecer y libera su nombre. Las ventas y citas que lo mencionan no cambian. */
export async function deleteItem(businessId: string, itemId: string) {
  await change(businessId, "", async (tx) => {
    await findItem(tx, businessId, itemId, [...SUPPLY_KINDS, ...PRODUCT_KINDS]);
    const users = await tx.item.findMany({
      where: { businessId, deletedAt: null, recipes: { some: { isActive: true, lines: { some: { itemId } } } } },
      select: { name: true },
      take: 5,
    });
    if (users.length) throw new UserError(`No se puede borrar: es parte de ${users.map((u) => u.name).join(", ")}. Quítalo de ahí primero`);
    await tx.item.update({ where: { id: itemId }, data: { deletedAt: new Date(), isActive: false } });
  });
}
