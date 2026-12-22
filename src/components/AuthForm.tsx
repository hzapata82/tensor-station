"use client";

import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import { Field } from "./Field";

type Mode = "entrar" | "registro" | "recuperar" | "restablecer";

const submitLabel: Record<Mode, string> = {
  entrar: "Entrar",
  registro: "Crear cuenta",
  recuperar: "Enviar enlace",
  restablecer: "Guardar contraseña",
};

const messages: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "El correo o la contraseña no son correctos",
  USER_ALREADY_EXISTS: "Ya existe una cuenta con ese correo",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "Ya existe una cuenta con ese correo",
  PASSWORD_TOO_SHORT: "La contraseña debe tener al menos 10 caracteres",
  INVALID_TOKEN: "El enlace ya venció. Pide uno nuevo",
};

export default function AuthForm({ mode, token }: { mode: Mode; token?: string }) {
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (name: string) => String(data.get(name) ?? "");
    setPending(true);
    setError("");
    const { error: failure } =
      mode === "entrar"
        ? await authClient.signIn.email({ email: get("email"), password: get("password") })
        : mode === "registro"
          ? await authClient.signUp.email({ name: get("name"), email: get("email"), password: get("password") })
          : mode === "recuperar"
            ? await authClient.requestPasswordReset({ email: get("email"), redirectTo: "/restablecer" })
            : await authClient.resetPassword({ newPassword: get("password"), token });
    if (failure) {
      setPending(false);
      setError(
        failure.status === 429
          ? "Demasiados intentos. Espera un momento y vuelve a probar"
          : (messages[failure.code ?? ""] ?? "No se pudo completar. Inténtalo de nuevo"),
      );
    } else if (mode === "recuperar") {
      setPending(false);
      setDone("Si el correo tiene una cuenta, te llegará un enlace en unos minutos.");
    } else {
      // Carga completa, para descartar cualquier página guardada de otra sesión.
      window.location.assign(mode === "restablecer" ? "/entrar" : "/dashboard");
    }
  }

  return (
    <form onSubmit={onSubmit}>
      {mode === "registro" && <Field label="Tu nombre" name="name" autoComplete="name" required maxLength={120} />}
      {mode !== "restablecer" && <Field label="Correo" name="email" type="email" autoComplete="email" required />}
      {mode !== "recuperar" && (
        <Field
          label={mode === "restablecer" ? "Contraseña nueva" : "Contraseña"}
          name="password"
          type="password"
          autoComplete={mode === "entrar" ? "current-password" : "new-password"}
          minLength={mode === "entrar" ? undefined : 10}
          hint={mode === "entrar" ? undefined : "Al menos 10 caracteres"}
          required
        />
      )}
      {error && <p role="alert" className="notice notice-error">{error}</p>}
      {done && <p role="status" className="notice notice-ok">{done}</p>}
      <button className="btn-primary" disabled={pending}>{pending ? "Un momento…" : submitLabel[mode]}</button>
    </form>
  );
}
