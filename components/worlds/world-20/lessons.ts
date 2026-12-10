import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldTwentyLessons: Record<string, Topic> = {
  "w20-lesson-1": {
    overview: "Understanding the problem statement comes before choosing an algorithm. Identify exactly what must be returned and under which rules.",
    concepts: [
      "Separate input, output, constraints and examples. Determine whether indices are zero-based, whether duplicates count and whether a solution is guaranteed.",
      "Translate the statement into a small example and a boundary case. Ask what should happen for empty input, no answer or multiple answers when unspecified.",
      "A clear contract prevents solving a similar but different problem, such as returning values when indices are required."
    ],
    code: `int[] a = {3, 5, 3};
int target = 6;
// Contract: return two distinct zero-based indices.
int[] answer = {0, 2};
System.out.println(a[answer[0]] + a[answer[1]]); // 6`,
    walkthrough: "For [3,5,3] and target 6, indices [0,2] are valid because they are distinct. Returning [3,3] would give values rather than the requested indices.",
    pitfalls: "Do not assume examples cover all cases. Two equal values can be valid if they occur at different indices.",
    question: { title: "Indices or values", prompt: "For [2,7] and target 9, return zero-based indices.", example: "Output: [0,1]", hint: "The result names positions, not values." },
    secondQuestion: { title: "Distinct positions", prompt: "Can one array element be used twice if two distinct indices are required?", example: "Output: no", hint: "Distinct indices must identify two positions." },
    links: [{ title: "Two Sum", difficulty: "Easy", url: "https://leetcode.com/problems/two-sum/" }]
  },
  "w20-lesson-2": {
    overview: "Constraints help decide which algorithms and data types are feasible before implementation.",
    concepts: [
      "Estimate operations: n=100,000 makes n² about 10 billion comparisons, while n log₂n is roughly 1.7 million.",
      "Memory matters as well: an n×n table may be impractical even when each entry is small.",
      "Check numerical limits of sums, products and indices. Java int overflow silently wraps; cast before arithmetic when long is needed."
    ],
    code: `int n = 100_000;
long pairs = (long) n * (n - 1) / 2;
System.out.println(pairs); // 4999950000`,
    walkthrough: "100,000 elements have nearly five billion unordered pairs. Casting n to long before multiplication prevents int overflow in this calculation.",
    pitfalls: "Operation counts are estimates, not absolute runtime guarantees. Input distribution, constants and memory limits also matter.",
    question: { title: "Growth", prompt: "Approximately how many ordered pairs exist for n=100,000?", example: "Output: 10 billion", hint: "Compute n²." },
    secondQuestion: { title: "Widening", prompt: "Why cast before multiplying two int values that may overflow?", example: "Output: to perform multiplication in a wider type", hint: "Casting after overflow is too late." },
    links: [{ title: "Two Sum", difficulty: "Easy", url: "https://leetcode.com/problems/two-sum/" }]
  },
  "w20-lesson-3": {
    overview: "Start with a correct brute-force solution, then find repeated work that can be removed.",
    concepts: [
      "For Two Sum, checking every pair is O(n²). It is simple and useful as a reference on small inputs.",
      "A hash map remembers earlier values, allowing the complement to be found in expected O(1) per element and expected O(n) overall.",
      "Explain the improvement and test it against the brute-force result on random small inputs."
    ],
    code: `// Brute-force existence check; use long to avoid overflow.
boolean found = false;
for (int i=0; i<a.length; i++)
    for (int j=i+1; j<a.length; j++)
        if ((long) a[i] + a[j] == target) found = true;`,
    walkthrough: "For [2,7,11] and target 9, the first pair succeeds. On [1,2,3] and target 9, all pairs fail. A map avoids rechecking many combinations.",
    pitfalls: "The snippet answers existence, not indices. An optimisation must preserve the exact output contract and handle duplicates.",
    question: { title: "Brute force", prompt: "How many distinct index pairs exist in a 3-element array?", example: "Output: 3", hint: "Pairs are (0,1), (0,2), (1,2)." },
    secondQuestion: { title: "Complement", prompt: "For target 9 and current value 7, what complement is needed?", example: "Output: 2", hint: "Subtract 7 from 9." },
    links: [{ title: "Two Sum", difficulty: "Easy", url: "https://leetcode.com/problems/two-sum/" }]
  },
  "w20-lesson-4": {
    overview: "Choose data structures by the operations a problem requires, not by familiarity alone.",
    concepts: [
      "A hash map provides expected fast lookup; a heap provides the current minimum or maximum; a queue processes items first-in first-out.",
      "A stack is useful for nested matching, and a sorted array supports binary search. Each structure has different time and memory trade-offs.",
      "Include the cost of building and maintaining the structure in the overall complexity."
    ],
    code: `java.util.Deque<Character> stack = new java.util.ArrayDeque<>();
stack.push('(');
char lastOpen = stack.pop();
System.out.println(lastOpen); // (`,
    walkthrough: "For nested brackets, the most recent opening bracket must be matched first, so a stack fits. For shortest paths in an unweighted graph, a queue supports BFS layers.",
    pitfalls: "A heap is not a fully sorted collection, and a hash map does not guarantee sorted iteration order.",
    question: { title: "Nested brackets", prompt: "Which structure tracks the latest unmatched opening bracket?", example: "Output: stack", hint: "Last opened should close first." },
    secondQuestion: { title: "BFS", prompt: "Which structure processes BFS vertices in discovery order?", example: "Output: queue", hint: "First in, first out." },
    links: [{ title: "Valid Parentheses", difficulty: "Easy", url: "https://leetcode.com/problems/valid-parentheses/" }, { title: "Binary Search", difficulty: "Easy", url: "https://leetcode.com/problems/binary-search/" }]
  },
  "w20-lesson-5": {
    overview: "Recognising a pattern helps connect a new problem to a known technique, but the input constraints decide whether it applies.",
    concepts: [
      "A sorted array with a pair-sum target suggests two pointers; a contiguous range with a maintained property may suggest a sliding window.",
      "Repeated subproblems may suggest DP; dependency ordering suggests topological sorting; unweighted shortest paths suggest BFS.",
      "Confirm the technique's assumptions. For example, a positive-sum sliding window can fail when negative values are allowed."
    ],
    code: `int[] sorted = {1,2,4,7};
int left = 0, right = sorted.length - 1;
long sum = (long) sorted[left] + sorted[right]; // 8
// For target 6, move right leftward because 8 is too large.`,
    walkthrough: "In [1,2,4,7], target 6, the outside sum is 8; moving the right pointer eventually finds 2+4. For an unsorted array, this elimination rule is not justified.",
    pitfalls: "Do not force a familiar pattern without verifying assumptions such as sorted input, positivity or edge weights.",
    question: { title: "Sorted pair", prompt: "Which pattern can find a pair sum in a sorted array?", example: "Output: two pointers", hint: "Start at both ends." },
    secondQuestion: { title: "Unweighted shortest path", prompt: "Which traversal finds shortest distances by edge count?", example: "Output: BFS", hint: "Explore by layers." },
    links: [{ title: "Two Sum", difficulty: "Easy", url: "https://leetcode.com/problems/two-sum/" }, { title: "Course Schedule", difficulty: "Medium", url: "https://leetcode.com/problems/course-schedule/" }]
  },
  "w20-lesson-6": {
    overview: "A dry run traces variables through a concrete input; edge cases test the boundaries of the contract.",
    concepts: [
      "Write a small table of indices, current state and decisions for each iteration. Check the invariant before and after updates.",
      "Common cases include empty input, one element, duplicates, already sorted data, all-negative values and maximum permitted values.",
      "Add tests specifically for off-by-one errors and cases where the answer is absent."
    ],
    code: `int[] a = {-5,-2,-3};
int best = a[0];
for (int x : a) best = Math.max(best, x);
System.out.println(best); // -2`,
    walkthrough: "Starting best at -5, compare -2 to get -2, then -3 leaves it unchanged. Initialising best to zero would incorrectly return zero for this all-negative array.",
    pitfalls: "The code assumes a nonempty array. A dry run is evidence, not a proof for every input.",
    question: { title: "Negative input", prompt: "Find the maximum of [-5,-2,-3].", example: "Output: -2", hint: "Do not start the maximum at zero." },
    secondQuestion: { title: "Single value", prompt: "What is the maximum of [7]?", example: "Output: 7", hint: "There is only one candidate." },
    links: [{ title: "Maximum Subarray", difficulty: "Medium", url: "https://leetcode.com/problems/maximum-subarray/" }]
  },
  "w20-lesson-7": {
    overview: "Clean Java code makes the algorithm and its assumptions easy to inspect.",
    concepts: [
      "Use meaningful names, small methods and explicit boundary checks. Match variable types to the expected numeric range.",
      "Use standard collections and Integer.compare instead of subtraction in comparators, which can overflow.",
      "Keep input parsing, algorithm and output responsibilities clear when writing standalone programs."
    ],
    code: `int a = Integer.MIN_VALUE, b = Integer.MAX_VALUE;
int order = Integer.compare(a, b);
System.out.println(order < 0); // true`,
    walkthrough: "Integer.compare correctly reports that the minimum int is less than the maximum int. Subtracting b from a can overflow and produce a misleading sign.",
    pitfalls: "Clear code does not replace correctness tests. Include imports and any helper types when turning snippets into a runnable program.",
    question: { title: "Comparison", prompt: "Which is safer for comparing arbitrary ints: a-b or Integer.compare(a,b)?", example: "Output: Integer.compare(a,b)", hint: "Subtraction can overflow." },
    secondQuestion: { title: "Names", prompt: "Which name better describes an array's current maximum: best or x?", example: "Output: best", hint: "Prefer the name that explains its role." },
    links: [{ title: "Binary Search", difficulty: "Easy", url: "https://leetcode.com/problems/binary-search/" }]
  },
  "w20-lesson-8": {
    overview: "Debugging narrows a failure to the smallest case that demonstrates it; testing checks both examples and general properties.",
    concepts: [
      "Trace inputs, outputs and key state changes. When an answer is wrong, compare it with a simple correct implementation on small inputs.",
      "Test boundary cases and invalid input according to the contract. Randomised differential tests can expose cases not anticipated manually.",
      "For sorting, useful properties include nondecreasing output and preserving the input multiset."
    ],
    code: `int[] input = {3,1,2};
int[] sorted = input.clone();
java.util.Arrays.sort(sorted);
boolean ordered = true;
for (int i=1; i<sorted.length; i++)
    if (sorted[i-1] > sorted[i]) ordered = false;
System.out.println(ordered); // true`,
    walkthrough: "Sorting [3,1,2] produces [1,2,3], which is nondecreasing. A bogus result [1,2] is ordered but loses a value, so also check that the multiset is preserved.",
    pitfalls: "Testing order alone is insufficient for sorting; a result can be ordered but missing or duplicating elements.",
    question: { title: "Order", prompt: "Is [1,3,2] nondecreasing?", example: "Output: no", hint: "Compare adjacent elements." },
    secondQuestion: { title: "Permutation", prompt: "Is [1,2] a valid sort of [2,1,1]?", example: "Output: no", hint: "One occurrence of 1 is missing." },
    links: [{ title: "Sort an Array", difficulty: "Medium", url: "https://leetcode.com/problems/sort-an-array/" }]
  },
  "w20-lesson-9": {
    overview: "Complexity analysis explains how time and memory grow with input size and identifies the dominant operations.",
    concepts: [
      "A single full array scan is O(n); sorting is typically O(n log n); two independent nested scans are O(n²).",
      "Include preprocessing and output costs. A hash-map solution has expected O(n) time and O(n) extra space under suitable hashing.",
      "For recursion, include call-stack depth. Explain worst-case and expected bounds separately where relevant."
    ],
    code: `int count = 0;
for (int i=0; i<n; i++)
    for (int j=0; j<n; j++) count++;
// n² increments; assumes count does not overflow.`,
    walkthrough: "For n=3, the inner loop runs three times for each of three outer iterations, giving nine increments. Doubling n approximately quadruples this work.",
    pitfalls: "Do not describe a hash lookup as guaranteed O(1) without stating assumptions. Space and time are separate measures.",
    question: { title: "Nested loops", prompt: "How many inner iterations occur for n=4 in the example?", example: "Output: 16", hint: "4×4." },
    secondQuestion: { title: "One scan", prompt: "What is the time complexity of one full scan of n elements?", example: "Output: O(n)", hint: "Each element is examined once." },
    links: [{ title: "Two Sum", difficulty: "Easy", url: "https://leetcode.com/problems/two-sum/" }]
  },
  "w20-lesson-10": {
    overview: "Converting recursion to iteration replaces call-stack state with loop variables or an explicit stack.",
    concepts: [
      "A single recursive chain may become a loop with an accumulator. Branching recursion generally needs an explicit stack of pending work.",
      "For iterative tree DFS, push children in reverse of the desired visit order because the stack is last-in first-out.",
      "An explicit stack avoids the JVM call-stack limit but still uses memory proportional to pending work."
    ],
    code: `// Preorder: Node has value, left, right; root may be null.
java.util.Deque<Node> stack = new java.util.ArrayDeque<>();
if (root != null) stack.push(root);
while (!stack.isEmpty()) {
    Node node = stack.pop();
    System.out.println(node.value);
    if (node.right != null) stack.push(node.right);
    if (node.left != null) stack.push(node.left);
}`,
    walkthrough: "For root 1 with children 2 and 3, push 3 before 2 so the stack visits 1,2,3. An empty root is not pushed.",
    pitfalls: "An explicit stack still uses space. Postorder traversal requires additional state or a different technique.",
    question: { title: "Preorder", prompt: "Give preorder for root 1 with children 2 and 3.", example: "Output: [1,2,3]", hint: "Visit root, left, right." },
    secondQuestion: { title: "Push order", prompt: "To visit left before right using a stack, which child is pushed first?", example: "Output: right", hint: "The last pushed node is popped first." },
    links: [{ title: "Binary Tree Preorder Traversal", difficulty: "Easy", url: "https://leetcode.com/problems/binary-tree-preorder-traversal/" }]
  },
  "w20-lesson-11": {
    overview: "Mixed-topic practice builds the skill of selecting a technique without being told which one to use.",
    concepts: [
      "Identify the output and constraints first. Two Sum suggests hashing, balanced brackets suggest a stack, and a sorted search suggests binary search.",
      "Solve a simple version before adding constraints such as duplicates, negative values or large inputs.",
      "After solving, explain the invariant, complexity and at least one edge case in your own words."
    ],
    code: `int[] a = {1,3,5,7};
int target = 5;
int index = java.util.Arrays.binarySearch(a, target);
System.out.println(index); // 2`,
    walkthrough: "Binary search finds 5 at index 2 because the array is sorted. For unsorted data, a linear scan or a different preparation step is needed.",
    pitfalls: "A known pattern is a starting hypothesis, not proof. Java's binarySearch returns a negative insertion-point encoding if the value is absent.",
    question: { title: "Pattern choice", prompt: "Which technique searches a sorted array in O(log n)?", example: "Output: binary search", hint: "Discard half the search range each step." },
    secondQuestion: { title: "Brackets", prompt: "Which structure checks nested bracket order?", example: "Output: stack", hint: "Close the most recent opening first." },
    links: [{ title: "Binary Search", difficulty: "Easy", url: "https://leetcode.com/problems/binary-search/" }, { title: "Valid Parentheses", difficulty: "Easy", url: "https://leetcode.com/problems/valid-parentheses/" }, { title: "3Sum", difficulty: "Medium", url: "https://leetcode.com/problems/3sum/" }]
  },
  "w20-lesson-12": {
    overview: "Company-wise practice can help you focus, but fundamentals and publicly available problems matter more than memorising purported interview lists.",
    concepts: [
      "Choose problems by skill and difficulty, then explain the solution without relying on a remembered answer.",
      "Treat company tags as imperfect, changing signals; do not assume any specific company will ask a specific question.",
      "Record what went wrong, revisit the concept and solve a related problem after a delay."
    ],
    code: `// A small review record:
String topic = "hashing";
String mistake = "checked after inserting current index";
String nextStep = "test a single-element input";`,
    walkthrough: "If a pair-sum solution accidentally pairs an element with itself, record that mistake and retry [3] with target 6. The correct result is no pair.",
    pitfalls: "Do not rely on leaked or proprietary interview material. Public problem tags and company association can change.",
    question: { title: "Self-pair", prompt: "Can [3] contain two distinct indices summing to 6?", example: "Output: no", hint: "There is only one index." },
    secondQuestion: { title: "Review", prompt: "After a wrong answer, what should you record?", example: "Output: the failing case, cause and correction", hint: "Make the lesson actionable." },
    links: [{ title: "Two Sum", difficulty: "Easy", url: "https://leetcode.com/problems/two-sum/" }, { title: "Longest Palindromic Substring", difficulty: "Medium", url: "https://leetcode.com/problems/longest-palindromic-substring/" }]
  },
  "w20-lesson-13": {
    overview: "Timed practice trains pacing: understand, plan, implement, test and review within a fixed period.",
    concepts: [
      "Reserve time to read constraints and test the solution. A fast implementation of the wrong contract still fails.",
      "If stuck, state a brute-force approach, look for a bottleneck and compare alternatives.",
      "After the timer, analyse mistakes without assuming speed is more important than correctness."
    ],
    code: `int totalMinutes = 45;
int understand = 5, plan = 10, implement = 20, test = 10;
System.out.println(understand + plan + implement + test == totalMinutes); // true`,
    walkthrough: "A 45-minute practice session might allocate 5 minutes to understanding, 10 to planning, 20 to coding and 10 to testing. Adjust the split to the task rather than following it mechanically.",
    pitfalls: "Do not skip edge-case testing to save a minute. Time allocations are a practice suggestion, not a universal rule.",
    question: { title: "Budget", prompt: "How many minutes remain for testing after 5+10+20 minutes of a 45-minute session?", example: "Output: 10", hint: "Subtract the elapsed time." },
    secondQuestion: { title: "Stuck", prompt: "What is a useful first step when an optimal approach is unclear?", example: "Output: describe a correct brute-force approach", hint: "Use it to identify repeated work." },
    links: [{ title: "Best Time to Buy and Sell Stock", difficulty: "Easy", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" }, { title: "Product of Array Except Self", difficulty: "Medium", url: "https://leetcode.com/problems/product-of-array-except-self/" }]
  },
  "w20-lesson-14": {
    overview: "A mock interview practises explaining your reasoning while solving a problem under realistic constraints.",
    concepts: [
      "Restate the task, clarify assumptions, give a small example and propose a solution before coding.",
      "Explain why the approach works, its time and space costs, and how edge cases are handled.",
      "After coding, trace the result on a typical and a boundary input, then reflect on feedback."
    ],
    code: `// Example invariant for a stock-profit scan:
// minPrice is the minimum price seen before the current day.
int[] prices = {7,1,5};
int minPrice = prices[0];
int best = 0;
for (int i=1; i<prices.length; i++) {
    best = Math.max(best, prices[i] - minPrice);
    minPrice = Math.min(minPrice, prices[i]);
}
System.out.println(best); // 4`,
    walkthrough: "For prices [7,1,5], the minimum earlier price before day 2 is 1, so selling at 5 yields 4. For decreasing prices, making no trade yields 0.",
    pitfalls: "The example assumes nonempty non-negative prices whose differences fit int. Explain whether no transaction is allowed.",
    question: { title: "Profit", prompt: "What is the best single-transaction profit for [7,1,5]?", example: "Output: 4", hint: "Buy at 1 and sell at 5." },
    secondQuestion: { title: "No trade", prompt: "What is the best profit for [5,4,3] if no trade is allowed?", example: "Output: 0", hint: "Every later price is lower." },
    links: [{ title: "Best Time to Buy and Sell Stock", difficulty: "Easy", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" }]
  },
  "w20-lesson-15": {
    overview: "Competitive programming combines algorithm design with exact input/output, performance and careful implementation.",
    concepts: [
      "Read the input format and constraints precisely, including multiple test cases and whether output needs a trailing newline.",
      "Choose a suitable algorithm and efficient input method when data is large. Avoid printing debugging output to standard output.",
      "Keep arithmetic and indexing safe; validate with sample cases and additional edge cases locally."
    ],
    code: `java.util.Scanner in = new java.util.Scanner(System.in);
int n = in.nextInt();
long sum = 0;
for (int i=0; i<n; i++) sum += in.nextInt();
System.out.println(sum);`,
    walkthrough: "Input n=3 followed by 2,4,1 produces 7. Input n=0 produces 0. For very large input, buffered parsing may be preferable to Scanner.",
    pitfalls: "Scanner can be slow for large inputs. The example assumes valid input and a sum that fits long.",
    question: { title: "Sum input", prompt: "For n=3 and values 2,4,1, what is the sum?", example: "Output: 7", hint: "Add all three numbers." },
    secondQuestion: { title: "Empty list", prompt: "What is the sum when n=0?", example: "Output: 0", hint: "The loop does not run." },
    links: [{ title: "Climbing Stairs", difficulty: "Easy", url: "https://leetcode.com/problems/climbing-stairs/" }]
  },
  "w20-lesson-16": {
    overview: "Weak-topic revision turns mistakes into a targeted learning plan rather than repeating problems at random.",
    concepts: [
      "For each mistake, record the concept, a minimal failing case and the reason your solution failed.",
      "Review the explanation, solve a smaller example independently, then return later to a related problem.",
      "Track whether you can explain and implement the method without hints; a single accepted submission is not the same as mastery."
    ],
    code: `// Example revision note:
String topic = "binary search bounds";
String failingCase = "empty array";
String correction = "use a half-open range [0,n) and return 0";`,
    walkthrough: "A lower-bound implementation that reads a[0] on an empty array fails. A half-open search starts with left=right=0 and returns insertion position 0 without reading any element.",
    pitfalls: "Avoid memorising only the final code. Revisit the invariant and test the edge case that exposed the misunderstanding.",
    question: { title: "Empty lower bound", prompt: "What is the lower-bound insertion index in an empty array?", example: "Output: 0", hint: "There are no smaller elements." },
    secondQuestion: { title: "Revision", prompt: "What should a useful mistake note include?", example: "Output: a failing case and why the fix works", hint: "Make the note useful for a later retry." },
    links: [{ title: "Binary Search", difficulty: "Easy", url: "https://leetcode.com/problems/binary-search/" }]
  },
  "w20-lesson-17": {
    overview: "A final simulation combines understanding, design, coding, testing and communication in one end-to-end exercise.",
    concepts: [
      "Example challenge: given a nonempty array of non-negative prices, return the maximum profit from one buy followed by one later sell, or zero for no transaction.",
      "Maintain the minimum price before the current day and the best profit so far. Compare selling today before updating the minimum.",
      "One pass gives O(n) time and O(1) extra space. Verify decreasing, constant and single-day inputs as well as a normal example."
    ],
    code: `static long bestProfit(int[] prices) {
    if (prices.length == 0) throw new IllegalArgumentException("prices required");
    int min = prices[0];
    long best = 0;
    for (int i=1; i<prices.length; i++) {
        best = Math.max(best, (long) prices[i] - min);
        min = Math.min(min, prices[i]);
    }
    return best;
} // non-negative prices`,
    walkthrough: "For [7,1,5,3,6,4], the best trade buys at 1 and sells later at 6 for profit 5. For [7,6,4], no trade gives 0.",
    pitfalls: "Buying must happen before selling. Do not select the global minimum and maximum without checking their order.",
    question: { title: "Normal case", prompt: "Find the best single-transaction profit for [7,1,5,3,6,4].", example: "Output: 5", hint: "Buy at 1 and sell later at 6." },
    secondQuestion: { title: "Falling prices", prompt: "Find the best profit for [7,6,4] when no trade is allowed.", example: "Output: 0", hint: "No later price exceeds an earlier one." },
    links: [{ title: "Best Time to Buy and Sell Stock", difficulty: "Easy", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" }, { title: "Minimum Window Substring", difficulty: "Hard", url: "https://leetcode.com/problems/minimum-window-substring/" }]
  }
};
