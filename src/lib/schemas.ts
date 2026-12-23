import { z } from "zod";

export const id = z.uuid("Selecciona una opción válida");

export const optionalText = z
  .string()
  .trim()
  .max(2000, "El texto es demasiado largo")
  .nullish()
  .transform((v) => v || null);

export const requiredText = (label: string, max = 120) =>
  z.string(`Falta ${label}`).trim().min(1, `Falta ${label}`).max(max, `Revisa ${label}: es demasiado largo`);

export const optionalEmail = z
  .string()
  .trim()
  .toLowerCase()
  .nullish()
  .transform((v) => v || null)
  .pipe(z.email("El correo no es válido").nullable());

/** Número decimal como texto, para no perder precisión en dinero y cantidades. */
export const decimal = (label: string, { min = 0, exclusive = false, max = 1e9, places = 6 } = {}) =>
  z
    .string(`Falta ${label}`)
    .trim()
    .regex(new RegExp(`^\\d+(\\.\\d{1,${places}})?$`), `Revisa ${label}`)
    .refine((v) => (exclusive ? Number(v) > min : Number(v) >= min) && Number(v) <= max, `Revisa ${label}`);

export const money = (label: string, exclusive = false) => decimal(label, { places: 2, exclusive });

/** Duración en minutos enteros. */
export const minutes = (label: string, min: number, max: number) =>
  z.coerce.number<string>(`Revisa ${label}`).int(`Revisa ${label}`).min(min, `Revisa ${label}: el mínimo es de ${min} minutos`).max(max, `Revisa ${label}: el máximo es de ${max / 60} horas`);

/** Campo de formulario que puede quedar vacío. */
export const optional = <T extends z.ZodType<unknown, string>>(schema: T) =>
  z
    .string()
    .nullish()
    .transform((v) => v || null)
    .pipe(schema.nullable());

export const isoDate = z
  .string("Falta la fecha")
  .refine((v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v), "La fecha no es válida");

export const clock = z.string("Falta la hora").regex(/^([01]\d|2[0-3]):[0-5]\d$/, "La hora no es válida");

export const paymentMethod = z.enum(["CASH", "CARD", "TRANSFER", "OTHER"], "Selecciona la forma de pago");
