"use client";

import Link from "next/link";
import {
  Calendar, CreditCard, BarChart3, Package, Users, MessageSquare,
  Shield, Bell, FileText, Bot, ArrowRight, Check, Star, ChevronRight,
} from "lucide-react";

const features = [
  { icon: Calendar, title: "Agenda Inteligente", desc: "Calendario con disponibilidad automática y reservas online para tus pacientes." },
  { icon: CreditCard, title: "Pagos Integrados", desc: "Acepta pagos con tarjeta, transferencia o OXXO. Desglose automático." },
  { icon: BarChart3, title: "Finanzas y P&L", desc: "Dashboard financiero con gráficas, margen de utilidad y estructura de costos." },
  { icon: Package, title: "Control de Inventario", desc: "Materiales, herramientas y consumibles con alertas de stock bajo." },
  { icon: Users, title: "Expedientes Digitales", desc: "Historial completo de cada paciente, servicios realizados y notas clínicas." },
  { icon: Bell, title: "Recordatorios Automáticos", desc: "Notificaciones por Email, WhatsApp y Telegram 24h, 12h, 4h y 1h antes." },
  { icon: FileText, title: "Recetas Digitales", desc: "Genera recetas y órdenes médicas en PDF con tu cédula y firma." },
  { icon: Bot, title: "Agente IA", desc: "Chatea con tu asistente virtual para gestionar todo tu consultorio." },
  { icon: Shield, title: "Auditoría y Seguridad", desc: "Registro encriptado de todos los movimientos. Feature flags por módulo." },
];

const testimonials = [
  { name: "Dra. Ana Torres", role: "Odontóloga", rating: 5, text: "Simplificó completamente la gestión de mi consultorio. Ya no necesito asistente." },
  { name: "Dr. Carlos Mejía", role: "Dermatólogo", rating: 5, text: "El módulo financiero y el control de inventario me ahorran horas cada semana." },
  { name: "Dra. Laura Ríos", role: "Fisioterapeuta", rating: 5, text: "El agente IA es increíble. Agenda citas y busca expedientes por mí." },
];

export default function LandingPage() {
  return (
    <div style={{ background: "var(--color-bg)", color: "var(--color-text)" }}>
      {/* Nav */}
      <nav style={{
        padding: "16px 48px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid var(--color-border)",
        position: "sticky",
        top: 0,
        background: "rgba(255,255,255,0.9)",
        backdropFilter: "blur(12px)",
        zIndex: 30,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontWeight: 800, fontSize: 16,
          }}>T</div>
          <span style={{ fontWeight: 700, fontSize: 18, letterSpacing: -0.5 }}>Tensor Station</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 32, fontSize: 14, fontWeight: 500 }}>
          <a href="#features" style={{ color: "var(--color-text-secondary)", textDecoration: "none" }}>Funcionalidades</a>
          <a href="#pricing" style={{ color: "var(--color-text-secondary)", textDecoration: "none" }}>Precios</a>
          <a href="#testimonials" style={{ color: "var(--color-text-secondary)", textDecoration: "none" }}>Testimonios</a>
          <Link href="/dashboard" className="btn-primary" style={{ textDecoration: "none" }}>
            Acceder <ArrowRight size={14} />
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        padding: "100px 48px",
        textAlign: "center",
        background: "linear-gradient(180deg, rgba(59,130,246,0.04), transparent)",
      }}>
        <div style={{
          display: "inline-block",
          padding: "6px 16px",
          borderRadius: 100,
          background: "rgba(59,130,246,0.08)",
          color: "#3B82F6",
          fontSize: 13,
          fontWeight: 600,
          marginBottom: 24,
        }}>
          ✨ La plataforma #1 para consultorios independientes
        </div>
        <h1 style={{
          fontSize: 56,
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: -2,
          maxWidth: 800,
          margin: "0 auto 20px",
        }}>
          Gestiona tu consultorio
          <span style={{ background: "linear-gradient(135deg, #3B82F6, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            {" "}sin necesitar asistente
          </span>
        </h1>
        <p style={{
          fontSize: 20,
          color: "var(--color-text-secondary)",
          maxWidth: 600,
          margin: "0 auto 40px",
          lineHeight: 1.6,
        }}>
          Agenda, pagos, inventario, finanzas, expedientes y un asistente IA — todo en una sola plataforma diseñada para empresarios individuales.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
          <Link href="/dashboard" className="btn-primary" style={{ padding: "14px 32px", fontSize: 16, textDecoration: "none" }}>
            Comenzar Gratis <ArrowRight size={18} />
          </Link>
          <button className="btn-secondary" style={{ padding: "14px 32px", fontSize: 16 }}>
            Ver Demo
          </button>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 32, marginTop: 48, fontSize: 14, color: "var(--color-text-muted)" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Check size={16} color="#10B981" /> Sin tarjeta de crédito</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Check size={16} color="#10B981" /> 14 días gratis</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Check size={16} color="#10B981" /> Cancelación inmediata</span>
        </div>
      </section>

      {/* Features */}
      <section id="features" style={{ padding: "80px 48px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1, marginBottom: 12 }}>
            Todo lo que necesitas en un solo lugar
          </h2>
          <p style={{ fontSize: 18, color: "var(--color-text-secondary)", maxWidth: 500, margin: "0 auto" }}>
            9 módulos integrados para que puedas enfocarte en lo que importa: tus pacientes.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="card" style={{
                padding: 28,
                cursor: "pointer",
              }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: `hsl(${i * 40}, 70%, 95%)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 16,
                }}>
                  <Icon size={22} color={`hsl(${i * 40}, 60%, 45%)`} />
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: "var(--color-text-muted)", lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={{ padding: "80px 48px", background: "var(--color-bg-secondary)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1, marginBottom: 12 }}>Precios simples y transparentes</h2>
          <p style={{ fontSize: 18, color: "var(--color-text-secondary)", marginBottom: 48 }}>Empieza gratis, escala cuando quieras.</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[
              { name: "Starter", price: "Gratis", period: "siempre", features: ["1 servicio activo", "10 citas/mes", "Calendario básico", "1 canal de notificación"], cta: "Comenzar", highlight: false },
              { name: "Profesional", price: "$499", period: "/mes", features: ["Servicios ilimitados", "Citas ilimitadas", "Inventario + Finanzas", "Todos los canales", "Chat IA", "Recetas PDF"], cta: "Prueba 14 días gratis", highlight: true },
              { name: "Clínica", price: "$999", period: "/mes", features: ["Todo de Profesional", "Multi-usuario", "API acceso", "Soporte prioritario", "Panel Admin", "Auditoría completa"], cta: "Contactar Ventas", highlight: false },
            ].map((plan, i) => (
              <div key={i} className="card" style={{
                padding: 32,
                border: plan.highlight ? "2px solid var(--color-primary)" : undefined,
                position: "relative",
                transform: plan.highlight ? "scale(1.05)" : undefined,
              }}>
                {plan.highlight && (
                  <div style={{
                    position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                    background: "var(--color-primary)", color: "white",
                    padding: "4px 16px", borderRadius: 100, fontSize: 12, fontWeight: 700,
                  }}>MÁS POPULAR</div>
                )}
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>{plan.name}</h3>
                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 4, margin: "16px 0" }}>
                  <span style={{ fontSize: 42, fontWeight: 800, letterSpacing: -2 }}>{plan.price}</span>
                  <span style={{ fontSize: 14, color: "var(--color-text-muted)" }}>{plan.period}</span>
                </div>
                <ul style={{ listStyle: "none", padding: 0, marginBottom: 24 }}>
                  {plan.features.map((f, j) => (
                    <li key={j} style={{ fontSize: 14, padding: "6px 0", display: "flex", alignItems: "center", gap: 8, justifyContent: "center", color: "var(--color-text-secondary)" }}>
                      <Check size={14} color="#10B981" /> {f}
                    </li>
                  ))}
                </ul>
                <button className={plan.highlight ? "btn-primary" : "btn-secondary"} style={{ width: "100%", justifyContent: "center" }}>
                  {plan.cta} <ChevronRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" style={{ padding: "80px 48px", maxWidth: 1000, margin: "0 auto" }}>
        <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1, textAlign: "center", marginBottom: 48 }}>
          Lo que dicen nuestros usuarios
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {testimonials.map((t, i) => (
            <div key={i} className="card" style={{ padding: 28 }}>
              <div style={{ display: "flex", gap: 2, marginBottom: 12 }}>
                {Array(5).fill(0).map((_, j) => <Star key={j} size={16} fill="#F59E0B" color="#F59E0B" />)}
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--color-text-secondary)", marginBottom: 16 }}>
                &ldquo;{t.text}&rdquo;
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: `hsl(${i * 120}, 60%, 50%)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "white", fontWeight: 700, fontSize: 13,
                }}>{t.name.split(" ").map(n => n[0]).slice(0, 2).join("")}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: "80px 48px",
        textAlign: "center",
        background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
        color: "white",
      }}>
        <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1, marginBottom: 16 }}>
          ¿Listo para transformar tu consultorio?
        </h2>
        <p style={{ fontSize: 18, opacity: 0.9, marginBottom: 32, maxWidth: 500, margin: "0 auto 32px" }}>
          Únete a cientos de profesionales que ya gestionan su negocio con Tensor Station.
        </p>
        <Link href="/dashboard" style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          padding: "16px 40px", borderRadius: 10,
          background: "white", color: "#3B82F6",
          fontWeight: 700, fontSize: 16, textDecoration: "none",
          transition: "transform 0.2s, box-shadow 0.2s",
        }}>
          Comenzar Ahora <ArrowRight size={18} />
        </Link>
      </section>

      {/* Footer */}
      <footer style={{ padding: "40px 48px", borderTop: "1px solid var(--color-border)", textAlign: "center" }}>
        <p style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
          © 2026 Tensor Station. Todos los derechos reservados.
        </p>
      </footer>
    </div>
  );
}
