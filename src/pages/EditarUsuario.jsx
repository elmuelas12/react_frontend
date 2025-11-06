import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./editarUsuario.css";

import logo from "../assets/unisabaneta1.png";

export default function EditarUsuario() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="edit-screen">
      <div className="edit-surface">
        <header className="edit-header">
          <button
            type="button"
            className="edit-back"
            onClick={() => navigate(-1)}
            aria-label="Volver"
          >
            <span className="edit-back-icon" />
          </button>
          <h1 className="edit-title">Editar Usuario</h1>
        </header>

        <main className="edit-content" aria-labelledby="edit-form-title">
          <form className="edit-form">
            <label className="edit-field">
              <span>Nombre</span>
              <input type="text" name="nombre" defaultValue="Andrew" />
            </label>
            <label className="edit-field">
              <span>Cédula</span>
              <input type="text" name="cedula" defaultValue="1017980965" />
            </label>
            <label className="edit-field">
              <span>Facultad</span>
              <input
                type="text"
                name="facultad"
                defaultValue="Ingeniería Informática"
              />
            </label>
            <label className="edit-field">
              <span>Rol</span>
              <input type="text" name="rol" defaultValue="Docente" />
            </label>
          </form>

          <div className="edit-actions">
            <button type="button" className="edit-button primary">
              Cambiar
            </button>
            <button type="button" className="edit-button" onClick={() => navigate(-1)}>
              Cancelar
            </button>
          </div>
        </main>

        <img className="edit-logo" src={logo} alt="Logo Unisabaneta" />
      </div>
    </div>
  );
}
