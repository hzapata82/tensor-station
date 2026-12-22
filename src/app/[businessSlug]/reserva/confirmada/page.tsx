import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { emailEnabled } from "@/lib/email";
import { formatDay } from "@/lib/format";
import { clock, isoDate } from "@/lib/schemas";

export const metadata: Metadata = { title: "Cita confirmada", robots: { index: false } };

interface Props {
  params: Promise<{ businessSlug: string }>;
  searchParams: Promise<{ servicio?: string; fecha?: string; hora?: string }>;
}

export default async function ConfirmadaPage({ params, searchParams }: Props) {
  const query = await searchParams;
  const date = isoDate.safeParse(query.fecha).data;
  const time = clock.safeParse(query.hora).data;
  const business = await prisma.business.findUnique({
    where: { slug: (await params).businessSlug },
    include: { items: { where: { id: String(query.servicio ?? "") } } },
  });
  if (!business?.items[0] || !date || !time) notFound();
  return (
    <main className="public-page">
      <div className="card panel" style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: 26, marginBottom: 12 }}>Tu cita quedó confirmada</h1>
        <p><strong>{business.items[0].name}</strong></p>
        <p>{formatDay(date)}, {time}</p>
        <p className="muted" style={{ marginTop: 16 }}>
          {emailEnabled() && "Te enviamos los datos por correo. "}
          Para cambiarla o cancelarla, comunícate con {business.name}{business.phone && ` al ${business.phone}`}.
        </p>
      </div>
    </main>
  );
}
