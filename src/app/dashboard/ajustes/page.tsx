import type { Metadata } from "next";
import ActionForm from "@/components/ActionForm";
import { Field } from "@/components/Field";
import TopBar from "@/components/layout/TopBar";
import PasswordForm from "@/components/PasswordForm";
import TaxForm from "@/components/TaxForm";
import TimezoneSelect from "@/components/TimezoneSelect";
import { prisma } from "@/lib/db";
import { businessTaxes, requireBusiness } from "@/lib/session";
import { formatClock } from "@/lib/time";
import { saveScheduleAction, updateSettingsAction } from "../actions";

export const metadata: Metadata = { title: "Ajustes" };

const days = [[1, "Lunes"], [2, "Martes"], [3, "Miércoles"], [4, "Jueves"], [5, "Viernes"], [6, "Sábado"], [0, "Domingo"]] as const;

export default async function AjustesPage() {
  const business = await requireBusiness();
  const schedule = await prisma.businessSchedule.findMany({ where: { businessId: business.id } });
  const time = (value: number | null | undefined, fallback = "") => (value == null ? fallback : formatClock(value));

  return (
    <>
      <TopBar title="Ajustes" subtitle="Tu negocio, horario, impuestos y contraseña" />
      <div className="page-body split">
        <div>
          <section className="card panel">
            <h3>Horario de atención</h3>
            <ActionForm action={saveScheduleAction} submit="Guardar horario">
              <div className="table-wrap">
                <table className="data-table">
                  <thead><tr><th>Día</th><th>Abre</th><th>Cierra</th><th>Descanso desde</th><th>Hasta</th></tr></thead>
                  <tbody>
                    {days.map(([d, label]) => {
                      const s = schedule.find((x) => x.dayOfWeek === d);
                      const input = (name: string, value: string, text: string) => (
                        <td><input className="form-input" type="time" name={`${name}-${d}`} defaultValue={value} aria-label={`${label}: ${text}`} /></td>
                      );
                      return (
                        <tr key={d}>
                          <td><label className="row" style={{ flexWrap: "nowrap" }}><input type="checkbox" name={`open-${d}`} defaultChecked={Boolean(s)} /> {label}</label></td>
                          {input("opens", time(s?.opensAt, "09:00"), "abre")}
                          {input("closes", time(s?.closesAt, "18:00"), "cierra")}
                          {input("breakStart", time(s?.breakStart), "inicio del descanso")}
                          {input("breakEnd", time(s?.breakEnd), "fin del descanso")}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </ActionForm>
          </section>
          <section className="card panel">
            <h3>Impuestos</h3>
            <TaxForm taxes={businessTaxes(business)} />
          </section>
          <section className="card panel">
            <h3>Contraseña</h3>
            <PasswordForm />
          </section>
        </div>
        <section className="card panel">
          <h3>Tu negocio</h3>
          <p className="muted" style={{ marginBottom: 16 }}>Tu enlace de reservas es <a className="link" href={`/${business.slug}/reserva`} target="_blank">/{business.slug}/reserva</a></p>
          <ActionForm action={updateSettingsAction} submit="Guardar">
            <Field label="Nombre" name="name" defaultValue={business.name} required maxLength={120} />
            <Field label="Descripción" name="description" defaultValue={business.description ?? ""} />
            <Field label="Teléfono" name="phone" type="tel" defaultValue={business.phone ?? ""} />
            <Field label="Dirección" name="address" defaultValue={business.address ?? ""} />
            <TimezoneSelect value={business.timezone} />
            <Field label="Margen entre citas (min)" name="bufferMinutes" type="number" min="0" max="240" defaultValue={business.bufferMinutes} hint="Se aplica a las citas nuevas" required />
            <Field label="Anticipación mínima para reservar (min)" name="minNoticeMinutes" type="number" min="0" max="20160" defaultValue={business.minNoticeMinutes} required />
          </ActionForm>
        </section>
      </div>
    </>
  );
}
