import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./cambiarContrasena.css";

import logo from "../assets/unisabaneta1.png";

export default function CambiarContrasena() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!showModal) return undefined;
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setShowModal(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [showModal]);

  const handleSubmit = () => {
    setShowModal(true);
  };

  return (
    <div className="recover-screen">
      <div className="recover-surface">
        <header className="recover-header">
          <button
            type="button"
            className="recover-back"
            onClick={() => navigate(-1)}
            aria-label="Volver"
          >
            <span className="recover-back-icon" />
          </button>
          <h1 className="recover-title">Cambiar contraseña</h1>
        </header>

        <main className="recover-content">
          <section className="recover-panel">
            <label className="recover-field">
              <span>Usuario:</span>
              <input type="text" name="usuario" autoComplete="username" />
            </label>
            <label className="recover-field">
              <span>Nueva contraseña:</span>
              <input type="password" name="nuevoPassword" />
            </label>
            <label className="recover-field">
              <span>Confirmar contraseña:</span>
              <input type="password" name="confirmPassword" />
            </label>
          </section>

          <button type="button" className="recover-submit" onClick={handleSubmit}>
            Cambiar contraseña
          </button>
        </main>

        <img className="recover-logo" src={logo} alt="Logo Unisabaneta" />
      </div>

      {showModal && (
        <div
          className="recover-modal"
          role="alertdialog"
          aria-modal="true"
          aria-live="assertive"
          onClick={() => setShowModal(false)}
        >
          <div
            className="recover-modal-panel"
            role="document"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="recover-modal-icon" aria-hidden="true">
              <span>!</span>
            </div>
            <p className="recover-modal-message">
              ¡Alerta! Se ha cambiado la contraseña correctamente
            </p>
            <button
              type="button"
              className="recover-modal-close"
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
