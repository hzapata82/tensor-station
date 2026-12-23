import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import type { Business } from "@/generated/prisma/client";
import { auth } from "./auth";
import { prisma } from "./db";

/** Tasas como números, listas para calcular precios en el navegador. */
export const businessTaxes = (b: Pick<Business, "ivaPct" | "isrBasis" | "isrPct">) => ({ ivaPct: Number(b.ivaPct), isrBasis: b.isrBasis, isrPct: Number(b.isrPct) });

export const getSession = cache(async () => auth.api.getSession({ headers: await headers() }));

export async function requireUser() {
  const session = await getSession();
  if (!session) redirect("/entrar");
  return session.user;
}

/**
 * Única fuente del negocio activo. Toda página y acción privada empieza aquí;
 * el identificador nunca se acepta desde el navegador.
 */
export const requireBusiness = cache(async () => {
  const user = await requireUser();
  const business = await prisma.business.findUnique({ where: { ownerId: user.id } });
  if (!business) redirect("/inicio");
  return business;
});
