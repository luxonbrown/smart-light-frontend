import React, { useState, useEffect } from 'react';
import { FiWifi, FiSun } from 'react-icons/fi';
import AdminLayout from '../../components/AdminLayout';
import { roomsAPI } from '../../services/api';

export default function AdminActiveRooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { roomsAPI.getActive().then(r => setRooms(r.data)).catch(() => {}).finally(() => setLoading(false)); }, []);

  return (
    <AdminLayout>
      {loading ? (
        <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" /></div>
      ) : rooms.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-gray-500 dark:text-gray-400">
          <FiWifi size={50} className="opacity-30 mb-4" />
          <p className="text-lg font-medium">No active rooms</p>
          <p className="text-sm">Turn on some lights to see them here</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          {rooms.map((room, idx) => (
            <div key={room.room_id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 card-hover"
              style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                      <FiSun className="text-white text-xl" />
                    </div>
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 border-2 border-white dark:border-gray-800 rounded-full animate-ping" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 dark:text-white">{room.room_name}</h3>
                    <p className="text-sm text-gray-500">{room.room_type}</p>
                  </div>
                </div>
                <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" /> ON
                </span>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{room.number_of_bulbs} bulb{room.number_of_bulbs > 1 ? 's' : ''}</span>
                {room.house_name && <span className="text-xs">{room.house_name}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
