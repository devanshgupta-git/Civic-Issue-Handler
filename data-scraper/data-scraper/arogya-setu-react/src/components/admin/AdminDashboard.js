import React, { useEffect } from 'react';
import AdminNavbar from './AdminNavbar';
import { useAdmin } from '../../context/AdminContext';

const AdminDashboard = () => {
  const { issues, loading, loadIssues, adminUser } = useAdmin();

  useEffect(() => {
    loadIssues('all'); // Load all issues for dashboard overview
  }, []);

  const getStatusCount = (status) => {
    return issues.filter(issue => issue.status.toLowerCase() === status.toLowerCase()).length;
  };

  const getUrgencyCount = (urgency) => {
    return issues.filter(issue => issue.urgency.toLowerCase() === urgency.toLowerCase()).length;
  };

  const getCategoryStats = () => {
    const categoryCount = {};
    issues.forEach(issue => {
      const category = issue.category || 'General';
      categoryCount[category] = (categoryCount[category] || 0) + 1;
    });
    return Object.entries(categoryCount)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 6); // Top 6 categories
  };

  const getRecentIssues = () => {
    return issues
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
  };

  if (loading) {
    return (
      <div>
        <AdminNavbar />
        <div className="container-fluid py-4">
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading dashboard data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <AdminNavbar />
      
      <div className="container-fluid py-4">
        {/* Welcome Header */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h2 className="fw-bold text-primary mb-1">
                      🎯 Admin Dashboard
                    </h2>
                    <p className="text-muted mb-0">
                      Welcome back, <strong>{adminUser?.username}</strong>! 
                      Here's your civic issues overview.
                    </p>
                  </div>
                  <div className="text-end">
                    <small className="text-muted">
                      Last login: {new Date(adminUser?.loginTime).toLocaleString()}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Cards Row 1 - Status Overview */}
        <div className="row g-3 mb-4">
          <div className="col-md-3">
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
              <div className="card-body text-center" 
                   style={{ background: 'linear-gradient(45deg, #28a745, #20c997)' }}>
                <div style={{ fontSize: '2.5rem' }}>✅</div>
                <h3 className="text-white fw-bold">{issues.length}</h3>
                <p className="text-white-50 mb-0">Total Issues</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
              <div className="card-body text-center" 
                   style={{ background: 'linear-gradient(45deg, #ffc107, #fd7e14)' }}>
                <div style={{ fontSize: '2.5rem' }}>⏳</div>
                <h3 className="text-white fw-bold">{getStatusCount('pending')}</h3>
                <p className="text-white-50 mb-0">Pending</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
              <div className="card-body text-center" 
                   style={{ background: 'linear-gradient(45deg, #17a2b8, #6f42c1)' }}>
                <div style={{ fontSize: '2.5rem' }}>🔄</div>
                <h3 className="text-white fw-bold">{getStatusCount('in progress')}</h3>
                <p className="text-white-50 mb-0">In Progress</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
              <div className="card-body text-center" 
                   style={{ background: 'linear-gradient(45deg, #28a745, #198754)' }}>
                <div style={{ fontSize: '2.5rem' }}>✅</div>
                <h3 className="text-white fw-bold">{getStatusCount('resolved')}</h3>
                <p className="text-white-50 mb-0">Resolved</p>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Cards Row 2 - Urgency Overview */}
        <div className="row g-3 mb-4">
          <div className="col-md-3">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-body text-center" 
                   style={{ background: 'linear-gradient(45deg, #dc3545, #c82333)' }}>
                <div style={{ fontSize: '2rem' }}>🚨</div>
                <h4 className="text-white fw-bold">{getUrgencyCount('urgent')}</h4>
                <p className="text-white-50 mb-0">Urgent</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-body text-center" 
                   style={{ background: 'linear-gradient(45deg, #ffc107, #e0a800)' }}>
                <div style={{ fontSize: '2rem' }}>⚠️</div>
                <h4 className="text-white fw-bold">{getUrgencyCount('high')}</h4>
                <p className="text-white-50 mb-0">High Priority</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-body text-center" 
                   style={{ background: 'linear-gradient(45deg, #17a2b8, #138496)' }}>
                <div style={{ fontSize: '2rem' }}>⏰</div>
                <h4 className="text-white fw-bold">{getUrgencyCount('moderate')}</h4>
                <p className="text-white-50 mb-0">Moderate</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-body text-center" 
                   style={{ background: 'linear-gradient(45deg, #28a745, #1e7e34)' }}>
                <div style={{ fontSize: '2rem' }}>✅</div>
                <h4 className="text-white fw-bold">{getUrgencyCount('low')}</h4>
                <p className="text-white-50 mb-0">Low Priority</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Row */}
        <div className="row g-4">
          {/* Top Categories */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
              <div className="card-header bg-transparent border-0">
                <h5 className="fw-bold mb-0">📊 Top Issue Categories</h5>
              </div>
              <div className="card-body">
                {getCategoryStats().map(([category, count], index) => (
                  <div key={category} className="d-flex justify-content-between align-items-center mb-3">
                    <div className="d-flex align-items-center">
                      <div 
                        className="rounded-circle me-3 d-flex align-items-center justify-content-center text-white fw-bold"
                        style={{ 
                          width: '30px', 
                          height: '30px',
                          background: `hsl(${index * 60}, 70%, 50%)`
                        }}
                      >
                        {index + 1}
                      </div>
                      <span>{category}</span>
                    </div>
                    <span className="badge bg-primary rounded-pill">{count}</span>
                  </div>
                ))}
                {getCategoryStats().length === 0 && (
                  <p className="text-muted text-center">No category data available</p>
                )}
              </div>
            </div>
          </div>

          {/* Recent Issues */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
              <div className="card-header bg-transparent border-0">
                <h5 className="fw-bold mb-0">🕒 Recent Issues</h5>
              </div>
              <div className="card-body">
                {getRecentIssues().map(issue => (
                  <div key={issue.id} className="border-bottom pb-3 mb-3 last:border-0">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h6 className="fw-bold mb-1" style={{ fontSize: '0.9rem' }}>
                        {issue.title.length > 50 
                          ? `${issue.title.substring(0, 50)}...` 
                          : issue.title
                        }
                      </h6>
                      <span className={`badge ${
                        issue.urgency === 'urgent' ? 'bg-danger' :
                        issue.urgency === 'high' ? 'bg-warning' :
                        issue.urgency === 'moderate' ? 'bg-info' : 'bg-success'
                      }`}>
                        {issue.urgency}
                      </span>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">
                        📍 {issue.state} • 📅 {new Date(issue.date).toLocaleDateString()}
                      </small>
                      <small className="text-muted">👥 {issue.interactions}</small>
                    </div>
                  </div>
                ))}
                {getRecentIssues().length === 0 && (
                  <p className="text-muted text-center">No recent issues found</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="row mt-4">
          <div className="col-12">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-header bg-transparent border-0">
                <h5 className="fw-bold mb-0">🚀 Quick Actions</h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-3">
                    <button className="btn btn-primary btn-lg w-100" 
                            onClick={() => window.location.href = '/admin/issues'}
                            style={{ borderRadius: '10px' }}>
                      📋 Manage Issues
                    </button>
                  </div>
                  <div className="col-md-3">
                    <button className="btn btn-success btn-lg w-100" 
                            onClick={() => window.location.href = '/admin/data-upload'}
                            style={{ borderRadius: '10px' }}>
                      📤 Upload Data
                    </button>
                  </div>
                  <div className="col-md-3">
                    <button className="btn btn-info btn-lg w-100" 
                            onClick={() => window.location.href = '/admin/categories'}
                            style={{ borderRadius: '10px' }}>
                      📁 View Categories
                    </button>
                  </div>
                  <div className="col-md-3">
                    <button className="btn btn-outline-primary btn-lg w-100" 
                            onClick={() => window.location.href = '/'}
                            style={{ borderRadius: '10px' }}>
                      👁️ View Public Site
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;