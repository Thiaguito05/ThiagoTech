import React from 'react';
import AdminNavbar from './AdminNavbar';

const AdminLayout = ({ children }) => {
  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/admin';
  };

  return (
    <div>
      <AdminNavbar onLogout={handleLogout} />

      <main className="admin-container">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
