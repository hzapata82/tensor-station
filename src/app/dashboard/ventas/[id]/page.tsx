import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ActionForm from "@/components/ActionForm";
import { Field, PaymentMethodSelect } from "@/components/Field";
import TopBar from "@/components/layout/TopBar";
import { formatDate, formatMoney, formatQuantity, formatTime, formatUnitCost } from "@/lib/format";
import { paymentMethods, productKinds, supplyKinds } from "@/lib/labels";
import { requireBusiness } from "@/lib/session";
import { getSale, lineTotals } from "@/server/sales";
import { addPaymentAction, addSaleExpenseAction, cancelSaleAction, deleteSaleExpenseAction, fillMissingCostsAction } from "../../actions";

export const metadata: Metadata = { title: "Venta" };

const kinds = { ...supplyKinds, ...productKinds };

export default async function VentaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: businessId, timezone, currency } = await requireBusiness();
  const sale = await getSale(businessId, (await params).id);
  if (!sale) notFound();
  const money = (value: { toString(): string }) => formatMoney(value, currency);
  const open = !sale.cancelledAt;
  const net = sale.total.minus(sale.iva);

  return (
    <>
      <TopBar title={`Venta del ${formatDate(sale.soldAt, timezone)}`} subtitle={sale.client ? `A ${sale.client.name}` : "Sin cliente registrado"}>
        <div className="row">
          {sale.client && <Link href={`/dashboard/clientes/${sale.client.id}`} className="btn-secondary">Ver cliente</Link>}
          <Link href="/dashboard/ventas" className="btn-secondary">Volver a ventas</Link>
        </div>
      </TopBar>
      <div className="page-body">
        {!open && <p className="notice notice-error">Cancelada el {formatDate(sale.cancelledAt!, timezone)}. No cuenta en tus ventas, cobros ni ganancias.</p>}
        <div className="split">
          <div>
            {sale.lines.map((line) => {
              const { total, cost, profit } = lineTotals(line);
              return (
                <section key={line.id} className="card panel" aria-label={line.item.name}>
                  <div className="row between" style={{ marginBottom: 16 }}>
                    <div>
                      <h3>{line.item.name}</h3>
                      <p className="muted">{kinds[line.item.kind]} · {formatQuantity(line.quantity)} × {money(line.unitPrice)}</p>
                    </div>
                    <strong style={{ fontSize: 18 }}>{money(total)}</strong>
                  </div>
                  {line.costs.length > 0 ? (
                    <table className="data-table cards-on-mobile">
                      <thead><tr><th>Qué se usó</th><th className="num">Cantidad</th><th className="num">Costo por unidad</th><th className="num">Costo</th></tr></thead>
                      <tbody>
                        {line.costs.map((c) => (
                          <tr key={c.id}>
                            <td>{c.name} <span className="muted">({kinds[c.kind].toLowerCase()})</span></td>
                            <td data-label="Cantidad" className="num">{formatQuantity(c.quantity.toDecimalPlaces(2))} {c.unit}</td>
                            <td data-label="Costo por unidad" className="num">{c.unitCost ? formatUnitCost(c.unitCost, currency) : "—"}</td>
                            <td data-label="Costo" className="num">{c.unitCost ? money(c.unitCost.times(c.quantity)) : <span className="badge badge-warning">Falta su costo</span>}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <p className="muted">{cost ? `Costo registrado: ${formatUnitCost(line.unitCost!, currency)} por cada uno. Esta venta no guardó un desglose de insumos.` : "No tenía costo registrado al venderlo."}</p>
                  )}
                  <p className="row between total">
                    <span>Costó <strong>{cost ? money(cost) : "sin calcular"}</strong></span>
                    {profit && <span>Dejó <strong className={profit.lt(0) ? "loss" : "gain"}>{money(profit)}</strong></span>}
                  </p>
                </section>
              );
            })}

            {(open || sale.expenses.length > 0) && (
              <section className="card panel" aria-label="Otros gastos de esta venta">
                <h3>Otros gastos de esta venta</h3>
                {sale.expenses.length === 0 && <p className="muted" style={{ marginBottom: 12 }}>Agrega lo que pagaste solo por esta venta, como un envío o una comisión.</p>}
                {sale.expenses.map((e) => (
                  <div key={e.id} className="row between" style={{ padding: "6px 0" }}>
                    <span>{e.concept}</span>
                    <div className="row">
                      <span>{money(e.amount)}</span>
                      {open && <ActionForm action={deleteSaleExpenseAction.bind(null, sale.id, e.id)} submit="Borrar" buttonClass="btn-secondary btn-sm" confirm={`¿Borrar ${e.concept}?`} />}
                    </div>
                  </div>
                ))}
                {open && (
                  <details>
                    <summary className="link" style={{ cursor: "pointer", fontSize: 14 }}>Agregar gasto</summary>
                    <div style={{ marginTop: 12 }}>
                      <ActionForm action={addSaleExpenseAction.bind(null, sale.id)} submit="Guardar gasto" reset>
                        <div className="fields">
                          <Field label="Concepto" name="concept" placeholder="Envío" required maxLength={120} />
                          <Field label="Monto ($)" name="amount" type="number" step="0.01" min="0.01" required />
                        </div>
                      </ActionForm>
                    </div>
                  </details>
                )}
              </section>
            )}
          </div>

          <div>
            <section className="card panel" aria-label="Ganancia">
              <h3>Cuánto te dejó</h3>
              <p className="row between"><span>Total de la venta</span><span>{money(sale.total)}</span></p>
              {sale.iva.gt(0) && <p className="row between"><span>IVA que entregas</span><span>− {money(sale.iva)}</span></p>}
              <p className="row between"><span>Costo de lo vendido</span><span>{sale.cost ? `− ${money(sale.cost)}` : "Sin calcular"}</span></p>
              {sale.extra.gt(0) && <p className="row between"><span>Otros gastos</span><span>− {money(sale.extra)}</span></p>}
              <p className="row between total">
                <strong>Te queda</strong>
                {sale.profit ? <strong className={sale.profit.lt(0) ? "loss" : "gain"}>{money(sale.profit)}{net.gt(0) && ` (${sale.profit.div(net).times(100).toFixed(1)}%)`}</strong> : <span>Sin calcular</span>}
              </p>
              <p className="muted" style={{ marginTop: 8 }}>Antes de gastos fijos e ISR. Los costos son los del día en que se registró la venta.</p>
              {!sale.cost && open && (
                <div className="notice notice-warn" style={{ marginTop: 16 }}>
                  <p style={{ marginBottom: 10 }}>Falta algún costo. Complétalo en <Link href="/dashboard/insumos" className="link">Insumos</Link> o en <Link href="/dashboard/productos" className="link">Productos y servicios</Link> y vuelve a calcular.</p>
                  <ActionForm action={fillMissingCostsAction.bind(null, sale.id)} submit="Volver a calcular" buttonClass="btn-secondary btn-sm" />
                </div>
              )}
            </section>

            <section className="card panel" aria-label="Cobros">
              <h3>Cobros</h3>
              {sale.payments.length === 0 && <p className="muted">Todavía no te han pagado.</p>}
              {sale.payments.map((p) => (
                <p key={p.id} className="row between" style={{ padding: "4px 0" }}><span>{formatDate(p.paidAt, timezone)} <span className="muted">· {paymentMethods[p.method]}</span></span><span>{money(p.amount)}</span></p>
              ))}
              <p className="row between total"><strong>{sale.balance.gt(0) ? "Te deben" : "Pagada por completo"}</strong>{sale.balance.gt(0) && <strong>{money(sale.balance)}</strong>}</p>
              {open && sale.balance.gt(0) && (
                <div style={{ marginTop: 16 }}>
                  <ActionForm key={sale.balance.toString()} action={addPaymentAction.bind(null, sale.id)} submit="Registrar cobro">
                    <Field label="Monto ($)" name="amount" type="number" step="0.01" min="0.01" max={sale.balance.toString()} defaultValue={sale.balance.toFixed(2)} required />
                    <PaymentMethodSelect />
                  </ActionForm>
                </div>
              )}
            </section>

            {(sale.notes || sale.booking) && (
              <section className="card panel">
                <h3>Notas</h3>
                {sale.notes && <p>{sale.notes}</p>}
                {sale.booking && <p className="muted">Viene de la cita del {formatDate(sale.booking.startsAt, timezone)}, {formatTime(sale.booking.startsAt, timezone)}.</p>}
              </section>
            )}
            {open && <ActionForm action={cancelSaleAction.bind(null, sale.id)} submit="Cancelar venta" buttonClass="btn-danger btn-sm" confirm="¿Cancelar esta venta? Dejará de contar en tus ventas, cobros y ganancias. No se puede deshacer." />}
          </div>
        </div>
      </div>
    </>
  );
}
