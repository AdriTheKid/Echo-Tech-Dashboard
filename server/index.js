import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const TIPS = [
  { id: 1, category: "Hogar", title: "Cambia a focos LED", detail: "Ahorra energía." },
  { id: 2, category: "Transporte", title: "Comparte viajes", detail: "Reduce CO2." },
  { id: 3, category: "Consumo", title: "Compra local", detail: "Menor huella." }
];

app.get("/api/tips", (req, res) => res.json({ tips: TIPS }));
app.get("/api/bulletin", (req, res) => res.json({
  title: "Boletín EcoTech",
  date: new Date(),
  highlights: ["Ahorra energía", "Reduce emisiones", "Consume responsable"]
}));

app.post("/api/estimate", (req, res) => {
  const { kmCar = 0, kwh = 0 } = req.body;
  res.json({ totalKgCO2: (kmCar * 0.2 + kwh * 0.4).toFixed(2) });
});

app.listen(3001, () => console.log("Server running on 3001"));