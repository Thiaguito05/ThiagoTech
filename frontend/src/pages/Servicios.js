import React from "react";
import "../styles/Servicios.css";

// 👉 Importá tus imágenes acá
import moduloImg from "../assets/Modulo.jpeg";
import bateriaImg from "../assets/bateria.jpeg";
import cargaImg from "../assets/placadecarga.png";
import accesoriosImg from "../assets/ProductosyAccesorios.png"; // la que generamos
import heroImg from "../assets/ThiagoTech.png"; // si querés usarla como portada

export default function Servicios() {

  const servicios = [
    {
      id: 1,
      title: "Cambio de módulo",
      desc: "Reemplazo de pantalla / táctil con piezas originales o alternativas de calidad.",
      img: moduloImg,
    },
    {
      id: 2,
      title: "Cambio de placas de carga",
      desc: "Sustitución y reparación del puerto de carga (USB-C / Lightning).",
      img: cargaImg,
    },
    {
      id: 3,
      title: "Cambio de batería",
      desc: "Reemplazo e instalación de baterías certificadas y calibración de energía.",
      img: bateriaImg,
    },
    {
      id: 4,
      title: "Productos y accesorios",
      desc: "Fundas, protectores, auriculares, cables y más productos de calidad.",
      img: accesoriosImg,
    },
  ];

  return (
    <div className="servicios-page">

      {/* 💥 Imagen grande arriba */}
      <section className="servicios-hero">
        <img src={heroImg} alt="ThiagoTech reparación" className="servicios-hero-img" />
        <div className="servicios-hero-text">
          <h1>Servicios</h1>
          <p>Reparaciones, repuestos y accesorios — rápido, seguro y profesional.</p>
        </div>
      </section>

      {/* 🛠️ Introducción */}
      <section className="servicios-intro">
        <h2>Lo que hacemos</h2>
        <p>
          Especializados en móviles y tablets: pantalla, batería, puertos y accesorios.
          Diagnóstico rápido y presupuesto claro.
        </p>
      </section>

      {/* 🧩 Tarjetas con imágenes */}
      <section className="servicios-grid">
        {servicios.map(s => (
          <article key={s.id} className="servicio-card">

            <img 
              src={s.img} 
              alt={s.title}
              className="servicio-img"
            />

            <h3>{s.title}</h3>
            <p>{s.desc}</p>

            <div className="servicio-actions">
              <a href="/contacto" className="btn">Solicitar presupuesto</a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
