import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useQuantumSimulator } from '../hooks/useQuantumSimulator';

interface QuantumLabContextValue {
  simulator: ReturnType<typeof useQuantumSimulator>;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  collapseFlash: number;
  triggerCollapseFlash: () => void;
  isSimulatorMode: boolean;
  setIsSimulatorMode: (val: boolean) => void;
}

const QuantumLabContext = createContext<QuantumLabContextValue | null>(null);

export const QuantumLabProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const simulator = useQuantumSimulator();
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const [collapseFlash, setCollapseFlash] = useState(0);
  const [isSimulatorMode, setIsSimulatorMode] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const toggleReducedMotion = useCallback(() => {
    setReducedMotion((prev) => !prev);
  }, []);

  const triggerCollapseFlash = useCallback(() => {
    setCollapseFlash((prev) => prev + 1);
  }, []);

  return (
    <QuantumLabContext.Provider
      value={{
        simulator,
        reducedMotion,
        toggleReducedMotion,
        collapseFlash,
        triggerCollapseFlash,
        isSimulatorMode,
        setIsSimulatorMode,
      }}
    >
      {children}
    </QuantumLabContext.Provider>
  );
};

export function useQuantumLab() {
  const ctx = useContext(QuantumLabContext);
  if (!ctx) {
    throw new Error('useQuantumLab must be used within a QuantumLabProvider');
  }
  return ctx;
}
