import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.Queue;

public class LC207_CourseSchedule {

    // Kahn's algorithm (BFS topological sort) to detect cycles
    static boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) graph.add(new ArrayList<>());

        int[] indegree = new int[numCourses];
        for (int[] p : prerequisites) {
            int course = p[0], prereq = p[1];
            graph.get(prereq).add(course);
            indegree[course]++;
        }

        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < numCourses; i++) {
            if (indegree[i] == 0) q.add(i);
        }

        int finished = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            finished++;
            for (int v : graph.get(u)) {
                indegree[v]--;
                if (indegree[v] == 0) q.add(v);
            }
        }
        return finished == numCourses;
    }

    public static void main(String[] args) {
        int[][] p1 = {{1, 0}};
        System.out.println("numCourses = 2, prereqs = [[1,0]] -> Can finish: " + canFinish(2, p1));

        int[][] p2 = {{1, 0}, {0, 1}};
        System.out.println("numCourses = 2, prereqs = [[1,0],[0,1]] -> Can finish: " + canFinish(2, p2));

        int[][] p3 = {{1, 0}, {2, 1}, {3, 2}};
        System.out.println("numCourses = 4, prereqs = [[1,0],[2,1],[3,2]] -> Can finish: " + canFinish(4, p3));
    }
}
