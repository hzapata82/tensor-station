import type { Metadata } from "next";
import Link from "next/link";
import ActionForm from "@/components/ActionForm";
import ItemFields from "@/components/ItemFields";
import TopBar from "@/components/layout/TopBar";
import { prisma } from "@/lib/db";
import { formatMoney, formatUnitCost } from "@/lib/format";
import { kindLabel } from "@/lib/labels";
import { requireBusiness } from "@/lib/session";
import { loadCosts } from "@/server/costing";
import { createItemAction } from "../actions";

export const metadata: Metadata = { title: "Catálogo" };

export default async function CatalogoPage() {
  const { id: businessId, currency } = await requireBusiness();
  const [items, costs] = await Promise.all([
    prisma.item.findMany({ where: { businessId }, orderBy: [{ isActive: "desc" }, { name: "asc" }] }),
    loadCosts(prisma, businessId),
  ]);
  const groups = [
    { title: "Lo que vendes", list: items.filter((i) => i.price !== null) },
    { title: "Insumos", list: items.filter((i) => i.price === null) },
  ];

  return (
    <>
      <TopBar title="Catálogo y recetas" subtitle="Todo lo que compras, trabajas o vendes" />
      <div className="page-body split">
        <div>
          {groups.map(({ title, list }) => (
            <section key={title}>
              <h3 style={{ marginBottom: 12 }}>{title}</h3>
              <div className="card table-wrap">
                {list.length === 0 ? (
                  <p className="empty">Aún no hay nada aquí. Agrégalo con el formulario.</p>
                ) : (
                  <table className="data-table">
                    <thead>
                      <tr><th>Nombre</th><th>Tipo</th><th className="num">Costo</th><th className="num">Precio</th><th className="num">Margen</th></tr>
                    </thead>
                    <tbody>
                      {list.map((i) => {
                        const cost = costs.get(i.id);
                        return (
                          <tr key={i.id}>
                            <td>
                              <Link href={`/dashboard/catalogo/${i.id}`} className="link">{i.name}</Link>
                              {!i.isActive && <span className="badge badge-warning" style={{ marginLeft: 8 }}>Inactivo</span>}
                            </td>
                            <td>{kindLabel[i.kind]}</td>
                            <td className="num">{cost ? `${formatUnitCost(cost, currency)} / ${i.unit}` : "Sin costo"}</td>
                            <td className="num">{i.price ? formatMoney(i.price, currency) : "—"}</td>
                            <td className="num">{cost && i.price?.gt(0) ? `${i.price.minus(cost).div(i.price).times(100).toFixed(0)}%` : "—"}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </section>
          ))}
        </div>
        <section className="card panel">
          <h3>Agregar concepto</h3>
          <ActionForm action={createItemAction} submit="Agregar">
            <ItemFields />
          </ActionForm>
        </section>
      </div>
    </>
  );
}
