"use client";

import TopBar from "@/components/layout/TopBar";
import { Plus, ArrowLeft, Trash2, Pencil, TrendingDown } from "lucide-react";
import { useState, useEffect } from "react";
import { createFinanceRecord, getFinanceCategories, getFinanceRecords } from "../actions/finance";

interface Category {
  id: string;
  name: string;
  icon: string | null;
}

interface FinanceRecord {
  id: string;
  concept: string;
  amount: string;
  date: string;
  status: string;
  category: Category | null;
}

export default function GastosPage() {
  const [showModal, setShowModal] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [records, setRecords] = useState<FinanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    concept: "",
    categoryId: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    status: "COMPLETED",
    notes: "",
    isRecurring: false,
    recurrenceRule: "",
  });

  const businessId = "demo-business-id";

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [cats, recs] = await Promise.all([
        getFinanceCategories(businessId),
        getFinanceRecords(businessId, { type: "EXPENSE" }),
      ]);
      setCategories(cats.filter((c: any) => c.type === "EXPENSE"));
      setRecords(recs as any);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    
    try {
      await createFinanceRecord(businessId, {
        type: "EXPENSE",
        concept: formData.concept,
        categoryId: formData.categoryId || undefined,
        amount: parseFloat(formData.amount),
        status: formData.status as any,
        date: new Date(formData.date),
        notes: formData.notes || undefined,
        isRecurring: formData.isRecurring,
        recurrenceRule: formData.recurrenceRule || undefined,
      });
      
      setShowModal(false);
      setFormData({
        concept: "",
        categoryId: "",
        amount: "",
        date: new Date().toISOString().split("T")[0],
        status: "COMPLETED",
        notes: "",
        isRecurring: false,
        recurrenceRule: "",
      });
      loadData();
    } catch (error) {
      console.error("Error creating record:", error);
      alert("Error al guardar el gasto");
    } finally {
      setSaving(false);
    }
  }

  const totalExpenses = records.reduce((sum, r) => sum + Number(r.amount), 0);

  return (
    <>
      <TopBar title="Egresos" subtitle="Gestiona los gastos de tu negocio" />

      <div className="page-body">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button 
              onClick={() => window.location.href = "/dashboard/finanzas"}
              style={{ background: "none", border: "none", cursor: "pointer", padding: 8 }}
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700 }}>Egresos</h2>
              <p style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
                Total: <span style={{ color: "#EF4444", fontWeight: 700 }}>${totalExpenses.toLocaleString()}</span>
              </p>
            </div>
          </div>
          <button className="btn-danger" onClick={() => setShowModal(true)}>
            <Plus size={16} /> Nuevo Gasto
          </button>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: 40, color: "var(--color-text-muted)" }}>
            Cargando...
          </div>
        ) : records.length === 0 ? (
          <div className="card" style={{ textAlign: "center", padding: 60 }}>
            <div style={{ marginBottom: 16 }}>
              <TrendingDown size={48} style={{ color: "var(--color-text-muted)" }} />
            </div>
            <h3 style={{ marginBottom: 8 }}>No hay gastos registrados</h3>
            <p style={{ color: "var(--color-text-muted)", marginBottom: 20 }}>
              Comienza a registrar tus egresos para tener control de tus finanzas.
            </p>
            <button className="btn-danger" onClick={() => setShowModal(true)}>
              <Plus size={16} /> Registrar Primer Gasto
            </button>
          </div>
        ) : (
          <div className="card" style={{ overflow: "hidden" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Concepto</th>
                  <th>Categoría</th>
                  <th>Monto</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record.id}>
                    <td style={{ fontSize: 13 }}>
                      {new Date(record.date).toLocaleDateString("es-MX")}
                    </td>
                    <td style={{ fontWeight: 500 }}>{record.concept}</td>
                    <td>
                      {record.category ? (
                        <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <span>{record.category.icon}</span>
                          {record.category.name}
                        </span>
                      ) : (
                        <span style={{ color: "var(--color-text-muted)" }}>-</span>
                      )}
                    </td>
                    <td style={{ fontWeight: 700, color: "#EF4444" }}>
                      -${Number(record.amount).toLocaleString()}
                    </td>
                    <td>
                      <span className={`badge ${record.status === "COMPLETED" ? "badge-success" : "badge-warning"}`}>
                        {record.status === "COMPLETED" ? "Pagado" : "Por pagar"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Nuevo Gasto</h3>
                <button 
                  onClick={() => setShowModal(false)} 
                  style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "var(--color-text-muted)" }}
                >
                  ✕
                </button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="form-group">
                    <label className="form-label">Concepto</label>
                    <input
                      className="form-input"
                      placeholder="Ej: Compra de materiales"
                      value={formData.concept}
                      onChange={(e) => setFormData({ ...formData, concept: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Categoría</label>
                    <select
                      className="form-select"
                      value={formData.categoryId}
                      onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                      required
                    >
                      <option value="">Seleccionar categoría</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.icon} {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div className="form-group">
                      <label className="form-label">Monto (MXN)</label>
                      <input
                        className="form-input"
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Fecha</label>
                      <input
                        className="form-input"
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Estado</label>
                    <select
                      className="form-select"
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    >
                      <option value="COMPLETED">Pagado</option>
                      <option value="PENDING">Por pagar</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Notas (opcional)</label>
                    <textarea
                      className="form-input"
                      rows={2}
                      placeholder="Notas adicionales..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <input
                        type="checkbox"
                        checked={formData.isRecurring}
                        onChange={(e) => setFormData({ ...formData, isRecurring: e.target.checked })}
                      />
                      Gasto recurrente
                    </label>
                    {formData.isRecurring && (
                      <select
                        className="form-select"
                        style={{ marginTop: 8 }}
                        value={formData.recurrenceRule}
                        onChange={(e) => setFormData({ ...formData, recurrenceRule: e.target.value })}
                      >
                        <option value="">Frecuencia</option>
                        <option value="weekly">Semanal</option>
                        <option value="monthly">Mensual</option>
                        <option value="quarterly">Trimestral</option>
                        <option value="yearly">Anual</option>
                      </select>
                    )}
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn-danger" disabled={saving}>
                    {saving ? "Guardando..." : "Guardar Gasto"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}