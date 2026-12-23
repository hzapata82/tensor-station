import type { Metadata } from "next";
import Link from "next/link";
import TopBar from "@/components/layout/TopBar";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/format";
import { productKinds } from "@/lib/labels";
import { breakdown, taxesFor } from "@/lib/pricing";
import { businessTaxes, requireBusiness } from "@/lib/session";
import { PRODUCT_KINDS, SUPPLY_KINDS } from "@/server/catalog";
import { loadCosts } from "@/server/costing";

export const metadata: Metadata = { title: "Productos y servicios" };

export default async function ProductosPage() {
  const business = await requireBusiness();
  const { id: businessId, currency } = business;
  const taxes = businessTaxes(business);
  const [items, costs, supplies] = await Promise.all([
    prisma.item.findMany({ where: { businessId, deletedAt: null, kind: { in: [...PRODUCT_KINDS] } }, include: { unit: true }, orderBy: { name: "asc" } }),
    loadCosts(prisma, businessId),
    prisma.item.count({ where: { businessId, deletedAt: null, kind: { in: [...SUPPLY_KINDS] } } }),
  ]);

  return (
    <>
      <TopBar title="Productos y servicios" subtitle="Lo que vendes: qué lleva, cuánto te cuesta y cuánto te deja">
        <Link href="/dashboard/productos/nuevo" className="btn-primary">Nuevo producto o servicio</Link>
      </TopBar>
      <div className="page-body">
        {supplies === 0 && (
          <p className="notice notice-warn">Conviene registrar primero tus <Link href="/dashboard/insumos" className="link">insumos</Link>. Con ellos se calcula el costo de lo que vendes.</p>
        )}
        {items.length === 0 && <div className="card empty">Aún no tienes productos ni servicios.</div>}
        {PRODUCT_KINDS.map((kind) => {
          const list = items.filter((i) => i.kind === kind);
          return list.length > 0 && (
            <section key={kind}>
              <h3 style={{ marginBottom: 12 }}>{kind === "SERVICE" ? "Servicios" : "Productos"}</h3>
              <div className="card table-wrap">
                <table className="data-table cards-on-mobile">
                  <thead><tr><th>{productKinds[kind]}</th><th className="num">Te cuesta</th><th className="num">Precio</th><th className="num">Te queda</th><th></th></tr></thead>
                  <tbody>
                    {list.map((i) => {
                      const cost = costs.get(i.id);
                      const per = i.unit ? ` / ${i.unit.symbol}` : "";
                      const result = cost && i.price?.gt(0) ? breakdown(Number(i.price), Number(cost), taxesFor(i, taxes)) : null;
                      const low = result && i.marginPct && result.marginPct < Number(i.marginPct) - 0.1;
                      return (
                        <tr key={i.id}>
                          <td>
                            <Link href={`/dashboard/productos/${i.id}`} className="link">{i.name}</Link>
                            {!i.isActive && <span className="badge badge-warning" style={{ marginLeft: 8 }}>Pausado</span>}
                          </td>
                          <td data-label="Te cuesta" className="num">{cost ? formatMoney(cost, currency) + per : <span className="badge badge-warning">Falta el costo</span>}</td>
                          <td data-label="Precio" className="num">{i.price ? formatMoney(i.price, currency) + per : <span className="muted">Solo para recetas</span>}</td>
                          <td data-label="Te queda" className="num">
                            {result ? `${formatMoney(result.profit, currency)} (${result.marginPct.toFixed(1)}%)` : "—"}
                            {low && <div><span className="badge badge-warning">Querías {i.marginPct!.toString()}%</span></div>}
                          </td>
                          <td><div className="row actions"><Link href={`/dashboard/productos/${i.id}`} className="btn-secondary btn-sm" aria-label={`Editar ${i.name}`}>Editar</Link></div></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
