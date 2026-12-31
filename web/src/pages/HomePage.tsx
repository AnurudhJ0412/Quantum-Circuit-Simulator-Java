import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Code2, Cpu, Sparkles } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <PageTransition className="min-h-screen flex flex-col justify-between pt-24 pb-10 px-4 sm:px-8 max-w-6xl mx-auto pointer-events-none">
      {/* Top Badge */}
      <div className="flex justify-center">
        <div className="pointer-events-auto inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs font-mono text-slate-300">
          <Sparkles className="w-3.5 h-3.5 text-[#00f0ff]" />
          <span>Java 25 • Linear Algebra • Complex Amplitudes</span>
        </div>
      </div>

      {/* Center breathing space so the 3D Bloch Sphere sits front & center */}
      <div className="my-auto py-28 sm:py-36" />

      {/* Bottom Hero Glass Scrim Card */}
      <div className="pointer-events-auto max-w-3xl mx-auto w-full">
        <div className="glass-panel rounded-3xl p-6 sm:p-8 text-center relative overflow-hidden">
          <div
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00f0ff]/60 to-transparent"
            aria-hidden="true"
          />

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Quantum Circuit{' '}
            <span className="bg-gradient-to-r from-[#00f0ff] via-sky-300 to-[#8b5cf6] bg-clip-text text-transparent">
              Simulator
            </span>
          </h1>

          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Interactive 3D visual companion to Anurudh&apos;s Java 25 quantum engine. Experiment with
            single-qubit gates on a live Bloch sphere, entangle Bell states, and inspect the
            underlying OOP architecture.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/simulator')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-[#00f0ff] text-[#05070f] hover:bg-cyan-300 transition-all shadow-[0_0_25px_rgba(0,240,255,0.35)]"
            >
              <Cpu className="w-4 h-4" />
              Launch Simulator
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => navigate('/architecture')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-sm text-slate-100 glass-panel hover:border-[#8b5cf6]/50 hover:bg-[#8b5cf6]/10 transition-all"
            >
              <Code2 className="w-4 h-4 text-[#8b5cf6]" />
              Explore Java Architecture
            </button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
