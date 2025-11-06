import React from "react";
import { useNavigate } from "react-router-dom";
import "./landing.css";

import fondo from "../assets/img_fondo.png";
import techid from "../assets/techid.png";
import unisabaneta from "../assets/unisabaneta.png";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-screen">
      <div className="landing-card">
        <aside
          className="left"
          aria-hidden="true"
          style={{ backgroundImage: `url(${fondo})` }}
        />

        <main className="right">
          <section className="brand">
            <img
              className="techid-img"
              src={techid}
              alt="Identidad visual TECH ID"
            />
          </section>

          <div className="actions">
            <button className="pill" onClick={() => navigate("/ingresar")}>
              Ingresar
            </button>
            <button className="pill" onClick={() => navigate("/admin")}>
              Admin
            </button>
          </div>

          <img className="uni-logo" src={unisabaneta} alt="Unisabaneta" />
        </main>
      </div>
    </div>
  );
}
