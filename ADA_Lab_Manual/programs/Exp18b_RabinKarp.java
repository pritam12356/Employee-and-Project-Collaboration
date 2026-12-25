import java.util.Scanner;

public class Exp18b_RabinKarp {

    static final int BASE = 256;
    static final int PRIME = 101;

    static void rabinKarpSearch(String text, String pattern) {
        int n = text.length();
        int m = pattern.length();
        if (m > n || m == 0) {
            System.out.println("Pattern not found.");
            return;
        }

        int pHash = 0; // hash of pattern
        int tHash = 0; // hash of current window in text
        int h = 1;
        int spuriousHits = 0;
        int matches = 0;

        // h = pow(BASE, m-1) % PRIME
        for (int i = 0; i < m - 1; i++) {
            h = (h * BASE) % PRIME;
        }

        // Initial hash values for pattern and first text window
        for (int i = 0; i < m; i++) {
            pHash = (BASE * pHash + pattern.charAt(i)) % PRIME;
            tHash = (BASE * tHash + text.charAt(i)) % PRIME;
        }

        System.out.println("\nPattern hash (mod " + PRIME + "): " + pHash);
        System.out.println("Matches found:");

        for (int i = 0; i <= n - m; i++) {
            if (pHash == tHash) {
                boolean exactMatch = true;
                for (int j = 0; j < m; j++) {
                    if (text.charAt(i + j) != pattern.charAt(j)) {
                        exactMatch = false;
                        break;
                    }
                }
                if (exactMatch) {
                    System.out.println("  Pattern found at index " + i);
                    matches++;
                } else {
                    spuriousHits++;
                }
            }

            // Compute hash for next window
            if (i < n - m) {
                tHash = (BASE * (tHash - text.charAt(i) * h) + text.charAt(i + m)) % PRIME;
                if (tHash < 0) {
                    tHash += PRIME;
                }
            }
        }

        if (matches == 0) {
            System.out.println("  Pattern not found.");
        }
        System.out.println("Total matches : " + matches);
        System.out.println("Spurious hits : " + spuriousHits);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter text string: ");
        String text = sc.nextLine();

        System.out.print("Enter pattern string: ");
        String pattern = sc.nextLine();

        rabinKarpSearch(text, pattern);
        sc.close();
    }
}
