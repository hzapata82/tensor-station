import { z } from "zod";
import type { Business, Item } from "@/generated/prisma/client";
import { prisma } from "@/lib/db";
import { UserError } from "@/lib/errors";
import { clock, id, isoDate, optionalEmail, optionalText, paymentMethod, optional, money, requiredText } from "@/lib/schemas";
import { addDays, dayRange, formatClock, localDate, parseClock, toInstant, weekday } from "@/lib/time";
import { recordSale } from "./sales";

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

const slotInput = { itemId: id, date: isoDate, time: clock, notes: optionalText };

export const publicBookingInput = z.object({
  ...slotInput,
  name: requiredText("tu nombre"),
  email: z.string("Falta tu correo").trim().toLowerCase().pipe(z.email("El correo no es válido")),
  phone: requiredText("tu teléfono", 30),
});

export const ownerBookingInput = z
  .object({ ...slotInput, clientId: optional(id), name: optionalText, email: optionalEmail, phone: optionalText })
  .refine((v) => v.clientId || v.name, "Elige un cliente o escribe el nombre de uno nuevo");

async function insertBooking(business: Business, item: Bookable, clientId: string, slot: { date: string; time: string; notes: string | null }) {
  const startsAt = toInstant(slot.date, parseClock(slot.time), business.timezone);
  const endsAt = new Date(startsAt.getTime() + item.durationMinutes * MINUTE);
  try {
    return await prisma.$transaction(async (tx) => {
      // Una a la vez por negocio: si no, varias inserciones traslapadas se esperan entre sí y la base las aborta.
      await tx.$queryRaw`SELECT 1 FROM businesses WHERE id = ${business.id} FOR NO KEY UPDATE`;
      return tx.booking.create({
        data: {
          businessId: business.id,
          clientId,
          itemId: item.id,
          startsAt,
          endsAt,
          blockedUntil: new Date(endsAt.getTime() + business.bufferMinutes * MINUTE),
          price: item.price,
          notes: slot.notes,
        },
        include: { client: true, item: true },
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
  return insertBooking(business, item, client.id, data);
}

/** Cita creada por el dueño: puede salirse del horario de atención, pero no traslaparse. */
export async function bookAsOwner(business: Business, input: z.input<typeof ownerBookingInput>) {
  const data = ownerBookingInput.parse(input);
  const item = await getBookable(business.id, data.itemId);
  let client = data.clientId
    ? await prisma.client.findFirst({ where: { id: data.clientId, businessId: business.id } })
    : data.email
      ? await prisma.client.findUnique({ where: { businessId_email: { businessId: business.id, email: data.email } } })
      : null;
  if (data.clientId && !client) throw new UserError("No encontramos ese cliente");
  client ??= await prisma.client.create({ data: { businessId: business.id, name: data.name!, email: data.email, phone: data.phone } });
  return insertBooking(business, item, client.id, data);
}

export async function closeBooking(businessId: string, bookingId: string, status: "CANCELLED" | "NO_SHOW") {
  const { count } = await prisma.booking.updateMany({ where: { id: bookingId, businessId, status: "CONFIRMED" }, data: { status } });
  if (!count) throw new UserError("Esa cita ya no está pendiente");
}

export const completeInput = z.object({ paid: money("el monto cobrado"), method: paymentMethod });

/** Termina la cita y registra su venta y su cobro en una sola operación. */
export async function completeBooking(businessId: string, bookingId: string, input: z.input<typeof completeInput>) {
  const { paid, method } = completeInput.parse(input);
  return prisma.$transaction(async (tx) => {
    const { count } = await tx.booking.updateMany({ where: { id: bookingId, businessId, status: "CONFIRMED" }, data: { status: "COMPLETED" } });
    if (!count) throw new UserError("Esa cita ya no está pendiente");
    const booking = await tx.booking.findUniqueOrThrow({ where: { id: bookingId } });
    return recordSale(tx, businessId, {
      clientId: booking.clientId,
      bookingId,
      itemId: booking.itemId,
      quantity: "1",
      unitPrice: booking.price,
      paid,
      method,
    });
  });
}
