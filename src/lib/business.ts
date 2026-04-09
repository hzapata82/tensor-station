"use server";

import { prisma } from "@/lib/db";

export async function getCurrentBusinessId(): Promise<string> {
  const business = await prisma.business.findFirst({
    where: { isActive: true },
    select: { id: true },
  });
  
  if (business) {
    return business.id;
  }
  
  const newBusiness = await prisma.business.create({
    data: {
      name: "Mi Consultorio",
      slug: "mi-consultorio",
      ownerId: "demo-user-id",
    },
    select: { id: true },
  });
  
  return newBusiness.id;
}
