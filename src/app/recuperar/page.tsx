import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import { emailEnabled } from "@/lib/email";

export const metadata: Metadata = { title: "Recuperar contraseña" };

export default async function RecuperarPage() {
  await connection(); // la configuración de correo se lee al atender, no al compilar
  return (
    <main className="auth-page">
      <div className="card auth-card">
        <h1>Recupera tu contraseña</h1>
        {emailEnabled() ? (
          <>
            <p className="muted">Te enviaremos un enlace para elegir una nueva.</p>
            <AuthForm mode="recuperar" />
          </>
        ) : (
          <p className="notice notice-warn">La recuperación por correo todavía no está disponible.</p>
        )}
        <p style={{ marginTop: 16 }}><Link href="/entrar" className="link">Volver</Link></p>
      </div>
    </main>
  );
}
