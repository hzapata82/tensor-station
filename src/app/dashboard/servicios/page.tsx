"use client";

import TopBar from "@/components/layout/TopBar";
import { Plus, Search, Edit, Trash2, Clock, DollarSign, Package, ToggleLeft, ToggleRight } from "lucide-react";
import { useState } from "react";

const servicesData = [
    { id: 1, name: "Consulta General", description: "Evaluación y diagnóstico inicial del paciente", duration: 30, price: 500, materials: ["Guantes", "Cubrebocas"], active: true },
    { id: 2, name: "Limpieza Dental", description: "Limpieza profunda con ultrasonido y pulido", duration: 45, price: 800, materials: ["Guantes", "Pasta profiláctica", "Hilo dental"], active: true },
    { id: 3, name: "Tratamiento de Canal", description: "Endodoncia completa con obturación", duration: 90, price: 3500, materials: ["Anestesia", "Limas endodónticas", "Gutapercha", "Cemento"], active: true },
    { id: 4, name: "Extracción Simple", description: "Extracción de pieza dental no complicada", duration: 30, price: 1200, materials: ["Anestesia", "Guantes", "Gasa estéril"], active: true },
    { id: 5, name: "Corona Dental", description: "Preparación y colocación de corona de porcelana", duration: 60, price: 5000, materials: ["Material de impresión", "Corona temporal"], active: true },
    { id: 6, name: "Blanqueamiento", description: "Blanqueamiento dental con láser", duration: 60, price: 2500, materials: ["Peróxido de hidrógeno", "Protector gingival"], active: false },
    { id: 7, name: "Resina / Obturación", description: "Restauración con resina compuesta fotopolimerizable", duration: 45, price: 900, materials: ["Resina compuesta", "Ácido grabador", "Adhesivo"], active: true },
];

export default function ServiciosPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);

    const filtered = servicesData.filter(
        (s) => s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <>
            <TopBar title="Servicios" subtitle="Administra los servicios que ofrece tu consultorio" />

            <div className="page-body">
                {/* Controls */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                    <div style={{ position: "relative" }}>
                        <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                        <input
                            type="text"
                            placeholder="Buscar servicio..."
                            className="form-input"
                            style={{ paddingLeft: 36, width: 300 }}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="btn-primary" onClick={() => setShowModal(true)}>
                        <Plus size={16} /> Nuevo Servicio
                    </button>
                </div>

                {/* Services Grid */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 20 }}>
                    {filtered.map((service) => (
                        <div key={service.id} className="card" style={{ padding: 0, overflow: "hidden", opacity: service.active ? 1 : 0.6 }}>
                            <div style={{
                                padding: "20px 24px",
                                borderBottom: "1px solid var(--color-border-light)",
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "flex-start",
                            }}>
                                <div>
                                    <h4 style={{ fontSize: 16, fontWeight: 700, color: "var(--color-text)", marginBottom: 4 }}>{service.name}</h4>
                                    <p style={{ fontSize: 13, color: "var(--color-text-muted)", lineHeight: 1.5 }}>{service.description}</p>
                                </div>
                                <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
                                    <button style={{ background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 6, color: "var(--color-text-muted)" }}>
                                        <Edit size={15} />
                                    </button>
                                    <button style={{ background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 6, color: "var(--color-text-muted)" }}>
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                            </div>

                            <div style={{ padding: "16px 24px", display: "flex", gap: 24 }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                    <Clock size={14} color="var(--color-primary)" />
                                    <span style={{ fontSize: 14, fontWeight: 600 }}>{service.duration} min</span>
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                    <DollarSign size={14} color="#10B981" />
                                    <span style={{ fontSize: 14, fontWeight: 600 }}>${service.price.toLocaleString()}</span>
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                    <Package size={14} color="#F59E0B" />
                                    <span style={{ fontSize: 14, color: "var(--color-text-muted)" }}>{service.materials.length} materiales</span>
                                </div>
                            </div>

                            <div style={{
                                padding: "12px 24px",
                                borderTop: "1px solid var(--color-border-light)",
                                background: "var(--color-bg-tertiary)",
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                            }}>
                                <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
                                    Materiales: {service.materials.join(", ")}
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
                                    {service.active
                                        ? <ToggleRight size={20} color="#10B981" />
                                        : <ToggleLeft size={20} color="var(--color-text-muted)" />
                                    }
                                    <span style={{ fontSize: 12, fontWeight: 500, color: service.active ? "#10B981" : "var(--color-text-muted)" }}>
                                        {service.active ? "Activo" : "Inactivo"}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Modal */}
                {showModal && (
                    <div className="modal-overlay" onClick={() => setShowModal(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h3>Nuevo Servicio</h3>
                                <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "var(--color-text-muted)" }}>✕</button>
                            </div>
                            <div className="modal-body">
                                <div className="form-group">
                                    <label className="form-label">Nombre del Servicio</label>
                                    <input className="form-input" placeholder="Ej: Consulta General" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Descripción</label>
                                    <textarea className="form-textarea" placeholder="Describe el servicio..." />
                                </div>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                                    <div className="form-group">
                                        <label className="form-label">Duración (minutos)</label>
                                        <input className="form-input" type="number" placeholder="30" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Precio (MXN)</label>
                                        <input className="form-input" type="number" placeholder="500" />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Materiales Estimados</label>
                                    <input className="form-input" placeholder="Buscar material del inventario..." />
                                    <p style={{ fontSize: 12, color: "var(--color-text-muted)", marginTop: 6 }}>
                                        Selecciona los materiales y la cantidad estimada para este servicio
                                    </p>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button className="btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
                                <button className="btn-primary">Crear Servicio</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
