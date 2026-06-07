import React from 'react';
import { Link } from 'react-router-dom';
import { FiSun, FiHome, FiShield, FiBarChart2, FiChevronRight, FiMail, FiPhone, FiMapPin, FiZap, FiStar, FiLayers, FiMoon } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const features = [
  { icon: FiSun, title: 'Smart Lighting', desc: 'Control your lights from anywhere with intelligent automation and scheduling.' },
  { icon: FiHome, title: 'Multi-Room', desc: 'Manage lights across every room in your home from a single dashboard.' },
  { icon: FiShield, title: 'Secure Access', desc: 'Role-based authentication with full activity logging and IP tracking.' },
  { icon: FiBarChart2, title: 'Analytics', desc: 'Track usage patterns and optimize energy consumption.' },
];

const highlights = [
  { icon: FiZap, stat: '10K+', label: 'Lights Controlled' },
  { icon: FiStar, stat: '500+', label: 'Happy Clients' },
  { icon: FiLayers, stat: '99.9%', label: 'Uptime' },
];

export default function Home() {
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-950 dark:via-gray-900 dark:to-slate-900 overflow-hidden relative">
      {/* Background image */}
      <div className="absolute inset-0 bg-[url('/bigteam.png')] bg-cover bg-center bg-no-repeat opacity-[0.04] dark:opacity-[0.03]" />

      {/* Navbar */}
      <nav className="relative z-10 px-6 py-4 flex items-center justify-between max-w-7xl mx-auto animate-fade-in">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img src="/smart-light-logo.png" alt="" className="w-10 h-10 object-contain" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 border-2 border-white dark:border-gray-900 rounded-full animate-ping" />
          </div>
          <span className="text-xl font-bold text-gray-800 dark:text-white">Smart<span className="text-blue-600">Light</span></span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleDarkMode}
            className="p-2.5 rounded-xl bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all shadow-sm hover:shadow-md"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          <Link to="/login"
            className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all font-medium shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 hover:-translate-y-0.5 active:translate-y-0">
            Sign In
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-16 text-center">
        <div className="animate-fade-in-up">
          <div className="relative inline-block mb-6 group">
            <div className="absolute inset-0 bg-blue-500/20 dark:bg-blue-400/20 rounded-full blur-3xl scale-150 group-hover:scale-175 transition-transform duration-700" />
            <img src="/smart-light-logo.png" alt="" className="relative w-28 h-28 mx-auto object-contain animate-float" />
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight">
            Illuminate Your
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">Smart Home</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
            Intelligent lighting solutions for modern homes. Control, monitor, and optimize your lighting system
            with our advanced management platform.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/login"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all font-semibold text-lg shadow-xl shadow-blue-600/40 hover:shadow-2xl hover:shadow-blue-600/50 hover:-translate-y-0.5 active:translate-y-0 animate-glow">
              Get Started <FiChevronRight />
            </Link>
            <Link to="/login"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-all font-semibold text-lg shadow-sm hover:shadow-md hover:-translate-y-0.5">
              <FiSun /> Explore
            </Link>
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 stagger-child">
          {highlights.map(({ icon: Icon, stat, label }) => (
            <div key={label} className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl p-5 border border-gray-200/50 dark:border-gray-700/50 card-hover">
              <div className="flex items-center justify-center gap-3">
                <Icon className="text-blue-600 dark:text-blue-400 text-2xl" />
                <div className="text-left">
                  <p className="text-2xl font-bold text-gray-800 dark:text-white">{stat}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-20">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">Why Choose <span className="text-blue-600">SmartLight</span>?</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">Everything you need to manage your home lighting intelligently.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 stagger-child">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 card-hover relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 dark:from-blue-500/10 dark:to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="text-white text-xl" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BIGTEAM Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-gradient-to-br from-blue-600/10 via-indigo-600/10 to-purple-600/10 dark:from-blue-600/20 dark:via-indigo-600/20 dark:to-purple-600/20 rounded-3xl p-8 md:p-12 border border-blue-200/50 dark:border-blue-800/50 backdrop-blur-sm text-center">
          <div className="animate-fade-in-up">
            <img src="/img/bigteam.svg" alt="BIGTEAM" className="h-12 mx-auto mb-4 opacity-80 dark:brightness-200 dark:contrast-75" onError={(e) => { e.target.style.display = 'none' }} />
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-3">
              Powered by <span className="text-yellow-500">BIGTEAM</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-6">
              Built with passion and innovation by Rwanda's finest developers. We craft intelligent solutions
              that make everyday life smarter, safer, and more efficient.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
              <div className="flex items-center gap-3 bg-white/60 dark:bg-gray-800/60 rounded-xl px-5 py-3 border border-gray-200/50 dark:border-gray-700/50">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold text-sm shadow-lg">NL</div>
                <div className="text-left">
                  <p className="font-semibold text-gray-800 dark:text-white text-sm">Ntwari Luckson</p>
                  <p className="text-xs text-gray-400">Full Stack Developer</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/60 dark:bg-gray-800/60 rounded-xl px-5 py-3 border border-gray-200/50 dark:border-gray-700/50">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-white font-bold text-sm shadow-lg">ID</div>
                <div className="text-left">
                  <p className="font-semibold text-gray-800 dark:text-white text-sm">Ihimbazwe Danny</p>
                  <p className="text-xs text-gray-400">IoT Engineer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="animate-fade-in-up">
              <div className="flex items-center gap-2 mb-3">
                <img src="/smart-light-logo.png" alt="" className="w-8 h-8 object-contain" />
                <span className="text-lg font-bold text-gray-800 dark:text-white">Smart<span className="text-blue-600">Light</span></span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                Intelligent lighting solutions for modern homes. Making your world brighter, one room at a time.
              </p>
              <div className="flex items-center gap-2 mt-3 opacity-60">
                <img src="/img/bigteam.svg" alt="BIGTEAM" className="h-6" onError={(e) => { e.target.style.display = 'none' }} />
                <span className="text-xs text-gray-400 font-medium">by BIGTEAM</span>
              </div>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <h4 className="font-bold text-gray-800 dark:text-white mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                <li><Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Home</Link></li>
                <li><Link to="/login" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Sign In</Link></li>
                <li><span className="cursor-default">Features</span></li>
                <li><span className="cursor-default">Pricing</span></li>
              </ul>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h4 className="font-bold text-gray-800 dark:text-white mb-3">Contact</h4>
              <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
                <li className="flex items-center gap-2"><FiMail className="text-blue-500" /> support@smartlight.com</li>
                <li className="flex items-center gap-2"><FiPhone className="text-blue-500" /> +250 788 000 000</li>
                <li className="flex items-center gap-2"><FiMapPin className="text-blue-500" /> Kigali, Rwanda</li>
              </ul>
            </div>
          </div>
          <div className="pt-6 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400 dark:text-gray-500 animate-fade-in">
            <p>&copy; {new Date().getFullYear()} Smart Light Company Ltd. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Crafted with <span className="text-red-500">&hearts;</span> by
              <span className="text-yellow-500 font-semibold"> BIGTEAM</span>
              <span className="hidden sm:inline"> &mdash; Ntwari Luckson &amp; Ihimbazwe Danny</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
