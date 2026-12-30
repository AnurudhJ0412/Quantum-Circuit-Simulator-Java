public class QuantumState {

    private Complex[] amplitudes;

    // Constructor: Initialize |00>
    public QuantumState() {

        amplitudes = new Complex[4];

        for (int i = 0; i < 4; i++) {
            amplitudes[i] = new Complex(0, 0);
        }

        amplitudes[0] = new Complex(1, 0);
    }

    // Apply H to the first qubit
    public void applyHFirstQubit() {

        double factor = 1.0 / Math.sqrt(2);

        for (int i = 0; i < 2; i++) {

            Complex a = amplitudes[i];
            Complex b = amplitudes[i + 2];

            amplitudes[i] =
                a.add(b).scale(factor);

            amplitudes[i + 2] =
                a.subtract(b).scale(factor);
        }
    }

    // Display state amplitudes
    public void displayState() {

        String[] states = {
            "|00>", "|01>", "|10>", "|11>"
        };

        for (int i = 0; i < 4; i++) {

            System.out.println(
                states[i] + ": " + amplitudes[i]
            );
        }
    }

    // Display measurement probabilities
    public void displayProbabilities() {

        String[] states = {
            "00", "01", "10", "11"
        };

        for (int i = 0; i < 4; i++) {

            System.out.printf(
                "P(%s): %.2f%%%n",
                states[i],
                amplitudes[i].magnitudeSquared() * 100
            );
        }
    }
    public void applyCNOT() {

        Complex temp = amplitudes[2];

        amplitudes[2] = amplitudes[3];

        amplitudes[3] = temp;
    }
    public double totalProbability() {

        double total = 0.0;

        for (Complex amplitude : amplitudes) {

            total += amplitude.magnitudeSquared();
        }

        return total;
    }

}