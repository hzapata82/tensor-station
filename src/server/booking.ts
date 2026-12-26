import { z } from "zod";
import type { Business, Item } from "@/generated/prisma/client";
import { prisma } from "@/lib/db";
import { UserError } from "@/lib/errors";
import { clock, id, isoDate, minutes, optional, optionalEmail, optionalText, requiredText } from "@/lib/schemas";
import { addDays, dayRange, formatClock, localDate, parseClock, toInstant, weekday } from "@/lib/time";
import { resolveClient } from "./business";

const STEP_MINUTES = 30;
const MAX_DAYS_AHEAD = 90;
const MAX_OPEN_BOOKINGS = 3;
const MINUTE = 60_000;

type Bookable = Item & { price: NonNullable<Item["price"]>; durationMinutes: number };

export async function getBookable(businessId: string, itemId: string): Promise<Bookable> {
  const item = await prisma.item.findFirst({ where: { id: itemId, businessId, kind: "SERVICE", isActive: true, deletedAt: null } });
  if (!item || item.price === null || item.durationMinutes === null) throw new UserError("Ese servicio no está disponible");
  return item as Bookable;
}

/** Horas libres de un día, en la zona del negocio. */
export async function availableSlots(business: Business, durationMinutes: number, date: string, now = new Date()): Promise<string[]> {
  const today = localDate(now, business.timezone);
  if (date < today || date > addDays(today, MAX_DAYS_AHEAD)) return [];

  const [schedule, bookings] = await Promise.all([
    prisma.businessSchedule.findUnique({ where: { businessId_dayOfWeek: { businessId: business.id, dayOfWeek: weekday(date) } } }),
    prisma.booking.findMany({
      where: {
        businessId: business.id,
        status: { in: ["CONFIRMED", "COMPLETED"] },
        startsAt: { lt: dayRange(date, addDays(date, 1), business.timezone).lt },
        blockedUntil: { gt: dayRange(date, date, business.timezone).gte },
      },
      select: { startsAt: true, blockedUntil: true },
    }),
  ]);
  if (!schedule) return [];

  const earliest = now.getTime() + business.minNoticeMinutes * MINUTE;
  const slots: string[] = [];
  for (let t = schedule.opensAt; t + durationMinutes <= schedule.closesAt; t += STEP_MINUTES) {
    const inBreak =
      schedule.breakStart !== null && schedule.breakEnd !== null && t < schedule.breakEnd && t + durationMinutes > schedule.breakStart;
    const start = toInstant(date, t, business.timezone).getTime();
    const blocked = start + (durationMinutes + business.bufferMinutes) * MINUTE;
    const taken = bookings.some((b) => start < b.blockedUntil.getTime() && blocked > b.startsAt.getTime());
    if (!inBreak && !taken && start >= earliest) slots.push(formatClock(t));
  }
  return slots;
}

const slotInput = { date: isoDate, time: clock, notes: optionalText };

export const publicBookingInput = z.object({
  ...slotInput,
  itemId: id,
  name: requiredText("tu nombre"),
  email: z.string("Falta tu correo").trim().toLowerCase().pipe(z.email("El correo no es válido")),
  phone: requiredText("tu teléfono", 30),
});

export const ownerBookingInput = z
  .object({
    ...slotInput,
    itemId: optional(id),
    subject: optional(requiredText("el asunto")),
    durationMinutes: optional(minutes("la duración", 5, 720)),
    clientId: optional(id),
    name: optionalText,
    email: optionalEmail,
    phone: optionalText,
  })
  .refine((v) => v.itemId || v.subject, "Elige un servicio o escribe el asunto de la cita")
  .refine((v) => v.itemId || v.durationMinutes, "Escribe cuánto dura la cita")
  .refine((v) => v.clientId || v.name, "Elige un cliente o escribe el nombre de uno nuevo");

/** Lo que ocupa la agenda: un servicio, o un asunto que no se cobra por sí mismo. */
type Topic = { itemId: string; durationMinutes: number; price: Bookable["price"] } | { subject: string; durationMinutes: number };

const topicOf = ({ id: itemId, durationMinutes, price }: Bookable): Topic => ({ itemId, durationMinutes, price });

async function insertBooking(business: Business, { durationMinutes, ...topic }: Topic, clientId: string, slot: { date: string; time: string; notes: string | null }) {
  const startsAt = toInstant(slot.date, parseClock(slot.time), business.timezone);
  const endsAt = new Date(startsAt.getTime() + durationMinutes * MINUTE);
  try {
    return await prisma.$transaction(async (tx) => {
      // Una a la vez por negocio: si no, varias inserciones traslapadas se esperan entre sí y la base las aborta.
      await tx.$queryRaw`SELECT 1 FROM businesses WHERE id = ${business.id} FOR NO KEY UPDATE`;
      return tx.booking.create({
        data: {
          businessId: business.id,
          clientId,
          ...topic,
          startsAt,
          endsAt,
          blockedUntil: new Date(endsAt.getTime() + business.bufferMinutes * MINUTE),
          notes: slot.notes,
        },
        include: { client: true },
      });
    });
  } catch (error) {
    // La base decide: así tampoco se duplican dos solicitudes simultáneas.
    if (String(error).includes("bookings_no_overlap")) throw new UserError("Ese horario ya está ocupado. Elige otro");
    throw error;
  }
}

/** Reserva hecha por un cliente desde el enlace público. */
export async function bookPublic(business: Business, input: z.input<typeof publicBookingInput>) {
  const data = publicBookingInput.parse(input);
  const item = await getBookable(business.id, data.itemId);
  if (!(await availableSlots(business, item.durationMinutes, data.date)).includes(data.time))
    throw new UserError("Ese horario ya no está disponible. Elige otro");

  // Si el correo ya existe se usa ese cliente, sin sobrescribir los datos que guardó el negocio.
  const client = await prisma.client.upsert({
    where: { businessId_email: { businessId: business.id, email: data.email } },
    create: { businessId: business.id, name: data.name, email: data.email, phone: data.phone },
    update: {},
  });
  const open = await prisma.booking.count({ where: { businessId: business.id, clientId: client.id, status: "CONFIRMED", startsAt: { gt: new Date() } } });
  if (open >= MAX_OPEN_BOOKINGS) throw new UserError("Ya tienes varias citas pendientes. Comunícate con el negocio para agendar otra");
  return { ...(await insertBooking(business, topicOf(item), client.id, data)), item };
}

/** Cita creada por el dueño: puede salirse del horario de atención, pero no traslaparse. */
export async function bookAsOwner(business: Business, input: z.input<typeof ownerBookingInput>) {
  const data = ownerBookingInput.parse(input);
  const topic = data.itemId ? topicOf(await getBookable(business.id, data.itemId)) : { subject: data.subject!, durationMinutes: data.durationMinutes! };
  const client = await resolveClient(prisma, business.id, data);
  return insertBooking(business, topic, client!.id, data);
}

/** Cierra una cita pendiente. Terminarla no registra una venta: eso se decide aparte. */
export async function closeBooking(businessId: string, bookingId: string, status: "COMPLETED" | "CANCELLED" | "NO_SHOW") {
  const { count } = await prisma.booking.updateMany({ where: { id: bookingId, businessId, status: "CONFIRMED" }, data: { status } });
  if (!count) throw new UserError("Esa cita ya no está pendiente");
}
