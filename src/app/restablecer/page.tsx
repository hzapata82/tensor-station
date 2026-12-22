import type { Metadata } from "next";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { title: "Elegir contraseña", referrer: "no-referrer" };

export default async function RestablecerPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  return (
    <main className="auth-page">
      <div className="card auth-card">
        <h1>Elige una contraseña nueva</h1>
        {token ? <AuthForm mode="restablecer" token={token} /> : <p>El enlace ya venció. <Link href="/recuperar" className="link">Pide uno nuevo</Link></p>}
      </div>
    </main>
  );
}
