import java.util.Arrays;

public class LC055_JumpGame {

    static boolean canJump(int[] nums) {
        int maxReach = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > maxReach) return false;
            maxReach = Math.max(maxReach, i + nums[i]);
            if (maxReach >= nums.length - 1) return true;
        }
        return true;
    }

    public static void main(String[] args) {
        int[] a1 = {2, 3, 1, 1, 4};
        System.out.println("Input: " + Arrays.toString(a1) + " -> Can reach end: " + canJump(a1));

        int[] a2 = {3, 2, 1, 0, 4};
        System.out.println("Input: " + Arrays.toString(a2) + " -> Can reach end: " + canJump(a2));
    }
}
