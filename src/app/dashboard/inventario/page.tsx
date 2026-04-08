"use client";

import TopBar from "@/components/layout/TopBar";
import { Plus, Minus, Search, ArrowUpCircle, ArrowDownCircle, AlertTriangle } from "lucide-react";
import { useState } from "react";

const inventoryData = [
    { id: 1, name: "Guantes de Látex", description: "Caja con 100 unidades, talla M", category: "Consumible", quantity: 45, minStock: 10, unitPrice: 5.50, unit: "cajas", status: "ok" },
    { id: 2, name: "Resina Compuesta", description: "Jeringa 4g, color A2, fotopolimerizable", category: "Material", quantity: 3, minStock: 5, unitPrice: 42.00, unit: "jeringas", status: "low" },
    { id: 3, name: "Anestesia Local", description: "Lidocaína 2% con epinefrina", category: "Consumible", quantity: 12, minStock: 8, unitPrice: 1.20, unit: "cartuchos", status: "moderate" },
    { id: 4, name: "Mascarillas Quirúrgicas", description: "Caja con 50 unidades, 3 capas", category: "Consumible", quantity: 38, minStock: 5, unitPrice: 3.50, unit: "cajas", status: "ok" },
    { id: 5, name: "Fresa de Diamante", description: "Set de 10 fresas variadas", category: "Herramienta", quantity: 2, minStock: 3, unitPrice: 85.00, unit: "sets", status: "low" },
    { id: 6, name: "Hilo de Sutura", description: "Seda negra 3-0, aguja cortante", category: "Material", quantity: 15, minStock: 5, unitPrice: 12.00, unit: "sobres", status: "ok" },
    { id: 7, name: "Cemento Dental", description: "Ionómero de vidrio para cementación", category: "Material", quantity: 6, minStock: 4, unitPrice: 35.00, unit: "frascos", status: "moderate" },
    { id: 8, name: "Pasta Profiláctica", description: "Pasta para profilaxis dental, menta", category: "Consumible", quantity: 22, minStock: 5, unitPrice: 8.00, unit: "tubos", status: "ok" },
    { id: 9, name: "Limas Endodónticas", description: "Kit de limas K-file #15-40", category: "Herramienta", quantity: 8, minStock: 3, unitPrice: 45.00, unit: "kits", status: "ok" },
    { id: 10, name: "Gutapercha", description: "Puntas de gutapercha variadas", category: "Material", quantity: 4, minStock: 3, unitPrice: 18.00, unit: "cajas", status: "moderate" },
];

const recentMovements = [
    { type: "entry", item: "Guantes de Látex", qty: "+10 cajas", date: "25 Feb, 09:30", by: "Manual" },
    { type: "exit", item: "Resina Compuesta", qty: "-1 jeringa", date: "24 Feb, 14:15", by: "Servicio #142" },
    { type: "exit", item: "Anestesia Local", qty: "-2 cartuchos", date: "24 Feb, 11:00", by: "Servicio #141" },
    { type: "entry", item: "Mascarillas", qty: "+5 cajas", date: "23 Feb, 16:20", by: "Manual" },
    { type: "exit", item: "Fresa de Diamante", qty: "-1 set", date: "23 Feb, 10:45", by: "Servicio #140" },
];

export default function InventarioPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [filterCategory, setFilterCategory] = useState("all");
    const [showEntryModal, setShowEntryModal] = useState(false);
    const [showExitModal, setShowExitModal] = useState(false);

    const filtered = inventoryData.filter((item) => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = filterCategory === "all" || item.category.toLowerCase() === filterCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <>
            <TopBar title="Inventario" subtitle="Control de herramientas, materiales y consumibles" />

            <div className="page-body">
                <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24 }}>
                    {/* Main Table */}
                    <div>
                        {/* Controls */}
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                                <div style={{ position: "relative" }}>
                                    <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                                    <input className="form-input" placeholder="Buscar material..." style={{ paddingLeft: 36, width: 250 }} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                                </div>
                                <select className="form-select" style={{ width: 150 }} value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                                    <option value="all">Todas</option>
                                    <option value="consumible">Consumible</option>
                                    <option value="material">Material</option>
                                    <option value="herramienta">Herramienta</option>
                                </select>
                            </div>
                            <div style={{ display: "flex", gap: 8 }}>
                                <button className="btn-success" onClick={() => setShowEntryModal(true)}>
                                    <Plus size={14} /> Entrada
                                </button>
                                <button className="btn-danger" onClick={() => setShowExitModal(true)}>
                                    <Minus size={14} /> Salida
                                </button>
                            </div>
                        </div>

                        {/* Alerts */}
                        {inventoryData.filter(i => i.status === "low").length > 0 && (
                            <div style={{
                                background: "rgba(239,68,68,0.06)",
                                border: "1px solid rgba(239,68,68,0.2)",
                                borderRadius: "var(--radius-md)",
                                padding: "12px 16px",
                                marginBottom: 16,
                                display: "flex",
                                alignItems: "center",
                                gap: 10,
                            }}>
                                <AlertTriangle size={16} color="#EF4444" />
                                <span style={{ fontSize: 13, color: "#EF4444", fontWeight: 500 }}>
                                    {inventoryData.filter(i => i.status === "low").length} items con stock bajo — requieren reabastecimiento
                                </span>
                            </div>
                        )}

                        {/* Table */}
                        <div className="card" style={{ overflow: "hidden" }}>
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Material</th>
                                        <th>Categoría</th>
                                        <th>Stock</th>
                                        <th>Mínimo</th>
                                        <th>Precio Unit.</th>
                                        <th>Estado</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map((item) => (
                                        <tr key={item.id} style={{ cursor: "pointer" }}>
                                            <td>
                                                <div style={{ fontWeight: 600 }}>{item.name}</div>
                                                <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{item.description}</div>
                                            </td>
                                            <td>
                                                <span className="badge badge-info">{item.category}</span>
                                            </td>
                                            <td style={{ fontWeight: 700, fontSize: 16, color: item.status === "low" ? "#EF4444" : "var(--color-text)" }}>
                                                {item.quantity}
                                                <span style={{ fontSize: 12, fontWeight: 400, color: "var(--color-text-muted)", marginLeft: 4 }}>{item.unit}</span>
                                            </td>
                                            <td style={{ color: "var(--color-text-muted)" }}>{item.minStock}</td>
                                            <td>${item.unitPrice.toFixed(2)}</td>
                                            <td>
                                                <span className={
                                                    item.status === "ok" ? "badge badge-success"
                                                        : item.status === "moderate" ? "badge badge-warning"
                                                            : "badge badge-danger"
                                                }>
                                                    {item.status === "ok" ? "Disponible" : item.status === "moderate" ? "Moderado" : "Bajo"}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Recent Movements Sidebar */}
                    <div>
                        <div className="card" style={{ overflow: "hidden" }}>
                            <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--color-border)" }}>
                                <h3 style={{ fontSize: 15, fontWeight: 700 }}>Movimientos Recientes</h3>
                            </div>
                            {recentMovements.map((mv, i) => (
                                <div key={i} style={{
                                    padding: "12px 20px",
                                    borderBottom: i < recentMovements.length - 1 ? "1px solid var(--color-border-light)" : "none",
                                    display: "flex",
                                    alignItems: "flex-start",
                                    gap: 10,
                                }}>
                                    {mv.type === "entry"
                                        ? <ArrowUpCircle size={18} color="#10B981" style={{ flexShrink: 0, marginTop: 2 }} />
                                        : <ArrowDownCircle size={18} color="#EF4444" style={{ flexShrink: 0, marginTop: 2 }} />}
                                    <div>
                                        <div style={{ fontSize: 13, fontWeight: 600 }}>{mv.item}</div>
                                        <div style={{
                                            fontSize: 13,
                                            fontWeight: 700,
                                            color: mv.type === "entry" ? "#10B981" : "#EF4444",
                                        }}>
                                            {mv.qty}
                                        </div>
                                        <div style={{ fontSize: 11, color: "var(--color-text-muted)", marginTop: 2 }}>
                                            {mv.date} · {mv.by}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Entry Modal */}
                {showEntryModal && (
                    <div className="modal-overlay" onClick={() => setShowEntryModal(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h3>📦 Entrada de Material</h3>
                                <button onClick={() => setShowEntryModal(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "var(--color-text-muted)" }}>✕</button>
                            </div>
                            <div className="modal-body">
                                <div className="form-group">
                                    <label className="form-label">Material</label>
                                    <select className="form-select">
                                        <option>Seleccionar material...</option>
                                        {inventoryData.map(i => <option key={i.id}>{i.name}</option>)}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Cantidad</label>
                                    <input className="form-input" type="number" placeholder="10" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Motivo (opcional)</label>
                                    <input className="form-input" placeholder="Ej: Compra de reabastecimiento" />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button className="btn-secondary" onClick={() => setShowEntryModal(false)}>Cancelar</button>
                                <button className="btn-success">Registrar Entrada</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Exit Modal */}
                {showExitModal && (
                    <div className="modal-overlay" onClick={() => setShowExitModal(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h3>📤 Salida de Material</h3>
                                <button onClick={() => setShowExitModal(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "var(--color-text-muted)" }}>✕</button>
                            </div>
                            <div className="modal-body">
                                <div className="form-group">
                                    <label className="form-label">Material</label>
                                    <select className="form-select">
                                        <option>Seleccionar material...</option>
                                        {inventoryData.map(i => <option key={i.id}>{i.name}</option>)}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Cantidad</label>
                                    <input className="form-input" type="number" placeholder="2" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Motivo</label>
                                    <input className="form-input" placeholder="Ej: Servicio #142" />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button className="btn-secondary" onClick={() => setShowExitModal(false)}>Cancelar</button>
                                <button className="btn-danger">Registrar Salida</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
