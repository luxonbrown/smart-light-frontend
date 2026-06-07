import React, { useState, useEffect } from 'react';
import { FiHome, FiSun, FiPower, FiZap, FiTrendingUp, FiArrowRight, FiClock } from 'react-icons/fi';
import AdminLayout from '../../components/AdminLayout';
import { roomsAPI } from '../../services/api';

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
    <div className="animate-fade-in-up" style={{ animationDelay: `${delay * 0.1}s` }}>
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

export default function AdminDashboard() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    roomsAPI.getAll().then(r => setRooms(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const stats = [
    { label: 'Total Rooms', value: rooms.length, icon: FiHome, gradient: '#2563eb, #1d4ed8' },
    { label: 'Total Bulbs', value: rooms.reduce((a, r) => a + r.number_of_bulbs, 0), icon: FiSun, gradient: '#d97706, #b45309' },
    { label: 'Active Rooms', value: rooms.filter(r => r.status === 'ON').length, icon: FiPower, gradient: '#059669, #047857' },
    { label: 'Inactive', value: rooms.filter(r => r.status === 'OFF').length, icon: FiZap, gradient: '#dc2626, #b91c1c' },
  ];

  const activeCount = rooms.filter(r => r.status === 'ON').length;

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="w-10 h-10 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Bank-style hero header */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 p-6 sm:p-8 text-white animate-fade-in">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-blue-200 text-sm font-medium uppercase tracking-wider">System Overview</p>
              <h1 className="text-2xl sm:text-3xl font-bold mt-1">Admin Dashboard</h1>
              <p className="text-blue-200 text-sm mt-1">{rooms.length} rooms &middot; {activeCount} active</p>
            </div>
            <div className="flex items-center gap-4 bg-white/10 rounded-xl px-5 py-3 backdrop-blur-sm">
              <div>
                <p className="text-blue-200 text-xs">System Status</p>
                <p className="text-sm font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" /> Online
                </p>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div>
                <p className="text-blue-200 text-xs">Active Rate</p>
                <p className="text-sm font-semibold">{rooms.length ? Math.round((activeCount / rooms.length) * 100) : 0}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => <StatCard key={s.label} {...s} delay={i} />)}
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Room table */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700/50 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700/50 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">Room Register</h3>
              <span className="text-xs text-gray-400">{rooms.length} entries</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-50 dark:border-gray-700/30">
                    <th className="py-3.5 px-4 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Room</th>
                    <th className="py-3.5 px-4 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden sm:table-cell">Type</th>
                    <th className="py-3.5 px-4 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Bulbs</th>
                    <th className="py-3.5 px-4 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {rooms.length === 0 ? (
                    <tr><td colSpan="4" className="py-12 text-center text-gray-400 text-sm">No rooms registered</td></tr>
                  ) : rooms.map((room, i) => (
                    <tr key={room.room_id} className="border-b border-gray-50 dark:border-gray-700/30 hover:bg-gray-50/50 dark:hover:bg-gray-700/20 transition-colors animate-fade-in" style={{ animationDelay: `${i * 0.03}s` }}>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${room.status === 'ON' ? 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-50 text-red-500 dark:bg-red-900/20 dark:text-red-400'}`}>
                            {room.room_name[0]}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{room.room_name}</p>
                            <p className="text-[11px] text-gray-400">{room.house_name || room.room_type}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-sm text-gray-500 hidden sm:table-cell">{room.room_type}</td>
                      <td className="py-3.5 px-4">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{room.number_of_bulbs}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${room.status === 'ON' ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400'}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${room.status === 'ON' ? 'bg-green-500' : 'bg-red-500'}`} />
                          {room.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right sidebar */}
          <div className="space-y-4">
            {/* Quick actions */}
            <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 rounded-2xl p-6 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              <h3 className="font-semibold text-white mb-1">Quick Actions</h3>
              <p className="text-blue-200 text-xs mb-4">Manage your lighting system</p>
              <div className="space-y-2.5">
                <a href="/manage-lights" className="flex items-center justify-between bg-white/10 hover:bg-white/20 rounded-xl px-4 py-3 transition-colors group">
                  <span className="text-sm text-white">Manage Lights</span>
                  <FiArrowRight className="text-blue-200 group-hover:translate-x-1 transition-transform" size={16} />
                </a>
                <a href="/active-rooms" className="flex items-center justify-between bg-white/10 hover:bg-white/20 rounded-xl px-4 py-3 transition-colors group">
                  <span className="text-sm text-white">Active Rooms</span>
                  <FiArrowRight className="text-blue-200 group-hover:translate-x-1 transition-transform" size={16} />
                </a>
              </div>
            </div>

            {/* Activity summary */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700/50 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <div className="flex items-center gap-2 mb-4">
                <FiTrendingUp className="text-blue-600 text-sm" />
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Activity</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Active Rooms</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{activeCount}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Inactive</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{rooms.length - activeCount}</span>
                </div>
                <div className="pt-2 border-t border-gray-100 dark:border-gray-700/50">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <FiClock size={12} />
                    <span>Real-time updates</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
