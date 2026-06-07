import React, { useState, useEffect } from 'react';
import { FiSearch, FiClock, FiUser, FiGlobe, FiMonitor } from 'react-icons/fi';
import CompanyLayout from '../../components/CompanyLayout';
import { logsAPI } from '../../services/api';
import { formatDate } from '../../utils/helpers';

const actionColors = {
  LOGIN: 'bg-green-100 text-green-600',
  LOGOUT: 'bg-gray-100 text-gray-600',
  REGISTER: 'bg-blue-100 text-blue-600',
  TOGGLE_LIGHT: 'bg-yellow-100 text-yellow-600',
  CREATE_ROOM: 'bg-teal-100 text-teal-600',
  UPDATE_ROOM: 'bg-indigo-100 text-indigo-600',
  DELETE_ROOM: 'bg-red-100 text-red-600',
  BLOCK_USER: 'bg-orange-100 text-orange-600',
  DELETE_USER: 'bg-red-100 text-red-600',
  RESPOND_FEEDBACK: 'bg-purple-100 text-purple-600',
  UPDATE_SETTINGS: 'bg-cyan-100 text-cyan-600',
};

export default function CompanyLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => { fetchLogs(); }, []);

  const fetchLogs = async () => {
    try { const res = await logsAPI.getAll(); setLogs(res.data); }
    catch {} finally { setLoading(false); }
  };

  const filtered = logs.filter(l =>
    l.username?.toLowerCase().includes(search.toLowerCase()) ||
    l.action?.toLowerCase().includes(search.toLowerCase()) ||
    l.ip_address?.includes(search)
  );

  return (
    <CompanyLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="relative max-w-md">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search logs..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left p-3 text-xs font-semibold text-gray-500 uppercase">Time</th>
                  <th className="text-left p-3 text-xs font-semibold text-gray-500 uppercase">User</th>
                  <th className="text-left p-3 text-xs font-semibold text-gray-500 uppercase">Action</th>
                  <th className="text-left p-3 text-xs font-semibold text-gray-500 uppercase">IP</th>
                  <th className="text-left p-3 text-xs font-semibold text-gray-500 uppercase">Details</th>
                </tr>
              </thead>
              <tbody>
                {loading ? <tr><td colSpan="5" className="text-center p-8 text-gray-400">Loading...</td></tr>
                : filtered.length === 0 ? <tr><td colSpan="5" className="text-center p-8 text-gray-400">No logs found</td></tr>
                : filtered.map((log) => (
                  <tr key={log.log_id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/30">
                    <td className="p-3 text-xs text-gray-500 whitespace-nowrap">
                      <span className="flex items-center gap-1"><FiClock size={11} /> {formatDate(log.timestamp)}</span>
                    </td>
                    <td className="p-3">
                      <span className="flex items-center gap-1 text-sm text-gray-700 dark:text-gray-200">
                        <FiUser size={13} /> {log.username || '-'}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${actionColors[log.action] || 'bg-gray-100 text-gray-600'}`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="p-3 text-xs text-gray-500 font-mono">
                      <span className="flex items-center gap-1"><FiGlobe size={11} /> {log.ip_address || '-'}</span>
                    </td>
                    <td className="p-3 text-xs text-gray-400 max-w-xs truncate">{log.details || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </CompanyLayout>
  );
}
