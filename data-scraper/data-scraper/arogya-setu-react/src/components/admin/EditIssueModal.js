import React, { useState, useEffect } from 'react';
import { useAdmin } from '../../context/AdminContext';

const EditIssueModal = ({ issue, show, onClose }) => {
  const { updateIssue } = useAdmin();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    state: '',
    status: '',
    urgency: ''
  });

  useEffect(() => {
    if (issue) {
      setFormData({
        title: issue.title || '',
        description: issue.description || '',
        category: issue.category || '',
        state: issue.state || '',
        status: issue.status || '',
        urgency: issue.urgency || ''
      });
    }
  }, [issue]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateIssue(issue.id, formData);
    onClose();
  };

  if (!show) return null;

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content" style={{ borderRadius: '15px' }}>
          <div className="modal-header border-0" style={{ background: 'linear-gradient(45deg, #1976d2, #1565c0)' }}>
            <h5 className="modal-title text-white fw-bold">
              ✏️ Edit Issue #{issue?.id}
            </h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onClose}
            ></button>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row g-3">
                {/* Title */}
                <div className="col-12">
                  <label className="form-label fw-bold">📝 Issue Title</label>
                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    style={{ borderRadius: '8px' }}
                  />
                </div>

                {/* Description */}
                <div className="col-12">
                  <label className="form-label fw-bold">📄 Description</label>
                  <textarea
                    className="form-control"
                    name="description"
                    rows="4"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    style={{ borderRadius: '8px' }}
                  ></textarea>
                </div>

                {/* Category and State */}
                <div className="col-md-6">
                  <label className="form-label fw-bold">📁 Category</label>
                  <select
                    className="form-select"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    style={{ borderRadius: '8px' }}
                  >
                    <option value="">Select Category</option>
                    <option value="Agriculture">Agriculture</option>
                    <option value="Digital Services">Digital Services</option>
                    <option value="Education">Education</option>
                    <option value="Employment">Employment</option>
                    <option value="Environment">Environment</option>
                    <option value="General">General</option>
                    <option value="Government">Government</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Housing">Housing</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Law & Order">Law & Order</option>
                    <option value="Social Issues">Social Issues</option>
                    <option value="Transportation">Transportation</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-bold">📍 State</label>
                  <input
                    type="text"
                    className="form-control"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    style={{ borderRadius: '8px' }}
                  />
                </div>

                {/* Status and Urgency */}
                <div className="col-md-6">
                  <label className="form-label fw-bold">📊 Status</label>
                  <select
                    className="form-select"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    style={{ borderRadius: '8px' }}
                  >
                    <option value="pending">Pending</option>
                    <option value="in progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-bold">⚠️ Urgency</label>
                  <select
                    className="form-select"
                    name="urgency"
                    value={formData.urgency}
                    onChange={handleChange}
                    style={{ borderRadius: '8px' }}
                  >
                    <option value="low">Low</option>
                    <option value="moderate">Moderate</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>

                {/* Issue Metadata */}
                <div className="col-12">
                  <div className="card bg-light border-0" style={{ borderRadius: '8px' }}>
                    <div className="card-body">
                      <h6 className="fw-bold mb-2">📊 Issue Metadata</h6>
                      <div className="row g-2 small">
                        <div className="col-md-4">
                          <strong>Issue ID:</strong> #{issue?.id}
                        </div>
                        <div className="col-md-4">
                          <strong>Interactions:</strong> 👥 {issue?.interactions.toLocaleString()}
                        </div>
                        <div className="col-md-4">
                          <strong>Date:</strong> {new Date(issue?.date).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="modal-footer border-0">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
                style={{ borderRadius: '8px' }}
              >
                ❌ Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ 
                  borderRadius: '8px',
                  background: 'linear-gradient(45deg, #1976d2, #1565c0)',
                  border: 'none'
                }}
              >
                ✅ Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditIssueModal;