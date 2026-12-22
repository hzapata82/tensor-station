import { Select } from "./Field";

export default function TimezoneSelect({ value = "America/Mexico_City" }: { value?: string }) {
  return (
    <Select label="Zona horaria" name="timezone" defaultValue={value}>
      {Intl.supportedValuesOf("timeZone").map((tz) => <option key={tz} value={tz}>{tz.replaceAll("_", " ")}</option>)}
    </Select>
  );
}
