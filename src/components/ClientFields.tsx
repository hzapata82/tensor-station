import { Field } from "./Field";

export default function ClientFields({ client }: { client?: { name: string; email: string | null; phone: string | null; notes: string | null } }) {
  return (
    <>
      <Field label="Nombre" name="name" defaultValue={client?.name} required maxLength={120} />
      <Field label="Correo" name="email" type="email" defaultValue={client?.email ?? ""} />
      <Field label="Teléfono" name="phone" type="tel" defaultValue={client?.phone ?? ""} />
      <label className="form-group" style={{ display: "block" }}>
        <span className="form-label">Notas</span>
        <textarea className="form-textarea" name="notes" defaultValue={client?.notes ?? ""} maxLength={2000} />
      </label>
    </>
  );
}
