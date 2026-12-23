"use client";

import { useState } from "react";
import { saveUnitAction } from "@/app/dashboard/actions";
import type { UnitOption } from "@/lib/units";
import ActionForm from "./ActionForm";
import Dialog from "./Dialog";
import { Field, Select } from "./Field";

export default function UnitButton({ units, unit, label, className = "btn-primary" }: { units: UnitOption[]; unit?: UnitOption; label: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(unit?.name ?? "");
  const [baseId, setBaseId] = useState(unit && unit.rootId !== unit.id ? unit.rootId : "");

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>{label}</button>
      {open && (
        <Dialog title={unit ? "Editar unidad" : "Nueva unidad"} onClose={() => setOpen(false)}>
          <ActionForm action={saveUnitAction.bind(null, unit?.id ?? null)} submit="Guardar unidad" onSuccess={() => setOpen(false)}>
            <div className="fields">
              <Field label="Nombre" name="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Costal" required maxLength={30} autoFocus />
              <Field label="Abreviatura" name="symbol" defaultValue={unit?.symbol} placeholder="costal" required maxLength={12} />
            </div>
            <Select label="¿Equivale a otra unidad?" name="baseUnitId" value={baseId} onChange={(e) => setBaseId(e.target.value)}>
              <option value="">No, se mide por sí sola</option>
              {units.filter((u) => u.id !== unit?.id).map((u) => <option key={u.id} value={u.id}>Sí, a {u.name.toLowerCase()}</option>)}
            </Select>
            {baseId && (
              <Field label={`1 ${name.toLowerCase() || "unidad"} = ¿cuánto de ${units.find((u) => u.id === baseId)?.name.toLowerCase()}?`} name="factor" type="number" step="any" min="0" defaultValue={unit?.rootId === baseId ? unit.factor : ""} hint="Con esto las recetas convierten solas" required />
            )}
          </ActionForm>
        </Dialog>
      )}
    </>
  );
}
