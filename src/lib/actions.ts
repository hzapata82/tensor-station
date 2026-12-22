import { ZodError } from "zod";
import { UserError } from "./errors";

export type ActionResult = { ok: true; message?: string } | { ok: false; error: string };

/** Convierte los errores esperados en un mensaje; los demás siguen su curso (incluido redirect). */
export async function run(fn: () => Promise<string | void>): Promise<ActionResult> {
  try {
    return { ok: true, message: (await fn()) ?? undefined };
  } catch (error) {
    if (error instanceof UserError) return { ok: false, error: error.message };
    if (error instanceof ZodError) return { ok: false, error: error.issues[0].message };
    throw error;
  }
}
