import type { Metadata } from "next";
import Link from "next/link";
import ActionForm from "@/components/ActionForm";
import ClientFields from "@/components/ClientFields";
import TopBar from "@/components/layout/TopBar";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/format";
import { requireBusiness } from "@/lib/session";
import { clientTotals } from "@/server/sales";
import { saveClientAction } from "../actions";

export const metadata: Metadata = { title: "Clientes" };

export default async function ClientesPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { id: businessId, currency } = await requireBusiness();
  const q = String((await searchParams).q ?? "").trim();
  const match = { contains: q, mode: "insensitive" } as const;
  const clients = await prisma.client.findMany({
    where: { businessId, ...(q && { OR: [{ name: match }, { email: match }, { phone: match }] }) },
    orderBy: { name: "asc" },
    take: 200,
  });
  const totals = await clientTotals(businessId, clients.map((c) => c.id));

  return (
    <>
      <TopBar title="Clientes" subtitle="Datos, notas y lo que te han comprado" />
      <div className="page-body split">
        <div>
          <form className="row" style={{ marginBottom: 16 }}>
            <input className="form-input" style={{ flex: 1 }} name="q" type="search" defaultValue={q} placeholder="Buscar por nombre, correo o teléfono" aria-label="Buscar clientes" />
            <button className="btn-secondary">Buscar</button>
          </form>
          <div className="card table-wrap">
            {clients.length === 0 ? (
              <p className="empty">{q ? "Nadie coincide con la búsqueda." : "Tus clientes aparecerán aquí cuando los agregues, les vendas o reserven una cita."}</p>
            ) : (
              <table className="data-table cards-on-mobile">
                <thead><tr><th>Nombre</th><th>Correo</th><th>Teléfono</th><th className="num">Te ha comprado</th><th className="num">Te debe</th></tr></thead>
                <tbody>
                  {clients.map((c) => (
                    <tr key={c.id}>
                      <td><Link href={`/dashboard/clientes/${c.id}`} className="link">{c.name}</Link></td>
                      <td data-label="Correo">{c.email ?? "—"}</td>
                      <td data-label="Teléfono">{c.phone ?? "—"}</td>
                      <td data-label="Te ha comprado" className="num">{formatMoney(totals.get(c.id)?.total ?? 0, currency)}</td>
                      <td data-label="Te debe" className="num">{totals.get(c.id)?.balance.gt(0) ? <span className="badge badge-warning">{formatMoney(totals.get(c.id)!.balance, currency)}</span> : "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
        <section className="card panel">
          <h3>Agregar cliente</h3>
          <ActionForm action={saveClientAction.bind(null, null)} submit="Agregar" reset><ClientFields /></ActionForm>
        </section>
      </div>
    </>
  );
}
