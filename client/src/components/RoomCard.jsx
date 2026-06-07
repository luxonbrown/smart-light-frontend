import React from 'react';
import { FiPower, FiTrash2, FiEdit2 } from 'react-icons/fi';

export default function RoomCard({ room, onToggle, onDelete, onEdit }) {
  const isOn = room.status === 'ON';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-all duration-300">
      <div className={`h-2 ${isOn ? 'bg-green-500' : 'bg-red-500'}`} />
      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg text-gray-800 dark:text-white">{room.room_name}</h3>
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              isOn
                ? 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-400'
                : 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-400'
            }`}
          >
            {room.status}
          </span>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
            <span className="text-sm">Bulbs:</span>
            <span className="font-bold text-gray-700 dark:text-gray-200">{room.number_of_bulbs}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggle(room.room_id)}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              isOn
                ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/30'
                : 'bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/30'
            }`}
          >
            <FiPower size={16} />
            {isOn ? 'Turn OFF' : 'Turn ON'}
          </button>
          <button
            onClick={() => onEdit(room)}
            className="p-2.5 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-all duration-200"
            title="Edit Room"
          >
            <FiEdit2 size={16} />
          </button>
          <button
            onClick={() => onDelete(room.room_id)}
            className="p-2.5 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 transition-all duration-200"
            title="Delete Room"
          >
            <FiTrash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
