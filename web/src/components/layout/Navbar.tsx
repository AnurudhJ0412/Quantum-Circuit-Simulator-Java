import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Atom,
  Github,
  Sparkles,
  PauseCircle,
  LogIn,
  ChevronDown,
  Bookmark,
  User,
  LogOut,
} from 'lucide-react';
import { useQuantumLab } from '../../context/QuantumLabContext';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
  { to: '/', label: 'Lab' },
  { to: '/simulator', label: 'Simulator' },
  { to: '/architecture', label: 'Java Architecture' },
  { to: '/concepts', label: 'Concepts' },
];

export const Navbar: React.FC = () => {
  const { reducedMotion, toggleReducedMotion } = useQuantumLab();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleSignOut = () => {
    setMenuOpen(false);
    logout();
    navigate('/');
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 flex justify-center pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto glass-panel rounded-full px-3 py-1.5 flex items-center gap-1 sm:gap-2 max-w-full"
      >
        <NavLink
          to="/"
          className="flex items-center gap-2 pl-2 pr-2 sm:pr-3 py-1 text-sm font-semibold text-white whitespace-nowrap shrink-0"
        >
          <Atom className="w-4 h-4 text-[#00f0ff]" />
          <span className="hidden sm:inline tracking-tight">QSim</span>
          <span className="hidden md:inline text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/25">
            Java 25
          </span>
        </NavLink>

        <div className="h-4 w-px bg-white/10 hidden sm:block shrink-0" />

        <div className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto no-scrollbar">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0.1 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-white/10 border border-[#00f0ff]/40 shadow-[0_0_15px_rgba(0,240,255,0.18)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="h-4 w-px bg-white/10 shrink-0" />

        <button
          type="button"
          onClick={toggleReducedMotion}
          title={reducedMotion ? 'Reduced motion enabled' : 'Enable reduced motion'}
          aria-pressed={reducedMotion}
          className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            reducedMotion
              ? 'bg-[#8b5cf6]/20 text-[#c4b5fd] border border-[#8b5cf6]/40'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          {reducedMotion ? (
            <PauseCircle className="w-3.5 h-3.5" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-[#00f0ff]" />
          )}
          <span className="hidden lg:inline">
            {reducedMotion ? 'Calm Motion' : '3D Motion'}
          </span>
        </button>

        <a
          href="https://github.com/AnurudhJ0412/Quantum-Circuit-Simulator-Java"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View Java repository on GitHub"
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
        >
          <Github className="w-3.5 h-3.5" />
          <span className="hidden xl:inline">GitHub</span>
        </a>

        {/* Auth Control */}
        {isAuthenticated && user ? (
          <div ref={menuRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
            >
              <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#00f0ff] to-[#8b5cf6] text-[#05070f] text-[11px] font-bold flex items-center justify-center">
                {user.initials}
              </span>
              <span className="hidden md:inline text-xs font-medium text-white max-w-[100px] truncate">
                {user.name}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                  transition={{ duration: reducedMotion ? 0.05 : 0.16 }}
                  className="absolute right-0 mt-2 w-52 rounded-2xl bg-[#080c1a]/95 backdrop-blur-xl border border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.75)] py-1.5 overflow-hidden"
                >
                  <div className="px-3.5 py-2 border-b border-white/10">
                    <div className="text-xs font-semibold text-white truncate">{user.name}</div>
                    <div className="text-[11px] text-slate-400 truncate">{user.email}</div>
                  </div>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      navigate('/simulator');
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs text-slate-200 hover:bg-white/10 flex items-center gap-2.5 transition-colors"
                  >
                    <Bookmark className="w-3.5 h-3.5 text-[#00f0ff]" />
                    Saved Circuits
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      navigate('/architecture');
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs text-slate-200 hover:bg-white/10 flex items-center gap-2.5 transition-colors"
                  >
                    <User className="w-3.5 h-3.5 text-[#8b5cf6]" />
                    Profile
                  </button>

                  <div className="my-1 border-t border-white/10" />

                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleSignOut}
                    className="w-full px-3.5 py-2 text-left text-xs text-rose-300 hover:bg-rose-500/10 flex items-center gap-2.5 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <NavLink
            to="/login"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#00f0ff]/20 to-[#8b5cf6]/25 text-white border border-[#00f0ff]/40 hover:border-[#00f0ff]/75 transition-all whitespace-nowrap shrink-0"
          >
            <LogIn className="w-3.5 h-3.5 text-[#00f0ff]" />
            <span>Sign In</span>
          </NavLink>
        )}
      </nav>
    </header>
  );
};
