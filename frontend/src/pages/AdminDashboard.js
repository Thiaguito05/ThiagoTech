import { Link, Routes, Route } from "react-router-dom";
import NewsForm from "../pages/NewsForm";
import NewsList from "../pages/NewsList";

export default function AdminDashboard() {
  return (
    <div style={{ padding: "40px", color: "white" }}>
      <h1>Panel de Administración</h1>

      {/* MENÚ DEL PANEL */}
      <nav style={{ marginTop: "20px", marginBottom: "30px" }}>
        <Link to="news" style={{ marginRight: "15px" }}>➕ Crear Novedad</Link>
        <Link to="news-list">📄 Listado de Novedades</Link>
      </nav>

      {/* RUTAS INTERNAS DEL PANEL */}
      <Routes>
        <Route path="news" element={<NewsForm />} />
        <Route path="news-list" element={<NewsList admin={true} />} />
      </Routes>
    </div>
  );
}
