"use client";

import { useState } from "react";
import { createBookingAction } from "@/app/dashboard/actions";
import ActionForm from "./ActionForm";
import { Field, Select } from "./Field";

interface Props {
  services: { id: string; name: string; durationMinutes: number }[];
  clients: { id: string; name: string }[];
  today: string;
}

const OTHER = "";

/** Una cita puede ser de un servicio o de otro asunto, como una visita o una llamada. */
export default function BookingForm({ services, clients, today }: Props) {
  const [itemId, setItemId] = useState(services[0]?.id ?? OTHER);
  const [clientId, setClientId] = useState("");
  return (
    <ActionForm action={createBookingAction} submit="Agendar" reset>
      {services.length > 0 && (
        <Select label="Para qué" name="itemId" value={itemId} onChange={(e) => setItemId(e.target.value)}>
          {services.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.durationMinutes} min)</option>)}
          <option value={OTHER}>Otro asunto: visita, llamada, entrega…</option>
        </Select>
      )}
      {itemId === OTHER && (
        <>
          <Field label="Asunto" name="subject" placeholder="Visita para cotizar" required maxLength={120} />
          <Field label="Duración (minutos)" name="durationMinutes" type="number" min="5" max="720" defaultValue="60" required />
        </>
      )}
      <div className="fields">
        <Field label="Fecha" name="date" type="date" defaultValue={today} required />
        <Field label="Hora" name="time" type="time" required />
      </div>
      <Select label="Cliente" name="clientId" value={clientId} onChange={(e) => setClientId(e.target.value)}>
        <option value="">Cliente nuevo</option>
        {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </Select>
      {!clientId && (
        <>
          <Field label="Nombre" name="name" required maxLength={120} />
          <Field label="Correo (opcional)" name="email" type="email" />
          <Field label="Teléfono (opcional)" name="phone" type="tel" />
        </>
      )}
      <Field label="Notas (opcional)" name="notes" />
    </ActionForm>
  );
}
