import java.util.Random;
import java.util.Scanner;

public class Exp01_InsertionSort {

    static long comparisons;
    static long shifts;

    static void insertionSort(int[] arr, int n) {
        comparisons = 0;
        shifts = 0;

        for (int i = 1; i < n; i++) {
            int key = arr[i];
            int j = i - 1;

            while (j >= 0) {
                comparisons++;
                if (arr[j] > key) {
                    arr[j + 1] = arr[j];
                    shifts++;
                    j--;
                } else {
                    break;
                }
            }
            arr[j + 1] = key;
        }
    }

    static void printArray(int[] arr) {
        for (int val : arr) {
            System.out.print(val + " ");
        }
        System.out.println();
    }

    static int[] makeBestCase(int n) {
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = i + 1;
        }
        return arr;
    }

    static int[] makeWorstCase(int n) {
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = n - i;
        }
        return arr;
    }

    static int[] makeAverageCase(int n, Random rand) {
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = rand.nextInt(n * 5);
        }
        return arr;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number of elements: ");
        int n = sc.nextInt();
        int[] arr = new int[n];

        System.out.println("Enter elements one by one:");
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        System.out.print("Original array: ");
        printArray(arr);

        insertionSort(arr, n);

        System.out.print("Sorted array:   ");
        printArray(arr);
        System.out.println("Comparisons made: " + comparisons);
        System.out.println("Shifts (swaps) made: " + shifts);

        // Empirical analysis across small input sizes (matching lab table)
        System.out.println("\n--- Best / Average / Worst Case Analysis ---");
        System.out.printf("%-6s | %-10s %-8s | %-10s %-8s | %-10s %-8s%n",
                "n", "BestComp", "BestShft", "AvgComp", "AvgShft", "WorstComp", "WorstShft");
        System.out.println("-------------------------------------------------------------------------");

        int[] sizes = {10, 20, 30, 40, 50};
        Random rand = new Random(42);

        for (int sz : sizes) {
            int[] best = makeBestCase(sz);
            insertionSort(best, sz);
            long bc = comparisons, bs = shifts;

            long avgCTotal = 0, avgSTotal = 0;
            int trials = 20;
            for (int t = 0; t < trials; t++) {
                int[] avg = makeAverageCase(sz, rand);
                insertionSort(avg, sz);
                avgCTotal += comparisons;
                avgSTotal += shifts;
            }
            long ac = avgCTotal / trials;
            long as = avgSTotal / trials;

            int[] worst = makeWorstCase(sz);
            insertionSort(worst, sz);
            long wc = comparisons, ws = shifts;

            System.out.printf("%-6d | %-10d %-8d | %-10d %-8d | %-10d %-8d%n",
                    sz, bc, bs, ac, as, wc, ws);
        }

        sc.close();
    }
}
