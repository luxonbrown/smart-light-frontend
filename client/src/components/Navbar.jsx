import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { FiBell, FiWifi, FiCheck, FiCheckCircle, FiMenu } from 'react-icons/fi';
import { getUser, formatDate } from '../utils/helpers';
import { notificationsAPI } from '../services/api';

const pageNames = {
  '/dashboard': 'Dashboard',
  '/manage-lights': 'Manage Lights',
  '/active-rooms': 'Active Rooms',
  '/feedback': 'Submit Feedback',
  '/settings': 'Settings',
  '/company/dashboard': 'Company Dashboard',
  '/company/users': 'User Management',
  '/company/houses': 'All Houses',
  '/company/feedback': 'Feedback Center',
  '/company/logs': 'Activity Logs',
  '/company/settings': 'Settings',
};

export default function Navbar({ onMenuToggle }) {
  const location = useLocation();
  const user = getUser();
  const pageName = pageNames[location.pathname] || 'Dashboard';
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const fetchNotifs = async () => {
      try {
        const [countRes, notifRes] = await Promise.all([
          notificationsAPI.getUnreadCount(),
          notificationsAPI.getMine(),
        ]);
        setUnreadCount(countRes.data.count);
        setNotifications(notifRes.data);
      } catch {}
    };

    fetchNotifs();
    const interval = setInterval(fetchNotifs, 15000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await notificationsAPI.markRead(id);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: 1 } : n));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch {}
  };

  const handleMarkAllRead = async () => {
    try {
      await notificationsAPI.markAllRead();
      setNotifications(prev => prev.map(n => ({ ...n, is_read: 1 })));
      setUnreadCount(0);
    } catch {}
  };

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 sm:px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <button onClick={onMenuToggle} className="lg:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex-shrink-0">
            <FiMenu className="text-gray-600 dark:text-gray-400 text-lg" />
          </button>
          <h1 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white truncate">{pageName}</h1>
        </div>
        <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
          <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="relative p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
              >
                <FiBell className="text-gray-500 dark:text-gray-400 text-lg" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {showDropdown && (
                <div className="fixed sm:absolute right-0 sm:right-0 top-16 sm:top-full sm:mt-2 w-full sm:w-80 bg-white dark:bg-gray-800 shadow-xl border-t sm:border border-gray-200 dark:border-gray-700 z-50 max-h-[calc(100vh-4rem)] sm:max-h-96 flex flex-col left-0 sm:left-auto">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-700">
                    <span className="text-sm font-bold text-gray-800 dark:text-white">Notifications</span>
                    {unreadCount > 0 && (
                      <button onClick={handleMarkAllRead} className="text-xs text-blue-500 hover:underline flex items-center gap-1">
                        <FiCheckCircle size={12} /> Mark all read
                      </button>
                    )}
                  </div>
                  <div className="overflow-y-auto flex-1">
                    {notifications.length === 0 ? (
                      <div className="text-center text-gray-400 text-sm py-8">No notifications</div>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`px-4 py-3 border-b border-gray-50 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30 cursor-pointer transition-all ${!n.is_read ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}
                          onClick={() => handleMarkRead(n.id)}
                        >
                          <div className="flex items-start gap-2">
                            <div className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${n.is_read ? 'bg-transparent' : 'bg-blue-500'}`} />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-800 dark:text-white truncate">{n.title}</p>
                              <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{n.message}</p>
                              <p className="text-[10px] text-gray-400 mt-1">{formatDate(n.created_at)}</p>
                            </div>
                            {!n.is_read && <FiCheck className="text-blue-400 text-xs mt-1 flex-shrink-0" />}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-700 rounded-lg border border-blue-200 dark:border-gray-600">
            <FiWifi className="text-blue-500 text-sm flex-shrink-0" />
            <span className="text-xs text-gray-600 dark:text-gray-300 font-medium truncate max-w-[80px] sm:max-w-none">{user.username || 'Connected'}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
