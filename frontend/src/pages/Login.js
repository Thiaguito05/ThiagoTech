import React, { useState } from 'react';
import API, { setToken } from '../api/api';
import { useNavigate } from 'react-router-dom';
import '../styles/Login.css';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', { username, password });
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
      onLogin();
      navigate('/admin');   // ← REDIRECCIÓN DESPUÉS DEL LOGIN
    } catch {
      alert('Usuario o contraseña incorrectos');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">ThiagoTech — Admin</h2>
        <p className="login-subtitle">Inicia sesión para administrar el sitio</p>

        <form onSubmit={submit} className="login-form">
          <input type="text" placeholder="Usuario" onChange={e => setUsername(e.target.value)} required />
          <input type="password" placeholder="Contraseña" onChange={e => setPassword(e.target.value)} required />
          <button type="submit" className="login-btn">Entrar</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
