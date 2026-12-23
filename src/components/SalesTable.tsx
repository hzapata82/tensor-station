import Link from "next/link";
import { formatDate, formatMoney, formatQuantity } from "@/lib/format";
import type { SaleSummary } from "@/server/sales";

/** Lista de ventas. Cada renglón abre su detalle. */
export default function SalesTable({ sales, timezone, currency, showClient = true }: { sales: SaleSummary[]; timezone: string; currency: string; showClient?: boolean }) {
  const money = (value: { toString(): string }) => formatMoney(value, currency);
  return (
    <div className="card table-wrap">
      <table className="data-table cards-on-mobile">
        <thead>
          <tr><th>Venta</th><th>Fecha</th>{showClient && <th>Cliente</th>}<th className="num">Total</th><th className="num">Te costó</th><th className="num">Te queda</th><th>Cobro</th></tr>
        </thead>
        <tbody>
          {sales.map((s) => (
            <tr key={s.id} className={s.cancelledAt ? "cancelled" : undefined}>
              <td>
                <Link href={`/dashboard/ventas/${s.id}`} className="link">
                  {s.lines.map((l) => (l.quantity.eq(1) ? l.item.name : `${formatQuantity(l.quantity)} × ${l.item.name}`)).join(", ")}
                </Link>
              </td>
              <td data-label="Fecha" className="nowrap">{formatDate(s.soldAt, timezone)}</td>
              {showClient && <td data-label="Cliente">{s.client?.name ?? <span className="muted">Sin registrar</span>}</td>}
              <td data-label="Total" className="num">{money(s.total)}</td>
              <td data-label="Te costó" className="num">{s.cost ? money(s.cost.plus(s.extra)) : <span className="badge badge-warning">Falta el costo</span>}</td>
              <td data-label="Te queda" className="num">{s.profit ? <strong className={s.profit.lt(0) ? "loss" : "gain"}>{money(s.profit)}</strong> : "—"}</td>
              <td data-label="Cobro">
                {s.cancelledAt ? <span className="badge badge-danger">Cancelada</span> : s.balance.gt(0) ? <span className="badge badge-warning">Debe {money(s.balance)}</span> : <span className="badge badge-success">Pagada</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
