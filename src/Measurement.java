import java.security.SecureRandom;

public class Measurement {

    private static final SecureRandom random =
            new SecureRandom();

    public static int measure(double probabilityZero) {

        double randomValue = random.nextDouble();

        if (randomValue < probabilityZero) {
            return 0;
        } else {
            return 1;
        }
    }
}