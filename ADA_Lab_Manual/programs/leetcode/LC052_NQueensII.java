public class LC052_NQueensII {

    static int count;

    static int totalNQueens(int n) {
        count = 0;
        boolean[] cols = new boolean[n];
        boolean[] diag1 = new boolean[2 * n]; // row - col + n
        boolean[] diag2 = new boolean[2 * n]; // row + col
        place(0, n, cols, diag1, diag2);
        return count;
    }

    static void place(int row, int n, boolean[] cols, boolean[] diag1, boolean[] diag2) {
        if (row == n) {
            count++;
            return;
        }
        for (int c = 0; c < n; c++) {
            int d1 = row - c + n;
            int d2 = row + c;
            if (cols[c] || diag1[d1] || diag2[d2]) continue;

            cols[c] = diag1[d1] = diag2[d2] = true;
            place(row + 1, n, cols, diag1, diag2);
            cols[c] = diag1[d1] = diag2[d2] = false;
        }
    }

    public static void main(String[] args) {
        for (int n = 1; n <= 8; n++) {
            System.out.println("n = " + n + " -> Distinct N-Queens solutions: " + totalNQueens(n));
        }
    }
}
