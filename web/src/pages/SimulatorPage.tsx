import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  Cpu,
  RotateCcw,
  Sparkles,
  Zap,
  Link2,
} from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { useQuantumLab } from '../context/QuantumLabContext';
import { C, SingleGateType } from '../hooks/useQuantumSimulator';

type SimMode = 'single' | 'two';

export const SimulatorPage: React.FC = () => {
  const { simulator, triggerCollapseFlash, setIsSimulatorMode, reducedMotion } = useQuantumLab();
  const [mode, setMode] = useState<SimMode>('single');
  const [flashCard, setFlashCard] = useState(false);

  // Sync 3D Bloch sphere to single-qubit state while on Simulator page
  useEffect(() => {
    setIsSimulatorMode(true);
    return () => setIsSimulatorMode(false);
  }, [setIsSimulatorMode]);

  const handleMeasureSingle = () => {
    simulator.measureSingle();
    triggerCollapseFlash();
    setFlashCard(true);
    setTimeout(() => setFlashCard(false), 450);
  };

  const handleMeasureTwo = () => {
    simulator.measureTwoQubit();
    triggerCollapseFlash();
    setFlashCard(true);
    setTimeout(() => setFlashCard(false), 450);
  };

  const singleGates: { gate: SingleGateType; name: string; desc: string }[] = [
    { gate: 'X', name: 'Pauli-X', desc: 'Bit flip |0⟩ ↔ |1⟩' },
    { gate: 'H', name: 'Hadamard', desc: 'Superposition' },
    { gate: 'Z', name: 'Pauli-Z', desc: 'Phase flip |1⟩ → -|1⟩' },
  ];

  return (
    <PageTransition className="min-h-screen pt-24 pb-16 px-4 sm:px-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left spacer on desktop so the 3D Bloch sphere has clear stage */}
        <div className="hidden lg:flex lg:col-span-5 flex-col justify-end min-h-[420px] pointer-events-none">
          <div className="pointer-events-auto glass-panel rounded-2xl p-4 max-w-sm">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1.5">
              <span className="flex items-center gap-1.5 text-[#00f0ff]">
                <Activity className="w-3.5 h-3.5" />
                Live Bloch Vector
              </span>
              <span>{mode === 'single' ? 'Synced' : 'Qubit 0 / Preview'}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 font-mono text-xs text-slate-200">
              <div className="bg-[#05070f]/70 rounded-lg px-2.5 py-1.5 border border-white/10">
                <span className="text-slate-400">x:</span> {simulator.bloch.x.toFixed(2)}
              </div>
              <div className="bg-[#05070f]/70 rounded-lg px-2.5 py-1.5 border border-white/10">
                <span className="text-slate-400">y:</span> {simulator.bloch.y.toFixed(2)}
              </div>
              <div className="bg-[#05070f]/70 rounded-lg px-2.5 py-1.5 border border-white/10">
                <span className="text-slate-400">z:</span> {simulator.bloch.z.toFixed(2)}
              </div>
            </div>
          </div>
        </div>

        {/* Right Interactive Simulator Glass Panel */}
        <div className="lg:col-span-7">
          <motion.div
            animate={
              flashCard && !reducedMotion
                ? { scale: [1, 1.015, 1], borderColor: ['rgba(255,255,255,0.1)', 'rgba(0,240,255,0.85)', 'rgba(255,255,255,0.1)'] }
                : {}
            }
            transition={{ duration: 0.4 }}
            className="glass-panel rounded-3xl p-5 sm:p-7 relative overflow-hidden"
          >
            {/* Header & Mode Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-[#00f0ff]" />
                  Interactive Quantum Simulator
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                  Client-side complex linear algebra mirroring Java 25 QuantumCircuit
                </p>
              </div>

              <div className="inline-flex p-1 rounded-xl bg-[#05070f]/80 border border-white/10 self-start">
                <button
                  type="button"
                  onClick={() => setMode('single')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    mode === 'single'
                      ? 'bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/40'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  1-Qubit (Main.java)
                </button>
                <button
                  type="button"
                  onClick={() => setMode('two')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    mode === 'two'
                      ? 'bg-[#8b5cf6]/25 text-violet-200 border border-[#8b5cf6]/45'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  2-Qubit &amp; Bell State
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {mode === 'single' ? (
                <motion.div
                  key="single"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="pt-5 space-y-6"
                >
                  {/* Gate Controls */}
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        Apply Quantum Gate
                      </span>
                      <button
                        type="button"
                        onClick={simulator.resetSingle}
                        className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Reset |0⟩
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {singleGates.map((g) => (
                        <button
                          key={g.gate}
                          type="button"
                          onClick={() => simulator.applySingleGate(g.gate)}
                          className="group rounded-xl bg-[#05070f]/75 border border-white/10 hover:border-[#00f0ff]/60 hover:bg-[#00f0ff]/10 p-3 text-left transition-all"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-lg font-mono font-bold text-[#00f0ff]">
                              {g.gate}
                            </span>
                            <span className="text-[11px] font-medium text-slate-300 group-hover:text-white">
                              {g.name}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-1">{g.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Live State Equation */}
                  <div className="rounded-2xl bg-[#05070f]/80 border border-white/10 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono text-slate-400">
                        State Vector |ψ⟩ = α|0⟩ + β|1⟩
                      </span>
                      {simulator.lastSingleMeasurement !== null && (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/40">
                          Collapsed → |{simulator.lastSingleMeasurement}⟩
                        </span>
                      )}
                    </div>
                    <div className="font-mono text-sm sm:text-base text-white break-all">
                      <span className="text-[#00f0ff]">
                        ({C.format(simulator.singleState[0])})
                      </span>
                      <span className="text-slate-400">|0⟩ + </span>
                      <span className="text-[#8b5cf6]">
                        ({C.format(simulator.singleState[1])})
                      </span>
                      <span className="text-slate-400">|1⟩</span>
                    </div>
                  </div>

                  {/* Probability Bars */}
                  <div className="space-y-3">
                    {[
                      { label: '|0⟩', prob: simulator.singleProbabilities.p0, color: 'bg-[#00f0ff]' },
                      { label: '|1⟩', prob: simulator.singleProbabilities.p1, color: 'bg-[#8b5cf6]' },
                    ].map((row) => (
                      <div key={row.label}>
                        <div className="flex justify-between text-xs font-mono mb-1">
                          <span className="text-slate-200">{row.label}</span>
                          <span className="text-slate-300">{(row.prob * 100).toFixed(1)}%</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-white/5 overflow-hidden border border-white/10">
                          <motion.div
                            className={`h-full ${row.color}`}
                            animate={{ width: `${row.prob * 100}%` }}
                            transition={{ duration: reducedMotion ? 0.05 : 0.3 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Gate History & Measure CTA */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-white/10">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs font-mono text-slate-400 mr-1">Circuit:</span>
                      <span className="px-2 py-0.5 rounded bg-white/5 text-xs font-mono text-slate-300">
                        |0⟩
                      </span>
                      {simulator.singleHistory.map((g, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded bg-[#00f0ff]/15 border border-[#00f0ff]/30 text-xs font-mono text-[#00f0ff]"
                        >
                          {g}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={handleMeasureSingle}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#00f0ff] to-[#8b5cf6] text-[#05070f] hover:opacity-95 transition-opacity shadow-[0_0_20px_rgba(0,240,255,0.28)] shrink-0"
                    >
                      <Zap className="w-4 h-4" />
                      Measure Qubit
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="two"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="pt-5 space-y-5"
                >
                  {/* Quick Bell State Preset & Reset */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={simulator.generateBellState}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#8b5cf6]/25 text-violet-100 border border-[#8b5cf6]/50 hover:bg-[#8b5cf6]/35 transition-all shadow-[0_0_20px_rgba(139,92,246,0.25)]"
                    >
                      <Sparkles className="w-4 h-4 text-[#00f0ff]" />
                      Generate Bell State (|00⟩ + |11⟩) / √2
                    </button>

                    <div className="flex items-center gap-3">
                      {simulator.isEntangled && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-[#8b5cf6]/20 text-violet-200 border border-[#8b5cf6]/40">
                          <Link2 className="w-3.5 h-3.5" />
                          Entangled
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={simulator.resetTwoQubit}
                        className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Reset |00⟩
                      </button>
                    </div>
                  </div>

                  {/* Interactive 2-Qubit Wire Canvas */}
                  <div className="rounded-2xl bg-[#05070f]/80 border border-white/10 p-4 space-y-4">
                    <div className="text-xs font-mono text-slate-400">
                      Interactive 2-Qubit Wire Controls (TwoQubitTest.java / BellStateTest.java)
                    </div>

                    {[0, 1].map((q) => (
                      <div key={q} className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#00f0ff] w-10 shrink-0">
                          q{q} |0⟩
                        </span>
                        <div className="relative flex-1 flex items-center gap-2 py-2">
                          <div className="absolute inset-x-0 top-1/2 h-px bg-white/15" />
                          {(['H', 'X', 'Z'] as SingleGateType[]).map((g) => (
                            <button
                              key={g}
                              type="button"
                              onClick={() => simulator.applyTwoQubitGate(g, q as 0 | 1)}
                              className="relative z-10 px-3 py-1.5 rounded-lg bg-[#0b1124] border border-white/15 hover:border-[#00f0ff]/60 text-xs font-mono font-semibold text-white transition-colors"
                            >
                              {g}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() =>
                              simulator.applyTwoQubitGate(
                                q === 0 ? 'CNOT_01' : 'CNOT_10',
                                q === 0 ? 1 : 0,
                                q as 0 | 1
                              )
                            }
                            className="relative z-10 px-3 py-1.5 rounded-lg bg-[#8b5cf6]/20 border border-[#8b5cf6]/45 hover:bg-[#8b5cf6]/35 text-xs font-mono font-semibold text-violet-200 transition-colors"
                          >
                            CNOT (q{q}→q{q === 0 ? 1 : 0})
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 4-Basis Probabilities & Amplitudes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {simulator.twoQubitProbabilities.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl bg-[#05070f]/75 border border-white/10 p-3"
                      >
                        <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                          <span className="text-white font-semibold">|{item.label}⟩</span>
                          <span className="text-slate-300">{(item.prob * 100).toFixed(1)}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/5 overflow-hidden mb-1.5">
                          <motion.div
                            className="h-full bg-gradient-to-r from-[#00f0ff] to-[#8b5cf6]"
                            animate={{ width: `${item.prob * 100}%` }}
                            transition={{ duration: reducedMotion ? 0.05 : 0.3 }}
                          />
                        </div>
                        <div className="text-[11px] font-mono text-slate-400">
                          amp: {C.format(item.amp)}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Measure 2-Qubit State */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-mono text-slate-400">
                      {simulator.lastTwoMeasurement ? (
                        <span className="text-[#00f0ff]">
                          Measured &amp; collapsed to |{simulator.lastTwoMeasurement}⟩
                        </span>
                      ) : (
                        <span>Steps applied: {simulator.twoQubitHistory.length}</span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleMeasureTwo}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#00f0ff] to-[#8b5cf6] text-[#05070f] hover:opacity-95 transition-opacity"
                    >
                      <Zap className="w-4 h-4" />
                      Measure 2-Qubit State
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};
