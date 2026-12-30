public class BellStateTest {

    public static void main(String[] args) {

        QuantumState state = new QuantumState();

        System.out.println("=== INITIAL STATE ===");

        state.displayState();
        state.displayProbabilities();

        System.out.println("\n=== APPLY H TO FIRST QUBIT ===");

        state.applyHFirstQubit();

        state.displayState();
        state.displayProbabilities();

        System.out.println("\n=== APPLY CNOT ===");

        state.applyCNOT();

        state.displayState();
        state.displayProbabilities();
    }
}