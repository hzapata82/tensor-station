"use client";

import { Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { saveProductAction } from "@/app/dashboard/actions";
import { formatMoney } from "@/lib/format";
import { productKinds, supplyKinds } from "@/lib/labels";
import { breakdown, suggestPrice, taxesFor } from "@/lib/pricing";
import { compatible, convert, type UnitOption } from "@/lib/units";
import ActionForm from "./ActionForm";
import Choice from "./Choice";
import Dialog from "./Dialog";
import { Field, Select } from "./Field";
import PurchaseFields from "./PurchaseFields";
import SupplyButton from "./SupplyButton";
import TaxForm, { type BusinessTaxes } from "./TaxForm";
import UnitSelect from "./UnitSelect";

export interface Ingredient {
  id: string;
  name: string;
  kind: keyof typeof productKinds | keyof typeof supplyKinds;
  unitId: string | null;
  /** Costo por unidad; null si todavía no se conoce. */
  cost: number | null;
}

export interface ProductValues {
  id: string;
  kind: keyof typeof productKinds;
  name: string;
  description: string;
  unitId: string;
  durationMinutes: string;
  price: string;
  marginPct: string;
  chargesIva: boolean;
  considersIsr: boolean;
  isActive: boolean;
  costSource: "RECIPE" | "DIRECT";
  yieldQty: string;
  lines: { itemId: string; unitId: string; quantity: string; wastePct: string }[];
  amount: string;
  quantity: string;
}

interface Props {
  units: UnitOption[];
  ingredients: Ingredient[];
  taxes: BusinessTaxes;
  currency: string;
  product?: ProductValues;
}

const groups = { ...supplyKinds, PRODUCT: "Productos", SERVICE: "Servicios" } as const;

export default function ProductEditor({ units, ingredients, taxes, currency, product }: Props) {
  const money = (value: number) => formatMoney(value, currency);
  const unitOf = (id: string | null) => units.find((u) => u.id === id);

  const [kind, setKind] = useState(product?.kind ?? "SERVICE");
  const [unitId, setUnitId] = useState(product?.unitId || (units.find((u) => u.name === "Pieza")?.id ?? ""));
  const [costSource, setCostSource] = useState(product?.costSource ?? "RECIPE");
  const [yieldQty, setYieldQty] = useState(product?.yieldQty ?? "1");
  const [directCost, setDirectCost] = useState<number | null>(product?.amount ? Number(product.amount) / Number(product.quantity || 1) : null);
  const [rows, setRows] = useState(() => (product?.lines ?? []).map((line, key) => ({ ...line, key })));
  const [nextKey, setNextKey] = useState(rows.length);
  const [margin, setMargin] = useState(product?.marginPct ?? "");
  const [chargesIva, setChargesIva] = useState(product?.chargesIva ?? false);
  const [considersIsr, setConsidersIsr] = useState(product?.considersIsr ?? false);
  // Mientras no se escriba un precio, sigue al sugerido.
  const [typedPrice, setTypedPrice] = useState<string | null>(product?.price || null);
  const [byAppointment, setByAppointment] = useState(Boolean(product?.durationMinutes));
  const [editingTaxes, setEditingTaxes] = useState(false);

  const isService = kind === "SERVICE";

  function addRow(itemId = "") {
    const unit = ingredients.find((i) => i.id === itemId)?.unitId ?? "";
    setRows((current) => [...current, { itemId, unitId: unit, quantity: "", wastePct: "", key: nextKey }]);
    setNextKey(nextKey + 1);
  }
  const changeRow = (key: number, values: Partial<(typeof rows)[number]>) => setRows((current) => current.map((r) => (r.key === key ? { ...r, ...values } : r)));

  const lines = rows.map((row) => {
    const item = ingredients.find((i) => i.id === row.itemId);
    const base = unitOf(item?.unitId ?? null);
    // Un insumo recién creado llega sin unidad en el renglón: toma la suya.
    const unit = unitOf(row.unitId) ?? base;
    const used = Number(row.quantity) / (1 - Number(row.wastePct || 0) / 100);
    const cost = item && item.cost !== null && row.quantity !== "" && used >= 0 && Number.isFinite(used) ? used * convert(unit, base) * item.cost : null;
    return { ...row, item, base, unit, cost };
  });
  const missing = lines.filter((l) => l.item && l.item.cost === null).map((l) => l.item!.name);
  const batch = lines.length && lines.every((l) => l.cost !== null) ? lines.reduce((sum, l) => sum + l.cost!, 0) : null;
  const rate = isService ? 1 : Number(yieldQty);
  const cost = costSource === "DIRECT" ? directCost : batch !== null && rate > 0 ? batch / rate : null;

  const applied = taxesFor({ chargesIva, considersIsr }, taxes);
  const suggested = cost !== null && margin !== "" ? suggestPrice(cost, Number(margin), applied) : null;
  const price = typedPrice ?? (suggested !== null ? suggested.toFixed(2) : "");
  const result = cost !== null && Number(price) > 0 ? breakdown(Number(price), cost, applied) : null;

  return (
    <>
      <ActionForm action={saveProductAction.bind(null, product?.id ?? null)} submit={product ? "Guardar cambios" : `Guardar ${productKinds[kind].toLowerCase()}`} sticky>
        <div className="split">
          <div>
            <section className="card panel">
              <h3>1. Qué vendes</h3>
              <Choice label="Tipo" name="kind" value={kind} onChange={setKind} options={productKinds} />
              <Field label="Nombre" name="name" defaultValue={product?.name} placeholder={isService ? "Limpieza facial" : "Pan de caja"} required maxLength={120} />
              <div className="fields">
                {!isService && <UnitSelect units={units} value={unitId} onChange={setUnitId} label="Se vende por" />}
                <Field label="Descripción (opcional)" name="description" defaultValue={product?.description} maxLength={2000} />
              </div>
              <div style={{ display: "grid", gap: 10 }}>
                <label className="row"><input type="checkbox" name="isActive" defaultChecked={product?.isActive ?? true} /> Disponible para vender</label>
                {isService && <label className="row"><input type="checkbox" checked={byAppointment} onChange={(e) => setByAppointment(e.target.checked)} /> Se reserva con cita</label>}
                {isService && byAppointment && (
                  <Field label="Duración (minutos)" name="durationMinutes" type="number" min="5" max="720" defaultValue={product?.durationMinutes} hint="Lo que ocupa en tu agenda. El servicio aparecerá en tu página de reservas" required />
                )}
              </div>
            </section>

            <section className="card panel">
              <h3>2. Cuánto te cuesta</h3>
              <Choice label="¿De dónde sale el costo?" name="costSource" value={costSource} onChange={setCostSource} options={{ RECIPE: "De sus insumos", DIRECT: "Ya sé cuánto me cuesta" }} />

              {costSource === "DIRECT" && (isService ? (
                <Field label="Costo por servicio ($)" name="amount" type="number" step="0.01" min="0" defaultValue={product?.amount} required onChange={(e) => setDirectCost(e.target.value === "" ? null : Number(e.target.value))} />
              ) : (
                <PurchaseFields units={units.filter((u) => u.id === unitId)} unitId={unitId} onUnit={setUnitId} currency={currency} amount={product?.amount} quantity={product?.quantity} onChange={setDirectCost} hint="Para lo que compras hecho y revendes." />
              ))}

              {costSource === "RECIPE" && (
                <>
                  {rows.length === 0 && <p className="muted" style={{ marginBottom: 16 }}>Agrega los materiales y el tiempo de trabajo que lleva. El costo se calcula solo.</p>}
                  {lines.map((line, index) => (
                    <div key={line.key} className="recipe-line" role="group" aria-label={`Insumo ${index + 1}`}>
                      <Select label="Insumo" name="lineItemId" value={line.itemId} required
                        onChange={(e) => changeRow(line.key, { itemId: e.target.value, unitId: ingredients.find((i) => i.id === e.target.value)?.unitId ?? "" })}>
                        <option value="" disabled>Elige uno</option>
                        {(Object.keys(groups) as (keyof typeof groups)[]).map((group) => {
                          const options = ingredients.filter((i) => i.kind === group);
                          return options.length > 0 && (
                            <optgroup key={group} label={groups[group]}>
                              {options.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
                            </optgroup>
                          );
                        })}
                      </Select>
                      <Field label="Cantidad" name="lineQuantity" type="number" inputMode="decimal" step="any" min="0" value={line.quantity} onChange={(e) => changeRow(line.key, { quantity: e.target.value })} required />
                      {line.base ? (
                        <Select label="Unidad" name="lineUnitId" value={line.unit!.id} onChange={(e) => changeRow(line.key, { unitId: e.target.value })}>
                          {units.filter((u) => compatible(u, line.base)).map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
                        </Select>
                      ) : (
                        <div className="form-group">
                          <span className="form-label">Unidad</span>
                          <input type="hidden" name="lineUnitId" value="" />
                          <span className="line-text">{line.item?.kind === "SERVICE" ? "Servicio" : "—"}</span>
                        </div>
                      )}
                      <Field label="Merma %" name="lineWastePct" type="number" inputMode="decimal" step="0.01" min="0" max="99" placeholder="0" value={line.wastePct} onChange={(e) => changeRow(line.key, { wastePct: e.target.value })} />
                      <div className="form-group num">
                        <span className="form-label">Costo</span>
                        <span className="line-text">{line.cost !== null ? money(line.cost) : "—"}</span>
                      </div>
                      <button type="button" className="btn-secondary icon-button" aria-label={`Quitar ${line.item?.name ?? "insumo"}`} onClick={() => setRows(rows.filter((r) => r.key !== line.key))}>
                        <Trash2 size={16} /> <span className="only-mobile">Quitar</span>
                      </button>
                    </div>
                  ))}
                  <div className="row" style={{ marginBottom: 20 }}>
                    {ingredients.length > 0 && <button type="button" className="btn-secondary btn-sm" onClick={() => addRow()}><Plus size={14} /> Agregar insumo</button>}
                    <SupplyButton units={units} currency={currency} label="Crear insumo nuevo" className="btn-secondary btn-sm" onSaved={(id) => addRow(id)} />
                  </div>
                  {rows.length > 0 && <p className="muted" style={{ marginBottom: 20 }}>Merma es lo que se desperdicia: con 10%, para aprovechar 90 g se gastan 100 g.</p>}
                  {!isService && (
                    <Field label={`¿Cuánto sale con estas cantidades? (${unitOf(unitId)?.name.toLowerCase() ?? "unidad"})`} name="yieldQty" type="number" inputMode="decimal" step="any" min="0" value={yieldQty} onChange={(e) => setYieldQty(e.target.value)} hint="Ejemplo: la receta completa rinde 20 piezas" required />
                  )}
                  {missing.length > 0 && <p className="notice notice-warn">Falta el costo de {missing.join(", ")}. Complétalo en Insumos.</p>}
                </>
              )}
              <p className="row between total"><span>Costo por {isService ? "servicio" : (unitOf(unitId)?.name.toLowerCase() ?? "unidad")}</span><strong>{cost !== null ? money(cost) : "Sin calcular"}</strong></p>
            </section>
          </div>

          <section className="card panel" aria-label="Precio">
            <h3>3. A cuánto lo vendes</h3>
            <Field label="Margen deseado %" name="marginPct" type="number" inputMode="decimal" step="0.01" min="0" max="99" value={margin} onChange={(e) => setMargin(e.target.value)} placeholder="40" hint="Con 40, te quedan $40 de cada $100 que cobras sin IVA" />
            <div style={{ display: "grid", gap: 10, marginBottom: 20 }}>
              <label className="row"><input type="checkbox" name="chargesIva" checked={chargesIva} onChange={(e) => setChargesIva(e.target.checked)} /> El precio incluye IVA ({taxes.ivaPct}%)</label>
              <label className="row">
                <input type="checkbox" name="considersIsr" checked={considersIsr} onChange={(e) => { setConsidersIsr(e.target.checked); if (e.target.checked && !taxes.isrBasis) setEditingTaxes(true); }} />
                Considerar ISR {taxes.isrBasis && `(${taxes.isrPct}% de ${taxes.isrBasis === "INCOME" ? "lo cobrado" : "la ganancia"})`}
              </label>
              <button type="button" className="link text-button" onClick={() => setEditingTaxes(true)}>Cambiar mis tasas</button>
              {considersIsr && !taxes.isrBasis && <p className="notice notice-warn">Configura tu ISR para incluirlo en el cálculo.</p>}
            </div>

            {margin !== "" && cost !== null && (suggested === null ? (
              <p className="notice notice-error">Con ese margen y ese ISR no queda nada para cubrir el costo. Baja el margen.</p>
            ) : (
              <div className="suggestion">
                <span className="muted">Precio sugerido</span>
                <div className="row between">
                  <strong>{money(suggested)}</strong>
                  {typedPrice !== null && Number(typedPrice) !== suggested && <button type="button" className="btn-secondary btn-sm" onClick={() => setTypedPrice(null)}>Usar este precio</button>}
                </div>
              </div>
            ))}

            <Field label="Precio de venta ($)" name="price" type="number" inputMode="decimal" step="0.01" min="0" value={price} onChange={(e) => setTypedPrice(e.target.value)} required={isService} hint={isService ? "Lo que paga tu cliente" : "Lo que paga tu cliente. Déjalo vacío si solo lo usas en otras recetas"} />

            {result && (
              <div aria-label="Desglose del precio" role="group">
                {applied.ivaPct > 0 && <p className="row between"><span>IVA que entregas</span><span>− {money(result.iva)}</span></p>}
                <p className="row between"><span>Costo</span><span>− {money(cost!)}</span></p>
                {applied.isr && <p className="row between"><span>ISR estimado</span><span>− {money(result.isr)}</span></p>}
                <p className="row between total"><strong>Te queda</strong><strong style={{ color: result.profit < 0 ? "#B91C1C" : "#047857" }}>{money(result.profit)} ({result.marginPct.toFixed(1)}%)</strong></p>
                {result.profit < 0 && <p className="notice notice-error" style={{ marginTop: 12 }}>Con este precio pierdes dinero.</p>}
              </div>
            )}
            {cost === null && <p className="muted">Completa el costo para ver el precio sugerido y tu ganancia.</p>}
          </section>
        </div>
      </ActionForm>

      {editingTaxes && (
        <Dialog title="Mis impuestos" onClose={() => setEditingTaxes(false)}>
          <TaxForm taxes={taxes} onSaved={() => setEditingTaxes(false)} />
          <p className="muted" style={{ marginTop: 16 }}>Aplica a todo tu negocio. También está en <Link href="/dashboard/ajustes" className="link">Ajustes</Link>.</p>
        </Dialog>
      )}
    </>
  );
}
