"use client";

import TopBar from "@/components/layout/TopBar";
import { ChevronLeft, ChevronRight, Plus, Clock, User, X } from "lucide-react";
import { useState, useEffect } from "react";
import { createBooking, getAvailableSlots, getCurrentBusinessId } from "./actions/availability";

interface Service {
  id: string;
  name: string;
  durationMinutes: number;
  price: number;
}

interface Client {
  id: string;
  firstName: string;
  lastName: string;
}

const daysOfWeek = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const hours = Array.from({ length: 11 }, (_, i) => i + 8);

const mockAppointments: Record<string, { patient: string; service: string; color: string; span: number }[]> = {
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

const mockServices: Service[] = [
  { id: "1", name: "Consulta General", durationMinutes: 30, price: 500 },
  { id: "2", name: "Limpieza Dental", durationMinutes: 45, price: 800 },
  { id: "3", name: "Tratamiento de Canal", durationMinutes: 90, price: 3500 },
  { id: "4", name: "Extracción Simple", durationMinutes: 30, price: 1200 },
  { id: "5", name: "Corona Dental", durationMinutes: 60, price: 5000 },
  { id: "6", name: "Blanqueamiento", durationMinutes: 60, price: 2500 },
  { id: "7", name: "Resina / Obturación", durationMinutes: 45, price: 900 },
];

const mockClients: Client[] = [
  { id: "1", firstName: "María", lastName: "López García" },
  { id: "2", firstName: "Carlos", lastName: "Rodríguez" },
  { id: "3", firstName: "Ana", lastName: "Martínez Soto" },
  { id: "4", firstName: "Laura", lastName: "Díaz" },
  { id: "5", firstName: "Pedro", lastName: "Sánchez" },
];

const businessId = "demo-business-id";

export default function AgendaPage() {
  const [viewMode, setViewMode] = useState<"week" | "day">("week");
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [services, setServices] = useState<Service[]>(mockServices);
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [availableSlots, setAvailableSlots] = useState<{ time: string; available: boolean }[]>([]);
  const [businessId, setBusinessId] = useState<string>("");
  const [currentWeekStart, setCurrentWeekStart] = useState(() => {
    const today = new Date();
    const day = today.getDay();
    const diff = today.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(today.setDate(diff));
  });

  const [formData, setFormData] = useState({
    serviceId: "",
    clientId: "",
    date: new Date().toISOString().split("T")[0],
    time: "",
    notes: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    initializeBusiness();
  }, []);

  async function initializeBusiness() {
    try {
      const id = await getCurrentBusinessId();
      setBusinessId(id);
    } catch (error) {
      console.error("Error initializing:", error);
    }
  }

  useEffect(() => {
    if (formData.serviceId && formData.date && businessId) {
      loadSlots();
    }
  }, [formData.serviceId, formData.date, businessId]);

  async function loadSlots() {
    try {
      const slots = await getAvailableSlots(
        businessId,
        formData.serviceId,
        new Date(formData.date)
      );
      setAvailableSlots(slots.filter((s: any) => s.available));
    } catch (err) {
      setAvailableSlots([]);
    }
  }

  async function handleCreateBooking(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.serviceId || !formData.date || !formData.time) {
      setError("Por favor completa todos los campos");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const [hours, minutes] = formData.time.split(":").map(Number);
      const startTime = new Date(formData.date);
      startTime.setHours(hours, minutes, 0, 0);

      const service = services.find((s) => s.id === formData.serviceId);
      const endTime = new Date(startTime);
      endTime.setMinutes(endTime.getMinutes() + (service?.durationMinutes || 30));

      await createBooking(businessId, {
        serviceId: formData.serviceId,
        clientId: formData.clientId || undefined,
        startTime,
        endTime,
        notes: formData.notes || undefined,
      });

      setSuccess("Cita creada correctamente");
      setShowModal(false);
      setFormData({
        serviceId: "",
        clientId: "",
        date: new Date().toISOString().split("T")[0],
        time: "",
        notes: "",
      });
    } catch (err: any) {
      setError(err.message || "Error al crear la cita");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <TopBar title="Agenda" subtitle="Gestiona tus citas y disponibilidad" />

      <div className="page-body">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button className="btn-secondary" style={{ padding: "8px 10px" }} onClick={() => {
              const newStart = new Date(currentWeekStart);
              newStart.setDate(newStart.getDate() - 7);
              setCurrentWeekStart(newStart);
            }}>
              <ChevronLeft size={18} />
            </button>
            <h3 style={{ fontSize: 18, fontWeight: 700, minWidth: 200, textAlign: "center" }}>
              {currentWeekStart.getDate()} — {new Date(currentWeekStart.getTime() + 6 * 24 * 60 * 60 * 1000).getDate()} {currentWeekStart.toLocaleString("es-MX", { month: "long" })}, {currentWeekStart.getFullYear()}
            </h3>
            <button className="btn-secondary" style={{ padding: "8px 10px" }} onClick={() => {
              const newStart = new Date(currentWeekStart);
              newStart.setDate(newStart.getDate() + 7);
              setCurrentWeekStart(newStart);
            }}>
              <ChevronRight size={18} />
            </button>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button className={viewMode === "week" ? "btn-primary" : "btn-secondary"} onClick={() => setViewMode("week")} style={{ padding: "8px 16px", fontSize: 13 }}>
              Semana
            </button>
            <button className={viewMode === "day" ? "btn-primary" : "btn-secondary"} onClick={() => setViewMode("day")} style={{ padding: "8px 16px", fontSize: 13 }}>
              Día
            </button>
            <button className="btn-success" style={{ padding: "8px 16px", fontSize: 13 }} onClick={() => setShowModal(true)}>
              <Plus size={14} /> Nueva Cita
            </button>
          </div>
        </div>

        <div className="card" style={{ overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: "70px repeat(6, 1fr)", borderBottom: "1px solid var(--color-border)" }}>
            <div style={{ padding: "14px 12px", background: "var(--color-bg-tertiary)", borderRight: "1px solid var(--color-border)" }} />
            {daysOfWeek.map((day, i) => {
              const date = new Date(currentWeekStart);
              date.setDate(date.getDate() + i);
              return (
                <div key={day} style={{ padding: "14px 16px", background: "var(--color-bg-tertiary)", borderRight: i < 5 ? "1px solid var(--color-border)" : "none", textAlign: "center" }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: 1 }}>{day}</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: date.toDateString() === new Date().toDateString() ? "var(--color-primary)" : "var(--color-text)", marginTop: 2 }}>
                    {date.getDate()}
                  </div>
                </div>
              );
            })}
          </div>

          {hours.map((hour) => (
            <div key={hour} style={{ display: "grid", gridTemplateColumns: "70px repeat(6, 1fr)", minHeight: 60, borderBottom: "1px solid var(--color-border-light)" }}>
              <div style={{ padding: "8px 12px", fontSize: 12, color: "var(--color-text-muted)", fontWeight: 500, borderRight: "1px solid var(--color-border)", textAlign: "right" }}>
                {hour}:00
              </div>
              {daysOfWeek.map((day, i) => {
                const key = `${day}-${hour}`;
                const apt = mockAppointments[key];
                return (
                  <div key={`${day}-${hour}`} style={{ borderRight: i < 5 ? "1px solid var(--color-border-light)" : "none", padding: 3, position: "relative" }}>
                    {apt && apt.map((a, j) => (
                      <div key={j} style={{ background: `${a.color}15`, border: `1px solid ${a.color}40`, borderLeft: `3px solid ${a.color}`, borderRadius: 6, padding: "6px 8px", height: a.span > 1 ? `${a.span * 60 - 8}px` : "auto", cursor: "pointer", transition: "all 0.15s", zIndex: 1, position: "relative" }}>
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

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Nueva Cita</h3>
                <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20 }}>✕</button>
              </div>
              <form onSubmit={handleCreateBooking}>
                <div className="modal-body">
                  {error && <div style={{ padding: "10px 14px", background: "#FEE2E2", color: "#DC2626", borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{error}</div>}
                  {success && <div style={{ padding: "10px 14px", background: "#D1FAE5", color: "#059669", borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{success}</div>}

                  <div className="form-group">
                    <label className="form-label">Servicio *</label>
                    <select className="form-select" value={formData.serviceId} onChange={(e) => setFormData({ ...formData, serviceId: e.target.value, time: "" })} required>
                      <option value="">Seleccionar servicio...</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.id}>{s.name} ({s.durationMinutes} min) - ${s.price}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Cliente</label>
                    <select className="form-select" value={formData.clientId} onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}>
                      <option value="">Seleccionar cliente...</option>
                      {clients.map((c) => (
                        <option key={c.id} value={c.id}>{c.firstName} {c.lastName}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Fecha *</label>
                    <input type="date" className="form-input" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value, time: "" })} required />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Horario *</label>
                    {availableSlots.length > 0 ? (
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                        {availableSlots.slice(0, 12).map((slot) => (
                          <button type="button" key={slot.time} onClick={() => setFormData({ ...formData, time: slot.time })} style={{
                            padding: "8px 12px", border: formData.time === slot.time ? "2px solid var(--color-primary)" : "1px solid var(--color-border)", borderRadius: 6, background: formData.time === slot.time ? "rgba(59,130,246,0.1)" : "transparent", cursor: "pointer", fontSize: 13
                          }}>
                            {slot.time}
                          </button>
                        ))}
                      </div>
                    ) : formData.serviceId ? (
                      <p style={{ fontSize: 13, color: "var(--color-text-muted)" }}>No hay horarios disponibles para esta fecha</p>
                    ) : (
                      <p style={{ fontSize: 13, color: "var(--color-text-muted)" }}>Selecciona un servicio primero</p>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Notas</label>
                    <textarea className="form-textarea" placeholder="Notas adicionales..." value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
                  <button type="submit" className="btn-primary" disabled={saving}>{saving ? "Guardando..." : "Crear Cita"}</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
