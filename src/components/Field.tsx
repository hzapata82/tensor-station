import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";

export function Field({ label, hint, ...props }: { label: string; hint?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="form-group" style={{ display: "block" }}>
      <span className="form-label">{label}</span>
      <input className="form-input" {...props} />
      {hint && <small className="muted">{hint}</small>}
    </label>
  );
}

export function Select({ label, children, ...props }: { label: string; children: ReactNode } & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <label className="form-group" style={{ display: "block" }}>
      <span className="form-label">{label}</span>
      <select className="form-select" {...props}>{children}</select>
    </label>
  );
}

export const PaymentMethodSelect = () => (
  <Select label="Forma de pago" name="method">
    <option value="CASH">Efectivo</option>
    <option value="CARD">Tarjeta</option>
    <option value="TRANSFER">Transferencia</option>
    <option value="OTHER">Otra</option>
  </Select>
);
