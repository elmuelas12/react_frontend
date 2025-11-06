import React from "react";
import { useNavigate } from "react-router-dom";
import "./profesoresRegistrados.css";

import fondo from "../assets/img_fondo1.png";
import unisabaneta from "../assets/unisabaneta1.png";
import fotoProfesor from "../assets/pj.png";

const profesoresMock = [
  { id: 1, cedula: "123456789", nombre: "Nombre Apellido", facultad: "Facultad" },
  { id: 2, cedula: "987654321", nombre: "Nombre Apellido", facultad: "Facultad" },
  { id: 3, cedula: "112233445", nombre: "Nombre Apellido", facultad: "Facultad" },
];

export default function ProfesoresRegistrados() {
  const navigate = useNavigate();

  return (
    <div className="profesores-screen">
      <div className="profesores-card">
        <button
          type="button"
          className="profesores-back"
          onClick={() => navigate(-1)}
          aria-label="Volver"
        >
          <span className="profesores-back-icon" aria-hidden="true" />
        </button>

        <section className="profesores-list">
          <ul className="profesores-items">
            {profesoresMock.map((profesor) => (
              <li key={profesor.id} className="profesor-row">
                <div className="profesor-meta">
                  <div className="profesor-cedula">
                    <span className="profesor-cedula-label">Cédula</span>
                    <span className="profesor-cedula-value">{profesor.cedula}</span>
                  </div>
                  <div className="profesor-meta-bottom">
                    <span className="profesor-nombre">{profesor.nombre}</span>
                    <span className="profesor-facultad">{profesor.facultad}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <img
            className="profesores-logo"
            src={unisabaneta}
            alt="Logo Unisabaneta"
            loading="lazy"
          />
        </section>

        <aside
          className="profesores-gallery"
          aria-hidden="true"
          style={{ backgroundImage: `url(${fondo})` }}
        >
          <div className="gallery-stack">
            <div className="gallery-slot">
              <img src={fotoProfesor} alt="Foto profesor" />
            </div>
            <div className="gallery-slot">
              <img src={fotoProfesor} alt="Foto profesor" />
            </div>
            <div className="gallery-slot">
              <img src={fotoProfesor} alt="Foto profesor" />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
