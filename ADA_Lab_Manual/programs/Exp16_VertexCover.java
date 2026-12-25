import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Exp16_VertexCover {

    static boolean isCover(int[][] edges, int V, int mask) {
        for (int[] e : edges) {
            int u = e[0], v = e[1];
            boolean uIn = (mask & (1 << u)) != 0;
            boolean vIn = (mask & (1 << v)) != 0;
            if (!uIn && !vIn) {
                return false;
            }
        }
        return true;
    }

    // Exact minimum vertex cover using brute force (for small graphs)
    static List<Integer> bruteForceVertexCover(int V, int[][] edges) {
        int bestMask = (1 << V) - 1;
        int bestSize = V;

        for (int mask = 0; mask < (1 << V); mask++) {
            int size = Integer.bitCount(mask);
            if (size < bestSize && isCover(edges, V, mask)) {
                bestSize = size;
                bestMask = mask;
            }
        }

        List<Integer> cover = new ArrayList<>();
        for (int i = 0; i < V; i++) {
            if ((bestMask & (1 << i)) != 0) cover.add(i);
        }
        return cover;
    }

    // Classic 2-Approximation algorithm: pick an uncovered edge (u,v) and add both endpoints
    static List<Integer> approxVertexCover(int V, int[][] edges) {
        boolean[] visited = new boolean[V];
        for (int[] e : edges) {
            int u = e[0], v = e[1];
            if (!visited[u] && !visited[v]) {
                visited[u] = true;
                visited[v] = true;
            }
        }

        List<Integer> cover = new ArrayList<>();
        for (int i = 0; i < V; i++) {
            if (visited[i]) cover.add(i);
        }
        return cover;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number of vertices: ");
        int V = sc.nextInt();

        System.out.print("Enter number of edges: ");
        int E = sc.nextInt();

        int[][] edges = new int[E][2];
        System.out.println("Enter edges (u v) using 0-based vertex indices:");
        for (int i = 0; i < E; i++) {
            edges[i][0] = sc.nextInt();
            edges[i][1] = sc.nextInt();
        }

        List<Integer> exact = bruteForceVertexCover(V, edges);
        List<Integer> approx = approxVertexCover(V, edges);

        System.out.println("\n--- Vertex Cover Results ---");
        System.out.println("Exact Minimum Vertex Cover (Brute Force) : " + exact + " (size = " + exact.size() + ")");
        System.out.println("2-Approximation Vertex Cover (Greedy)    : " + approx + " (size = " + approx.size() + ")");
        if (!exact.isEmpty()) {
            System.out.printf("Approximation Ratio (approx / exact)     : %.2f%n",
                    (double) approx.size() / exact.size());
        }

        sc.close();
    }
}
