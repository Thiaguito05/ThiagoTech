import React from 'react';
import './admin.css';

const AdminNavbar = ({ onLogout }) => {
  return (
    <nav className="admin-navbar">
      <h2 className="logo">ThiagoTech Admin</h2>

      <ul>
        <li><a href="/admin/dashboard">Dashboard</a></li>
        <li><a href="/admin/news">Novedades</a></li>
        <li><a href="/admin/messages">Mensajes</a></li>
        <li><button className="logout-btn" onClick={onLogout}>Salir</button></li>
      </ul>
    </nav>
  );
};

export default AdminNavbar;
