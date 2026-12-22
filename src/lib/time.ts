import { TZDate } from "@date-fns/tz";

// Las fechas del negocio viajan como "AAAA-MM-DD" y las horas como minutos desde
// medianoche, siempre en la zona del negocio. Aquí se convierten a instantes UTC.

export function toInstant(date: string, minutes: number, timezone: string): Date {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(new TZDate(y, m - 1, d, Math.floor(minutes / 60), minutes % 60, timezone).getTime());
}

export function localDate(instant: Date, timezone: string): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit" }).format(instant);
}

export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export const weekday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay();

export const startOfWeek = (date: string) => addDays(date, -((weekday(date) + 6) % 7));

export const startOfMonth = (date: string) => `${date.slice(0, 7)}-01`;

/** Intervalo [inicio, fin) que cubre los días locales from…to, ambos incluidos. */
export const dayRange = (from: string, to: string, timezone: string) => ({
  gte: toInstant(from, 0, timezone),
  lt: toInstant(addDays(to, 1), 0, timezone),
});

export const parseClock = (value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3, 5));

export const formatClock = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

export function isTimezone(value: string) {
  try {
    new Intl.DateTimeFormat("es-MX", { timeZone: value });
    return true;
  } catch {
    return false;
  }
}
