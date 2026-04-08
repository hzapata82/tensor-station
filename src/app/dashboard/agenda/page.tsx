"use client";

import TopBar from "@/components/layout/TopBar";
import { ChevronLeft, ChevronRight, Plus, Clock, User } from "lucide-react";
import { useState } from "react";
import { createBooking, getAvailableSlots } from "./actions/availability";

const daysOfWeek = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const hours = Array.from({ length: 11 }, (_, i) => i + 8); // 8am to 6pm

const appointments: Record<string, { patient: string; service: string; color: string; span: number }[]> = {
    "Lun-9": [{ patient: "María López", service: "Limpieza Dental", color: "#3B82F6", span: 1 }],
    "Lun-11": [{ patient: "Carlos R.", service: "Consulta General", color: "#10B981", span: 1 }],
    "Lun-14": [{ patient: "Ana Martínez", service: "Tratamiento Canal", color: "#F59E0B", span: 2 }],
    "Mar-8": [{ patient: "Pedro Sánchez", service: "Revisión", color: "#8B5CF6", span: 1 }],
    "Mar-10": [{ patient: "Laura Díaz", service: "Consulta General", color: "#10B981", span: 1 }],
    "Mar-14": [{ patient: "Roberto Gómez", service: "Extracción", color: "#EF4444", span: 2 }],
    "Mié-9": [{ patient: "Elena Torres", service: "Limpieza", color: "#3B82F6", span: 1 }],
    "Mié-11": [{ patient: "Francisco H.", service: "Corona Dental", color: "#F59E0B", span: 2 }],
    "Jue-8": [{ patient: "Martha Rivera", service: "Consulta", color: "#10B981", span: 1 }],
    "Jue-10": [{ patient: "Diego Fernández", service: "Endodoncia", color: "#EF4444", span: 2 }],
    "Jue-15": [{ patient: "Sofía Morales", service: "Blanqueamiento", color: "#8B5CF6", span: 1 }],
    "Vie-9": [{ patient: "Luis Vargas", service: "Revisión", color: "#10B981", span: 1 }],
    "Vie-11": [{ patient: "Carmen Ruiz", service: "Limpieza", color: "#3B82F6", span: 1 }],
    "Vie-14": [{ patient: "Alejandro M.", service: "Consulta", color: "#10B981", span: 1 }],
    "Sáb-9": [{ patient: "Isabel Reyes", service: "Consulta Express", color: "#10B981", span: 1 }],
};

export default function AgendaPage() {
    const [viewMode, setViewMode] = useState<"week" | "day">("week");

    return (
        <>
            <TopBar title="Agenda" subtitle="Gestiona tus citas y disponibilidad" />

            <div className="page-body">
                {/* Controls */}
                <div style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    marginBottom: 24,
                }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <button className="btn-secondary" style={{ padding: "8px 10px" }}><ChevronLeft size={18} /></button>
                        <h3 style={{ fontSize: 18, fontWeight: 700, minWidth: 200, textAlign: "center" }}>
                            24 — 29 Febrero, 2026
                        </h3>
                        <button className="btn-secondary" style={{ padding: "8px 10px" }}><ChevronRight size={18} /></button>
                    </div>

                    <div style={{ display: "flex", gap: 8 }}>
                        <button
                            className={viewMode === "week" ? "btn-primary" : "btn-secondary"}
                            onClick={() => setViewMode("week")}
                            style={{ padding: "8px 16px", fontSize: 13 }}
                        >
                            Semana
                        </button>
                        <button
                            className={viewMode === "day" ? "btn-primary" : "btn-secondary"}
                            onClick={() => setViewMode("day")}
                            style={{ padding: "8px 16px", fontSize: 13 }}
                        >
                            Día
                        </button>
                        <button className="btn-success" style={{ padding: "8px 16px", fontSize: 13 }}>
                            <Plus size={14} /> Nueva Cita
                        </button>
                    </div>
                </div>

                {/* Calendar Grid */}
                <div className="card" style={{ overflow: "hidden" }}>
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "70px repeat(6, 1fr)",
                        borderBottom: "1px solid var(--color-border)",
                    }}>
                        <div style={{ padding: "14px 12px", background: "var(--color-bg-tertiary)", borderRight: "1px solid var(--color-border)" }} />
                        {daysOfWeek.map((day, i) => (
                            <div key={day} style={{
                                padding: "14px 16px",
                                background: "var(--color-bg-tertiary)",
                                borderRight: i < 5 ? "1px solid var(--color-border)" : "none",
                                textAlign: "center",
                            }}>
                                <div style={{ fontSize: 12, fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: 1 }}>{day}</div>
                                <div style={{ fontSize: 20, fontWeight: 700, color: day === "Mié" ? "var(--color-primary)" : "var(--color-text)", marginTop: 2 }}>
                                    {24 + i}
                                </div>
                            </div>
                        ))}
                    </div>

                    {hours.map((hour) => (
                        <div key={hour} style={{
                            display: "grid",
                            gridTemplateColumns: "70px repeat(6, 1fr)",
                            minHeight: 60,
                            borderBottom: "1px solid var(--color-border-light)",
                        }}>
                            <div style={{
                                padding: "8px 12px",
                                fontSize: 12,
                                color: "var(--color-text-muted)",
                                fontWeight: 500,
                                borderRight: "1px solid var(--color-border)",
                                textAlign: "right",
                            }}>
                                {hour}:00
                            </div>
                            {daysOfWeek.map((day, i) => {
                                const key = `${day}-${hour}`;
                                const apt = appointments[key];
                                return (
                                    <div key={`${day}-${hour}`} style={{
                                        borderRight: i < 5 ? "1px solid var(--color-border-light)" : "none",
                                        padding: 3,
                                        position: "relative",
                                    }}>
                                        {apt && apt.map((a, j) => (
                                            <div key={j} style={{
                                                background: `${a.color}15`,
                                                border: `1px solid ${a.color}40`,
                                                borderLeft: `3px solid ${a.color}`,
                                                borderRadius: 6,
                                                padding: "6px 8px",
                                                height: a.span > 1 ? `${a.span * 60 - 8}px` : "auto",
                                                cursor: "pointer",
                                                transition: "all 0.15s",
                                                zIndex: 1,
                                                position: "relative",
                                            }}>
                                                <div style={{ fontSize: 12, fontWeight: 600, color: a.color }}>{a.service}</div>
                                                <div style={{ fontSize: 11, color: "var(--color-text-muted)", display: "flex", alignItems: "center", gap: 3, marginTop: 2 }}>
                                                    <User size={10} /> {a.patient}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
