"use client";

import { useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import type { ActionResult } from "@/lib/actions";

interface Props {
  action: (data: FormData) => Promise<ActionResult>;
  submit: string;
  children?: ReactNode;
  /** Vacía el formulario al terminar; úsalo en altas, no en ediciones. */
  reset?: boolean;
  confirm?: string;
  buttonClass?: string;
  /** Deja el botón siempre a la vista en formularios largos. */
  sticky?: boolean;
  onSuccess?: (result: { id?: string }) => void;
}

/** Formulario con mensajes y botón en espera. Si hay un error, conserva lo escrito. */
export default function ActionForm({ action, submit, children, reset, confirm, buttonClass = "btn-primary", sticky, onSuccess }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [result, setResult] = useState<ActionResult>();
  const [pending, start] = useTransition();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // En React el envío de una ventana llega también al formulario desde el que se abrió.
    event.stopPropagation();
    if (confirm && !window.confirm(confirm)) return;
    const data = new FormData(event.currentTarget);
    start(async () => {
      try {
        const next = await action(data);
        setResult(next);
        if (next?.ok && reset) form.current?.reset();
        if (next?.ok) onSuccess?.(next);
      } catch (error) {
        // redirect() viaja como error y Next debe recibirlo.
        if (error && typeof error === "object" && "digest" in error && String(error.digest).startsWith("NEXT_")) throw error;
        setResult({ ok: false, error: "No se pudo completar. Inténtalo de nuevo" });
      }
    });
  }

  return (
    <form ref={form} onSubmit={onSubmit}>
      {children}
      <div className={sticky ? "save-bar" : undefined}>
        {result && !result.ok && <p role="alert" className="notice notice-error">{result.error}</p>}
        {result?.ok && result.message && <p role="status" className="notice notice-ok">{result.message}</p>}
        <button className={buttonClass} disabled={pending}>{pending ? "Un momento…" : submit}</button>
      </div>
    </form>
  );
}
