import React, { useEffect, useState } from 'react';
import API from '../api/api';
import '../styles/styles.css';
import heroImage from '../assets/ThiagoTech.png';


export default function Home(){
  const [news, setNews] = useState([]);
  useEffect(()=>{ API.get('/news').then(r=>setNews(r.data.slice(0,3))).catch(()=>{}) },[]);

  return (
    <div className="container">
      <section className="hero">
        <img src={heroImage} alt="ThiagoTech reparación" className="hero-img"/>
        <h1>ThiagoTech — Arreglos y soluciones para celulares</h1>
        <p>Reparación de pantallas, baterías, puertos de carga, cámaras y más. Rápido, seguro y profesional.</p>
        <div style={{marginTop:12}}>
          <a href="/contacto" className="btn">Contactar por WhatsApp</a>
        </div>
      </section>

      <section>
        <h3>Servicios destacados</h3>
        <div className="grid">
          <div className="card">
            <h4>Cambio de modulos</h4>
            <p>Reemplazo de modulos INCELL/OLED/LCD con opción premium.</p>
          </div>
          <div className="card">
            <h4>Cambio de batería</h4>
            <p>Repuestos originales y calibración de batería.</p>
          </div>
          <div className="card">
            <h4>Puerto de carga</h4>
            <p>Reparación o reemplazo de pines y puertos USB-C/Lightning.</p>
          </div>
        </div>
      </section>

      <section style={{marginTop:22}}>
        <h3>Últimas novedades</h3>
        {news.length === 0 && <p style={{color:'var(--muted)'}}>Aún no hay novedades.</p>}
        <div style={{display:'grid', gap:12, marginTop:12}}>
          {news.map(n=>(
            <div key={n.id} className="card news-item">
              <h4>{n.title}</h4>
              {n.image_url && <img src={n.image_url} alt="" />}
              <p style={{color:'var(--muted)'}}>{n.content}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
