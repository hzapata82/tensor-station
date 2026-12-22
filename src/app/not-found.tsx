import Link from "next/link";

export default function NotFound() {
  return (
    <main className="auth-page">
      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: 24, marginBottom: 12 }}>No encontramos esta página</h1>
        <Link href="/" className="link">Ir al inicio</Link>
      </div>
    </main>
  );
}
