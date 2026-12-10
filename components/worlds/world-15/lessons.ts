import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldFifteenLessons: Record<string, Topic> = {
  "w15-lesson-1": {
    overview: "A greedy algorithm builds a solution by making a locally preferred choice at each step.",
    concepts: [
      "A local choice is useful only if it can be proved to lead to an optimal overall answer. A plausible rule alone is not a proof.",
      "For maximum non-overlapping activities, choosing the activity that ends earliest leaves the most room for later activities.",
      "Greedy algorithms are often efficient after sorting, but other problems need dynamic programming or exhaustive search."
    ],
    code: `// Non-overlapping half-open activities [start,end), start < end.
java.util.Arrays.sort(a, java.util.Comparator.comparingInt(x -> x[1]));
int count = 0;
long lastEnd = Long.MIN_VALUE;
for (int[] activity : a) {
    if (activity[0] >= lastEnd) {
        count++;
        lastEnd = activity[1];
    }
}`,
    walkthrough: "For [1,4), [2,3), [3,5), choose [2,3) first and then [3,5), giving two activities. Choosing [1,4) first would allow only one.",
    pitfalls: "Not every shortest, largest or earliest-looking choice is safe. State endpoint conventions and prove the rule for the actual objective.",
    question: { title: "Choose activities", prompt: "Select the maximum number from [0,2), [1,3), [2,4).", example: "Output: 2", hint: "Choose earliest finishing first." },
    secondQuestion: { title: "Local versus global", prompt: "Does a locally best-looking choice automatically prove an optimal solution?", example: "Output: no", hint: "A proof or counterexample is needed." },
    links: [{ title: "Non-overlapping Intervals", difficulty: "Medium", url: "https://leetcode.com/problems/non-overlapping-intervals/" }]
  },
  "w15-lesson-2": {
    overview: "A greedy-choice property says some optimal solution begins with the chosen local decision. Optimal substructure lets the remaining problem be solved optimally.",
    concepts: [
      "An exchange argument transforms an optimal solution into one using the greedy choice without making it worse.",
      "For interval selection, replace an optimal solution's first activity with the earliest-finishing activity. It leaves at least as much room for the rest.",
      "Optimal substructure alone is not enough: a problem can have optimal subproblems yet require comparing multiple choices with dynamic programming."
    ],
    code: `// Half-open intervals: [1,4), [2,3), [3,5).
int earliestEnd = 3;
int nextStart = 3;
System.out.println(nextStart >= earliestEnd); // true`,
    walkthrough: "Replacing [1,4) with [2,3) cannot prevent a later activity that started at or after 4; it can also allow [3,5). That establishes the first greedy choice for this objective.",
    pitfalls: "A sample that works is not a proof. Exchange arguments must preserve feasibility and the objective for all valid inputs.",
    question: { title: "Exchange", prompt: "Why can an earliest-finishing activity replace a later-finishing first activity?", example: "Output: it leaves at least as much time for subsequent activities", hint: "Compare end times." },
    secondQuestion: { title: "Substructure", prompt: "Does optimal substructure alone guarantee a greedy algorithm?", example: "Output: no", hint: "Some problems require comparing multiple choices." },
    links: [{ title: "Non-overlapping Intervals", difficulty: "Medium", url: "https://leetcode.com/problems/non-overlapping-intervals/" }]
  },
  "w15-lesson-3": {
    overview: "Activity selection maximises the number of non-overlapping intervals by choosing the earliest finishing compatible activity.",
    concepts: [
      "Sort activities by end time. Select the first, then each activity whose start is at least the last selected end.",
      "Choosing the earliest end leaves at least as much room as any other first choice. Repeat the argument on the remaining activities.",
      "Sorting costs O(n log n); the selection scan costs O(n). This example treats intervals as half-open."
    ],
    code: `static int selectActivities(int[][] activities) {
    java.util.Arrays.sort(activities, java.util.Comparator.comparingInt(x -> x[1]));
    int count = 0;
    long end = Long.MIN_VALUE;
    for (int[] a : activities) if (a[0] >= end) {
        count++;
        end = a[1];
    }
    return count;
} // start < end; sorts input in place`,
    walkthrough: "For [1,4), [2,3), [3,5), sorting by end picks [2,3) and [3,5), giving 2. An empty input gives 0.",
    pitfalls: "This maximises the number of activities, not total value or duration. Closed intervals may require a strict start > end rule.",
    question: { title: "Schedule", prompt: "Choose as many as possible from [1,2), [2,3), [1,3).", example: "Output: 2", hint: "Touching half-open intervals are compatible." },
    secondQuestion: { title: "Empty schedule", prompt: "How many activities can be selected from an empty list?", example: "Output: 0", hint: "There are no candidates." },
    links: [{ title: "Non-overlapping Intervals", difficulty: "Medium", url: "https://leetcode.com/problems/non-overlapping-intervals/" }]
  },
  "w15-lesson-4": {
    overview: "Fractional knapsack maximises value in a capacity-limited bag when fractions of items may be taken.",
    concepts: [
      "Compute each item's value per unit of weight, then take items in decreasing ratio order until capacity is exhausted.",
      "If the next item does not fit, take the fraction that fits. Exchanging lower-ratio weight for higher-ratio weight cannot reduce value.",
      "Sorting gives O(n log n) time. This rule does not generally solve 0/1 knapsack, where each item is indivisible."
    ],
    code: `// Positive weights, non-negative values and capacity.
double[][] items = {{10, 60}, {20, 100}, {30, 120}}; // weight, value
java.util.Arrays.sort(items,
    (x, y) -> Double.compare(y[1] / y[0], x[1] / x[0]));
double capacity = 50, value = 0;
for (double[] item : items) {
    double taken = Math.min(capacity, item[0]);
    value += taken * item[1] / item[0];
    capacity -= taken;
}
System.out.println(value); // 240.0`,
    walkthrough: "Take weights 10 and 20 for values 60 and 100. The remaining capacity 20 takes two-thirds of the weight-30 item, adding 80, for total 240. Capacity zero yields zero value.",
    pitfalls: "Require positive weights and use floating-point comparisons carefully. The method assumes fractions are allowed.",
    question: { title: "Fractional item", prompt: "An item weighs 10 and is worth 50. What is half of it worth?", example: "Output: 25", hint: "Half the weight carries half the value." },
    secondQuestion: { title: "Choose a ratio", prompt: "Which has higher value per weight: (weight 2,value 6) or (weight 3,value 6)?", example: "Output: the first", hint: "Compare 6/2 and 6/3." },
    links: [{ title: "Maximum Units on a Truck", difficulty: "Easy", url: "https://leetcode.com/problems/maximum-units-on-a-truck/" }]
  },
  "w15-lesson-5": {
    overview: "In unit-time job sequencing, each job has a deadline and profit; at most one job can occupy each time slot.",
    concepts: [
      "For non-negative profits, sort jobs by descending profit and put each in the latest available slot at or before its deadline.",
      "Using the latest slot leaves earlier slots available for jobs with earlier deadlines. Skip a job if no suitable slot remains.",
      "A simple backward slot scan is O(nD) after sorting for D available slots; a disjoint-set structure can speed up finding the latest free slot."
    ],
    code: `// Jobs are {deadline, profit}; unit duration; slots 1..3.
int[][] jobs = {{2, 100}, {1, 50}, {2, 20}};
java.util.Arrays.sort(jobs, (a, b) -> Integer.compare(b[1], a[1]));
boolean[] used = new boolean[4];
int profit = 0;
for (int[] job : jobs) {
    for (int slot = Math.min(job[0], 3); slot >= 1; slot--) {
        if (!used[slot]) { used[slot] = true; profit += job[1]; break; }
    }
}
System.out.println(profit); // 150`,
    walkthrough: "Place profit-100 job in slot 2, then profit-50 job in slot 1. The profit-20 job cannot fit before its deadline, so total profit is 150.",
    pitfalls: "The rule assumes unit durations and a single machine. Arbitrary durations or dependencies require a different formulation.",
    question: { title: "Two jobs", prompt: "Jobs (deadline 1, profit 5) and (deadline 1, profit 8) share one slot. What is the maximum profit?", example: "Output: 8", hint: "Choose the more profitable job." },
    secondQuestion: { title: "Latest slot", prompt: "Why put a job with deadline 3 in slot 3 when available?", example: "Output: it preserves earlier slots for tighter deadlines", hint: "Consider a later job with deadline 1." },
    links: []
  },
  "w15-lesson-6": {
    overview: "Minimum-platform problems ask for the maximum number of trains present at once, given arrival and departure times.",
    concepts: [
      "Sort arrivals and departures independently. Sweep the next event, increasing the active count on arrival and decreasing it on departure.",
      "The highest active count is the required number of platforms. This assumes each train's departure is after its own arrival.",
      "At equal times, decide whether a departing train frees a platform before another arrives. The code below allows reuse at equal times."
    ],
    code: `static int platforms(int[] arrivals, int[] departures) {
    if (arrivals.length != departures.length) throw new IllegalArgumentException();
    int[] a = arrivals.clone(), d = departures.clone();
    java.util.Arrays.sort(a); java.util.Arrays.sort(d);
    int i = 0, j = 0, active = 0, best = 0;
    while (i < a.length) {
        if (j < d.length && d[j] <= a[i]) { active--; j++; }
        else { active++; best = Math.max(best, active); i++; }
    }
    return best;
} // assumes each arrival < its paired departure`,
    walkthrough: "For arrivals [1,2] and departures [2,3], a departure at 2 is processed before the arrival at 2, so one platform suffices. For arrivals [1,2] and departures [3,4], two are needed.",
    pitfalls: "Different problems treat equal arrival and departure times differently. Validate the paired intervals if inputs are not guaranteed valid.",
    question: { title: "Overlap", prompt: "How many platforms are needed for [1,3) and [2,4)?", example: "Output: 2", hint: "Both trains are present between 2 and 3." },
    secondQuestion: { title: "Touching", prompt: "How many are needed for [1,2) and [2,3)?", example: "Output: 1", hint: "The first leaves before the second occupies the platform." },
    links: []
  },
  "w15-lesson-7": {
    overview: "Meeting scheduling uses interval models to answer questions such as selecting the most meetings or finding rooms for all meetings.",
    concepts: [
      "To maximise meetings in one room, sort by finish time and select each compatible interval.",
      "To host all meetings with the fewest rooms, find the maximum overlap using a heap of end times or a sweep of events.",
      "These are different objectives: selecting a subset and allocating rooms to every meeting need different answers."
    ],
    code: `// Maximum non-overlapping half-open meetings.
java.util.Arrays.sort(meetings, java.util.Comparator.comparingInt(m -> m[1]));
long end = Long.MIN_VALUE;
int selected = 0;
for (int[] m : meetings) if (m[0] >= end) {
    selected++;
    end = m[1];
} // assumes start < end`,
    walkthrough: "For [0,3), [1,2), [2,4), one room can hold two selected meetings: [1,2) and [2,4). Hosting all three needs two rooms.",
    pitfalls: "Do not confuse maximum selected meetings with minimum rooms needed for all meetings. Decide whether endpoints that touch overlap.",
    question: { title: "One room", prompt: "How many of [0,2), [1,3), [2,4) can fit in one room?", example: "Output: 2", hint: "Choose the two that touch at 2." },
    secondQuestion: { title: "All meetings", prompt: "How many rooms host [0,2) and [1,3)?", example: "Output: 2", hint: "They overlap from 1 to 2." },
    links: [{ title: "Non-overlapping Intervals", difficulty: "Medium", url: "https://leetcode.com/problems/non-overlapping-intervals/" }]
  },
  "w15-lesson-8": {
    overview: "Huffman coding builds an optimal prefix-free binary code for known symbol frequencies by repeatedly combining the two smallest weights.",
    concepts: [
      "Place frequencies in a min-heap. Remove the two smallest, create a parent whose weight is their sum, and put that parent back until one tree remains.",
      "Label left and right edges 0 and 1. A symbol's root-to-leaf path is its code; no leaf code is a prefix of another.",
      "With a heap, building the tree takes O(k log k) for k symbols. Equal frequencies may yield different but equally optimal codes."
    ],
    code: `java.util.PriorityQueue<Integer> weights = new java.util.PriorityQueue<>();
weights.add(1); weights.add(2); weights.add(3);
int cost = 0;
while (weights.size() > 1) {
    int merged = weights.remove() + weights.remove();
    cost += merged;
    weights.add(merged);
}
System.out.println(cost); // 9`,
    walkthrough: "For frequencies 1,2,3, combine 1+2=3, then 3+3=6. Total weighted path length is 3+6=9. One code assignment is 00,01,1.",
    pitfalls: "The snippet computes merge cost, not the actual codes; store tree nodes to recover codes. Define the single-symbol encoding and avoid integer overflow for large frequencies.",
    question: { title: "First merge", prompt: "Which frequencies combine first among [2,5,7]?", example: "Output: 2 and 5", hint: "Remove the two smallest." },
    secondQuestion: { title: "Prefix-free", prompt: "Can code 0 coexist with code 01 in a prefix-free code?", example: "Output: no", hint: "0 is a prefix of 01." },
    links: []
  },
  "w15-lesson-9": {
    overview: "Gas Station asks for a starting station from which a circular route can be completed using gas gained and spent at each station.",
    concepts: [
      "Let net[i]=gas[i]−cost[i]. If the total net is negative, no starting station can complete the route.",
      "If a candidate's running tank becomes negative at i, none of the stations between that candidate and i can be a valid start; try i+1.",
      "A single pass uses O(n) time and O(1) space. The example uses long for cumulative differences."
    ],
    code: `static int startStation(int[] gas, int[] cost) {
    if (gas.length == 0 || gas.length != cost.length)
        throw new IllegalArgumentException("nonempty equal-length arrays required");
    long total = 0, tank = 0;
    int start = 0;
    for (int i = 0; i < gas.length; i++) {
        long net = (long) gas[i] - cost[i];
        total += net;
        tank += net;
        if (tank < 0) { start = i + 1; tank = 0; }
    }
    return total < 0 ? -1 : start;
} // non-negative gas and cost`,
    walkthrough: "For gas [1,2,3] and cost [2,2,2], starting at 0 fails immediately; starting at 1 yields net 0, then +1, then -1 and completes the circle. If total gas is less than total cost, return -1.",
    pitfalls: "The initial tank is empty. A non-negative total is necessary and sufficient for some start under the stated model; it does not mean every station works.",
    question: { title: "Impossible route", prompt: "Can gas [1,1] cover costs [2,1]?", example: "Output: no", hint: "Compare total gas and cost." },
    secondQuestion: { title: "One station", prompt: "With one station gas 3 and cost 2, which start works?", example: "Output: 0", hint: "The single station provides enough fuel." },
    links: [{ title: "Gas Station", difficulty: "Medium", url: "https://leetcode.com/problems/gas-station/" }]
  },
  "w15-lesson-10": {
    overview: "Jump Game asks whether the last index is reachable when each array value gives the maximum forward jump from that index.",
    concepts: [
      "Track the farthest index reachable so far. If the current index exceeds it, no earlier reachable jump can reach this position.",
      "Otherwise extend farthest with i+a[i]. If it reaches the final index, the answer is true.",
      "This reachability scan takes O(n) time and O(1) extra space. The minimum-jumps variant requires tracking the end of each reachable layer."
    ],
    code: `static boolean canJump(int[] a) {
    if (a.length == 0) return false;
    long farthest = 0;
    for (int i = 0; i < a.length && i <= farthest; i++) {
        farthest = Math.max(farthest, (long) i + a[i]);
        if (farthest >= a.length - 1) return true;
    }
    return false;
} // non-negative jumps`,
    walkthrough: "For [2,3,1,1,4], index 0 reaches 2, then index 1 reaches 4, so the end is reachable. For [1,0,1], the scan stops before index 2.",
    pitfalls: "Farthest reach answers possibility, not the number of jumps. Values must be non-negative for this formulation.",
    question: { title: "Reachable", prompt: "Can [2,0,1] reach its last index?", example: "Output: yes", hint: "Jump directly from 0 to 2." },
    secondQuestion: { title: "Blocked", prompt: "Can [1,0,1] reach its last index?", example: "Output: no", hint: "Index 1 cannot advance." },
    links: [{ title: "Jump Game", difficulty: "Medium", url: "https://leetcode.com/problems/jump-game/" }, { title: "Jump Game II", difficulty: "Medium", url: "https://leetcode.com/problems/jump-game-ii/" }]
  },
  "w15-lesson-11": {
    overview: "Candy distribution gives each child at least one candy, and a higher-rated child must receive more than each adjacent lower-rated child.",
    concepts: [
      "Start everyone at one candy. Scan left to right, increasing a child's count when their rating exceeds the left neighbour.",
      "Scan right to left, increasing counts as needed when a rating exceeds the right neighbour. Take the maximum of existing and required counts.",
      "The two passes satisfy both directions with the minimum counts: O(n) time and O(n) space."
    ],
    code: `static long candy(int[] ratings) {
    int n = ratings.length;
    int[] candies = new int[n];
    java.util.Arrays.fill(candies, 1);
    for (int i = 1; i < n; i++)
        if (ratings[i] > ratings[i - 1]) candies[i] = candies[i - 1] + 1;
    for (int i = n - 2; i >= 0; i--)
        if (ratings[i] > ratings[i + 1])
            candies[i] = Math.max(candies[i], candies[i + 1] + 1);
    long total = 0;
    for (int x : candies) total += x;
    return total;
}`,
    walkthrough: "For ratings [1,0,2], left-to-right gives [1,1,2]; right-to-left raises the first child to 2, yielding [2,1,2] and total 5. Equal adjacent ratings need not receive equal candy.",
    pitfalls: "Compare only adjacent children, and do not overwrite a larger requirement from the first pass with a smaller one.",
    question: { title: "Valley", prompt: "Find the minimum candy total for ratings [1,0,2].", example: "Output: 5", hint: "Both neighbours of 0 need more than one." },
    secondQuestion: { title: "Equal ratings", prompt: "Find the minimum candy total for [2,2].", example: "Output: 2", hint: "Equal ratings impose no greater-than constraint." },
    links: [{ title: "Candy", difficulty: "Hard", url: "https://leetcode.com/problems/candy/" }]
  },
  "w15-lesson-12": {
    overview: "Assign Cookies maximises satisfied children when each child needs a minimum cookie size and each cookie can be used once.",
    concepts: [
      "Sort greed factors and cookie sizes. Try to satisfy the least demanding unsatisfied child with the smallest available cookie that fits.",
      "A cookie too small for the current least demanding child cannot satisfy any remaining child, so discard it.",
      "Sorting dominates at O(n log n + m log m); the scan is O(n+m)."
    ],
    code: `static int assign(int[] greed, int[] cookies) {
    java.util.Arrays.sort(greed);
    java.util.Arrays.sort(cookies);
    int child = 0;
    for (int cookie : cookies) {
        if (child < greed.length && cookie >= greed[child]) child++;
    }
    return child;
} // sorts both input arrays`,
    walkthrough: "For greed [1,2,3] and cookies [1,1], the first cookie satisfies greed 1; the second is too small for greed 2, so one child is satisfied. With greed [1,2] and cookies [2,3], both are satisfied.",
    pitfalls: "Do not assign the same cookie twice. The code sorts its input arrays in place.",
    question: { title: "Match cookies", prompt: "How many children with greed [1,2] can cookies [1,2] satisfy?", example: "Output: 2", hint: "Match smallest suitable pairs." },
    secondQuestion: { title: "Too small", prompt: "Can a cookie of size 1 satisfy greed 2?", example: "Output: no", hint: "Cookie size must meet or exceed greed." },
    links: [{ title: "Assign Cookies", difficulty: "Easy", url: "https://leetcode.com/problems/assign-cookies/" }]
  },
  "w15-lesson-13": {
    overview: "Greedy makes a proven local choice; dynamic programming compares overlapping subproblems when a local choice is not sufficient.",
    concepts: [
      "Fractional knapsack permits portions, so choosing the highest value-to-weight ratio is optimal. In 0/1 knapsack, a locally best ratio may block a better combination.",
      "For capacity 50 and items (weight,value) (10,60), (20,100), (30,120), ratio-greedy 0/1 chooses the first two for 160; the last two give 220.",
      "Dynamic programming keeps the best result for each capacity and item prefix, combining alternative choices instead of committing prematurely."
    ],
    code: `// 0/1 knapsack counterexample:
int greedyValue = 60 + 100; // weights 10 + 20
int betterValue = 100 + 120; // weights 20 + 30
System.out.println(betterValue > greedyValue); // true`,
    walkthrough: "Both 0/1 selections fit capacity 50, but the ratio-first choice yields 160 while choosing weights 20 and 30 yields 220. In the fractional version, part of the last item can be taken and greedy is valid.",
    pitfalls: "A greedy counterexample disproves that rule, not every possible greedy strategy. Define whether items are divisible.",
    question: { title: "Counterexample", prompt: "For the example above, which value is larger: 160 or 220?", example: "Output: 220", hint: "Compare the complete selections." },
    secondQuestion: { title: "Divide items", prompt: "Does fractional knapsack allow taking part of an item?", example: "Output: yes", hint: "That distinguishes it from 0/1 knapsack." },
    links: [{ title: "Partition Equal Subset Sum", difficulty: "Medium", url: "https://leetcode.com/problems/partition-equal-subset-sum/" }]
  }
};
