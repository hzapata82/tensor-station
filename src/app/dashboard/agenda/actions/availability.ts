"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

interface TimeSlot {
  date: string;
  time: string;
  available: boolean;
}

interface AvailabilityParams {
  businessId: string;
  serviceId: string;
  date: Date;
}

interface BusinessHours {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  breakStart?: string | null;
  breakEnd?: string | null;
}

function parseTime(timeStr: string | null | undefined): number {
  if (!timeStr) return 0;
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours * 60 + minutes;
}

function formatTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

function getDayOfWeek(date: Date): number {
  return date.getDay();
}

export async function getBusinessHours(businessId: string): Promise<BusinessHours[]> {
  const schedules = await prisma.businessSchedule.findMany({
    where: { businessId, isActive: true },
  });
  return schedules;
}

export async function getServiceDuration(serviceId: string): Promise<number> {
  const service = await prisma.service.findUnique({
    where: { id: serviceId },
    select: { durationMinutes: true },
  });
  return service?.durationMinutes || 60;
}

export async function getExistingBookings(
  businessId: string,
  date: Date
): Promise<{ startTime: Date; endTime: Date }[]> {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  const bookings = await prisma.booking.findMany({
    where: {
      businessId,
      startTime: { gte: startOfDay, lte: endOfDay },
      status: { in: ["PENDING", "CONFIRMED", "IN_PROGRESS"] },
    },
    select: { startTime: true, endTime: true },
  });

  return bookings;
}

export async function getAvailableSlots(
  businessId: string,
  serviceId: string,
  date: Date,
  bufferMinutes: number = 15
): Promise<TimeSlot[]> {
  const [businessHours, serviceDuration, existingBookings] = await Promise.all([
    getBusinessHours(businessId),
    getServiceDuration(serviceId),
    getExistingBookings(businessId, date),
  ]);

  const dayOfWeek = getDayOfWeek(date);
  const daySchedule = businessHours.find(h => h.dayOfWeek === dayOfWeek);

  if (!daySchedule) {
    return [];
  }

  const slots: TimeSlot[] = [];
  const openTime = parseTime(daySchedule.startTime);
  const closeTime = parseTime(daySchedule.endTime);
  
  let breakStart = daySchedule.breakStart ? parseTime(daySchedule.breakStart) : 0;
  let breakEnd = daySchedule.breakEnd ? parseTime(daySchedule.breakEnd) : 0;

  const currentDate = new Date(date);
  
  for (let time = openTime; time + serviceDuration <= closeTime; time += 30) {
    const slotStart = new Date(currentDate);
    slotStart.setHours(Math.floor(time / 60), time % 60, 0, 0);
    
    const slotEnd = new Date(slotStart);
    slotEnd.setMinutes(slotEnd.getMinutes() + serviceDuration);

    const isInPast = slotStart < new Date();
    const isInBreak = breakStart > 0 && breakEnd > 0 && time >= breakStart && time < breakEnd;
    
    const hasConflict = existingBookings.some(booking => {
      const bookingStart = new Date(booking.startTime);
      const bookingEnd = new Date(booking.endTime);
      
      return (
        (slotStart >= bookingStart && slotStart < bookingEnd) ||
        (slotEnd > bookingStart && slotEnd <= bookingEnd) ||
        (slotStart <= bookingStart && slotEnd >= bookingEnd)
      );
    });

    const bufferTime = time - bufferMinutes;
    const hasBufferConflict = existingBookings.some(booking => {
      const bookingStart = new Date(booking.startTime);
      const bufferedStart = new Date(bookingStart);
      bufferedStart.setMinutes(bufferedStart.getMinutes() - bufferMinutes);
      
      const slotWithBuffer = new Date(slotStart);
      slotWithBuffer.setMinutes(slotWithBuffer.getMinutes() - bufferMinutes);
      
      return slotWithBuffer < bookingStart && slotWithBuffer >= bufferedStart;
    });

    const isAvailable = !isInPast && !isInBreak && !hasConflict && !hasBufferConflict;

    slots.push({
      date: date.toISOString().split("T")[0],
      time: formatTime(time),
      available: isAvailable,
    });
  }

  return slots;
}

export async function getWeeklyAvailability(
  businessId: string,
  serviceId: string,
  startDate: Date
): Promise<{ date: string; availableSlots: number }[]> {
  const weekAvailability: { date: string; availableSlots: number }[] = [];
  
  for (let i = 0; i < 7; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);
    
    const slots = await getAvailableSlots(businessId, serviceId, currentDate);
    const availableCount = slots.filter(s => s.available).length;
    
    weekAvailability.push({
      date: currentDate.toISOString().split("T")[0],
      availableSlots: availableCount,
    });
  }
  
  return weekAvailability;
}

export async function createBooking(
  businessId: string,
  data: {
    serviceId: string;
    clientId?: string;
    startTime: Date;
    endTime: Date;
    notes?: string;
  }
) {
  const service = await prisma.service.findUnique({
    where: { id: data.serviceId },
  });

  if (!service) {
    throw new Error("Servicio no encontrado");
  }

  const conflictingBookings = await prisma.booking.findMany({
    where: {
      businessId,
      status: { in: ["PENDING", "CONFIRMED", "IN_PROGRESS"] },
      OR: [
        { startTime: { lte: data.startTime }, endTime: { gt: data.startTime } },
        { startTime: { lt: data.endTime }, endTime: { gte: data.endTime } },
        { startTime: { gte: data.startTime }, endTime: { lte: data.endTime } },
      ],
    },
  });

  if (conflictingBookings.length > 0) {
    throw new Error("El horario seleccionado ya no está disponible");
  }

  const booking = await prisma.booking.create({
    data: {
      businessId,
      clientId: data.clientId || null,
      startTime: data.startTime,
      endTime: data.endTime,
      status: "PENDING",
      notes: data.notes || null,
    },
  });

  await prisma.bookingService.create({
    data: {
      bookingId: booking.id,
      serviceId: data.serviceId,
      price: service.price,
      status: "PENDING",
    },
  });

  revalidatePath("/dashboard/agenda");
  return booking;
}

export async function updateBookingStatus(
  bookingId: string,
  status: "PENDING" | "CONFIRMED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED" | "NO_SHOW"
) {
  const booking = await prisma.booking.update({
    where: { id: bookingId },
    data: { status },
  });

  revalidatePath("/dashboard/agenda");
  return booking;
}

export async function cancelBooking(bookingId: string) {
  const booking = await prisma.booking.update({
    where: { id: bookingId },
    data: { status: "CANCELLED" },
  });

  revalidatePath("/dashboard/agenda");
  return booking;
}

export async function getCurrentBusinessId(): Promise<string> {
  const business = await prisma.business.findFirst({
    where: { isActive: true },
    select: { id: true },
  });
  
  if (business) {
    return business.id;
  }
  
  const allBusinesses = await prisma.business.findMany({
    take: 1,
    select: { id: true },
  });
  
  if (allBusinesses.length > 0) {
    return allBusinesses[0].id;
  }
  
  return "demo-business-id";
}