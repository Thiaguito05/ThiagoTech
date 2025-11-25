import React from 'react';
import '../styles/styles.css';

export default function QuienesSomos(){
  return (
    <div className="container">
      <h2>Quiénes Somos</h2>
      <div className="card" style={{marginTop:12}}>
        <p>ThiagoTech es un servicio técnico especializado en celulares. Fundado por Thiago, ofrecemos reparaciones rápidas y confiables: reemplazo de modulos, baterías, puertos de carga, cámaras y diagnóstico profesional.</p>
        <p style={{marginTop:8}}>Nuestro objetivo: devolver tu dispositivo como nuevo y con garantía de trabajo técnico.</p>
      </div>
    </div>
  );
}
