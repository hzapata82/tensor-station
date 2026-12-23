import type { Metadata } from "next";
import Link from "next/link";
import TopBar from "@/components/layout/TopBar";
import { prisma } from "@/lib/db";
import { formatDay, formatMoney, formatTime } from "@/lib/format";
import { requireBusiness } from "@/lib/session";
import { dayRange, localDate, startOfMonth } from "@/lib/time";
import { getReport } from "@/server/sales";

export const metadata: Metadata = { title: "Panel principal" };

export default async function DashboardPage() {
  const business = await requireBusiness();
  const { id: businessId, timezone, currency } = business;
  const today = localDate(new Date(), timezone);
  const [bookings, report, services, days] = await Promise.all([
    prisma.booking.findMany({
      where: { businessId, startsAt: dayRange(today, today, timezone), status: { in: ["CONFIRMED", "COMPLETED"] } },
      include: { client: true, item: true },
      orderBy: { startsAt: "asc" },
    }),
    getReport(businessId, dayRange(startOfMonth(today), today, timezone)),
    prisma.item.count({ where: { businessId, kind: "SERVICE", isActive: true, deletedAt: null } }),
    prisma.businessSchedule.count({ where: { businessId } }),
  ]);
  const stats = [
    { label: "Citas de hoy", value: String(bookings.length) },
    { label: "Ventas del mes", value: formatMoney(report.revenue, currency) },
    { label: "Utilidad del mes", value: formatMoney(report.profit, currency) },
    { label: "Por cobrar", value: formatMoney(report.receivable, currency) },
  ];

  return (
    <>
      <TopBar title="Panel principal" subtitle={formatDay(today)}>
        <Link href={`/${business.slug}/reserva`} className="btn-secondary" target="_blank">Ver mi página de reservas</Link>
      </TopBar>
      <div className="page-body">
        {services === 0 && (
          <p className="notice notice-warn">
            Para recibir citas, <Link href="/dashboard/productos/nuevo" className="link">agrega tu primer servicio</Link>.
          </p>
        )}
        {days === 0 && (
          <p className="notice notice-warn">
            No tienes días de atención. <Link href="/dashboard/ajustes" className="link">Configura tu horario</Link>.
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
        <section className="card panel">
          <h3>Citas de hoy</h3>
          {bookings.length === 0 ? (
            <p className="muted">No tienes citas para hoy.</p>
          ) : (
            bookings.map((b) => (
              <p key={b.id} style={{ padding: "8px 0" }}>
                <strong>{formatTime(b.startsAt, timezone)}</strong> · {b.client.name} · {b.item.name}
                {b.status === "COMPLETED" && <span className="badge badge-success" style={{ marginLeft: 8 }}>Terminada</span>}
              </p>
            ))
          )}
          <p style={{ marginTop: 12 }}><Link href="/dashboard/agenda" className="link">Abrir agenda</Link></p>
        </section>
      </div>
    </>
  );
}
