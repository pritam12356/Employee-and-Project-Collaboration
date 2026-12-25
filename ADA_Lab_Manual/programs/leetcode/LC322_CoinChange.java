import java.util.Arrays;

public class LC322_CoinChange {

    static int coinChange(int[] coins, int amount) {
        int INF = amount + 1;
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, INF);
        dp[0] = 0;

        for (int a = 1; a <= amount; a++) {
            for (int coin : coins) {
                if (coin <= a) {
                    dp[a] = Math.min(dp[a], 1 + dp[a - coin]);
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }

    public static void main(String[] args) {
        int[] coins = {1, 2, 5};
        int amount = 11;
        System.out.println("Coins: " + Arrays.toString(coins) + ", Amount: " + amount);
        System.out.println("Minimum coins required: " + coinChange(coins, amount));

        int[] coins2 = {2};
        System.out.println("Coins: " + Arrays.toString(coins2) + ", Amount: 3");
        System.out.println("Minimum coins required: " + coinChange(coins2, 3));
    }
}
