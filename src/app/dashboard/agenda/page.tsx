import type { Metadata } from "next";
import Link from "next/link";
import ActionForm from "@/components/ActionForm";
import BookingForm from "@/components/BookingForm";
import TopBar from "@/components/layout/TopBar";
import { prisma } from "@/lib/db";
import { formatDay, formatMoney, formatTime } from "@/lib/format";
import { bookingStatus } from "@/lib/labels";
import { isoDate } from "@/lib/schemas";
import { requireBusiness } from "@/lib/session";
import { addDays, dayRange, localDate, startOfWeek } from "@/lib/time";
import { closeBookingAction } from "../actions";

export const metadata: Metadata = { title: "Agenda" };

export default async function AgendaPage({ searchParams }: { searchParams: Promise<{ semana?: string }> }) {
  const { id: businessId, timezone, currency } = await requireBusiness();
  const today = localDate(new Date(), timezone);
  const requested = isoDate.safeParse((await searchParams).semana);
  const monday = startOfWeek(requested.success ? requested.data : today);
  const [bookings, services, clients] = await Promise.all([
    prisma.booking.findMany({
      where: { businessId, startsAt: dayRange(monday, addDays(monday, 6), timezone) },
      include: { client: true, item: true, sale: true },
      orderBy: { startsAt: "asc" },
    }),
    prisma.item.findMany({ where: { businessId, kind: "SERVICE", isActive: true, deletedAt: null, price: { not: null }, durationMinutes: { not: null } }, orderBy: { name: "asc" } }),
    prisma.client.findMany({ where: { businessId }, orderBy: { name: "asc" } }),
  ]);

  return (
    <>
      <TopBar title="Agenda" subtitle={`Semana del ${formatDay(monday)}`}>
        <div className="row">
          <Link href={`?semana=${addDays(monday, -7)}`} className="btn-secondary btn-sm">Anterior</Link>
          <Link href="/dashboard/agenda" className="btn-secondary btn-sm">Hoy</Link>
          <Link href={`?semana=${addDays(monday, 7)}`} className="btn-secondary btn-sm">Siguiente</Link>
        </div>
      </TopBar>
      <div className="page-body split">
        <div>
          {Array.from({ length: 7 }, (_, i) => addDays(monday, i)).map((day) => {
            const list = bookings.filter((b) => localDate(b.startsAt, timezone) === day);
            return (
              <section key={day} className="card panel" style={{ marginBottom: 12, borderColor: day === today ? "var(--color-primary)" : undefined }}>
                <h3 style={{ marginBottom: list.length ? 12 : 0 }}>{formatDay(day)}</h3>
                {list.map((b) => {
                  const [label, badge] = bookingStatus[b.status];
                  return (
                    <div key={b.id} style={{ padding: "12px 0", borderTop: "1px solid var(--color-border-light)" }}>
                      <div className="row between">
                        <div>
                          <strong>{formatTime(b.startsAt, timezone)}–{formatTime(b.endsAt, timezone)}</strong>{" "}
                          <Link href={`/dashboard/clientes/${b.clientId}`} className="link">{b.client.name}</Link>
                          <p className="muted">{b.item?.name ?? b.subject}{b.price && ` · ${formatMoney(b.price, currency)}`}{b.client.phone && ` · ${b.client.phone}`}</p>
                          {b.notes && <p className="muted">{b.notes}</p>}
                        </div>
                        <span className={`badge ${badge}`}>{label}</span>
                      </div>
                      <div className="row" style={{ marginTop: 10 }}>
                        {b.sale ? (
                          <Link href={`/dashboard/ventas/${b.sale.id}`} className="link">Ver venta</Link>
                        ) : (
                          (b.status === "CONFIRMED" || b.status === "COMPLETED") && <Link href={`/dashboard/ventas/nueva?cita=${b.id}`} className="btn-secondary btn-sm">Registrar venta</Link>
                        )}
                        {b.status === "CONFIRMED" && (
                          <>
                            <ActionForm action={closeBookingAction.bind(null, b.id, "COMPLETED")} submit="Terminar sin venta" buttonClass="btn-secondary btn-sm" />
                            <ActionForm action={closeBookingAction.bind(null, b.id, "NO_SHOW")} submit="No asistió" buttonClass="btn-secondary btn-sm" />
                            <ActionForm action={closeBookingAction.bind(null, b.id, "CANCELLED")} submit="Cancelar cita" buttonClass="btn-danger btn-sm" confirm="¿Cancelar esta cita?" />
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </section>
            );
          })}
        </div>
        <section className="card panel">
          <h3>Nueva cita</h3>
          <BookingForm services={services.map((s) => ({ id: s.id, name: s.name, durationMinutes: s.durationMinutes! }))} clients={clients.map((c) => ({ id: c.id, name: c.name }))} today={today} />
        </section>
      </div>
    </>
  );
}
