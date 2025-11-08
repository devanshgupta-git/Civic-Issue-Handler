import React, { useState } from 'react';
import AdminNavbar from './AdminNavbar';
import Papa from 'papaparse';

const DataUpload = () => {
  const [uploadStatus, setUploadStatus] = useState('');
  const [uploadType, setUploadType] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [previewData, setPreviewData] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);

  const categories = [
    { value: 'comprehensive', label: 'All Categories (Comprehensive)', file: 'comprehensive_civic_issues.csv' },
    { value: 'agriculture', label: 'Agriculture', file: 'civic_issues_agriculture.csv' },
    { value: 'digital_services', label: 'Digital Services', file: 'civic_issues_digital_services.csv' },
    { value: 'education', label: 'Education', file: 'civic_issues_education.csv' },
    { value: 'employment', label: 'Employment', file: 'civic_issues_employment.csv' },
    { value: 'environment', label: 'Environment', file: 'civic_issues_environment.csv' },
    { value: 'general', label: 'General', file: 'civic_issues_general.csv' },
    { value: 'government', label: 'Government', file: 'civic_issues_government.csv' },
    { value: 'healthcare', label: 'Healthcare', file: 'civic_issues_healthcare.csv' },
    { value: 'housing', label: 'Housing', file: 'civic_issues_housing.csv' },
    { value: 'infrastructure', label: 'Infrastructure', file: 'civic_issues_infrastructure.csv' },
    { value: 'law_order', label: 'Law & Order', file: 'civic_issues_law_&_order.csv' },
    { value: 'social_issues', label: 'Social Issues', file: 'civic_issues_social_issues.csv' },
    { value: 'transportation', label: 'Transportation', file: 'civic_issues_transportation.csv' }
  ];

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
    setPreviewData([]);
    setUploadStatus('');

    if (file && (file.name.endsWith('.csv') || file.name.endsWith('.xlsx') || file.name.endsWith('.xls'))) {
      // Preview the file
      Papa.parse(file, {
        complete: (results) => {
          if (results.data && results.data.length > 0) {
            setPreviewData(results.data.slice(0, 5)); // Show first 5 rows for preview
            setUploadStatus(`✅ File loaded successfully. ${results.data.length} rows found.`);
          }
        },
        header: true,
        skipEmptyLines: true,
        dynamicTyping: true
      });
    } else if (file) {
      setUploadStatus('❌ Please select a valid CSV or Excel file.');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !uploadType) {
      setUploadStatus('❌ Please select a file and category type.');
      return;
    }

    setIsUploading(true);
    setUploadStatus('⏳ Processing upload...');

    try {
      // Simulate file processing (in real implementation, this would upload to server)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setUploadStatus(`✅ Successfully uploaded ${selectedFile.name} as ${categories.find(c => c.value === uploadType)?.label} data!`);
      
      // Clear form
      setSelectedFile(null);
      setUploadType('');
      setPreviewData([]);
      document.getElementById('fileInput').value = '';
      
    } catch (error) {
      setUploadStatus('❌ Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const downloadTemplate = (categoryType) => {
    const template = [
      {
        title: 'Sample Issue Title',
        description: 'Sample issue description explaining the problem in detail',
        category: categories.find(c => c.value === categoryType)?.label || 'General',
        state: 'Sample State',
        urgency: 'moderate',
        status: 'pending',
        interactions: 100,
        date: new Date().toISOString().split('T')[0]
      }
    ];

    const csv = Papa.unparse(template);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', `template_${categories.find(c => c.value === categoryType)?.file || 'sample.csv'}`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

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
                  📤 Data Upload Management
                </h2>
                <p className="text-muted mb-0">
                  Upload and manage CSV/Excel files for civic issues data
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* Upload Form */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
              <div className="card-header bg-transparent border-0">
                <h5 className="fw-bold mb-0">📁 Upload New Data</h5>
              </div>
              <div className="card-body">
                {/* Category Selection */}
                <div className="mb-3">
                  <label className="form-label fw-bold">📋 Select Category Type</label>
                  <select
                    className="form-select form-select-lg"
                    value={uploadType}
                    onChange={(e) => setUploadType(e.target.value)}
                    style={{ borderRadius: '10px' }}
                  >
                    <option value="">Choose category to replace...</option>
                    {categories.map(category => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* File Upload */}
                <div className="mb-3">
                  <label className="form-label fw-bold">📎 Select File</label>
                  <input
                    type="file"
                    id="fileInput"
                    className="form-control form-control-lg"
                    accept=".csv,.xlsx,.xls"
                    onChange={handleFileSelect}
                    style={{ borderRadius: '10px' }}
                  />
                  <small className="text-muted">
                    Supported formats: CSV, Excel (.xlsx, .xls)
                  </small>
                </div>

                {/* Upload Status */}
                {uploadStatus && (
                  <div className={`alert ${uploadStatus.includes('❌') ? 'alert-danger' : 
                                          uploadStatus.includes('⏳') ? 'alert-warning' : 'alert-success'} mb-3`}>
                    {uploadStatus}
                  </div>
                )}

                {/* Upload Button */}
                <button
                  className="btn btn-primary btn-lg w-100 fw-bold"
                  onClick={handleUpload}
                  disabled={!selectedFile || !uploadType || isUploading}
                  style={{ 
                    borderRadius: '10px',
                    background: 'linear-gradient(45deg, #1976d2, #1565c0)',
                    border: 'none'
                  }}
                >
                  {isUploading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Processing...
                    </>
                  ) : (
                    '🚀 Upload Data'
                  )}
                </button>

                {/* Download Template */}
                {uploadType && (
                  <div className="mt-3">
                    <button
                      className="btn btn-outline-secondary btn-sm w-100"
                      onClick={() => downloadTemplate(uploadType)}
                      style={{ borderRadius: '8px' }}
                    >
                      📥 Download Template for {categories.find(c => c.value === uploadType)?.label}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Data Preview */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
              <div className="card-header bg-transparent border-0">
                <h5 className="fw-bold mb-0">👁️ Data Preview</h5>
              </div>
              <div className="card-body">
                {previewData.length > 0 ? (
                  <div>
                    <p className="text-muted mb-3">
                      Preview of first 5 rows from uploaded file:
                    </p>
                    <div className="table-responsive">
                      <table className="table table-sm table-bordered">
                        <thead className="table-light">
                          <tr>
                            {Object.keys(previewData[0] || {}).map(key => (
                              <th key={key} className="text-nowrap small">{key}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {previewData.map((row, index) => (
                            <tr key={index}>
                              {Object.values(row).map((value, i) => (
                                <td key={i} className="text-nowrap small">
                                  {String(value).length > 30 
                                    ? `${String(value).substring(0, 30)}...` 
                                    : String(value)
                                  }
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-5">
                    <div style={{ fontSize: '4rem', opacity: 0.3 }}>📄</div>
                    <h6 className="text-muted">No file selected</h6>
                    <p className="text-muted small">
                      Select a CSV or Excel file to see preview
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Current Files Status */}
        <div className="row mt-4">
          <div className="col-12">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-header bg-transparent border-0">
                <h5 className="fw-bold mb-0">📊 Current Data Files Status</h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  {categories.map(category => (
                    <div key={category.value} className="col-md-4 col-lg-3">
                      <div className="card border-1 h-100" style={{ borderRadius: '10px' }}>
                        <div className="card-body text-center p-3">
                          <div className="mb-2" style={{ fontSize: '1.5rem' }}>
                            {category.value === 'comprehensive' ? '📋' :
                             category.value === 'agriculture' ? '🌾' :
                             category.value === 'digital_services' ? '📱' :
                             category.value === 'education' ? '🎓' :
                             category.value === 'employment' ? '💼' :
                             category.value === 'environment' ? '🌍' :
                             category.value === 'general' ? '📝' :
                             category.value === 'government' ? '🏛️' :
                             category.value === 'healthcare' ? '🏥' :
                             category.value === 'housing' ? '🏠' :
                             category.value === 'infrastructure' ? '🚧' :
                             category.value === 'law_order' ? '⚖️' :
                             category.value === 'social_issues' ? '👥' :
                             category.value === 'transportation' ? '🚌' : '📄'}
                          </div>
                          <h6 className="fw-bold mb-1" style={{ fontSize: '0.8rem' }}>
                            {category.label}
                          </h6>
                          <small className="text-success d-block">✅ Active</small>
                          <small className="text-muted">{category.file}</small>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Upload Guidelines */}
        <div className="row mt-4">
          <div className="col-12">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-header bg-transparent border-0">
                <h5 className="fw-bold mb-0">📋 Upload Guidelines</h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6">
                    <h6 className="fw-bold text-success">✅ Required Columns</h6>
                    <ul className="list-unstyled small">
                      <li>• <strong>title</strong> - Issue title</li>
                      <li>• <strong>description</strong> - Issue description</li>
                      <li>• <strong>category</strong> - Issue category</li>
                      <li>• <strong>state</strong> - Location/State</li>
                      <li>• <strong>urgency</strong> - Priority level</li>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <h6 className="fw-bold text-info">ℹ️ Optional Columns</h6>
                    <ul className="list-unstyled small">
                      <li>• <strong>status</strong> - Current status</li>
                      <li>• <strong>interactions</strong> - Support count</li>
                      <li>• <strong>date</strong> - Issue date</li>
                    </ul>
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

export default DataUpload;