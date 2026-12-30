public class ComplexTest {

    public static void main(String[] args) {

        Complex z1 = new Complex(3, 4);
        Complex z2 = new Complex(2, 5);

        System.out.println("=== COMPLEX NUMBER TEST ===");

        System.out.println("Z1 = " + z1);
        System.out.println("Z2 = " + z2);

        System.out.println("\nAddition:");
        System.out.println(z1.add(z2));

        System.out.println("\nSubtraction:");
        System.out.println(z1.subtract(z2));

        System.out.println("\nMultiplication:");
        System.out.println(z1.multiply(z2));

        System.out.println("\nConjugate of Z1:");
        System.out.println(z1.conjugate());

        System.out.println("\nMagnitude Squared of Z1:");
        System.out.println(z1.magnitudeSquared());

        // Quantum amplitude example
        Complex alpha = new Complex(0.5, 0.5);
        Complex beta = new Complex(0.5, -0.5);

        double p0 = alpha.magnitudeSquared();
        double p1 = beta.magnitudeSquared();

        System.out.println("\n=== QUANTUM PROBABILITIES ===");
        System.out.println("P(0): " + p0 * 100 + "%");
        System.out.println("P(1): " + p1 * 100 + "%");
    }
}
