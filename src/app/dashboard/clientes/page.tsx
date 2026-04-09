"use client";

import TopBar from "@/components/layout/TopBar";
import { Plus, Search, Phone, Mail, Calendar, ChevronRight, FileText, Upload, X, Image, File, Trash2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { getCurrentBusinessId, getClients, createClient, updateClientNotes, updateClientNotesType } from "./actions/clients";
import { getClientFiles, uploadClientFile, deleteClientFile } from "./actions/files";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

interface ClientData {
  id: string;
  firstName: string;
  lastName: string;
  email: string | null;
  phone: string | null;
  birthDate: string | null;
  notes: string | null;
  notesType: string;
  totalServices: number;
  totalRevenue: number;
  createdAt: string;
  avatar: string;
}

interface ClientFile {
  id: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  description: string | null;
  uploadedAt: string;
}

const NOTES_TYPES = [
  { value: "Anotaciones", label: "Anotaciones" },
  { value: "Seguimiento de Obra", label: "Seguimiento de Obra" },
  { value: "Evolución Médica", label: "Evolución Médica" },
  { value: "Notas Legales", label: "Notas Legales" },
  { value: "Historial Académico", label: "Historial Académico" },
];

export default function ClientesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [clients, setClients] = useState<ClientData[]>([]);
  const [selectedClient, setSelectedClient] = useState<ClientData | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [clientFiles, setClientFiles] = useState<ClientFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [businessId, setBusinessId] = useState<string>("");
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    birthDate: "",
    notes: "",
    notesType: "Anotaciones",
  });

  useEffect(() => {
    initializeBusiness();
  }, []);

  async function initializeBusiness() {
    try {
      const id = await getCurrentBusinessId();
      setBusinessId(id);
      await loadClients(id);
    } catch (error) {
      console.error("Error initializing:", error);
      setLoading(false);
    }
  }

  useEffect(() => {
    if (selectedClient) {
      loadClientFiles(selectedClient.id);
    }
  }, [selectedClient]);

  async function loadClientFiles(clientId: string) {
    try {
      const files = await getClientFiles(clientId);
      setClientFiles(files as any);
    } catch (error) {
      console.error("Error loading files:", error);
    }
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0 || !selectedClient) return;

    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        // In production, this would upload to S3/Supabase Storage
        // For demo, we'll use a placeholder URL
        const fakeUrl = `https://placeholder.com/${file.name}`;
        
        await uploadClientFile(selectedClient.id, businessId, {
          fileName: file.name,
          fileUrl: fakeUrl,
          fileType: file.type.startsWith("image/") ? "image" : file.type === "application/pdf" ? "pdf" : "document",
          fileSize: file.size,
          description: `Archivo subido: ${file.name}`,
        });
      }
      loadClientFiles(selectedClient.id);
    } catch (error) {
      console.error("Error uploading file:", error);
    } finally {
      setUploading(false);
    }
  }

  async function handleDeleteFile(fileId: string) {
    if (!confirm("¿Eliminar este archivo?")) return;
    try {
      await deleteClientFile(fileId);
      if (selectedClient) {
        loadClientFiles(selectedClient.id);
      }
    } catch (error) {
      console.error("Error deleting file:", error);
    }
  }

  async function loadClients(bid?: string) {
    const id = bid || businessId;
    if (!id) return;
    try {
      const data = await getClients(id);
      setClients(data as any);
      if (data.length > 0 && !selectedClient) {
        setSelectedClient(data[0] as any);
      }
    } catch (error) {
      console.error("Error loading clients:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateClient(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await createClient(businessId, {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email || undefined,
        phone: formData.phone || undefined,
        birthDate: formData.birthDate ? new Date(formData.birthDate) : undefined,
        notes: formData.notes || undefined,
        notesType: formData.notesType,
      });
      setShowModal(false);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        birthDate: "",
        notes: "",
        notesType: "Anotaciones",
      });
      loadClients();
    } catch (error) {
      console.error("Error creating client:", error);
    } finally {
      setSaving(false);
    }
  }

  async function handleNotesTypeChange(clientId: string, notesType: string) {
    try {
      await updateClientNotesType(clientId, notesType);
      loadClients();
    } catch (error) {
      console.error("Error updating notes type:", error);
    }
  }

  const filtered = clients.filter((c) =>
    `${c.firstName} ${c.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const clientHistory = [
    { date: "15 Feb 2026", service: "Servicio 1", status: "Completado", price: "$800" },
    { date: "02 Ene 2026", service: "Servicio 2", status: "Completado", price: "$500" },
  ];

  return (
    <>
      <TopBar title="Clientes" subtitle="Gestión de clientes y expedientes" />
      <div className="page-body">
        <div style={{ display: "grid", gridTemplateColumns: "380px 1fr", gap: 24 }}>
          <div>
            <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
              <div style={{ position: "relative", flex: 1 }}>
                <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                <input
                  className="form-input"
                  placeholder="Buscar cliente..."
                  style={{ paddingLeft: 36 }}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="btn-primary" style={{ padding: "8px 14px" }} onClick={() => setShowModal(true)}>
                <Plus size={16} />
              </button>
            </div>
            <div className="card" style={{ overflow: "hidden" }}>
              {loading ? (
                <div style={{ padding: 40, textAlign: "center", color: "var(--color-text-muted)" }}>Cargando...</div>
              ) : filtered.length === 0 ? (
                <div style={{ padding: 40, textAlign: "center" }}>
                  <p style={{ color: "var(--color-text-muted)", marginBottom: 16 }}>No hay clientes</p>
                  <button className="btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> Agregar Cliente</button>
                </div>
              ) : (
                filtered.map((client) => (
                  <div
                    key={client.id}
                    onClick={() => setSelectedClient(client)}
                    style={{
                      padding: "14px 20px",
                      borderBottom: "1px solid var(--color-border-light)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      background: selectedClient?.id === client.id ? "rgba(59,130,246,0.08)" : "transparent",
                    }}
                  >
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: client.avatar, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 14 }}>
                      {client.firstName[0]}{client.lastName[0]}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{client.firstName} {client.lastName}</div>
                      <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{client.notesType}</div>
                    </div>
                    <ChevronRight size={16} color="var(--color-text-muted)" />
                  </div>
                ))
              )}
            </div>
          </div>
          {selectedClient && (
            <div>
              <div className="card" style={{ padding: 24, marginBottom: 20 }}>
                <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                  <div style={{ width: 64, height: 64, borderRadius: "50%", background: selectedClient.avatar, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 800, fontSize: 22 }}>
                    {selectedClient.firstName[0]}{selectedClient.lastName[0]}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{selectedClient.firstName} {selectedClient.lastName}</h3>
                    <div style={{ display: "flex", gap: 20, fontSize: 13, color: "var(--color-text-muted)" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Phone size={13} /> {selectedClient.phone || "--"}</span>
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Mail size={13} /> {selectedClient.email || "--"}</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="btn-primary" style={{ fontSize: 13, padding: "8px 14px" }}><FileText size={14} /> Nueva Nota</button>
                    <button 
                      className="btn-secondary" 
                      style={{ fontSize: 13, padding: "8px 14px" }}
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploading}
                    >
                      <Upload size={14} /> {uploading ? "Subiendo..." : "Subir Archivo"}
                    </button>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      multiple
                      accept="image/*,.pdf,.doc,.docx"
                      style={{ display: "none" }}
                    />
                  </div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 20 }}>
                <div className="card" style={{ padding: "16px 20px", textAlign: "center" }}>
                  <div style={{ fontSize: 24, fontWeight: 800, color: "var(--color-primary)" }}>{selectedClient.totalServices}</div>
                  <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>Servicios Totales</div>
                </div>
                <div className="card" style={{ padding: "16px 20px", textAlign: "center" }}>
                  <div style={{ fontSize: 24, fontWeight: 800, color: "#10B981" }}>${selectedClient.totalRevenue.toLocaleString()}</div>
                  <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>Total Facturado</div>
                </div>
                <div className="card" style={{ padding: "16px 20px", textAlign: "center" }}>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{selectedClient.notesType}</div>
                  <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>Tipo de Notas</div>
                </div>
              </div>
              <div className="card" style={{ padding: 16, marginBottom: 20 }}>
                <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Tipo de Expediente</h4>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {NOTES_TYPES.map((type) => (
                    <button
                      key={type.value}
                      onClick={() => handleNotesTypeChange(selectedClient.id, type.value)}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "var(--radius-sm)",
                        border: selectedClient.notesType === type.value ? "2px solid var(--color-primary)" : "1px solid var(--color-border)",
                        background: selectedClient.notesType === type.value ? "rgba(59,130,246,0.1)" : "transparent",
                        cursor: "pointer",
                        fontSize: 13,
                      }}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="card" style={{ overflow: "hidden" }}>
                <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--color-border)" }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700 }}>Historial de Servicios</h3>
                </div>
                <table className="data-table">
                  <thead><tr><th>Fecha</th><th>Servicio</th><th>Estado</th><th>Precio</th></tr></thead>
                  <tbody>
                    {clientHistory.map((item, i) => (
                      <tr key={i}><td style={{ fontWeight: 500 }}>{item.date}</td><td>{item.service}</td><td><span className="badge badge-success">{item.status}</span></td><td style={{ fontWeight: 600 }}>{item.price}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Files Section */}
              <div className="card" style={{ marginTop: 20, padding: 16 }}>
                <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Archivos Adjuntos</h4>
                {clientFiles.length === 0 ? (
                  <p style={{ color: "var(--color-text-muted)", fontSize: 13 }}>No hay archivos subidos</p>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {clientFiles.map((file) => (
                      <div key={file.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 12px", background: "var(--color-bg-tertiary)", borderRadius: 8 }}>
                        {file.fileType === "image" ? <Image size={20} /> : <File size={20} />}
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 13, fontWeight: 500 }}>{file.fileName}</div>
                          <div style={{ fontSize: 11, color: "var(--color-text-muted)" }}>{formatFileSize(file.fileSize)}</div>
                        </div>
                        <button onClick={() => handleDeleteFile(file.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#EF4444" }}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Nuevo Cliente</h3>
                <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20 }}>✕</button>
              </div>
              <form onSubmit={handleCreateClient}>
                <div className="modal-body">
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div className="form-group">
                      <label className="form-label">Nombre</label>
                      <input className="form-input" placeholder="Nombre" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Apellidos</label>
                      <input className="form-input" placeholder="Apellidos" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input className="form-input" type="email" placeholder="correo@ejemplo.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Teléfono</label>
                    <input className="form-input" placeholder="+52 55 1234 5678" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Tipo de Expediente</label>
                    <select className="form-select" value={formData.notesType} onChange={(e) => setFormData({ ...formData, notesType: e.target.value })}>
                      {NOTES_TYPES.map((type) => (<option key={type.value} value={type.value}>{type.label}</option>))}
                    </select>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
                  <button type="submit" className="btn-primary" disabled={saving}>{saving ? "Guardando..." : "Crear Cliente"}</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}