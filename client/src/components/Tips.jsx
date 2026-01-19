import React from "react";

export default function Tips({ tips }) {
  return (
    <div className="grid">
      {tips.map(t => (
        <article key={t.id} className="card">
          <div className="chip">{t.category}</div>
          <h3>{t.title}</h3>
          <p>{t.detail}</p>
        </article>
      ))}
      {tips.length === 0 && (
        <div className="empty">
          No hay consejos en esta categoría.
        </div>
      )}
    </div>
  );
}
