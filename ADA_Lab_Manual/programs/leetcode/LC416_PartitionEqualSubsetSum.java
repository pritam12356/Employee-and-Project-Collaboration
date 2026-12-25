import java.util.Arrays;

public class LC416_PartitionEqualSubsetSum {

    static boolean canPartition(int[] nums) {
        int total = 0;
        for (int num : nums) total += num;
        if (total % 2 != 0) return false;

        int target = total / 2;
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;

        for (int num : nums) {
            for (int s = target; s >= num; s--) {
                dp[s] = dp[s] || dp[s - num];
            }
        }
        return dp[target];
    }

    public static void main(String[] args) {
        int[] a1 = {1, 5, 11, 5};
        System.out.println("Input: " + Arrays.toString(a1));
        System.out.println("Can partition into equal subsets? " + canPartition(a1));

        int[] a2 = {1, 2, 3, 5};
        System.out.println("Input: " + Arrays.toString(a2));
        System.out.println("Can partition into equal subsets? " + canPartition(a2));
    }
}
