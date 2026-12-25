import java.util.Scanner;

public class Exp14_HamiltonianCycle {

    static boolean isSafe(int v, int[][] graph, int[] path, int pos) {
        // Must have an edge from previous vertex in path to v
        if (graph[path[pos - 1]][v] == 0) {
            return false;
        }
        // Vertex v should not already be in the path
        for (int i = 0; i < pos; i++) {
            if (path[i] == v) {
                return false;
            }
        }
        return true;
    }

    static boolean findCycle(int[][] graph, int[] path, int pos, int V) {
        if (pos == V) {
            // Check edge back to starting vertex 0
            return graph[path[pos - 1]][path[0]] == 1;
        }

        for (int v = 1; v < V; v++) {
            if (isSafe(v, graph, path, pos)) {
                path[pos] = v;
                if (findCycle(graph, path, pos + 1, V)) {
                    return true;
                }
                path[pos] = -1; // backtrack
            }
        }
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number of vertices: ");
        int V = sc.nextInt();

        int[][] graph = new int[V][V];
        System.out.println("Enter adjacency matrix (" + V + "x" + V + "):");
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                graph[i][j] = sc.nextInt();
            }
        }

        int[] path = new int[V];
        for (int i = 0; i < V; i++) path[i] = -1;
        path[0] = 0; // start at vertex 0

        if (findCycle(graph, path, 1, V)) {
            System.out.print("\nHamiltonian Cycle exists: ");
            for (int i = 0; i < V; i++) {
                System.out.print(path[i] + " -> ");
            }
            System.out.println(path[0]);
        } else {
            System.out.println("\nNo Hamiltonian Cycle exists in the given graph.");
        }

        sc.close();
    }
}
