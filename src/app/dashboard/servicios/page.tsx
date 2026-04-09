"use client";

import TopBar from "@/components/layout/TopBar";
import { Plus, Search, Edit, Trash2, Clock, DollarSign, Package, ToggleLeft, ToggleRight, X } from "lucide-react";
import { useState, useEffect } from "react";
import { getServices, createService, updateService, deleteService, toggleServiceActive } from "./actions/services";

interface Service {
  id: string;
  name: string;
  description: string | null;
  durationMinutes: number;
  price: number;
  isActive: boolean;
}

const mockServices: Service[] = [
  { id: "1", name: "Consulta General", description: "Evaluación y diagnóstico inicial", durationMinutes: 30, price: 500, isActive: true },
  { id: "2", name: "Limpieza Dental", description: "Limpieza profunda con ultrasonido", durationMinutes: 45, price: 800, isActive: true },
  { id: "3", name: "Tratamiento de Canal", description: "Endodoncia completa", durationMinutes: 90, price: 3500, isActive: true },
  { id: "4", name: "Extracción Simple", description: "Extracción sin complicaciones", durationMinutes: 30, price: 1200, isActive: true },
  { id: "5", name: "Corona Dental", description: "Preparación y colocación", durationMinutes: 60, price: 5000, isActive: true },
  { id: "6", name: "Blanqueamiento", description: "Con láser", durationMinutes: 60, price: 2500, isActive: false },
  { id: "7", name: "Resina / Obturación", description: "Resina compuesta", durationMinutes: 45, price: 900, isActive: true },
];

const businessId = "demo-business-id";

export default function ServiciosPage() {
  const [services, setServices] = useState<Service[]>(mockServices);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    durationMinutes: "30",
    price: "",
  });

  useEffect(() => {
    loadServices();
  }, []);

  async function loadServices() {
    try {
      const data = await getServices(businessId);
      if (data.length > 0) {
        setServices(data as any);
      }
    } catch (err) {
      console.log("Using mock data");
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.name || !formData.price) {
      setError("Completa los campos requeridos");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await createService(businessId, {
        name: formData.name,
        description: formData.description || undefined,
        durationMinutes: parseInt(formData.durationMinutes),
        price: parseFloat(formData.price),
      });
      setSuccess("Servicio creado correctamente");
      setShowModal(false);
      setFormData({ name: "", description: "", durationMinutes: "30", price: "" });
      loadServices();
    } catch (err: any) {
      setError(err.message || "Error al crear servicio");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!editingService || !formData.name || !formData.price) {
      setError("Completa los campos requeridos");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await updateService(editingService.id, {
        name: formData.name,
        description: formData.description || undefined,
        durationMinutes: parseInt(formData.durationMinutes),
        price: parseFloat(formData.price),
      });
      setSuccess("Servicio actualizado correctamente");
      setShowEditModal(false);
      setEditingService(null);
      setFormData({ name: "", description: "", durationMinutes: "30", price: "" });
      loadServices();
    } catch (err: any) {
      setError(err.message || "Error al actualizar servicio");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(serviceId: string) {
    if (!confirm("¿Estás seguro de eliminar este servicio?")) return;

    try {
      await deleteService(serviceId);
      setSuccess("Servicio eliminado correctamente");
      loadServices();
    } catch (err: any) {
      setError(err.message || "Error al eliminar servicio");
    }
  }

  async function handleToggle(service: Service) {
    try {
      await toggleServiceActive(service.id);
      loadServices();
    } catch (err: any) {
      setError(err.message || "Error al cambiar estado");
    }
  }

  function openEditModal(service: Service) {
    setEditingService(service);
    setFormData({
      name: service.name,
      description: service.description || "",
      durationMinutes: service.durationMinutes.toString(),
      price: service.price.toString(),
    });
    setShowEditModal(true);
  }

  const filtered = services.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <TopBar title="Servicios" subtitle="Administra los servicios que ofrece tu consultorio" />

      <div className="page-body">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div style={{ position: "relative" }}>
            <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
            <input type="text" placeholder="Buscar servicio..." className="form-input" style={{ paddingLeft: 36, width: 300 }} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          <button className="btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={16} /> Nuevo Servicio
          </button>
        </div>

        {error && <div style={{ padding: "10px 14px", background: "#FEE2E2", color: "#DC2626", borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{error}</div>}
        {success && <div style={{ padding: "10px 14px", background: "#D1FAE5", color: "#059669", borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{success}</div>}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 20 }}>
          {filtered.map((service) => (
            <div key={service.id} className="card" style={{ padding: 0, overflow: "hidden", opacity: service.isActive ? 1 : 0.6 }}>
              <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--color-border-light)", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <h4 style={{ fontSize: 16, fontWeight: 700, color: "var(--color-text)", marginBottom: 4 }}>{service.name}</h4>
                  <p style={{ fontSize: 13, color: "var(--color-text-muted)", lineHeight: 1.5 }}>{service.description}</p>
                </div>
                <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
                  <button style={{ background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 6, color: "var(--color-text-muted)" }} onClick={() => openEditModal(service)}>
                    <Edit size={15} />
                  </button>
                  <button style={{ background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 6, color: "var(--color-text-muted)" }} onClick={() => handleDelete(service.id)}>
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <div style={{ padding: "16px 24px", display: "flex", gap: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <Clock size={14} color="var(--color-primary)" />
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{service.durationMinutes} min</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <DollarSign size={14} color="#10B981" />
                  <span style={{ fontSize: 14, fontWeight: 600 }}>${Number(service.price).toLocaleString()}</span>
                </div>
              </div>

              <div style={{ padding: "12px 24px", borderTop: "1px solid var(--color-border-light)", background: "var(--color-bg-tertiary)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
                  {service.isActive ? "Activo" : "Inactivo"}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }} onClick={() => handleToggle(service)}>
                  {service.isActive ? <ToggleRight size={20} color="#10B981" /> : <ToggleLeft size={20} color="var(--color-text-muted)" />}
                  <span style={{ fontSize: 12, fontWeight: 500, color: service.isActive ? "#10B981" : "var(--color-text-muted)" }}>
                    {service.isActive ? "Activo" : "Inactivo"}
                  </span>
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
                <h3>Nuevo Servicio</h3>
                <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20 }}>✕</button>
              </div>
              <form onSubmit={handleCreate}>
                <div className="modal-body">
                  <div className="form-group">
                    <label className="form-label">Nombre del Servicio *</label>
                    <input className="form-input" placeholder="Ej: Consulta General" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Descripción</label>
                    <textarea className="form-textarea" placeholder="Describe el servicio..." value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div className="form-group">
                      <label className="form-label">Duración (minutos) *</label>
                      <input className="form-input" type="number" placeholder="30" value={formData.durationMinutes} onChange={(e) => setFormData({ ...formData, durationMinutes: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Precio (MXN) *</label>
                      <input className="form-input" type="number" placeholder="500" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} required />
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
                  <button type="submit" className="btn-primary" disabled={saving}>{saving ? "Guardando..." : "Crear Servicio"}</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Edit Modal */}
        {showEditModal && editingService && (
          <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Editar Servicio</h3>
                <button onClick={() => setShowEditModal(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20 }}>✕</button>
              </div>
              <form onSubmit={handleUpdate}>
                <div className="modal-body">
                  <div className="form-group">
                    <label className="form-label">Nombre del Servicio *</label>
                    <input className="form-input" placeholder="Ej: Consulta General" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Descripción</label>
                    <textarea className="form-textarea" placeholder="Describe el servicio..." value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div className="form-group">
                      <label className="form-label">Duración (minutos) *</label>
                      <input className="form-input" type="number" placeholder="30" value={formData.durationMinutes} onChange={(e) => setFormData({ ...formData, durationMinutes: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Precio (MXN) *</label>
                      <input className="form-input" type="number" placeholder="500" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} required />
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn-secondary" onClick={() => setShowEditModal(false)}>Cancelar</button>
                  <button type="submit" className="btn-primary" disabled={saving}>{saving ? "Guardando..." : "Guardar Cambios"}</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
