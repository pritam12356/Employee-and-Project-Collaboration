import java.util.Scanner;

public class Exp05_BinarySearch {

    static int comparisons;

    static int binarySearch(int[] arr, int target) {
        comparisons = 0;
        int low = 0, high = arr.length - 1;

        while (low <= high) {
            int mid = low + (high - low) / 2;
            comparisons++;
            if (arr[mid] == target) {
                return mid;
            } else if (arr[mid] < target) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return -1;
    }

    static int firstOccurrence(int[] arr, int target) {
        int low = 0, high = arr.length - 1;
        int ans = -1;

        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == target) {
                ans = mid;
                high = mid - 1; // keep looking on the left side
            } else if (arr[mid] < target) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return ans;
    }

    static int lastOccurrence(int[] arr, int target) {
        int low = 0, high = arr.length - 1;
        int ans = -1;

        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == target) {
                ans = mid;
                low = mid + 1; // keep looking on the right side
            } else if (arr[mid] < target) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return ans;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter size of sorted array: ");
        int n = sc.nextInt();
        int[] arr = new int[n];

        System.out.println("Enter " + n + " elements in sorted order:");
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        System.out.print("Enter element to search: ");
        int target = sc.nextInt();

        int idx = binarySearch(arr, target);
        int first = firstOccurrence(arr, target);
        int last = lastOccurrence(arr, target);

        System.out.println("\n--- Search Results ---");
        if (idx == -1) {
            System.out.println(target + " is not present in the array.");
            System.out.println("Comparisons made: " + comparisons);
        } else {
            System.out.println("Standard Binary Search index : " + idx + " (comparisons: " + comparisons + ")");
            System.out.println("First occurrence index       : " + first);
            System.out.println("Last occurrence index        : " + last);
            System.out.println("Total occurrences            : " + (last - first + 1));
        }

        sc.close();
    }
}
