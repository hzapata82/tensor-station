import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ActionForm from "@/components/ActionForm";
import { Field } from "@/components/Field";
import ItemFields from "@/components/ItemFields";
import TopBar from "@/components/layout/TopBar";
import RecipeEditor from "@/components/RecipeEditor";
import { prisma } from "@/lib/db";
import { formatDate, formatMoney, formatQuantity, formatUnitCost } from "@/lib/format";
import { kindLabel } from "@/lib/labels";
import { requireBusiness } from "@/lib/session";
import { consumed, loadCosts } from "@/server/costing";
import { saveRecipeAction, setCostAction, updateItemAction } from "../../actions";

export const metadata: Metadata = { title: "Concepto" };

export default async function ConceptoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: businessId, currency, timezone } = await requireBusiness();
  const { id } = await params;
  const item = await prisma.item.findFirst({
    where: { id, businessId },
    include: {
      costs: { orderBy: { effectiveFrom: "desc" }, take: 5 },
      conversions: true,
      recipes: { where: { isActive: true }, include: { lines: { include: { item: true }, orderBy: { item: { name: "asc" } } } } },
    },
  });
  if (!item) notFound();
  const [others, costs] = await Promise.all([
    prisma.item.findMany({ where: { businessId, id: { not: id } }, orderBy: { name: "asc" } }),
    loadCosts(prisma, businessId),
  ]);
  const recipe = item.recipes[0];
  const cost = costs.get(id);
  const margin = cost && item.price?.minus(cost);

  return (
    <>
      <TopBar title={item.name} subtitle={kindLabel[item.kind]}>
        <Link href="/dashboard/catalogo" className="btn-secondary">Volver al catálogo</Link>
      </TopBar>
      <div className="page-body">
        <div className="stats-grid">
          <div className="stat-card"><div><div className="stat-value">{cost ? formatUnitCost(cost.toDecimalPlaces(4), currency) : "Sin costo"}</div><div className="stat-label">Costo por {item.unit}</div></div></div>
          {item.price && <div className="stat-card"><div><div className="stat-value">{formatMoney(item.price, currency)}</div><div className="stat-label">Precio de venta</div></div></div>}
          {margin && item.price?.gt(0) && (
            <div className="stat-card"><div><div className="stat-value">{formatMoney(margin, currency)}</div><div className="stat-label">Margen: {margin.div(item.price).times(100).toFixed(1)}%</div></div></div>
          )}
        </div>
        <div className="split">
          <div>
            <section className="card panel">
              <h3>Receta</h3>
              {recipe && (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead><tr><th>Insumo</th><th className="num">Se consume</th><th className="num">Costo</th></tr></thead>
                    <tbody>
                      {recipe.lines.map((l) => {
                        const unit = costs.get(l.itemId);
                        const used = consumed(l.quantity, l.wastePct);
                        return (
                          <tr key={l.id}>
                            <td><Link href={`/dashboard/catalogo/${l.itemId}`} className="link">{l.item.name}</Link></td>
                            <td className="num">{formatQuantity(used.toDecimalPlaces(2))} {l.item.unit}</td>
                            <td className="num">{unit ? formatMoney(used.times(unit), currency) : "Sin costo"}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
              {others.length === 0 ? (
                <p className="muted">Agrega primero los insumos al catálogo, como materiales u horas-hombre.</p>
              ) : (
                <RecipeEditor
                  key={recipe?.id ?? "nueva"}
                  action={saveRecipeAction.bind(null, id)}
                  options={others.map((o) => ({ id: o.id, label: `${o.name} (${o.unit})` }))}
                  unit={item.unit}
                  yieldQty={recipe?.yieldQty.toString() ?? "1"}
                  lines={recipe?.lines.map((l) => ({ itemId: l.itemId, quantity: l.quantity.toString(), wastePct: l.wastePct.toString() })) ?? []}
                />
              )}
            </section>
            {!recipe && (
              <section className="card panel">
                <h3>Costo de compra</h3>
                <ActionForm action={setCostAction.bind(null, id)} submit="Guardar costo">
                  <Field label="Costo" name="amount" type="number" step="any" min="0" required hint={`Por ${item.unit}, o por presentación si la llenas abajo`} />
                  <div className="fields">
                    <Field label="Presentación (opcional)" name="purchaseUnit" placeholder="Frasco" maxLength={20} defaultValue={item.conversions[0]?.unit} />
                    <Field label={`Contenido en ${item.unit}`} name="factor" type="number" step="any" min="0" placeholder="500" defaultValue={item.conversions[0]?.factor.toString()} />
                  </div>
                </ActionForm>
                {item.costs.length > 0 && (
                  <div style={{ marginTop: 16 }}>
                    {item.costs.map((c) => <p key={c.id} className="muted">{formatDate(c.effectiveFrom, timezone)}: {formatUnitCost(c.unitCost, currency)} por {item.unit}</p>)}
                  </div>
                )}
              </section>
            )}
          </div>
          <section className="card panel">
            <h3>Datos</h3>
            <ActionForm action={updateItemAction.bind(null, id)} submit="Guardar datos">
              <ItemFields item={{ ...item, price: item.price?.toString() ?? null }} />
              <label className="row" style={{ marginBottom: 20 }}>
                <input type="checkbox" name="isActive" defaultChecked={item.isActive} /> Activo
              </label>
            </ActionForm>
          </section>
        </div>
      </div>
    </>
  );
}
