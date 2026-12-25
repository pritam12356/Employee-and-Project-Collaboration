import java.util.Scanner;

public class Exp09_EditDistance {

    static int editDistance(String s1, String s2) {
        int m = s1.length();
        int n = s2.length();
        int[][] dp = new int[m + 1][n + 1];

        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    int insert = dp[i][j - 1];
                    int delete = dp[i - 1][j];
                    int replace = dp[i - 1][j - 1];
                    dp[i][j] = 1 + Math.min(insert, Math.min(delete, replace));
                }
            }
        }

        // Print DP table
        System.out.println("\nDP Table:");
        System.out.print("      #");
        for (int j = 0; j < n; j++) {
            System.out.printf("%4c", s2.charAt(j));
        }
        System.out.println();

        for (int i = 0; i <= m; i++) {
            char label = (i == 0) ? '#' : s1.charAt(i - 1);
            System.out.printf("%3c", label);
            for (int j = 0; j <= n; j++) {
                System.out.printf("%4d", dp[i][j]);
            }
            System.out.println();
        }

        return dp[m][n];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter first string: ");
        String s1 = sc.nextLine().trim();

        System.out.print("Enter second string: ");
        String s2 = sc.nextLine().trim();

        int dist = editDistance(s1, s2);
        System.out.println("\nMinimum Edit Distance (Levenshtein Distance) between \""
                + s1 + "\" and \"" + s2 + "\" = " + dist);

        sc.close();
    }
}
