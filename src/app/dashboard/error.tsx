"use client";

export default function DashboardError({ reset }: { reset: () => void }) {
  return (
    <div className="empty">
      <p style={{ marginBottom: 16 }}>No pudimos cargar esta página.</p>
      <button className="btn-primary" onClick={reset}>Reintentar</button>
    </div>
  );
}
