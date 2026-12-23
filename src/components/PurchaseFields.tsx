"use client";

import { useState } from "react";
import { formatUnitCost } from "@/lib/format";
import { compatible, convert, type UnitOption } from "@/lib/units";
import { Field } from "./Field";
import UnitSelect from "./UnitSelect";

interface Props {
  units: UnitOption[];
  unitId: string;
  onUnit: (id: string) => void;
  currency: string;
  amount?: string;
  quantity?: string;
  hint?: string;
  onChange?: (unitCost: number | null) => void;
}

/** "Pago $500 por 25 kilogramos", con el costo resultante a la vista. */
export default function PurchaseFields({ units, unitId, onUnit, currency, hint, onChange, ...initial }: Props) {
  const [amount, setAmount] = useState(initial.amount ?? "");
  const [quantity, setQuantity] = useState(initial.quantity ?? "1");
  const unitCost = (a: string, q: string) => (a !== "" && Number(q) > 0 ? Number(a) / Number(q) : null);
  const cost = unitCost(amount, quantity);
  const unit = units.find((u) => u.id === unitId);
  const smaller = unit && units.filter((u) => u.id !== unit.id && compatible(u, unit) && u.factor < unit.factor).sort((a, b) => a.factor - b.factor)[0];

  return (
    <>
      <div className="purchase">
        <Field label="Pago ($)" name="amount" type="number" inputMode="decimal" step="0.01" min="0" value={amount} required
          onChange={(e) => { setAmount(e.target.value); onChange?.(unitCost(e.target.value, quantity)); }} />
        <Field label="Por" name="quantity" type="number" inputMode="decimal" step="any" min="0" value={quantity} required
          onChange={(e) => { setQuantity(e.target.value); onChange?.(unitCost(amount, e.target.value)); }} />
        <UnitSelect units={units} value={unitId} onChange={onUnit} />
      </div>
      <p className="muted" style={{ marginBottom: 20 }} aria-live="polite">
        {cost !== null && unit
          ? <>Te cuesta <strong>{formatUnitCost(cost, currency)} por {unit.name.toLowerCase()}</strong>{smaller && ` (${formatUnitCost(cost * convert(smaller, unit), currency)} por ${smaller.name.toLowerCase()})`}</>
          : hint}
      </p>
    </>
  );
}
