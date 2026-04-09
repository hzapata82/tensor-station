"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function updateUserProfile(
  userId: string,
  data: {
    name?: string;
    phone?: string;
    image?: string;
    professionalLicense?: string;
    specialty?: string;
  }
) {
  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      name: data.name,
      phone: data.phone,
      image: data.image,
    },
  });

  revalidatePath("/dashboard/ajustes");
  return user;
}

export async function updateBusiness(
  businessId: string,
  data: {
    name?: string;
    address?: string;
    city?: string;
    state?: string;
    phone?: string;
    logo?: string;
  }
) {
  const business = await prisma.business.update({
    where: { id: businessId },
    data,
  });

  revalidatePath("/dashboard/ajustes");
  return business;
}

export async function getBusinessSettings(businessId: string) {
  return await prisma.business.findUnique({
    where: { id: businessId },
  });
}

export async function getUserSettings(userId: string) {
  return await prisma.user.findUnique({
    where: { id: userId },
  });
}
