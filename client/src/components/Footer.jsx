import React from 'react';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img src="/smart-light-logo.png" alt="Smart Light" className="w-8 h-8 object-contain" />
              <h3 className="font-bold text-gray-800 dark:text-white">Smart Light</h3>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Smart Light Company Ltd — Intelligent lighting solutions for modern homes.
            </p>
            <div className="flex items-center gap-1 mt-3">
              <div className="wifi-bars">
                <span className="bg-cyan-400" /><span className="bg-cyan-400" /><span className="bg-cyan-400" /><span className="bg-cyan-400" />
              </div>
              <span className="text-xs text-gray-400 ml-1">Smart Lighting</span>
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">Contact</h4>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-cyan-600 transition-colors">
              <FiMail size={14} />
              <a href="mailto:support@smartlight.com">support@smartlight.com</a>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-cyan-600 transition-colors">
              <FiPhone size={14} />
              <span>+250 788 000 000</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-cyan-600 transition-colors">
              <FiMapPin size={14} />
              <span>Kigali, Rwanda</span>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">Quick Links</h4>
            <ul className="space-y-1 text-sm text-gray-500 dark:text-gray-400">
              <li><a href="/" className="hover:text-cyan-600 transition-colors">Home</a></li>
              <li><a href="/login" className="hover:text-cyan-600 transition-colors">Login</a></li>
              <li><a href="/dashboard" className="hover:text-cyan-600 transition-colors">Dashboard</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 dark:border-gray-700 pt-6 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            &copy; 2026 Smart Light Company. All rights reserved. | Powered by <span className="font-semibold text-yellow-500">BIGTEAM</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
