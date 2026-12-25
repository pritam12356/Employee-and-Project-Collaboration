import java.util.Arrays;
import java.util.Scanner;

public class Exp07_FractionalKnapsack {

    static class Item {
        int id;
        double profit;
        double weight;
        double ratio;

        Item(int id, double profit, double weight) {
            this.id = id;
            this.profit = profit;
            this.weight = weight;
            this.ratio = profit / weight;
        }
    }

    static double fractionalKnapsack(Item[] items, double capacity) {
        // Sort by profit/weight ratio in descending order
        Arrays.sort(items, (a, b) -> Double.compare(b.ratio, a.ratio));

        double totalProfit = 0.0;
        double remaining = capacity;

        System.out.println("\nItems sorted by Profit/Weight ratio:");
        System.out.printf("%-6s %-10s %-10s %-10s %-12s%n", "Item", "Profit", "Weight", "Ratio", "Taken");
        System.out.println("----------------------------------------------------");

        for (Item item : items) {
            if (remaining <= 0) {
                System.out.printf("I%-5d %-10.2f %-10.2f %-10.2f %-12s%n",
                        item.id, item.profit, item.weight, item.ratio, "0.00%");
                continue;
            }

            if (item.weight <= remaining) {
                remaining -= item.weight;
                totalProfit += item.profit;
                System.out.printf("I%-5d %-10.2f %-10.2f %-10.2f %-12s%n",
                        item.id, item.profit, item.weight, item.ratio, "100.00%");
            } else {
                double fraction = remaining / item.weight;
                totalProfit += item.profit * fraction;
                System.out.printf("I%-5d %-10.2f %-10.2f %-10.2f %.2f%%%n",
                        item.id, item.profit, item.weight, item.ratio, fraction * 100.0);
                remaining = 0;
            }
        }
        return totalProfit;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number of items: ");
        int n = sc.nextInt();
        Item[] items = new Item[n];

        for (int i = 0; i < n; i++) {
            System.out.print("Enter profit and weight of item " + (i + 1) + ": ");
            double p = sc.nextDouble();
            double w = sc.nextDouble();
            items[i] = new Item(i + 1, p, w);
        }

        System.out.print("Enter knapsack capacity: ");
        double capacity = sc.nextDouble();

        double maxProfit = fractionalKnapsack(items, capacity);
        System.out.printf("\nMaximum total profit = %.2f%n", maxProfit);

        sc.close();
    }
}
