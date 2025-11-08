import React from 'react';
import { Link } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';

const AdminNavbar = () => {
  const { adminUser, logout } = useAdmin();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark shadow-sm" 
         style={{ background: 'linear-gradient(45deg, #1976d2, #1565c0)' }}>
      <div className="container-fluid">
        {/* Brand */}
        <Link className="navbar-brand d-flex align-items-center" to="/admin/dashboard">
          <div 
            className="rounded-circle bg-white d-flex align-items-center justify-content-center me-3"
            style={{ width: '40px', height: '40px' }}
          >
            <span style={{ fontSize: '18px', color: '#1976d2' }}>🛡️</span>
          </div>
          <div>
            <strong>Arogya Setu Admin</strong>
            <br />
            <small className="text-white-50">Control Panel</small>
          </div>
        </Link>

        {/* Toggle button for mobile */}
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation items */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link text-white" to="/admin/dashboard">
                📊 Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/admin/issues">
                📋 Issues
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/admin/categories">
                📁 Categories
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/admin/data-upload">
                📤 Data Upload
              </Link>
            </li>
          </ul>

          {/* User info and logout */}
          <div className="d-flex align-items-center">
            <span className="text-white me-3">
              <small>Welcome, <strong>{adminUser?.username}</strong></small>
            </span>
            <Link to="/" className="btn btn-outline-light btn-sm me-2">
              👁️ View Site
            </Link>
            <button 
              className="btn btn-light btn-sm" 
              onClick={handleLogout}
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;