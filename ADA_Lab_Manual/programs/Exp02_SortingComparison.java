import java.util.Arrays;
import java.util.Random;

public class Exp02_SortingComparison {

    static long bubbleSort(int[] arr) {
        int n = arr.length;
        long comps = 0;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < n - i - 1; j++) {
                comps++;
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    swapped = true;
                }
            }
            if (!swapped) {
                break;
            }
        }
        return comps;
    }

    static long insertionSort(int[] arr) {
        int n = arr.length;
        long comps = 0;
        for (int i = 1; i < n; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= 0) {
                comps++;
                if (arr[j] > key) {
                    arr[j + 1] = arr[j];
                    j--;
                } else {
                    break;
                }
            }
            arr[j + 1] = key;
        }
        return comps;
    }

    static long selectionSort(int[] arr) {
        int n = arr.length;
        long comps = 0;
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < n; j++) {
                comps++;
                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }
            if (minIdx != i) {
                int temp = arr[i];
                arr[i] = arr[minIdx];
                arr[minIdx] = temp;
            }
        }
        return comps;
    }

    static int[] randomArray(int n, Random rand) {
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = rand.nextInt(100000);
        }
        return a;
    }

    static int[] sortedArray(int n) {
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = i;
        }
        return a;
    }

    static int[] reverseArray(int n) {
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = n - i;
        }
        return a;
    }

    public static void main(String[] args) {
        int[] sizes = {200, 500, 1000, 2000, 4000, 6000};
        Random rand = new Random(123);

        // Warm-up JVM so timings are steadier
        for (int w = 0; w < 5; w++) {
            int[] warm = randomArray(1000, rand);
            bubbleSort(Arrays.copyOf(warm, warm.length));
            insertionSort(Arrays.copyOf(warm, warm.length));
            selectionSort(Arrays.copyOf(warm, warm.length));
        }

        System.out.println("=== Empirical Time Comparison (Average Case - Random Input) ===");
        System.out.printf("%-6s | %-10s %-10s | %-10s %-10s | %-10s %-10s%n",
                "n", "Bubble(ms)", "BubComp", "Insert(ms)", "InsComp", "Select(ms)", "SelComp");
        System.out.println("---------------------------------------------------------------------------------");

        for (int n : sizes) {
            int[] base = randomArray(n, rand);

            int[] a1 = Arrays.copyOf(base, n);
            long t1 = System.nanoTime();
            long bc = bubbleSort(a1);
            double bt = (System.nanoTime() - t1) / 1e6;

            int[] a2 = Arrays.copyOf(base, n);
            long t2 = System.nanoTime();
            long ic = insertionSort(a2);
            double it = (System.nanoTime() - t2) / 1e6;

            int[] a3 = Arrays.copyOf(base, n);
            long t3 = System.nanoTime();
            long sc = selectionSort(a3);
            double st = (System.nanoTime() - t3) / 1e6;

            System.out.printf("%-6d | %-10.3f %-10d | %-10.3f %-10d | %-10.3f %-10d%n",
                    n, bt, bc, it, ic, st, sc);
        }

        System.out.println("\n=== Best Case vs Worst Case (Time in ms) ===");
        System.out.printf("%-6s | %-9s %-9s %-9s | %-9s %-9s %-9s%n",
                "n", "Bub-Best", "Ins-Best", "Sel-Best", "Bub-Worst", "Ins-Worst", "Sel-Worst");
        System.out.println("--------------------------------------------------------------------------");

        for (int n : sizes) {
            int[] best = sortedArray(n);
            int[] worst = reverseArray(n);

            long t = System.nanoTime();
            bubbleSort(Arrays.copyOf(best, n));
            double bb = (System.nanoTime() - t) / 1e6;

            t = System.nanoTime();
            insertionSort(Arrays.copyOf(best, n));
            double ib = (System.nanoTime() - t) / 1e6;

            t = System.nanoTime();
            selectionSort(Arrays.copyOf(best, n));
            double sb = (System.nanoTime() - t) / 1e6;

            t = System.nanoTime();
            bubbleSort(Arrays.copyOf(worst, n));
            double bw = (System.nanoTime() - t) / 1e6;

            t = System.nanoTime();
            insertionSort(Arrays.copyOf(worst, n));
            double iw = (System.nanoTime() - t) / 1e6;

            t = System.nanoTime();
            selectionSort(Arrays.copyOf(worst, n));
            double sw = (System.nanoTime() - t) / 1e6;

            System.out.printf("%-6d | %-9.3f %-9.3f %-9.3f | %-9.3f %-9.3f %-9.3f%n",
                    n, bb, ib, sb, bw, iw, sw);
        }

        System.out.println("\nTheoretical Complexity Summary:");
        System.out.println("Bubble Sort    : Best O(n) [with flag], Avg O(n^2), Worst O(n^2), Space O(1)");
        System.out.println("Insertion Sort : Best O(n),             Avg O(n^2), Worst O(n^2), Space O(1)");
        System.out.println("Selection Sort : Best O(n^2),           Avg O(n^2), Worst O(n^2), Space O(1)");
    }
}
