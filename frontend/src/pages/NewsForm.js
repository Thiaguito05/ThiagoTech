import React, { useState, useEffect } from 'react';
import API from '../api/api';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/admin.css'; // Asegurate de tener este archivo

export default function NewsForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [file, setFile] = useState(null);

  useEffect(() => {
    if (id) {
      API.get(`/news/${id}`).then(res => {
        setTitle(res.data.title);
        setContent(res.data.content);
      });
    }
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();

    try {
      const form = new FormData();
      form.append('title', title);
      form.append('content', content);
      if (file) form.append('image', file);

      if (id) {
        await API.put(`/news/${id}`, form, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await API.post(`/news`, form, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      navigate('/admin/news');
    } catch (err) {
      alert('Error al guardar');
    }
  };

  return (
    <div className="admin-form">
      <h2 className="admin-title">{id ? 'Editar novedad' : 'Crear novedad'}</h2>

      <form onSubmit={submit} className="admin-form-fields">

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Título"
          className="admin-input"
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Contenido"
          className="admin-textarea"
        />

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="admin-file"
        />

        <button type="submit" className="admin-btn">
          {id ? 'Guardar cambios' : 'Crear novedad'}
        </button>

      </form>
    </div>
  );
}
