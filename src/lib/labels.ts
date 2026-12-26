export const supplyKinds = {
  MATERIAL: "Material",
  LABOR: "Mano de obra",
  EQUIPMENT: "Equipo",
} as const;

export const paymentMethods = { CASH: "Efectivo", CARD: "Tarjeta", TRANSFER: "Transferencia", OTHER: "Otra" } as const;

export const bookingStatus = {
  CONFIRMED: ["Confirmada", "badge-info"],
  COMPLETED: ["Terminada", "badge-success"],
  CANCELLED: ["Cancelada", "badge-danger"],
  NO_SHOW: ["No asistió", "badge-warning"],
} as const;

export const productKinds = {
  SERVICE: "Servicio",
  PRODUCT: "Producto",
} as const;
