"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

const AVATAR_COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#8B5CF6", "#EF4444", "#EC4899", "#14B8A6", "#F97316"];

function getRandomAvatarColor() {
  return AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];
}

export async function getBusinessId(): Promise<string> {
  const business = await prisma.business.findFirst({
    where: { isActive: true },
    select: { id: true },
  });
  return business?.id || "demo-business-id";
}

export async function getClients(businessId: string) {
  const clients = await prisma.client.findMany({
    where: { businessId },
    orderBy: { createdAt: "desc" },
  });

  const clientsWithStats = await Promise.all(
    clients.map(async (client) => {
      const bookings = await prisma.booking.count({
        where: { clientId: client.id },
      });

      const revenueResult = await prisma.bookingService.findMany({
        where: {
          booking: { clientId: client.id, status: "COMPLETED" },
        },
        select: { price: true },
      });

      const totalRevenue = revenueResult.reduce((sum, bs) => sum + Number(bs.price), 0);

      return {
        ...client,
        totalServices: bookings,
        totalRevenue,
        avatar: getRandomAvatarColor(),
      };
    })
  );

  return clientsWithStats;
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

export async function getClientById(clientId: string) {
  return prisma.client.findUnique({
    where: { id: clientId },
  });
}

export async function createClient(
  businessId: string,
  data: {
    firstName: string;
    lastName: string;
    email?: string | null;
    phone?: string | null;
    birthDate?: Date | null;
    notes?: string | null;
    notesType?: string;
  }
) {
  if (data.email) {
    const existingClient = await prisma.client.findFirst({
      where: {
        businessId,
        email: data.email.toLowerCase(),
      },
    });

    if (existingClient) {
      throw new Error("Ya existe un cliente con este correo electrónico");
    }
  }

  const client = await prisma.client.create({
    data: {
      businessId,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email ? data.email.toLowerCase() : null,
      phone: data.phone || null,
      birthDate: data.birthDate || null,
      notes: data.notes || null,
      notesType: data.notesType || "Anotaciones",
    },
  });

  revalidatePath("/dashboard/clientes");
  return client;
}

export async function updateClient(clientId: string, data: Partial<{
  firstName: string;
  lastName: string;
  email: string | null;
  phone: string | null;
  birthDate: Date | null;
  notes: string | null;
  notesType: string;
}>) {
  const client = await prisma.client.update({
    where: { id: clientId },
    data,
  });

  revalidatePath("/dashboard/clientes");
  return client;
}

export async function updateClientNotes(clientId: string, notes: string) {
  return updateClient(clientId, { notes });
}

export async function updateClientNotesType(clientId: string, notesType: string) {
  return updateClient(clientId, { notesType });
}

export async function deleteClient(clientId: string) {
  await prisma.client.delete({
    where: { id: clientId },
  });

  revalidatePath("/dashboard/clientes");
}

export async function searchClients(businessId: string, query: string) {
  return prisma.client.findMany({
    where: {
      businessId,
      OR: [
        { firstName: { contains: query, mode: "insensitive" } },
        { lastName: { contains: query, mode: "insensitive" } },
        { email: { contains: query, mode: "insensitive" } },
        { phone: { contains: query, mode: "insensitive" } },
      ],
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getClientRevenue(clientId: string) {
  const bookings = await prisma.booking.findMany({
    where: { clientId, status: "COMPLETED" },
    include: {
      bookingServices: true,
    },
  });

  return bookings.reduce((total, booking) => {
    return total + booking.bookingServices.reduce((sum, bs) => sum + Number(bs.price), 0);
  }, 0);
}