public class Qubit {

    private Complex alpha;
    private Complex beta;

    // Constructor: initialize |0>
    public Qubit() {
        reset();
    }

    // Reset qubit to |0>
    public void reset() {
        alpha = new Complex(1, 0);
        beta = new Complex(0, 0);
    }

    // Create equal superposition
    public void createSuperposition() {
        reset();
        applyH();
    }

    // Probability of measuring 0
    public double probabilityZero() {
        return alpha.magnitudeSquared();
    }

    // Probability of measuring 1
    public double probabilityOne() {
        return beta.magnitudeSquared();
    }

    // Apply a 2x2 quantum gate
    private void applyGate(Complex[][] gate) {

        Complex[] state = {alpha, beta};

        Complex[] result = QuantumGate.apply(
            gate, state
        );

        alpha = result[0];
        beta = result[1];
    }

    // Pauli-X Gate
    public void applyX() {
        applyGate(QuantumGate.X);
    }

    // Hadamard Gate
    public void applyH() {
        applyGate(QuantumGate.H);
    }

    // Pauli-Z Gate
    public void applyZ() {
        applyGate(QuantumGate.Z);
    }

    // Measure and collapse state
    public int measure() {

        int result = Measurement.measure(
            probabilityZero()
        );

        if (result == 0) {

            alpha = new Complex(1, 0);
            beta = new Complex(0, 0);

        } else {

            alpha = new Complex(0, 0);
            beta = new Complex(1, 0);
        }

        return result;
    }

    // Display quantum state
    public void displayState() {

        System.out.println(
            "Quantum State: (" + alpha +
            ")|0> + (" + beta + ")|1>"
        );
    }

    // Display measurement probabilities
    public void displayProbabilities() {

        System.out.printf(
            "P(0): %.2f%%%n",
            probabilityZero() * 100
        );

        System.out.printf(
            "P(1): %.2f%%%n",
            probabilityOne() * 100
        );
    }
}