import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import NewsList from './pages/NewsList';
import API, { setToken } from './api/api';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import QuienesSomos from './pages/QuienesSomos';
import Servicios from './pages/Servicios';
import Contacto from './pages/Contacto';
import PrivateRoute from './admin/PrivateRoute';
import AdminDashboard from './admin/AdminDashboard';
import './styles/styles.css';
import AdminNews from './admin/AdminNews';
import AdminMessages from './admin/AdminMessages';

function App() {
  const [logged, setLogged] = useState(false);

  useEffect(()=>{
    const token = localStorage.getItem('token');
    if (token) { setToken(token); setLogged(true); }
  },[]);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quienes-somos" element={<QuienesSomos />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/novedades" element={<NewsList admin={false} />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login onLogin={()=>setLogged(true)} />} />
        <Route path="*" element={<Home />} />
        <Route path="/admin/dashboard" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
        <Route path="/admin/news" element={<PrivateRoute><AdminNews /></PrivateRoute>} />
        <Route path="/admin/messages" element={<PrivateRoute><AdminMessages /></PrivateRoute>} />
        <Route path="/admin/*" element={ logged ? <AdminDashboard /> : <Navigate to="/login" /> } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;