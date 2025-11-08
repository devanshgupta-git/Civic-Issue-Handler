import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ArogyaSetuIssuesPanel from './components/ArogyaSetuIssuesPanel';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import IssuesManagement from './components/admin/IssuesManagement';
import CategoriesView from './components/admin/CategoriesView';
import DataUpload from './components/admin/DataUpload';
import ProtectedRoute from './components/ProtectedRoute';
import { AdminProvider } from './context/AdminContext';
import { AuthProvider } from './context/AuthContext'; // ✅ new user auth context
import Login from './components/Login';                // ✅ user login
import Signup from './components/Signup';              // ✅ user signup
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  return (
    <AdminProvider>
      <AuthProvider>
        <Router>
          <div className="App">
            <Routes>
              {/* ===== Public User Routes ===== */}
              <Route path="/" element={<ArogyaSetuIssuesPanel />} />
              <Route path="/issues" element={<ArogyaSetuIssuesPanel />} />
              <Route path="/login" element={<Login />} />          {/* ✅ new route */}
              <Route path="/signup" element={<Signup />} />        {/* ✅ new route */}

              {/* ===== Admin Routes ===== */}
              <Route path="/admin/login" element={<AdminLogin />} />

              {/* ===== Protected Admin Routes ===== */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/issues"
                element={
                  <ProtectedRoute>
                    <IssuesManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/categories"
                element={
                  <ProtectedRoute>
                    <CategoriesView />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/data-upload"
                element={
                  <ProtectedRoute>
                    <DataUpload />
                  </ProtectedRoute>
                }
              />

              {/* ===== Redirect /admin to dashboard ===== */}
              <Route path="/admin" element={<Navigate to="/admin/dashboard" />} />

              {/* ===== 404 Fallback ===== */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </AdminProvider>
  );
}

export default App;
