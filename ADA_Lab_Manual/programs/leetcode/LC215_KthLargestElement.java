import java.util.Arrays;

public class LC215_KthLargestElement {

    static int findKthLargest(int[] nums, int k) {
        int targetIdx = nums.length - k;
        return quickSelect(nums, 0, nums.length - 1, targetIdx);
    }

    static int quickSelect(int[] nums, int low, int high, int targetIdx) {
        if (low == high) return nums[low];
        int p = partition(nums, low, high);
        if (p == targetIdx) return nums[p];
        if (targetIdx < p) return quickSelect(nums, low, p - 1, targetIdx);
        return quickSelect(nums, p + 1, high, targetIdx);
    }

    static int partition(int[] nums, int low, int high) {
        int mid = low + (high - low) / 2;
        swap(nums, mid, high); // pick middle element as pivot
        int pivot = nums[high];
        int i = low;
        for (int j = low; j < high; j++) {
            if (nums[j] <= pivot) {
                swap(nums, i, j);
                i++;
            }
        }
        swap(nums, i, high);
        return i;
    }

    static void swap(int[] a, int i, int j) {
        int tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
    }

    public static void main(String[] args) {
        int[] a1 = {3, 2, 1, 5, 6, 4};
        System.out.println("Input: " + Arrays.toString(a1) + ", k = 2");
        System.out.println("2nd largest element: " + findKthLargest(a1, 2));

        int[] a2 = {3, 2, 3, 1, 2, 4, 5, 5, 6};
        System.out.println("Input: " + Arrays.toString(a2) + ", k = 4");
        System.out.println("4th largest element: " + findKthLargest(a2, 4));
    }
}
