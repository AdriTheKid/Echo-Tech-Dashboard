import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Modal from "./components/Modal.jsx";
import Tips from "./components/Tips.jsx";
import Calculator from "./components/Calculator.jsx";
import Bulletin from "./components/Bulletin.jsx";

const API = "http://localhost:3001/api";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [category, setCategory] = useState("");
  const [tips, setTips] = useState([]);

  async function loadTips(cat = "") {
    const url = cat ? `${API}/tips?category=${encodeURIComponent(cat)}` : `${API}/tips`;
    const r = await fetch(url);
    const data = await r.json();
    setTips(data.tips || []);
  }

  useEffect(() => {
    loadTips(category);
  }, [category]);

  return (
    <div className="app">
      <Navbar
        onOpenModal={() => setIsModalOpen(true)}
      />

      <header className="hero" id="inicio">
        <div className="hero-content">
          <h1>EcoTech Dashboard</h1>
          <p>
            Información práctica + herramientas simples para reducir tu huella ambiental.
            Sin cuenta, sin base de datos, rápido y claro.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#consejos">Ver consejos</a>
            <button className="btn-outline" onClick={() => setIsModalOpen(true)}>
              ¿Cómo funciona?
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section id="consejos" className="section">
          <div className="section-title">
            <h2>Consejos por categoría</h2>
            <div className="filters">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Filtrar por categoría"
              >
                <option value="">Todas</option>
                <option value="Hogar">Hogar</option>
                <option value="Transporte">Transporte</option>
                <option value="Consumo">Consumo</option>
              </select>

              <button className="linklike" onClick={() => loadTips(category)}>
                Recargar
              </button>
            </div>
          </div>

          <Tips tips={tips} />
        </section>

        <section id="calculadora" className="section">
          <h2>Calculadora rápida (estimación)</h2>
          <Calculator apiBase={API} />
        </section>

        <section id="boletin" className="section">
          <h2>Boletín dinámico</h2>
          <Bulletin apiBase={API} />
        </section>
      </main>

      <footer className="footer">
        <p>EcoTech Dashboard — demo académica full stack sin BD.</p>
      </footer>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="¿Qué hace esta app?">
        <ul className="modal-list">
          <li>Frontend con React: componentes, estado, filtros, modal y menú.</li>
          <li>Backend con Node/Express: rutas HTTP que devuelven JSON dinámico.</li>
          <li>Sin base de datos: datos en memoria (ideal para la consigna).</li>
          <li>Diseño responsive: se adapta a móvil/tablet/desktop.</li>
        </ul>
      </Modal>
    </div>
  );
}
