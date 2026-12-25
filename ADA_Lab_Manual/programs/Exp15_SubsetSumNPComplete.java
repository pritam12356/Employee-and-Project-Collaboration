import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Exp15_SubsetSumNPComplete {

    // Polynomial-time verifier O(n): checks if a given subset certificate sums to target
    static boolean verifyCertificate(List<Integer> certificate, int target) {
        int sum = 0;
        for (int num : certificate) {
            sum += num;
        }
        return sum == target;
    }

    // Brute-force decision + search over all 2^n subsets (demonstrates exponential search)
    static void solveSubsetSum(int[] set, int target) {
        int n = set.length;
        long totalSubsets = 1L << n; // 2^n
        long checked = 0;
        boolean found = false;
        List<Integer> solution = new ArrayList<>();

        long start = System.nanoTime();
        for (int mask = 0; mask < totalSubsets; mask++) {
            checked++;
            List<Integer> current = new ArrayList<>();
            for (int i = 0; i < n; i++) {
                if ((mask & (1 << i)) != 0) {
                    current.add(set[i]);
                }
            }
            if (verifyCertificate(current, target)) {
                found = true;
                solution = current;
                break;
            }
        }
        double timeMs = (System.nanoTime() - start) / 1e6;

        System.out.println("\n--- NP-Complete Demonstration ---");
        System.out.println("Total possible subsets (2^n) : " + totalSubsets);
        System.out.println("Subsets checked              : " + checked);
        System.out.printf("Decision search time         : %.4f ms%n", timeMs);

        if (found) {
            System.out.println("Answer: YES, a subset exists.");
            System.out.println("Witness / Certificate        : " + solution);

            long vStart = System.nanoTime();
            boolean valid = verifyCertificate(solution, target);
            double vUs = (System.nanoTime() - vStart) / 1e3;
            System.out.printf("Certificate verified in O(n) : %s (%.2f us)%n", valid, vUs);
        } else {
            System.out.println("Answer: NO subset sums to " + target + ".");
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number of elements (keep n <= 22 for quick demo): ");
        int n = sc.nextInt();
        int[] set = new int[n];

        System.out.println("Enter integers (positive or negative allowed):");
        for (int i = 0; i < n; i++) {
            set[i] = sc.nextInt();
        }

        System.out.print("Enter target sum: ");
        int target = sc.nextInt();

        solveSubsetSum(set, target);
        sc.close();
    }
}
