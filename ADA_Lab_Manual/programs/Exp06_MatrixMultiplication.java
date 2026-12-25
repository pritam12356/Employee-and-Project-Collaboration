import java.util.Random;

public class Exp06_MatrixMultiplication {

    static int[][] multiplyTraditional(int[][] A, int[][] B) {
        int n = A.length;
        int[][] C = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int k = 0; k < n; k++) {
                for (int j = 0; j < n; j++) {
                    C[i][j] += A[i][k] * B[k][j];
                }
            }
        }
        return C;
    }

    static int[][] add(int[][] A, int[][] B) {
        int n = A.length;
        int[][] C = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                C[i][j] = A[i][j] + B[i][j];
            }
        }
        return C;
    }

    static int[][] subtract(int[][] A, int[][] B) {
        int n = A.length;
        int[][] C = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                C[i][j] = A[i][j] - B[i][j];
            }
        }
        return C;
    }

    // Strassen's algorithm for n x n matrices (n is a power of 2)
    static int[][] strassen(int[][] A, int[][] B) {
        int n = A.length;
        if (n == 1) {
            int[][] C = new int[1][1];
            C[0][0] = A[0][0] * B[0][0];
            return C;
        }

        int k = n / 2;
        int[][] A11 = new int[k][k], A12 = new int[k][k], A21 = new int[k][k], A22 = new int[k][k];
        int[][] B11 = new int[k][k], B12 = new int[k][k], B21 = new int[k][k], B22 = new int[k][k];

        for (int i = 0; i < k; i++) {
            for (int j = 0; j < k; j++) {
                A11[i][j] = A[i][j];
                A12[i][j] = A[i][j + k];
                A21[i][j] = A[i + k][j];
                A22[i][j] = A[i + k][j + k];

                B11[i][j] = B[i][j];
                B12[i][j] = B[i][j + k];
                B21[i][j] = B[i + k][j];
                B22[i][j] = B[i + k][j + k];
            }
        }

        // 7 Strassen products
        int[][] M1 = strassen(add(A11, A22), add(B11, B22));
        int[][] M2 = strassen(add(A21, A22), B11);
        int[][] M3 = strassen(A11, subtract(B12, B22));
        int[][] M4 = strassen(A22, subtract(B21, B11));
        int[][] M5 = strassen(add(A11, A12), B22);
        int[][] M6 = strassen(subtract(A21, A11), add(B11, B12));
        int[][] M7 = strassen(subtract(A12, A22), add(B21, B22));

        int[][] C11 = add(subtract(add(M1, M4), M5), M7);
        int[][] C12 = add(M3, M5);
        int[][] C21 = add(M2, M4);
        int[][] C22 = add(subtract(add(M1, M3), M2), M6);

        int[][] C = new int[n][n];
        for (int i = 0; i < k; i++) {
            for (int j = 0; j < k; j++) {
                C[i][j] = C11[i][j];
                C[i][j + k] = C12[i][j];
                C[i + k][j] = C21[i][j];
                C[i + k][j + k] = C22[i][j];
            }
        }
        return C;
    }

    static int[][] randomMatrix(int n, Random rand) {
        int[][] M = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                M[i][j] = rand.nextInt(10);
            }
        }
        return M;
    }

    static void printMatrix(int[][] M) {
        for (int[] row : M) {
            for (int val : row) {
                System.out.printf("%4d", val);
            }
            System.out.println();
        }
    }

    static boolean areEqual(int[][] A, int[][] B) {
        for (int i = 0; i < A.length; i++) {
            for (int j = 0; j < A.length; j++) {
                if (A[i][j] != B[i][j]) return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        int[][] A = {{1, 2}, {3, 4}};
        int[][] B = {{5, 6}, {7, 8}};

        int[][] trad2 = multiplyTraditional(A, B);
        int[][] stra2 = strassen(A, B);

        System.out.println("Sample 2x2 Multiplication:");
        System.out.println("Matrix A:");
        printMatrix(A);
        System.out.println("Matrix B:");
        printMatrix(B);
        System.out.println("Traditional Result:");
        printMatrix(trad2);
        System.out.println("Strassen Result:");
        printMatrix(stra2);

        Random rand = new Random(15);
        int[] sizes = {2, 4, 8, 16, 32, 64, 128};

        System.out.println("\n=== Performance Comparison (Pure Recursive Strassen vs Traditional) ===");
        System.out.printf("%-6s | %-15s | %-15s | %-8s%n",
                "n", "Traditional(ms)", "Strassen(ms)", "Match");
        System.out.println("------------------------------------------------------");

        for (int n : sizes) {
            int[][] m1 = randomMatrix(n, rand);
            int[][] m2 = randomMatrix(n, rand);

            long t1 = System.nanoTime();
            int[][] r1 = multiplyTraditional(m1, m2);
            double tradMs = (System.nanoTime() - t1) / 1e6;

            long t2 = System.nanoTime();
            int[][] r2 = strassen(m1, m2);
            double straMs = (System.nanoTime() - t2) / 1e6;

            System.out.printf("%-6d | %-15.3f | %-15.3f | %-8s%n",
                    n, tradMs, straMs, areEqual(r1, r2) ? "Yes" : "No");
        }
    }
}
