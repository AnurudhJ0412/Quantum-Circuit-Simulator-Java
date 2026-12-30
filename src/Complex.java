public class Complex {

    private final double real;
    private final double imaginary;

    // Constructor
    public Complex(double real, double imaginary) {

        this.real = real;
        this.imaginary = imaginary;
    }

    // Addition
    public Complex add(Complex other) {

        return new Complex(
            this.real + other.real,
            this.imaginary + other.imaginary
        );
    }

    // Subtraction
    public Complex subtract(Complex other) {

        return new Complex(
            this.real - other.real,
            this.imaginary - other.imaginary
        );
    }

    // Multiplication
    public Complex multiply(Complex other) {

        double newReal =
            this.real * other.real
            - this.imaginary * other.imaginary;

        double newImaginary =
            this.real * other.imaginary
            + this.imaginary * other.real;

        return new Complex(newReal, newImaginary);
    }

    // Complex conjugate
    public Complex conjugate() {

        return new Complex(real, -imaginary);
    }

    // Magnitude squared
    public double magnitudeSquared() {

        return real * real
            + imaginary * imaginary;
    }

    // Display complex number
    @Override
    public String toString() {

        if (imaginary >= 0) {

            return real + " + " + imaginary + "i";

        } else {

            return real + " - " + (-imaginary) + "i";
        }
    }
    public double getReal() {
        return real;
    }

    public double getImaginary() {
        return imaginary;
    }

    public Complex scale(double factor) {
        return new Complex(
            real * factor,
            imaginary * factor
        );
    }
}