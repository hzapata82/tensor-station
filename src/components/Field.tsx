import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
import { paymentMethods } from "@/lib/labels";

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
    {Object.entries(paymentMethods).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
  </Select>
);
