import React from "react";
import { useNavigate } from "react-router-dom";
import "./ingresar.css";

import techid from "../assets/techid.png";
import fondo from "../assets/img_fondo1.png";

export default function Ingresar() {
  const navigate = useNavigate();

  return (
    <div className="ingresar-screen">
      <div className="ingresar-card">

        {/* Panel izquierdo: imagen TECH ID + botones */}
        <main className="left-panel">
  {/* Botón superior izquierdo funcional con flecha */}
  <div className="top-button-container">
    <button
      type="button"
      className="decorative-btn"
      onClick={() => navigate("/")}
      aria-label="Volver al inicio"
    >
      <span className="arrow-icon" aria-hidden="true"></span>
      Inicio
    </button>
  </div>
          <section className="brand">
            <img
              className="techid-img"
              src={techid}
              alt="Identidad visual TECH ID"
              loading="eager"
            />
          </section>

          <div className="actions">
            <button className="pill" onClick={() => navigate("/registro")}>
              Registrarse
            </button>
            <button className="pill" onClick={() => navigate("/profesores")}>
              Profesores Registrados
            </button>
          </div>
        </main>

        {/* Panel derecho: fondo de circuitos */}
        <aside
          className="right-panel"
          aria-hidden="true"
          style={{ backgroundImage: `url(${fondo})` }}
        />
      </div>
    </div>
  );
}
