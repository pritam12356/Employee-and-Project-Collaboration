import java.util.Arrays;
import java.util.Random;

public class Exp04_MergeQuickSort {

    static long mergeComps;
    static long quickComps;

    static void mergeSort(int[] arr, int left, int right) {
        if (left < right) {
            int mid = left + (right - left) / 2;
            mergeSort(arr, left, mid);
            mergeSort(arr, mid + 1, right);
            merge(arr, left, mid, right);
        }
    }

    static void merge(int[] arr, int left, int mid, int right) {
        int n1 = mid - left + 1;
        int n2 = right - mid;

        int[] L = new int[n1];
        int[] R = new int[n2];

        for (int i = 0; i < n1; i++) L[i] = arr[left + i];
        for (int j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];

        int i = 0, j = 0, k = left;
        while (i < n1 && j < n2) {
            mergeComps++;
            if (L[i] <= R[j]) {
                arr[k++] = L[i++];
            } else {
                arr[k++] = R[j++];
            }
        }
        while (i < n1) arr[k++] = L[i++];
        while (j < n2) arr[k++] = R[j++];
    }

    // Quick Sort with middle-element pivot to avoid worst-case stack overflow on sorted arrays
    static void quickSortMid(int[] arr, int low, int high) {
        if (low < high) {
            int p = partitionMid(arr, low, high);
            quickSortMid(arr, low, p);
            quickSortMid(arr, p + 1, high);
        }
    }

    static int partitionMid(int[] arr, int low, int high) {
        int pivot = arr[low + (high - low) / 2];
        int i = low - 1;
        int j = high + 1;
        while (true) {
            do {
                i++;
                quickComps++;
            } while (arr[i] < pivot);
            do {
                j--;
                quickComps++;
            } while (arr[j] > pivot);
            if (i >= j) return j;
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }

    // Lomuto partition (last element pivot) used for small sorted input to show worst-case O(n^2)
    static void quickSortLast(int[] arr, int low, int high) {
        if (low < high) {
            int pi = partitionLast(arr, low, high);
            quickSortLast(arr, low, pi - 1);
            quickSortLast(arr, pi + 1, high);
        }
    }

    static int partitionLast(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        for (int j = low; j < high; j++) {
            quickComps++;
            if (arr[j] <= pivot) {
                i++;
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
        int temp = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = temp;
        return i + 1;
    }

    static int[] randomArray(int n, Random rand) {
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = rand.nextInt(1000000);
        return a;
    }

    static int[] sortedArray(int n) {
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = i;
        return a;
    }

    public static void main(String[] args) {
        Random rand = new Random(77);

        // Quick demo on small sample
        int[] demo = {38, 27, 43, 3, 9, 82, 10};
        int[] d1 = Arrays.copyOf(demo, demo.length);
        int[] d2 = Arrays.copyOf(demo, demo.length);
        mergeSort(d1, 0, d1.length - 1);
        quickSortMid(d2, 0, d2.length - 1);
        System.out.println("Sample Input : " + Arrays.toString(demo));
        System.out.println("Merge Sort   : " + Arrays.toString(d1));
        System.out.println("Quick Sort   : " + Arrays.toString(d2));

        // Warm-up
        for (int w = 0; w < 5; w++) {
            int[] warm = randomArray(2000, rand);
            mergeSort(Arrays.copyOf(warm, warm.length), 0, warm.length - 1);
            quickSortMid(Arrays.copyOf(warm, warm.length), 0, warm.length - 1);
        }

        int[] sizes = {1000, 2000, 5000, 10000, 20000, 50000};
        System.out.println("\n=== Random Input (Average Case) ===");
        System.out.printf("%-8s | %-11s %-12s | %-11s %-12s%n",
                "n", "Merge(ms)", "MergeComp", "Quick(ms)", "QuickComp");
        System.out.println("-----------------------------------------------------------------");

        for (int n : sizes) {
            int[] base = randomArray(n, rand);

            int[] a1 = Arrays.copyOf(base, n);
            mergeComps = 0;
            long t1 = System.nanoTime();
            mergeSort(a1, 0, n - 1);
            double mt = (System.nanoTime() - t1) / 1e6;

            int[] a2 = Arrays.copyOf(base, n);
            quickComps = 0;
            long t2 = System.nanoTime();
            quickSortMid(a2, 0, n - 1);
            double qt = (System.nanoTime() - t2) / 1e6;

            System.out.printf("%-8d | %-11.3f %-12d | %-11.3f %-12d%n",
                    n, mt, mergeComps, qt, quickComps);
        }

        int[] smallSizes = {500, 1000, 2000, 3000};
        System.out.println("\n=== Sorted Input (Merge Sort vs Last-Pivot Quick Sort Worst Case) ===");
        System.out.printf("%-8s | %-11s %-12s | %-11s %-12s%n",
                "n", "Merge(ms)", "MergeComp", "Quick(ms)", "QuickComp");
        System.out.println("-----------------------------------------------------------------");

        for (int n : smallSizes) {
            int[] base = sortedArray(n);

            int[] a1 = Arrays.copyOf(base, n);
            mergeComps = 0;
            long t1 = System.nanoTime();
            mergeSort(a1, 0, n - 1);
            double mt = (System.nanoTime() - t1) / 1e6;

            int[] a2 = Arrays.copyOf(base, n);
            quickComps = 0;
            long t2 = System.nanoTime();
            quickSortLast(a2, 0, n - 1);
            double qt = (System.nanoTime() - t2) / 1e6;

            System.out.printf("%-8d | %-11.3f %-12d | %-11.3f %-12d%n",
                    n, mt, mergeComps, qt, quickComps);
        }
    }
}
