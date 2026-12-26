import { ArrowRight, BarChart3, Calendar, Tags, Users } from "lucide-react";
import Link from "next/link";

const features = [
  { icon: Calendar, title: "Agenda y reservas", desc: "Comparte tu enlace. Tus clientes ven solo tus horas libres y eligen la suya." },
  { icon: Tags, title: "Costo real de lo que vendes", desc: "Arma cada producto o servicio con sus materiales y horas de trabajo, incluida la merma." },
  { icon: Users, title: "Clientes", desc: "Datos, notas y todo lo que te ha comprado cada uno, en un solo lugar." },
  { icon: BarChart3, title: "Ventas, utilidad y caja", desc: "Abre cualquier venta y mira qué costó y cuánto te dejó. Compara lo que ganas con el dinero que entra." },
];

export default function LandingPage() {
  return (
    <>
      <nav className="row between" style={{ padding: "16px 24px", borderBottom: "1px solid var(--color-border)" }}>
        <strong style={{ fontSize: 18 }}>Tensor Station</strong>
        <div className="row">
          <Link href="/entrar" className="link">Entrar</Link>
          <Link href="/registro" className="btn-primary">Crear cuenta</Link>
        </div>
      </nav>
      <main style={{ maxWidth: 1080, margin: "0 auto", padding: "80px 24px" }}>
        <section style={{ textAlign: "center", marginBottom: 72 }}>
          <h1 style={{ fontSize: "clamp(34px, 6vw, 56px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: -1.5, maxWidth: 760, margin: "0 auto 20px" }}>
            Tu agenda llena y tus números claros
          </h1>
          <p style={{ fontSize: 19, lineHeight: 1.6, color: "var(--color-text-secondary)", maxWidth: 600, margin: "0 auto 32px" }}>
            Recibe citas, conoce el costo real de cada servicio y mira cuánto ganas. Hecho para profesionales independientes.
          </p>
          <Link href="/registro" className="btn-primary" style={{ padding: "14px 32px", fontSize: 16 }}>
            Crear mi cuenta <ArrowRight size={18} />
          </Link>
        </section>
        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 20 }}>
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card panel">
              <Icon size={24} color="var(--color-primary)" />
              <h2 style={{ fontSize: 17, margin: "14px 0 8px" }}>{title}</h2>
              <p className="muted" style={{ lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </section>
      </main>
    </>
  );
}
