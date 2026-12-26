import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ActionForm from "@/components/ActionForm";
import ClientFields from "@/components/ClientFields";
import TopBar from "@/components/layout/TopBar";
import SalesTable from "@/components/SalesTable";
import { prisma } from "@/lib/db";
import { formatDate, formatMoney, formatTime } from "@/lib/format";
import { bookingStatus } from "@/lib/labels";
import { requireBusiness } from "@/lib/session";
import { listSales, type SaleSummary } from "@/server/sales";
import { saveClientAction } from "../../actions";

export const metadata: Metadata = { title: "Cliente" };

export default async function ClientePage({ params }: { params: Promise<{ id: string }> }) {
  const { id: businessId, timezone, currency } = await requireBusiness();
  const { id } = await params;
  const [client, sales] = await Promise.all([
    prisma.client.findFirst({ where: { id, businessId }, include: { bookings: { include: { item: true }, orderBy: { startsAt: "desc" }, take: 50 } } }),
    listSales(businessId, { clientId: id }),
  ]);
  if (!client) notFound();
  const valid = sales.filter((s) => !s.cancelledAt);
  const sum = (pick: (sale: SaleSummary) => { toString(): string } | null) => formatMoney(valid.reduce((total, s) => total + Number(pick(s) ?? 0), 0), currency);

  return (
    <>
      <TopBar title={client.name} subtitle={`Cliente desde ${formatDate(client.createdAt, timezone)}`}>
        <div className="row">
          <Link href="/dashboard/clientes" className="btn-secondary">Volver a clientes</Link>
          <Link href={`/dashboard/ventas/nueva?cliente=${client.id}`} className="btn-primary">Nueva venta</Link>
        </div>
      </TopBar>
      <div className="page-body split">
        <div>
          {sales.length > 0 && (
            <div className="stats-grid">
              {[["Te ha comprado", sum((s) => s.total)], ["Te ha dejado", sum((s) => s.profit)], ["Te debe", sum((s) => s.balance)]].map(([label, value]) => (
                <div key={label} className="stat-card">
                  <div><div className="stat-value">{value}</div><div className="stat-label">{label}</div></div>
                </div>
              ))}
            </div>
          )}
          <h3 style={{ marginBottom: 12 }}>Ventas</h3>
          {sales.length > 0 ? <SalesTable sales={sales} timezone={timezone} currency={currency} showClient={false} /> : <div className="card empty" style={{ marginBottom: 24 }}>Todavía no le has vendido nada.</div>}
          {client.bookings.length > 0 && (
            <section className="card panel">
              <h3>Citas</h3>
              {client.bookings.map((b) => (
                <p key={b.id} className="row between" style={{ padding: "8px 0" }}>
                  <span><strong>{formatDate(b.startsAt, timezone)}, {formatTime(b.startsAt, timezone)}</strong> · {b.item?.name ?? b.subject}</span>
                  <span className={`badge ${bookingStatus[b.status][1]}`}>{bookingStatus[b.status][0]}</span>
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
