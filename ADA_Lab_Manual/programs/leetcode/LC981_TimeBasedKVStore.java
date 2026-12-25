import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class LC981_TimeBasedKVStore {

    static class Pair {
        int timestamp;
        String value;

        Pair(int timestamp, String value) {
            this.timestamp = timestamp;
            this.value = value;
        }
    }

    static class TimeMap {
        private final Map<String, List<Pair>> store = new HashMap<>();

        public void set(String key, String value, int timestamp) {
            store.computeIfAbsent(key, k -> new ArrayList<>()).add(new Pair(timestamp, value));
        }

        // Timestamps per key are inserted in strictly increasing order -> binary search works
        public String get(String key, int timestamp) {
            List<Pair> list = store.get(key);
            if (list == null) return "";

            int low = 0, high = list.size() - 1;
            String ans = "";
            while (low <= high) {
                int mid = low + (high - low) / 2;
                if (list.get(mid).timestamp <= timestamp) {
                    ans = list.get(mid).value;
                    low = mid + 1;
                } else {
                    high = mid - 1;
                }
            }
            return ans;
        }
    }

    public static void main(String[] args) {
        TimeMap tm = new TimeMap();
        tm.set("foo", "bar", 1);
        System.out.println("set(\"foo\", \"bar\", 1)");
        System.out.println("get(\"foo\", 1) -> \"" + tm.get("foo", 1) + "\"");
        System.out.println("get(\"foo\", 3) -> \"" + tm.get("foo", 3) + "\"");
        tm.set("foo", "bar2", 4);
        System.out.println("set(\"foo\", \"bar2\", 4)");
        System.out.println("get(\"foo\", 4) -> \"" + tm.get("foo", 4) + "\"");
        System.out.println("get(\"foo\", 5) -> \"" + tm.get("foo", 5) + "\"");
        System.out.println("get(\"foo\", 0) -> \"" + tm.get("foo", 0) + "\"");
    }
}
