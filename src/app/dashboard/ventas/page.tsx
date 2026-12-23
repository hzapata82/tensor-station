import type { Metadata } from "next";
import Link from "next/link";
import TopBar from "@/components/layout/TopBar";
import SalesTable from "@/components/SalesTable";
import { formatMoney } from "@/lib/format";
import { isoDate } from "@/lib/schemas";
import { requireBusiness } from "@/lib/session";
import { dayRange, localDate, startOfMonth } from "@/lib/time";
import { listSales } from "@/server/sales";

export const metadata: Metadata = { title: "Ventas" };

const filters = { "": "Todas", productos: "Con productos", servicios: "Con servicios", "por-cobrar": "Por cobrar" } as const;

export default async function VentasPage({ searchParams }: { searchParams: Promise<{ ver?: string; desde?: string; hasta?: string }> }) {
  const { id: businessId, timezone, currency } = await requireBusiness();
  const query = await searchParams;
  const today = localDate(new Date(), timezone);
  const from = isoDate.safeParse(query.desde).data ?? startOfMonth(today);
  const to = isoDate.safeParse(query.hasta).data ?? today;
  const view = (query.ver && query.ver in filters ? query.ver : "") as keyof typeof filters;
  const unpaid = view === "por-cobrar";
  const sales = await listSales(businessId, {
    // Lo que te deben importa sin importar cuándo se vendió.
    range: unpaid ? undefined : dayRange(from, to, timezone),
    kind: view === "productos" ? "PRODUCT" : view === "servicios" ? "SERVICE" : undefined,
    unpaid,
  });
  const valid = sales.filter((s) => !s.cancelledAt);
  const sum = (pick: (sale: (typeof valid)[number]) => { toString(): string } | null) => formatMoney(valid.reduce((total, s) => total + Number(pick(s) ?? 0), 0), currency);
  const missing = valid.filter((s) => !s.cost).length;
  const href = (key: string) => `?${new URLSearchParams({ ...(key && { ver: key }), ...(query.desde && { desde: from }), ...(query.hasta && { hasta: to }) })}`;

  return (
    <>
      <TopBar title="Ventas" subtitle="Lo que vendiste, qué te costó y cuánto te dejó">
        <Link href="/dashboard/ventas/nueva" className="btn-primary">Nueva venta</Link>
      </TopBar>
      <div className="page-body">
        <div className="row between" style={{ marginBottom: 20 }}>
          <nav className="chips" aria-label="Filtrar ventas">
            {Object.entries(filters).map(([key, label]) => <Link key={key} href={href(key)} aria-current={key === view ? "page" : undefined}>{label}</Link>)}
          </nav>
          {!unpaid && (
            <form className="row">
              {view && <input type="hidden" name="ver" value={view} />}
              <input className="form-input" style={{ width: "auto" }} type="date" name="desde" defaultValue={from} aria-label="Desde" />
              <input className="form-input" style={{ width: "auto" }} type="date" name="hasta" defaultValue={to} aria-label="Hasta" />
              <button className="btn-secondary">Ver</button>
            </form>
          )}
        </div>
        {sales.length === 0 ? (
          <div className="card empty">
            <p>{unpaid ? "Nadie te debe nada." : "No hay ventas en estas fechas."}</p>
          </div>
        ) : (
          <>
            <div className="stats-grid">
              {[
                [valid.length === 1 ? "1 venta" : `${valid.length} ventas`, sum((s) => s.total)],
                ["Te costó", sum((s) => s.cost && s.cost.plus(s.extra))],
                ["Te queda, antes de gastos fijos e ISR", sum((s) => s.profit)],
                ["Te deben", sum((s) => s.balance)],
              ].map(([label, value]) => (
                <div key={label} className="stat-card">
                  <div><div className="stat-value">{value}</div><div className="stat-label">{label}</div></div>
                </div>
              ))}
            </div>
            {missing > 0 && <p className="notice notice-warn">{missing === 1 ? "A una venta le falta" : `A ${missing} ventas les falta`} algún costo, así que no entra en lo que te costó ni en lo que te queda.</p>}
            <SalesTable sales={sales} timezone={timezone} currency={currency} />
          </>
        )}
      </div>
    </>
  );
}
