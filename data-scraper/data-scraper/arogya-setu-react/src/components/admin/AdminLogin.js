import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';

const AdminLogin = () => {
  const { login, isAuthenticated } = useAdmin();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Redirect if already authenticated
  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.username || !formData.password) {
      setError('Please enter both username and password');
      setLoading(false);
      return;
    }

    const result = login(formData.username, formData.password);
    
    if (!result.success) {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div 
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-4">
            <div 
              className="card shadow-lg border-0"
              style={{ borderRadius: '15px', overflow: 'hidden' }}
            >
              {/* Header */}
              <div 
                className="card-header text-center py-4"
                style={{ 
                  background: 'linear-gradient(45deg, #1976d2, #1565c0)',
                  border: 'none'
                }}
              >
                <div className="d-flex justify-content-center align-items-center mb-3">
                  <div 
                    className="rounded-circle bg-white d-flex align-items-center justify-content-center me-3"
                    style={{ width: '50px', height: '50px' }}
                  >
                    <span style={{ fontSize: '24px', color: '#1976d2' }}>🔐</span>
                  </div>
                  <div>
                    <h3 className="text-white mb-0 fw-bold">Admin Panel</h3>
                    <small className="text-white-50">Arogya Setu</small>
                  </div>
                </div>
              </div>

              {/* Login Form */}
              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  {error && (
                    <div className="alert alert-danger mb-3" role="alert">
                      <i className="bi bi-exclamation-triangle-fill me-2"></i>
                      {error}
                    </div>
                  )}

                  <div className="mb-3">
                    <label htmlFor="username" className="form-label fw-bold text-muted">
                      👤 Username
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      id="username"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      placeholder="Enter your username"
                      style={{ 
                        borderRadius: '10px',
                        border: '2px solid #e0e0e0',
                        transition: 'all 0.3s ease'
                      }}
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="password" className="form-label fw-bold text-muted">
                      🔒 Password
                    </label>
                    <input
                      type="password"
                      className="form-control form-control-lg"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      style={{ 
                        borderRadius: '10px',
                        border: '2px solid #e0e0e0',
                        transition: 'all 0.3s ease'
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 fw-bold"
                    disabled={loading}
                    style={{ 
                      background: 'linear-gradient(45deg, #1976d2, #1565c0)',
                      border: 'none',
                      borderRadius: '10px',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Logging in...
                      </>
                    ) : (
                      '🚀 Login to Admin Panel'
                    )}
                  </button>
                </form>

                {/* Demo Credentials */}
                <div className="mt-4 p-3 bg-light rounded" style={{ borderRadius: '10px' }}>
                  <small className="text-muted d-block text-center">
                    <strong>Demo Credentials:</strong><br />
                    Username: <code>admin</code><br />
                    Password: <code>admin123</code>
                  </small>
                </div>
              </div>

              {/* Footer */}
              <div className="card-footer text-center bg-light border-0">
                <small className="text-muted">
                  © 2025 Arogya Setu Admin Panel
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;