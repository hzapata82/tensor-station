import type { Metadata } from "next";
import Link from "next/link";
import ActionForm from "@/components/ActionForm";
import { Field, PaymentMethodSelect, Select } from "@/components/Field";
import TopBar from "@/components/layout/TopBar";
import { prisma } from "@/lib/db";
import { formatDay, formatMoney, formatTime } from "@/lib/format";
import { isoDate } from "@/lib/schemas";
import { requireBusiness } from "@/lib/session";
import { addDays, dayRange, localDate, startOfWeek } from "@/lib/time";
import { closeBookingAction, completeBookingAction, createBookingAction } from "../actions";

export const metadata: Metadata = { title: "Agenda" };

const status = {
  CONFIRMED: ["Confirmada", "badge-info"],
  COMPLETED: ["Terminada", "badge-success"],
  CANCELLED: ["Cancelada", "badge-danger"],
  NO_SHOW: ["No asistió", "badge-warning"],
} as const;

export default async function AgendaPage({ searchParams }: { searchParams: Promise<{ semana?: string }> }) {
  const { id: businessId, timezone, currency } = await requireBusiness();
  const today = localDate(new Date(), timezone);
  const requested = isoDate.safeParse((await searchParams).semana);
  const monday = startOfWeek(requested.success ? requested.data : today);
  const [bookings, services, clients] = await Promise.all([
    prisma.booking.findMany({
      where: { businessId, startsAt: dayRange(monday, addDays(monday, 6), timezone) },
      include: { client: true, item: true },
      orderBy: { startsAt: "asc" },
    }),
    prisma.item.findMany({ where: { businessId, kind: "SERVICE", isActive: true, deletedAt: null }, orderBy: { name: "asc" } }),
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
                  const [label, badge] = status[b.status];
                  return (
                    <div key={b.id} style={{ padding: "12px 0", borderTop: "1px solid var(--color-border-light)" }}>
                      <div className="row between">
                        <div>
                          <strong>{formatTime(b.startsAt, timezone)}–{formatTime(b.endsAt, timezone)}</strong>{" "}
                          <Link href={`/dashboard/clientes/${b.clientId}`} className="link">{b.client.name}</Link>
                          <p className="muted">{b.item.name} · {formatMoney(b.price, currency)}{b.client.phone && ` · ${b.client.phone}`}</p>
                          {b.notes && <p className="muted">{b.notes}</p>}
                        </div>
                        <span className={`badge ${badge}`}>{label}</span>
                      </div>
                      {b.status === "CONFIRMED" && (
                        <details style={{ marginTop: 8 }}>
                          <summary className="link" style={{ cursor: "pointer", fontSize: 14 }}>Terminar o cancelar</summary>
                          <div style={{ marginTop: 12 }}>
                            <ActionForm action={completeBookingAction.bind(null, b.id)} submit="Terminar y registrar venta">
                              <div className="fields">
                                <Field label="Cobrado ahora" name="paid" type="number" step="0.01" min="0" max={b.price.toString()} defaultValue={b.price.toFixed(2)} required />
                                <PaymentMethodSelect />
                              </div>
                            </ActionForm>
                            <div className="row" style={{ marginTop: 12 }}>
                              <ActionForm action={closeBookingAction.bind(null, b.id, "NO_SHOW")} submit="No asistió" buttonClass="btn-secondary btn-sm" />
                              <ActionForm action={closeBookingAction.bind(null, b.id, "CANCELLED")} submit="Cancelar cita" buttonClass="btn-danger btn-sm" confirm="¿Cancelar esta cita?" />
                            </div>
                          </div>
                        </details>
                      )}
                    </div>
                  );
                })}
              </section>
            );
          })}
        </div>
        <section className="card panel">
          <h3>Nueva cita</h3>
          {services.length === 0 ? (
            <p className="muted">Primero <Link href="/dashboard/productos/nuevo" className="link">agrega un servicio</Link>.</p>
          ) : (
            <ActionForm action={createBookingAction} submit="Agendar" reset>
              <Select label="Servicio" name="itemId">
                {services.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.durationMinutes} min)</option>)}
              </Select>
              <div className="fields">
                <Field label="Fecha" name="date" type="date" defaultValue={today} required />
                <Field label="Hora" name="time" type="time" required />
              </div>
              <Select label="Cliente" name="clientId">
                <option value="">Cliente nuevo</option>
                {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </Select>
              <p className="muted" style={{ marginBottom: 12 }}>Si es nuevo, escribe sus datos:</p>
              <Field label="Nombre" name="name" />
              <Field label="Correo" name="email" type="email" />
              <Field label="Teléfono" name="phone" type="tel" />
              <Field label="Notas" name="notes" />
            </ActionForm>
          )}
        </section>
      </div>
    </>
  );
}
