import { PrismaPg } from "@prisma/adapter-pg";
import { attachDatabasePool } from "@vercel/functions";
import { Pool } from "pg";
import { PrismaClient } from "../generated/prisma/client";

/**
 * Supabase admite muy pocas conexiones en el puerto 5432, donde cada una queda apartada, y
 * varias instancias de Vercel las agotan. El 6543 las reparte por transacción.
 * DATABASE_URL conserva el 5432 porque las migraciones sí necesitan una conexión fija.
 */
export const appConnectionString = (url: string) => url.replace(/(\.pooler\.supabase\.com):5432\b/, "$1:6543");

function createClient() {
  const connectionString = process.env.DATABASE_URL;
  // Compilar no consulta la base, así que las vistas previas pueden no tenerla.
  if (!connectionString && process.env.NEXT_PHASE !== "phase-production-build") throw new Error("Falta la variable DATABASE_URL");
  const pool = new Pool({ connectionString: connectionString && appConnectionString(connectionString), max: 5, idleTimeoutMillis: 5_000 });
  attachDatabasePool(pool); // Cierra las conexiones libres antes de que Vercel suspenda la instancia.
  return new PrismaClient({ adapter: new PrismaPg(pool) });
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
