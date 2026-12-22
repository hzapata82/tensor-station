import type { Metadata } from "next";
import Link from "next/link";
import ActionForm from "@/components/ActionForm";
import ClientFields from "@/components/ClientFields";
import TopBar from "@/components/layout/TopBar";
import { prisma } from "@/lib/db";
import { requireBusiness } from "@/lib/session";
import { saveClientAction } from "../actions";

export const metadata: Metadata = { title: "Clientes" };

export default async function ClientesPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { id: businessId } = await requireBusiness();
  const q = String((await searchParams).q ?? "").trim();
  const match = { contains: q, mode: "insensitive" } as const;
  const clients = await prisma.client.findMany({
    where: { businessId, ...(q && { OR: [{ name: match }, { email: match }, { phone: match }] }) },
    include: { _count: { select: { bookings: true } } },
    orderBy: { name: "asc" },
    take: 200,
  });

  return (
    <>
      <TopBar title="Clientes" subtitle="Datos, notas e historial" />
      <div className="page-body split">
        <div>
          <form className="row" style={{ marginBottom: 16 }}>
            <input className="form-input" style={{ flex: 1 }} name="q" type="search" defaultValue={q} placeholder="Buscar por nombre, correo o teléfono" aria-label="Buscar clientes" />
            <button className="btn-secondary">Buscar</button>
          </form>
          <div className="card table-wrap">
            {clients.length === 0 ? (
              <p className="empty">{q ? "Nadie coincide con la búsqueda." : "Tus clientes aparecerán aquí cuando reserven o los agregues."}</p>
            ) : (
              <table className="data-table">
                <thead><tr><th>Nombre</th><th>Correo</th><th>Teléfono</th><th className="num">Citas</th></tr></thead>
                <tbody>
                  {clients.map((c) => (
                    <tr key={c.id}>
                      <td><Link href={`/dashboard/clientes/${c.id}`} className="link">{c.name}</Link></td>
                      <td>{c.email ?? "—"}</td>
                      <td>{c.phone ?? "—"}</td>
                      <td className="num">{c._count.bookings}</td>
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
