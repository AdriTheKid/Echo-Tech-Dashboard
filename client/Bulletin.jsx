import React, { useEffect, useState } from "react";

export default function Bulletin({ apiBase }) {
  const [data, setData] = useState(null);

  async function load() {
    const r = await fetch(`${apiBase}/bulletin`);
    const j = await r.json();
    setData(j);
  }

  useEffect(() => { load(); }, []);

  if (!data) return <p>Cargando boletín…</p>;

  return (
    <div className="card">
      <div className="bulletin-top">
        <h3>{data.title}</h3>
        <span className="muted">{new Date(data.date).toLocaleString()}</span>
      </div>
      <ul>
        {data.highlights.map((h, idx) => <li key={idx}>{h}</li>)}
      </ul>
      <button className="btn-outline" onClick={load}>Actualizar boletín</button>
    </div>
  );
}
