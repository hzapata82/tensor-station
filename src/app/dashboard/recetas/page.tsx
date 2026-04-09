"use client";

import TopBar from "@/components/layout/TopBar";
import { Plus, FileText, Download, Eye, Printer, X } from "lucide-react";
import { useState, useEffect } from "react";
import { getPrescriptions, createPrescription, getPrescriptionById } from "./actions/prescriptions";
import { getClients } from "@/app/dashboard/clientes/actions/clients";
import { getServices } from "@/app/dashboard/servicios/actions/services";

interface Prescription {
  id: string;
  content: string;
  diagnosis: string | null;
  createdAt: Date;
  client: { firstName: string; lastName: string };
  bookingService: { service: { name: string } };
}

interface Client {
  id: string;
  firstName: string;
  lastName: string;
}

const mockPrescriptions: Prescription[] = [
  { id: "1", content: "Ibuprofeno 400mg c/8h por 3 días, Amoxicilina 500mg c/8h por 7 días", diagnosis: "Caries dental grado II", createdAt: new Date("2026-02-15"), client: { firstName: "María", lastName: "López García" }, bookingService: { service: { name: "Consulta General" } } },
  { id: "2", content: "Ketorolaco 10mg c/8h por 5 días, Clindamicina 300mg c/6h por 7 días", diagnosis: "Pulpitis irreversible", createdAt: new Date("2026-02-10"), client: { firstName: "Carlos", lastName: "Rodríguez" }, bookingService: { service: { name: "Endodoncia" } } },
  { id: "3", content: "Nimesulida 100mg c/12h por 5 días, Amoxicilina/Ác. Clavulánico 875/125mg c/12h por 7 días", diagnosis: "Tercer molar impactado", createdAt: new Date("2026-02-05"), client: { firstName: "Ana", lastName: "Martínez Soto" }, bookingService: { service: { name: "Extracción" } } },
  { id: "4", content: "Clorhexidina enjuague 0.12% c/12h por 14 días", diagnosis: "Gingivitis moderada", createdAt: new Date("2026-01-28"), client: { firstName: "Laura", lastName: "Díaz" }, bookingService: { service: { name: "Consulta General" } } },
];

const businessId = "demo-business-id";

export default function RecetasPage() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(mockPrescriptions);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    clientId: "",
    diagnosis: "",
    content: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [rxData, clientData] = await Promise.all([
        getPrescriptions(businessId),
        getClients(businessId),
      ]);
      if (rxData.length > 0) {
        setPrescriptions(rxData as any);
      }
      if (clientData.length > 0) {
        setClients(clientData as any);
      }
    } catch (err) {
      console.log("Using mock data");
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.clientId || !formData.content) {
      setError("Completa los campos requeridos");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await createPrescription(
        "demo-booking-service-id",
        formData.clientId,
        {
          content: formData.content,
          diagnosis: formData.diagnosis || undefined,
        }
      );
      setSuccess("Receta creada correctamente");
      setShowModal(false);
      setFormData({ clientId: "", diagnosis: "", content: "" });
      loadData();
    } catch (err: any) {
      setError(err.message || "Error al crear receta");
    } finally {
      setSaving(false);
    }
  }

  function viewPrescription(rx: Prescription) {
    setSelectedPrescription(rx);
    setShowViewModal(true);
  }

  function printPrescription(rx: Prescription) {
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Receta - ${rx.client.firstName} ${rx.client.lastName}</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; }
              h1 { color: #333; border-bottom: 2px solid #3B82F6; padding-bottom: 10px; }
              .patient { font-size: 18px; margin: 20px 0; }
              .diagnosis { background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 20px 0; }
              .content { font-size: 16px; line-height: 1.8; margin: 20px 0; }
              .footer { margin-top: 40px; font-size: 14px; color: #666; }
            </style>
          </head>
          <body>
            <h1>Receta Médica</h1>
            <div class="patient"><strong>Paciente:</strong> ${rx.client.firstName} ${rx.client.lastName}</div>
            <div class="diagnosis"><strong>Diagnóstico:</strong> ${rx.diagnosis || "N/A"}</div>
            <div class="content"><strong>Prescripción:</strong><br/>${rx.content.replace(/\n/g, "<br/>")}</div>
            <div class="footer">
              <p>Fecha: ${new Date(rx.createdAt).toLocaleDateString("es-MX")}</p>
              <p>Servicio: ${rx.bookingService.service.name}</p>
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  }

  function downloadPrescription(rx: Prescription) {
    const text = `
RECETA MÉDICA
=============

Paciente: ${rx.client.firstName} ${rx.client.lastName}
Fecha: ${new Date(rx.createdAt).toLocaleDateString("es-MX")}
Servicio: ${rx.bookingService.service.name}

Diagnóstico: ${rx.diagnosis || "N/A"}

Prescripción:
${rx.content}

---
Tensor Station - Gestión de Consultorios
    `;

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `receta_${rx.client.firstName}_${rx.client.lastName}_${new Date(rx.createdAt).toISOString().split("T")[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <TopBar title="Recetas Médicas" subtitle="Genera y gestiona recetas y órdenes médicas" />

      <div className="page-body">
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
          <p style={{ fontSize: 14, color: "var(--color-text-muted)" }}>
            {prescriptions.length} recetas generadas
          </p>
          <button className="btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={16} /> Nueva Receta
          </button>
        </div>

        {error && <div style={{ padding: "10px 14px", background: "#FEE2E2", color: "#DC2626", borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{error}</div>}
        {success && <div style={{ padding: "10px 14px", background: "#D1FAE5", color: "#059669", borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{success}</div>}

        <div style={{ display: "grid", gap: 16 }}>
          {prescriptions.map((rx) => (
            <div key={rx.id} className="card" style={{ padding: "20px 24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                    <FileText size={18} color="var(--color-primary)" />
                    <h4 style={{ fontSize: 16, fontWeight: 700 }}>{rx.client.firstName} {rx.client.lastName}</h4>
                    <span className="badge badge-info">{rx.bookingService.service.name}</span>
                  </div>
                  <div style={{ fontSize: 13, color: "var(--color-text-muted)", marginBottom: 8 }}>
                    <strong>Diagnóstico:</strong> {rx.diagnosis || "N/A"}
                  </div>
                  <div style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>
                    <strong>Prescripción:</strong> {rx.content}
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8, flexShrink: 0, marginLeft: 24 }}>
                  <span style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{new Date(rx.createdAt).toLocaleDateString("es-MX")}</span>
                  <div style={{ display: "flex", gap: 4 }}>
                    <button className="btn-secondary" style={{ padding: 8 }} onClick={() => viewPrescription(rx)}>
                      <Eye size={14} />
                    </button>
                    <button className="btn-secondary" style={{ padding: 8 }} onClick={() => downloadPrescription(rx)}>
                      <Download size={14} />
                    </button>
                    <button className="btn-secondary" style={{ padding: 8 }} onClick={() => printPrescription(rx)}>
                      <Printer size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Create Modal */}
        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Nueva Receta</h3>
                <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20 }}>✕</button>
              </div>
              <form onSubmit={handleCreate}>
                <div className="modal-body">
                  <div className="form-group">
                    <label className="form-label">Paciente *</label>
                    <select className="form-select" value={formData.clientId} onChange={(e) => setFormData({ ...formData, clientId: e.target.value })} required>
                      <option value="">Seleccionar paciente...</option>
                      {clients.map((c) => (
                        <option key={c.id} value={c.id}>{c.firstName} {c.lastName}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Diagnóstico</label>
                    <input className="form-input" placeholder="Diagnóstico del paciente" value={formData.diagnosis} onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Prescripción *</label>
                    <textarea className="form-textarea" placeholder="Medicamentos y dosage..." value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} required style={{ minHeight: 120 }} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
                  <button type="submit" className="btn-primary" disabled={saving}>{saving ? "Guardando..." : "Crear Receta"}</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* View Modal */}
        {showViewModal && selectedPrescription && (
          <div className="modal-overlay" onClick={() => setShowViewModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 600 }}>
              <div className="modal-header">
                <h3>Receta Médica</h3>
                <button onClick={() => setShowViewModal(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20 }}>✕</button>
              </div>
              <div className="modal-body">
                <div style={{ marginBottom: 16 }}>
                  <strong>Paciente:</strong> {selectedPrescription.client.firstName} {selectedPrescription.client.lastName}
                </div>
                <div style={{ marginBottom: 16 }}>
                  <strong>Fecha:</strong> {new Date(selectedPrescription.createdAt).toLocaleDateString("es-MX")}
                </div>
                <div style={{ marginBottom: 16 }}>
                  <strong>Servicio:</strong> {selectedPrescription.bookingService.service.name}
                </div>
                <div style={{ marginBottom: 16, padding: 12, background: "var(--color-bg-tertiary)", borderRadius: 8 }}>
                  <strong>Diagnóstico:</strong><br />
                  {selectedPrescription.diagnosis || "N/A"}
                </div>
                <div style={{ padding: 12, background: "var(--color-bg-tertiary)", borderRadius: 8 }}>
                  <strong>Prescripción:</strong><br />
                  {selectedPrescription.content}
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn-secondary" onClick={() => downloadPrescription(selectedPrescription)}>
                  <Download size={14} /> Descargar
                </button>
                <button className="btn-primary" onClick={() => printPrescription(selectedPrescription)}>
                  <Printer size={14} /> Imprimir
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
