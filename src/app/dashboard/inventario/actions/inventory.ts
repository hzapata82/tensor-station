"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getInventoryItems(businessId: string) {
  return await prisma.inventoryItem.findMany({
    where: { businessId },
    orderBy: { name: "asc" },
  });
}

export async function createInventoryItem(
  businessId: string,
  data: {
    name: string;
    description?: string;
    category: "TOOL" | "MATERIAL" | "CONSUMABLE" | "EQUIPMENT" | "OTHER";
    quantity: number;
    minStock: number;
    unitPrice: number;
    unit: string;
  }
) {
  const item = await prisma.inventoryItem.create({
    data: {
      businessId,
      name: data.name,
      description: data.description,
      category: data.category,
      quantity: data.quantity,
      minStock: data.minStock,
      unitPrice: data.unitPrice,
      unit: data.unit,
    },
  });

  if (data.quantity > 0) {
    await prisma.inventoryMovement.create({
      data: {
        inventoryItemId: item.id,
        type: "ENTRY",
        quantity: data.quantity,
        reason: "Stock inicial",
      },
    });
  }

  revalidatePath("/dashboard/inventario");
  return item;
}

export async function updateInventoryItem(
  itemId: string,
  data: {
    name?: string;
    description?: string;
    category?: "TOOL" | "MATERIAL" | "CONSUMABLE" | "EQUIPMENT" | "OTHER";
    minStock?: number;
    unitPrice?: number;
    unit?: string;
  }
) {
  const item = await prisma.inventoryItem.update({
    where: { id: itemId },
    data,
  });

  revalidatePath("/dashboard/inventario");
  return item;
}

export async function deleteInventoryItem(itemId: string) {
  await prisma.inventoryItem.delete({
    where: { id: itemId },
  });

  revalidatePath("/dashboard/inventario");
}

export async function addInventoryMovement(
  itemId: string,
  data: {
    type: "ENTRY" | "EXIT" | "ADJUSTMENT";
    quantity: number;
    reason?: string;
    bookingServiceId?: string;
  }
) {
  const item = await prisma.inventoryItem.findUnique({
    where: { id: itemId },
  });

  if (!item) {
    throw new Error("Item no encontrado");
  }

  let newQuantity = Number(item.quantity);

  if (data.type === "ENTRY") {
    newQuantity += data.quantity;
  } else if (data.type === "EXIT") {
    newQuantity -= data.quantity;
    if (newQuantity < 0) {
      throw new Error("Stock insuficiente");
    }
  } else if (data.type === "ADJUSTMENT") {
    newQuantity = data.quantity;
  }

  await prisma.$transaction([
    prisma.inventoryItem.update({
      where: { id: itemId },
      data: { quantity: newQuantity },
    }),
    prisma.inventoryMovement.create({
      data: {
        inventoryItemId: itemId,
        type: data.type,
        quantity: data.quantity,
        reason: data.reason,
        bookingServiceId: data.bookingServiceId,
      },
    }),
  ]);

  revalidatePath("/dashboard/inventario");
}

export async function getInventoryMovements(businessId: string, limit: number = 20) {
  const items = await prisma.inventoryItem.findMany({
    where: { businessId },
    select: { id: true },
  });

  const itemIds = items.map((i) => i.id);

  return await prisma.inventoryMovement.findMany({
    where: { inventoryItemId: { in: itemIds } },
    orderBy: { createdAt: "desc" },
    take: limit,
    include: { inventoryItem: true },
  });
}
