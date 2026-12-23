import type { Metadata } from "next";
import Link from "next/link";
import TopBar from "@/components/layout/TopBar";
import SaleForm from "@/components/SaleForm";
import { prisma } from "@/lib/db";
import { formatDate } from "@/lib/format";
import { id } from "@/lib/schemas";
import { requireBusiness } from "@/lib/session";
import { localDate } from "@/lib/time";
import { loadCosts } from "@/server/costing";

export const metadata: Metadata = { title: "Nueva venta" };

export default async function NuevaVentaPage({ searchParams }: { searchParams: Promise<{ cita?: string; cliente?: string }> }) {
  const { id: businessId, timezone, currency, ivaPct } = await requireBusiness();
  const query = await searchParams;
  const bookingId = id.safeParse(query.cita).data;
  const booking = bookingId
    ? await prisma.booking.findFirst({ where: { id: bookingId, businessId, status: { in: ["CONFIRMED", "COMPLETED"] }, sale: null }, include: { client: true } })
    : null;
  const [items, clients, costs] = await Promise.all([
    prisma.item.findMany({
      where: { businessId, kind: { in: ["PRODUCT", "SERVICE"] }, OR: [{ isActive: true, deletedAt: null, price: { not: null } }, { id: booking?.itemId ?? "" }] },
      include: { unit: true },
      orderBy: { name: "asc" },
    }),
    prisma.client.findMany({ where: { businessId }, select: { id: true, name: true }, orderBy: { name: "asc" } }),
    loadCosts(prisma, businessId),
  ]);

  return (
    <>
      <TopBar title="Nueva venta" subtitle={booking ? `De la cita de ${booking.client.name}, ${formatDate(booking.startsAt, timezone)}` : "Uno o varios productos y servicios"}>
        <Link href="/dashboard/ventas" className="btn-secondary">Volver</Link>
      </TopBar>
      <div className="page-body">
        {query.cita && !booking && <p className="notice notice-warn">Esa cita ya tiene una venta o fue cancelada.</p>}
        {items.length === 0 ? (
          <div className="card empty">
            <p>Para registrar una venta, primero <Link href="/dashboard/productos/nuevo" className="link">agrega un producto o servicio</Link> con su precio.</p>
          </div>
        ) : (
          <SaleForm
            items={items.map((i) => {
              const cost = costs.get(i.id);
              return { id: i.id, name: i.name, kind: i.kind as "PRODUCT" | "SERVICE", price: i.price?.toString() ?? "", unit: i.unit?.symbol ?? null, cost: cost ? Number(cost) : null, ivaPct: i.chargesIva ? Number(ivaPct) : 0 };
            })}
            clients={clients}
            today={localDate(new Date(), timezone)}
            currency={currency}
            initial={{
              bookingId: booking?.id,
              itemId: booking?.itemId ?? undefined,
              price: booking?.price?.toString(),
              clientId: booking?.clientId ?? clients.find((c) => c.id === query.cliente)?.id,
            }}
          />
        )}
      </div>
    </>
  );
}
