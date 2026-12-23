import type { Metadata } from "next";
import Link from "next/link";
import TopBar from "@/components/layout/TopBar";
import SalesTable from "@/components/SalesTable";
import { prisma } from "@/lib/db";
import { formatDay, formatMoney, formatTime } from "@/lib/format";
import { requireBusiness } from "@/lib/session";
import { dayRange, localDate, startOfMonth } from "@/lib/time";
import { getReport, listSales } from "@/server/sales";

export const metadata: Metadata = { title: "Panel principal" };

export default async function DashboardPage() {
  const business = await requireBusiness();
  const { id: businessId, timezone, currency } = business;
  const today = localDate(new Date(), timezone);
  const [bookings, report, todaySales, latest, sellable, bookable, days] = await Promise.all([
    prisma.booking.findMany({
      where: { businessId, startsAt: dayRange(today, today, timezone), status: { in: ["CONFIRMED", "COMPLETED"] } },
      include: { client: true, item: true },
      orderBy: { startsAt: "asc" },
    }),
    getReport(businessId, dayRange(startOfMonth(today), today, timezone)),
    listSales(businessId, { range: dayRange(today, today, timezone) }),
    listSales(businessId, {}, 5),
    prisma.item.count({ where: { businessId, kind: { in: ["PRODUCT", "SERVICE"] }, price: { not: null }, deletedAt: null } }),
    prisma.item.count({ where: { businessId, kind: "SERVICE", isActive: true, deletedAt: null, durationMinutes: { not: null } } }),
    prisma.businessSchedule.count({ where: { businessId } }),
  ]);
  const stats = [
    { label: "Ventas de hoy", value: formatMoney(todaySales.reduce((sum, s) => sum + (s.cancelledAt ? 0 : Number(s.total)), 0), currency) },
    { label: "Ventas del mes", value: formatMoney(report.revenue, currency) },
    { label: "Utilidad del mes", value: formatMoney(report.profit, currency) },
    { label: "Por cobrar", value: formatMoney(report.receivable, currency) },
  ];

  return (
    <>
      <TopBar title="Panel principal" subtitle={formatDay(today)}>
        <div className="row">
          {bookable > 0 && <Link href={`/${business.slug}/reserva`} className="btn-secondary" target="_blank">Ver mi página de reservas</Link>}
          <Link href="/dashboard/ventas/nueva" className="btn-primary">Nueva venta</Link>
        </div>
      </TopBar>
      <div className="page-body">
        {sellable === 0 && (
          <p className="notice notice-warn">
            Para registrar ventas, <Link href="/dashboard/productos/nuevo" className="link">agrega tu primer producto o servicio</Link>.
          </p>
        )}
        {bookable > 0 && days === 0 && (
          <p className="notice notice-warn">
            Para recibir citas necesitas días de atención. <Link href="/dashboard/ajustes" className="link">Configura tu horario</Link>.
          </p>
        )}
        <div className="stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat-card">
              <div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
        {report.missingCost > 0 && (
          <p className="notice notice-warn">La utilidad está incompleta: {report.missingCost} conceptos vendidos no tenían todos sus costos.</p>
        )}
        {bookings.length > 0 && (
          <section className="card panel">
            <h3>Citas de hoy</h3>
            {bookings.map((b) => (
              <p key={b.id} style={{ padding: "8px 0" }}>
                <strong>{formatTime(b.startsAt, timezone)}</strong> · {b.client.name} · {b.item?.name ?? b.subject}
                {b.status === "COMPLETED" && <span className="badge badge-success" style={{ marginLeft: 8 }}>Terminada</span>}
              </p>
            ))}
            <p style={{ marginTop: 12 }}><Link href="/dashboard/agenda" className="link">Abrir agenda</Link></p>
          </section>
        )}
        <div className="row between" style={{ marginBottom: 12 }}>
          <h3>Últimas ventas</h3>
          {latest.length > 0 && <Link href="/dashboard/ventas" className="link">Ver todas</Link>}
        </div>
        {latest.length > 0 ? <SalesTable sales={latest} timezone={timezone} currency={currency} /> : <div className="card empty">Aquí verás lo último que vendas.</div>}
      </div>
    </>
  );
}
