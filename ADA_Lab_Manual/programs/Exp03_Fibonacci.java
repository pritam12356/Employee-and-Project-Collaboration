import java.util.Scanner;

public class Exp03_Fibonacci {

    static long recCalls;

    static long fibIterative(int n) {
        if (n <= 0) return 0;
        if (n == 1) return 1;

        long prev2 = 0, prev1 = 1, curr = 0;
        for (int i = 2; i <= n; i++) {
            curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return curr;
    }

    static long fibRecursive(int n) {
        recCalls++;
        if (n <= 0) return 0;
        if (n == 1) return 1;
        return fibRecursive(n - 1) + fibRecursive(n - 2);
    }

    static void printSeriesIterative(int terms) {
        long a = 0, b = 1;
        for (int i = 0; i < terms; i++) {
            System.out.print(a + " ");
            long next = a + b;
            a = b;
            b = next;
        }
        System.out.println();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of terms for Fibonacci series: ");
        int terms = sc.nextInt();

        if (terms <= 0) {
            System.out.println("Please enter a positive integer.");
            sc.close();
            return;
        }

        System.out.print("Iterative Series : ");
        printSeriesIterative(terms);

        System.out.print("Recursive Series : ");
        for (int i = 0; i < terms; i++) {
            System.out.print(fibRecursive(i) + " ");
        }
        System.out.println();

        // Empirical runtime and call count comparison
        System.out.println("\n--- Iterative vs Recursive Comparison (nth Fibonacci Number) ---");
        System.out.printf("%-5s | %-12s %-14s | %-12s %-14s %-12s%n",
                "n", "Fib(n)", "IterTime(ms)", "RecTime(ms)", "RecCalls", "Ratio(R/I)");
        System.out.println("-------------------------------------------------------------------------------");

        int[] testN = {5, 10, 15, 20, 25, 30, 35, 38};
        for (int n : testN) {
            long t1 = System.nanoTime();
            long ansIter = fibIterative(n);
            double iterMs = (System.nanoTime() - t1) / 1e6;

            recCalls = 0;
            long t2 = System.nanoTime();
            long ansRec = fibRecursive(n);
            double recMs = (System.nanoTime() - t2) / 1e6;

            double ratio = iterMs > 0 ? recMs / iterMs : 0;
            System.out.printf("%-5d | %-12d %-14.5f | %-12.4f %-14d %-12.1f%n",
                    n, ansIter, iterMs, recMs, recCalls, ratio);
            if (ansIter != ansRec) {
                System.out.println("Mismatch detected!");
            }
        }

        sc.close();
    }
}
