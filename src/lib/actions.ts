import { ZodError } from "zod";
import { UserError } from "./errors";

export type ActionResult = { ok: true; message?: string; id?: string } | { ok: false; error: string };

/** Convierte los errores esperados en un mensaje; los demás siguen su curso (incluido redirect). */
export async function run(fn: () => Promise<string | { message: string; id: string } | void>): Promise<ActionResult> {
  try {
    const result = await fn();
    return { ok: true, ...(typeof result === "string" ? { message: result } : result) };
  } catch (error) {
    if (error instanceof UserError) return { ok: false, error: error.message };
    if (error instanceof ZodError) return { ok: false, error: error.issues[0].message };
    throw error;
  }
}
