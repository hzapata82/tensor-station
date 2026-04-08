"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getClientFiles(clientId: string) {
  return prisma.clientFile.findMany({
    where: { clientId },
    orderBy: { uploadedAt: "desc" },
  });
}

export async function uploadClientFile(
  clientId: string,
  businessId: string,
  data: {
    fileName: string;
    fileUrl: string;
    fileType: string;
    fileSize: number;
    description?: string;
  }
) {
  const file = await prisma.clientFile.create({
    data: {
      clientId,
      businessId,
      fileName: data.fileName,
      fileUrl: data.fileUrl,
      fileType: data.fileType,
      fileSize: data.fileSize,
      description: data.description || null,
    },
  });

  revalidatePath("/dashboard/clientes");
  return file;
}

export async function deleteClientFile(fileId: string) {
  await prisma.clientFile.delete({
    where: { id: fileId },
  });

  revalidatePath("/dashboard/clientes");
}