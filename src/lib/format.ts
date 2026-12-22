type Numeric = number | string | { toString(): string };

export const formatMoney = (value: Numeric, currency = "MXN") =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency }).format(Number(value));

/** Costos unitarios: conserva decimales útiles, como $0.0035 por ml. */
export const formatUnitCost = (value: Numeric, currency = "MXN") =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency, maximumFractionDigits: Math.abs(Number(value)) < 1 ? 6 : 2 }).format(Number(value));

export const formatQuantity = (value: Numeric) =>
  new Intl.NumberFormat("es-MX", { maximumFractionDigits: 6 }).format(Number(value));

export const formatTime = (instant: Date, timeZone: string) =>
  new Intl.DateTimeFormat("es-MX", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(instant);

export const formatDate = (instant: Date, timeZone: string) =>
  new Intl.DateTimeFormat("es-MX", { timeZone, day: "numeric", month: "short", year: "numeric" }).format(instant);

/** Para fechas "AAAA-MM-DD", que no dependen de la zona horaria. */
export const formatDay = (date: string) =>
  new Intl.DateTimeFormat("es-MX", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }).format(new Date(`${date}T00:00:00Z`));

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
