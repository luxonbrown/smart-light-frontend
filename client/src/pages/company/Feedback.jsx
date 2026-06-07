import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FiSearch, FiSend, FiTrash2, FiCheckCircle, FiClock, FiMessageSquare, FiEye } from 'react-icons/fi';
import CompanyLayout from '../../components/CompanyLayout';
import { feedbackAPI } from '../../services/api';
import { formatDate } from '../../utils/helpers';

export default function CompanyFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => { fetchFeedback(); }, []);

  const fetchFeedback = async () => {
    try { const res = await feedbackAPI.getAll(); setFeedbacks(res.data); }
    catch { toast.error('Failed to load'); }
    finally { setLoading(false); }
  };

  const filtered = feedbacks.filter(f =>
    f.subject?.toLowerCase().includes(search.toLowerCase()) ||
    f.fullname?.toLowerCase().includes(search.toLowerCase()) ||
    f.message?.toLowerCase().includes(search.toLowerCase())
  );

  const handleReply = async () => {
    if (!replyText.trim()) return toast.error('Enter a reply');
    setSending(true);
    try {
      await feedbackAPI.respond(selected.feedback_id, { admin_reply: replyText });
      toast.success('Reply sent');
      setSelected(null); setReplyText(''); fetchFeedback();
    } catch { toast.error('Failed to send'); }
    finally { setSending(false); }
  };

  const handleMarkReviewed = async (id) => {
    try { await feedbackAPI.markReviewed(id); toast.success('Marked as reviewed'); fetchFeedback(); }
    catch { toast.error('Failed'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this feedback?')) return;
    try { await feedbackAPI.delete(id); toast.success('Deleted'); if (selected?.feedback_id === id) setSelected(null); fetchFeedback(); }
    catch { toast.error('Delete failed'); }
  };

  const statusBadge = (status) => {
    const colors = { pending: 'bg-yellow-100 text-yellow-600', reviewed: 'bg-blue-100 text-blue-600', responded: 'bg-green-100 text-green-600' };
    return <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[status] || 'bg-gray-100 text-gray-600'}`}>{status}</span>;
  };

  return (
    <CompanyLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="relative max-w-md">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search feedback..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="divide-y divide-gray-100 dark:divide-gray-700">
              {loading ? <div className="text-center p-8 text-gray-400">Loading...</div>
              : filtered.length === 0 ? <div className="text-center p-8 text-gray-400">No feedback</div>
              : filtered.map((fb) => (
                <div key={fb.feedback_id}
                  className={`p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all ${selected?.feedback_id === fb.feedback_id ? 'bg-blue-50 dark:bg-blue-900/10' : ''}`}
                  onClick={() => setSelected(fb)}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold">
                        {(fb.fullname || '?')[0]}
                      </div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{fb.fullname}</span>
                    </div>
                    {statusBadge(fb.status)}
                  </div>
                  <p className="text-sm font-medium text-gray-800 dark:text-white mb-1">{fb.subject}</p>
                  <p className="text-xs text-gray-500 line-clamp-2">{fb.message}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><FiClock size={11} /> {formatDate(fb.created_at)}</span>
                    {fb.admin_reply && <span className="flex items-center gap-1"><FiCheckCircle size={11} /> Replied</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
            {selected ? (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-800 dark:text-white">Feedback Details</h3>
                  <button onClick={() => setSelected(null)} className="text-xs text-blue-500 hover:underline">Close</button>
                </div>
                <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <p className="text-xs text-gray-400 mb-1">From: {selected.fullname} ({selected.email})</p>
                  <p className="font-medium text-sm mb-1">{selected.subject}</p>
                  <p className="text-xs text-gray-500">{selected.message}</p>
                </div>
                {selected.admin_reply && (
                  <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="font-medium text-blue-600 text-xs mb-1">Your reply:</p>
                    <p className="text-xs text-gray-600">{selected.admin_reply}</p>
                  </div>
                )}
                {selected.status !== 'responded' && (
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      {selected.status === 'pending' && (
                        <button onClick={() => handleMarkReviewed(selected.feedback_id)}
                          className="flex-1 flex items-center justify-center gap-1 py-2 text-xs bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200">
                          <FiEye /> Mark Reviewed
                        </button>
                      )}
                    </div>
                    <textarea rows={4} value={replyText} onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Write your reply..."
                      className="w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                    <button onClick={handleReply} disabled={sending}
                      className="w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium text-sm disabled:opacity-50">
                      {sending ? 'Sending...' : <><FiSend /> Send Reply</>}
                    </button>
                    <button onClick={() => handleDelete(selected.feedback_id)} className="w-full text-xs text-red-400 hover:text-red-600">
                      Delete this feedback
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center text-gray-400 py-12">
                <FiMessageSquare className="mx-auto text-4xl mb-3 opacity-30" />
                <p className="text-sm">Select a message to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </CompanyLayout>
  );
}
