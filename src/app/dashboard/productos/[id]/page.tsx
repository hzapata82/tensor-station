import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ActionForm from "@/components/ActionForm";
import TopBar from "@/components/layout/TopBar";
import ProductEditor, { type ProductValues } from "@/components/ProductEditor";
import { prisma } from "@/lib/db";
import { productKinds } from "@/lib/labels";
import { businessTaxes, requireBusiness } from "@/lib/session";
import { PRODUCT_KINDS } from "@/server/catalog";
import { loadCosts } from "@/server/costing";
import { listUnits } from "@/server/units";
import { deleteItemAction, moveToSuppliesAction } from "../../actions";

export const metadata: Metadata = { title: "Producto o servicio" };

async function loadProduct(businessId: string, id: string): Promise<ProductValues | null> {
  const item = await prisma.item.findFirst({
    where: { id, businessId, deletedAt: null, kind: { in: [...PRODUCT_KINDS] } },
    include: {
      costs: { orderBy: { effectiveFrom: "desc" }, take: 1 },
      recipes: { where: { isActive: true }, include: { lines: { orderBy: { item: { name: "asc" } } } } },
    },
  });
  if (!item) return null;
  const [recipe] = item.recipes;
  const [cost] = item.costs;
  const text = (value: { toString(): string } | null | undefined) => value?.toString() ?? "";
  return {
    id,
    kind: item.kind as ProductValues["kind"],
    name: item.name,
    description: text(item.description),
    unitId: text(item.unitId),
    durationMinutes: text(item.durationMinutes),
    price: text(item.price),
    marginPct: text(item.marginPct),
    chargesIva: item.chargesIva,
    considersIsr: item.considersIsr,
    isActive: item.isActive,
    costSource: cost && !recipe ? "DIRECT" : "RECIPE",
    yieldQty: text(recipe?.yieldQty ?? 1),
    lines: recipe?.lines.map((l) => ({ itemId: l.itemId, unitId: text(l.unitId), quantity: text(l.quantity), wastePct: l.wastePct.isZero() ? "" : text(l.wastePct) })) ?? [],
    amount: text(cost?.amount ?? cost?.unitCost),
    quantity: text(cost?.quantity ?? 1),
  };
}

/** Alta ("nuevo") y edición: la misma pantalla. */
export default async function ProductoPage({ params }: { params: Promise<{ id: string }> }) {
  const business = await requireBusiness();
  const { id } = await params;
  const isNew = id === "nuevo";
  const [product, units, items, costs] = await Promise.all([
    isNew ? null : loadProduct(business.id, id),
    listUnits(business.id),
    prisma.item.findMany({ where: { businessId: business.id, deletedAt: null, id: { not: id } }, orderBy: { name: "asc" } }),
    loadCosts(prisma, business.id),
  ]);
  if (!isNew && !product) notFound();

  return (
    <>
      <TopBar title={product?.name ?? "Nuevo producto o servicio"} subtitle={product ? productKinds[product.kind] : "Todo en una sola pantalla"}>
        <Link href="/dashboard/productos" className="btn-secondary">Volver</Link>
      </TopBar>
      <div className="page-body">
        <ProductEditor
          units={units}
          ingredients={items.map((i) => {
            const cost = costs.get(i.id);
            return { id: i.id, name: i.name, kind: i.kind, unitId: i.unitId, cost: cost ? Number(cost) : null };
          })}
          taxes={businessTaxes(business)}
          currency={business.currency}
          product={product ?? undefined}
        />
        {product && (
          <div className="row" style={{ marginTop: 24, alignItems: "flex-start" }}>
            <ActionForm action={moveToSuppliesAction.bind(null, product.id)} submit="Es un insumo, moverlo a Insumos" buttonClass="btn-secondary btn-sm" />
            <ActionForm action={deleteItemAction.bind(null, product.id, "productos")} submit="Borrar" buttonClass="btn-danger btn-sm" confirm={`¿Borrar ${product.name}? Tus ventas y citas anteriores no cambian.`} />
          </div>
        )}
      </div>
    </>
  );
}
