import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FiUser, FiLock, FiSave, FiEye, FiEyeOff } from 'react-icons/fi';
import CompanyLayout from '../../components/CompanyLayout';
import { settingsAPI } from '../../services/api';

export default function CompanySettings() {
  const [usernameForm, setUsernameForm] = useState({ currentUsername: '', newUsername: '' });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [showPwd, setShowPwd] = useState({});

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

  const togglePwd = (field) => setShowPwd(s => ({ ...s, [field]: !s[field] }));

  return (
    <CompanyLayout>
      <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><FiUser className="text-blue-500" /> Profile Settings</h3>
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
            {['currentPassword', 'newPassword', 'confirmPassword'].map((f) => (
              <div key={f}>
                <label className="block text-sm font-medium mb-1 capitalize">
                  {f === 'currentPassword' ? 'Current Password' : f === 'newPassword' ? 'New Password' : 'Confirm Password'}
                </label>
                <div className="relative">
                  <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type={showPwd[f] ? 'text' : 'password'} value={passwordForm[f]} onChange={(e) => setPasswordForm({...passwordForm, [f]: e.target.value})}
                    className="w-full pl-10 pr-10 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                  <button type="button" onClick={() => togglePwd(f)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showPwd[f] ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                  </button>
                </div>
              </div>
            ))}
            <button type="submit" className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium text-sm"><FiSave /> Change</button>
          </form>
        </div>
      </div>
    </CompanyLayout>
  );
}
