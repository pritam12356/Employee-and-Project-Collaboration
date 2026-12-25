public class LC079_WordSearch {

    static boolean exist(char[][] board, String word) {
        int rows = board.length, cols = board[0].length;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (dfs(board, word, r, c, 0)) return true;
            }
        }
        return false;
    }

    static boolean dfs(char[][] board, String word, int r, int c, int idx) {
        if (idx == word.length()) return true;
        if (r < 0 || c < 0 || r >= board.length || c >= board[0].length) return false;
        if (board[r][c] != word.charAt(idx)) return false;

        char saved = board[r][c];
        board[r][c] = '#'; // mark visited

        boolean found = dfs(board, word, r + 1, c, idx + 1)
                || dfs(board, word, r - 1, c, idx + 1)
                || dfs(board, word, r, c + 1, idx + 1)
                || dfs(board, word, r, c - 1, idx + 1);

        board[r][c] = saved; // restore on backtrack
        return found;
    }

    public static void main(String[] args) {
        char[][] board = {
            {'A', 'B', 'C', 'E'},
            {'S', 'F', 'C', 'S'},
            {'A', 'D', 'E', 'E'}
        };
        System.out.println("Word \"ABCCED\" exists: " + exist(board, "ABCCED"));
        System.out.println("Word \"SEE\"    exists: " + exist(board, "SEE"));
        System.out.println("Word \"ABCB\"   exists: " + exist(board, "ABCB"));
    }
}
