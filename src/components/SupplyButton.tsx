"use client";

import { useState } from "react";
import type { UnitOption } from "@/lib/units";
import Dialog from "./Dialog";
import SupplyForm, { type Supply } from "./SupplyForm";

interface Props {
  units: UnitOption[];
  currency: string;
  supply?: Supply;
  label: string;
  className?: string;
  onSaved?: (id?: string) => void;
}

/** Botón que abre el alta o la edición de un insumo sin salir de la página. */
export default function SupplyButton({ label, className = "btn-primary", supply, onSaved, ...form }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>{label}</button>
      {open && (
        <Dialog title={supply ? "Editar insumo" : "Nuevo insumo"} onClose={() => setOpen(false)}>
          <SupplyForm {...form} supply={supply} onSaved={(id) => { setOpen(false); onSaved?.(id); }} />
        </Dialog>
      )}
    </>
  );
}
