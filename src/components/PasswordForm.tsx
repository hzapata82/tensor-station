"use client";

import { authClient } from "@/lib/auth-client";
import ActionForm from "./ActionForm";
import { Field } from "./Field";

export default function PasswordForm() {
  return (
    <ActionForm
      submit="Cambiar contraseña"
      reset
      action={async (data) => {
        const { error } = await authClient.changePassword({
          currentPassword: String(data.get("current")),
          newPassword: String(data.get("password")),
          revokeOtherSessions: true,
        });
        if (!error) return { ok: true, message: "Contraseña cambiada. Cerramos tus otras sesiones" };
        return { ok: false, error: error.code === "INVALID_PASSWORD" ? "La contraseña actual no es correcta" : "No se pudo cambiar. Inténtalo de nuevo" };
      }}
    >
      <Field label="Contraseña actual" name="current" type="password" autoComplete="current-password" required />
      <Field label="Contraseña nueva" name="password" type="password" autoComplete="new-password" minLength={10} hint="Al menos 10 caracteres" required />
    </ActionForm>
  );
}
