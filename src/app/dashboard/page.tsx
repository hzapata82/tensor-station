"use client";

import TopBar from "@/components/layout/TopBar";
import {
    DollarSign,
    CalendarCheck,
    CreditCard,
    AlertTriangle,
    TrendingUp,
    ArrowUpRight,
    ArrowDownRight,
    Clock,
    User,
} from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
} from "recharts";

const revenueData = [
    { mes: "Sep", ingresos: 28000, egresos: 15000 },
    { mes: "Oct", ingresos: 32000, egresos: 16500 },
    { mes: "Nov", ingresos: 35000, egresos: 17000 },
    { mes: "Dic", ingresos: 38000, egresos: 18000 },
    { mes: "Ene", ingresos: 42000, egresos: 19500 },
    { mes: "Feb", ingresos: 48500, egresos: 21000 },
];

const weeklyData = [
    { dia: "Lun", citas: 6 },
    { dia: "Mar", citas: 8 },
    { dia: "Mié", citas: 5 },
    { dia: "Jue", citas: 9 },
    { dia: "Vie", citas: 7 },
    { dia: "Sáb", citas: 4 },
];

const upcomingAppointments = [
    { time: "09:00", patient: "María López García", service: "Limpieza Dental", duration: "45 min", status: "confirmed" },
    { time: "10:00", patient: "Carlos Rodríguez", service: "Consulta General", duration: "30 min", status: "confirmed" },
    { time: "11:00", patient: "Ana Martínez S.", service: "Tratamiento Canal", duration: "90 min", status: "pending" },
    { time: "14:00", patient: "Pedro Sánchez", service: "Revisión + Limpieza", duration: "60 min", status: "confirmed" },
    { time: "15:30", patient: "Laura Díaz", service: "Consulta General", duration: "30 min", status: "confirmed" },
];

const recentActivity = [
    { action: "Pago recibido", detail: "María López — $800 MXN", time: "Hace 12 min", type: "payment" },
    { action: "Cita agendada", detail: "Pedro Sánchez — Revisión", time: "Hace 45 min", type: "booking" },
    { action: "Inventario bajo", detail: "Resina Compuesta — 3 uds", time: "Hace 1 hora", type: "alert" },
    { action: "Servicio completado", detail: "Carlos R. — Consulta", time: "Hace 2 horas", type: "service" },
    { action: "Nueva calificación", detail: "⭐⭐⭐⭐⭐ — Ana M.", time: "Hace 3 horas", type: "review" },
];

export default function DashboardPage() {
    return (
        <>
            <TopBar title="Panel Principal" subtitle="Miércoles 26 de Febrero, 2026" />

            <div className="page-body">
                {/* KPI Cards */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <div>
                            <div className="stat-value">$48,500</div>
                            <div className="stat-label">Ingresos del Mes</div>
                            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6 }}>
                                <ArrowUpRight size={14} color="#10B981" />
                                <span style={{ fontSize: 13, fontWeight: 600, color: "#10B981" }}>+12.4%</span>
                                <span style={{ fontSize: 12, color: "var(--color-text-muted)" }}>vs mes anterior</span>
                            </div>
                        </div>
                        <div className="stat-icon" style={{ background: "rgba(59,130,246,0.1)" }}>
                            <DollarSign size={22} color="#3B82F6" />
                        </div>
                    </div>

                    <div className="stat-card">
                        <div>
                            <div className="stat-value">8</div>
                            <div className="stat-label">Citas Hoy</div>
                            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6 }}>
                                <Clock size={14} color="var(--color-text-muted)" />
                                <span style={{ fontSize: 12, color: "var(--color-text-muted)" }}>Próxima: 09:00 AM</span>
                            </div>
                        </div>
                        <div className="stat-icon" style={{ background: "rgba(16,185,129,0.1)" }}>
                            <CalendarCheck size={22} color="#10B981" />
                        </div>
                    </div>

                    <div className="stat-card">
                        <div>
                            <div className="stat-value">3</div>
                            <div className="stat-label">Pagos Pendientes</div>
                            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6 }}>
                                <span style={{ fontSize: 13, fontWeight: 600, color: "#F59E0B" }}>$4,200</span>
                                <span style={{ fontSize: 12, color: "var(--color-text-muted)" }}>por cobrar</span>
                            </div>
                        </div>
                        <div className="stat-icon" style={{ background: "rgba(245,158,11,0.1)" }}>
                            <CreditCard size={22} color="#F59E0B" />
                        </div>
                    </div>

                    <div className="stat-card">
                        <div>
                            <div className="stat-value">2</div>
                            <div className="stat-label">Alertas Inventario</div>
                            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6 }}>
                                <ArrowDownRight size={14} color="#EF4444" />
                                <span style={{ fontSize: 12, color: "var(--color-text-muted)" }}>Stock bajo</span>
                            </div>
                        </div>
                        <div className="stat-icon" style={{ background: "rgba(239,68,68,0.1)" }}>
                            <AlertTriangle size={22} color="#EF4444" />
                        </div>
                    </div>
                </div>

                {/* Charts Row */}
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, marginBottom: 24 }}>
                    {/* Revenue Chart */}
                    <div className="card" style={{ padding: 24 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                            <div>
                                <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--color-text)" }}>Ingresos vs Egresos</h3>
                                <p style={{ fontSize: 13, color: "var(--color-text-muted)" }}>Últimos 6 meses</p>
                            </div>
                            <div style={{ display: "flex", gap: 16, fontSize: 12 }}>
                                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                    <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#3B82F6" }}></span>
                                    Ingresos
                                </span>
                                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                    <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#EF4444" }}></span>
                                    Egresos
                                </span>
                            </div>
                        </div>
                        <ResponsiveContainer width="100%" height={240}>
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.15} />
                                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorEgresos" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#EF4444" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                                <XAxis dataKey="mes" tick={{ fontSize: 12, fill: "var(--color-text-muted)" }} />
                                <YAxis tick={{ fontSize: 12, fill: "var(--color-text-muted)" }} tickFormatter={(v) => `$${v / 1000}k`} />
                                <Tooltip
                                    contentStyle={{
                                        background: "var(--color-surface)",
                                        border: "1px solid var(--color-border)",
                                        borderRadius: 8,
                                        fontSize: 13,
                                    }}
                                    formatter={(value) => [`$${Number(value).toLocaleString()}`, ""]}
                                />
                                <Area type="monotone" dataKey="ingresos" stroke="#3B82F6" strokeWidth={2} fill="url(#colorIngresos)" />
                                <Area type="monotone" dataKey="egresos" stroke="#EF4444" strokeWidth={2} fill="url(#colorEgresos)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Weekly Bar Chart */}
                    <div className="card" style={{ padding: 24 }}>
                        <div style={{ marginBottom: 20 }}>
                            <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--color-text)" }}>Citas esta Semana</h3>
                            <p style={{ fontSize: 13, color: "var(--color-text-muted)" }}>Total: 39 citas</p>
                        </div>
                        <ResponsiveContainer width="100%" height={240}>
                            <BarChart data={weeklyData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                                <XAxis dataKey="dia" tick={{ fontSize: 12, fill: "var(--color-text-muted)" }} />
                                <YAxis tick={{ fontSize: 12, fill: "var(--color-text-muted)" }} />
                                <Tooltip
                                    contentStyle={{
                                        background: "var(--color-surface)",
                                        border: "1px solid var(--color-border)",
                                        borderRadius: 8,
                                        fontSize: 13,
                                    }}
                                />
                                <Bar dataKey="citas" fill="#3B82F6" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Bottom Row: Appointments + Activity */}
                <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 20 }}>
                    {/* Today's Appointments */}
                    <div className="card" style={{ padding: 0, overflow: "hidden" }}>
                        <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--color-border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <h3 style={{ fontSize: 16, fontWeight: 700 }}>Citas de Hoy</h3>
                            <button className="btn-primary" style={{ padding: "6px 14px", fontSize: 13 }}>
                                <CalendarCheck size={14} /> Ver Agenda
                            </button>
                        </div>
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Hora</th>
                                    <th>Paciente</th>
                                    <th>Servicio</th>
                                    <th>Duración</th>
                                    <th>Estado</th>
                                </tr>
                            </thead>
                            <tbody>
                                {upcomingAppointments.map((apt, i) => (
                                    <tr key={i}>
                                        <td style={{ fontWeight: 600, color: "var(--color-primary)" }}>{apt.time}</td>
                                        <td>
                                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                                <div style={{
                                                    width: 28, height: 28, borderRadius: "50%",
                                                    background: `hsl(${i * 60}, 60%, 50%)`,
                                                    display: "flex", alignItems: "center", justifyContent: "center",
                                                    color: "white", fontWeight: 600, fontSize: 11,
                                                }}>
                                                    {apt.patient.split(" ").map(n => n[0]).slice(0, 2).join("")}
                                                </div>
                                                {apt.patient}
                                            </div>
                                        </td>
                                        <td>{apt.service}</td>
                                        <td style={{ color: "var(--color-text-muted)" }}>{apt.duration}</td>
                                        <td>
                                            <span className={apt.status === "confirmed" ? "badge badge-success" : "badge badge-warning"}>
                                                {apt.status === "confirmed" ? "Confirmada" : "Pendiente"}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Recent Activity */}
                    <div className="card" style={{ padding: 0, overflow: "hidden" }}>
                        <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--color-border)" }}>
                            <h3 style={{ fontSize: 16, fontWeight: 700 }}>Actividad Reciente</h3>
                        </div>
                        <div style={{ padding: 0 }}>
                            {recentActivity.map((item, i) => (
                                <div
                                    key={i}
                                    style={{
                                        padding: "14px 24px",
                                        borderBottom: i < recentActivity.length - 1 ? "1px solid var(--color-border-light)" : "none",
                                        display: "flex",
                                        alignItems: "flex-start",
                                        gap: 12,
                                        transition: "background 0.15s",
                                    }}
                                >
                                    <div style={{
                                        width: 32, height: 32, borderRadius: "var(--radius-md)",
                                        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                                        background: item.type === "payment" ? "rgba(16,185,129,0.1)"
                                            : item.type === "alert" ? "rgba(239,68,68,0.1)"
                                                : item.type === "review" ? "rgba(245,158,11,0.1)"
                                                    : "rgba(59,130,246,0.1)",
                                    }}>
                                        {item.type === "payment" ? <DollarSign size={16} color="#10B981" />
                                            : item.type === "alert" ? <AlertTriangle size={16} color="#EF4444" />
                                                : item.type === "review" ? <TrendingUp size={16} color="#F59E0B" />
                                                    : <User size={16} color="#3B82F6" />}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: 14, fontWeight: 600, color: "var(--color-text)" }}>{item.action}</div>
                                        <div style={{ fontSize: 13, color: "var(--color-text-muted)" }}>{item.detail}</div>
                                    </div>
                                    <div style={{ fontSize: 12, color: "var(--color-text-muted)", whiteSpace: "nowrap" }}>{item.time}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
