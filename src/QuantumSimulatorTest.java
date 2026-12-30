public class QuantumSimulatorTest {

    private static final double EPSILON = 1e-9;

    private static int passed = 0;
    private static int failed = 0;

    // Compare floating-point values
    public static void check(
            String testName,
            double actual,
            double expected) {

        if (Double.isFinite(actual)
                && Math.abs(actual - expected) < EPSILON) {

            System.out.println("PASS: " + testName);
            passed++;

        } else {

            System.out.println("FAIL: " + testName);
            System.out.println(
                "Expected: " + expected
                + ", Actual: " + actual
            );

            failed++;
        }
    }

    // Test Pauli-X gate
    public static void testXGate() {

        Qubit q = new Qubit();

        q.applyX();

        check(
            "X|0> = |1>",
            q.probabilityOne(),
            1.0
        );
    }

    // Test X applied twice
    public static void testXTwice() {

        Qubit q = new Qubit();

        q.applyX();
        q.applyX();

        check(
            "X twice returns |0>",
            q.probabilityZero(),
            1.0
        );
    }

    // Test Hadamard gate
    public static void testHadamard() {

        Qubit q = new Qubit();

        q.applyH();

        check(
            "H gives P(0)=0.5",
            q.probabilityZero(),
            0.5
        );

        check(
            "H gives P(1)=0.5",
            q.probabilityOne(),
            0.5
        );
    }

    // Test Hadamard applied twice
    public static void testHadamardTwice() {

        Qubit q = new Qubit();

        q.applyH();
        q.applyH();

        check(
            "H twice returns |0>",
            q.probabilityZero(),
            1.0
        );
    }

    // Test Pauli-Z gate
    public static void testZGate() {

        Qubit q = new Qubit();

        q.applyH();
        q.applyZ();

        check(
            "Z preserves P(0)",
            q.probabilityZero(),
            0.5
        );

        check(
            "Z preserves P(1)",
            q.probabilityOne(),
            0.5
        );
    }

    // Test quantum interference
    public static void testInterference() {

        Qubit q = new Qubit();

        q.applyH();
        q.applyZ();
        q.applyH();

        check(
            "H-Z-H produces |1>",
            q.probabilityOne(),
            1.0
        );
    }

    // Test normalization
    public static void testNormalization() {

        Qubit q = new Qubit();

        q.applyH();
        q.applyZ();

        double total =
                q.probabilityZero()
                + q.probabilityOne();

        check(
            "Single-qubit normalization",
            total,
            1.0
        );
    }

    // Test measurement collapse
    public static void testMeasurement() {

        Qubit q = new Qubit();

        q.applyH();

        int result = q.measure();

        check(
            "Measurement collapse",
            result == 0
                ? q.probabilityZero()
                : q.probabilityOne(),
            1.0
        );

        int secondResult = q.measure();

        check(
            "Repeated measurement",
            secondResult,
            result
        );
    }

    // Test Bell state
    public static void testBellState() {

        QuantumState state = new QuantumState();

        state.applyHFirstQubit();
        state.applyCNOT();

        System.out.println("\nBell State Probabilities:");
        state.displayProbabilities();

        check(
            "Bell-state normalization",
            state.totalProbability(),
            1.0
        );
    }

    public static void main(String[] args) {

        System.out.println(
            "=== QUANTUM SIMULATOR TESTS ==="
        );

        testXGate();
        testXTwice();
        testHadamard();
        testHadamardTwice();
        testZGate();
        testInterference();
        testNormalization();
        testMeasurement();
        testBellState();

        System.out.println("\n=== TEST SUMMARY ===");

        System.out.println("Passed: " + passed);
        System.out.println("Failed: " + failed);

        if (failed == 0) {

            System.out.println(
                "ALL TESTS PASSED!"
            );

        } else {

            throw new AssertionError(
                failed + " tests failed"
            );
        }
    }
}