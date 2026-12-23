import type { UnitOption } from "@/lib/units";
import { Select } from "./Field";

interface Props {
  units: UnitOption[];
  value: string;
  onChange: (id: string) => void;
  label?: string;
  name?: string;
}

/** Las unidades se eligen de la lista del negocio; nunca se escriben. */
export default function UnitSelect({ units, value, onChange, label = "Unidad", name = "unitId" }: Props) {
  return (
    <Select label={label} name={name} value={value} onChange={(e) => onChange(e.target.value)} required>
      <option value="" disabled>Elige una</option>
      {units.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
    </Select>
  );
}
