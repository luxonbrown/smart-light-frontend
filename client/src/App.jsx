import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import { isAuthenticated, clearSession } from './utils/session';
import Home from './pages/Home';
import Login from './pages/Login';
import AdminDashboard from './pages/admin/Dashboard';
import AdminManageLights from './pages/admin/ManageLights';
import AdminActiveRooms from './pages/admin/ActiveRooms';
import AdminFeedback from './pages/admin/Feedback';
import AdminSettings from './pages/admin/Settings';
import CompanyDashboard from './pages/company/Dashboard';
import CompanyUsers from './pages/company/Users';
import CompanyHouses from './pages/company/Houses';
import CompanyFeedback from './pages/company/Feedback';
import CompanyLogs from './pages/company/Logs';
import CompanySettings from './pages/company/Settings';

function PrivateRoute({ children }) {
  if (!isAuthenticated()) {
    clearSession();
    return <Navigate to="/login" state={{ expired: true }} />;
  }
  return children;
}

function AdminRoute({ children }) {
  if (!isAuthenticated()) {
    clearSession();
    return <Navigate to="/login" state={{ expired: true }} />;
  }
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  if (user.role !== 'admin') return <Navigate to="/company/dashboard" />;
  return children;
}

function CompanyRoute({ children }) {
  if (!isAuthenticated()) {
    clearSession();
    return <Navigate to="/login" state={{ expired: true }} />;
  }
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  if (user.role !== 'company_admin') return <Navigate to="/dashboard" />;
  return children;
}

export default function App() {
  return (
    <ThemeProvider>
      <Toaster position="top-right" toastOptions={{
        duration: 3000,
        style: { borderRadius: '10px' },
      }} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
        <Route path="/manage-lights" element={<AdminRoute><AdminManageLights /></AdminRoute>} />
        <Route path="/active-rooms" element={<AdminRoute><AdminActiveRooms /></AdminRoute>} />
        <Route path="/feedback" element={<AdminRoute><AdminFeedback /></AdminRoute>} />
        <Route path="/settings" element={<AdminRoute><AdminSettings /></AdminRoute>} />
        <Route path="/company/dashboard" element={<CompanyRoute><CompanyDashboard /></CompanyRoute>} />
        <Route path="/company/users" element={<CompanyRoute><CompanyUsers /></CompanyRoute>} />
        <Route path="/company/houses" element={<CompanyRoute><CompanyHouses /></CompanyRoute>} />
        <Route path="/company/feedback" element={<CompanyRoute><CompanyFeedback /></CompanyRoute>} />
        <Route path="/company/logs" element={<CompanyRoute><CompanyLogs /></CompanyRoute>} />
        <Route path="/company/settings" element={<CompanyRoute><CompanySettings /></CompanyRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </ThemeProvider>
  );
}
