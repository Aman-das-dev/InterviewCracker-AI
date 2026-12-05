/**
 * Dashboard Layout - Sidebar + Main Content
 * Wraps all authenticated pages with navigation sidebar
 */

import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  FiGrid, FiMic, FiFileText, FiBook, FiCode, FiMessageSquare,
  FiLogOut, FiUser, FiMenu, FiX, FiShield, FiClock
} from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';
import toast from 'react-hot-toast';

const navItems = [
  { to: '/dashboard', icon: FiGrid, label: 'Dashboard' },
  { to: '/interview', icon: FiMic, label: 'Mock Interview' },
  { to: '/interview/history', icon: FiClock, label: 'History' },
  { to: '/resume', icon: FiFileText, label: 'Resume Analyzer' },
  { to: '/companies', icon: FiBook, label: 'Companies' },
  { to: '/coding', icon: FiCode, label: 'Coding Practice' },
  { to: '/mentor', icon: FiMessageSquare, label: 'AI Mentor' },
  { to: '#', icon: FiShield, label: 'Desktop Copilot', onClickToast: true },
];

export default function DashboardLayout() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-6 border-b border-white/5">
        <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center shadow-glow-primary flex-shrink-0">
          <HiSparkles className="text-white text-lg" />
        </div>
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} className="overflow-hidden">
              <span className="font-display font-bold text-white text-sm leading-tight block whitespace-nowrap">
                InterviewCracker
              </span>
              <span className="text-xs text-primary-400 font-medium">AI Platform</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => {
          if (label === 'Desktop Copilot') {
            return (
              <button
                key={label}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  window.location.href = 'interview-copilot://start';
                  setTimeout(() => {
                    toast.success('Launching Desktop Copilot...', { duration: 4000 });
                  }, 500);
                }}
                className="flex w-full items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 border border-transparent"
              >
                <Icon className="text-lg flex-shrink-0" />
                <AnimatePresence>
                  {sidebarOpen && (
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm font-medium whitespace-nowrap">
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            );
          }

          return (
            <NavLink
              key={to}
              to={to}
              end={to === '/dashboard'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group
                 ${isActive
                  ? 'bg-primary-500/15 text-primary-300 border border-primary-500/20'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                }`
              }
              onClick={() => setMobileOpen(false)}
            >
              <Icon className="text-lg flex-shrink-0" />
              <AnimatePresence>
                {sidebarOpen && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm font-medium whitespace-nowrap">
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
            </NavLink>
          );
        })}

        {isAdmin && (
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200
               ${isActive ? 'bg-amber-500/15 text-amber-300 border border-amber-500/20' : 'text-slate-400 hover:text-amber-300 hover:bg-amber-500/5'}`
            }
          >
            <FiShield className="text-lg flex-shrink-0" />
            {sidebarOpen && <span className="text-sm font-medium whitespace-nowrap">Admin Panel</span>}
          </NavLink>
        )}
      </nav>

      {/* User profile at bottom */}
      <div className="px-2 py-4 border-t border-white/5 space-y-1">
        <NavLink to="/profile" className={({ isActive }) =>
          `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200
           ${isActive ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`
        }>
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <AnimatePresence>
            {sidebarOpen && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-w-0">
                <p className="text-sm font-medium text-slate-200 truncate">{user?.name}</p>
                <p className="text-xs text-slate-500 truncate">{user?.email}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </NavLink>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/5 transition-all duration-200 w-full text-left"
        >
          <FiLogOut className="text-lg flex-shrink-0" />
          {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-dark-950">
      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 240 : 64 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="hidden lg:flex flex-col glass border-r border-white/5 relative z-10 flex-shrink-0 overflow-hidden"
      >
        <SidebarContent />
        {/* Toggle button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute top-6 -right-3 w-6 h-6 bg-dark-800 border border-white/10 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary-600 transition-all duration-200 z-20"
        >
          {sidebarOpen ? <FiX size={12} /> : <FiMenu size={12} />}
        </button>
      </motion.aside>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-20 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -240 }} animate={{ x: 0 }} exit={{ x: -240 }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed left-0 top-0 bottom-0 w-60 glass-strong border-r border-white/10 z-30 lg:hidden overflow-y-auto"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile topbar */}
        <header className="lg:hidden flex items-center gap-3 px-4 py-3 glass border-b border-white/5">
          <button onClick={() => setMobileOpen(true)} className="btn-icon">
            <FiMenu />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
              <HiSparkles className="text-white text-xs" />
            </div>
            <span className="font-display font-bold text-white text-sm">InterviewCracker AI</span>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-4 sm:p-6 lg:p-8 min-h-full"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
}
