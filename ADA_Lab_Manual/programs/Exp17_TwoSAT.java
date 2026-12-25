import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;
import java.util.Stack;

public class Exp17_TwoSAT {

    static List<List<Integer>> adj;
    static List<List<Integer>> revAdj;
    static boolean[] visited;
    static int[] comp;
    static Stack<Integer> order;

    // Maps literal x (1..n for positive, -1..-n for negative) to graph node 0..(2n-1)
    // Positive x_i -> 2*(i-1), Negative ~x_i -> 2*(i-1) + 1
    static int toNode(int lit) {
        if (lit > 0) return 2 * (lit - 1);
        return 2 * (-lit - 1) + 1;
    }

    static int negate(int node) {
        return node ^ 1;
    }

    static String nodeLabel(int node) {
        int var = (node / 2) + 1;
        return (node % 2 == 0) ? ("x" + var) : ("~x" + var);
    }

    static void addClause(int a, int b) {
        int na = toNode(a);
        int nb = toNode(b);
        // (a v b) is equivalent to (~a -> b) and (~b -> a)
        adj.get(negate(na)).add(nb);
        adj.get(negate(nb)).add(na);
        revAdj.get(nb).add(negate(na));
        revAdj.get(na).add(negate(nb));
    }

    static void dfs1(int u) {
        visited[u] = true;
        for (int v : adj.get(u)) {
            if (!visited[v]) dfs1(v);
        }
        order.push(u);
    }

    static void dfs2(int u, int cid) {
        comp[u] = cid;
        for (int v : revAdj.get(u)) {
            if (comp[v] == -1) dfs2(v, cid);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number of boolean variables (n): ");
        int n = sc.nextInt();

        System.out.print("Enter number of 2-SAT clauses (m): ");
        int m = sc.nextInt();

        int totalNodes = 2 * n;
        adj = new ArrayList<>();
        revAdj = new ArrayList<>();
        for (int i = 0; i < totalNodes; i++) {
            adj.add(new ArrayList<>());
            revAdj.add(new ArrayList<>());
        }

        System.out.println("Enter clauses as pairs of literals (e.g., 1 -2 means x1 OR ~x2):");
        for (int i = 0; i < m; i++) {
            int a = sc.nextInt();
            int b = sc.nextInt();
            addClause(a, b);
        }

        System.out.println("\nImplication Graph Edges:");
        for (int u = 0; u < totalNodes; u++) {
            for (int v : adj.get(u)) {
                System.out.println("  " + nodeLabel(u) + " -> " + nodeLabel(v));
            }
        }

        // Kosaraju's algorithm for SCCs
        visited = new boolean[totalNodes];
        order = new Stack<>();
        for (int i = 0; i < totalNodes; i++) {
            if (!visited[i]) dfs1(i);
        }

        comp = new int[totalNodes];
        for (int i = 0; i < totalNodes; i++) comp[i] = -1;
        int cid = 0;
        while (!order.isEmpty()) {
            int u = order.pop();
            if (comp[u] == -1) {
                dfs2(u, cid++);
            }
        }

        boolean satisfiable = true;
        boolean[] assignment = new boolean[n];
        for (int i = 0; i < n; i++) {
            if (comp[2 * i] == comp[2 * i + 1]) {
                satisfiable = false;
                break;
            }
            // In Kosaraju topological order, larger component ID comes later -> set true
            assignment[i] = comp[2 * i] > comp[2 * i + 1];
        }

        System.out.println("\n--- Result ---");
        if (satisfiable) {
            System.out.println("The 2-SAT formula is SATISFIABLE.");
            System.out.print("Valid Assignment: ");
            for (int i = 0; i < n; i++) {
                System.out.print("x" + (i + 1) + "=" + assignment[i] + (i == n - 1 ? "" : ", "));
            }
            System.out.println();
        } else {
            System.out.println("The 2-SAT formula is UNSATISFIABLE (a variable and its negation lie in the same SCC).");
        }

        sc.close();
    }
}
