import React, { useState } from "react";

export default function Navbar({ onOpenModal }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="brand">
          <span className="dot" aria-hidden="true"></span>
          EcoTech
        </div>

        <button
          className="burger"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen(v => !v)}
        >
          ☰
        </button>

        <div className={`nav-links ${open ? "open" : ""}`}>
          <a href="#inicio" onClick={() => setOpen(false)}>Inicio</a>
          <a href="#consejos" onClick={() => setOpen(false)}>Consejos</a>
          <a href="#calculadora" onClick={() => setOpen(false)}>Calculadora</a>
          <a href="#boletin" onClick={() => setOpen(false)}>Boletín</a>
          <button className="btn-small" onClick={onOpenModal}>Info</button>
        </div>
      </div>
    </nav>
  );
}
