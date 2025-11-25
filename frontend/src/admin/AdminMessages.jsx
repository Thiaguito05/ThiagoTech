import React, { useEffect, useState } from 'react';
import AdminLayout from './AdminLayout';
import API from '../api/api';

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    API.get('/contact')
      .then(res => setMessages(res.data));
  }, []);

  return (
    <AdminLayout>
      <h1>Mensajes Recibidos</h1>

      <ul className="admin-list">
        {messages.map(m => (
          <li key={m.id}>
            <p><b>Nombre:</b> {m.name}</p>
            <p><b>Email:</b> {m.email}</p>
            <p><b>Mensaje:</b> {m.message}</p>
            <p><i>{new Date(m.createdAt).toLocaleString()}</i></p>
          </li>
        ))}
      </ul>
    </AdminLayout>
  );
};

export default AdminMessages;
