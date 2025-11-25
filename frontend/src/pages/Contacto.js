import React, { useState } from 'react';
import API from '../api/api';
import '../styles/styles.css';

export default function Contacto(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [ok, setOk] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/contact', { name, email, message });
      setOk(true);
      setName(''); setEmail(''); setMessage('');
    } catch (err) {
      setOk(false);
    }
  };

  return (
    <div className="container">
      <h2>Contacto</h2>
      <div className="card" style={{marginTop:12}}>
        <form onSubmit={submit}>
          <div className="form-row">
            <input type="text" placeholder="Nombre" value={name} onChange={e=>setName(e.target.value)} required />
          </div>
          <div className="form-row">
            <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
          </div>
          <div className="form-row">
            <textarea placeholder="Mensaje" value={message} onChange={e=>setMessage(e.target.value)} required />
          </div>
          <div>
            <button className="btn" type="submit">Enviar mensaje</button>
          </div>
          {ok === true && <p style={{color:'var(--accent)', marginTop:12}}>Mensaje enviado. Te respondemos pronto.</p>}
          {ok === false && <p style={{color:'#ff6b6b', marginTop:12}}>Error al enviar, intentá nuevamente.</p>}
        </form>
        <div style={{marginTop:16}}>
          <p>O contactanos por WhatsApp: <strong>+54 9 11 1234 5678</strong></p>
        </div>
      </div>
    </div>
  );
}
