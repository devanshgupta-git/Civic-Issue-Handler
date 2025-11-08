import React, { useEffect, useState } from 'react';
import AdminNavbar from './AdminNavbar';
import { useAdmin } from '../../context/AdminContext';

const CategoriesView = () => {
  const { issues, loading, loadIssues } = useAdmin();
  const [categoryStats, setCategoryStats] = useState([]);

  const categories = [
    { value: 'all', label: 'All Categories', icon: '📋', color: '#6c757d' },
    { value: 'agriculture', label: 'Agriculture', icon: '🌾', color: '#28a745' },
    { value: 'digital_services', label: 'Digital Services', icon: '📱', color: '#007bff' },
    { value: 'education', label: 'Education', icon: '🎓', color: '#6f42c1' },
    { value: 'employment', label: 'Employment', icon: '💼', color: '#fd7e14' },
    { value: 'environment', label: 'Environment', icon: '🌍', color: '#20c997' },
    { value: 'general', label: 'General', icon: '📝', color: '#6c757d' },
    { value: 'government', label: 'Government', icon: '🏛️', color: '#dc3545' },
    { value: 'healthcare', label: 'Healthcare', icon: '🏥', color: '#e83e8c' },
    { value: 'housing', label: 'Housing', icon: '🏠', color: '#fd7e14' },
    { value: 'infrastructure', label: 'Infrastructure', icon: '🚧', color: '#ffc107' },
    { value: 'law_order', label: 'Law & Order', icon: '⚖️', color: '#dc3545' },
    { value: 'social_issues', label: 'Social Issues', icon: '👥', color: '#6f42c1' },
    { value: 'transportation', label: 'Transportation', icon: '🚌', color: '#17a2b8' }
  ];

  useEffect(() => {
    loadIssues('all');
  }, []);

  useEffect(() => {
    if (issues.length > 0) {
      const stats = categories.map(category => {
        if (category.value === 'all') {
          return {
            ...category,
            count: issues.length,
            urgentCount: issues.filter(i => i.urgency === 'urgent').length,
            pendingCount: issues.filter(i => i.status === 'pending').length,
            resolvedCount: issues.filter(i => i.status === 'resolved').length
          };
        }

        const categoryIssues = issues.filter(issue => 
          issue.category.toLowerCase().replace(/[^a-z0-9]/g, '_') === category.value ||
          issue.category.toLowerCase().includes(category.label.toLowerCase())
        );

        return {
          ...category,
          count: categoryIssues.length,
          urgentCount: categoryIssues.filter(i => i.urgency === 'urgent').length,
          pendingCount: categoryIssues.filter(i => i.status === 'pending').length,
          resolvedCount: categoryIssues.filter(i => i.status === 'resolved').length
        };
      }).sort((a, b) => b.count - a.count);

      setCategoryStats(stats);
    }
  }, [issues]);

  const loadCategoryData = (categoryValue) => {
    loadIssues(categoryValue);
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
            <p className="mt-3">Loading category data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <AdminNavbar />
      
      <div className="container-fluid py-4">
        {/* Header */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-body">
                <h2 className="fw-bold text-primary mb-1">
                  📁 Categories Overview
                </h2>
                <p className="text-muted mb-0">
                  View and manage issue categories with detailed statistics
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Category Cards Grid */}
        <div className="row g-4">
          {categoryStats.map((category) => (
            <div key={category.value} className="col-lg-4 col-md-6">
              <div 
                className="card border-0 shadow-sm h-100" 
                style={{ 
                  borderRadius: '15px',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onClick={() => loadCategoryData(category.value)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
                }}
              >
                {/* Category Header */}
                <div 
                  className="card-header border-0 text-white"
                  style={{ 
                    background: `linear-gradient(45deg, ${category.color}, ${category.color}dd)`,
                    borderRadius: '15px 15px 0 0'
                  }}
                >
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center">
                      <span style={{ fontSize: '2rem', marginRight: '0.5rem' }}>
                        {category.icon}
                      </span>
                      <div>
                        <h5 className="mb-0 fw-bold">{category.label}</h5>
                        <small className="text-white-50">
                          {category.value === 'all' ? 'All Issues' : 'Category Data'}
                        </small>
                      </div>
                    </div>
                    <div className="text-end">
                      <h3 className="mb-0 fw-bold">{category.count}</h3>
                      <small className="text-white-50">Total Issues</small>
                    </div>
                  </div>
                </div>

                {/* Category Stats */}
                <div className="card-body">
                  <div className="row g-3">
                    <div className="col-6">
                      <div className="text-center p-3 rounded" style={{ backgroundColor: '#fff3cd' }}>
                        <div style={{ fontSize: '1.5rem', color: '#856404' }}>⏳</div>
                        <h6 className="fw-bold mb-0" style={{ color: '#856404' }}>
                          {category.pendingCount}
                        </h6>
                        <small className="text-muted">Pending</small>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="text-center p-3 rounded" style={{ backgroundColor: '#d1ecf1' }}>
                        <div style={{ fontSize: '1.5rem', color: '#0c5460' }}>✅</div>
                        <h6 className="fw-bold mb-0" style={{ color: '#0c5460' }}>
                          {category.resolvedCount}
                        </h6>
                        <small className="text-muted">Resolved</small>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="text-center p-3 rounded" style={{ backgroundColor: '#f8d7da' }}>
                        <div style={{ fontSize: '1.5rem', color: '#721c24' }}>🚨</div>
                        <h6 className="fw-bold mb-0" style={{ color: '#721c24' }}>
                          {category.urgentCount}
                        </h6>
                        <small className="text-muted">Urgent Issues</small>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-3">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <small className="text-muted fw-bold">Resolution Rate</small>
                      <small className="text-muted">
                        {category.count > 0 
                          ? Math.round((category.resolvedCount / category.count) * 100)
                          : 0
                        }%
                      </small>
                    </div>
                    <div className="progress" style={{ height: '8px', borderRadius: '4px' }}>
                      <div 
                        className="progress-bar"
                        style={{ 
                          width: `${category.count > 0 ? (category.resolvedCount / category.count) * 100 : 0}%`,
                          backgroundColor: category.color,
                          borderRadius: '4px'
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Load Data Button */}
                  <button 
                    className="btn btn-outline-primary btn-sm w-100 mt-3"
                    onClick={(e) => {
                      e.stopPropagation();
                      loadCategoryData(category.value);
                    }}
                    style={{ borderRadius: '8px' }}
                  >
                    📊 Load {category.label} Data
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Statistics */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-header bg-transparent border-0">
                <h5 className="fw-bold mb-0">📊 Category Summary</h5>
              </div>
              <div className="card-body">
                <div className="row g-4">
                  <div className="col-md-3">
                    <div className="text-center">
                      <div className="mb-2" style={{ fontSize: '2.5rem' }}>📋</div>
                      <h4 className="fw-bold text-primary">
                        {categoryStats.filter(c => c.value !== 'all').length}
                      </h4>
                      <p className="text-muted mb-0">Active Categories</p>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center">
                      <div className="mb-2" style={{ fontSize: '2.5rem' }}>🏆</div>
                      <h4 className="fw-bold text-success">
                        {categoryStats.length > 0 
                          ? categoryStats.filter(c => c.value !== 'all')[0]?.label || 'N/A'
                          : 'N/A'
                        }
                      </h4>
                      <p className="text-muted mb-0">Top Category</p>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center">
                      <div className="mb-2" style={{ fontSize: '2.5rem' }}>⚡</div>
                      <h4 className="fw-bold text-warning">
                        {categoryStats.reduce((sum, cat) => sum + cat.urgentCount, 0)}
                      </h4>
                      <p className="text-muted mb-0">Total Urgent</p>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center">
                      <div className="mb-2" style={{ fontSize: '2.5rem' }}>✅</div>
                      <h4 className="fw-bold text-info">
                        {issues.length > 0 
                          ? Math.round((categoryStats.reduce((sum, cat) => sum + cat.resolvedCount, 0) / issues.length) * 100)
                          : 0
                        }%
                      </h4>
                      <p className="text-muted mb-0">Overall Resolution</p>
                    </div>
                  </div>
                </div>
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
                    <button 
                      className="btn btn-primary btn-lg w-100" 
                      onClick={() => window.location.href = '/admin/issues'}
                      style={{ borderRadius: '10px' }}
                    >
                      📋 Manage All Issues
                    </button>
                  </div>
                  <div className="col-md-3">
                    <button 
                      className="btn btn-warning btn-lg w-100" 
                      onClick={() => loadCategoryData('all')}
                      style={{ borderRadius: '10px' }}
                    >
                      🔄 Refresh Data
                    </button>
                  </div>
                  <div className="col-md-3">
                    <button 
                      className="btn btn-success btn-lg w-100" 
                      onClick={() => window.location.href = '/admin/data-upload'}
                      style={{ borderRadius: '10px' }}
                    >
                      📤 Upload New Data
                    </button>
                  </div>
                  <div className="col-md-3">
                    <button 
                      className="btn btn-info btn-lg w-100" 
                      onClick={() => window.location.href = '/admin/dashboard'}
                      style={{ borderRadius: '10px' }}
                    >
                      📊 Back to Dashboard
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

export default CategoriesView;