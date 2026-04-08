"use client";

import TopBar from "@/components/layout/TopBar";
import { Save, Upload, User, Building, Shield, Bell, Palette } from "lucide-react";
import { useState } from "react";

const tabs = [
    { key: "profile", label: "Perfil Profesional", icon: User },
    { key: "business", label: "Consultorio", icon: Building },
    { key: "notifications", label: "Notificaciones", icon: Bell },
    { key: "security", label: "Seguridad", icon: Shield },
    { key: "appearance", label: "Apariencia", icon: Palette },
];

export default function AjustesPage() {
    const [activeTab, setActiveTab] = useState("profile");

    return (
        <>
            <TopBar title="Ajustes" subtitle="Configuración de tu cuenta y consultorio" />

            <div className="page-body">
                <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 24 }}>
                    {/* Tab Navigation */}
                    <div className="card" style={{ padding: 8, height: "fit-content" }}>
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.key}
                                    onClick={() => setActiveTab(tab.key)}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 10,
                                        padding: "10px 14px",
                                        width: "100%",
                                        border: "none",
                                        borderRadius: "var(--radius-sm)",
                                        cursor: "pointer",
                                        fontSize: 14,
                                        fontWeight: activeTab === tab.key ? 600 : 400,
                                        background: activeTab === tab.key ? "rgba(59,130,246,0.1)" : "transparent",
                                        color: activeTab === tab.key ? "var(--color-primary)" : "var(--color-text-secondary)",
                                        transition: "all 0.15s",
                                    }}
                                >
                                    <Icon size={16} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>

                    {/* Content */}
                    <div className="card" style={{ padding: 32 }}>
                        {activeTab === "profile" && (
                            <div className="animate-fade-in">
                                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Perfil Profesional</h3>

                                {/* Avatar */}
                                <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 32 }}>
                                    <div style={{
                                        width: 80, height: 80, borderRadius: "50%",
                                        background: "linear-gradient(135deg, var(--color-primary), #8B5CF6)",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        color: "white", fontWeight: 800, fontSize: 28,
                                    }}>
                                        JZ
                                    </div>
                                    <div>
                                        <button className="btn-secondary" style={{ fontSize: 13 }}>
                                            <Upload size={14} /> Cambiar Foto
                                        </button>
                                        <p style={{ fontSize: 12, color: "var(--color-text-muted)", marginTop: 6 }}>JPG, PNG. Máx 2MB</p>
                                    </div>
                                </div>

                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                                    <div className="form-group">
                                        <label className="form-label">Nombre</label>
                                        <input className="form-input" defaultValue="Dr. Juan" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Apellidos</label>
                                        <input className="form-input" defaultValue="Zapata Hernández" />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Email</label>
                                    <input className="form-input" type="email" defaultValue="dr.zapata@email.com" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Teléfono</label>
                                    <input className="form-input" defaultValue="+52 55 1234 5678" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Cédula Profesional</label>
                                    <input className="form-input" defaultValue="12345678" placeholder="Número de cédula profesional" />
                                    <p style={{ fontSize: 12, color: "var(--color-text-muted)", marginTop: 4 }}>
                                        Se mostrará en las recetas y órdenes médicas generadas.
                                    </p>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Especialidad</label>
                                    <input className="form-input" defaultValue="Odontología General" />
                                </div>

                                {/* Signature */}
                                <div className="form-group">
                                    <label className="form-label">Firma Digital</label>
                                    <div style={{
                                        border: "2px dashed var(--color-border)",
                                        borderRadius: "var(--radius-lg)",
                                        padding: 32,
                                        textAlign: "center",
                                        cursor: "pointer",
                                        transition: "border-color 0.2s",
                                    }}>
                                        <Upload size={24} color="var(--color-text-muted)" style={{ marginBottom: 8 }} />
                                        <p style={{ fontSize: 14, color: "var(--color-text-muted)" }}>
                                            Arrastra tu firma aquí o haz clic para subir
                                        </p>
                                        <p style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
                                            Se imprimirá en recetas médicas. PNG transparente recomendado.
                                        </p>
                                    </div>
                                </div>

                                <button className="btn-primary" style={{ marginTop: 8 }}>
                                    <Save size={16} /> Guardar Cambios
                                </button>
                            </div>
                        )}

                        {activeTab === "business" && (
                            <div className="animate-fade-in">
                                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Datos del Consultorio</h3>
                                <div className="form-group">
                                    <label className="form-label">Nombre del Consultorio</label>
                                    <input className="form-input" defaultValue="Clínica Dental Zapata" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Dirección</label>
                                    <input className="form-input" defaultValue="Av. Revolución 123, Col. Centro" />
                                </div>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                                    <div className="form-group">
                                        <label className="form-label">Ciudad</label>
                                        <input className="form-input" defaultValue="Ciudad de México" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Estado</label>
                                        <input className="form-input" defaultValue="CDMX" />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Teléfono del Consultorio</label>
                                    <input className="form-input" defaultValue="+52 55 9876 5432" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Logo del Consultorio</label>
                                    <div style={{
                                        border: "2px dashed var(--color-border)",
                                        borderRadius: "var(--radius-lg)",
                                        padding: 24,
                                        textAlign: "center",
                                        cursor: "pointer",
                                    }}>
                                        <Upload size={20} color="var(--color-text-muted)" />
                                        <p style={{ fontSize: 13, color: "var(--color-text-muted)", marginTop: 6 }}>Subir logo</p>
                                    </div>
                                </div>
                                <button className="btn-primary" style={{ marginTop: 8 }}><Save size={16} /> Guardar</button>
                            </div>
                        )}

                        {activeTab === "notifications" && (
                            <div className="animate-fade-in">
                                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Preferencias de Notificaciones</h3>
                                {[
                                    { label: "Recordatorio 24 horas antes", enabled: true },
                                    { label: "Recordatorio 12 horas antes", enabled: true },
                                    { label: "Recordatorio 4 horas antes", enabled: true },
                                    { label: "Recordatorio 1 hora antes", enabled: true },
                                    { label: "Confirmación de pago", enabled: true },
                                    { label: "Invitación a calificar", enabled: true },
                                ].map((item, i) => (
                                    <div key={i} style={{
                                        display: "flex", justifyContent: "space-between", alignItems: "center",
                                        padding: "14px 0",
                                        borderBottom: "1px solid var(--color-border-light)",
                                    }}>
                                        <span style={{ fontSize: 14 }}>{item.label}</span>
                                        <div style={{
                                            width: 44, height: 24, borderRadius: 12,
                                            background: item.enabled ? "#10B981" : "var(--color-border)",
                                            padding: 2, cursor: "pointer", transition: "background 0.2s",
                                        }}>
                                            <div style={{
                                                width: 20, height: 20, borderRadius: "50%", background: "white",
                                                transform: item.enabled ? "translateX(20px)" : "translateX(0)",
                                                transition: "transform 0.2s",
                                            }} />
                                        </div>
                                    </div>
                                ))}
                                <h4 style={{ fontSize: 16, fontWeight: 600, marginTop: 24, marginBottom: 12 }}>Canales</h4>
                                {[
                                    { label: "📧 Email", enabled: true },
                                    { label: "📱 WhatsApp", enabled: false },
                                    { label: "✈️ Telegram", enabled: true },
                                ].map((ch, i) => (
                                    <div key={i} style={{
                                        display: "flex", justifyContent: "space-between", alignItems: "center",
                                        padding: "14px 0",
                                        borderBottom: "1px solid var(--color-border-light)",
                                    }}>
                                        <span style={{ fontSize: 14 }}>{ch.label}</span>
                                        <div style={{
                                            width: 44, height: 24, borderRadius: 12,
                                            background: ch.enabled ? "#10B981" : "var(--color-border)",
                                            padding: 2, cursor: "pointer",
                                        }}>
                                            <div style={{
                                                width: 20, height: 20, borderRadius: "50%", background: "white",
                                                transform: ch.enabled ? "translateX(20px)" : "translateX(0)",
                                                transition: "transform 0.2s",
                                            }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === "security" && (
                            <div className="animate-fade-in">
                                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Seguridad</h3>
                                <div className="form-group">
                                    <label className="form-label">Contraseña Actual</label>
                                    <input className="form-input" type="password" placeholder="••••••••" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Nueva Contraseña</label>
                                    <input className="form-input" type="password" placeholder="••••••••" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Confirmar Contraseña</label>
                                    <input className="form-input" type="password" placeholder="••••••••" />
                                </div>
                                <button className="btn-primary"><Save size={16} /> Actualizar Contraseña</button>
                            </div>
                        )}

                        {activeTab === "appearance" && (
                            <div className="animate-fade-in">
                                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Apariencia</h3>
                                <div className="form-group">
                                    <label className="form-label">Tema</label>
                                    <div style={{ display: "flex", gap: 12 }}>
                                        {["Claro", "Oscuro", "Sistema"].map((theme, i) => (
                                            <button key={i} className={i === 0 ? "btn-primary" : "btn-secondary"} style={{ flex: 1 }}>{theme}</button>
                                        ))}
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Color principal</label>
                                    <div style={{ display: "flex", gap: 8 }}>
                                        {["#3B82F6", "#10B981", "#8B5CF6", "#F59E0B", "#EF4444", "#EC4899"].map((color) => (
                                            <div key={color} style={{
                                                width: 36, height: 36, borderRadius: "50%", background: color, cursor: "pointer",
                                                border: color === "#3B82F6" ? "3px solid white" : "2px solid transparent",
                                                boxShadow: color === "#3B82F6" ? `0 0 0 2px ${color}` : "none",
                                            }} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
