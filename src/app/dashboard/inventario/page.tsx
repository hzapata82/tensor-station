"use client";

import TopBar from "@/components/layout/TopBar";
import { Plus, Minus, Search, ArrowUpCircle, ArrowDownCircle, AlertTriangle, X, Edit, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import { getInventoryItems, createInventoryItem, addInventoryMovement, getInventoryMovements } from "./actions/inventory";

interface InventoryItem {
  id: string;
  name: string;
  description: string | null;
  category: string;
  quantity: number;
  minStock: number;
  unitPrice: number;
  unit: string;
}

interface Movement {
  id: string;
  type: string;
  quantity: number;
  reason: string | null;
  createdAt: Date;
  inventoryItem: { name: string };
}

const mockItems: InventoryItem[] = [
  { id: "1", name: "Guantes de Látex", description: "Caja con 100 unidades, talla M", category: "CONSUMABLE", quantity: 45, minStock: 10, unitPrice: 5.50, unit: "cajas" },
  { id: "2", name: "Resina Compuesta", description: "Jeringa 4g, color A2", category: "MATERIAL", quantity: 3, minStock: 5, unitPrice: 42.00, unit: "jeringas" },
  { id: "3", name: "Anestesia Local", description: "Lidocaína 2% con epinefrina", category: "CONSUMABLE", quantity: 12, minStock: 8, unitPrice: 1.20, unit: "cartuchos" },
  { id: "4", name: "Mascarillas Quirúrgicas", description: "Caja con 50 unidades", category: "CONSUMABLE", quantity: 38, minStock: 5, unitPrice: 3.50, unit: "cajas" },
  { id: "5", name: "Fresa de Diamante", description: "Set de 10 fresas variadas", category: "TOOL", quantity: 2, minStock: 3, unitPrice: 85.00, unit: "sets" },
  { id: "6", name: "Hilo de Sutura", description: "Seda negra 3-0", category: "MATERIAL", quantity: 15, minStock: 5, unitPrice: 12.00, unit: "sobres" },
  { id: "7", name: "Cemento Dental", description: "Ionómero de vidrio", category: "MATERIAL", quantity: 6, minStock: 4, unitPrice: 35.00, unit: "frascos" },
  { id: "8", name: "Pasta Profiláctica", description: "Pasta para profilaxis dental", category: "CONSUMABLE", quantity: 22, minStock: 5, unitPrice: 8.00, unit: "tubos" },
  { id: "9", name: "Limas Endodónticas", description: "Kit de limas K-file #15-40", category: "TOOL", quantity: 8, minStock: 3, unitPrice: 45.00, unit: "kits" },
  { id: "10", name: "Gutapercha", description: "Puntas de gutapercha", category: "MATERIAL", quantity: 4, minStock: 3, unitPrice: 18.00, unit: "cajas" },
];

const mockMovements: Movement[] = [
  { id: "1", type: "ENTRY", quantity: 10, reason: "Compra de reabastecimiento", createdAt: new Date("2026-02-25T09:30:00"), inventoryItem: { name: "Guantes de Látex" } },
  { id: "2", type: "EXIT", quantity: 1, reason: "Servicio #142", createdAt: new Date("2026-02-24T14:15:00"), inventoryItem: { name: "Resina Compuesta" } },
  { id: "3", type: "EXIT", quantity: 2, reason: "Servicio #141", createdAt: new Date("2026-02-24T11:00:00"), inventoryItem: { name: "Anestesia Local" } },
  { id: "4", type: "ENTRY", quantity: 5, reason: "Manual", createdAt: new Date("2026-02-23T16:20:00"), inventoryItem: { name: "Mascarillas" } },
  { id: "5", type: "EXIT", quantity: 1, reason: "Servicio #140", createdAt: new Date("2026-02-23T10:45:00"), inventoryItem: { name: "Fresa de Diamante" } },
];

const CATEGORY_LABELS: Record<string, string> = {
  CONSUMABLE: "Consumible",
  MATERIAL: "Material",
  TOOL: "Herramienta",
  EQUIPMENT: "Equipo",
  OTHER: "Otro",
};

const businessId = "demo-business-id";

export default function InventarioPage() {
  const [items, setItems] = useState<InventoryItem[]>(mockItems);
  const [movements, setMovements] = useState<Movement[]>(mockMovements);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [showEntryModal, setShowEntryModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [showNewItemModal, setShowNewItemModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [selectedItem, setSelectedItem] = useState("");
  const [movementQty, setMovementQty] = useState("");
  const [movementReason, setMovementReason] = useState("");

  const [newItem, setNewItem] = useState({
    name: "",
    description: "",
    category: "CONSUMABLE",
    quantity: "",
    minStock: "",
    unitPrice: "",
    unit: "unidad",
  });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [invItems, invMovements] = await Promise.all([
        getInventoryItems(businessId),
        getInventoryMovements(businessId),
      ]);
      if (invItems.length > 0) {
        setItems(invItems as any);
      }
      if (invMovements.length > 0) {
        setMovements(invMovements as any);
      }
    } catch (err) {
      console.log("Using mock data");
    } finally {
      setLoading(false);
    }
  }

  function getStatus(item: InventoryItem) {
    if (item.quantity <= item.minStock * 0.5) return "low";
    if (item.quantity <= item.minStock) return "moderate";
    return "ok";
  }

  async function handleEntry(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedItem || !movementQty) {
      setError("Completa los campos requeridos");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await addInventoryMovement(selectedItem, {
        type: "ENTRY",
        quantity: parseFloat(movementQty),
        reason: movementReason || "Entrada manual",
      });
      setSuccess("Entrada registrada correctamente");
      setShowEntryModal(false);
      setSelectedItem("");
      setMovementQty("");
      setMovementReason("");
      loadData();
    } catch (err: any) {
      setError(err.message || "Error al registrar entrada");
    } finally {
      setSaving(false);
    }
  }

  async function handleExit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedItem || !movementQty) {
      setError("Completa los campos requeridos");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await addInventoryMovement(selectedItem, {
        type: "EXIT",
        quantity: parseFloat(movementQty),
        reason: movementReason || "Salida manual",
      });
      setSuccess("Salida registrada correctamente");
      setShowExitModal(false);
      setSelectedItem("");
      setMovementQty("");
      setMovementReason("");
      loadData();
    } catch (err: any) {
      setError(err.message || "Error al registrar salida");
    } finally {
      setSaving(false);
    }
  }

  async function handleCreateItem(e: React.FormEvent) {
    e.preventDefault();
    if (!newItem.name || !newItem.quantity) {
      setError("Completa los campos requeridos");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await createInventoryItem(businessId, {
        name: newItem.name,
        description: newItem.description || undefined,
        category: newItem.category as any,
        quantity: parseFloat(newItem.quantity),
        minStock: parseFloat(newItem.minStock) || 0,
        unitPrice: parseFloat(newItem.unitPrice) || 0,
        unit: newItem.unit,
      });
      setSuccess("Material creado correctamente");
      setShowNewItemModal(false);
      setNewItem({ name: "", description: "", category: "CONSUMABLE", quantity: "", minStock: "", unitPrice: "", unit: "unidad" });
      loadData();
    } catch (err: any) {
      setError(err.message || "Error al crear material");
    } finally {
      setSaving(false);
    }
  }

  const filtered = items.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const lowStockItems = items.filter((i) => getStatus(i) === "low");

  return (
    <>
      <TopBar title="Inventario" subtitle="Control de herramientas, materiales y consumibles" />

      <div className="page-body">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24 }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ position: "relative" }}>
                  <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                  <input className="form-input" placeholder="Buscar material..." style={{ paddingLeft: 36, width: 250 }} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                </div>
                <select className="form-select" style={{ width: 150 }} value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                  <option value="all">Todas</option>
                  <option value="CONSUMABLE">Consumible</option>
                  <option value="MATERIAL">Material</option>
                  <option value="TOOL">Herramienta</option>
                </select>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn-success" onClick={() => setShowNewItemModal(true)}>
                  <Plus size={14} /> Nuevo Item
                </button>
                <button className="btn-primary" onClick={() => setShowEntryModal(true)}>
                  <Plus size={14} /> Entrada
                </button>
                <button className="btn-danger" onClick={() => setShowExitModal(true)}>
                  <Minus size={14} /> Salida
                </button>
              </div>
            </div>

            {lowStockItems.length > 0 && (
              <div style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "var(--radius-md)", padding: "12px 16px", marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
                <AlertTriangle size={16} color="#EF4444" />
                <span style={{ fontSize: 13, color: "#EF4444", fontWeight: 500 }}>
                  {lowStockItems.length} items con stock bajo — requieren reabastecimiento
                </span>
              </div>
            )}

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
                  {filtered.map((item) => {
                    const status = getStatus(item);
                    return (
                      <tr key={item.id} style={{ cursor: "pointer" }}>
                        <td>
                          <div style={{ fontWeight: 600 }}>{item.name}</div>
                          <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{item.description}</div>
                        </td>
                        <td><span className="badge badge-info">{CATEGORY_LABELS[item.category] || item.category}</span></td>
                        <td style={{ fontWeight: 700, fontSize: 16, color: status === "low" ? "#EF4444" : "var(--color-text)" }}>
                          {item.quantity}
                          <span style={{ fontSize: 12, fontWeight: 400, color: "var(--color-text-muted)", marginLeft: 4 }}>{item.unit}</span>
                        </td>
                        <td style={{ color: "var(--color-text-muted)" }}>{item.minStock}</td>
                        <td>${Number(item.unitPrice).toFixed(2)}</td>
                        <td>
                          <span className={status === "ok" ? "badge badge-success" : status === "moderate" ? "badge badge-warning" : "badge badge-danger"}>
                            {status === "ok" ? "Disponible" : status === "moderate" ? "Moderado" : "Bajo"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <div className="card" style={{ overflow: "hidden" }}>
              <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--color-border)" }}>
                <h3 style={{ fontSize: 15, fontWeight: 700 }}>Movimientos Recientes</h3>
              </div>
              {movements.slice(0, 5).map((mv, i) => (
                <div key={i} style={{ padding: "12px 20px", borderBottom: i < 4 ? "1px solid var(--color-border-light)" : "none", display: "flex", alignItems: "flex-start", gap: 10 }}>
                  {mv.type === "ENTRY" ? <ArrowUpCircle size={18} color="#10B981" style={{ flexShrink: 0, marginTop: 2 }} /> : <ArrowDownCircle size={18} color="#EF4444" style={{ flexShrink: 0, marginTop: 2 }} />}
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{mv.inventoryItem.name}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: mv.type === "ENTRY" ? "#10B981" : "#EF4444" }}>
                      {mv.type === "ENTRY" ? "+" : "-"}{mv.quantity}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--color-text-muted)", marginTop: 2 }}>
                      {new Date(mv.createdAt).toLocaleDateString("es-MX")} · {mv.reason || "Manual"}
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
                <button onClick={() => setShowEntryModal(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20 }}>✕</button>
              </div>
              <form onSubmit={handleEntry}>
                <div className="modal-body">
                  {error && <div style={{ padding: "10px 14px", background: "#FEE2E2", color: "#DC2626", borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{error}</div>}
                  {success && <div style={{ padding: "10px 14px", background: "#D1FAE5", color: "#059669", borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{success}</div>}
                  <div className="form-group">
                    <label className="form-label">Material *</label>
                    <select className="form-select" value={selectedItem} onChange={(e) => setSelectedItem(e.target.value)} required>
                      <option value="">Seleccionar material...</option>
                      {items.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Cantidad *</label>
                    <input className="form-input" type="number" step="0.01" placeholder="10" value={movementQty} onChange={(e) => setMovementQty(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Motivo</label>
                    <input className="form-input" placeholder="Ej: Compra de reabastecimiento" value={movementReason} onChange={(e) => setMovementReason(e.target.value)} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn-secondary" onClick={() => setShowEntryModal(false)}>Cancelar</button>
                  <button type="submit" className="btn-success" disabled={saving}>{saving ? "Guardando..." : "Registrar Entrada"}</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Exit Modal */}
        {showExitModal && (
          <div className="modal-overlay" onClick={() => setShowExitModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>📤 Salida de Material</h3>
                <button onClick={() => setShowExitModal(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20 }}>✕</button>
              </div>
              <form onSubmit={handleExit}>
                <div className="modal-body">
                  {error && <div style={{ padding: "10px 14px", background: "#FEE2E2", color: "#DC2626", borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{error}</div>}
                  {success && <div style={{ padding: "10px 14px", background: "#D1FAE5", color: "#059669", borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{success}</div>}
                  <div className="form-group">
                    <label className="form-label">Material *</label>
                    <select className="form-select" value={selectedItem} onChange={(e) => setSelectedItem(e.target.value)} required>
                      <option value="">Seleccionar material...</option>
                      {items.map((i) => <option key={i.id} value={i.id}>{i.name} (Stock: {i.quantity} {i.unit})</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Cantidad *</label>
                    <input className="form-input" type="number" step="0.01" placeholder="2" value={movementQty} onChange={(e) => setMovementQty(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Motivo</label>
                    <input className="form-input" placeholder="Ej: Servicio #142" value={movementReason} onChange={(e) => setMovementReason(e.target.value)} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn-secondary" onClick={() => setShowExitModal(false)}>Cancelar</button>
                  <button type="submit" className="btn-danger" disabled={saving}>{saving ? "Guardando..." : "Registrar Salida"}</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* New Item Modal */}
        {showNewItemModal && (
          <div className="modal-overlay" onClick={() => setShowNewItemModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>➕ Nuevo Material</h3>
                <button onClick={() => setShowNewItemModal(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20 }}>✕</button>
              </div>
              <form onSubmit={handleCreateItem}>
                <div className="modal-body">
                  {error && <div style={{ padding: "10px 14px", background: "#FEE2E2", color: "#DC2626", borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{error}</div>}
                  {success && <div style={{ padding: "10px 14px", background: "#D1FAE5", color: "#059669", borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{success}</div>}
                  <div className="form-group">
                    <label className="form-label">Nombre *</label>
                    <input className="form-input" placeholder="Ej: Guantes de Látex" value={newItem.name} onChange={(e) => setNewItem({ ...newItem, name: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Descripción</label>
                    <input className="form-input" placeholder="Descripción del material" value={newItem.description} onChange={(e) => setNewItem({ ...newItem, description: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Categoría</label>
                    <select className="form-select" value={newItem.category} onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}>
                      <option value="CONSUMABLE">Consumible</option>
                      <option value="MATERIAL">Material</option>
                      <option value="TOOL">Herramienta</option>
                      <option value="EQUIPMENT">Equipo</option>
                    </select>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div className="form-group">
                      <label className="form-label">Cantidad inicial *</label>
                      <input className="form-input" type="number" step="0.01" placeholder="0" value={newItem.quantity} onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Stock mínimo</label>
                      <input className="form-input" type="number" step="0.01" placeholder="5" value={newItem.minStock} onChange={(e) => setNewItem({ ...newItem, minStock: e.target.value })} />
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div className="form-group">
                      <label className="form-label">Precio unitario</label>
                      <input className="form-input" type="number" step="0.01" placeholder="0.00" value={newItem.unitPrice} onChange={(e) => setNewItem({ ...newItem, unitPrice: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Unidad</label>
                      <input className="form-input" placeholder="unidad" value={newItem.unit} onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })} />
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn-secondary" onClick={() => setShowNewItemModal(false)}>Cancelar</button>
                  <button type="submit" className="btn-primary" disabled={saving}>{saving ? "Guardando..." : "Crear Material"}</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
