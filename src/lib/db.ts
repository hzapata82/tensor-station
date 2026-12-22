import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

function createClient() {
  const connectionString = process.env.DATABASE_URL;
  // Compilar no consulta la base, así que las vistas previas pueden no tenerla.
  if (!connectionString && process.env.NEXT_PHASE !== "phase-production-build") throw new Error("Falta la variable DATABASE_URL");
  return new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
