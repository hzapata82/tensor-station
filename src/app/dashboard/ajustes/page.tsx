"use client";

import TopBar from "@/components/layout/TopBar";
import { Save, Upload, User, Building, Shield, Bell, Palette } from "lucide-react";
import { useState, useEffect } from "react";
import { updateUserProfile, updateBusiness, getBusinessSettings, getUserSettings } from "./actions/settings";

const tabs = [
  { key: "profile", label: "Perfil Profesional", icon: User },
  { key: "business", label: "Consultorio", icon: Building },
  { key: "notifications", label: "Notificaciones", icon: Bell },
  { key: "security", label: "Seguridad", icon: Shield },
  { key: "appearance", label: "Apariencia", icon: Palette },
];

const mockUser = {
  id: "1",
  name: "Dr. Juan Zapata Hernández",
  email: "dr.zapata@email.com",
  phone: "+52 55 1234 5678",
  professionalLicense: "12345678",
  specialty: "Odontología General",
  image: null,
};

const mockBusiness = {
  name: "Clínica Dental Zapata",
  address: "Av. Revolución 123, Col. Centro",
  city: "Ciudad de México",
  state: "CDMX",
  phone: "+52 55 9876 5432",
  logo: null,
};

const businessId = "demo-business-id";
const userId = "demo-user-id";

export default function AjustesPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [profileData, setProfileData] = useState({
    firstName: "Dr. Juan",
    lastName: "Zapata Hernández",
    email: "dr.zapata@email.com",
    phone: "+52 55 1234 5678",
    professionalLicense: "12345678",
    specialty: "Odontología General",
  });

  const [businessData, setBusinessData] = useState({
    name: "Clínica Dental Zapata",
    address: "Av. Revolución 123, Col. Centro",
    city: "Ciudad de México",
    state: "CDMX",
    phone: "+52 55 9876 5432",
  });

  const [notifications, setNotifications] = useState({
    reminder24h: true,
    reminder12h: true,
    reminder4h: true,
    reminder1h: true,
    paymentConfirmation: true,
    ratingInvite: true,
    email: true,
    whatsapp: false,
    telegram: true,
  });

  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [appearance, setAppearance] = useState({
    theme: "light",
    primaryColor: "#3B82F6",
  });

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    try {
      const [userData, businessDataResult] = await Promise.all([
        getUserSettings(userId),
        getBusinessSettings(businessId),
      ]);
      if (userData) {
        const nameParts = (userData.name || "").split(" ");
        setProfileData({
          firstName: nameParts[0] || "Dr. Juan",
          lastName: nameParts.slice(1).join(" ") || "Zapata Hernández",
          email: userData.email || "dr.zapata@email.com",
          phone: userData.phone || "+52 55 1234 5678",
          professionalLicense: (userData as any).professionalLicense || "12345678",
          specialty: (userData as any).specialty || "Odontología General",
        });
      }
      if (businessDataResult) {
        setBusinessData({
          name: businessDataResult.name || "Clínica Dental Zapata",
          address: businessDataResult.address || "Av. Revolución 123, Col. Centro",
          city: businessDataResult.city || "Ciudad de México",
          state: businessDataResult.state || "CDMX",
          phone: (businessDataResult as any).phone || "+52 55 9876 5432",
        });
      }
    } catch (err) {
      console.log("Using mock data");
    }
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await updateUserProfile(userId, {
        name: `${profileData.firstName} ${profileData.lastName}`,
        phone: profileData.phone,
      });
      setSuccess("Perfil guardado correctamente");
    } catch (err: any) {
      setError(err.message || "Error al guardar perfil");
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveBusiness(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await updateBusiness(businessId, {
        name: businessData.name,
        address: businessData.address,
        city: businessData.city,
        state: businessData.state,
        phone: businessData.phone,
      });
      setSuccess("Datos del consultorio guardados correctamente");
    } catch (err: any) {
      setError(err.message || "Error al guardar");
    } finally {
      setSaving(false);
    }
  }

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) {
      setError("Las contraseñas no coinciden");
      return;
    }
    if (passwords.new.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }
    setSaving(true);
    setError("");
    setSuccess("");

    setTimeout(() => {
      setSuccess("Contraseña actualizada correctamente");
      setPasswords({ current: "", new: "", confirm: "" });
      setSaving(false);
    }, 1000);
  }

  function handleNotificationToggle(key: string) {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }));
    setSuccess("Preferencia actualizada");
    setTimeout(() => setSuccess(""), 2000);
  }

  return (
    <>
      <TopBar title="Ajustes" subtitle="Configuración de tu cuenta y consultorio" />

      <div className="page-body">
        <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 24 }}>
          <div className="card" style={{ padding: 8, height: "fit-content" }}>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 14px",
                    width: "100%",
                    border: "none",
                    borderRadius: "var(--radius-sm)",
                    cursor: "pointer",
                    fontSize: 14,
                    fontWeight: activeTab === tab.key ? 600 : 400,
                    background: activeTab === tab.key ? "rgba(59,130,246,0.1)" : "transparent",
                    color: activeTab === tab.key ? "var(--color-primary)" : "var(--color-text-secondary)",
                    transition: "all 0.15s",
                  }}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="card" style={{ padding: 32 }}>
            {error && <div style={{ padding: "10px 14px", background: "#FEE2E2", color: "#DC2626", borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{error}</div>}
            {success && <div style={{ padding: "10px 14px", background: "#D1FAE5", color: "#059669", borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{success}</div>}

            {activeTab === "profile" && (
              <form onSubmit={handleSaveProfile}>
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Perfil Profesional</h3>

                <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 32 }}>
                  <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg, var(--color-primary), #8B5CF6)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 800, fontSize: 28 }}>
                    {profileData.firstName[0]}{profileData.lastName[0]}
                  </div>
                  <div>
                    <button type="button" className="btn-secondary" style={{ fontSize: 13 }}>
                      <Upload size={14} /> Cambiar Foto
                    </button>
                    <p style={{ fontSize: 12, color: "var(--color-text-muted)", marginTop: 6 }}>JPG, PNG. Máx 2MB</p>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                  <div className="form-group">
                    <label className="form-label">Nombre</label>
                    <input className="form-input" value={profileData.firstName} onChange={(e) => setProfileData({ ...profileData, firstName: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Apellidos</label>
                    <input className="form-input" value={profileData.lastName} onChange={(e) => setProfileData({ ...profileData, lastName: e.target.value })} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input className="form-input" type="email" value={profileData.email} disabled style={{ opacity: 0.6 }} />
                </div>
                <div className="form-group">
                  <label className="form-label">Teléfono</label>
                  <input className="form-input" value={profileData.phone} onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Cédula Profesional</label>
                  <input className="form-input" value={profileData.professionalLicense} onChange={(e) => setProfileData({ ...profileData, professionalLicense: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Especialidad</label>
                  <input className="form-input" value={profileData.specialty} onChange={(e) => setProfileData({ ...profileData, specialty: e.target.value })} />
                </div>

                <button type="submit" className="btn-primary" style={{ marginTop: 8 }} disabled={saving}>
                  <Save size={16} /> {saving ? "Guardando..." : "Guardar Cambios"}
                </button>
              </form>
            )}

            {activeTab === "business" && (
              <form onSubmit={handleSaveBusiness}>
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Datos del Consultorio</h3>
                <div className="form-group">
                  <label className="form-label">Nombre del Consultorio</label>
                  <input className="form-input" value={businessData.name} onChange={(e) => setBusinessData({ ...businessData, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Dirección</label>
                  <input className="form-input" value={businessData.address} onChange={(e) => setBusinessData({ ...businessData, address: e.target.value })} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div className="form-group">
                    <label className="form-label">Ciudad</label>
                    <input className="form-input" value={businessData.city} onChange={(e) => setBusinessData({ ...businessData, city: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Estado</label>
                    <input className="form-input" value={businessData.state} onChange={(e) => setBusinessData({ ...businessData, state: e.target.value })} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Teléfono del Consultorio</label>
                  <input className="form-input" value={businessData.phone} onChange={(e) => setBusinessData({ ...businessData, phone: e.target.value })} />
                </div>
                <button type="submit" className="btn-primary" style={{ marginTop: 8 }} disabled={saving}>
                  <Save size={16} /> {saving ? "Guardando..." : "Guardar"}
                </button>
              </form>
            )}

            {activeTab === "notifications" && (
              <div>
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Preferencias de Notificaciones</h3>
                {[
                  { key: "reminder24h", label: "Recordatorio 24 horas antes" },
                  { key: "reminder12h", label: "Recordatorio 12 horas antes" },
                  { key: "reminder4h", label: "Recordatorio 4 horas antes" },
                  { key: "reminder1h", label: "Recordatorio 1 hora antes" },
                  { key: "paymentConfirmation", label: "Confirmación de pago" },
                  { key: "ratingInvite", label: "Invitación a calificar" },
                ].map((item) => (
                  <div key={item.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid var(--color-border-light)" }}>
                    <span style={{ fontSize: 14 }}>{item.label}</span>
                    <div onClick={() => handleNotificationToggle(item.key)} style={{ width: 44, height: 24, borderRadius: 12, background: notifications[item.key as keyof typeof notifications] ? "#10B981" : "var(--color-border)", padding: 2, cursor: "pointer", transition: "background 0.2s" }}>
                      <div style={{ width: 20, height: 20, borderRadius: "50%", background: "white", transform: notifications[item.key as keyof typeof notifications] ? "translateX(20px)" : "translateX(0)", transition: "transform 0.2s" }} />
                    </div>
                  </div>
                ))}
                <h4 style={{ fontSize: 16, fontWeight: 600, marginTop: 24, marginBottom: 12 }}>Canales</h4>
                {[
                  { key: "email", label: "📧 Email" },
                  { key: "whatsapp", label: "📱 WhatsApp" },
                  { key: "telegram", label: "✈️ Telegram" },
                ].map((ch) => (
                  <div key={ch.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid var(--color-border-light)" }}>
                    <span style={{ fontSize: 14 }}>{ch.label}</span>
                    <div onClick={() => handleNotificationToggle(ch.key)} style={{ width: 44, height: 24, borderRadius: 12, background: notifications[ch.key as keyof typeof notifications] ? "#10B981" : "var(--color-border)", padding: 2, cursor: "pointer" }}>
                      <div style={{ width: 20, height: 20, borderRadius: "50%", background: "white", transform: notifications[ch.key as keyof typeof notifications] ? "translateX(20px)" : "translateX(0)", transition: "transform 0.2s" }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "security" && (
              <form onSubmit={handleChangePassword}>
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Seguridad</h3>
                <div className="form-group">
                  <label className="form-label">Contraseña Actual</label>
                  <input className="form-input" type="password" placeholder="••••••••" value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Nueva Contraseña</label>
                  <input className="form-input" type="password" placeholder="••••••••" value={passwords.new} onChange={(e) => setPasswords({ ...passwords, new: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Confirmar Contraseña</label>
                  <input className="form-input" type="password" placeholder="••••••••" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} />
                </div>
                <button type="submit" className="btn-primary" disabled={saving}>
                  <Save size={16} /> {saving ? "Actualizando..." : "Actualizar Contraseña"}
                </button>
              </form>
            )}

            {activeTab === "appearance" && (
              <div>
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Apariencia</h3>
                <div className="form-group">
                  <label className="form-label">Tema</label>
                  <div style={{ display: "flex", gap: 12 }}>
                    {["light", "dark", "system"].map((theme) => (
                      <button key={theme} type="button" className={appearance.theme === theme ? "btn-primary" : "btn-secondary"} style={{ flex: 1 }} onClick={() => { setAppearance({ ...appearance, theme }); setSuccess("Tema actualizado"); }}>
                        {theme === "light" ? "Claro" : theme === "dark" ? "Oscuro" : "Sistema"}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Color principal</label>
                  <div style={{ display: "flex", gap: 8 }}>
                    {["#3B82F6", "#10B981", "#8B5CF6", "#F59E0B", "#EF4444", "#EC4899"].map((color) => (
                      <div key={color} onClick={() => { setAppearance({ ...appearance, primaryColor: color }); setSuccess("Color actualizado"); }} style={{ width: 36, height: 36, borderRadius: "50%", background: color, cursor: "pointer", border: appearance.primaryColor === color ? "3px solid white" : "2px solid transparent", boxShadow: appearance.primaryColor === color ? `0 0 0 2px ${color}` : "none" }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
