import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const token = localStorage.getItem('token');
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  return (
    <nav className="nav-container">
      <div className="nav-logo">
        <div className="logo-box">TT</div>
        <span className="logo-text">ThiagoTech</span>
      </div>

      <div className="nav-links">
        <Link className={location.pathname === "/" ? "active" : ""} to="/">Inicio</Link>
        <Link className={location.pathname === "/quienes-somos" ? "active" : ""} to="/quienes-somos">Quiénes Somos</Link>
        <Link className={location.pathname === "/servicios" ? "active" : ""} to="/servicios">Servicios</Link>
        <Link className={location.pathname === "/novedades" ? "active" : ""} to="/novedades">Novedades</Link>
        <Link className={location.pathname === "/contacto" ? "active" : ""} to="/contacto">Contacto</Link>

        {!token ? (
          <Link className="btn-login" to="/login">Login</Link>
        ) : (
          <>
            <Link className="btn-admin" to="/admin">Admin</Link>
            <button className="btn-logout" onClick={logout}>Salir</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
