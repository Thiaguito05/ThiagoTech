import React, { useEffect, useState } from 'react';
import AdminLayout from './AdminLayout';
import API from '../api/api';

const AdminNews = () => {
  const [news, setNews] = useState([]);
  const [form, setForm] = useState({ title: '', content: '', image: null });

  useEffect(() => {
    API.get('/news').then(res => setNews(res.data));
  }, []);

  const handleSubmit = async e => {
    e.preventDefault();

    const data = new FormData();
    data.append('title', form.title);
    data.append('content', form.content);
    if (form.image) data.append('image', form.image);

    await API.post('/news', data);
    window.location.reload();
  };

  const deleteNews = async id => {
    if (!window.confirm("¿Seguro que querés eliminar esto?")) return;
    await API.delete(`/news/${id}`);
    window.location.reload();
  };

  return (
    <AdminLayout>
      <h1>Administrar Novedades</h1>

      <form onSubmit={handleSubmit} className="admin-form">
        <input type="text" placeholder="Título"
          onChange={e => setForm({ ...form, title: e.target.value })} />

        <textarea placeholder="Contenido"
          onChange={e => setForm({ ...form, content: e.target.value })}></textarea>

        <input type="file" onChange={e => setForm({ ...form, image: e.target.files[0] })} />

        <button type="submit">Crear Novedad</button>
      </form>

      <hr/>

      <h2>Listado de novedades</h2>

      <ul className="admin-list">
        {news.map(n => (
          <li key={n.id}>
            <b>{n.title}</b>
            <button onClick={() => deleteNews(n.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </AdminLayout>
  );
};

export default AdminNews;
