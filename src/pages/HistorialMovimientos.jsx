import React from "react";
import { useNavigate } from "react-router-dom";
import "./historialMovimientos.css";

import logo from "../assets/unisabaneta1.png";
import foto from "../assets/pj.png";

const movimientosMock = [
  {
    id: 1,
    cedula: "1017980965",
    nombre: "Andrew",
    facultad: "Ingeniería Informática",
    foto,
  },
  { id: 2 },
  { id: 3 },
  { id: 4 },
];

export default function HistorialMovimientos() {
  const navigate = useNavigate();

  return (
    <div className="history-screen">
      <div className="history-surface">
        <header className="history-header">
          <button
            type="button"
            className="history-back"
            onClick={() => navigate(-1)}
            aria-label="Volver"
          >
            <span className="history-back-icon" />
          </button>
          <h1 className="history-title">Historial de Movimientos</h1>
        </header>

        <main className="history-content">
          <div className="history-table-wrapper">
            <table className="history-table">
              <thead>
                <tr>
                  <th>Foto</th>
                  <th>Cédula</th>
                  <th>Nombre</th>
                  <th>Facultad</th>
                  <th>Configuración</th>
                </tr>
              </thead>
              <tbody>
                {movimientosMock.map((movimiento) => (
                  <tr key={movimiento.id}>
                    <td className="history-photo-cell">
                      {movimiento.foto ? (
                        <img src={movimiento.foto} alt="Profesor" />
                      ) : (
                        <div className="history-line-placeholder" />
                      )}
                    </td>
                    <td className="history-text-cell">
                      {movimiento.cedula || <div className="history-line-placeholder" />}
                    </td>
                    <td className="history-text-cell">
                      {movimiento.nombre || <div className="history-line-placeholder" />}
                    </td>
                    <td className="history-text-cell">
                      {movimiento.facultad || <div className="history-line-placeholder" />}
                    </td>
                    <td className="history-config-cell">
                      {movimiento.foto ? (
                        <button
                          type="button"
                          className="history-config-button"
                          onClick={() => navigate(`/admin/editar/${movimiento.id}`)}
                          aria-label="Editar usuario"
                        >
                          <span />
                        </button>
                      ) : (
                        <div className="history-line-placeholder" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>

        <img className="history-logo" src={logo} alt="Logo Unisabaneta" />
      </div>
    </div>
  );
}
