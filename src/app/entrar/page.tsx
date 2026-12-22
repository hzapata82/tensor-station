import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Entrar" };

export default async function EntrarPage() {
  if (await getSession()) redirect("/dashboard");
  return (
    <main className="auth-page">
      <div className="card auth-card">
        <h1>Entra a tu negocio</h1>
        <p className="muted">¿Aún no tienes cuenta? <Link href="/registro" className="link">Créala aquí</Link></p>
        <AuthForm mode="entrar" />
        <p style={{ marginTop: 16 }}><Link href="/recuperar" className="link" style={{ fontSize: 14 }}>Olvidé mi contraseña</Link></p>
      </div>
    </main>
  );
}
