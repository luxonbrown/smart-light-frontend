import React, { useEffect } from 'react';

export default function LoadingScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 1500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
      <div className="text-center animate-fade-in">
        <div className="relative w-20 h-20 mx-auto mb-6">
          <div className="w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
          <img src="/smart-light-logo.png" alt="" className="absolute inset-0 m-auto w-10 h-10 object-contain" />
        </div>
        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Smart Light System</h2>
        <p className="text-sm text-gray-500">Loading your experience...</p>
      </div>
    </div>
  );
}
