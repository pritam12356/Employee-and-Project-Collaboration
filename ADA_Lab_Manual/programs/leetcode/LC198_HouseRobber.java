import java.util.Arrays;

public class LC198_HouseRobber {

    static int rob(int[] nums) {
        if (nums.length == 0) return 0;
        if (nums.length == 1) return nums[0];

        int prev2 = 0;
        int prev1 = 0;
        for (int money : nums) {
            int curr = Math.max(prev1, prev2 + money);
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }

    public static void main(String[] args) {
        int[] h1 = {1, 2, 3, 1};
        System.out.println("Houses: " + Arrays.toString(h1));
        System.out.println("Maximum amount robbed: " + rob(h1));

        int[] h2 = {2, 7, 9, 3, 1};
        System.out.println("Houses: " + Arrays.toString(h2));
        System.out.println("Maximum amount robbed: " + rob(h2));
    }
}
