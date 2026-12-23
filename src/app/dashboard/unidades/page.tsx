import type { Metadata } from "next";
import Link from "next/link";
import ActionForm from "@/components/ActionForm";
import TopBar from "@/components/layout/TopBar";
import UnitButton from "@/components/UnitButton";
import { formatQuantity } from "@/lib/format";
import { requireBusiness } from "@/lib/session";
import { listUnits } from "@/server/units";
import { deleteUnitAction } from "../actions";

export const metadata: Metadata = { title: "Unidades" };

export default async function UnidadesPage() {
  const { id: businessId } = await requireBusiness();
  const units = await listUnits(businessId);

  return (
    <>
      <TopBar title="Unidades" subtitle="La lista de donde eliges cómo se mide cada cosa">
        <div className="row">
          <Link href="/dashboard/insumos" className="btn-secondary">Volver a insumos</Link>
          <UnitButton key={units.length} units={units} label="Nueva unidad" />
        </div>
      </TopBar>
      <div className="page-body">
        <div className="card table-wrap">
          <table className="data-table cards-on-mobile">
            <thead><tr><th>Unidad</th><th>Abreviatura</th><th>Equivale a</th><th></th></tr></thead>
            <tbody>
              {units.map((u) => (
                <tr key={u.id}>
                  <td><strong>{u.name}</strong></td>
                  <td data-label="Abreviatura">{u.symbol}</td>
                  <td data-label="Equivale a">{u.rootId === u.id ? "—" : `${formatQuantity(u.factor)} ${units.find((b) => b.id === u.rootId)?.symbol}`}</td>
                  <td>
                    <div className="row actions">
                      <UnitButton key={JSON.stringify(u)} units={units} unit={u} label="Editar" className="btn-secondary btn-sm" />
                      <ActionForm action={deleteUnitAction.bind(null, u.id)} submit="Borrar" buttonClass="btn-secondary btn-sm" confirm={`¿Borrar la unidad ${u.name}?`} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
