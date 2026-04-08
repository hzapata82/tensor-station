import { getBusinessInfo } from "./actions/booking"

export default async function ReservaPage({ params }: { params: Promise<{ businessSlug: string }> }) {
  const { businessSlug } = await params
  
  const business = await getBusinessInfo(businessSlug)
  
  if (!business) {
    return (
      <div style={{ 
        minHeight: "100vh", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center",
        background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
        color: "white"
      }}>
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 16 }}>Negocio no encontrado</h1>
          <p style={{ opacity: 0.7 }}>El enlace de reserva no es válido</p>
        </div>
      </div>
    )
  }

  return (
    <div style={{ 
      minHeight: "100vh", 
      background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
      color: "white",
      padding: "40px 20px"
    }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          {business.logoUrl && (
            <img 
              src={business.logoUrl} 
              alt={business.name}
              style={{ width: 80, height: 80, borderRadius: "50%", marginBottom: 16 }}
            />
          )}
          <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>
            Reserva tu cita en {business.name}
          </h1>
          {business.description && (
            <p style={{ opacity: 0.8, maxWidth: 500, margin: "0 auto" }}>
              {business.description}
            </p>
          )}
        </div>

        {/* Services Card */}
        <div style={{ 
          background: "rgba(255,255,255,0.05)", 
          borderRadius: 16, 
          padding: 24,
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255,255,255,0.1)"
        }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 20 }}>Selecciona un servicio</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { name: "Consulta General", duration: 30, price: 500, description: "Evaluación inicial y diagnóstico" },
              { name: "Limpieza Dental", duration: 60, price: 800, description: "Limpieza profesional" },
              { name: "Tratamiento de Canal", duration: 90, price: 3000, description: "Tratamiento de conducto" },
              { name: "Extracción Dental", duration: 45, price: 1200, description: "Extracción simple" },
              { name: "Blanqueamiento", duration: 60, price: 2500, description: "Blanqueamiento dental" },
            ].map((service) => (
              <button
                key={service.name}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "16px 20px",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 12,
                  cursor: "pointer",
                  color: "white",
                  textAlign: "left",
                  transition: "all 0.2s",
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: 16 }}>{service.name}</div>
                  <div style={{ fontSize: 13, opacity: 0.6 }}>{service.description}</div>
                  <div style={{ fontSize: 12, opacity: 0.5, marginTop: 4 }}>{service.duration} min</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 20, fontWeight: 700, color: "#10B981" }}>
                    ${service.price}
                  </div>
                  <div style={{ fontSize: 12, opacity: 0.5 }}>MXN</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div style={{ textAlign: "center", marginTop: 40, opacity: 0.6, fontSize: 14 }}>
          {business.phone && <p>📞 {business.phone}</p>}
          {business.address && <p>📍 {business.address}, {business.city}</p>}
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", marginTop: 40, opacity: 0.4, fontSize: 12 }}>
          Powered by Tensor Station
        </div>
      </div>
    </div>
  )
}

export const dynamic = 'force-dynamic'
export const revalidate = 0