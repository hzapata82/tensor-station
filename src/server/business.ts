import { z } from "zod";
import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/db";
import { isDuplicate, UserError } from "@/lib/errors";
import { slugify } from "@/lib/format";
import { clock, decimal, optionalEmail, optionalText, requiredText } from "@/lib/schemas";
import { isTimezone, parseClock } from "@/lib/time";
import { createInitialUnits } from "./units";

const RESERVED = new Set(["api", "dashboard", "entrar", "registro", "inicio", "recuperar", "restablecer"]);

const timezone = z.string("Selecciona la zona horaria").refine(isTimezone, "Selecciona la zona horaria");

export const businessInput = z.object({ name: requiredText("el nombre del negocio"), timezone });

export async function createBusiness(ownerId: string, input: z.input<typeof businessInput>) {
  const data = businessInput.parse(input);
  const base = slugify(data.name) || "negocio";
  for (let n = 1; n <= 50; n++) {
    const slug = n === 1 ? base : `${base}-${n}`;
    if (RESERVED.has(slug)) continue;
    try {
      return await prisma.$transaction(async (tx) => {
        const business = await tx.business.create({
          data: {
            ...data,
            ownerId,
            slug,
            // Horario inicial editable: lunes a viernes, de 9 a 18 h.
            schedules: { create: [1, 2, 3, 4, 5].map((dayOfWeek) => ({ dayOfWeek, opensAt: 540, closesAt: 1080 })) },
          },
        });
        await createInitialUnits(tx, business.id);
        return business;
      });
    } catch (error) {
      if (!isDuplicate(error)) throw error;
      const own = await prisma.business.findUnique({ where: { ownerId } });
      if (own) return own; // doble envío del formulario
    }
  }
  throw new UserError("Ese nombre está muy usado. Prueba con uno más específico");
}

const minutes = (label: string, max: number) =>
  z.coerce.number(`Revisa ${label}`).int(`Revisa ${label}`).min(0, `Revisa ${label}`).max(max, `Revisa ${label}`);

export const settingsInput = z.object({
  name: requiredText("el nombre del negocio"),
  description: optionalText,
  phone: optionalText,
  address: optionalText,
  timezone,
  bufferMinutes: minutes("el margen entre citas", 240),
  minNoticeMinutes: minutes("la anticipación mínima", 20160),
});

export const updateSettings = (businessId: string, input: z.input<typeof settingsInput>) =>
  prisma.business.update({ where: { id: businessId }, data: settingsInput.parse(input) });

export const taxInput = z
  .object({
    ivaPct: decimal("la tasa de IVA", { max: 50, places: 2 }),
    isrBasis: z.enum(["", "INCOME", "PROFIT"], "Selecciona cómo pagas ISR").transform((v) => v || null),
    isrPct: z.string().nullish().transform((v) => v || "0").pipe(decimal("la tasa de ISR", { max: 60, places: 2 })),
  })
  .refine((v) => !v.isrBasis || Number(v.isrPct) > 0, "Escribe tu tasa de ISR");

/** Solo afecta los precios sugeridos y las ventas nuevas. */
export const saveTaxes = (businessId: string, input: z.input<typeof taxInput>) =>
  prisma.business.update({ where: { id: businessId }, data: taxInput.parse(input) });

export const scheduleInput = z.array(
  z
    .object({
      dayOfWeek: z.number().int().min(0).max(6),
      opens: clock,
      closes: clock,
      breakStart: clock.nullable(),
      breakEnd: clock.nullable(),
    })
    .refine((d) => d.closes > d.opens, "La hora de cierre debe ser posterior a la de apertura")
    .refine(
      (d) =>
        d.breakStart && d.breakEnd
          ? d.breakStart >= d.opens && d.breakEnd <= d.closes && d.breakEnd > d.breakStart
          : !d.breakStart && !d.breakEnd,
      "Revisa el descanso: necesita inicio y fin dentro del horario",
    ),
);

export async function saveSchedule(businessId: string, input: z.input<typeof scheduleInput>) {
  const days = scheduleInput.parse(input);
  await prisma.$transaction([
    prisma.businessSchedule.deleteMany({ where: { businessId } }),
    prisma.businessSchedule.createMany({
      data: days.map((d) => ({
        businessId,
        dayOfWeek: d.dayOfWeek,
        opensAt: parseClock(d.opens),
        closesAt: parseClock(d.closes),
        breakStart: d.breakStart && parseClock(d.breakStart),
        breakEnd: d.breakEnd && parseClock(d.breakEnd),
      })) as Prisma.BusinessScheduleCreateManyInput[],
    }),
  ]);
}

/** Cliente elegido de la lista, encontrado por correo o nuevo. Es null si no se indicó ninguno. */
export async function resolveClient(tx: Prisma.TransactionClient, businessId: string, data: { clientId: string | null; name: string | null; email?: string | null; phone: string | null }) {
  if (data.clientId) {
    const client = await tx.client.findFirst({ where: { id: data.clientId, businessId } });
    if (!client) throw new UserError("No encontramos ese cliente");
    return client;
  }
  const known = data.email ? await tx.client.findUnique({ where: { businessId_email: { businessId, email: data.email } } }) : null;
  if (known || !data.name) return known;
  return tx.client.create({ data: { businessId, name: data.name, email: data.email, phone: data.phone } });
}

export const clientInput = z.object({ name: requiredText("el nombre"), email: optionalEmail, phone: optionalText, notes: optionalText });

export async function saveClient(businessId: string, clientId: string | null, input: z.input<typeof clientInput>) {
  const data = clientInput.parse(input);
  try {
    if (!clientId) return void (await prisma.client.create({ data: { ...data, businessId } }));
    const { count } = await prisma.client.updateMany({ where: { id: clientId, businessId }, data });
    if (!count) throw new UserError("No encontramos ese cliente");
  } catch (error) {
    if (isDuplicate(error)) throw new UserError("Ya tienes un cliente con ese correo");
    throw error;
  }
}
