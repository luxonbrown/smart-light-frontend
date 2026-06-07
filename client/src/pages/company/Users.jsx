import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FiSearch, FiUser, FiShield, FiGlobe, FiClock, FiSlash, FiTrash2, FiRefreshCw } from 'react-icons/fi';
import CompanyLayout from '../../components/CompanyLayout';
import { usersAPI } from '../../services/api';
import { formatDate } from '../../utils/helpers';

export default function CompanyUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try { const res = await usersAPI.getAll(); setUsers(res.data); }
    catch { toast.error('Failed to load users'); }
    finally { setLoading(false); }
  };

  const handleBlock = async (id) => {
    try { const res = await usersAPI.block(id); toast.success(res.data.message); fetchUsers(); }
    catch { toast.error('Failed'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user permanently?')) return;
    try { await usersAPI.remove(id); toast.success('User deleted'); fetchUsers(); }
    catch { toast.error('Delete failed'); }
  };

  const handleResetPassword = async (id) => {
    if (!window.confirm('Reset password to default123?')) return;
    try { await usersAPI.resetPassword(id); toast.success('Password reset to default123'); }
    catch { toast.error('Failed'); }
  };

  const filtered = users.filter(u =>
    u.username?.toLowerCase().includes(search.toLowerCase()) ||
    u.full_name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  const roleBadge = (role) => {
    const colors = { admin: 'bg-blue-100 text-blue-600', company_admin: 'bg-purple-100 text-purple-600' };
    return <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[role] || 'bg-gray-100 text-gray-600'}`}>{role}</span>;
  };

  return (
    <CompanyLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="relative max-w-md">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left p-4 text-xs font-semibold text-gray-500 uppercase">User</th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-500 uppercase">Role</th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-500 uppercase">IP Address</th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-500 uppercase">Last Login</th>
                  <th className="text-left p-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-center p-4 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? <tr><td colSpan="6" className="text-center p-8 text-gray-400">Loading...</td></tr>
                : filtered.length === 0 ? <tr><td colSpan="6" className="text-center p-8 text-gray-400">No users found</td></tr>
                : filtered.map((u) => (
                  <tr key={u.user_id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/30">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-sm font-bold">
                          {(u.full_name || u.username)[0]?.toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-800 dark:text-white">{u.full_name || u.username}</p>
                          <p className="text-xs text-gray-400">{u.username} {u.email ? `- ${u.email}` : ''}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">{roleBadge(u.role)}</td>
                    <td className="p-4 text-sm text-gray-500 font-mono">{u.ip_address || '-'}</td>
                    <td className="p-4 text-sm text-gray-500">{formatDate(u.last_login)}</td>
                    <td className="p-4">
                      {u.is_blocked ? (
                        <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-600">Blocked</span>
                      ) : (
                        <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-600">Active</span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-1">
                        <button onClick={() => handleBlock(u.user_id)}
                          className="p-2 rounded-lg text-orange-500 hover:bg-orange-50" title="Block/Unblock">
                          <FiSlash size={15} />
                        </button>
                        <button onClick={() => handleResetPassword(u.user_id)}
                          className="p-2 rounded-lg text-blue-500 hover:bg-blue-50" title="Reset Password">
                          <FiRefreshCw size={15} />
                        </button>
                        <button onClick={() => handleDelete(u.user_id)}
                          className="p-2 rounded-lg text-red-500 hover:bg-red-50" title="Delete">
                          <FiTrash2 size={15} />
                        </button>
                      </div>
                    </td>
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
