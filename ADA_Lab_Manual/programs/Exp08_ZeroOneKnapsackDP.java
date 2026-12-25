import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Scanner;

public class Exp08_ZeroOneKnapsackDP {

    static void solveKnapsack(int[] wt, int[] val, int n, int capacity) {
        int[][] dp = new int[n + 1][capacity + 1];

        // Fill DP table bottom-up
        for (int i = 1; i <= n; i++) {
            for (int w = 0; w <= capacity; w++) {
                if (wt[i - 1] <= w) {
                    int include = val[i - 1] + dp[i - 1][w - wt[i - 1]];
                    int exclude = dp[i - 1][w];
                    dp[i][w] = Math.max(include, exclude);
                } else {
                    dp[i][w] = dp[i - 1][w];
                }
            }
        }

        System.out.println("\nDP Table:");
        System.out.print("i\\w ");
        for (int w = 0; w <= capacity; w++) {
            System.out.printf("%4d", w);
        }
        System.out.println();
        for (int i = 0; i <= n; i++) {
            System.out.printf("%2d: ", i);
            for (int w = 0; w <= capacity; w++) {
                System.out.printf("%4d", dp[i][w]);
            }
            System.out.println();
        }

        // Backtrack to find selected items
        List<Integer> selected = new ArrayList<>();
        int w = capacity;
        for (int i = n; i > 0 && w > 0; i--) {
            if (dp[i][w] != dp[i - 1][w]) {
                selected.add(i); // 1-based item index
                w -= wt[i - 1];
            }
        }
        Collections.reverse(selected);

        System.out.println("\nMaximum Profit: " + dp[n][capacity]);
        System.out.println("Optimal Subset of Items Selected:");
        int totalWeight = 0;
        for (int idx : selected) {
            System.out.println("  Item " + idx + " (weight = " + wt[idx - 1] + ", profit = " + val[idx - 1] + ")");
            totalWeight += wt[idx - 1];
        }
        System.out.println("Total Weight Used: " + totalWeight + " / " + capacity);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number of items: ");
        int n = sc.nextInt();

        int[] wt = new int[n];
        int[] val = new int[n];

        System.out.println("Enter weights of items:");
        for (int i = 0; i < n; i++) wt[i] = sc.nextInt();

        System.out.println("Enter profits of items:");
        for (int i = 0; i < n; i++) val[i] = sc.nextInt();

        System.out.print("Enter knapsack capacity: ");
        int capacity = sc.nextInt();

        solveKnapsack(wt, val, n, capacity);
        sc.close();
    }
}
