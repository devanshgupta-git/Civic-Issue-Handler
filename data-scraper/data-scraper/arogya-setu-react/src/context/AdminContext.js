import React, { createContext, useContext, useState, useEffect } from 'react';

const AdminContext = createContext();

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

export const AdminProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(false);

  // Check if admin is already logged in (from localStorage)
  useEffect(() => {
    const savedAdmin = localStorage.getItem('adminUser');
    if (savedAdmin) {
      setAdminUser(JSON.parse(savedAdmin));
      setIsAuthenticated(true);
    }
  }, []);

  // Admin login function
  const login = (username, password) => {
    // Simple hardcoded credentials for basic implementation
    if (username === 'admin' && password === 'admin123') {
      const user = {
        id: 1,
        username: 'admin',
        role: 'Administrator',
        loginTime: new Date().toISOString()
      };
      
      setAdminUser(user);
      setIsAuthenticated(true);
      localStorage.setItem('adminUser', JSON.stringify(user));
      return { success: true };
    } else {
      return { success: false, error: 'Invalid credentials' };
    }
  };

  // Admin logout function
  const logout = () => {
    setAdminUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('adminUser');
  };

  // Load issues from CSV
  const loadIssues = async (category = 'all') => {
    setLoading(true);
    try {
      const categories = [
        { value: 'all', file: 'comprehensive_civic_issues.csv' },
        { value: 'agriculture', file: 'civic_issues_agriculture.csv' },
        { value: 'digital_services', file: 'civic_issues_digital_services.csv' },
        { value: 'education', file: 'civic_issues_education.csv' },
        { value: 'employment', file: 'civic_issues_employment.csv' },
        { value: 'environment', file: 'civic_issues_environment.csv' },
        { value: 'general', file: 'civic_issues_general.csv' },
        { value: 'government', file: 'civic_issues_government.csv' },
        { value: 'healthcare', file: 'civic_issues_healthcare.csv' },
        { value: 'housing', file: 'civic_issues_housing.csv' },
        { value: 'infrastructure', file: 'civic_issues_infrastructure.csv' },
        { value: 'law_order', file: 'civic_issues_law_&_order.csv' },
        { value: 'social_issues', file: 'civic_issues_social_issues.csv' },
        { value: 'transportation', file: 'civic_issues_transportation.csv' }
      ];

      const selectedCategory = categories.find(cat => cat.value === category);
      if (!selectedCategory) return;

      const response = await fetch(`/civic_data/${selectedCategory.file}`);
      if (!response.ok) {
        throw new Error(`Failed to load ${selectedCategory.file}`);
      }

      const csvText = await response.text();
      
      // Parse CSV manually for admin context
      const lines = csvText.split('\n');
      const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
      const issuesData = [];

      for (let i = 1; i < lines.length; i++) {
        if (lines[i].trim()) {
          const values = lines[i].split(',').map(v => v.trim().replace(/"/g, ''));
          const issue = {};
          
          headers.forEach((header, index) => {
            issue[header] = values[index] || '';
          });

          if (issue.title || issue.Title || issue['Issue Title']) {
            issuesData.push({
              id: i,
              title: issue.title || issue.Title || issue['Issue Title'] || 'Untitled Issue',
              description: issue.description || issue.Description || issue['Issue Description'] || 'No description',
              category: issue.category || issue.Category || selectedCategory.value,
              state: issue.state || issue.State || issue.location || 'India',
              urgency: (issue.urgency || issue.priority || 'low').toLowerCase(),
              interactions: parseInt(issue.interactions || issue.votes || Math.floor(Math.random() * 5000)),
              date: issue.date || issue.created_date || new Date().toISOString().split('T')[0],
              status: issue.status || 'pending'
            });
          }
        }
      }

      setIssues(issuesData);
    } catch (error) {
      console.error('Error loading issues:', error);
    } finally {
      setLoading(false);
    }
  };

  // Update issue status
  const updateIssueStatus = (issueId, newStatus) => {
    setIssues(prevIssues =>
      prevIssues.map(issue =>
        issue.id === issueId ? { ...issue, status: newStatus } : issue
      )
    );
  };

  // Update issue urgency
  const updateIssueUrgency = (issueId, newUrgency) => {
    setIssues(prevIssues =>
      prevIssues.map(issue =>
        issue.id === issueId ? { ...issue, urgency: newUrgency } : issue
      )
    );
  };

  // Update entire issue
  const updateIssue = (issueId, updatedData) => {
    setIssues(prevIssues =>
      prevIssues.map(issue =>
        issue.id === issueId ? { ...issue, ...updatedData } : issue
      )
    );
  };

  // Delete issue
  const deleteIssue = (issueId) => {
    setIssues(prevIssues => prevIssues.filter(issue => issue.id !== issueId));
  };

  const value = {
    isAuthenticated,
    adminUser,
    issues,
    loading,
    login,
    logout,
    loadIssues,
    updateIssueStatus,
    updateIssueUrgency,
    updateIssue,
    deleteIssue
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};