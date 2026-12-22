import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ActionForm from "@/components/ActionForm";
import ClientFields from "@/components/ClientFields";
import TopBar from "@/components/layout/TopBar";
import { prisma } from "@/lib/db";
import { formatDate, formatMoney, formatQuantity, formatTime } from "@/lib/format";
import { requireBusiness } from "@/lib/session";
import { saveClientAction } from "../../actions";

export const metadata: Metadata = { title: "Cliente" };

const status = { CONFIRMED: "Confirmada", COMPLETED: "Terminada", CANCELLED: "Cancelada", NO_SHOW: "No asistió" };

export default async function ClientePage({ params }: { params: Promise<{ id: string }> }) {
  const { id: businessId, timezone, currency } = await requireBusiness();
  const client = await prisma.client.findFirst({
    where: { id: (await params).id, businessId },
    include: {
      bookings: { include: { item: true }, orderBy: { startsAt: "desc" }, take: 50 },
      sales: { where: { bookingId: null }, include: { lines: { include: { item: true } } }, orderBy: { soldAt: "desc" }, take: 50 },
    },
  });
  if (!client) notFound();

  return (
    <>
      <TopBar title={client.name} subtitle={`Cliente desde ${formatDate(client.createdAt, timezone)}`}>
        <Link href="/dashboard/clientes" className="btn-secondary">Volver a clientes</Link>
      </TopBar>
      <div className="page-body split">
        <div>
          <section className="card panel">
            <h3>Citas</h3>
            {client.bookings.length === 0 && <p className="muted">Sin citas todavía.</p>}
            {client.bookings.map((b) => (
              <p key={b.id} style={{ padding: "8px 0" }}>
                <strong>{formatDate(b.startsAt, timezone)}, {formatTime(b.startsAt, timezone)}</strong> · {b.item.name} · {formatMoney(b.price, currency)} · {status[b.status]}
              </p>
            ))}
          </section>
          {client.sales.length > 0 && (
            <section className="card panel">
              <h3>Compras sin cita</h3>
              {client.sales.map((s) => (
                <p key={s.id} style={{ padding: "8px 0" }}>
                  <strong>{formatDate(s.soldAt, timezone)}</strong> · {s.lines.map((l) => `${formatQuantity(l.quantity)} × ${l.item.name}`).join(", ")}
                </p>
              ))}
            </section>
          )}
        </div>
        <section className="card panel">
          <h3>Datos</h3>
          <ActionForm action={saveClientAction.bind(null, client.id)} submit="Guardar"><ClientFields client={client} /></ActionForm>
        </section>
      </div>
    </>
  );
}
