"use client";

import TopBar from "@/components/layout/TopBar";
import { Plus, TrendingUp, TrendingDown, DollarSign, Percent, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useState, useEffect } from "react";
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend,
    BarChart, Bar,
} from "recharts";
import { getFinanceSummary, getPLByPeriod, getExpensesByCategory, getIncomeByService, getFinanceRecords } from "./actions/finance";

interface SummaryData {
  totalIncome: number;
  totalExpense: number;
  netProfit: number;
  margin: string;
}

interface PLData {
  period: string;
  income: number;
  expense: number;
  profit: number;
}

interface CategoryData {
  name: string;
  amount: number;
  percentage: string;
}

interface ServiceData {
  name: string;
  revenue: number;
  count: number;
}

interface Transaction {
  id: string;
  concept: string;
  amount: string;
  date: string;
  status: string;
  type: string;
  category: { name: string } | null;
}

export default function FinanzasPage() {
    const [activeTab, setActiveTab] = useState<"overview" | "income" | "expense">("overview");
    const [showModal, setShowModal] = useState(false);
    const [recordType, setRecordType] = useState<"income" | "expense">("income");
    const [loading, setLoading] = useState(true);
    const [summary, setSummary] = useState<SummaryData | null>(null);
    const [plData, setPLData] = useState<PLData[]>([]);
    const [expensesByCategory, setExpensesByCategory] = useState<CategoryData[]>([]);
    const [servicesByRevenue, setServicesByRevenue] = useState<ServiceData[]>([]);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    
    const businessId = "demo-business-id";

    const now = new Date();
    const yearStart = new Date(now.getFullYear(), 0, 1);
    const yearEnd = new Date(now.getFullYear(), 11, 31, 23, 59, 59);

    const twelveMonthsAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
    const twelveMonthsEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);

    useEffect(() => {
        loadDashboardData();
    }, []);

    async function loadDashboardData() {
        try {
            const [sum, pl, expCat, servRev, txns] = await Promise.all([
                getFinanceSummary(businessId, twelveMonthsAgo, twelveMonthsEnd),
                getPLByPeriod(businessId, twelveMonthsAgo, twelveMonthsEnd, "month"),
                getExpensesByCategory(businessId, twelveMonthsAgo, twelveMonthsEnd),
                getIncomeByService(businessId, yearStart, yearEnd),
                getFinanceRecords(businessId),
            ]);
            setSummary(sum);
            setPLData(pl);
            setExpensesByCategory(expCat);
            setServicesByRevenue(servRev);
            setTransactions(txns as any);
        } catch (error) {
            console.error("Error loading dashboard data:", error);
        } finally {
            setLoading(false);
        }
    }

    const hasRealData = summary && (summary.totalIncome > 0 || summary.totalExpense > 0);

    const displayPLData = hasRealData ? plData : [
        { mes: "Mar", ingresos: 22000, egresos: 12000, utilidad: 10000 },
        { mes: "Abr", ingresos: 25000, egresos: 13000, utilidad: 12000 },
        { mes: "May", ingresos: 28000, egresos: 14000, utilidad: 14000 },
        { mes: "Jun", ingresos: 30000, egresos: 14500, utilidad: 15500 },
        { mes: "Jul", ingresos: 27000, egresos: 15000, utilidad: 12000 },
        { mes: "Ago", ingresos: 32000, egresos: 15500, utilidad: 16500 },
        { mes: "Sep", ingresos: 35000, egresos: 16000, utilidad: 19000 },
        { mes: "Oct", ingresos: 38000, egresos: 17000, utilidad: 21000 },
        { mes: "Nov", ingresos: 36000, egresos: 17500, utilidad: 18500 },
        { mes: "Dic", ingresos: 42000, egresos: 18000, utilidad: 24000 },
        { mes: "Ene", ingresos: 45000, egresos: 19000, utilidad: 26000 },
        { mes: "Feb", ingresos: 48500, egresos: 21000, utilidad: 27500 },
    ];

    const displayServiceDistribution = hasRealData && servicesByRevenue.length > 0
        ? servicesByRevenue.map((s, i) => ({ name: s.name, value: s.revenue, color: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"][i] }))
        : [
            { name: "Consultas", value: 40, color: "#3B82F6" },
            { name: "Limpiezas", value: 25, color: "#10B981" },
            { name: "Tratamientos", value: 20, color: "#F59E0B" },
            { name: "Extracciones", value: 10, color: "#EF4444" },
            { name: "Otros", value: 5, color: "#8B5CF6" },
        ];

    const displayCostStructure = hasRealData && expensesByCategory.length > 0
        ? expensesByCategory.map(c => ({ category: c.name, amount: c.amount, percent: parseFloat(c.percentage) }))
        : [
            { category: "Materiales", amount: 8500, percent: 40.5 },
            { category: "Renta", amount: 5000, percent: 23.8 },
            { category: "Salarios", amount: 3500, percent: 16.7 },
            { category: "Servicios", amount: 2000, percent: 9.5 },
            { category: "Marketing", amount: 1200, percent: 5.7 },
            { category: "Otros", amount: 800, percent: 3.8 },
        ];

    const displayTransactions = hasRealData && transactions.length > 0
        ? transactions.slice(0, 8).map(t => ({
            date: new Date(t.date).toLocaleDateString("es-MX", { day: "numeric", month: "short" }),
            concept: t.concept,
            category: t.category?.name || "Sin categoría",
            amount: t.type === "INCOME" ? Number(t.amount) : -Number(t.amount),
            type: t.type === "INCOME" ? "income" : "expense",
            status: t.status === "COMPLETED" ? (t.type === "INCOME" ? "Recibido" : "Pagado") : "Pendiente",
        }))
        : [
            { date: "25 Feb", concept: "Pago — María López", category: "Servicios", amount: 800, type: "income", status: "Recibido" },
            { date: "25 Feb", concept: "Compra de resina", category: "Materiales", amount: -420, type: "expense", status: "Pagado" },
            { date: "24 Feb", concept: "Pago — Carlos Rodríguez", category: "Servicios", amount: 500, type: "income", status: "Recibido" },
            { date: "24 Feb", concept: "Renta consultorio", category: "Renta", amount: -5000, type: "expense", status: "Pagado" },
            { date: "23 Feb", concept: "Pago — Ana Martínez", category: "Servicios", amount: 3500, type: "income", status: "Recibido" },
            { date: "23 Feb", concept: "Servicio de internet", category: "Servicios", amount: -599, type: "expense", status: "Pagado" },
            { date: "22 Feb", concept: "Pago — Laura Díaz", category: "Servicios", amount: 800, type: "income", status: "Pendiente" },
            { date: "22 Feb", concept: "Guantes de látex", category: "Materiales", amount: -550, type: "expense", status: "Pagado" },
        ];

    const totalIncome = hasRealData && summary ? summary.totalIncome : 185000;
    const totalExpense = hasRealData && summary ? summary.totalExpense : 92000;
    const netProfit = hasRealData && summary ? summary.netProfit : 93000;
    const margin = hasRealData && summary ? parseFloat(summary.margin) : 50.3;

    return (
        <>
            <TopBar title="Finanzas" subtitle="Ingresos, egresos y reportes financieros" />

            <div className="page-body">
                {/* Tabs */}
                <div style={{ display: "flex", gap: 4, marginBottom: 24, background: "var(--color-bg-tertiary)", borderRadius: "var(--radius-md)", padding: 4, width: "fit-content" }}>
                    {[
                        { key: "overview", label: "Resumen" },
                        { key: "income", label: "Ingresos" },
                        { key: "expense", label: "Egresos" },
                    ].map((tab) => (
                        <button
                            key={tab.key}
                            onClick={() => setActiveTab(tab.key as typeof activeTab)}
                            style={{
                                padding: "8px 20px",
                                borderRadius: "var(--radius-sm)",
                                border: "none",
                                cursor: "pointer",
                                fontSize: 14,
                                fontWeight: 600,
                                background: activeTab === tab.key ? "var(--color-primary)" : "transparent",
                                color: activeTab === tab.key ? "white" : "var(--color-text-muted)",
                                transition: "all 0.15s",
                            }}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* KPIs */}
                <div className="stats-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
                    <div className="stat-card">
                        <div>
                            <div className="stat-value" style={{ color: "#10B981" }}>${totalIncome.toLocaleString()}</div>
                            <div className="stat-label">Ingresos (12 meses)</div>
                            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6 }}>
                                <ArrowUpRight size={14} color="#10B981" />
                                <span style={{ fontSize: 12, color: "#10B981", fontWeight: 600 }}>+18%</span>
                            </div>
                        </div>
                        <div className="stat-icon" style={{ background: "rgba(16,185,129,0.1)" }}>
                            <TrendingUp size={22} color="#10B981" />
                        </div>
                    </div>

                    <div className="stat-card">
                        <div>
                            <div className="stat-value" style={{ color: "#EF4444" }}>${totalExpense.toLocaleString()}</div>
                            <div className="stat-label">Egresos (12 meses)</div>
                            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6 }}>
                                <ArrowDownRight size={14} color="#EF4444" />
                                <span style={{ fontSize: 12, color: "#EF4444", fontWeight: 600 }}>+8%</span>
                            </div>
                        </div>
                        <div className="stat-icon" style={{ background: "rgba(239,68,68,0.1)" }}>
                            <TrendingDown size={22} color="#EF4444" />
                        </div>
                    </div>

                    <div className="stat-card">
                        <div>
                            <div className="stat-value" style={{ color: "#3B82F6" }}>${netProfit.toLocaleString()}</div>
                            <div className="stat-label">Utilidad Neta</div>
                            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6 }}>
                                <DollarSign size={14} color="#3B82F6" />
                                <span style={{ fontSize: 12, color: "var(--color-text-muted)" }}>Prom. ${Math.round(netProfit / 12).toLocaleString()}/mes</span>
                            </div>
                        </div>
                        <div className="stat-icon" style={{ background: "rgba(59,130,246,0.1)" }}>
                            <DollarSign size={22} color="#3B82F6" />
                        </div>
                    </div>

                    <div className="stat-card">
                        <div>
                            <div className="stat-value" style={{ color: "#8B5CF6" }}>{margin.toFixed(1)}%</div>
                            <div className="stat-label">Margen de Utilidad</div>
                            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6 }}>
                                <Percent size={14} color="#8B5CF6" />
                                <span style={{ fontSize: 12, color: "var(--color-text-muted)" }}>Objetivo: 52%</span>
                            </div>
                        </div>
                        <div className="stat-icon" style={{ background: "rgba(139,92,246,0.1)" }}>
                            <Percent size={22} color="#8B5CF6" />
                        </div>
                    </div>
                </div>

                {/* Charts Row */}
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, marginBottom: 24 }}>
                    {/* P&L Chart */}
                    <div className="card" style={{ padding: 24 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                            <h3 style={{ fontSize: 16, fontWeight: 700 }}>Estado de Resultados (P&L)</h3>
                            <select className="form-select" style={{ width: 160, padding: "6px 12px", fontSize: 13 }}>
                                <option>Últimos 12 meses</option>
                                <option>Últimos 6 meses</option>
                                <option>Este trimestre</option>
                                <option>Este año</option>
                            </select>
                        </div>
                        <ResponsiveContainer width="100%" height={280}>
                            <AreaChart data={hasRealData ? plData : displayPLData}>
                                <defs>
                                    <linearGradient id="gIngresos" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.12} />
                                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="gEgresos" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#EF4444" stopOpacity={0.08} />
                                        <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="gUtilidad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.12} />
                                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                                <XAxis dataKey={hasRealData ? "period" : "mes"} tick={{ fontSize: 12, fill: "var(--color-text-muted)" }} />
                                <YAxis tick={{ fontSize: 12, fill: "var(--color-text-muted)" }} tickFormatter={(v) => `$${v / 1000}k`} />
                                <Tooltip contentStyle={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 13 }} formatter={(value) => [`$${Number(value).toLocaleString()}`, ""]} />
                                <Area type="monotone" dataKey={hasRealData ? "income" : "ingresos"} stroke="#10B981" strokeWidth={2} fill="url(#gIngresos)" name="Ingresos" />
                                <Area type="monotone" dataKey={hasRealData ? "expense" : "egresos"} stroke="#EF4444" strokeWidth={2} fill="url(#gEgresos)" name="Egresos" />
                                <Area type="monotone" dataKey={hasRealData ? "profit" : "utilidad"} stroke="#3B82F6" strokeWidth={2.5} fill="url(#gUtilidad)" name="Utilidad" />
                            </AreaChart>
                        </ResponsiveContainer>
                        <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 12, fontSize: 12 }}>
                            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                <span style={{ width: 12, height: 3, borderRadius: 2, background: "#10B981" }}></span> Ingresos
                            </span>
                            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                <span style={{ width: 12, height: 3, borderRadius: 2, background: "#EF4444" }}></span> Egresos
                            </span>
                            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                <span style={{ width: 12, height: 3, borderRadius: 2, background: "#3B82F6" }}></span> Utilidad
                            </span>
                        </div>
                    </div>

                    {/* Pie Chart */}
                    <div className="card" style={{ padding: 24 }}>
                        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Distribución de Servicios</h3>
                        <ResponsiveContainer width="100%" height={280}>
                            <PieChart>
                                <Pie data={displayServiceDistribution} cx="50%" cy="45%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value" label={({ name, value }) => `${value}%`}>
                                    {displayServiceDistribution.map((entry: any, index: number) => (
                                        <Cell key={index} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 13 }} />
                                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Cost Structure + Transactions */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                    {/* Cost Structure */}
                    <div className="card" style={{ overflow: "hidden" }}>
                        <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--color-border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <h3 style={{ fontSize: 16, fontWeight: 700 }}>Estructura de Costos</h3>
                        </div>
                        <table className="data-table">
                            <thead>
                                <tr><th>Categoría</th><th>Monto</th><th>%</th></tr>
                            </thead>
                            <tbody>
                                {displayCostStructure.map((c: any, i: number) => (
                                    <tr key={i}>
                                        <td style={{ fontWeight: 600 }}>{c.category}</td>
                                        <td>${c.amount.toLocaleString()}</td>
                                        <td>
                                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                                <div style={{ width: 60, height: 6, borderRadius: 3, background: "var(--color-border)", overflow: "hidden" }}>
                                                    <div style={{ width: `${c.percent}%`, height: "100%", borderRadius: 3, background: "var(--color-primary)" }} />
                                                </div>
                                                <span style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{c.percent}%</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Transactions */}
                    <div className="card" style={{ overflow: "hidden" }}>
                        <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--color-border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <h3 style={{ fontSize: 16, fontWeight: 700 }}>Transacciones Recientes</h3>
                            <button className="btn-primary" style={{ padding: "6px 14px", fontSize: 13 }} onClick={() => { setRecordType("income"); setShowModal(true); }}>
                                <Plus size={14} /> Nuevo
                            </button>
                        </div>
                        <table className="data-table">
                            <thead>
                                <tr><th>Fecha</th><th>Concepto</th><th>Monto</th><th>Estado</th></tr>
                            </thead>
                            <tbody>
                                {displayTransactions.map((t: any, i: number) => (
                                    <tr key={i}>
                                        <td style={{ fontSize: 13, color: "var(--color-text-muted)" }}>{t.date}</td>
                                        <td>
                                            <div style={{ fontSize: 13, fontWeight: 500 }}>{t.concept}</div>
                                            <div style={{ fontSize: 11, color: "var(--color-text-muted)" }}>{t.category}</div>
                                        </td>
                                        <td style={{ fontWeight: 700, color: t.amount > 0 ? "#10B981" : "#EF4444" }}>
                                            {t.amount > 0 ? "+" : ""}${Math.abs(t.amount).toLocaleString()}
                                        </td>
                                        <td>
                                            <span className={t.status === "Recibido" || t.status === "Pagado" ? "badge badge-success" : "badge badge-warning"}>
                                                {t.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Create Record Modal */}
                {showModal && (
                    <div className="modal-overlay" onClick={() => setShowModal(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h3>Nuevo Registro</h3>
                                <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "var(--color-text-muted)" }}>✕</button>
                            </div>
                            <div className="modal-body">
                                <div className="form-group">
                                    <label className="form-label">Tipo</label>
                                    <div style={{ display: "flex", gap: 8 }}>
                                        <button className={recordType === "income" ? "btn-success" : "btn-secondary"} onClick={() => setRecordType("income")} style={{ flex: 1 }}>
                                            💰 Ingreso
                                        </button>
                                        <button className={recordType === "expense" ? "btn-danger" : "btn-secondary"} onClick={() => setRecordType("expense")} style={{ flex: 1 }}>
                                            💸 Egreso
                                        </button>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Concepto</label>
                                    <input className="form-input" placeholder="Ej: Pago de consulta" />
                                </div>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                                    <div className="form-group">
                                        <label className="form-label">Categoría</label>
                                        <select className="form-select">
                                            <option>Servicios</option>
                                            <option>Materiales</option>
                                            <option>Renta</option>
                                            <option>Salarios</option>
                                            <option>Marketing</option>
                                            <option>Otros</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Monto (MXN)</label>
                                        <input className="form-input" type="number" placeholder="5000" />
                                    </div>
                                </div>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                                    <div className="form-group">
                                        <label className="form-label">Fecha</label>
                                        <input className="form-input" type="date" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Estatus</label>
                                        <select className="form-select">
                                            <option>{recordType === "income" ? "Por cobrar" : "Por pagar"}</option>
                                            <option>{recordType === "income" ? "Recibido" : "Pagado"}</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                        <input type="checkbox" /> Gasto recurrente
                                    </label>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button className="btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
                                <button className={recordType === "income" ? "btn-success" : "btn-danger"}>Guardar</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
