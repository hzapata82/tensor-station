"use client";

import TopBar from "@/components/layout/TopBar";
import { Plus, FileText, Download, Eye, Printer } from "lucide-react";

const prescriptions = [
    { id: 1, patient: "María López García", date: "15 Feb 2026", service: "Consulta General", diagnosis: "Caries dental grado II", medications: "Ibuprofeno 400mg c/8h por 3 días, Amoxicilina 500mg c/8h por 7 días" },
    { id: 2, patient: "Carlos Rodríguez", date: "10 Feb 2026", service: "Endodoncia", diagnosis: "Pulpitis irreversible", medications: "Ketorolaco 10mg c/8h por 5 días, Clindamicina 300mg c/6h por 7 días" },
    { id: 3, patient: "Ana Martínez Soto", date: "05 Feb 2026", service: "Extracción", diagnosis: "Tercer molar impactado", medications: "Nimesulida 100mg c/12h por 5 días, Amoxicilina/Ác. Clavulánico 875/125mg c/12h por 7 días" },
    { id: 4, patient: "Laura Díaz", date: "28 Ene 2026", service: "Consulta General", diagnosis: "Gingivitis moderada", medications: "Clorhexidina enjuague 0.12% c/12h por 14 días" },
];

export default function RecetasPage() {
    return (
        <>
            <TopBar title="Recetas Médicas" subtitle="Genera y gestiona recetas y órdenes médicas" />

            <div className="page-body">
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
                    <p style={{ fontSize: 14, color: "var(--color-text-muted)" }}>
                        {prescriptions.length} recetas generadas
                    </p>
                    <button className="btn-primary"><Plus size={16} /> Nueva Receta</button>
                </div>

                <div style={{ display: "grid", gap: 16 }}>
                    {prescriptions.map((rx) => (
                        <div key={rx.id} className="card" style={{ padding: "20px 24px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                                        <FileText size={18} color="var(--color-primary)" />
                                        <h4 style={{ fontSize: 16, fontWeight: 700 }}>{rx.patient}</h4>
                                        <span className="badge badge-info">{rx.service}</span>
                                    </div>
                                    <div style={{ fontSize: 13, color: "var(--color-text-muted)", marginBottom: 8 }}>
                                        <strong>Diagnóstico:</strong> {rx.diagnosis}
                                    </div>
                                    <div style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>
                                        <strong>Prescripción:</strong> {rx.medications}
                                    </div>
                                </div>
                                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8, flexShrink: 0, marginLeft: 24 }}>
                                    <span style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{rx.date}</span>
                                    <div style={{ display: "flex", gap: 4 }}>
                                        <button className="btn-secondary" style={{ padding: 8 }}><Eye size={14} /></button>
                                        <button className="btn-secondary" style={{ padding: 8 }}><Download size={14} /></button>
                                        <button className="btn-secondary" style={{ padding: 8 }}><Printer size={14} /></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
