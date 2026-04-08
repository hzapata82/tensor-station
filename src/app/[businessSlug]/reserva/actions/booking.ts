"use server";

import { prisma } from "@/lib/db";

export async function getBusinessInfo(businessSlug: string) {
  const business = await prisma.business.findUnique({
    where: { slug: businessSlug, isActive: true },
    select: {
      id: true,
      name: true,
      description: true,
      phone: true,
      address: true,
      city: true,
      logoUrl: true,
    },
  });
  return business;
}

export async function getActiveServices(businessId: string) {
  const services = await prisma.service.findMany({
    where: { businessId, isActive: true },
    orderBy: { name: "asc" },
  });
  return services;
}

export async function createBooking(
  businessId: string,
  data: {
    serviceId: string;
    clientName: string;
    clientEmail: string;
    clientPhone: string;
    date: Date;
    time: string;
    notes?: string;
  }
) {
  const service = await prisma.service.findUnique({
    where: { id: data.serviceId },
  });

  if (!service) {
    throw new Error("Servicio no encontrado");
  }

  const [hours, minutes] = data.time.split(":").map(Number);
  const startTime = new Date(data.date);
  startTime.setHours(hours, minutes, 0, 0);

  const endTime = new Date(startTime);
  endTime.setMinutes(endTime.getMinutes() + service.durationMinutes);

  const booking = await prisma.booking.create({
    data: {
      businessId,
      startTime,
      endTime,
      status: "PENDING",
      notes: data.notes,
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

  return booking;
}