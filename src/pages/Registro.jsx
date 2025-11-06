import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./registro.css";

import unisabaneta from "../assets/unisabaneta1.png";

export default function Registro() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!showModal) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowModal(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showModal]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setShowModal(true);
  };

  return (
    <div className="registro-screen">
      <div className="registro-card">
        <button
          type="button"
          className="registro-back"
          onClick={() => navigate(-1)}
          aria-label="Volver"
        >
          <span className="registro-back-icon" aria-hidden="true" />
        </button>

        <aside className="registro-left">
          <div className="photo-stack">
            <div className="photo-slot" aria-label="Espacio reservado para la foto" />
          </div>
        </aside>

        <main className="registro-right">
          <form className="registro-form" onSubmit={handleSubmit}>
            <label className="registro-field">
              <span>Nombre</span>
              <input type="text" name="nombre" />
            </label>
            <label className="registro-field">
              <span>Cédula</span>
              <input type="text" name="cedula" />
            </label>
            <label className="registro-field">
              <span>Facultad</span>
              <input type="text" name="facultad" />
            </label>
            <label className="registro-field">
              <span>Rol</span>
              <select name="rol">
                <option value="">Seleccionar</option>
                <option value="docente">Docente</option>
                <option value="coordinador">Coordinador</option>
                <option value="administrativo">Administrativo</option>
              </select>
            </label>

            <button type="submit" className="registro-submit">
              Guardar
            </button>
          </form>

          <img
            className="registro-logo"
            src={unisabaneta}
            alt="Logo Unisabaneta"
            loading="lazy"
          />
        </main>
      </div>

      {showModal && (
        <div
          className="registro-modal"
          role="alertdialog"
          aria-modal="true"
          aria-live="assertive"
          onClick={() => setShowModal(false)}
        >
          <div
            className="registro-modal-panel"
            role="document"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="registro-modal-icon" aria-hidden="true">
              <span>!</span>
            </div>
            <p className="registro-modal-message">
              Se ha guardado correctamente sus datos
            </p>
            <button
              type="button"
              className="registro-modal-close"
              onClick={() => setShowModal(false)}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
