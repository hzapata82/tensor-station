"use client";

import { useState } from "react";
import { saveSupplyAction } from "@/app/dashboard/actions";
import { supplyKinds } from "@/lib/labels";
import { compatible, type UnitOption } from "@/lib/units";
import ActionForm from "./ActionForm";
import Choice from "./Choice";
import { Field } from "./Field";
import PurchaseFields from "./PurchaseFields";

export interface Supply {
  id: string;
  kind: keyof typeof supplyKinds;
  name: string;
  unitId: string;
  amount: string;
  quantity: string;
  usedIn: string[];
  /** Se guardó como precio de venta en la primera versión; probablemente era el costo. */
  fromPrice: boolean;
}

interface Props {
  units: UnitOption[];
  currency: string;
  supply?: Supply;
  onSaved: (id?: string) => void;
}

export default function SupplyForm({ units, currency, supply, onSaved }: Props) {
  const [kind, setKind] = useState(supply?.kind ?? "MATERIAL");
  const [unitId, setUnitId] = useState(supply?.unitId ?? "");
  const find = (id: string) => units.find((u) => u.id === id);
  const changesRecipes = supply && supply.usedIn.length > 0 && unitId && !compatible(find(unitId), find(supply.unitId));

  function chooseKind(next: keyof typeof supplyKinds) {
    setKind(next);
    // El trabajo casi siempre se paga por hora.
    if (next === "LABOR" && !unitId) setUnitId(units.find((u) => u.name === "Hora")?.id ?? "");
  }

  return (
    <ActionForm action={saveSupplyAction.bind(null, supply?.id ?? null)} submit={supply ? "Guardar cambios" : "Guardar insumo"} onSuccess={(r) => onSaved(r.id)}>
      <Choice label="Tipo" name="kind" value={kind} onChange={chooseKind} options={supplyKinds} />
      <Field label="Nombre" name="name" defaultValue={supply?.name} placeholder={{ MATERIAL: "Harina", LABOR: "Hora de panadero", EQUIPMENT: "Uso del horno" }[kind]} required maxLength={120} autoFocus />
      {supply?.fromPrice && <p className="notice notice-warn">Este monto estaba guardado como precio de venta. Confirma que es lo que tú pagas.</p>}
      <PurchaseFields
        units={units}
        unitId={unitId}
        onUnit={setUnitId}
        currency={currency}
        amount={supply?.amount}
        quantity={supply?.quantity}
        hint={{
          MATERIAL: "Escríbelo como lo compras. Ejemplo: $500 por 25 kilogramos.",
          LABOR: "Escríbelo como lo pagas. Ejemplo: $12,000 por 160 horas al mes.",
          EQUIPMENT: "Lo que cuesta usarlo. Ejemplo: $40 por 1 hora.",
        }[kind]}
      />
      {changesRecipes && (
        <p className="notice notice-warn">
          Esta unidad no se convierte a la anterior. {supply.usedIn.join(", ")} conservará el mismo número con la unidad nueva. Revisa esa receta después.
        </p>
      )}
    </ActionForm>
  );
}
