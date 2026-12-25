import java.util.Arrays;
import java.util.Scanner;

public class Exp18d_BoyerMoore {

    static final int ALPHABET_SIZE = 256;

    static int[] buildBadCharTable(String pattern) {
        int[] badChar = new int[ALPHABET_SIZE];
        Arrays.fill(badChar, -1);
        for (int i = 0; i < pattern.length(); i++) {
            badChar[pattern.charAt(i)] = i;
        }
        return badChar;
    }

    static void boyerMooreSearch(String text, String pattern) {
        int n = text.length();
        int m = pattern.length();
        if (m == 0 || m > n) {
            System.out.println("Pattern not found.");
            return;
        }

        int[] badChar = buildBadCharTable(pattern);
        int shift = 0;
        int comparisons = 0;
        int matches = 0;

        System.out.println("\nBad Character Table (pattern chars only):");
        for (int i = 0; i < m; i++) {
            char c = pattern.charAt(i);
            if (badChar[c] == i) {
                System.out.println("  '" + c + "' -> last index " + badChar[c]);
            }
        }

        System.out.println("Matches found:");
        while (shift <= n - m) {
            int j = m - 1;
            while (j >= 0) {
                comparisons++;
                if (pattern.charAt(j) != text.charAt(shift + j)) {
                    break;
                }
                j--;
            }

            if (j < 0) {
                System.out.println("  Pattern found at index " + shift);
                matches++;
                if (shift + m < n) {
                    shift += m - badChar[text.charAt(shift + m)];
                } else {
                    shift += 1;
                }
            } else {
                int badShift = j - badChar[text.charAt(shift + j)];
                shift += Math.max(1, badShift);
            }
        }

        if (matches == 0) {
            System.out.println("  Pattern not found.");
        }
        System.out.println("Total matches     : " + matches);
        System.out.println("Total comparisons : " + comparisons);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter text string: ");
        String text = sc.nextLine();

        System.out.print("Enter pattern string: ");
        String pattern = sc.nextLine();

        boyerMooreSearch(text, pattern);
        sc.close();
    }
}
