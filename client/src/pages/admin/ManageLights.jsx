import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FiPlus, FiSearch, FiX, FiSun } from 'react-icons/fi';
import AdminLayout from '../../components/AdminLayout';
import { roomsAPI } from '../../services/api';

const roomTypes = ['Living Room', 'Bedroom', 'Kitchen', 'Dining Room', 'Corridor', 'Bathroom', 'Guest Room', 'Office', 'Garage', 'Garden'];

export default function AdminManageLights() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [page, setPage] = useState(1);
  const perPage = 9;
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [confirmToggle, setConfirmToggle] = useState(null);
  const [form, setForm] = useState({ room_name: '', number_of_bulbs: '', room_type: 'Living Room' });

  useEffect(() => { fetchRooms(); }, []);

  const fetchRooms = async () => {
    try { const res = await roomsAPI.getAll(); setRooms(res.data); }
    catch { toast.error('Failed to load'); }
    finally { setLoading(false); }
  };

  const resetForm = () => { setForm({ room_name: '', number_of_bulbs: '', room_type: 'Living Room' }); setEditing(null); setShowForm(false); };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.room_name || !form.number_of_bulbs) { toast.error('All fields required'); return; }
    try {
      if (editing) { await roomsAPI.update(editing.room_id, form); toast.success('Room updated'); }
      else { await roomsAPI.create(form); toast.success('Room added'); }
      resetForm(); fetchRooms();
    } catch (err) { toast.error(err.response?.data?.message || 'Operation failed'); }
  };

  const handleToggle = async (id) => {
    try { await roomsAPI.toggle(id); fetchRooms(); }
    catch { toast.error('Toggle failed'); }
  };

  const handleDelete = async (id) => {
    try { await roomsAPI.delete(id); toast.success('Room deleted'); setConfirmDelete(null); fetchRooms(); }
    catch { toast.error('Delete failed'); }
  };

  const handleEdit = (room) => { setForm({ room_name: room.room_name, number_of_bulbs: room.number_of_bulbs, room_type: room.room_type }); setEditing(room); setShowForm(true); };

  const filtered = rooms.filter(r => r.room_name?.toLowerCase().includes(search.toLowerCase()));
  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <AdminLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search rooms..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <button onClick={() => { resetForm(); setShowForm(!showForm); }}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium text-sm shadow-lg">
            {showForm ? <FiX /> : <FiPlus />} {showForm ? 'Close' : 'Add Room'}
          </button>
        </div>

        {showForm && (
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">{editing ? 'Edit Room' : 'Register Room'}</h3>
            <form onSubmit={handleSave} className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Room Name</label>
                <select value={form.room_name} onChange={(e) => setForm({...form, room_name: e.target.value})}
                  className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Select room</option>
                  {roomTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Number of Bulbs</label>
                <input type="number" min="1" value={form.number_of_bulbs} onChange={(e) => setForm({...form, number_of_bulbs: e.target.value})}
                  className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="md:col-span-2 flex gap-3">
                <button type="submit" className="px-6 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium">{editing ? 'Update' : 'Save'}</button>
                {editing && <button type="button" onClick={resetForm} className="px-6 py-2.5 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-xl">Reset</button>}
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? Array.from({length: 3}).map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 animate-pulse">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3 mb-4" />
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-3" />
              <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-full" />
            </div>
          )) : paginated.length === 0 ? (
            <div className="col-span-full text-center py-12 text-gray-400">No rooms found</div>
          ) : paginated.map(room => (
            <div key={room.room_id} className={`rounded-xl p-6 border card-hover transition-all ${room.status === 'ON' ? 'bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 border-yellow-200' : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'}`}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-gray-800 dark:text-white">{room.room_name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{room.room_type} &middot; {room.number_of_bulbs} bulbs</p>
                </div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${room.status === 'ON' ? 'bg-yellow-400 shadow-lg shadow-yellow-400/30' : 'bg-gray-200 dark:bg-gray-600'}`}>
                  <FiSun className={room.status === 'ON' ? 'text-white' : 'text-gray-400'} size={20} />
                </div>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                <button onClick={() => setConfirmToggle(room)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${room.status === 'ON' ? 'bg-red-100 text-red-600 hover:bg-red-200' : 'bg-green-100 text-green-600 hover:bg-green-200'}`}>
                  Turn {room.status === 'ON' ? 'OFF' : 'ON'}
                </button>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(room)} className="px-3 py-1.5 text-xs bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200">Edit</button>
                  <button onClick={() => setConfirmDelete(room.room_id)} className="px-3 py-1.5 text-xs bg-red-100 text-red-600 rounded-lg hover:bg-red-200">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-4">
            {Array.from({length: totalPages}, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)}
                className={`w-10 h-10 rounded-lg text-sm font-medium ${p === page ? 'bg-blue-600 text-white shadow-lg' : 'bg-white dark:bg-gray-800 text-gray-600 border border-gray-300 dark:border-gray-600 hover:bg-gray-100'}`}>
                {p}
              </button>
            ))}
          </div>
        )}
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <h3 className="text-lg font-bold mb-2">Delete Room?</h3>
            <p className="text-sm text-gray-500 mb-6">This action cannot be undone.</p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setConfirmDelete(null)} className="px-5 py-2.5 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-100 text-sm font-medium">Cancel</button>
              <button onClick={() => handleDelete(confirmDelete)} className="px-5 py-2.5 bg-red-600 text-white rounded-xl text-sm font-medium">Delete</button>
            </div>
          </div>
        </div>
      )}

      {confirmToggle && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full shadow-xl animate-scale-in">
            <div className="w-14 h-14 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ background: confirmToggle.status === 'ON' ? 'linear-gradient(135deg, #dc2626, #b91c1c)' : 'linear-gradient(135deg, #059669, #047857)' }}>
              <FiSun className="text-white text-xl" />
            </div>
            <h3 className="text-lg font-bold text-center mb-2 text-gray-900 dark:text-white">{confirmToggle.room_name}</h3>
            <p className="text-sm text-gray-500 text-center mb-1">
              {confirmToggle.status === 'ON' ? 'Turn off the lights?' : 'Turn on the lights?'}
            </p>
            <p className="text-xs text-gray-400 text-center mb-6">{confirmToggle.room_type} &middot; {confirmToggle.number_of_bulbs} bulbs</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmToggle(null)}
                className="flex-1 py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-medium">Cancel</button>
              <button onClick={() => { handleToggle(confirmToggle.room_id); setConfirmToggle(null); }}
                className={`flex-1 py-2.5 rounded-xl text-white text-sm font-medium ${confirmToggle.status === 'ON' ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'}`}>
                {confirmToggle.status === 'ON' ? 'Turn OFF' : 'Turn ON'}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
