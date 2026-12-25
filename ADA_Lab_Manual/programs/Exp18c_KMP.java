import java.util.Arrays;
import java.util.Scanner;

public class Exp18c_KMP {

    static int[] computeLPS(String pattern) {
        int m = pattern.length();
        int[] lps = new int[m];
        int len = 0;
        int i = 1;

        while (i < m) {
            if (pattern.charAt(i) == pattern.charAt(len)) {
                len++;
                lps[i] = len;
                i++;
            } else {
                if (len != 0) {
                    len = lps[len - 1];
                } else {
                    lps[i] = 0;
                    i++;
                }
            }
        }
        return lps;
    }

    static void kmpSearch(String text, String pattern) {
        int n = text.length();
        int m = pattern.length();
        if (m == 0 || m > n) {
            System.out.println("Pattern not found.");
            return;
        }

        int[] lps = computeLPS(pattern);
        System.out.println("\nLPS Array: " + Arrays.toString(lps));

        int i = 0, j = 0;
        int comparisons = 0;
        int matches = 0;

        System.out.println("Matches found:");
        while (i < n) {
            comparisons++;
            if (pattern.charAt(j) == text.charAt(i)) {
                i++;
                j++;
            }
            if (j == m) {
                System.out.println("  Pattern found at index " + (i - j));
                matches++;
                j = lps[j - 1];
            } else if (i < n && pattern.charAt(j) != text.charAt(i)) {
                if (j != 0) {
                    j = lps[j - 1];
                } else {
                    i++;
                }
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

        kmpSearch(text, pattern);
        sc.close();
    }
}
