import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// “Datos” en memoria (sin BD)
const TIPS = [
  { id: 1, category: "Hogar", title: "Cambia a focos LED", detail: "Ahorra energía y duran más." },
  { id: 2, category: "Transporte", title: "Comparte viajes", detail: "Reduce CO₂ por trayecto." },
  { id: 3, category: "Consumo", title: "Compra local", detail: "Menos transporte = menor huella." },
  { id: 4, category: "Hogar", title: "Desconecta cargadores", detail: "Evita consumo fantasma." }
];

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "ecotech-server" });
});

app.get("/api/tips", (req, res) => {
  const { category } = req.query;
  const filtered = category ? TIPS.filter(t => t.category === category) : TIPS;
  res.json({ tips: filtered });
});

app.get("/api/bulletin", (req, res) => {
  const now = new Date();
  res.json({
    title: "Boletín EcoTech",
    date: now.toISOString(),
    highlights: [
      "Tip del día: ajusta el brillo de tu pantalla para ahorrar energía.",
      "Dato: pequeñas acciones diarias suman impactos reales.",
      "Reto: 1 día sin plásticos de un solo uso."
    ]
  });
});

// Cálculo simple (estimación) sin guardar nada
// Entrada: kmCar (número), kwh (número)
// Salida: estimación CO₂ (muy simplificada)
app.post("/api/estimate", (req, res) => {
  const kmCar = Number(req.body.kmCar ?? 0);
  const kwh = Number(req.body.kwh ?? 0);

  if (Number.isNaN(kmCar) || Number.isNaN(kwh) || kmCar < 0 || kwh < 0) {
    return res.status(400).json({ error: "Datos inválidos" });
  }

  // Factores simplificados (solo para demo)
  const co2Car = kmCar * 0.192;  // kg CO2 por km (aprox demo)
  const co2Energy = kwh * 0.4;   // kg CO2 por kWh (aprox demo)
  const total = Number((co2Car + co2Energy).toFixed(2));

  res.json({ kmCar, kwh, totalKgCO2: total });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
