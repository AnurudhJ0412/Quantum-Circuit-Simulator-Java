import { useState, useCallback, useMemo } from 'react';

/**
 * Mirrors Complex.java: immutable complex number arithmetic.
 */
export interface Complex {
  re: number;
  im: number;
}

export const C = {
  create: (re: number, im = 0): Complex => ({ re, im }),
  ZERO: { re: 0, im: 0 } as Complex,
  ONE: { re: 1, im: 0 } as Complex,
  add: (a: Complex, b: Complex): Complex => ({
    re: a.re + b.re,
    im: a.im + b.im,
  }),
  mul: (a: Complex, b: Complex): Complex => ({
    re: a.re * b.re - a.im * b.im,
    im: a.re * b.im + a.im * b.re,
  }),
  conj: (a: Complex): Complex => ({ re: a.re, im: -a.im }),
  abs2: (a: Complex): number => a.re * a.re + a.im * a.im,
  abs: (a: Complex): number => Math.sqrt(a.re * a.re + a.im * a.im),
  format: (a: Complex, decimals = 3): string => {
    const clean = (n: number) => (Math.abs(n) < 1e-6 ? 0 : n);
    const re = clean(a.re);
    const im = clean(a.im);
    if (im === 0) return re.toFixed(decimals);
    if (re === 0) return `${im.toFixed(decimals)}i`;
    const sign = im >= 0 ? '+' : '-';
    return `${re.toFixed(decimals)} ${sign} ${Math.abs(im).toFixed(decimals)}i`;
  },
};

export type SingleGateType = 'X' | 'H' | 'Z';
export type TwoQubitGateType = SingleGateType | 'CNOT_01' | 'CNOT_10';

export interface CircuitStep {
  id: string;
  gate: TwoQubitGateType;
  target: 0 | 1;
  control?: 0 | 1;
}

const INV_SQRT2 = 1 / Math.SQRT2;

const SINGLE_GATE_MATRICES: Record<SingleGateType, [[Complex, Complex], [Complex, Complex]]> = {
  X: [
    [C.ZERO, C.ONE],
    [C.ONE, C.ZERO],
  ],
  H: [
    [C.create(INV_SQRT2), C.create(INV_SQRT2)],
    [C.create(INV_SQRT2), C.create(-INV_SQRT2)],
  ],
  Z: [
    [C.ONE, C.ZERO],
    [C.ZERO, C.create(-1)],
  ],
};

export interface BlochCoordinates {
  x: number;
  y: number;
  z: number;
}

/**
 * Computes Bloch sphere coordinates (x, y, z) from |ψ⟩ = α|0⟩ + β|1⟩.
 * x = 2 Re(α* β), y = 2 Im(α* β), z = |α|² - |β|²
 */
export function stateToBloch(alpha: Complex, beta: Complex): BlochCoordinates {
  const prod = C.mul(C.conj(alpha), beta);
  const x = 2 * prod.re;
  const y = 2 * prod.im;
  const z = C.abs2(alpha) - C.abs2(beta);
  return { x, y, z };
}

/**
 * Apply a 2x2 unitary matrix to a 2-element state vector.
 */
function applySingleMatrix(
  state: [Complex, Complex],
  matrix: [[Complex, Complex], [Complex, Complex]]
): [Complex, Complex] {
  const [alpha, beta] = state;
  const nextAlpha = C.add(C.mul(matrix[0][0], alpha), C.mul(matrix[0][1], beta));
  const nextBeta = C.add(C.mul(matrix[1][0], alpha), C.mul(matrix[1][1], beta));
  return [nextAlpha, nextBeta];
}

/**
 * Apply a single-qubit gate to qubit 0 (MSB) or qubit 1 (LSB) of a 2-qubit state [|00⟩, |01⟩, |10⟩, |11⟩].
 */
function applySingleToTwoQubit(
  state: [Complex, Complex, Complex, Complex],
  gate: SingleGateType,
  target: 0 | 1
): [Complex, Complex, Complex, Complex] {
  const m = SINGLE_GATE_MATRICES[gate];
  const next: [Complex, Complex, Complex, Complex] = [...state];

  if (target === 0) {
    // Pairs: (00, 10) and (01, 11)
    const [a0, b0] = applySingleMatrix([state[0], state[2]], m);
    const [a1, b1] = applySingleMatrix([state[1], state[3]], m);
    next[0] = a0;
    next[2] = b0;
    next[1] = a1;
    next[3] = b1;
  } else {
    // Pairs: (00, 01) and (10, 11)
    const [a0, b0] = applySingleMatrix([state[0], state[1]], m);
    const [a1, b1] = applySingleMatrix([state[2], state[3]], m);
    next[0] = a0;
    next[1] = b0;
    next[2] = a1;
    next[3] = b1;
  }
  return next;
}

/**
 * Apply CNOT gate to a 2-qubit state.
 */
function applyCnot(
  state: [Complex, Complex, Complex, Complex],
  control: 0 | 1
): [Complex, Complex, Complex, Complex] {
  const next: [Complex, Complex, Complex, Complex] = [...state];
  if (control === 0) {
    // Control q0=1 flips q1: swap |10⟩ (idx 2) and |11⟩ (idx 3)
    next[2] = state[3];
    next[3] = state[2];
  } else {
    // Control q1=1 flips q0: swap |01⟩ (idx 1) and |11⟩ (idx 3)
    next[1] = state[3];
    next[3] = state[1];
  }
  return next;
}

export function useQuantumSimulator() {
  // Single-Qubit State (mirrors Main.java / Qubit.java / QuantumCircuit.java)
  const [singleState, setSingleState] = useState<[Complex, Complex]>([C.ONE, C.ZERO]);
  const [singleHistory, setSingleHistory] = useState<SingleGateType[]>([]);
  const [lastSingleMeasurement, setLastSingleMeasurement] = useState<0 | 1 | null>(null);

  // Two-Qubit State (mirrors TwoQubitTest.java & BellStateTest.java)
  const [twoQubitState, setTwoQubitState] = useState<[Complex, Complex, Complex, Complex]>([
    C.ONE,
    C.ZERO,
    C.ZERO,
    C.ZERO,
  ]);
  const [twoQubitHistory, setTwoQubitHistory] = useState<CircuitStep[]>([]);
  const [lastTwoMeasurement, setLastTwoMeasurement] = useState<string | null>(null);

  const applySingleGate = useCallback((gate: SingleGateType) => {
    setLastSingleMeasurement(null);
    setSingleState((prev) => applySingleMatrix(prev, SINGLE_GATE_MATRICES[gate]));
    setSingleHistory((prev) => [...prev, gate]);
  }, []);

  const measureSingle = useCallback((): 0 | 1 => {
    const p0 = C.abs2(singleState[0]);
    const outcome: 0 | 1 = Math.random() < p0 ? 0 : 1;
    setSingleState(outcome === 0 ? [C.ONE, C.ZERO] : [C.ZERO, C.ONE]);
    setLastSingleMeasurement(outcome);
    return outcome;
  }, [singleState]);

  const resetSingle = useCallback(() => {
    setSingleState([C.ONE, C.ZERO]);
    setSingleHistory([]);
    setLastSingleMeasurement(null);
  }, []);

  const applyTwoQubitGate = useCallback((gate: TwoQubitGateType, target: 0 | 1, control?: 0 | 1) => {
    setLastTwoMeasurement(null);
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setTwoQubitState((prev) => {
      if (gate === 'CNOT_01') return applyCnot(prev, 0);
      if (gate === 'CNOT_10') return applyCnot(prev, 1);
      return applySingleToTwoQubit(prev, gate, target);
    });
    setTwoQubitHistory((prev) => [...prev, { id, gate, target, control }]);
  }, []);

  const generateBellState = useCallback(() => {
    setLastTwoMeasurement(null);
    const init: [Complex, Complex, Complex, Complex] = [C.ONE, C.ZERO, C.ZERO, C.ZERO];
    const afterH = applySingleToTwoQubit(init, 'H', 0);
    const bell = applyCnot(afterH, 0);
    setTwoQubitState(bell);
    setTwoQubitHistory([
      { id: 'bell-h', gate: 'H', target: 0 },
      { id: 'bell-cnot', gate: 'CNOT_01', target: 1, control: 0 },
    ]);
  }, []);

  const measureTwoQubit = useCallback((): string => {
    const probs = twoQubitState.map((amp) => C.abs2(amp));
    const r = Math.random();
    let cumulative = 0;
    let outcomeIdx = 3;
    for (let i = 0; i < 4; i++) {
      cumulative += probs[i];
      if (r < cumulative) {
        outcomeIdx = i;
        break;
      }
    }
    const labels = ['00', '01', '10', '11'];
    const collapsed: [Complex, Complex, Complex, Complex] = [C.ZERO, C.ZERO, C.ZERO, C.ZERO];
    collapsed[outcomeIdx] = C.ONE;
    setTwoQubitState(collapsed);
    setLastTwoMeasurement(labels[outcomeIdx]);
    return labels[outcomeIdx];
  }, [twoQubitState]);

  const resetTwoQubit = useCallback(() => {
    setTwoQubitState([C.ONE, C.ZERO, C.ZERO, C.ZERO]);
    setTwoQubitHistory([]);
    setLastTwoMeasurement(null);
  }, []);

  const bloch = useMemo(
    () => stateToBloch(singleState[0], singleState[1]),
    [singleState]
  );

  const singleProbabilities = useMemo(
    () => ({
      p0: C.abs2(singleState[0]),
      p1: C.abs2(singleState[1]),
    }),
    [singleState]
  );

  const twoQubitProbabilities = useMemo(
    () => [
      { label: '00', amp: twoQubitState[0], prob: C.abs2(twoQubitState[0]) },
      { label: '01', amp: twoQubitState[1], prob: C.abs2(twoQubitState[1]) },
      { label: '10', amp: twoQubitState[2], prob: C.abs2(twoQubitState[2]) },
      { label: '11', amp: twoQubitState[3], prob: C.abs2(twoQubitState[3]) },
    ],
    [twoQubitState]
  );

  const isEntangled = useMemo(() => {
    // For a 2-qubit pure state a|00⟩ + b|01⟩ + c|10⟩ + d|11⟩,
    // it is separable iff a*d - b*c == 0 (concurrence = 2|ad - bc|).
    const ad = C.mul(twoQubitState[0], twoQubitState[3]);
    const bc = C.mul(twoQubitState[1], twoQubitState[2]);
    const diff = C.add(ad, C.create(-bc.re, -bc.im));
    return C.abs(diff) > 1e-4;
  }, [twoQubitState]);

  return {
    // Single-qubit
    singleState,
    singleHistory,
    singleProbabilities,
    bloch,
    lastSingleMeasurement,
    applySingleGate,
    measureSingle,
    resetSingle,
    // Two-qubit
    twoQubitState,
    twoQubitHistory,
    twoQubitProbabilities,
    isEntangled,
    lastTwoMeasurement,
    applyTwoQubitGate,
    generateBellState,
    measureTwoQubit,
    resetTwoQubit,
  };
}
