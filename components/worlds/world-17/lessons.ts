import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldSeventeenLessons: Record<string, Topic> = {
  "w17-lesson-1": {
    overview: "Dynamic programming (DP) solves a problem by defining smaller states and reusing their answers instead of repeatedly solving them.",
    concepts: [
      "Define what each state means, write a transition between states, and specify base cases. Then decide how to evaluate states in dependency order.",
      "DP is useful when subproblems overlap and an optimal solution can be assembled from optimal smaller solutions.",
      "Fibonacci is a simple example: F(n)=F(n−1)+F(n−2), with F(0)=0 and F(1)=1."
    ],
    code: `static long fib(int n) {
    if (n < 0 || n > 92) throw new IllegalArgumentException("n must be 0..92");
    if (n == 0) return 0;
    long a = 0, b = 1;
    for (int i = 2; i <= n; i++) {
        long next = a + b; a = b; b = next;
    }
    return b;
}`,
    walkthrough: "Starting with 0 and 1, the next values are 1,2,3,5. Thus F(5)=5; F(0)=0 is a base case.",
    pitfalls: "A DP state must include all information needed for future decisions. This code limits n to keep the result within long.",
    question: { title: "Fibonacci", prompt: "Calculate F(6) with F(0)=0 and F(1)=1.", example: "Output: 8", hint: "Add the previous two values." },
    secondQuestion: { title: "Base case", prompt: "What is F(0) under this definition?", example: "Output: 0", hint: "It is given directly." },
    links: [{ title: "Fibonacci Number", difficulty: "Easy", url: "https://leetcode.com/problems/fibonacci-number/" }]
  },
  "w17-lesson-2": {
    overview: "Overlapping subproblems occur when different branches of a solution need the answer to the same smaller problem.",
    concepts: [
      "Naive fib(4) calls fib(2) directly and also through fib(3). Without reuse, fib(2) is computed more than once.",
      "Cache results by state so each distinct subproblem is evaluated once. For Fibonacci, only n+1 states are needed.",
      "Do not confuse overlap with mere recursion: a divide-and-conquer algorithm may have independent subproblems and gain little from memoisation."
    ],
    code: `// fib(4) = fib(3) + fib(2)
// fib(3) = fib(2) + fib(1)
int[] fib = {0, 1, 1, 2, 3};
System.out.println(fib[2]); // computed once, reused`,
    walkthrough: "Both branches need F(2)=1. A table stores it once and reuses it; F(4)=F(3)+F(2)=2+1=3.",
    pitfalls: "A cache key must identify the entire subproblem. Reusing an answer for different constraints produces incorrect results.",
    question: { title: "Repeated state", prompt: "Which state appears twice in the naive recursion tree for F(4)?", example: "Output: F(2)", hint: "Expand F(3)." },
    secondQuestion: { title: "Distinct states", prompt: "How many Fibonacci states F(0) through F(4) exist?", example: "Output: 5", hint: "Count both endpoints." },
    links: [{ title: "Fibonacci Number", difficulty: "Easy", url: "https://leetcode.com/problems/fibonacci-number/" }]
  },
  "w17-lesson-3": {
    overview: "Memoisation is top-down recursion with a cache; tabulation fills states bottom-up in dependency order.",
    concepts: [
      "Memoisation computes a state only when requested, then stores it. A separate visited marker avoids confusing an uncomputed state with a valid zero answer.",
      "Tabulation starts from base cases and fills larger states after their dependencies are ready.",
      "Both can have the same asymptotic complexity, but memoisation uses recursion stack space and may skip unreachable states."
    ],
    code: `static long fibMemo(int n, long[] memo) {
    if (n < 2) return n;
    if (memo[n] != -1) return memo[n];
    return memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
}
// For 0 <= n <= 92, fill a long[n+1] array with -1 before calling.`,
    walkthrough: "For n=4, computing F(3) stores F(2); the later request for F(2) reads the cache. A bottom-up table would fill F(0), F(1), then F(2) through F(4).",
    pitfalls: "Use a sentinel that cannot be a legitimate result, or a separate visited array. Validate n and cache size in production code.",
    question: { title: "Evaluation order", prompt: "Which approach starts from base cases and fills a table?", example: "Output: tabulation", hint: "It is bottom-up." },
    secondQuestion: { title: "Reuse", prompt: "What does memoisation do on a second request for a computed state?", example: "Output: returns the cached answer", hint: "It avoids recomputation." },
    links: [{ title: "Fibonacci Number", difficulty: "Easy", url: "https://leetcode.com/problems/fibonacci-number/" }]
  },
  "w17-lesson-4": {
    overview: "Space optimisation discards DP states once no later transition needs them.",
    concepts: [
      "Fibonacci needs only the two preceding values, so two rolling variables replace an entire array.",
      "For 0/1 knapsack, one array is possible if capacities are processed downward, preventing the current item from being reused.",
      "Optimising space can make reconstructing the actual choices harder; retain decisions or recompute when reconstruction is required."
    ],
    code: `long previous = 0, current = 1;
for (int i = 2; i <= 5; i++) {
    long next = previous + current;
    previous = current;
    current = next;
}
System.out.println(current); // F(5)=5`,
    walkthrough: "The pair changes from (0,1) to (1,1), (1,2), (2,3), then (3,5). Only two previous results are needed.",
    pitfalls: "Changing iteration direction can change the recurrence. Rolling storage may not preserve enough information to reconstruct a solution.",
    question: { title: "Rolling values", prompt: "If previous=2 and current=3, what is the next Fibonacci value?", example: "Output: 5", hint: "Add the two values." },
    secondQuestion: { title: "0/1 direction", prompt: "Why update capacities downward for a 0/1 item?", example: "Output: to avoid using that item more than once", hint: "Read values from the previous item iteration." },
    links: [{ title: "Climbing Stairs", difficulty: "Easy", url: "https://leetcode.com/problems/climbing-stairs/" }]
  },
  "w17-lesson-5": {
    overview: "Climbing Stairs counts ways to reach step n when each move climbs one or two steps.",
    concepts: [
      "The last move to step n came from n−1 or n−2, so ways[n]=ways[n−1]+ways[n−2].",
      "There is one way to stay at step 0: make no moves. Step 1 also has one way.",
      "A rolling implementation takes O(n) time and O(1) space; counts grow quickly."
    ],
    code: `static long ways(int n) {
    if (n < 0 || n > 91) throw new IllegalArgumentException("n must be 0..91");
    if (n == 0) return 1;
    long prev = 1, current = 1;
    for (int i = 2; i <= n; i++) {
        long next = prev + current; prev = current; current = next;
    }
    return current;
}`,
    walkthrough: "For n=3, the ways are 1+1+1, 1+2 and 2+1, giving 3. For n=0, the empty sequence is one way.",
    pitfalls: "Order of steps matters: 1+2 and 2+1 are different ways. State the n=0 convention.",
    question: { title: "Three steps", prompt: "How many ways climb 3 steps using 1 or 2 at a time?", example: "Output: 3", hint: "List 1+1+1, 1+2 and 2+1." },
    secondQuestion: { title: "Two steps", prompt: "How many ways climb 2 steps?", example: "Output: 2", hint: "Use 1+1 or 2." },
    links: [{ title: "Climbing Stairs", difficulty: "Easy", url: "https://leetcode.com/problems/climbing-stairs/" }]
  },
  "w17-lesson-6": {
    overview: "In a common Frog Jump variant, a frog moves one or two positions and pays the absolute height difference for each jump.",
    concepts: [
      "Let dp[i] be the minimum cost to reach i. The last jump came from i−1 or i−2, so choose the smaller valid cost.",
      "Set dp[0]=0. For i=1, only the one-step predecessor exists.",
      "The scan takes O(n) time. Two rolling values suffice if only the minimum cost is needed."
    ],
    code: `static long frog(int[] height) {
    if (height.length == 0) throw new IllegalArgumentException("empty heights");
    long[] dp = new long[height.length];
    for (int i = 1; i < height.length; i++) {
        dp[i] = dp[i - 1] + Math.abs((long) height[i] - height[i - 1]);
        if (i >= 2) dp[i] = Math.min(dp[i],
            dp[i - 2] + Math.abs((long) height[i] - height[i - 2]));
    }
    return dp[height.length - 1];
}`,
    walkthrough: "For heights [10,30,20], jumping directly from 10 to 20 costs 10; jumping via 30 costs 20+10=30. One starting stone has cost 0.",
    pitfalls: "This is the one-or-two-step height-cost variant, not every problem named Frog Jump. Cast before subtraction to avoid int overflow.",
    question: { title: "Choose a jump", prompt: "Find the minimum cost for heights [10,30,20].", example: "Output: 10", hint: "A direct two-step jump is allowed." },
    secondQuestion: { title: "Start only", prompt: "What is the cost for one stone?", example: "Output: 0", hint: "No jump is needed." },
    links: []
  },
  "w17-lesson-7": {
    overview: "House Robber maximises the amount selected from houses in a line without selecting adjacent houses.",
    concepts: [
      "For each house choose between skipping it and taking it plus the best answer through two positions earlier.",
      "Use dp[i]=max(dp[i−1], value[i]+dp[i−2]), with an empty prefix worth zero. Only two previous answers are needed.",
      "Time is O(n), auxiliary space O(1). The example allows choosing no houses, so negative values are never required."
    ],
    code: `static long rob(int[] values) {
    long before = 0, current = 0;
    for (int value : values) {
        long next = Math.max(current, before + value);
        before = current; current = next;
    }
    return current;
}`,
    walkthrough: "For [2,7,9,3,1], choose 2,9,1 for 12. For [2,1], choose 2. The two chosen houses must never be adjacent.",
    pitfalls: "This handles a line, not a circle where first and last are also adjacent. Widen totals if sums can exceed int.",
    question: { title: "Select houses", prompt: "Find the best non-adjacent sum in [2,1,3].", example: "Output: 5", hint: "Choose the first and third." },
    secondQuestion: { title: "Adjacent", prompt: "Can both values in [4,5] be chosen?", example: "Output: no", hint: "They are adjacent." },
    links: [{ title: "House Robber", difficulty: "Medium", url: "https://leetcode.com/problems/house-robber/" }]
  },
  "w17-lesson-8": {
    overview: "Knapsack chooses items subject to a capacity. In 0/1 knapsack each item is used at most once; unbounded knapsack permits reuse.",
    concepts: [
      "For 0/1 knapsack, compare skipping an item with taking it plus the best value at the remaining capacity from earlier items.",
      "A one-dimensional 0/1 table updates capacity downward. For unbounded reuse, capacity is updated upward so the same item can contribute again.",
      "For n items and integer capacity C, standard DP takes O(nC) time and O(C) space."
    ],
    code: `// 0/1 items with positive integer weights and non-negative values.
long[] dp = new long[capacity + 1];
for (int i = 0; i < weights.length; i++)
    for (int c = capacity; c >= weights[i]; c--)
        dp[c] = Math.max(dp[c], dp[c - weights[i]] + values[i]);
// dp[capacity] is the best value with capacity at most capacity.`,
    walkthrough: "With one item of weight 2 and value 3, capacity 4 gives 3 in 0/1 knapsack, not 6. In the unbounded variant the same item can be used twice for 6.",
    pitfalls: "The iteration direction determines whether an item can be reused. Capacity-based DP is pseudo-polynomial in the numerical capacity.",
    question: { title: "0/1", prompt: "One item weighs 2 and is worth 3. What is the 0/1 answer at capacity 4?", example: "Output: 3", hint: "Use the item at most once." },
    secondQuestion: { title: "Unbounded", prompt: "What is the unbounded answer for the same item and capacity?", example: "Output: 6", hint: "Two copies fit." },
    links: [{ title: "Partition Equal Subset Sum", difficulty: "Medium", url: "https://leetcode.com/problems/partition-equal-subset-sum/" }]
  },
  "w17-lesson-9": {
    overview: "Subset Sum asks whether some elements add to a target; equal partition asks whether a set can be split into two equal-sum groups.",
    concepts: [
      "For non-negative integers, maintain reachable sums. Start with reachable[0]=true and update downward for each value so each item is used once.",
      "For equal partition, an odd total is impossible; otherwise search for a subset summing to total/2.",
      "For target T, the standard method uses O(nT) time and O(T) space. Negative values require a different state range."
    ],
    code: `static boolean subsetSum(int[] a, int target) {
    if (target < 0) throw new IllegalArgumentException("negative target");
    boolean[] possible = new boolean[target + 1];
    possible[0] = true;
    for (int x : a) {
        if (x < 0) throw new IllegalArgumentException("negative value");
        for (int sum = target; sum >= x; sum--)
            possible[sum] |= possible[sum - x];
    }
    return possible[target];
}`,
    walkthrough: "For [1,5,11,5], total 22 means the target is 11, achieved by [11] or [1,5,5]. For [1,2], total 3 is odd, so equal partition is impossible.",
    pitfalls: "Update downward for 0/1 selection. A huge target can make the table impractical even when n is small.",
    question: { title: "Subset", prompt: "Can [2,3,7] make sum 5?", example: "Output: yes, 2+3", hint: "Each value may be used once." },
    secondQuestion: { title: "Odd total", prompt: "Can [1,2] be split into equal-sum groups?", example: "Output: no", hint: "Their total is odd." },
    links: [{ title: "Partition Equal Subset Sum", difficulty: "Medium", url: "https://leetcode.com/problems/partition-equal-subset-sum/" }]
  },
  "w17-lesson-10": {
    overview: "Coin Change finds a minimum number of coins for an amount; rod cutting maximises revenue by selecting piece lengths.",
    concepts: [
      "For positive reusable coins, dp[amount] is one plus the smallest dp[amount−coin] among coins that fit.",
      "Set dp[0]=0 and mark unreachable states explicitly. For rod cutting, replace the minimum with a maximum over available piece values.",
      "For n coin types and amount A, standard DP takes O(nA) time and O(A) space."
    ],
    code: `static int minCoins(int[] coins, int amount) {
    if (amount < 0) throw new IllegalArgumentException("negative amount");
    int[] dp = new int[amount + 1];
    java.util.Arrays.fill(dp, amount + 1);
    dp[0] = 0;
    for (int c : coins) {
        if (c <= 0) throw new IllegalArgumentException("coins must be positive");
        for (int x = c; x <= amount; x++)
            dp[x] = Math.min(dp[x], dp[x - c] + 1);
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
    walkthrough: "With coins [1,3,4], amount 6 needs two coins 3+3; greedy 4+1+1 uses three. With coin [2], amount 3 is unreachable.",
    pitfalls: "The code minimises coin count with unlimited positive coins; counting combinations or limiting coin supply uses different transitions.",
    question: { title: "Minimum coins", prompt: "Using [1,3,4], make 6 with the fewest coins.", example: "Output: 2", hint: "Use 3 twice." },
    secondQuestion: { title: "Unreachable", prompt: "Can [2] make 3?", example: "Output: no", hint: "Any sum of twos is even." },
    links: [{ title: "Coin Change", difficulty: "Medium", url: "https://leetcode.com/problems/coin-change/" }]
  },
  "w17-lesson-11": {
    overview: "The longest common subsequence (LCS) keeps character order in two strings but may skip characters.",
    concepts: [
      "Let dp[i][j] be the LCS length of the first i and j characters. Equal final characters contribute 1+dp[i−1][j−1].",
      "When final characters differ, choose max(dp[i−1][j], dp[i][j−1]). An empty prefix has LCS length zero.",
      "The table takes O(mn) time and space; rolling rows reduce length-only space to O(n)."
    ],
    code: `static int lcs(String a, String b) {
    int[][] dp = new int[a.length()+1][b.length()+1];
    for (int i = 1; i <= a.length(); i++)
        for (int j = 1; j <= b.length(); j++)
            dp[i][j] = a.charAt(i-1) == b.charAt(j-1)
                ? 1 + dp[i-1][j-1] : Math.max(dp[i-1][j], dp[i][j-1]);
    return dp[a.length()][b.length()];
}`,
    walkthrough: "For \"abcde\" and \"ace\", the common subsequence \"ace\" has length 3. For \"abc\" and \"xyz\", no characters match, so the length is 0.",
    pitfalls: "A subsequence need not be contiguous. This method returns length, not the actual subsequence, and compares UTF-16 code units.",
    question: { title: "LCS length", prompt: "Find the LCS length of \"abc\" and \"ac\".", example: "Output: 2", hint: "\"ac\" preserves order." },
    secondQuestion: { title: "No matches", prompt: "Find the LCS length of \"a\" and \"b\".", example: "Output: 0", hint: "No character is shared." },
    links: [{ title: "Longest Common Subsequence", difficulty: "Medium", url: "https://leetcode.com/problems/longest-common-subsequence/" }]
  },
  "w17-lesson-12": {
    overview: "The longest increasing subsequence (LIS) keeps the original order while choosing a strictly increasing sequence of values.",
    concepts: [
      "A simple DP sets dp[i] to one plus the largest dp[j] for j<i and a[j]<a[i]. This costs O(n²).",
      "An O(n log n) method keeps the smallest possible tail for an increasing subsequence of each length and uses binary search to replace a tail.",
      "The tails array represents best possible endings; its contents are not necessarily an actual LIS."
    ],
    code: `static int lis(int[] a) {
    int[] tails = new int[a.length];
    int size = 0;
    for (int x : a) {
        int left = 0, right = size;
        while (left < right) {
            int mid = left + (right-left)/2;
            if (tails[mid] < x) left = mid + 1; else right = mid;
        }
        tails[left] = x;
        if (left == size) size++;
    }
    return size;
}`,
    walkthrough: "For [3,1,2,4], an LIS is [1,2,4], length 3. For [2,2], strict increase allows only one of the equal values.",
    pitfalls: "Use the first tail ≥ x for strictly increasing subsequences; a non-decreasing variant needs a different bound.",
    question: { title: "Find LIS", prompt: "Find the LIS length of [3,1,2,4].", example: "Output: 3", hint: "Choose 1,2,4." },
    secondQuestion: { title: "Equals", prompt: "Find the strictly increasing LIS length of [2,2].", example: "Output: 1", hint: "Equal values are not strictly increasing." },
    links: [{ title: "Longest Increasing Subsequence", difficulty: "Medium", url: "https://leetcode.com/problems/longest-increasing-subsequence/" }]
  },
  "w17-lesson-13": {
    overview: "Edit distance counts the minimum insertions, deletions and substitutions needed to transform one string into another.",
    concepts: [
      "Let dp[i][j] be the cost to transform the first i characters into the first j. Empty prefixes need i deletions or j insertions.",
      "Matching final characters need no extra operation. Otherwise take one plus the minimum of deleting, inserting or replacing.",
      "The standard table takes O(mn) time and space; rolling rows can reduce space when only the distance is required."
    ],
    code: `static int editDistance(String a, String b) {
    int[][] dp = new int[a.length()+1][b.length()+1];
    for (int i=0; i<=a.length(); i++) dp[i][0]=i;
    for (int j=0; j<=b.length(); j++) dp[0][j]=j;
    for (int i=1; i<=a.length(); i++)
        for (int j=1; j<=b.length(); j++)
            dp[i][j] = a.charAt(i-1)==b.charAt(j-1) ? dp[i-1][j-1]
                : 1 + Math.min(dp[i-1][j-1], Math.min(dp[i-1][j], dp[i][j-1]));
    return dp[a.length()][b.length()];
}`,
    walkthrough: "Transform \"cat\" to \"cut\" by replacing a with u, so distance is 1. Transform \"a\" to an empty string by one deletion.",
    pitfalls: "The example treats each operation as cost 1 and compares UTF-16 code units. A different cost model needs a different recurrence.",
    question: { title: "Replace", prompt: "Find the edit distance from \"cat\" to \"cut\".", example: "Output: 1", hint: "Replace a with u." },
    secondQuestion: { title: "Delete", prompt: "Find the edit distance from \"ab\" to \"a\".", example: "Output: 1", hint: "Delete b." },
    links: [{ title: "Edit Distance", difficulty: "Medium", url: "https://leetcode.com/problems/edit-distance/" }]
  },
  "w17-lesson-14": {
    overview: "Matrix chain multiplication chooses parentheses that minimise scalar multiplications while preserving matrix order.",
    concepts: [
      "For matrices Ai of dimensions p[i−1]×p[i], let dp[i][j] be the minimum cost to multiply Ai through Aj.",
      "Try every split k between i and j: dp[i][k]+dp[k+1][j]+p[i−1]×p[k]×p[j]. A single matrix costs zero.",
      "Fill shorter chains before longer ones. Standard time is O(n³) and space O(n²)."
    ],
    code: `// Matrices A: 10x20, B: 20x30, C: 30x40.
long leftFirst = 10L*20*30 + 10L*30*40;
long rightFirst = 20L*30*40 + 10L*20*40;
System.out.println(leftFirst);  // 18000
System.out.println(rightFirst); // 32000`,
    walkthrough: "Multiplying (AB)C costs 6000+12000=18000 operations; A(BC) costs 24000+8000=32000. Both produce the same dimensions, but the cost differs.",
    pitfalls: "Matrix multiplication is associative but not commutative: do not reorder matrices. Use a sufficiently wide type for dimension products.",
    question: { title: "Compare costs", prompt: "Which parenthesisation is cheaper in the example?", example: "Output: (AB)C", hint: "Compare 18000 and 32000." },
    secondQuestion: { title: "Base case", prompt: "How many multiplications are required for a chain of one matrix?", example: "Output: 0", hint: "There is nothing to multiply it by." },
    links: []
  },
  "w17-lesson-15": {
    overview: "Grid DP combines answers from earlier cells, often moving only right and down.",
    concepts: [
      "For unique paths, ways[r][c]=ways[r−1][c]+ways[r][c−1], with a single starting path at the top-left.",
      "Obstacles contribute zero paths. For minimum path sum, replace addition of ways with the minimum predecessor cost plus the current cell's cost.",
      "A full table takes O(RC) time and space; a rolling row can reduce extra space to O(C)."
    ],
    code: `static long paths(int rows, int cols) {
    if (rows <= 0 || cols <= 0) throw new IllegalArgumentException("invalid grid");
    long[] dp = new long[cols];
    dp[0] = 1;
    for (int r = 0; r < rows; r++)
        for (int c = 1; c < cols; c++) dp[c] += dp[c - 1];
    return dp[cols - 1];
} // counts must fit long`,
    walkthrough: "A 2×3 grid has three paths: RRD, RDR and DRR. A 1×1 grid has one path, staying at the start.",
    pitfalls: "This code has no obstacles and assumes right/down moves only. Large path counts overflow long.",
    question: { title: "Paths", prompt: "How many right/down paths cross a 2×2 grid from top-left to bottom-right?", example: "Output: 2", hint: "Use RD or DR." },
    secondQuestion: { title: "Single cell", prompt: "How many paths are there in a 1×1 grid?", example: "Output: 1", hint: "The start is already the destination." },
    links: [{ title: "Unique Paths", difficulty: "Medium", url: "https://leetcode.com/problems/unique-paths/" }, { title: "Minimum Path Sum", difficulty: "Medium", url: "https://leetcode.com/problems/minimum-path-sum/" }]
  },
  "w17-lesson-16": {
    overview: "Tree DP combines answers from child subtrees. DAG DP combines answers in topological order.",
    concepts: [
      "For a tree independent-set problem, keep two values per node: best when taking the node and best when skipping it.",
      "Taking a node forces each child to be skipped; skipping it permits the better of taking or skipping each child.",
      "Process children before their parent. General directed graphs with cycles need extra treatment and cannot be processed by a simple topological pass."
    ],
    code: `// Returns {skip, take}; Node has value, left, right.
static long[] treeRob(Node node) {
    if (node == null) return new long[]{0, 0};
    long[] l = treeRob(node.left), r = treeRob(node.right);
    long skip = Math.max(l[0], l[1]) + Math.max(r[0], r[1]);
    long take = node.value + l[0] + r[0];
    return new long[]{skip, take};
}`,
    walkthrough: "For root 3 with leaf children 2 and 4, taking the root gives 3; skipping it permits both children for 6. A leaf of value 5 has states [0,5].",
    pitfalls: "The example assumes a tree and allows selecting no nodes. A graph with shared descendants cannot be treated as independent tree subproblems.",
    question: { title: "Choose nodes", prompt: "Root 3 has leaf children 2 and 4. What is the best non-adjacent sum?", example: "Output: 6", hint: "Compare choosing the root with choosing both children." },
    secondQuestion: { title: "Leaf states", prompt: "What are [skip,take] for a leaf of value 5?", example: "Output: [0,5]", hint: "It has no children." },
    links: [{ title: "House Robber", difficulty: "Medium", url: "https://leetcode.com/problems/house-robber/" }]
  },
  "w17-lesson-17": {
    overview: "Bitmask DP represents a small set of chosen items with bits; digit DP counts numbers by processing digits under constraints.",
    concepts: [
      "Bit i indicates whether item i is selected. A state may combine a mask with a last item, such as dp[mask][last] for small travelling-salesperson problems.",
      "Digit DP commonly tracks position, whether the prefix is still tight to a bound, and problem-specific information such as digit sum.",
      "Bitmask states grow exponentially, often O(n2^n). Digit DP can have far fewer states than enumerating every number below a large bound."
    ],
    code: `int mask = 0;
mask |= 1 << 1; // select item 1
mask |= 1 << 3; // select item 3
boolean selected = (mask & (1 << 1)) != 0;
System.out.println(mask);     // 10
System.out.println(selected); // true`,
    walkthrough: "Selecting items 1 and 3 sets binary bits 0010 and 1000, giving mask 1010 (decimal 10). In digit DP, a tight prefix must not choose a digit larger than the corresponding bound digit.",
    pitfalls: "A Java int has 32 bits and shift counts are masked; use long or another representation when needed. Leading-zero handling matters in digit DP.",
    question: { title: "Mask", prompt: "What decimal mask selects only bits 0 and 2?", example: "Output: 5", hint: "1 + 4." },
    secondQuestion: { title: "Tight prefix", prompt: "When a prefix already equals the bound's prefix, may the next digit exceed the bound digit?", example: "Output: no", hint: "That would exceed the bound." },
    links: []
  },
  "w17-lesson-18": {
    overview: "Advanced DP optimisations exploit additional structure to reduce the number or cost of transitions.",
    concepts: [
      "A monotonic deque can optimise some sliding-window transitions. Convex hull trick can optimise suitable collections of linear functions.",
      "Divide-and-conquer optimisation requires a monotonicity property of optimal split positions; Knuth optimisation has stronger specific conditions.",
      "Prove the needed property for the exact recurrence before applying an optimisation. Without it, a faster method can silently miss the optimum."
    ],
    code: `// Suppose dp[i] = min(dp[j] + cost(j,i)) over valid j < i.
// The straightforward method checks every j for each i: O(n²).
long best = Long.MAX_VALUE;
for (int j = 0; j < i; j++) best = Math.min(best, dp[j] + cost(j, i));`,
    walkthrough: "With four states, the direct method examines every earlier candidate for each state. If the best split indices are provably monotone, a divide-and-conquer method may search smaller ranges; without proof, use the direct method.",
    pitfalls: "The snippet assumes finite sums fit long and a defined cost function. No single optimisation applies to all DP recurrences.",
    question: { title: "Baseline", prompt: "What is the time complexity when each of n states checks up to n predecessors?", example: "Output: O(n²)", hint: "Multiply states by transitions." },
    secondQuestion: { title: "Correctness", prompt: "Should divide-and-conquer optimisation be used before proving its required monotonicity?", example: "Output: no", hint: "It can skip the true optimal split." },
    links: []
  }
};
