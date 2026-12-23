import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import ActionForm from "@/components/ActionForm";
import { Field } from "@/components/Field";
import { prisma } from "@/lib/db";
import { formatDay, formatMoney } from "@/lib/format";
import { clock, isoDate } from "@/lib/schemas";
import { addDays, localDate } from "@/lib/time";
import { availableSlots } from "@/server/booking";
import { publicBookingAction } from "./actions";

interface Props {
  params: Promise<{ businessSlug: string }>;
  searchParams: Promise<{ servicio?: string; fecha?: string; hora?: string }>;
}

const getBusiness = cache((slug: string) => prisma.business.findUnique({ where: { slug } }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const business = await getBusiness((await params).businessSlug);
  return { title: business ? `Reserva en ${business.name}` : "Reserva" };
}

/** El avance vive en la dirección: servicio, luego fecha y hora, luego datos. */
export default async function ReservaPage({ params, searchParams }: Props) {
  const business = await getBusiness((await params).businessSlug);
  if (!business) notFound();
  const query = await searchParams;
  const services = await prisma.item.findMany({
    where: { businessId: business.id, kind: "SERVICE", isActive: true, deletedAt: null, price: { not: null }, durationMinutes: { not: null } },
    orderBy: { name: "asc" },
  });
  const service = services.find((s) => s.id === query.servicio);
  const today = localDate(new Date(), business.timezone);
  const date = isoDate.safeParse(query.fecha).data ?? today;
  const slots = service ? await availableSlots(business, service.durationMinutes!, date) : [];
  const time = clock.safeParse(query.hora).data;
  const chosen = time && slots.includes(time) ? time : undefined;
  const link = (day: string, hour?: string) => `?servicio=${service?.id}&fecha=${day}${hour ? `&hora=${hour}` : ""}`;

  return (
    <main className="public-page">
      <div>
        <header style={{ textAlign: "center", marginBottom: 32 }}>
          <h1 style={{ fontSize: 28 }}>{business.name}</h1>
          {business.description && <p className="muted" style={{ marginTop: 8 }}>{business.description}</p>}
          <p className="muted" style={{ marginTop: 8 }}>{[business.address, business.phone].filter(Boolean).join(" · ")}</p>
        </header>

        {!service && (
          <>
            <h2 style={{ fontSize: 18, marginBottom: 16 }}>Elige un servicio</h2>
            {services.length === 0 && <p className="card empty">Aún no hay servicios para reservar en línea.</p>}
            {services.map((s) => (
              <Link key={s.id} href={`?servicio=${s.id}`} className="card option">
                <span>
                  <strong>{s.name}</strong>
                  <span className="muted" style={{ display: "block" }}>{s.durationMinutes} min{s.description && ` · ${s.description}`}</span>
                </span>
                <strong>{formatMoney(s.price!, business.currency)}</strong>
              </Link>
            ))}
          </>
        )}

        {service && (
          <section className="card panel">
            <div className="row between" style={{ marginBottom: 20 }}>
              <div><strong>{service.name}</strong><p className="muted">{service.durationMinutes} min · {formatMoney(service.price!, business.currency)}</p></div>
              <Link href="?" className="link">Cambiar servicio</Link>
            </div>

            {chosen ? (
              <>
                <div className="row between" style={{ marginBottom: 20 }}>
                  <strong>{formatDay(date)}, {chosen}</strong>
                  <Link href={link(date)} className="link">Cambiar hora</Link>
                </div>
                <ActionForm action={publicBookingAction.bind(null, business.slug)} submit="Confirmar cita">
                  <input type="hidden" name="itemId" value={service.id} />
                  <input type="hidden" name="date" value={date} />
                  <input type="hidden" name="time" value={chosen} />
                  <Field label="Tu nombre" name="name" autoComplete="name" required maxLength={120} />
                  <Field label="Correo" name="email" type="email" autoComplete="email" required />
                  <Field label="Teléfono" name="phone" type="tel" autoComplete="tel" required maxLength={30} />
                  <Field label="Notas (opcional)" name="notes" maxLength={2000} />
                </ActionForm>
              </>
            ) : (
              <>
                {time && <p className="notice notice-warn">Ese horario ya no está disponible. Elige otro.</p>}
                <div className="row between" style={{ marginBottom: 16 }}>
                  {date > today ? <Link href={link(addDays(date, -1))} className="btn-secondary btn-sm">Día anterior</Link> : <span />}
                  <strong>{formatDay(date)}</strong>
                  <Link href={link(addDays(date, 1))} className="btn-secondary btn-sm">Día siguiente</Link>
                </div>
                <form className="row" style={{ marginBottom: 20 }}>
                  <input type="hidden" name="servicio" value={service.id} />
                  <input className="form-input" style={{ width: "auto" }} type="date" name="fecha" min={today} defaultValue={date} key={date} aria-label="Ir a otra fecha" />
                  <button className="btn-secondary">Ir</button>
                </form>
                {slots.length === 0 ? (
                  <p className="empty">No hay horas libres este día. Prueba con otro.</p>
                ) : (
                  <div className="slots">
                    {slots.map((s) => <Link key={s} href={link(date, s)} className="btn-secondary btn-sm">{s}</Link>)}
                  </div>
                )}
                <p className="muted" style={{ marginTop: 16 }}>Horario de {business.timezone.split("/").pop()?.replaceAll("_", " ")}</p>
              </>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
