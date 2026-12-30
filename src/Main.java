import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);
        QuantumCircuit circuit = new QuantumCircuit();
        Qubit currentQubit = null;

        boolean running = true;

        while (running) {

            System.out.println("\n====================================");
            System.out.println("      QUANTUM CIRCUIT SIMULATOR");
            System.out.println("====================================");

            System.out.println("1. Add Quantum Gate");
            System.out.println("2. Display Circuit");
            System.out.println("3. Execute Circuit");
            System.out.println("4. Measure Qubit");
            System.out.println("5. Reset Circuit");
            System.out.println("6. Exit");

            System.out.print("\nEnter your choice: ");

            String input = scanner.nextLine().trim();

            switch (input) {

                case "1":

                    System.out.println("\nAvailable Gates:");
                    System.out.println("1. X Gate");
                    System.out.println("2. H Gate");
                    System.out.println("3. Z Gate");

                    System.out.print("Select Gate: ");

                    String gateChoice = scanner.nextLine().trim();

                    switch (gateChoice) {

                        case "1":
                            circuit.addGate(QuantumCircuit.Gate.X);
                            System.out.println("X Gate Added!");
                            currentQubit = null;
                            break;

                        case "2":
                            circuit.addGate(QuantumCircuit.Gate.H);
                            System.out.println("H Gate Added!");
                            currentQubit = null;
                            break;

                        case "3":
                            circuit.addGate(QuantumCircuit.Gate.Z);
                            System.out.println("Z Gate Added!");
                            currentQubit = null;
                            break;

                        default:
                            System.out.println("Invalid Gate!");
                    }

                    break;

                case "2":
                    circuit.displayCircuit();
                    break;

                case "3":

                    currentQubit = circuit.execute();

                    System.out.println("\nFinal Quantum State:");
                    currentQubit.displayState();

                    System.out.println("\nFinal Probabilities:");
                    currentQubit.displayProbabilities();

                    break;

                case "4":

                    if (currentQubit == null) {

                        System.out.println(
                            "Please execute the circuit first!"
                        );

                    } else {

                        int result = currentQubit.measure();

                        System.out.println(
                            "Measurement Result: " + result
                        );

                        currentQubit.displayState();
                    }

                    break;

                case "5":

                    circuit = new QuantumCircuit();
                    currentQubit = null;

                    System.out.println("Circuit Reset Successfully!");

                    break;

                case "6":

                    running = false;
                    System.out.println("Exiting Simulator...");
                    break;

                default:

                    System.out.println("Invalid Choice! Try Again.");
            }
        }

        scanner.close();
    }
}