"use client";

import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import type { ActionResult } from "@/lib/actions";
import ActionForm from "./ActionForm";
import { Field, Select } from "./Field";

export interface RecipeLineValue {
  itemId: string;
  quantity: string;
  wastePct: string;
}

interface Props {
  action: (data: FormData) => Promise<ActionResult>;
  options: { id: string; label: string }[];
  unit: string;
  yieldQty: string;
  lines: RecipeLineValue[];
}

export default function RecipeEditor({ action, options, unit, yieldQty, lines }: Props) {
  const [rows, setRows] = useState(() => lines.map((line, key) => ({ ...line, key })));
  const [nextKey, setNextKey] = useState(lines.length);

  function add() {
    setRows([...rows, { itemId: "", quantity: "", wastePct: "0", key: nextKey }]);
    setNextKey(nextKey + 1);
  }

  return (
    <ActionForm action={action} submit="Guardar receta">
      <Field label={`Rendimiento (${unit})`} name="yieldQty" type="number" step="any" min="0" defaultValue={yieldQty} hint="Cuánto se obtiene con las cantidades de abajo" required />
      {rows.map((row) => (
        <div key={row.key} className="recipe-line">
          <Select label="Insumo" name="itemId" defaultValue={row.itemId} required>
            <option value="" disabled>Elige uno</option>
            {options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
          </Select>
          <Field label="Cantidad" name="quantity" type="number" step="any" min="0" defaultValue={row.quantity} required />
          <Field label="Merma %" name="wastePct" type="number" step="0.01" min="0" max="99" defaultValue={row.wastePct} />
          <button type="button" className="btn-secondary" style={{ marginBottom: 20 }} aria-label="Quitar insumo" onClick={() => setRows(rows.filter((r) => r.key !== row.key))}>
            <Trash2 size={16} />
          </button>
        </div>
      ))}
      <p style={{ marginBottom: 20 }}>
        <button type="button" className="btn-secondary btn-sm" onClick={add}><Plus size={14} /> Agregar insumo</button>
      </p>
    </ActionForm>
  );
}
