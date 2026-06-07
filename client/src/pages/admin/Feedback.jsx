import React, { useState, useEffect } from 'react';
import { toast, Toaster } from 'react-hot-toast';
import AdminLayout from '../../components/AdminLayout';
import { feedbackAPI } from '../../services/api';
import { FiSend, FiUser, FiMail, FiMessageSquare, FiBookmark, FiClock, FiCheckCircle, FiMessageCircle } from 'react-icons/fi';
import { getUser, formatDate } from '../../utils/helpers';

export default function AdminFeedback() {
  const [form, setForm] = useState({ fullname: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [myFeedbacks, setMyFeedbacks] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const user = getUser();

  useEffect(() => {
    feedbackAPI.getAll().then(r => {
      setMyFeedbacks(r.data.filter(f => f.user_id === user.id));
    }).catch(() => {}).finally(() => setLoadingHistory(false));
  }, [user.id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullname || !form.email || !form.subject || !form.message) {
      toast.error('All fields are required');
      return;
    }
    setLoading(true);
    try {
      const res = await feedbackAPI.send(form);
      toast.success(res.data.message || 'Feedback sent!');
      setForm({ fullname: '', email: '', subject: '', message: '' });
      const r = await feedbackAPI.getAll();
      setMyFeedbacks(r.data.filter(f => f.user_id === user.id));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send');
    } finally {
      setLoading(false);
    }
  };

  const statusBadge = (status) => {
    const colors = { pending: 'bg-yellow-100 text-yellow-600', reviewed: 'bg-blue-100 text-blue-600', responded: 'bg-green-100 text-green-600' };
    return <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[status] || 'bg-gray-100 text-gray-600'}`}>{status}</span>;
  };

  return (
    <AdminLayout>
      <Toaster position="top-right" />
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/40 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FiMessageSquare className="text-blue-600 text-2xl" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Contact Us</h2>
            <p className="text-sm text-gray-500 mt-1">Send a message to the company admin</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Full Name</label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" name="fullname" value={form.fullname} onChange={(e) => setForm({...form, fullname: e.target.value})} placeholder="John Doe"
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Email</label>
                <div className="relative">
                  <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="email" name="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} placeholder="john@example.com"
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Subject</label>
              <div className="relative">
                <FiBookmark className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" name="subject" value={form.subject} onChange={(e) => setForm({...form, subject: e.target.value})} placeholder="How can we help?"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Message</label>
              <textarea name="message" value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} rows="5" placeholder="Write your message..."
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none" />
            </div>
            <button type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-semibold shadow-lg shadow-blue-600/30 disabled:opacity-50">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><FiSend /> Send Message</>}
            </button>
          </form>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
            <h3 className="font-bold text-gray-800 dark:text-white">My Requests</h3>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {loadingHistory ? (
              <div className="text-center py-8 text-gray-400">Loading...</div>
            ) : myFeedbacks.length === 0 ? (
              <div className="text-center py-8 text-gray-400">No requests yet</div>
            ) : myFeedbacks.map((fb) => (
              <div key={fb.feedback_id} className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium text-gray-800 dark:text-white">{fb.subject}</h4>
                    <p className="text-xs text-gray-400 mt-1">{fb.message}</p>
                  </div>
                  {statusBadge(fb.status)}
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-400 mt-2">
                  <span className="flex items-center gap-1"><FiClock size={11} /> {formatDate(fb.created_at)}</span>
                  {fb.admin_reply && <span className="flex items-center gap-1 text-green-500"><FiCheckCircle size={11} /> Replied</span>}
                </div>
                {fb.admin_reply && (
                  <div className="mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-100 dark:border-green-800">
                    <div className="flex items-center gap-1.5 mb-1">
                      <FiMessageCircle className="text-green-600 text-xs" />
                      <span className="text-xs font-medium text-green-700 dark:text-green-400">Company Response:</span>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{fb.admin_reply}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
