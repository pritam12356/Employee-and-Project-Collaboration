import java.util.Arrays;
import java.util.Scanner;

public class Exp11_GraphColoring {

    static int solutionCount = 0;

    static boolean isSafe(int node, int color, int[][] graph, int[] colors, int V) {
        for (int i = 0; i < V; i++) {
            if (graph[node][i] == 1 && colors[i] == color) {
                return false;
            }
        }
        return true;
    }

    static void solveColoring(int node, int[][] graph, int[] colors, int m, int V) {
        if (node == V) {
            solutionCount++;
            System.out.println("Configuration " + solutionCount + ": " + Arrays.toString(colors));
            return;
        }

        for (int c = 1; c <= m; c++) {
            if (isSafe(node, c, graph, colors, V)) {
                colors[node] = c;
                solveColoring(node + 1, graph, colors, m, V);
                colors[node] = 0; // backtrack
            }
        }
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

        System.out.print("Enter number of colors (m): ");
        int m = sc.nextInt();

        int[] colors = new int[V];
        System.out.println("\nAll valid colorings (using colors 1 to " + m + "):");
        solveColoring(0, graph, colors, m, V);

        if (solutionCount == 0) {
            System.out.println("No valid coloring exists with " + m + " colors.");
        } else {
            System.out.println("\nTotal valid configurations: " + solutionCount);
        }

        sc.close();
    }
}
