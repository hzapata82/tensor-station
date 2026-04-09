"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getPrescriptions(businessId: string) {
  const clients = await prisma.client.findMany({
    where: { businessId },
    select: { id: true },
  });
  const clientIds = clients.map((c) => c.id);

  return await prisma.prescription.findMany({
    where: { clientId: { in: clientIds } },
    orderBy: { createdAt: "desc" },
    include: { client: true, bookingService: { include: { service: true } } },
  });
}

export async function createPrescription(
  bookingServiceId: string,
  clientId: string,
  data: {
    content: string;
    diagnosis?: string;
    professionalLicense?: string;
  }
) {
  const prescription = await prisma.prescription.create({
    data: {
      bookingServiceId,
      clientId,
      content: data.content,
      diagnosis: data.diagnosis,
      professionalLicense: data.professionalLicense,
    },
  });

  revalidatePath("/dashboard/recetas");
  return prescription;
}

export async function getPrescriptionById(prescriptionId: string) {
  return await prisma.prescription.findUnique({
    where: { id: prescriptionId },
    include: { client: true, bookingService: { include: { service: true, booking: true } } },
  });
}
