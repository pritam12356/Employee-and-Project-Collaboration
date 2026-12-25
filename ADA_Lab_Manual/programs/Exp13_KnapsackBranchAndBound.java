import java.util.Arrays;
import java.util.PriorityQueue;
import java.util.Scanner;

public class Exp13_KnapsackBranchAndBound {

    static class Item {
        int id, weight, profit;
        double ratio;

        Item(int id, int weight, int profit) {
            this.id = id;
            this.weight = weight;
            this.profit = profit;
            this.ratio = (double) profit / weight;
        }
    }

    static class Node implements Comparable<Node> {
        int level;
        int profit;
        int weight;
        double bound;
        String path;

        Node(int level, int profit, int weight, String path) {
            this.level = level;
            this.profit = profit;
            this.weight = weight;
            this.path = path;
        }

        @Override
        public int compareTo(Node other) {
            return Double.compare(other.bound, this.bound); // max-heap by upper bound
        }
    }

    static double computeBound(Node u, int n, int capacity, Item[] items) {
        if (u.weight >= capacity) {
            return 0;
        }

        double profitBound = u.profit;
        int totalWeight = u.weight;
        int j = u.level + 1;

        while (j < n && totalWeight + items[j].weight <= capacity) {
            totalWeight += items[j].weight;
            profitBound += items[j].profit;
            j++;
        }

        if (j < n) {
            profitBound += (capacity - totalWeight) * items[j].ratio;
        }
        return profitBound;
    }

    static void solve(Item[] items, int capacity) {
        int n = items.length;
        // Sort by profit/weight ratio descending for tight upper bounds
        Arrays.sort(items, (a, b) -> Double.compare(b.ratio, a.ratio));

        System.out.println("\nSorted items (by profit/weight ratio):");
        for (int i = 0; i < n; i++) {
            System.out.printf("  Slot %d -> Item %d (wt=%d, profit=%d, ratio=%.2f)%n",
                    i, items[i].id, items[i].weight, items[i].profit, items[i].ratio);
        }

        PriorityQueue<Node> pq = new PriorityQueue<>();
        Node root = new Node(-1, 0, 0, "Root");
        root.bound = computeBound(root, n, capacity, items);
        pq.add(root);

        int maxProfit = 0;
        String bestPath = "";
        int nodesVisited = 0;

        System.out.println("\nSearch Space Tree Exploration (Best-First Branch & Bound):");
        System.out.printf("%-5s %-6s %-8s %-8s %-9s %-12s %s%n",
                "Step", "Level", "Profit", "Weight", "Bound", "Status", "Path");
        System.out.println("-----------------------------------------------------------------------");

        while (!pq.isEmpty()) {
            Node u = pq.poll();
            nodesVisited++;

            if (u.bound <= maxProfit) {
                System.out.printf("%-5d %-6d %-8d %-8d %-9.2f %-12s %s%n",
                        nodesVisited, u.level, u.profit, u.weight, u.bound, "PRUNED", u.path);
                continue;
            }

            System.out.printf("%-5d %-6d %-8d %-8d %-9.2f %-12s %s%n",
                    nodesVisited, u.level, u.profit, u.weight, u.bound, "EXPAND", u.path);

            if (u.level == n - 1) {
                continue;
            }

            int next = u.level + 1;

            // Left child: include next item
            Node include = new Node(next,
                    u.profit + items[next].profit,
                    u.weight + items[next].weight,
                    u.path + " -> +I" + items[next].id);

            if (include.weight <= capacity && include.profit > maxProfit) {
                maxProfit = include.profit;
                bestPath = include.path;
            }
            include.bound = computeBound(include, n, capacity, items);
            if (include.weight <= capacity && include.bound > maxProfit) {
                pq.add(include);
            }

            // Right child: exclude next item
            Node exclude = new Node(next,
                    u.profit,
                    u.weight,
                    u.path + " -> -I" + items[next].id);
            exclude.bound = computeBound(exclude, n, capacity, items);
            if (exclude.bound > maxProfit) {
                pq.add(exclude);
            }
        }

        System.out.println("\nOptimal Profit: " + maxProfit);
        System.out.println("Best Decision Path: " + bestPath);
        System.out.println("Total Nodes Expanded/Checked: " + nodesVisited);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number of items: ");
        int n = sc.nextInt();
        Item[] items = new Item[n];

        for (int i = 0; i < n; i++) {
            System.out.print("Enter weight and profit of item " + (i + 1) + ": ");
            int w = sc.nextInt();
            int p = sc.nextInt();
            items[i] = new Item(i + 1, w, p);
        }

        System.out.print("Enter knapsack capacity: ");
        int capacity = sc.nextInt();

        solve(items, capacity);
        sc.close();
    }
}
