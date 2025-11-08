// React + hooks
import React, { useState, useEffect } from 'react';

// auth context (only import once)
import { useAuth } from '../context/AuthContext';

// routing if used
import { Link } from 'react-router-dom';

// firebase firestore helpers
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

// other libs used
import Papa from 'papaparse';
import 'bootstrap/dist/css/bootstrap.min.css';



const ArogyaSetuIssuesPanel = () => {
  const [issues, setIssues] = useState([]);
  const [filteredIssues, setFilteredIssues] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedUrgency, setSelectedUrgency] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedIssue, setExpandedIssue] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newCategory, setNewCategory] = useState('General');
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState('');


  const { currentUser, logout } = useAuth();          // ✅ added

  // Category mapping for CSV files
  const categories = [
    { value: 'all',             label: 'All Categories',  file: 'comprehensive_civic_issues.csv' },
    { value: 'agriculture',     label: 'Agriculture',     file: 'civic_issues_agriculture.csv' },
    { value: 'digital_services',label: 'Digital Services',file: 'civic_issues_digital_services.csv' },
    { value: 'education',       label: 'Education',       file: 'civic_issues_education.csv' },
    { value: 'employment',      label: 'Employment',      file: 'civic_issues_employment.csv' },
    { value: 'environment',     label: 'Environment',     file: 'civic_issues_environment.csv' },
    { value: 'general',         label: 'General',         file: 'civic_issues_general.csv' },
    { value: 'government',      label: 'Government',      file: 'civic_issues_government.csv' },
    { value: 'healthcare',      label: 'Healthcare',      file: 'civic_issues_healthcare.csv' },
    { value: 'housing',         label: 'Housing',         file: 'civic_issues_housing.csv' },
    { value: 'infrastructure',  label: 'Infrastructure',  file: 'civic_issues_infrastructure.csv' },
    { value: 'law_order',       label: 'Law & Order',     file: 'civic_issues_law_&_order.csv' },
    { value: 'social_issues',   label: 'Social Issues',   file: 'civic_issues_social_issues.csv' },
    { value: 'transportation',  label: 'Transportation',  file: 'civic_issues_transportation.csv' }
  ];

  const states = ['all', 'India', 'Delhi', 'Uttar Pradesh', 'Madhya Pradesh', 'Maharashtra', 'Tamil Nadu', 'Kerala', 'Karnataka'];
  const urgencyLevels = ['all', 'urgent', 'high', 'moderate', 'low'];

  const getUrgencyBadge = (urgency) => {
    switch ((urgency || '').toLowerCase()) {
      case 'urgent':   return 'badge bg-danger';
      case 'high':     return 'badge bg-warning';
      case 'moderate': return 'badge bg-info';
      case 'low':      return 'badge bg-success';
      default:         return 'badge bg-secondary';
    }
  };

  const getUrgencyIcon = (urgency) => {
    switch ((urgency || '').toLowerCase()) {
      case 'urgent':   return '🚨';
      case 'high':     return '⚠️';
      case 'moderate': return '⏰';
      case 'low':      return '✅';
      default:         return '⏰';
    }
  };

  const getCategoryIcon = (category) => {
    const iconMap = {
      'all': '📋',
      'agriculture': '🌾',
      'digital_services': '📱',
      'education': '🎓',
      'employment': '💼',
      'environment': '🌍',
      'general': '📝',
      'government': '🏛️',
      'healthcare': '🏥',
      'housing': '🏠',
      'infrastructure': '🚧',
      'law_order': '⚖️',
      'social_issues': '👥',
      'transportation': '🚌'
    };
    return iconMap[category] || '📋';
  };

  // Load CSV data based on selected category
  const loadCategoryData = async (categoryValue) => {
    setLoading(true);
    setError('');
    try {
      const selectedCat = categories.find(cat => cat.value === categoryValue);
      if (!selectedCat) return;

      const response = await fetch(`/civic_data/${selectedCat.file}`);
      if (!response.ok) throw new Error(`Failed to load ${selectedCat.label} data`);

      const csvText = await response.text();
      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        dynamicTyping: true,
        complete: (results) => {
          try {
            const newIssues = results.data
              .filter(row => row && Object.keys(row).length > 1)
              .map((row, index) => ({
                id: index + 1,
                title:
                  row.title || row.Title || row['Issue Title'] || row['issue_title'] || 'Untitled Issue',
                description:
                  row.description || row.Description || row['Issue Description'] || row['issue_description'] || 'No description provided',
                category:
                  row.category || row.Category || row['Category'] || selectedCat.label,
                state:
                  row.state || row.State || row['Location'] || row['location'] || 'India',
                urgency:
                  (row.urgency || row.Urgency || row['priority'] || 'low').toLowerCase(),
                interactions:
                  parseInt(row.interactions || row.Interactions || row['votes'] || row['support_count'] || Math.floor(Math.random() * 5000)),
                date:
                  row.date || row.Date || row['created_date'] || new Date().toISOString().split('T')[0],
                status:
                  row.status || row.Status || 'pending'
              }));
            setIssues(newIssues);
          } catch (parseError) {
            setError('Error parsing CSV data. Please check the file format.');
            console.error('Parse error:', parseError);
          }
        }
      });
    } catch (fetchError) {
      setError(`Unable to load data: ${fetchError.message}`);
      console.error('Fetch error:', fetchError);
    } finally {
      setLoading(false);
    }
  };

  // Load initial data
  useEffect(() => {
    loadCategoryData('all');
  }, []);

  // Handle category change
  const handleCategoryChange = (categoryValue) => {
    setSelectedCategory(categoryValue);
    loadCategoryData(categoryValue);
  };

  const handleCreatePost = async (e) => {
  e.preventDefault();
  setCreateError('');
  if (!currentUser) {
    setCreateError('You must be signed in to create a post.');
    return;
  }
  if (!newTitle.trim()) {
    setCreateError('Please enter a title.');
    return;
  }

  try {
    setCreating(true);
    // create object to store. Add fields you want (source, location etc.)
    const docRef = await addDoc(collection(db, 'issues'), {
      title: newTitle.trim(),
      description: newDescription.trim() || '',
      category: newCategory || 'General',
      state: 'India',                 // you can provide UI to choose state if needed
      urgency: 'low',
      interactions: 0,
      createdBy: currentUser.uid || currentUser.email,
      createdByName: currentUser.displayName || currentUser.email || null,
      createdAt: serverTimestamp(),
      status: 'pending'
    });

    // optimistic UI: add to local state so it appears right away
    const newIssue = {
      id: docRef.id, // firestore generated id
      title: newTitle.trim(),
      description: newDescription.trim(),
      category: newCategory,
      state: 'India',
      urgency: 'low',
      interactions: 0,
      createdBy: currentUser.uid || currentUser.email,
      createdByName: currentUser.displayName || currentUser.email || null,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    setIssues(prev => [newIssue, ...prev]);
    setShowCreate(false);
    // reset form
    setNewTitle(''); setNewDescription(''); setNewCategory('General');
  } catch (err) {
    console.error('create post error', err);
    setCreateError(err.message || 'Unable to create post');
  } finally {
    setCreating(false);
  }
};

  const handleInteraction = (issueId) => {
    setIssues(prevIssues =>
      prevIssues.map(issue => {
        if (issue.id === issueId) {
          const newInteractions = (Number(issue.interactions) || 0) + 1;
          let newUrgency = issue.urgency;
          if (newInteractions >= 10000)      newUrgency = 'urgent';
          else if (newInteractions >= 5000)  newUrgency = 'high';
          else if (newInteractions >= 2000)  newUrgency = 'moderate';
          else                               newUrgency = 'low';
          return { ...issue, interactions: newInteractions, urgency: newUrgency };
        }
        return issue;
      })
    );
  };

  // Filtering + sorting
  useEffect(() => {
    let filtered = issues;

    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      filtered = filtered.filter(issue =>
        (issue.title || '').toLowerCase().includes(q) ||
        (issue.description || '').toLowerCase().includes(q) ||
        (issue.category || '').toLowerCase().includes(q)
      );
    }
    if (selectedState !== 'all') {
      filtered = filtered.filter(issue => (issue.state || '') === selectedState);
    }
    if (selectedUrgency !== 'all') {
      filtered = filtered.filter(issue => (issue.urgency || '') === selectedUrgency);
    }

    const urgencyOrder = { urgent: 4, high: 3, moderate: 2, low: 1 };
    filtered.sort((a, b) => {
      const ua = urgencyOrder[(a.urgency || '').toLowerCase()] || 0;
      const ub = urgencyOrder[(b.urgency || '').toLowerCase()] || 0;
      if (ua !== ub) return ub - ua;
      return (Number(b.interactions) || 0) - (Number(a.interactions) || 0);
    });

    setFilteredIssues(filtered);
  }, [issues, searchTerm, selectedState, selectedUrgency]);

  // ============== NEW CIVIC THEME UI (markup only) ==============
  return (
    <div className="civic-shell">
      {/* Sticky header */}
      <header className="civic-hero">
        <div className="bar">
          <div className="brand-badge">A</div>
          <div>
            <h1 className="brand-title">Arogya Setu</h1>
            <div className="brand-sub">Citizen Issues Panel</div>
          </div>

          {/* ✅ Right-side auth controls + total issues */}
          <div className="d-flex align-items-center gap-3" style={{ marginLeft: 'auto' }}>
            <span>Issues: <strong className="mono">{filteredIssues.length}</strong></span>

            {currentUser ? (
              <>
                <span className="text-light fw-semibold">
                  Hi, {currentUser.displayName || currentUser.email}
                </span>
                <button
                  onClick={logout}
                  className="btn btn-sm btn-outline-light"
                  style={{ borderColor: "#5bd5ff", color: "#5bd5ff", fontWeight: 600 }}
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                className="btn btn-sm btn-primary"
                to="/login"
                style={{ background: "linear-gradient(135deg, #2ea0ff, #5bd5ff)", border: "none", fontWeight: 600 }}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Filter toolbar */}
      <section className="toolbar">
        <div className="row">
          <div className="col">
            <div className="filter-label">{getCategoryIcon(selectedCategory)} Issue Category</div>
            <select
              className="select"
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              disabled={loading}
            >
              {categories.map(c => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </div>

          <div className="col">
            <div className="filter-label">Search Issues</div>
            <input
              className="input"
              placeholder="Search…"
              value={searchTerm}
              onChange={(e)=>setSearchTerm(e.target.value)}
            />
          </div>

          <div className="col">
            <div className="filter-label">State</div>
            <select
              className="select"
              value={selectedState}
              onChange={(e)=>setSelectedState(e.target.value)}
            >
              {states.map(s => (
                <option key={s} value={s}>{s === 'all' ? 'All States' : s}</option>
              ))}
            </select>
          </div>

          <div className="col">
            <div className="filter-label">Urgency</div>
            <select
              className="select"
              value={selectedUrgency}
              onChange={(e)=>setSelectedUrgency(e.target.value)}
            >
              {urgencyLevels.map(l => (
                <option key={l} value={l}>
                  {l === 'all' ? 'All Urgency Levels' : l.charAt(0).toUpperCase()+l.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="col d-flex align-items-end">
            <button
              className="btn btn-outline w-100"
              onClick={()=>{
                setSelectedCategory('all');
                setSelectedState('all');
                setSelectedUrgency('all');
                setSearchTerm('');
              }}
            >
              Reset
            </button>
          </div>
        </div>
      </section>

      {/* Loading & Error */}
      {loading && (
        <section className="issues-grid">
          <article className="issue-card" style={{gridColumn:'span 12'}}>
            <div className="issue-head">
              <div className="issue-dot" />
              <div>
                <h3 className="issue-title">Loading civic issues…</h3>
                <div className="issue-sub">Please wait while we fetch the latest information.</div>
              </div>
            </div>
          </article>
        </section>
      )}

      {error && !loading && (
        <section className="issues-grid">
          <article className="issue-card" style={{gridColumn:'span 12'}}>
            <div className="urgency-bar urgency-med" />
            <div className="issue-head">
              <div className="issue-dot" />
              <div>
                <h3 className="issue-title">Error loading data</h3>
                <div className="issue-sub">{error}</div>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* Issues grid */}
      {!loading && !error && (
        <>
          <section className="issues-grid">
            {filteredIssues.map(issue => {
              const urg =
                (issue.urgency || '').toLowerCase() === 'urgent'   ? 'urgency-high' :
                (issue.urgency || '').toLowerCase() === 'low'      ? 'urgency-low'  : 'urgency-med';

              return (
                <article key={issue.id} className="issue-card">
                  <div className={`urgency-bar ${urg}`} />

                  <div className="issue-head">
                    <div className="issue-dot" />
                    <div>
                      <h3 className="issue-title">{issue.title}</h3>
                      <div className="issue-sub">{issue.description}</div>

                      <div className="issue-meta">
                        <span className="chip">{issue.category}</span>
                        {(issue.urgency||'').toLowerCase() === 'urgent'   && <span className="chip danger">Urgent</span>}
                        {(issue.urgency||'').toLowerCase() === 'high'     && <span className="chip warn">High</span>}
                        {(issue.urgency||'').toLowerCase() === 'moderate' && <span className="chip">Moderate</span>}
                        {(issue.urgency||'').toLowerCase() === 'low'      && <span className="chip success">Low</span>}
                      </div>
                    </div>
                  </div>

                  <div className="issue-body">
                    <div className="issue-meta">
                      <span className="meta">📍 {issue.state}</span>
                      <span className="meta">📅 {new Date(issue.date).toLocaleDateString?.() || issue.date}</span>
                      {issue.source && <span className="meta">📰 {issue.source}</span>}
                      <span className="meta mono">👥 {Number(issue.interactions||0).toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="issue-actions">
                    <button
                      className="btn btn-ghost"
                      onClick={()=>setExpandedIssue(expandedIssue === issue.id ? null : issue.id)}
                    >
                      {expandedIssue === issue.id ? 'Show Less' : 'Show More'}
                    </button>

                    <div className="vote">
                      <button className="btn btn-primary" onClick={()=>handleInteraction(issue.id)}>+ Upvote</button>
                      <span className="count">{Number(issue.interactions||0).toLocaleString()}</span>
                    </div>
                  </div>

                  {expandedIssue === issue.id && (
                    <div className="issue-body" style={{paddingBottom:16}}>
                      <div className="issue-meta">
                        <span className="meta">
                          <strong>Status:</strong> <span className="chip">{issue.status}</span>
                        </span>
                        <span className="meta mono">
                          <strong>ID:</strong> #{String(issue.id).padStart(6,'0')}
                        </span>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </section>

          {/* Stats row */}
          {issues.length > 0 && (
            <section className="issues-grid" style={{marginTop:16}}>
              <article className="issue-card" style={{gridColumn:'span 3'}}>
                <div className="urgency-bar urgency-high" />
                <div className="issue-head"><div className="issue-dot" /><h3 className="issue-title">Urgent</h3></div>
                <div className="issue-body"><h2 className="mono">{issues.filter(i => (i.urgency||'').toLowerCase()==='urgent').length}</h2></div>
              </article>
              <article className="issue-card" style={{gridColumn:'span 3'}}>
                <div className="urgency-bar urgency-med" />
                <div className="issue-head"><div className="issue-dot" /><h3 className="issue-title">High</h3></div>
                <div className="issue-body"><h2 className="mono">{issues.filter(i => (i.urgency||'').toLowerCase()==='high').length}</h2></div>
              </article>
              <article className="issue-card" style={{gridColumn:'span 3'}}>
                <div className="urgency-bar urgency-med" />
                <div className="issue-head"><div className="issue-dot" /><h3 className="issue-title">Moderate</h3></div>
                <div className="issue-body"><h2 className="mono">{issues.filter(i => (i.urgency||'').toLowerCase()==='moderate').length}</h2></div>
              </article>
              <article className="issue-card" style={{gridColumn:'span 3'}}>
                <div className="urgency-bar urgency-low" />
                <div className="issue-head"><div className="issue-dot" /><h3 className="issue-title">Low</h3></div>
                <div className="issue-body"><h2 className="mono">{issues.filter(i => (i.urgency||'').toLowerCase()==='low').length}</h2></div>
              </article>
            </section>
          )}
        </>
      )}
      {/* Floating Create button - only show if logged in */}
{currentUser && (
  <>
    <button
      className="fab-create"
      title="Create new issue"
      onClick={() => setShowCreate(true)}
    >
      +
    </button>

    {/* Simple modal (overlay) */}
    {showCreate && (
      <div className="create-overlay" onClick={() => !creating && setShowCreate(false)}>
        <div className="create-modal" onClick={(ev) => ev.stopPropagation()}>
          <h3>Create New Issue</h3>

          {createError && <div className="alert alert-danger">{createError}</div>}

          <form onSubmit={handleCreatePost}>
            <div className="form-group">
              <label>Title</label>
              <input
                className="form-control"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Short, clear title"
                required
                maxLength={200}
              />
            </div>

            <div className="form-group mt-2">
              <label>Description</label>
              <textarea
                className="form-control"
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                rows={4}
                placeholder="Describe the issue..."
              />
            </div>

            <div className="form-row mt-2" style={{display:'flex', gap:8}}>
              <select
                className="form-select"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
              >
                <option>General</option>
                <option>Infrastructure</option>
                <option>Transportation</option>
                <option>Healthcare</option>
                <option>Education</option>
                <option>Law & Order</option>
                <option>Environment</option>
                <option>Employment</option>
              </select>

              <div style={{flex:1}} />
            </div>

            <div className="mt-3 d-flex gap-2 justify-content-end">
              <button type="button" className="btn btn-outline-secondary" onClick={() => setShowCreate(false)} disabled={creating}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={creating}>
                {creating ? 'Creating...' : '+ Create'}
              </button>
            </div>
          </form>
        </div>
      </div>
    )}
  </>
)}

    </div>
  );
};

export default ArogyaSetuIssuesPanel;
