import type { ItemKind } from "@/generated/prisma/enums";
import { kindLabel } from "@/lib/labels";
import { Field, Select } from "./Field";

interface Values {
  kind: ItemKind;
  name: string;
  unit: string;
  description: string | null;
  price: string | null;
  durationMinutes: number | null;
}

export default function ItemFields({ item }: { item?: Values }) {
  return (
    <>
      <Select label="Tipo" name="kind" defaultValue={item?.kind ?? "SERVICE"}>
        {Object.entries(kindLabel).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </Select>
      <Field label="Nombre" name="name" defaultValue={item?.name} required maxLength={120} />
      <Field label="Unidad" name="unit" defaultValue={item?.unit ?? "servicio"} hint="Por ejemplo: servicio, pieza, ml, g u hora" required maxLength={20} />
      <div className="fields">
        <Field label="Precio de venta" name="price" type="number" step="0.01" min="0" defaultValue={item?.price ?? ""} hint="Vacío si no se vende" />
        <Field label="Duración de la cita (min)" name="durationMinutes" type="number" min="5" max="720" defaultValue={item?.durationMinutes ?? ""} hint="Solo servicios" />
      </div>
      <Field label="Descripción" name="description" defaultValue={item?.description ?? ""} />
    </>
  );
}
