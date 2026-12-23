"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * Ventana sobre la página. Se monta al abrir, así que cada vez empieza limpia.
 * Vive en body porque suele abrirse desde un formulario y HTML no admite uno dentro de otro.
 */
export default function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return createPortal(
    <dialog ref={ref} className="dialog" aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }}>
      <div className="row between" style={{ marginBottom: 20, flexWrap: "nowrap" }}>
        <h3>{title}</h3>
        <button type="button" className="btn-secondary btn-sm" aria-label="Cerrar" onClick={onClose}><X size={16} /></button>
      </div>
      {children}
    </dialog>,
    document.body,
  );
}
