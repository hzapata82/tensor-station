import { describe, expect, it } from "vitest";
import { prisma } from "@/lib/db";
import { addDays, localDate } from "@/lib/time";
import { availableSlots, bookAsOwner, bookPublic, closeBooking } from "@/server/booking";
import { newBusiness, sellable } from "../helpers";

const day = addDays(localDate(new Date(), "America/Mexico_City"), 10);
const person = (n: number | string = 1) => ({ name: `Cliente ${n}`, email: `cliente${n}@prueba.test`, phone: "5555555555" });

describe("disponibilidad", () => {
  it("un servicio largo no invade el descanso ni el cierre", async () => {
    const b = await newBusiness();
    const slots = await availableSlots(b, 90, day);
    expect(slots).toContain("11:30");
    expect(slots).not.toContain("12:00"); // terminaría 13:30, dentro del descanso
    expect(slots).toContain("16:30");
    expect(slots).not.toContain("17:00");
  });

  it("respeta el margen antes y después de cada cita", async () => {
    let b = await newBusiness();
    b = await prisma.business.update({ where: { id: b.id }, data: { bufferMinutes: 15 } });
    const item = await sellable(b.id, "SERVICE", "Consulta", "500", "30");
    await bookPublic(b, { ...person(), itemId: item, date: day, time: "10:00" });
    const slots = await availableSlots(b, 30, day);
    expect(slots).toContain("09:00");
    for (const taken of ["09:30", "10:00", "10:30"]) expect(slots).not.toContain(taken);
    expect(slots).toContain("11:00");
  });

  it("no ofrece horas pasadas, sin anticipación ni días cerrados", async () => {
    const b = await newBusiness();
    const now = new Date(`${day}T16:10:00Z`); // 10:10 en Ciudad de México
    expect((await availableSlots(b, 30, day, now))[0]).toBe("11:30");
    expect(await availableSlots(b, 30, addDays(day, -1), now)).toEqual([]);
    await prisma.businessSchedule.deleteMany({ where: { businessId: b.id } });
    expect(await availableSlots(b, 30, day)).toEqual([]);
  });
});

describe("reservas", () => {
  it.each([
    ["America/Mexico_City", "T16:00:00.000Z"],
    ["America/Tijuana", null],
    ["Europe/Madrid", null],
  ])("guarda las 10:00 locales en %s", async (timezone, utc) => {
    const b = await newBusiness("Zona", timezone);
    const item = await sellable(b.id, "SERVICE", "Consulta", "500", "30");
    const booking = await bookPublic(b, { ...person(), itemId: item, date: day, time: "10:00" });
    const local = new Intl.DateTimeFormat("en-GB", { timeZone: timezone, hour: "2-digit", minute: "2-digit" }).format(booking.startsAt);
    expect(local).toBe("10:00");
    if (utc) expect(booking.startsAt.toISOString()).toBe(`${day}${utc}`);
  });

  it("de ocho solicitudes simultáneas para la misma hora solo entra una", async () => {
    const b = await newBusiness();
    const item = await sellable(b.id, "SERVICE", "Consulta", "500", "30");
    // Varias rondas: un bloqueo mutuo en la base no aparece siempre a la primera.
    for (const time of ["09:00", "10:00", "11:00", "12:00", "15:00"]) {
      const results = await Promise.allSettled(
        Array.from({ length: 8 }, (_, n) => bookPublic(b, { ...person(`${time.slice(0, 2)}-${n}`), itemId: item, date: day, time })),
      );
      expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1);
      for (const r of results) if (r.status === "rejected") expect(String(r.reason)).toMatch(/horario/);
    }
  });

  it("guarda los datos del cliente sin sobrescribir los que ya tenía", async () => {
    const b = await newBusiness();
    const item = await sellable(b.id, "SERVICE", "Consulta", "500", "30");
    const first = await bookPublic(b, { ...person(), itemId: item, date: day, time: "10:00" });
    const second = await bookPublic(b, { ...person(), name: "Otro nombre", itemId: item, date: day, time: "11:00" });
    expect(second.clientId).toBe(first.clientId);
    expect(second.client.name).toBe("Cliente 1");
  });

  it("limita las citas pendientes por persona", async () => {
    const b = await newBusiness();
    const item = await sellable(b.id, "SERVICE", "Consulta", "500", "30");
    for (const time of ["09:00", "10:00", "11:00"]) await bookPublic(b, { ...person(), itemId: item, date: day, time });
    await expect(bookPublic(b, { ...person(), itemId: item, date: day, time: "15:00" })).rejects.toThrow("pendientes");
  });

  it("cancelar libera el horario", async () => {
    const b = await newBusiness();
    const item = await sellable(b.id, "SERVICE", "Consulta", "500", "30");
    const booking = await bookPublic(b, { ...person(), itemId: item, date: day, time: "10:00" });
    await closeBooking(b.id, booking.id, "CANCELLED");
    await bookPublic(b, { ...person(2), itemId: item, date: day, time: "10:00" });
    await expect(closeBooking(b.id, booking.id, "COMPLETED")).rejects.toThrow("pendiente");
  });

  it("el dueño puede agendar fuera de horario, pero no encima de otra cita", async () => {
    const b = await newBusiness();
    const item = await sellable(b.id, "SERVICE", "Consulta", "500", "30");
    const slot = { itemId: item, date: day, time: "20:00", name: "Nueva" };
    await bookAsOwner(b, slot);
    await expect(bookAsOwner(b, { ...slot, time: "20:15" })).rejects.toThrow("ocupado");
  });
});

describe("citas que no son ventas", () => {
  it("se puede agendar un asunto sin servicio, y terminarlo no registra una venta", async () => {
    const b = await newBusiness();
    const slot = { date: day, time: "10:00", name: "Ana" };
    await expect(bookAsOwner(b, slot)).rejects.toThrow("asunto");
    const visit = await bookAsOwner(b, { ...slot, subject: "Visita para cotizar", durationMinutes: "90" });
    expect(visit.endsAt.getTime() - visit.startsAt.getTime()).toBe(90 * 60_000);
    expect(await availableSlots(b, 30, day)).not.toContain("11:00");
    await closeBooking(b.id, visit.id, "COMPLETED");
    expect(await prisma.sale.count({ where: { businessId: b.id } })).toBe(0);
  });

  it("un servicio sin duración se vende, pero no se reserva", async () => {
    const b = await newBusiness();
    const flete = await sellable(b.id, "SERVICE", "Flete", "300");
    await expect(bookPublic(b, { ...person(), itemId: flete, date: day, time: "10:00" })).rejects.toThrow("no está disponible");
  });
});
