import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Exp12_SubsetSumBacktracking {

    static int count = 0;

    static void findSubsets(int[] set, int idx, int currentSum, int target,
                            int remainingSum, List<Integer> chosen) {
        if (currentSum == target) {
            count++;
            System.out.println("Subset " + count + ": " + chosen);
            return;
        }

        // Pruning: stop if index out of range, sum exceeded, or even taking everything left falls short
        if (idx == set.length || currentSum > target || currentSum + remainingSum < target) {
            return;
        }

        // Include set[idx]
        chosen.add(set[idx]);
        findSubsets(set, idx + 1, currentSum + set[idx], target, remainingSum - set[idx], chosen);
        chosen.remove(chosen.size() - 1); // backtrack

        // Exclude set[idx]
        findSubsets(set, idx + 1, currentSum, target, remainingSum - set[idx], chosen);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number of elements: ");
        int n = sc.nextInt();
        int[] set = new int[n];
        int totalSum = 0;

        System.out.println("Enter positive integers:");
        for (int i = 0; i < n; i++) {
            set[i] = sc.nextInt();
            totalSum += set[i];
        }

        System.out.print("Enter target sum: ");
        int target = sc.nextInt();

        System.out.println("\nSubsets summing to " + target + ":");
        findSubsets(set, 0, 0, target, totalSum, new ArrayList<>());

        if (count == 0) {
            System.out.println("No subset found with sum " + target + ".");
        } else {
            System.out.println("Total subsets found: " + count);
        }

        sc.close();
    }
}
