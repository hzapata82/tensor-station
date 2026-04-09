"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getServices(businessId: string) {
  return await prisma.service.findMany({
    where: { businessId },
    orderBy: { name: "asc" },
  });
}

export async function createService(
  businessId: string,
  data: {
    name: string;
    description?: string;
    durationMinutes: number;
    price: number;
    materialIds?: string[];
  }
) {
  const service = await prisma.service.create({
    data: {
      businessId,
      name: data.name,
      description: data.description,
      durationMinutes: data.durationMinutes,
      price: data.price,
    },
  });

  if (data.materialIds && data.materialIds.length > 0) {
    await prisma.serviceMaterial.createMany({
      data: data.materialIds.map((materialId) => ({
        serviceId: service.id,
        inventoryItemId: materialId,
        estimatedQty: 1,
      })),
    });
  }

  revalidatePath("/dashboard/servicios");
  return service;
}

export async function updateService(
  serviceId: string,
  data: {
    name?: string;
    description?: string;
    durationMinutes?: number;
    price?: number;
    isActive?: boolean;
  }
) {
  const service = await prisma.service.update({
    where: { id: serviceId },
    data,
  });

  revalidatePath("/dashboard/servicios");
  return service;
}

export async function deleteService(serviceId: string) {
  await prisma.service.delete({
    where: { id: serviceId },
  });

  revalidatePath("/dashboard/servicios");
}

export async function toggleServiceActive(serviceId: string) {
  const service = await prisma.service.findUnique({
    where: { id: serviceId },
  });

  if (!service) {
    throw new Error("Servicio no encontrado");
  }

  const updated = await prisma.service.update({
    where: { id: serviceId },
    data: { isActive: !service.isActive },
  });

  revalidatePath("/dashboard/servicios");
  return updated;
}

export async function getServiceMaterials(serviceId: string) {
  return await prisma.serviceMaterial.findMany({
    where: { serviceId },
    include: { inventoryItem: true },
  });
}

export async function updateServiceMaterials(serviceId: string, materialIds: string[]) {
  await prisma.serviceMaterial.deleteMany({
    where: { serviceId },
  });

  if (materialIds.length > 0) {
    await prisma.serviceMaterial.createMany({
      data: materialIds.map((materialId) => ({
        serviceId,
        inventoryItemId: materialId,
        estimatedQty: 1,
      })),
    });
  }

  revalidatePath("/dashboard/servicios");
}
