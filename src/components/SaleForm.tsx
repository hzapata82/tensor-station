"use client";

import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { createSaleAction } from "@/app/dashboard/actions";
import { formatMoney } from "@/lib/format";
import ActionForm from "./ActionForm";
import Choice from "./Choice";
import { Field, PaymentMethodSelect, Select } from "./Field";

export interface Sellable {
  id: string;
  name: string;
  kind: "PRODUCT" | "SERVICE";
  price: string;
  /** Abreviatura de la unidad en que se vende; null en servicios. */
  unit: string | null;
  cost: number | null;
  ivaPct: number;
}

interface Props {
  items: Sellable[];
  clients: { id: string; name: string }[];
  today: string;
  currency: string;
  /** Datos que ya se conocen, por venir de una cita o de la ficha de un cliente. */
  initial: { clientId?: string; bookingId?: string; itemId?: string; price?: string };
}

const NEW_CLIENT = "nuevo";
const groups = { PRODUCT: "Productos", SERVICE: "Servicios" } as const;

export default function SaleForm({ items, clients, today, currency, initial }: Props) {
  const money = (value: number) => formatMoney(value, currency);
  const row = (key: number, itemId = "") => ({ key, itemId, quantity: "1", price: items.find((i) => i.id === itemId)?.price ?? "" });

  const [rows, setRows] = useState(() => [{ ...row(0, initial.itemId), ...(initial.price && { price: initial.price }) }]);
  const [nextKey, setNextKey] = useState(1);
  const [clientId, setClientId] = useState(initial.clientId ?? "");
  const [payment, setPayment] = useState<"FULL" | "PART" | "NONE">("FULL");

  const change = (key: number, values: Partial<(typeof rows)[number]>) => setRows((current) => current.map((r) => (r.key === key ? { ...r, ...values } : r)));
  const lines = rows.map((r) => {
    const item = items.find((i) => i.id === r.itemId);
    const quantity = Number(r.quantity);
    const total = Math.round(quantity * Number(r.price) * 100) / 100;
    return { ...r, item, total, iva: item ? total - total / (1 + item.ivaPct / 100) : 0, cost: item && item.cost !== null ? item.cost * quantity : null };
  });
  const add = (key: "total" | "iva") => lines.reduce((sum, l) => sum + l[key], 0);
  const total = add("total");
  const iva = add("iva");
  const cost = lines.every((l) => l.cost !== null) ? lines.reduce((sum, l) => sum + l.cost!, 0) : null;
  const chosen = lines.some((l) => l.item);

  return (
    <ActionForm action={createSaleAction} submit="Guardar venta" sticky>
      {initial.bookingId && <input type="hidden" name="bookingId" value={initial.bookingId} />}
      <div className="split">
        <div>
          <section className="card panel">
            <h3>Qué vendiste</h3>
            {lines.map((line, index) => (
              <div key={line.key} className="recipe-line sale-line" role="group" aria-label={`Renglón ${index + 1}`}>
                <Select label="Producto o servicio" name="lineItemId" value={line.itemId} required
                  onChange={(e) => change(line.key, { itemId: e.target.value, price: items.find((i) => i.id === e.target.value)?.price ?? "" })}>
                  <option value="" disabled>Elige uno</option>
                  {(["PRODUCT", "SERVICE"] as const).map((kind) => {
                    const options = items.filter((i) => i.kind === kind);
                    return options.length > 0 && (
                      <optgroup key={kind} label={groups[kind]}>
                        {options.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
                      </optgroup>
                    );
                  })}
                </Select>
                <Field label={line.item?.unit ? `Cant. (${line.item.unit})` : "Cantidad"} name="lineQuantity" type="number" inputMode="decimal" step="any" min="0" value={line.quantity} onChange={(e) => change(line.key, { quantity: e.target.value })} required />
                <Field label="Precio ($)" name="linePrice" type="number" inputMode="decimal" step="0.01" min="0" value={line.price} onChange={(e) => change(line.key, { price: e.target.value })} required />
                <div className="form-group num">
                  <span className="form-label">Total</span>
                  <span className="line-text">{money(line.total)}</span>
                </div>
                <button type="button" className="btn-secondary icon-button" disabled={rows.length === 1} aria-label={`Quitar ${line.item?.name ?? "renglón"}`} onClick={() => setRows(rows.filter((r) => r.key !== line.key))}>
                  <Trash2 size={16} /> <span className="only-mobile">Quitar</span>
                </button>
              </div>
            ))}
            <button type="button" className="btn-secondary btn-sm" onClick={() => { setRows([...rows, row(nextKey)]); setNextKey(nextKey + 1); }}><Plus size={14} /> Agregar otro</button>
            <p className="muted" style={{ marginTop: 16 }}>Puedes cambiar el precio si diste un descuento. Solo afecta esta venta.</p>
          </section>

          <section className="card panel">
            <h3>Datos de la venta</h3>
            <div className="fields">
              <Select label="Cliente" name={clientId === NEW_CLIENT ? undefined : "clientId"} value={clientId} onChange={(e) => setClientId(e.target.value)}>
                <option value="">Sin registrar</option>
                <option value={NEW_CLIENT}>Cliente nuevo</option>
                {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </Select>
              <Field label="Fecha" name="date" type="date" defaultValue={today} max={today} required />
              {clientId === NEW_CLIENT && (
                <>
                  <Field label="Nombre del cliente" name="name" required maxLength={120} />
                  <Field label="Teléfono (opcional)" name="phone" type="tel" maxLength={30} />
                </>
              )}
            </div>
            <Field label="Notas (opcional)" name="notes" maxLength={2000} />
          </section>
        </div>

        <section className="card panel" aria-label="Resumen">
          <h3>Cobro</h3>
          <Choice label="¿Ya te pagaron?" name="payment" value={payment} onChange={setPayment} options={{ FULL: "Completo", PART: "Una parte", NONE: "Todavía no" }} />
          {payment === "PART" && <Field label="Cuánto te pagaron ($)" name="paid" type="number" inputMode="decimal" step="0.01" min="0.01" max={total.toFixed(2)} required />}
          {payment === "NONE" ? <input type="hidden" name="method" value="CASH" /> : <PaymentMethodSelect />}
          <p className="row between total"><strong>Total</strong><strong style={{ fontSize: 22 }}>{money(total)}</strong></p>
          {chosen && (cost === null ? (
            <p className="muted">Falta el costo de algo que vendiste, así que no se puede calcular tu ganancia.</p>
          ) : (
            <>
              {iva > 0 && <p className="row between muted"><span>IVA que entregas</span><span>− {money(iva)}</span></p>}
              <p className="row between muted"><span>Te cuesta</span><span>− {money(cost)}</span></p>
              <p className="row between"><span>Te queda</span><strong className={total - iva - cost < 0 ? "loss" : "gain"}>{money(total - iva - cost)}</strong></p>
            </>
          ))}
        </section>
      </div>
    </ActionForm>
  );
}
