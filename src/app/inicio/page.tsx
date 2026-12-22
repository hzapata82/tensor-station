import type { Metadata } from "next";
import { redirect } from "next/navigation";
import ActionForm from "@/components/ActionForm";
import { Field } from "@/components/Field";
import TimezoneSelect from "@/components/TimezoneSelect";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { createBusinessAction } from "./actions";

export const metadata: Metadata = { title: "Tu negocio" };

export default async function InicioPage() {
  const user = await requireUser();
  if (await prisma.business.findUnique({ where: { ownerId: user.id } })) redirect("/dashboard");
  return (
    <main className="auth-page">
      <div className="card auth-card">
        <h1>Cuéntanos de tu negocio</h1>
        <p className="muted">Podrás cambiarlo después en Ajustes.</p>
        <ActionForm action={createBusinessAction} submit="Continuar">
          <Field label="Nombre del negocio" name="name" required maxLength={120} />
          <TimezoneSelect />
        </ActionForm>
      </div>
    </main>
  );
}
