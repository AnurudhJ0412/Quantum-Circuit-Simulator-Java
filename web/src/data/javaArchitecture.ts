export interface JavaFileInfo {
  name: string;
  category: 'core' | 'test';
  role: string;
  highlights: string[];
  snippet: string;
}

export const JAVA_FILES: JavaFileInfo[] = [
  {
    name: 'Main.java',
    category: 'core',
    role: 'Interactive console entry point for single-qubit circuit execution and gate selection.',
    highlights: [
      'Initializes a 1-qubit QuantumCircuit in |0⟩',
      'Menu-driven loop for X, H, Z gates and measurement',
      'Prints live state amplitudes and probabilities',
    ],
    snippet: `public class Main {
  public static void main(String[] args) {
    QuantumCircuit circuit = new QuantumCircuit(1);
    // Interactive console loop: apply X, H, Z or Measure
    circuit.applyGate(QuantumGate.HADAMARD, 0);
    System.out.println(circuit.getState());
  }
}`,
  },
  {
    name: 'Complex.java',
    category: 'core',
    role: 'Immutable complex number value object powering all linear algebra operations.',
    highlights: [
      'Real & imaginary double-precision fields',
      'add(), multiply(), conjugate(), magnitudeSquared()',
      'Formatted a + bi string representation',
    ],
    snippet: `public record Complex(double re, double im) {
  public Complex multiply(Complex other) {
    return new Complex(
      re * other.re - im * other.im,
      re * other.im + im * other.re
    );
  }
  public double absSquared() { return re * re + im * im; }
}`,
  },
  {
    name: 'Qubit.java',
    category: 'core',
    role: 'Models an individual qubit with α|0⟩ + β|1⟩ amplitudes and normalization invariants.',
    highlights: [
      'Encapsulates α and β Complex amplitudes',
      'Validates |α|² + |β|² ≈ 1.0',
      'Supports Bloch angle & probability queries',
    ],
    snippet: `public class Qubit {
  private Complex alpha;
  private Complex beta;
  public Qubit() {
    this.alpha = new Complex(1, 0);
    this.beta  = new Complex(0, 0);
  }
}`,
  },
  {
    name: 'QuantumState.java',
    category: 'core',
    role: 'N-qubit state vector (2ⁿ Complex amplitudes) with tensor product and normalization.',
    highlights: [
      'Stores Complex[] amplitudes of length 2ⁿ',
      'Computes state probabilities for each basis ket',
      'Supports single-qubit and multi-qubit state evolution',
    ],
    snippet: `public class QuantumState {
  private final Complex[] amplitudes;
  public QuantumState(int numQubits) {
    this.amplitudes = new Complex[1 << numQubits];
    amplitudes[0] = new Complex(1, 0);
  }
}`,
  },
  {
    name: 'QuantumGate.java',
    category: 'core',
    role: 'Defines unitary operator matrices (Pauli-X, Hadamard H, Pauli-Z, CNOT).',
    highlights: [
      '2×2 Complex[][] matrices for X, H, Z',
      '4×4 unitary representation for CNOT entanglement',
      'Matrix-vector multiplication over state subspaces',
    ],
    snippet: `public class QuantumGate {
  public static final QuantumGate HADAMARD = new QuantumGate(new Complex[][]{
    { new Complex(1/Math.sqrt(2), 0), new Complex(1/Math.sqrt(2), 0) },
    { new Complex(1/Math.sqrt(2), 0), new Complex(-1/Math.sqrt(2), 0) }
  });
}`,
  },
  {
    name: 'QuantumCircuit.java',
    category: 'core',
    role: 'Orchestrates gate application across target and control wires on a QuantumState.',
    highlights: [
      'Maintains qubit count and active QuantumState',
      'Applies single-qubit gates to target wire',
      'Applies controlled-NOT (CNOT) across 2 wires',
    ],
    snippet: `public class QuantumCircuit {
  private QuantumState state;
  public void applyGate(QuantumGate gate, int targetQubit) {
    state = gate.apply(state, targetQubit);
  }
  public void applyCNOT(int control, int target) { /* ... */ }
}`,
  },
  {
    name: 'Measurement.java',
    category: 'core',
    role: 'Probabilistic Born-rule measurement engine that collapses superposition to a basis state.',
    highlights: [
      'Samples outcome using |amplitude|² distribution',
      'Collapses state vector to |0⟩ or |1⟩ (or |00⟩..|11⟩)',
      'Returns classical bit/bitstring result',
    ],
    snippet: `public class Measurement {
  public static int measure(QuantumState state) {
    double r = Math.random(), cumulative = 0.0;
    for (int i = 0; i < state.size(); i++) {
      cumulative += state.probability(i);
      if (r <= cumulative) { state.collapseTo(i); return i; }
    }
    return state.size() - 1;
  }
}`,
  },
  {
    name: 'ComplexTest.java',
    category: 'test',
    role: 'Verifies complex addition, multiplication, conjugation, and magnitude squared.',
    highlights: [
      'Tests algebraic identities (i² = -1)',
      'Validates floating-point tolerance',
    ],
    snippet: `public class ComplexTest {
  public static void main(String[] args) {
    Complex i = new Complex(0, 1);
    System.out.println("i * i = " + i.multiply(i)); // -1.0
  }
}`,
  },
  {
    name: 'TwoQubitTest.java',
    category: 'test',
    role: 'Tests 2-qubit tensor states and independent single-qubit gates on wire 0 & wire 1.',
    highlights: [
      'Verifies 4-amplitude state vector |00⟩..|11⟩',
      'Validates H ⊗ I and I ⊗ X transformations',
    ],
    snippet: `public class TwoQubitTest {
  public static void main(String[] args) {
    QuantumCircuit qc = new QuantumCircuit(2);
    qc.applyGate(QuantumGate.HADAMARD, 0);
    qc.applyGate(QuantumGate.PAULI_X, 1);
  }
}`,
  },
  {
    name: 'BellStateTest.java',
    category: 'test',
    role: 'Demonstrates quantum entanglement by constructing the Bell state (|00⟩ + |11⟩)/√2.',
    highlights: [
      'Applies Hadamard on qubit 0, then CNOT(0 → 1)',
      'Confirms 50% |00⟩ and 50% |11⟩ correlated collapse',
    ],
    snippet: `public class BellStateTest {
  public static void main(String[] args) {
    QuantumCircuit qc = new QuantumCircuit(2);
    qc.applyGate(QuantumGate.HADAMARD, 0);
    qc.applyCNOT(0, 1); // Entangled Bell State
  }
}`,
  },
  {
    name: 'QuantumSimulatorTest.java',
    category: 'test',
    role: 'End-to-end integration runner validating gates, normalization, and measurement statistics.',
    highlights: [
      'Runs multi-shot statistical verification',
      'Checks X, H, Z identities (H·H = I)',
    ],
    snippet: `public class QuantumSimulatorTest {
  public static void main(String[] args) {
    // Verifies H(H(|0⟩)) == |0⟩ and statistical Born rule
  }
}`,
  },
];

export const CLI_COMMANDS = [
  { label: 'Compile all Java 25 sources', command: 'javac src\\*.java' },
  { label: 'Run interactive 1-qubit CLI', command: 'java -cp src Main' },
  { label: 'Run 2-qubit gate test', command: 'java -cp src TwoQubitTest' },
  { label: 'Run Bell-state entanglement test', command: 'java -cp src BellStateTest' },
  { label: 'Run full simulator test suite', command: 'java -cp src QuantumSimulatorTest' },
];

export const CONCEPTS_DATA = [
  {
    title: 'Superposition',
    badge: 'α|0⟩ + β|1⟩',
    accent: 'cyan' as const,
    summary:
      'Unlike a classical bit locked to 0 or 1, a qubit exists in a linear combination of both basis states weighted by complex probability amplitudes α and β, where |α|² + |β|² = 1.',
    javaLink: 'Qubit.java & QuantumState.java',
  },
  {
    title: 'Quantum Gates (X, H, Z, CNOT)',
    badge: 'U†U = I',
    accent: 'cyan' as const,
    summary:
      'Quantum gates are reversible unitary matrices rotating the state vector on the Bloch sphere. Pauli-X flips |0⟩↔|1⟩, Hadamard (H) creates equal superposition, Pauli-Z flips phase, and CNOT entangles two qubits.',
    javaLink: 'QuantumGate.java & QuantumCircuit.java',
  },
  {
    title: 'Measurement & State Collapse',
    badge: 'Born Rule: P(i) = |cᵢ|²',
    accent: 'violet' as const,
    summary:
      'Observing a qubit projects its continuous complex state onto a classical basis state (|0⟩ or |1⟩) with probability |α|² or |β|². Once measured, superposition is irreversibly collapsed.',
    javaLink: 'Measurement.java',
  },
  {
    title: 'Entanglement (Bell State)',
    badge: '(|00⟩ + |11⟩) / √2',
    accent: 'violet' as const,
    summary:
      'Applying Hadamard to qubit 0 followed by CNOT(0 → 1) creates a non-separable Bell pair. Measuring one qubit instantaneously determines the other, yielding 50% |00⟩ and 50% |11⟩.',
    javaLink: 'BellStateTest.java',
  },
];

export const ROADMAP_ITEMS = [
  {
    title: 'Interactive CNOT & Bell State in Java CLI',
    status: 'In Progress',
    description:
      'Promote 2-qubit circuit construction and Bell-state presets from standalone test runners (BellStateTest.java) into the interactive Main.java console menu.',
  },
  {
    title: 'Multi-Qubit Bloch & Reduced Density Visualization',
    status: 'Planned',
    description:
      'Compute partial-trace reduced density matrices (ρ₀, ρ₁) so entangled states render shrinking purity vectors inside dual 3D Bloch spheres.',
  },
  {
    title: 'JUnit 5 Assertion Suite & CI Pipeline',
    status: 'Planned',
    description:
      'Migrate custom main() test runners (ComplexTest, QuantumSimulatorTest) to JUnit 5 parameterized tests with automated GitHub Actions verification.',
  },
  {
    title: 'Phase & Rotation Gates (Rx, Ry, Rz, T, S)',
    status: 'Future',
    description:
      'Extend QuantumGate.java with arbitrary parametric rotation matrices for universal single-qubit synthesis and QFT circuits.',
  },
];
