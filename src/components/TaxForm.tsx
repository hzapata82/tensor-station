"use client";

import { useState } from "react";
import { saveTaxesAction } from "@/app/dashboard/actions";
import ActionForm from "./ActionForm";
import { Field, Select } from "./Field";

export interface BusinessTaxes {
  ivaPct: number;
  isrBasis: "INCOME" | "PROFIT" | null;
  isrPct: number;
}

export default function TaxForm({ taxes, onSaved }: { taxes: BusinessTaxes; onSaved?: () => void }) {
  const [basis, setBasis] = useState<string>(taxes.isrBasis ?? "");
  return (
    <ActionForm action={saveTaxesAction} submit="Guardar impuestos" onSuccess={onSaved}>
      <Field label="IVA %" name="ivaPct" type="number" step="0.01" min="0" max="50" defaultValue={taxes.ivaPct} required />
      <Select label="¿Cómo pagas ISR?" name="isrBasis" value={basis} onChange={(e) => setBasis(e.target.value)}>
        <option value="">Sin configurar</option>
        <option value="INCOME">Un porcentaje de lo que cobro (RESICO)</option>
        <option value="PROFIT">Un porcentaje de mi ganancia</option>
      </Select>
      {basis && (
        <Field label="ISR %" name="isrPct" type="number" step="0.01" min="0" max="60" defaultValue={taxes.isrPct || ""} required
          hint={basis === "INCOME" ? "En RESICO va de 1 a 2.5, según lo que cobras al mes" : "Pregunta a tu contador qué porcentaje usar"} />
      )}
      <p className="muted" style={{ marginBottom: 20 }}>Es una estimación para calcular precios. No sustituye tu declaración.</p>
    </ActionForm>
  );
}
