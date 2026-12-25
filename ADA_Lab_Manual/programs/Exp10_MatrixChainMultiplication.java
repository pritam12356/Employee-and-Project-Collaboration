import java.util.Scanner;

public class Exp10_MatrixChainMultiplication {

    static String buildParenthesization(int[][] s, int i, int j) {
        if (i == j) {
            return "A" + i;
        }
        return "(" + buildParenthesization(s, i, s[i][j])
                + " x " + buildParenthesization(s, s[i][j] + 1, j) + ")";
    }

    static void matrixChainOrder(int[] p) {
        int n = p.length - 1; // number of matrices
        int[][] m = new int[n + 1][n + 1];
        int[][] s = new int[n + 1][n + 1];

        for (int len = 2; len <= n; len++) {
            for (int i = 1; i <= n - len + 1; i++) {
                int j = i + len - 1;
                m[i][j] = Integer.MAX_VALUE;

                for (int k = i; k < j; k++) {
                    int cost = m[i][k] + m[k + 1][j] + p[i - 1] * p[k] * p[j];
                    if (cost < m[i][j]) {
                        m[i][j] = cost;
                        s[i][j] = k;
                    }
                }
            }
        }

        System.out.println("\nCost Table m[i][j]:");
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n; j++) {
                if (j < i) System.out.printf("%9s", "-");
                else System.out.printf("%9d", m[i][j]);
            }
            System.out.println();
        }

        System.out.println("\nSplit Table s[i][j]:");
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n; j++) {
                if (j <= i) System.out.printf("%5s", "-");
                else System.out.printf("%5d", s[i][j]);
            }
            System.out.println();
        }

        System.out.println("\nMinimum number of scalar multiplications: " + m[1][n]);
        System.out.println("Optimal Parenthesization: " + buildParenthesization(s, 1, n));
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number of matrices: ");
        int n = sc.nextInt();

        int[] p = new int[n + 1];
        System.out.println("Enter " + (n + 1) + " dimensions (p0 p1 ... pn):");
        for (int i = 0; i <= n; i++) {
            p[i] = sc.nextInt();
        }

        matrixChainOrder(p);
        sc.close();
    }
}
