import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiGrid, FiSun, FiActivity, FiMessageSquare,
  FiSettings, FiLogOut, FiUsers, FiHome, FiClock, FiX
} from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { getUser } from '../utils/helpers';

const adminNav = [
  { path: '/dashboard', label: 'Dashboard', icon: FiGrid },
  { path: '/manage-lights', label: 'Manage Lights', icon: FiSun },
  { path: '/active-rooms', label: 'Active Rooms', icon: FiActivity },
  { path: '/feedback', label: 'Feedback', icon: FiMessageSquare },
  { path: '/settings', label: 'Settings', icon: FiSettings },
];

const companyNav = [
  { path: '/company/dashboard', label: 'Dashboard', icon: FiGrid },
  { path: '/company/users', label: 'Users', icon: FiUsers },
  { path: '/company/houses', label: 'All Houses', icon: FiHome },
  { path: '/company/feedback', label: 'Feedback', icon: FiMessageSquare },
  { path: '/company/logs', label: 'Activity Logs', icon: FiClock },
  { path: '/company/settings', label: 'Settings', icon: FiSettings },
];

export default function Sidebar({ isMobileOpen, onMobileClose }) {
  const { darkMode, toggleDarkMode } = useTheme();
  const user = getUser();
  const navItems = user.role === 'company_admin' ? companyNav : adminNav;
  const label = user.role === 'company_admin' ? 'Company Admin' : 'Admin';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white dark:bg-gray-800">
      <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <img src="/smart-light-logo.png" alt="logo" className="w-9 h-9 object-contain" />
          <div>
            <span className="text-lg font-bold text-gray-800 dark:text-white">Smart Light</span>
            <span className="block text-xs text-gray-400">{label}</span>
          </div>
        </div>
        <button onClick={onMobileClose} className="lg:hidden p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
          <FiX className="text-gray-500" size={20} />
        </button>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={onMobileClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 text-blue-700 dark:text-blue-300 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="px-3 py-3 border-t border-gray-200 dark:border-gray-700 space-y-2">
        <button onClick={toggleDarkMode}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-all">
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
        <button onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all">
          <FiLogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex lg:flex-col w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex-shrink-0">
        {sidebarContent}
      </aside>

      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onMobileClose} />
          <aside className="relative w-72 max-w-[85vw] h-full bg-white dark:bg-gray-800 shadow-2xl animate-slide-right">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
