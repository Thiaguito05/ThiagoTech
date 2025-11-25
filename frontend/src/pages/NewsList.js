import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function NewsList({ admin }) {
  const [list, setList] = useState([]);

  const load = async () => {
    const res = await API.get('/news');
    setList(res.data);
  };

  useEffect(() => { load() }, []);

  const remove = async (id) => {
    if (!window.confirm('Eliminar?')) return;
    try {
      await API.delete(`/news/${id}`);
      load();
    } catch (err) {
      alert('error al eliminar');
    }
  };

  return (
    <div style={{ padding: "40px 20px", maxWidth: "900px", margin: "0 auto" }}>

      <header style={{ marginBottom: 40 }}>
        <h1 style={{ fontSize: "32px", marginBottom: 5 }}>ThiagoTech - Servicio Técnico</h1>
        <p style={{ opacity: 0.8 }}>Mostramos arreglos y novedades técnicas recientes</p>
      </header>

      <h2 style={{ marginBottom: 20 }}>Novedades</h2>

      {list.length === 0 && <p>Aún no hay novedades.</p>}

      {list.map(n => (
        <div key={n.id}
          style={{
            background: "#111827",
            padding: 20,
            borderRadius: 12,
            marginBottom: 25,
            boxShadow: "0 0 10px rgba(0,0,0,0.3)"
          }}
        >
          <h3 style={{ marginBottom: 10 }}>{n.title}</h3>

          {n.image_url && (
            <img
              src={n.image_url}
              alt=""
              style={{
                width: "100%",
                maxHeight: 300,
                objectFit: "cover",
                borderRadius: 10,
                marginBottom: 15
              }}
            />
          )}

          <p style={{ marginBottom: 10 }}>{n.content}</p>
          <small style={{ opacity: 0.7 }}>
            {new Date(n.date).toLocaleString()}
          </small>

          {admin && (
            <div style={{ marginTop: 15 }}>
              <button
                onClick={() => window.location = `/admin/edit/${n.id}`}
                style={{
                  padding: "8px 12px",
                  borderRadius: 6,
                  border: "none",
                  background: "#1e88e5",
                  color: "#fff",
                  cursor: "pointer"
                }}
              >
                Editar
              </button>

              <button
                onClick={() => remove(n.id)}
                style={{
                  padding: "8px 12px",
                  borderRadius: 6,
                  border: "none",
                  background: "#d32f2f",
                  color: "#fff",
                  cursor: "pointer",
                  marginLeft: 10
                }}
              >
                Eliminar
              </button>
            </div>
          )}
        </div>
      ))}

    </div>
  );
}
