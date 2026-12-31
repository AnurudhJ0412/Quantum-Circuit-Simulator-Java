# ⚛️ Quantum Circuit Simulator Using Java

A Java-based quantum circuit simulator developed using
Object-Oriented Programming, Linear Algebra, and
Complex Number Mathematics.

## 📌 Project Overview

This project simulates basic quantum computing operations
using a classical computer.

It supports single-qubit gates, quantum measurements,
complex-valued amplitudes, and two-qubit entanglement.

Live site: [https://quantum-circuit-simulator-java.vercel.app/](https://quantum-circuit-simulator-java-bccf-iy11eeq97.vercel.app/)

## 🚀 Features

- Single-qubit state representation
- Complex quantum amplitudes
- Pauli-X Gate
- Hadamard Gate
- Pauli-Z Gate
- Quantum measurement
- State collapse
- Quantum circuit execution
- Interactive console interface
- Two-qubit state simulation
- CNOT Gate
- Bell-state generation

## 🛠️ Technologies Used

- Java 25
- Object-Oriented Programming
- Java Collections
- Complex Number Mathematics
- Linear Algebra
- Git and GitHub

## 📂 Project Structure

    QuantumCircuitSimulator/
    ├── src/
    │   ├── Main.java
    │   ├── Qubit.java
    │   ├── QuantumGate.java
    │   ├── QuantumCircuit.java
    │   ├── QuantumState.java
    │   ├── Complex.java
    │   ├── Measurement.java
    │   ├── ComplexTest.java
    │   ├── TwoQubitTest.java
    │   ├── BellStateTest.java
    │   └── QuantumSimulatorTest.java
    ├── README.md
    └── .gitignore

## ▶️ How to Run

### Step 1: Compile

    javac src\*.java

### Step 2: Run Interactive Simulator

    java -cp src Main

### Step 3: Run Two-Qubit Simulation

    java -cp src TwoQubitTest

### Step 4: Generate Bell State

    java -cp src BellStateTest

### Step 5: Run Tests

    java -cp src QuantumSimulatorTest

## 🧠 Quantum Concepts

### Superposition

A qubit can exist in a combination of |0> and |1>.

### Quantum Gates

X, H, and Z gates transform quantum states.

### Quantum Measurement

Measurements produce classical outcomes according
to quantum probabilities.

### Quantum Entanglement

The simulator can generate the Bell state:

(|00> + |11>) / sqrt(2)

## ⚠️ Limitations

- The interactive menu currently supports one qubit.
- Two-qubit simulation runs through separate test programs.
- The simulator runs on a classical computer.
- Advanced noise models and hardware simulation are not included.

  ## Future Improvements
  
- Integrate two-qubit gates (CNOT) and Bell-state generation into the interactive menu
- Add multi-qubit visualization and Bloch sphere representation
- Add unit test assertions with JUnit

## 👨‍💻 Author

Anurudh

## 📜 License

Copyright (c) 2026 Anurudh Jaiswal. All rights reserved. This repository is publicly viewable for 
portfolio and demonstration purposes only and may not be copied, modified, or redistributed 
without explicit written permission.
