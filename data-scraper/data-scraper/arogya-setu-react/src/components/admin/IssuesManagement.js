import React, { useEffect, useState } from 'react';
import AdminNavbar from './AdminNavbar';
import EditIssueModal from './EditIssueModal';
import { useAdmin } from '../../context/AdminContext';

const IssuesManagement = () => {
  const { 
    issues, 
    loading, 
    loadIssues, 
    updateIssueStatus, 
    updateIssueUrgency, 
    deleteIssue 
  } = useAdmin();

  const [filteredIssues, setFilteredIssues] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [urgencyFilter, setUrgencyFilter] = useState('all');
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    loadIssues('all');
  }, []);

  useEffect(() => {
    let filtered = issues;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(issue =>
        issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        issue.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        issue.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(issue => 
        issue.status.toLowerCase() === statusFilter.toLowerCase()
      );
    }

    // Urgency filter
    if (urgencyFilter !== 'all') {
      filtered = filtered.filter(issue => 
        issue.urgency.toLowerCase() === urgencyFilter.toLowerCase()
      );
    }

    // Sort by urgency and date
    filtered.sort((a, b) => {
      const urgencyOrder = { urgent: 4, high: 3, moderate: 2, low: 1 };
      if (urgencyOrder[a.urgency] !== urgencyOrder[b.urgency]) {
        return urgencyOrder[b.urgency] - urgencyOrder[a.urgency];
      }
      return new Date(b.date) - new Date(a.date);
    });

    setFilteredIssues(filtered);
  }, [issues, searchTerm, statusFilter, urgencyFilter]);

  const handleStatusChange = (issueId, newStatus) => {
    updateIssueStatus(issueId, newStatus);
  };

  const handleUrgencyChange = (issueId, newUrgency) => {
    updateIssueUrgency(issueId, newUrgency);
  };

  const handleEditIssue = (issue) => {
    setSelectedIssue(issue);
    setShowEditModal(true);
  };

  const handleDeleteIssue = (issueId, issueTitle) => {
    if (window.confirm(`Are you sure you want to delete "${issueTitle}"?`)) {
      deleteIssue(issueId);
    }
  };

  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case 'pending': return 'badge bg-warning';
      case 'in progress': return 'badge bg-info';
      case 'resolved': return 'badge bg-success';
      case 'closed': return 'badge bg-secondary';
      default: return 'badge bg-light text-dark';
    }
  };

  const getUrgencyBadge = (urgency) => {
    switch (urgency.toLowerCase()) {
      case 'urgent': return 'badge bg-danger';
      case 'high': return 'badge bg-warning';
      case 'moderate': return 'badge bg-info';
      case 'low': return 'badge bg-success';
      default: return 'badge bg-secondary';
    }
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
            <p className="mt-3">Loading issues...</p>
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
                  📋 Issues Management
                </h2>
                <p className="text-muted mb-0">
                  Manage and moderate civic issues reported by citizens
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
          <div className="card-body">
            <div className="row g-3">
              {/* Search */}
              <div className="col-md-4">
                <label className="form-label fw-bold">🔍 Search Issues</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by title, description, or category..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ borderRadius: '8px' }}
                />
              </div>

              {/* Status Filter */}
              <div className="col-md-4">
                <label className="form-label fw-bold">📊 Filter by Status</label>
                <select
                  className="form-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  style={{ borderRadius: '8px' }}
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="in progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              {/* Urgency Filter */}
              <div className="col-md-4">
                <label className="form-label fw-bold">⚠️ Filter by Urgency</label>
                <select
                  className="form-select"
                  value={urgencyFilter}
                  onChange={(e) => setUrgencyFilter(e.target.value)}
                  style={{ borderRadius: '8px' }}
                >
                  <option value="all">All Urgency Levels</option>
                  <option value="urgent">Urgent</option>
                  <option value="high">High</option>
                  <option value="moderate">Moderate</option>
                  <option value="low">Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Issues Table */}
        <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
          <div className="card-header bg-transparent border-0">
            <div className="d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0">
                Issues List ({filteredIssues.length} items)
              </h5>
            </div>
          </div>
          <div className="card-body p-0">
            {filteredIssues.length === 0 ? (
              <div className="text-center py-5">
                <div style={{ fontSize: '4rem', opacity: 0.3 }}>📋</div>
                <h5 className="text-muted">No issues found</h5>
                <p className="text-muted">Try adjusting your search or filter criteria</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th className="border-0 fw-bold">Issue</th>
                      <th className="border-0 fw-bold">Category</th>
                      <th className="border-0 fw-bold">Status</th>
                      <th className="border-0 fw-bold">Urgency</th>
                      <th className="border-0 fw-bold">State</th>
                      <th className="border-0 fw-bold">Interactions</th>
                      <th className="border-0 fw-bold">Date</th>
                      <th className="border-0 fw-bold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredIssues.map(issue => (
                      <tr key={issue.id}>
                        <td>
                          <div>
                            <h6 className="mb-1 fw-bold" style={{ fontSize: '0.9rem' }}>
                              {issue.title.length > 40 
                                ? `${issue.title.substring(0, 40)}...` 
                                : issue.title
                              }
                            </h6>
                            <small className="text-muted">
                              {issue.description.length > 60
                                ? `${issue.description.substring(0, 60)}...`
                                : issue.description
                              }
                            </small>
                          </div>
                        </td>
                        <td>
                          <span className="badge bg-light text-dark border">
                            {issue.category}
                          </span>
                        </td>
                        <td>
                          <select
                            className={`form-select form-select-sm ${getStatusBadge(issue.status)}`}
                            value={issue.status}
                            onChange={(e) => handleStatusChange(issue.id, e.target.value)}
                            style={{ minWidth: '120px' }}
                          >
                            <option value="pending">Pending</option>
                            <option value="in progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>
                        <td>
                          <select
                            className={`form-select form-select-sm ${getUrgencyBadge(issue.urgency)}`}
                            value={issue.urgency}
                            onChange={(e) => handleUrgencyChange(issue.id, e.target.value)}
                            style={{ minWidth: '100px' }}
                          >
                            <option value="low">Low</option>
                            <option value="moderate">Moderate</option>
                            <option value="high">High</option>
                            <option value="urgent">Urgent</option>
                          </select>
                        </td>
                        <td>
                          <small>{issue.state}</small>
                        </td>
                        <td>
                          <span className="fw-bold">👥 {issue.interactions.toLocaleString()}</span>
                        </td>
                        <td>
                          <small>{new Date(issue.date).toLocaleDateString()}</small>
                        </td>
                        <td>
                          <div className="btn-group" role="group">
                            <button
                              className="btn btn-outline-primary btn-sm"
                              onClick={() => handleEditIssue(issue)}
                              title="Edit Issue"
                            >
                              ✏️
                            </button>
                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => handleDeleteIssue(issue.id, issue.title)}
                              title="Delete Issue"
                            >
                              🗑️
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Edit Issue Modal */}
      {showEditModal && selectedIssue && (
        <EditIssueModal
          issue={selectedIssue}
          show={showEditModal}
          onClose={() => {
            setShowEditModal(false);
            setSelectedIssue(null);
          }}
        />
      )}
    </div>
  );
};

export default IssuesManagement;