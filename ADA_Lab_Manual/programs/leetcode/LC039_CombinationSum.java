import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class LC039_CombinationSum {

    static List<List<Integer>> combinationSum(int[] candidates, int target) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(candidates, target, 0, new ArrayList<>(), result);
        return result;
    }

    static void backtrack(int[] candidates, int rem, int start,
                          List<Integer> current, List<List<Integer>> result) {
        if (rem == 0) {
            result.add(new ArrayList<>(current));
            return;
        }
        if (rem < 0) return;

        for (int i = start; i < candidates.length; i++) {
            current.add(candidates[i]);
            // Passing i (not i + 1) allows reusing the same candidate
            backtrack(candidates, rem - candidates[i], i, current, result);
            current.remove(current.size() - 1);
        }
    }

    public static void main(String[] args) {
        int[] candidates = {2, 3, 6, 7};
        int target = 7;
        System.out.println("Candidates: " + Arrays.toString(candidates) + ", Target: " + target);
        System.out.println("Combinations: " + combinationSum(candidates, target));

        int[] c2 = {2, 3, 5};
        System.out.println("Candidates: " + Arrays.toString(c2) + ", Target: 8");
        System.out.println("Combinations: " + combinationSum(c2, 8));
    }
}
