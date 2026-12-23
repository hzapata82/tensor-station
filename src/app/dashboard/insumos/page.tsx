import type { Metadata } from "next";
import Link from "next/link";
import ActionForm from "@/components/ActionForm";
import TopBar from "@/components/layout/TopBar";
import SupplyButton from "@/components/SupplyButton";
import { prisma } from "@/lib/db";
import { formatMoney, formatQuantity, formatUnitCost } from "@/lib/format";
import { supplyKinds } from "@/lib/labels";
import { requireBusiness } from "@/lib/session";
import { SUPPLY_KINDS } from "@/server/catalog";
import { listUnits } from "@/server/units";
import { deleteItemAction } from "../actions";

export const metadata: Metadata = { title: "Insumos" };

export default async function InsumosPage() {
  const { id: businessId, currency } = await requireBusiness();
  const [items, units] = await Promise.all([
    prisma.item.findMany({
      where: { businessId, deletedAt: null, kind: { in: [...SUPPLY_KINDS] } },
      include: {
        unit: true,
        costs: { orderBy: { effectiveFrom: "desc" }, take: 1 },
        usedIn: { where: { recipe: { isActive: true, item: { deletedAt: null } } }, select: { recipe: { select: { item: { select: { name: true } } } } } },
      },
      orderBy: { name: "asc" },
    }),
    listUnits(businessId),
  ]);

  return (
    <>
      <TopBar title="Insumos" subtitle="Lo que compras y el trabajo que pagas, con su costo">
        <div className="row">
          <Link href="/dashboard/unidades" className="btn-secondary">Unidades</Link>
          <SupplyButton units={units} currency={currency} label="Nuevo insumo" />
        </div>
      </TopBar>
      <div className="page-body">
        {items.length === 0 ? (
          <div className="card empty">
            <p>Empieza por aquí: registra tus materiales, las horas de trabajo y el uso de equipo.</p>
            <p>Después los combinas en <Link href="/dashboard/productos" className="link">Productos y servicios</Link> para saber cuánto cuesta y a cuánto vender.</p>
          </div>
        ) : (
          SUPPLY_KINDS.map((kind) => {
            const list = items.filter((i) => i.kind === kind);
            return list.length > 0 && (
              <section key={kind}>
                <h3 style={{ marginBottom: 12 }}>{supplyKinds[kind]}</h3>
                <div className="card table-wrap">
                  <table className="data-table cards-on-mobile">
                    <thead><tr><th>Nombre</th><th>Pagas</th><th className="num">Costo por unidad</th><th>Se usa en</th><th></th></tr></thead>
                    <tbody>
                      {list.map((i) => {
                        const cost = i.costs[0];
                        const usedIn = i.usedIn.map((l) => l.recipe.item.name);
                        // En la primera versión era fácil guardar el costo en el campo de precio.
                        const fromPrice = !cost && i.price !== null;
                        const complete = cost && i.unit;
                        return (
                          <tr key={i.id}>
                            <td><strong>{i.name}</strong></td>
                            <td data-label="Pagas">{complete ? `${formatMoney(cost.amount ?? cost.unitCost, currency)} por ${formatQuantity(cost.quantity ?? 1)} ${i.unit!.symbol}` : <span className="badge badge-warning">Falta {[!i.unit && "la unidad", !cost && "el costo"].filter(Boolean).join(" y ")}</span>}</td>
                            <td data-label="Costo" className="num">{complete ? `${formatUnitCost(cost.unitCost, currency)} / ${i.unit!.symbol}` : "—"}</td>
                            <td data-label="Se usa en">{usedIn.length ? usedIn.join(", ") : <span className="muted">Todavía en ninguno</span>}</td>
                            <td>
                              <div className="row actions">
                                <SupplyButton
                                  units={units}
                                  currency={currency}
                                  label={complete ? "Editar" : "Completar"}
                                  className={complete ? "btn-secondary btn-sm" : "btn-primary btn-sm"}
                                  supply={{
                                    id: i.id,
                                    kind,
                                    name: i.name,
                                    unitId: i.unitId ?? "",
                                    amount: (cost?.amount ?? cost?.unitCost ?? i.price ?? "").toString(),
                                    quantity: (cost?.quantity ?? 1).toString(),
                                    usedIn,
                                    fromPrice,
                                  }}
                                />
                                <ActionForm action={deleteItemAction.bind(null, i.id, "insumos")} submit="Borrar" buttonClass="btn-secondary btn-sm" confirm={`¿Borrar ${i.name}?`} />
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            );
          })
        )}
      </div>
    </>
  );
}
