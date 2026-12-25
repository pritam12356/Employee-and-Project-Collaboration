import java.util.Scanner;

public class Exp18a_NaiveStringMatching {

    static void naiveSearch(String text, String pattern) {
        int n = text.length();
        int m = pattern.length();
        int comparisons = 0;
        int matches = 0;

        System.out.println("\nMatches found:");
        for (int i = 0; i <= n - m; i++) {
            int j = 0;
            while (j < m) {
                comparisons++;
                if (text.charAt(i + j) != pattern.charAt(j)) {
                    break;
                }
                j++;
            }
            if (j == m) {
                System.out.println("  Pattern found at index " + i);
                matches++;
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

        naiveSearch(text, pattern);
        sc.close();
    }
}
