import React from "react";
import { useNavigate } from "react-router-dom";
import "./admin.css";

import logo from "../assets/unisabaneta1.png";

export default function Admin() {
  const navigate = useNavigate();

  return (
    <div className="admin-screen">
      <div className="admin-surface">
        <header className="admin-header">
          <div className="admin-arrows">
            <button
              type="button"
              className="admin-arrow"
              onClick={() => navigate(-1)}
              aria-label="Volver"
            >
              <span className="admin-arrow-icon admin-arrow-icon--left" />
            </button>
            <button
              type="button"
              className="admin-arrow"
              onClick={() => navigate("/")}
              aria-label="Ir al inicio"
            >
              <span className="admin-arrow-icon admin-arrow-icon--right" />
            </button>
          </div>
          <h1 className="admin-title">Login</h1>
        </header>

        <main className="admin-content">
          <section className="admin-panel">
            <label className="admin-field">
              <span>Usuario</span>
              <input type="text" name="usuario" autoComplete="username" />
            </label>
            <label className="admin-field">
              <span>Contraseña</span>
              <input
                type="password"
                name="password"
                autoComplete="current-password"
              />
            </label>
          </section>

          <button
            type="button"
            className="admin-forgot"
            onClick={() => navigate("/admin/recuperar")}
          >
            ¿Olvidaste la contraseña?
          </button>

          <button
            type="button"
            className="admin-submit"
            onClick={() => navigate("/admin/historial")}
          >
            Entrar
          </button>
        </main>

        <img className="admin-logo" src={logo} alt="Logo Unisabaneta" />
      </div>
    </div>
  );
}
