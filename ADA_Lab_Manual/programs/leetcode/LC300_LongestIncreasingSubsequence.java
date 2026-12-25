import java.util.Arrays;

public class LC300_LongestIncreasingSubsequence {

    static int lengthOfLIS(int[] nums) {
        int n = nums.length;
        int[] dp = new int[n];
        Arrays.fill(dp, 1);
        int maxLen = 1;

        for (int i = 1; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i]) {
                    dp[i] = Math.max(dp[i], dp[j] + 1);
                }
            }
            maxLen = Math.max(maxLen, dp[i]);
        }
        return maxLen;
    }

    public static void main(String[] args) {
        int[] a1 = {10, 9, 2, 5, 3, 7, 101, 18};
        System.out.println("Input: " + Arrays.toString(a1));
        System.out.println("Length of LIS: " + lengthOfLIS(a1));

        int[] a2 = {0, 1, 0, 3, 2, 3};
        System.out.println("Input: " + Arrays.toString(a2));
        System.out.println("Length of LIS: " + lengthOfLIS(a2));
    }
}
