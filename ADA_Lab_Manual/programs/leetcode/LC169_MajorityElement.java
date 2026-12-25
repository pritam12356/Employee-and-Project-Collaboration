import java.util.Arrays;

public class LC169_MajorityElement {

    // Divide and Conquer: T(n) = 2T(n/2) + O(n) => O(n log n)
    static int majorityRec(int[] nums, int low, int high) {
        if (low == high) return nums[low];

        int mid = low + (high - low) / 2;
        int leftMaj = majorityRec(nums, low, mid);
        int rightMaj = majorityRec(nums, mid + 1, high);

        if (leftMaj == rightMaj) return leftMaj;

        int leftCount = countInRange(nums, leftMaj, low, high);
        int rightCount = countInRange(nums, rightMaj, low, high);
        return leftCount > rightCount ? leftMaj : rightMaj;
    }

    static int countInRange(int[] nums, int target, int low, int high) {
        int cnt = 0;
        for (int i = low; i <= high; i++) {
            if (nums[i] == target) cnt++;
        }
        return cnt;
    }

    public static void main(String[] args) {
        int[] a1 = {3, 2, 3};
        System.out.println("Input: " + Arrays.toString(a1));
        System.out.println("Majority Element: " + majorityRec(a1, 0, a1.length - 1));

        int[] a2 = {2, 2, 1, 1, 1, 2, 2};
        System.out.println("Input: " + Arrays.toString(a2));
        System.out.println("Majority Element: " + majorityRec(a2, 0, a2.length - 1));
    }
}
