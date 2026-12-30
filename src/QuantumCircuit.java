import java.util.ArrayList;

public class QuantumCircuit {

    // Supported quantum gates
    public enum Gate {
        X, H, Z
    }

    // Store gates in execution order
    private final ArrayList<Gate> gates;

    // Constructor
    public QuantumCircuit() {
        gates = new ArrayList<>();
    }

    // Add a gate
    public void addGate(Gate gate) {

        if (gate == null) {
            throw new IllegalArgumentException(
                "Gate cannot be null"
            );
        }

        gates.add(gate);
    }

    // Display the circuit
    public void displayCircuit() {

        System.out.println(
            "\n=== QUANTUM CIRCUIT ==="
        );

        System.out.print("|0>");

        if (gates.isEmpty()) {

            System.out.println(
                " -> No gates added"
            );

            return;
        }

        for (Gate gate : gates) {

            System.out.print(
                " -> " + gate
            );
        }

        System.out.println(" -> Measure");
    }

    // Execute all stored gates
    public Qubit execute() {

        Qubit qubit = new Qubit();

        System.out.println(
            "\n=== CIRCUIT EXECUTION ==="
        );

        System.out.println("Initial State:");
        qubit.displayState();

        for (Gate gate : gates) {

            switch (gate) {

                case X:
                    qubit.applyX();
                    break;

                case H:
                    qubit.applyH();
                    break;

                case Z:
                    qubit.applyZ();
                    break;
            }

            System.out.println(
                "\nAfter " + gate + " Gate:"
            );

            qubit.displayState();
            qubit.displayProbabilities();
        }

        return qubit;
    }

    // Remove all gates
    public void clearCircuit() {
        gates.clear();
    }

    // Return number of gates
    public int getGateCount() {
        return gates.size();
    }
}