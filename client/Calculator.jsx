import React, { useState } from "react";

export default function Calculator({ apiBase }) {
  const [kmCar, setKmCar] = useState("");
  const [kwh, setKwh] = useState("");
  const [result, setResult] = useState(null);
  const [err, setErr] = useState("");

  async function estimate() {
    setErr("");
    setResult(null);

    const payload = {
      kmCar: kmCar === "" ? 0 : Number(kmCar),
      kwh: kwh === "" ? 0 : Number(kwh)
    };

    try {
      const r = await fetch(`${apiBase}/estimate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Error");
      setResult(data);
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <div className="calc">
      <div className="calc-row">
        <label>
          Km en auto (día)
          <input value={kmCar} onChange={e => setKmCar(e.target.value)} placeholder="Ej: 12" />
        </label>
        <label>
          Consumo eléctrico (kWh día)
          <input value={kwh} onChange={e => setKwh(e.target.value)} placeholder="Ej: 6" />
        </label>
      </div>

      <button className="btn" onClick={estimate}>Calcular</button>

      {err && <p className="error">⚠ {err}</p>}
      {result && (
        <div className="result">
          <strong>Estimación:</strong> {result.totalKgCO2} kg CO₂/día
          <div className="hint">*Cálculo simplificado solo para demo académica.</div>
        </div>
      )}
    </div>
  );
}
