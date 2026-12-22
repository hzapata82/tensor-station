import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Crear cuenta" };

export default async function RegistroPage() {
  if (await getSession()) redirect("/dashboard");
  return (
    <main className="auth-page">
      <div className="card auth-card">
        <h1>Crea tu cuenta</h1>
        <p className="muted">¿Ya tienes una? <Link href="/entrar" className="link">Entra aquí</Link></p>
        <AuthForm mode="registro" />
      </div>
    </main>
  );
}
