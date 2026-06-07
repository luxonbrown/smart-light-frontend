import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FiSearch, FiHome, FiUser, FiSun, FiTrash2 } from 'react-icons/fi';
import CompanyLayout from '../../components/CompanyLayout';
import { housesAPI } from '../../services/api';

export default function CompanyHouses() {
  const [houses, setHouses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => { fetchHouses(); }, []);

  const fetchHouses = async () => {
    try { const res = await housesAPI.getAll(); setHouses(res.data); }
    catch { toast.error('Failed to load'); }
    finally { setLoading(false); }
  };

  const filtered = houses.filter(h =>
    h.house_name?.toLowerCase().includes(search.toLowerCase()) ||
    h.admin_fullname?.toLowerCase().includes(search.toLowerCase()) ||
    h.admin_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <CompanyLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="relative max-w-md">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search by house name or admin..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {loading ? <div className="col-span-full text-center p-8 text-gray-400">Loading...</div>
          : filtered.length === 0 ? <div className="col-span-full text-center p-8 text-gray-400">No houses found</div>
          : filtered.map((h) => (
            <div key={h.house_id} className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700 card-hover">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg">
                    <FiHome className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 dark:text-white text-sm">{h.house_name}</h3>
                    <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                      <FiUser size={12} /> {h.admin_fullname || h.admin_name}
                    </div>
                  </div>
                </div>
                <button onClick={async () => {
                  if (!window.confirm('Delete this house?')) return;
                  try { await housesAPI.delete(h.house_id); toast.success('Deleted'); fetchHouses(); }
                  catch { toast.error('Delete failed'); }
                }} className="p-1.5 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"><FiTrash2 size={15} /></button>
              </div>
              {h.address && <p className="text-xs text-gray-400 mt-2">{h.address}</p>}
              <div className="flex items-center gap-3 text-xs text-gray-500 mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                <span className="px-2 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-md flex items-center gap-1">
                  <FiHome size={11} /> {h.total_rooms || 0} Rooms
                </span>
                <span className="px-2 py-1 bg-green-50 dark:bg-green-900/20 text-green-600 rounded-md flex items-center gap-1">
                  <FiSun size={11} /> {h.active_rooms || 0} Active
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </CompanyLayout>
  );
}
