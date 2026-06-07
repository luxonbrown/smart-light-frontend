import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FiUser, FiLock, FiSave } from 'react-icons/fi';
import AdminLayout from '../../components/AdminLayout';
import { settingsAPI } from '../../services/api';

export default function AdminSettings() {
  const [usernameForm, setUsernameForm] = useState({ currentUsername: '', newUsername: '' });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

  useState(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    setUsernameForm(p => ({ ...p, currentUsername: user.username || '' }));
  }, []);

  const handleUsername = async (e) => {
    e.preventDefault();
    try {
      const res = await settingsAPI.updateUsername(usernameForm);
      toast.success(res.data.message);
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      user.username = usernameForm.newUsername;
      localStorage.setItem('user', JSON.stringify(user));
    } catch (err) { toast.error(err.response?.data?.message || 'Update failed'); }
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) return toast.error('Passwords do not match');
    try {
      await settingsAPI.updatePassword(passwordForm);
      toast.success('Password changed');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) { toast.error(err.response?.data?.message || 'Update failed'); }
  };

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><FiUser className="text-blue-500" /> Profile</h3>
          <form onSubmit={handleUsername} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Current Username</label>
              <input type="text" value={usernameForm.currentUsername} disabled className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">New Username</label>
              <input type="text" value={usernameForm.newUsername} onChange={(e) => setUsernameForm({...usernameForm, newUsername: e.target.value})} required
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
            </div>
            <button type="submit" className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium text-sm"><FiSave /> Update</button>
          </form>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><FiLock className="text-blue-500" /> Change Password</h3>
          <form onSubmit={handlePassword} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Current Password</label>
              <input type="password" value={passwordForm.currentPassword} onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})}
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">New Password</label>
              <input type="password" value={passwordForm.newPassword} onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})}
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Confirm</label>
              <input type="password" value={passwordForm.confirmPassword} onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})}
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" required />
            </div>
            <button type="submit" className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium text-sm"><FiSave /> Change</button>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
}
