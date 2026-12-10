import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldEightLessons: Record<string, Topic> = {
  "w8-lesson-1": {
    overview: "Two pointers are two positions that move through data according to a rule. They often replace repeated searching with one coordinated scan.",
    concepts: [
      "For a sorted array and a target sum, start at both ends. If the sum is too small, move the left pointer right; if it is too large, move the right pointer left.",
      "This works because sorting lets us discard impossible pairs: with a fixed left value, any right value further left is no larger. Sorting first changes the indices and costs O(n log n).",
      "Other variations move both pointers in the same direction, for example a read pointer scanning an array and a write pointer compacting it."
    ],
    code: `// Sorted input; returns zero-based indices or [-1, -1].
static int[] pairSum(int[] a, int target) {
    int left = 0, right = a.length - 1;
    while (left < right) {
        long sum = (long) a[left] + a[right];
        if (sum == target) return new int[]{left, right};
        if (sum < target) left++;
        else right--;
    }
    return new int[]{-1, -1};
}`,
    walkthrough: "For [1,2,4,7] and target 6, 1+7 is too large, so move right; 1+4 is too small, so move left; 2+4 matches at indices [1,2]. For [1,3] and target 9 the pointers meet without a match.",
    pitfalls: "The elimination rule needs sorted input. Cast before adding to prevent integer overflow, and use left < right to avoid pairing an element with itself.",
    question: { title: "Find a pair", prompt: "Find zero-based indices of two values totaling 10 in sorted [1,3,6,7,9].", example: "Output: [0,4]", hint: "Start at both ends." },
    secondQuestion: { title: "Remove a candidate", prompt: "In [1,2,4,7], target 6, why can 7 be discarded after testing 1+7?", example: "Output: every other possible partner is at least 1, so the sum with 7 is too large", hint: "The array is sorted." },
    links: [{ title: "Two Sum II - Input Array Is Sorted", difficulty: "Medium", url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/" }]
  },
  "w8-lesson-2": {
    overview: "Fast and slow pointers move at different speeds. Their relative positions reveal structure without storing every visited location.",
    concepts: [
      "On a linked list, slow moves one node and fast moves two nodes. If fast reaches the end there is no cycle; if they meet, a cycle exists.",
      "Inside a cycle, fast gains one node per step on slow, so their distance modulo the cycle length eventually becomes zero.",
      "For a finite list, the same movement can find its middle. Choose which middle to return for an even number of nodes."
    ],
    code: `// Node has a field Node next.
static boolean hasCycle(Node head) {
    Node slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}`,
    walkthrough: "For 1→2→3→2, slow and fast eventually meet within the loop. For 1→2→null, fast reaches null and the method returns false.",
    pitfalls: "Compare node identity, not values: two different nodes may store the same value. Check fast and fast.next before advancing.",
    question: { title: "No cycle", prompt: "Does 1→2→3→null contain a cycle?", example: "Output: false", hint: "Can a pointer reach the end?" },
    secondQuestion: { title: "Self-loop", prompt: "Does a single node pointing to itself contain a cycle?", example: "Output: true", hint: "Both pointers return to the same node." },
    links: [{ title: "Linked List Cycle", difficulty: "Easy", url: "https://leetcode.com/problems/linked-list-cycle/" }]
  },
  "w8-lesson-3": {
    overview: "Three-sum and four-sum ask for unique value combinations whose sum reaches a target. Sorting makes it possible to fix some values and use two pointers for the rest.",
    concepts: [
      "For three-sum, sort the values, fix an index i, and search the remaining suffix with left and right pointers. Move them based on whether the sum is below or above the target.",
      "Skip repeated fixed values and repeated pointer values after a match to avoid duplicate value triplets. Four-sum adds one more fixed index.",
      "The usual approaches take O(n²) for three-sum and O(n³) for four-sum after sorting, excluding the space required for the output."
    ],
    code: `// Counts distinct value triplets summing to zero.
static int countTriplets(int[] a) {
    java.util.Arrays.sort(a);
    int count = 0;
    for (int i = 0; i < a.length - 2; i++) {
        if (i > 0 && a[i] == a[i - 1]) continue;
        int left = i + 1, right = a.length - 1;
        while (left < right) {
            long sum = (long) a[i] + a[left] + a[right];
            if (sum < 0) left++;
            else if (sum > 0) right--;
            else {
                count++;
                int lv = a[left], rv = a[right];
                while (left < right && a[left] == lv) left++;
                while (left < right && a[right] == rv) right--;
            }
        }
    }
    return count;
}`,
    walkthrough: "Sorted [-1,0,1,2,-1,-4] becomes [-4,-1,-1,0,1,2]. Fixing -1 yields [-1,-1,2] and [-1,0,1]; the second fixed -1 is skipped. All zeroes give just one distinct value triplet.",
    pitfalls: "This counts value combinations, not index combinations, and sorts the input in place. Use long for the sum before comparison.",
    question: { title: "Find triplets", prompt: "Find distinct triplets summing to zero in [-2,0,1,1,2].", example: "Output: [-2,0,2] and [-2,1,1]", hint: "Sort, fix the first value, and search the suffix." },
    secondQuestion: { title: "Handle duplicates", prompt: "How many distinct value triplets sum to zero in [0,0,0,0]?", example: "Output: 1", hint: "Different indices can produce the same value triplet." },
    links: [{ title: "3Sum", difficulty: "Medium", url: "https://leetcode.com/problems/3sum/" }, { title: "4Sum", difficulty: "Medium", url: "https://leetcode.com/problems/4sum/" }]
  },
  "w8-lesson-4": {
    overview: "In the container problem, two vertical lines form the sides of a container. Its area is their distance multiplied by the shorter height.",
    concepts: [
      "Start with the widest pair, one pointer at each end, and record its area. Then move a pointer at a shorter line inward.",
      "Why discard the shorter line? Any narrower pair using that line cannot exceed its height times the current width. Moving only the taller line cannot improve that limiting height.",
      "Each move reduces the distance, so at most n−1 pairs are checked: O(n) time and O(1) extra space."
    ],
    code: `static long maxArea(int[] height) {
    int left = 0, right = height.length - 1;
    long best = 0;
    while (left < right) {
        best = Math.max(best, (long) (right - left)
            * Math.min(height[left], height[right]));
        if (height[left] <= height[right]) left++;
        else right--;
    }
    return best;
} // heights are non-negative`,
    walkthrough: "For [1,3,2,4], the outside pair has area 3×1=3. Move the shorter left side; indices 1 and 3 give 2×3=6. For two heights [2,2], the area is 2.",
    pitfalls: "This is not the trapped-rain-water problem. Width is the difference of indices, not the number of bars between them; use long if the product can overflow int.",
    question: { title: "Compare pairs", prompt: "What is the largest container area for [1,2,1]?", example: "Output: 2", hint: "Check the outside pair as well as neighboring pairs." },
    secondQuestion: { title: "Choose a pointer", prompt: "If the left height is 3 and the right height is 8, which pointer should move?", example: "Output: left", hint: "The shorter side limits area." },
    links: [{ title: "Container With Most Water", difficulty: "Medium", url: "https://leetcode.com/problems/container-with-most-water/" }]
  },
  "w8-lesson-5": {
    overview: "A sliding window is a contiguous range that moves through a sequence. Updating information when its edges move avoids recomputing the whole range each time.",
    concepts: [
      "Represent a window using left and right boundaries. Add a new value when the right boundary advances and remove an old value when the left boundary advances.",
      "A fixed-size window keeps the same number of elements. A variable-size window grows and shrinks according to a validity condition.",
      "If each boundary moves only forward and updates are constant time, the scan is O(n), rather than checking each possible window independently."
    ],
    code: `int[] a = {2, 1, 4, 3};
int k = 2, sum = 0;
for (int right = 0; right < a.length; right++) {
    sum += a[right];
    if (right >= k) sum -= a[right - k];
    if (right >= k - 1) System.out.println(sum);
} // assumes 1 <= k <= a.length`,
    walkthrough: "The length-2 sums for [2,1,4,3] are 3, 5 and 7. After the first window, adding 4 and removing 2 changes the sum from 3 to 5.",
    pitfalls: "A window is contiguous. A rule for shrinking a variable window must be justified; negative values can invalidate rules that work for positive numbers.",
    question: { title: "Move a window", prompt: "Give all length-2 sums in [3,1,2].", example: "Output: [4,3]", hint: "Remove the outgoing value and add the incoming one." },
    secondQuestion: { title: "One window", prompt: "How many windows of length 3 exist in an array of length 3?", example: "Output: 1", hint: "The window covers the entire array." },
    links: [{ title: "Maximum Average Subarray I", difficulty: "Easy", url: "https://leetcode.com/problems/maximum-average-subarray-i/" }]
  },
  "w8-lesson-6": {
    overview: "A fixed-size sliding window solves questions about every contiguous block of exactly k elements.",
    concepts: [
      "Compute the first window once. For each later window, subtract the value leaving the left side and add the value entering on the right.",
      "For a maximum sum, initialize the best answer from a real window instead of zero, because every window could be negative.",
      "There are n−k+1 windows when 1 ≤ k ≤ n. The scan is O(n) time and O(1) extra space for a sum."
    ],
    code: `static long maxWindowSum(int[] a, int k) {
    if (k < 1 || k > a.length) throw new IllegalArgumentException("invalid k");
    long sum = 0;
    for (int i = 0; i < k; i++) sum += a[i];
    long best = sum;
    for (int i = k; i < a.length; i++) {
        sum += (long) a[i] - a[i - k];
        best = Math.max(best, sum);
    }
    return best;
}`,
    walkthrough: "For [2,1,4,3] and k=2, sums are 3, 5, 7, so the maximum is 7. For [-5,-2,-3] and k=2, the maximum is -5, not zero.",
    pitfalls: "Validate k, and widen before subtraction as well as addition. Maximum average for a fixed k comes from maximum sum divided by k using floating-point division.",
    question: { title: "Maximum sum", prompt: "Find the largest length-2 sum in [4,2,5,1].", example: "Output: 7", hint: "Compare 4+2, 2+5 and 5+1." },
    secondQuestion: { title: "Negative values", prompt: "Find the largest length-2 sum in [-4,-1,-2].", example: "Output: -3", hint: "Do not initialize the answer to zero." },
    links: [{ title: "Maximum Average Subarray I", difficulty: "Easy", url: "https://leetcode.com/problems/maximum-average-subarray-i/" }]
  },
  "w8-lesson-7": {
    overview: "A variable-size window grows or shrinks until it meets a condition. The exact movement rule depends on the problem and its input constraints.",
    concepts: [
      "For the shortest subarray with sum at least a positive target, with positive values only, extend right until the sum is large enough, then shrink left while it remains large enough.",
      "Every valid window is considered when it becomes possible, and removing positive values can only decrease the sum. Each pointer advances at most n times.",
      "Negative values break that monotonic reasoning: removing a negative value can increase the sum. Different techniques are needed for unrestricted integers."
    ],
    code: `static int minLength(int[] a, int target) {
    // Requires target > 0 and every a[i] > 0.
    int left = 0, best = a.length + 1;
    long sum = 0;
    for (int right = 0; right < a.length; right++) {
        sum += a[right];
        while (sum >= target) {
            best = Math.min(best, right - left + 1);
            sum -= a[left++];
        }
    }
    return best == a.length + 1 ? 0 : best;
}`,
    walkthrough: "For [2,3,1,2,4,3] and target 7, a valid window eventually shrinks to [4,3], length 2. For [1,1] and target 5, no window qualifies, so return 0.",
    pitfalls: "Do not reuse this exact shrinking rule for negative numbers. The method assumes a positive target and positive elements.",
    question: { title: "Shortest window", prompt: "Find the shortest subarray with sum at least 6 in [1,2,4,1].", example: "Output: 2 ([2,4])", hint: "Expand to reach 6, then remove from the left." },
    secondQuestion: { title: "No valid window", prompt: "Find the shortest subarray with sum at least 8 in [1,2,3].", example: "Output: 0", hint: "Even the whole array sums to only 6." },
    links: [{ title: "Minimum Size Subarray Sum", difficulty: "Medium", url: "https://leetcode.com/problems/minimum-size-subarray-sum/" }]
  },
  "w8-lesson-8": {
    overview: "To find the longest substring with no repeated characters, keep a window whose characters are all different.",
    concepts: [
      "Remember the last position of each character. When the incoming character was already inside the current window, move left past its previous position.",
      "Use max(left, previous+1), because an old occurrence outside the current window must not move left backwards.",
      "For a fixed character set, an array of last positions supports an O(n) scan. The example uses Java UTF-16 code units."
    ],
    code: `static int longestUnique(String s) {
    int[] last = new int[Character.MAX_VALUE + 1];
    java.util.Arrays.fill(last, -1);
    int left = 0, best = 0;
    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        left = Math.max(left, last[c] + 1);
        last[c] = right;
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
    walkthrough: "For \"abba\", after the second b, left moves to index 2. The earlier a is before left, so the final a must not move left backward. The best length is 2. An empty string has length 0.",
    pitfalls: "A substring is contiguous, unlike a subsequence. Java charAt counts UTF-16 code units, not complete Unicode characters in all cases.",
    question: { title: "Repeated letters", prompt: "Find the longest unique-character substring length in \"pwwkew\".", example: "Output: 3 (\"wke\" or \"kew\")", hint: "Move left past the repeated w." },
    secondQuestion: { title: "Identical letters", prompt: "Find the longest unique-character substring length in \"bbbb\".", example: "Output: 1", hint: "Any window of length 2 repeats b." },
    links: [{ title: "Longest Substring Without Repeating Characters", difficulty: "Medium", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" }]
  },
  "w8-lesson-9": {
    overview: "Prefix sums plus a frequency map count subarrays with a target sum, even when values can be negative.",
    concepts: [
      "A prefix sum is the sum up to the current position. If the current prefix is s and an earlier prefix was s−k, the values between them sum to k.",
      "Store how many times each earlier prefix occurred, because repeated prefix sums correspond to different starting positions.",
      "Start with frequency 1 for prefix 0, representing the position before the array. Add the current prefix to the map after checking for matches."
    ],
    code: `static long countSubarrays(int[] a, long k) {
    java.util.Map<Long, Long> freq = new java.util.HashMap<>();
    freq.put(0L, 1L);
    long prefix = 0, count = 0;
    for (int value : a) {
        prefix += value;
        count += freq.getOrDefault(prefix - k, 0L);
        freq.put(prefix, freq.getOrDefault(prefix, 0L) + 1);
    }
    return count;
}`,
    walkthrough: "For [1,1,1] and k=2, prefix sums 1,2,3 find earlier prefixes 0 and 1, giving two subarrays. For [1,-1,1] and k=1, three different ranges qualify.",
    pitfalls: "A set loses repeated prefix counts. Add the current prefix after looking up earlier prefixes, or k=0 could count an empty range.",
    question: { title: "Count ranges", prompt: "Count subarrays summing to 2 in [1,1,1].", example: "Output: 2", hint: "The first two and last two values each form a range." },
    secondQuestion: { title: "Zeros", prompt: "Count non-empty zero-sum subarrays in [0,0].", example: "Output: 3", hint: "Both single elements and the whole array qualify." },
    links: [{ title: "Subarray Sum Equals K", difficulty: "Medium", url: "https://leetcode.com/problems/subarray-sum-equals-k/" }]
  },
  "w8-lesson-10": {
    overview: "The difference technique makes many range additions efficient by recording only where each change begins and ends.",
    concepts: [
      "For an inclusive update [l,r] by delta, add delta at diff[l] and subtract it at diff[r+1] when that index exists.",
      "Taking a prefix sum of diff reconstructs the accumulated change at each position. Add that change to the original array if updates apply to existing values.",
      "For q updates on n positions, processing boundaries then reconstructing takes O(q+n), rather than updating every position in every range."
    ],
    code: `int n = 5;
long[] diff = new long[n + 1];
// Add 3 to indices 1 through 3, inclusive.
diff[1] += 3;
diff[4] -= 3;
long running = 0;
for (int i = 0; i < n; i++) {
    running += diff[i];
    System.out.print(running + " ");
} // 0 3 3 3 0`,
    walkthrough: "The +3 begins at index 1. The -3 at index 4 cancels it, producing [0,3,3,3,0]. Adding -2 over [2,4] would give [0,3,1,1,-2].",
    pitfalls: "Be consistent about inclusive endpoints; the extra cell makes r+1 safe when r is the last index. Use long when accumulated updates may exceed int.",
    question: { title: "One update", prompt: "Starting from [0,0,0,0], add 2 to inclusive indices [1,2].", example: "Output: [0,2,2,0]", hint: "Put +2 at 1 and -2 at 3." },
    secondQuestion: { title: "Overlapping updates", prompt: "Starting from [0,0,0], add 1 to [0,1] and 2 to [1,2].", example: "Output: [1,3,2]", hint: "At index 1 both updates apply." },
    links: [{ title: "Car Pooling", difficulty: "Medium", url: "https://leetcode.com/problems/car-pooling/" }]
  },
  "w8-lesson-11": {
    overview: "An interval represents a range between a start and an end. Merging combines overlapping ranges after sorting them by starting position.",
    concepts: [
      "Sort intervals by start. Compare each next interval with the last merged interval; if they overlap, extend the last end to the larger end.",
      "If the next interval starts after the last end, it begins a new merged interval. The endpoint convention determines whether touching ranges count as overlapping.",
      "Sorting dominates at O(n log n); the scan is O(n). Output storage may require O(n) space."
    ],
    code: `// Closed intervals; touching endpoints are merged.
static java.util.List<int[]> merge(int[][] intervals) {
    java.util.Arrays.sort(intervals, java.util.Comparator.comparingInt(x -> x[0]));
    java.util.List<int[]> result = new java.util.ArrayList<>();
    for (int[] interval : intervals) {
        if (result.isEmpty() || result.get(result.size() - 1)[1] < interval[0]) {
            result.add(new int[]{interval[0], interval[1]});
        } else {
            int[] last = result.get(result.size() - 1);
            last[1] = Math.max(last[1], interval[1]);
        }
    }
    return result;
} // assumes start <= end`,
    walkthrough: "For [1,3], [2,5], [8,9], sorting keeps this order. The first two overlap and merge to [1,5]; [8,9] stays separate. Closed [1,2] and [2,4] merge because they share 2.",
    pitfalls: "The code sorts the input array in place and assumes valid intervals. Half-open intervals may treat touching endpoints differently.",
    question: { title: "Merge overlaps", prompt: "Merge closed intervals [1,4], [3,6], [8,10].", example: "Output: [1,6], [8,10]", hint: "Sort by start, then extend the current end." },
    secondQuestion: { title: "Contained interval", prompt: "Merge closed intervals [1,8] and [2,3].", example: "Output: [1,8]", hint: "Keep the larger end." },
    links: [{ title: "Merge Intervals", difficulty: "Medium", url: "https://leetcode.com/problems/merge-intervals/" }]
  },
  "w8-lesson-12": {
    overview: "Scheduling problems ask how intervals compete for time or resources. The right greedy rule depends on the exact objective.",
    concepts: [
      "To select the largest number of non-overlapping meetings, sort by finishing time and choose a meeting whenever it starts at or after the last chosen end.",
      "Choosing the earliest finishing meeting leaves at least as much room for later meetings as choosing any other meeting first.",
      "To find the number of rooms needed to host all meetings, instead track overlapping meetings with a min-heap of end times or sorted start/end events."
    ],
    code: `// Maximum number of non-overlapping half-open meetings.
static int maxMeetings(int[][] meetings) {
    java.util.Arrays.sort(meetings, java.util.Comparator.comparingInt(x -> x[1]));
    int count = 0;
    long end = Long.MIN_VALUE;
    for (int[] m : meetings) {
        if (m[0] >= end) {
            count++;
            end = m[1];
        }
    }
    return count;
} // assumes start < end`,
    walkthrough: "For [1,4), [2,3), [3,5), choose [2,3) first because it ends earliest; [3,5) can then follow. A single room is not enough to host all three because some overlap.",
    pitfalls: "This code selects meetings; it does not calculate the minimum room count. For half-open intervals a meeting may start exactly when another ends.",
    question: { title: "Select meetings", prompt: "How many of [0,2), [1,3), [2,4) can fit in one room?", example: "Output: 2", hint: "Pick the earliest end, then a meeting starting at or after it." },
    secondQuestion: { title: "Count rooms", prompt: "How many rooms are needed to host [0,3), [1,2), [2,4) simultaneously?", example: "Output: 2", hint: "At time 2, the second meeting ends as the third starts." },
    links: [{ title: "Non-overlapping Intervals", difficulty: "Medium", url: "https://leetcode.com/problems/non-overlapping-intervals/" }]
  },
  "w8-lesson-13": {
    overview: "A sweep line processes events in sorted coordinate order. Coordinate compression maps large or sparse coordinates to compact ranks while preserving order.",
    concepts: [
      "For half-open intervals, create +1 at each start and -1 at each end. Process coordinates from left to right and track the running number of active intervals.",
      "At equal coordinates, process ends before starts for half-open intervals; otherwise touching intervals could be counted as overlapping.",
      "Compression sorts distinct coordinates and maps each to its rank. Ranks preserve order, not physical distance: use original coordinates when calculating lengths or areas."
    ],
    code: `// Maximum overlap of valid half-open intervals [start,end).
static int maxOverlap(int[][] intervals) {
    java.util.TreeMap<Integer, Integer> events = new java.util.TreeMap<>();
    for (int[] interval : intervals) {
        events.merge(interval[0], 1, Integer::sum);
        events.merge(interval[1], -1, Integer::sum);
    }
    int active = 0, best = 0;
    for (int change : events.values()) {
        active += change;
        best = Math.max(best, active);
    }
    return best;
} // assumes start < end`,
    walkthrough: "For [1,4) and [2,5), events are +1 at 1, +1 at 2, -1 at 4 and -1 at 5. The maximum active count is 2. For [1,2) and [2,3), the changes at 2 cancel and the maximum is 1.",
    pitfalls: "Grouping changes at a coordinate is correct for measuring overlap on intervals immediately to its right. Closed intervals need different handling for shared endpoints. Compressed rank gaps are not actual coordinate distances.",
    question: { title: "Overlap", prompt: "Find the maximum overlap of [1,4), [2,3), [3,5).", example: "Output: 2", hint: "At 3, one interval ends as another starts." },
    secondQuestion: { title: "Compress coordinates", prompt: "Map distinct coordinates [100,10,1000] to zero-based sorted ranks.", example: "Output: 100→1, 10→0, 1000→2", hint: "Sort distinct coordinates before assigning ranks." },
    links: [{ title: "Car Pooling", difficulty: "Medium", url: "https://leetcode.com/problems/car-pooling/" }]
  }
};
