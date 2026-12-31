import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Atom, Github, Sparkles, PauseCircle } from 'lucide-react';
import { useQuantumLab } from '../../context/QuantumLabContext';

const NAV_ITEMS = [
  { to: '/', label: 'Lab' },
  { to: '/simulator', label: 'Simulator' },
  { to: '/architecture', label: 'Java Architecture' },
  { to: '/concepts', label: 'Concepts' },
];

export const Navbar: React.FC = () => {
  const { reducedMotion, toggleReducedMotion } = useQuantumLab();

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 flex justify-center pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto glass-panel rounded-full px-3 py-1.5 flex items-center gap-1 sm:gap-2 max-w-full overflow-x-auto"
      >
        <NavLink
          to="/"
          className="flex items-center gap-2 pl-2 pr-3 py-1 text-sm font-semibold text-white whitespace-nowrap"
        >
          <Atom className="w-4 h-4 text-[#00f0ff]" />
          <span className="hidden sm:inline tracking-tight">QSim</span>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/25">
            Java 25
          </span>
        </NavLink>

        <div className="h-4 w-px bg-white/10 hidden sm:block" />

        <div className="flex items-center gap-0.5 sm:gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-3 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap ${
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

        <div className="h-4 w-px bg-white/10" />

        <button
          type="button"
          onClick={toggleReducedMotion}
          title={reducedMotion ? 'Reduced motion enabled' : 'Enable reduced motion'}
          aria-pressed={reducedMotion}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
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
          <span className="hidden md:inline">
            {reducedMotion ? 'Calm Motion' : '3D Motion'}
          </span>
        </button>

        <a
          href="https://github.com/AnurudhJ0412/Quantum-Circuit-Simulator-Java"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View Java repository on GitHub"
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap"
        >
          <Github className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">GitHub</span>
        </a>
      </nav>
    </header>
  );
};
