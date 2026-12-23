import type { Metadata } from "next";
import ActionForm from "@/components/ActionForm";
import { Field, PaymentMethodSelect, Select } from "@/components/Field";
import TopBar from "@/components/layout/TopBar";
import { prisma } from "@/lib/db";
import { formatDate, formatMoney, formatQuantity } from "@/lib/format";
import { isoDate } from "@/lib/schemas";
import { requireBusiness } from "@/lib/session";
import { dayRange, localDate, startOfMonth } from "@/lib/time";
import { getReport } from "@/server/sales";
import { addPaymentAction, createExpenseAction, createSaleAction } from "../actions";

export const metadata: Metadata = { title: "Finanzas" };

export default async function FinanzasPage({ searchParams }: { searchParams: Promise<{ desde?: string; hasta?: string }> }) {
  const { id: businessId, timezone, currency } = await requireBusiness();
  const today = localDate(new Date(), timezone);
  const query = await searchParams;
  const from = isoDate.safeParse(query.desde).data ?? startOfMonth(today);
  const to = isoDate.safeParse(query.hasta).data ?? today;
  const [report, items, clients] = await Promise.all([
    getReport(businessId, dayRange(from, to, timezone)),
    prisma.item.findMany({ where: { businessId, isActive: true, deletedAt: null, kind: { in: ["PRODUCT", "SERVICE"] }, price: { not: null } }, orderBy: { name: "asc" } }),
    prisma.client.findMany({ where: { businessId }, orderBy: { name: "asc" } }),
  ]);
  const money = (value: { toString(): string }) => formatMoney(value, currency);

  return (
    <>
      <TopBar title="Finanzas" subtitle="Cuánto ganas y cuánto dinero entra">
        <form className="row">
          <input className="form-input" style={{ width: "auto" }} type="date" name="desde" defaultValue={from} aria-label="Desde" />
          <input className="form-input" style={{ width: "auto" }} type="date" name="hasta" defaultValue={to} aria-label="Hasta" />
          <button className="btn-secondary">Ver</button>
        </form>
      </TopBar>
      <div className="page-body">
        {report.missingCost > 0 && (
          <p className="notice notice-warn">La utilidad está incompleta: {report.missingCost} conceptos vendidos no tenían todos sus costos.</p>
        )}
        <div className="fields" style={{ gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          <section className="card panel" aria-label="Utilidad">
            <h3>Utilidad</h3>
            <p className="row between"><span>Ventas</span><span>{money(report.revenue)}</span></p>
            {report.iva.gt(0) && <p className="row between"><span>IVA cobrado, que entregas al SAT</span><span>− {money(report.iva)}</span></p>}
            <p className="row between"><span>Costo de lo vendido</span><span>− {money(report.recipeCost)}</span></p>
            <p className="row between"><span>Gastos fijos</span><span>− {money(report.fixed)}</span></p>
            <p className="row between" style={{ borderTop: "1px solid var(--color-border)", marginTop: 8, paddingTop: 8 }}><strong>Ganaste</strong><strong>{money(report.profit)}</strong></p>
            <p className="muted" style={{ marginTop: 8 }}>Antes de ISR.</p>
          </section>
          <section className="card panel" aria-label="Caja">
            <h3>Caja</h3>
            <p className="row between"><span>Cobros</span><span>{money(report.cashIn)}</span></p>
            <p className="row between"><span>Pagos hechos</span><span>− {money(report.cashOut)}</span></p>
            <p className="row between" style={{ borderTop: "1px solid var(--color-border)", marginTop: 8, paddingTop: 8 }}><strong>Diferencia</strong><strong>{money(report.cash)}</strong></p>
            <p className="muted" style={{ marginTop: 8 }}>Te deben {money(report.receivable)} en total.</p>
          </section>
        </div>
        <div className="split">
          <div>
            {report.byItem.length > 0 && (
              <section className="card panel">
                <h3>Lo más vendido</h3>
                {report.byItem.slice(0, 5).map((i) => (
                  <p key={i.name} className="row between" style={{ padding: "4px 0" }}><span>{formatQuantity(i.quantity)} × {i.name}</span><span>{money(i.revenue)}</span></p>
                ))}
              </section>
            )}
            <section className="card panel">
              <h3>Ventas</h3>
              {report.sales.length === 0 && <p className="muted">Sin ventas en este periodo. Cada cita terminada se registra aquí.</p>}
              {report.sales.map((s) => (
                <div key={s.id} style={{ padding: "10px 0", borderTop: "1px solid var(--color-border-light)" }}>
                  <div className="row between">
                    <div>
                      <strong>{s.lines.map((l) => l.item.name).join(", ")}</strong>
                      <p className="muted">{formatDate(s.soldAt, timezone)}{s.client && ` · ${s.client.name}`}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <strong>{money(s.total)}</strong>
                      {s.balance.gt(0) && <p style={{ color: "#B45309", fontSize: 13 }}>Debe {money(s.balance)}</p>}
                    </div>
                  </div>
                  {s.balance.gt(0) && (
                    <details>
                      <summary className="link" style={{ cursor: "pointer", fontSize: 14 }}>Registrar cobro</summary>
                      <div style={{ marginTop: 12 }}>
                        <ActionForm key={s.balance.toString()} action={addPaymentAction.bind(null, s.id)} submit="Guardar cobro">
                          <div className="fields">
                            <Field label="Monto" name="amount" type="number" step="0.01" min="0.01" max={s.balance.toString()} defaultValue={s.balance.toFixed(2)} required />
                            <PaymentMethodSelect />
                          </div>
                        </ActionForm>
                      </div>
                    </details>
                  )}
                </div>
              ))}
            </section>
            <section className="card panel">
              <h3>Gastos</h3>
              {report.expenses.length === 0 && <p className="muted">Sin gastos en este periodo.</p>}
              {report.expenses.map((e) => (
                <p key={e.id} className="row between" style={{ padding: "6px 0" }}>
                  <span>{e.concept} <span className="muted">· {formatDate(e.spentAt, timezone)} · {e.kind === "FIXED" ? "Fijo" : "Insumo o sueldo"}</span></span>
                  <span>{money(e.amount)}</span>
                </p>
              ))}
            </section>
          </div>
          <div>
            <section className="card panel">
              <h3>Registrar gasto</h3>
              <ActionForm action={createExpenseAction} submit="Guardar gasto" reset>
                <Select label="Tipo" name="kind">
                  <option value="FIXED">Gasto fijo: renta, internet, publicidad</option>
                  <option value="INPUT">Compra de insumos o pago de sueldos</option>
                </Select>
                <p className="muted" style={{ marginBottom: 16 }}>Los insumos y sueldos solo afectan la caja: su costo ya se descuenta con cada receta vendida.</p>
                <Field label="Concepto" name="concept" required maxLength={120} />
                <div className="fields">
                  <Field label="Monto" name="amount" type="number" step="0.01" min="0.01" required />
                  <Field label="Fecha" name="date" type="date" defaultValue={today} required />
                </div>
              </ActionForm>
            </section>
            {items.length > 0 && (
              <section className="card panel">
                <h3>Venta sin cita</h3>
                <ActionForm action={createSaleAction} submit="Registrar venta" reset>
                  <Select label="Qué vendiste" name="itemId">
                    {items.map((i) => <option key={i.id} value={i.id}>{i.name} · {money(i.price!)}</option>)}
                  </Select>
                  <div className="fields">
                    <Field label="Cantidad" name="quantity" type="number" step="any" min="0" defaultValue="1" required />
                    <Field label="Cobrado ahora" name="paid" type="number" step="0.01" min="0" hint="Vacío si se pagó completo" />
                  </div>
                  <PaymentMethodSelect />
                  <Select label="Cliente" name="clientId">
                    <option value="">Sin registrar</option>
                    {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </Select>
                </ActionForm>
              </section>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
