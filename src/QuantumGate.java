public class QuantumGate {

    private static final double S =
            1.0 / Math.sqrt(2);

    public static final Complex[][] X = {
        {new Complex(0, 0), new Complex(1, 0)},
        {new Complex(1, 0), new Complex(0, 0)}
    };

    public static final Complex[][] H = {
        {new Complex(S, 0), new Complex(S, 0)},
        {new Complex(S, 0), new Complex(-S, 0)}
    };

    public static final Complex[][] Z = {
        {new Complex(1, 0), new Complex(0, 0)},
        {new Complex(0, 0), new Complex(-1, 0)}
    };

    public static Complex[] apply(
            Complex[][] gate,
            Complex[] state) {

        if (gate.length != 2 ||
            gate[0].length != 2 ||
            gate[1].length != 2 ||
            state.length != 2) {

            throw new IllegalArgumentException(
                "Expected a 2x2 gate and 2-element state"
            );
        }

        Complex[] result = new Complex[2];

        for (int i = 0; i < 2; i++) {

            result[i] = new Complex(0, 0);

            for (int j = 0; j < 2; j++) {

                result[i] = result[i].add(
                    gate[i][j].multiply(state[j])
                );
            }
        }

        return result;
    }
}