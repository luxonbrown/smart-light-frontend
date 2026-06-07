import React, { useState, useEffect } from 'react';
import { FiUsers, FiHome, FiSun, FiMessageSquare, FiClock, FiActivity, FiTrendingUp, FiCheckCircle, FiUserCheck, FiArrowRight } from 'react-icons/fi';
import CompanyLayout from '../../components/CompanyLayout';
import { logsAPI, feedbackAPI, usersAPI } from '../../services/api';

function StatCard({ label, value, icon: Icon, gradient, delay, subtitle }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      let start = 0;
      const duration = 1000;
      const step = Math.ceil(value / (duration / 16));
      const interval = setInterval(() => {
        start += step;
        if (start >= value) { setDisplay(value); clearInterval(interval); }
        else setDisplay(start);
      }, 16);
      return () => clearInterval(interval);
    }, delay * 100);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return (
    <div className="animate-fade-in-up" style={{ animationDelay: `${delay * 0.08}s` }}>
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700/50 shadow-sm hover:shadow-md transition-all duration-300">
        <div className="flex items-center justify-between mb-3">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center shadow-sm" style={{ background: `linear-gradient(135deg, ${gradient})` }}>
            <Icon className="text-white text-lg" />
          </div>
          <span className="text-2xl font-bold text-gray-900 dark:text-white tabular-nums">{display}</span>
        </div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
        {subtitle && <p className="text-[11px] text-gray-400 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}

function FeedbackItem({ item, index }) {
  const colors = { pending: 'bg-yellow-50 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400', reviewed: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400', responded: 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400' };
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/20 transition-all animate-fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-sm">
        {(item.fullname || '?')[0]}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{item.subject}</p>
        <p className="text-xs text-gray-400 truncate mt-0.5">{item.message}</p>
      </div>
      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${colors[item.status] || 'bg-gray-100 text-gray-600'}`}>{item.status}</span>
    </div>
  );
}

export default function CompanyDashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total_users: 0, total_houses: 0, total_rooms: 0,
    active_rooms: 0, total_feedback: 0, pending_feedback: 0, online_users: 0,
  });
  const [recentFeedback, setRecentFeedback] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    Promise.all([
      logsAPI.getStats(),
      feedbackAPI.getAll(),
      usersAPI.getAll(),
    ]).then(([statsRes, feedbackRes, usersRes]) => {
      setStats(statsRes.data);
      setRecentFeedback(feedbackRes.data.slice(0, 5));
      setUsers(usersRes.data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: 'Total Users', value: stats.total_users, icon: FiUsers, gradient: '#2563eb, #1d4ed8', subtitle: `${stats.online_users} online` },
    { label: 'Total Houses', value: stats.total_houses, icon: FiHome, gradient: '#059669, #047857' },
    { label: 'Total Rooms', value: stats.total_rooms, icon: FiSun, gradient: '#d97706, #b45309', subtitle: `${stats.active_rooms} active` },
    { label: 'Active Rooms', value: stats.active_rooms, icon: FiActivity, gradient: '#0d9488, #0f766e' },
    { label: 'Total Feedback', value: stats.total_feedback, icon: FiMessageSquare, gradient: '#9333ea, #7e22ce' },
    { label: 'Pending', value: stats.pending_feedback, icon: FiClock, gradient: '#ea580c, #c2410c' },
  ];

  const roleCount = {
    admins: users.filter(u => u.role === 'admin').length,
    company: users.filter(u => u.role === 'company_admin').length,
    blocked: users.filter(u => u.is_blocked).length,
  };
  const handledFeedback = stats.total_feedback - stats.pending_feedback;

  if (loading) {
    return (
      <CompanyLayout>
        <div className="flex items-center justify-center h-64">
          <div className="w-10 h-10 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      </CompanyLayout>
    );
  }

  return (
    <CompanyLayout>
      <div className="space-y-6">
        {/* Bank-style hero header */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 p-6 sm:p-8 text-white animate-fade-in">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-blue-200 text-sm font-medium uppercase tracking-wider">Administration</p>
              <h1 className="text-2xl sm:text-3xl font-bold mt-1">Company Dashboard</h1>
              <p className="text-blue-200 text-sm mt-1">{stats.total_users} users &middot; {stats.total_rooms} rooms &middot; {stats.total_feedback} feedback</p>
            </div>
            <div className="flex items-center gap-4 bg-white/10 rounded-xl px-5 py-3 backdrop-blur-sm">
              <div>
                <p className="text-blue-200 text-xs">System</p>
                <p className="text-sm font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" /> Online
                </p>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div>
                <p className="text-blue-200 text-xs">Pending</p>
                <p className="text-sm font-semibold">{stats.pending_feedback}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {cards.map((c, i) => <StatCard key={c.label} {...c} delay={i} />)}
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent feedback */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700/50 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700/50 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">Recent Feedback</h3>
              <a href="/company/feedback" className="text-xs font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
                View All <FiArrowRight size={12} />
              </a>
            </div>
            <div className="p-3">
              {recentFeedback.length === 0 ? (
                <div className="text-center py-8 text-gray-400 text-sm">No feedback yet</div>
              ) : recentFeedback.map((fb, i) => (
                <FeedbackItem key={fb.feedback_id} item={fb} index={i} />
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-4">
            {/* User breakdown */}
            <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 rounded-2xl p-6 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <h3 className="font-semibold text-white mb-1">User Breakdown</h3>
              <p className="text-blue-200 text-xs mb-4">Role distribution</p>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between bg-white/10 rounded-xl px-4 py-3">
                  <span className="text-sm text-blue-100">Admins</span>
                  <span className="font-semibold text-white">{roleCount.admins}</span>
                </div>
                <div className="flex items-center justify-between bg-white/10 rounded-xl px-4 py-3">
                  <span className="text-sm text-blue-100">Company</span>
                  <span className="font-semibold text-white">{roleCount.company}</span>
                </div>
                <div className="flex items-center justify-between bg-white/10 rounded-xl px-4 py-3">
                  <span className="text-sm text-blue-100">Blocked</span>
                  <span className="font-semibold text-white">{roleCount.blocked}</span>
                </div>
              </div>
            </div>

            {/* System health */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700/50 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
              <div className="flex items-center gap-2 mb-4">
                <FiTrendingUp className="text-emerald-600 text-sm" />
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm">System Health</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-gray-500">Room Activity</span>
                    <span className="font-medium text-gray-700 dark:text-gray-300">{stats.active_rooms}/{stats.total_rooms}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full rounded-full animate-progress bg-gradient-to-r from-emerald-500 to-emerald-600"
                      style={{ width: `${stats.total_rooms ? (stats.active_rooms / stats.total_rooms) * 100 : 0}%`, animationDelay: '0.8s' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-gray-500">Feedback Handled</span>
                    <span className="font-medium text-gray-700 dark:text-gray-300">{handledFeedback}/{stats.total_feedback}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full rounded-full animate-progress bg-gradient-to-r from-blue-500 to-indigo-600"
                      style={{ width: `${stats.total_feedback ? (handledFeedback / stats.total_feedback) * 100 : 0}%`, animationDelay: '1s' }} />
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-gray-100 dark:border-gray-700/50">
                  <FiCheckCircle className="text-green-500 text-sm" />
                  <span className="text-xs text-gray-400">Live updates</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CompanyLayout>
  );
}
