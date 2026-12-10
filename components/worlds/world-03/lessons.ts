import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldThreeLessons: Record<string, Topic> = {
  "w3-lesson-1": {
    overview: "Complexity describes how a solution's resource usage grows as input size grows. Time complexity counts fundamental operations; space complexity measures memory usage.",
    concepts: [
      "An input size n might be an array length, a string length, or the number of graph vertices and edges. Define the size measure before analysing an algorithm.",
      "A loop that processes n items once has O(n) time when each iteration does constant work. A separate constant number of variables requires O(1) auxiliary space.",
      "Asymptotic notation focuses on growth for large inputs, ignoring constant factors and lower-order terms; real performance still depends on implementation and hardware."
    ],
    code: `int sum = 0;
for (int value : values) {
    sum += value;
}
// n values: O(n) time, O(1) auxiliary space`,
    walkthrough: "The loop performs a constant amount of work for each of the n input values and uses a fixed number of extra variables.",
    pitfalls: "State whether space includes the input and output or only extra working memory.",
    question: { title: "Count operations", prompt: "A loop prints each of n elements exactly once. Give its time and auxiliary space complexity.", example: "Input size n → O(n) time, O(1) auxiliary space", hint: "Count how many times the body runs and how many extra variables it needs." },
    secondQuestion: { title: "Allocate a copy", prompt: "An algorithm creates a new array of n integers and copies all input items into it. State the time and additional space.", example: "Input size n → O(n) time, O(n) additional space", hint: "The new array grows with n." },
    links: []
  },
  "w3-lesson-2": {
    overview: "Best, average and worst cases describe the cost of an algorithm for different inputs of the same size.",
    concepts: [
      "Best-case complexity is the minimum cost among inputs of size n; worst-case is the maximum. Average-case depends on an explicitly chosen distribution of inputs.",
      "Linear search can find a target at the first position in constant time, but may need to inspect every item when the target is last or absent.",
      "An average is not automatically halfway between best and worst. You must specify the probability model, including how often the target is absent."
    ],
    code: `for (int i = 0; i < values.length; i++) {
    if (values[i] == target) return i;
}
return -1;`,
    walkthrough: "A match at index 0 needs one comparison. A missing target requires n comparisons.",
    pitfalls: "Do not call a case average without stating the input assumptions.",
    question: { title: "Search cases", prompt: "For linear search over n elements, give the best and worst number of comparisons when n > 0.", example: "Best: 1; worst: n", hint: "Consider a match at the start and a missing target." },
    secondQuestion: { title: "Average assumptions", prompt: "If a target is equally likely to occur at each index of an array of 3 items and is guaranteed present, what is the average number of comparisons?", example: "Input: three equally likely positions → Output: 2", hint: "Average the three possible comparison counts: 1, 2 and 3." },
    links: []
  },
  "w3-lesson-3": {
    overview: "Big O, Omega and Theta express asymptotic upper, lower and tight bounds respectively.",
    concepts: [
      "f(n) is O(g(n)) if for sufficiently large n it is bounded above by a constant multiple of g(n). It is Ω(g(n)) when bounded below by a positive constant multiple.",
      "f(n) is Θ(g(n)) when both upper and lower bounds hold. For example, 3n + 4 is Θ(n).",
      "A function can have many valid Big O bounds: n is O(n), but also O(n²). Prefer the tightest useful bound and specify the scenario being analysed."
    ],
    code: `for (int i = 0; i < n; i++) {
    System.out.println(i);
}
// Exactly n iterations: Θ(n) iterations`,
    walkthrough: "The number of loop iterations is exactly n, so it is bounded above and below by constant multiples of n for positive n.",
    pitfalls: "Big O is an upper bound, not a synonym for worst case. You can describe best-case or worst-case cost using appropriate bounds.",
    question: { title: "Classify growth", prompt: "Give a tight asymptotic bound for 5n + 10.", example: "Input: 5n + 10 → Θ(n)", hint: "For large n, the linear term dominates." },
    secondQuestion: { title: "Upper bounds", prompt: "Is n also O(n²)? Explain for n ≥ 1.", example: "Output: yes", hint: "Compare n and n² for n ≥ 1." },
    links: []
  },
  "w3-lesson-4": {
    overview: "Constant-time work does not grow with input size. Logarithmic work occurs when the remaining problem size shrinks by a constant factor each step.",
    concepts: [
      "Accessing an existing Java array element by a valid index is O(1). The actual time is not necessarily identical on all hardware.",
      "A loop that repeatedly halves n until it reaches 1 takes O(log n) iterations for positive n.",
      "Binary search uses a sorted search range and discards roughly half after each comparison, so it takes O(log n) comparisons in the worst case."
    ],
    code: `int steps = 0;
while (n > 1) {
    n /= 2;
    steps++;
}`,
    walkthrough: "For n = 16, n becomes 8, 4, 2 and 1, so the loop executes four times.",
    pitfalls: "Halving complexity requires the problem size to shrink geometrically; reducing by one per iteration is linear instead.",
    question: { title: "Halving steps", prompt: "How many iterations does the example loop take for n = 64?", example: "Input: 64 → Output: 6", hint: "64 = 2⁶." },
    secondQuestion: { title: "Array lookup", prompt: "What is the asymptotic cost of reading values[3] from an existing array when the index is valid?", example: "Output: O(1)", hint: "The lookup does not scan all n elements." },
    links: []
  },
  "w3-lesson-5": {
    overview: "Linear growth is proportional to n, while quadratic growth is proportional to n². Recognising these rates helps estimate how algorithms scale.",
    concepts: [
      "A single full traversal of n values takes Θ(n) iterations. Two consecutive full traversals still take Θ(n), not Θ(n²).",
      "Two nested loops each running n times execute n² inner iterations. Triangular nested loops also have Θ(n²) total iterations.",
      "Quadratic algorithms may be appropriate for small inputs but can become expensive as n grows."
    ],
    code: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        count++;
    }
}`,
    walkthrough: "The outer loop runs n times, and each time the inner loop runs n times: n × n increments.",
    pitfalls: "Nested loops do not always imply n²; inspect how the inner loop depends on the outer loop and input.",
    question: { title: "Two passes", prompt: "An algorithm makes two separate full passes through an array of n values. What is the tight time bound?", example: "Output: Θ(n)", hint: "Add the two costs: n + n." },
    secondQuestion: { title: "All pairs", prompt: "How many iterations does the displayed nested loop execute for n=4?", example: "Input: 4 → Output: 16", hint: "There are 4 choices for i and 4 for j." },
    links: []
  },
  "w3-lesson-6": {
    overview: "Linearithmic growth combines a linear amount of work with a logarithmic number of levels. Exponential growth multiplies the number of possibilities at each step.",
    concepts: [
      "Merge sort performs O(n) merging work at each of O(log n) levels, yielding O(n log n) time.",
      "Enumerating every subset of n distinct items produces 2ⁿ subsets. Even writing all outputs imposes a substantial output cost.",
      "Growth classes describe trends, not exact runtimes. Constant factors and constraints matter for practical choices."
    ],
    code: `// Generate a choice tree for n items:
// each item can be included or excluded.
// There are 2^n leaves.`,
    walkthrough: "For 3 items the include/exclude tree has 2 × 2 × 2 = 8 leaves, one for each subset.",
    pitfalls: "Do not assume all divide-and-conquer algorithms are O(n log n); examine the number of subproblems and work per level.",
    question: { title: "Count subsets", prompt: "How many subsets do 4 distinct items have?", example: "Input: 4 → Output: 16", hint: "Each item has two independent choices." },
    secondQuestion: { title: "Merge sort levels", prompt: "If each merge-sort level processes n items and there are log₂ n levels, give the total asymptotic time.", example: "Output: O(n log n)", hint: "Multiply work per level by the number of levels." },
    links: []
  },
  "w3-lesson-7": {
    overview: "Auxiliary space is extra memory used by an algorithm beyond its input. Recursive calls also consume stack frames and must be included.",
    concepts: [
      "A few fixed-size local variables use O(1) auxiliary space. An additional array with n entries uses O(n).",
      "A recursive call creates a stack frame. A recursion depth of n adds O(n) stack space even when each call has only constant-size locals.",
      "When evaluating total space, state whether output storage is included; auxiliary space conventionally excludes input and output."
    ],
    code: `static int sum(int n) {
    if (n == 0) return 0;
    return n + sum(n - 1);
} // n >= 0: O(n) call-stack space`,
    walkthrough: "sum(3) creates calls for 3, 2, 1 and 0 before they return, so maximum stack depth grows with n.",
    pitfalls: "Deep recursion can overflow the JVM call stack even if the algorithm's results fit in memory.",
    question: { title: "Recursive depth", prompt: "What is the maximum stack-space growth of a recursion that reduces n by one until zero?", example: "Output: O(n)", hint: "Count how many calls are active at once." },
    secondQuestion: { title: "Extra array", prompt: "What auxiliary space does a new array of n integers require?", example: "Output: O(n)", hint: "Its size grows proportionally to n." },
    links: []
  },
  "w3-lesson-8": {
    overview: "Analyse nested loops by counting the total number of inner operations, rather than multiplying bounds blindly.",
    concepts: [
      "Independent loops of sizes n and m perform n×m inner iterations. Keep both variables when input dimensions can vary independently.",
      "If the inner loop runs i times for each i from 0 to n−1, the total is n(n−1)/2, which is Θ(n²).",
      "An inner loop that doubles its counter takes O(log n) iterations; nested inside an n-iteration loop it can give O(n log n)."
    ],
    code: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < i; j++) {
        count++;
    }
}`,
    walkthrough: "The inner counts are 0, 1, ..., n−1. Their sum is n(n−1)/2.",
    pitfalls: "A loop whose inner work varies with i requires a sum; its largest iteration alone is not the total.",
    question: { title: "Triangle count", prompt: "How many increments does the example perform for n=4?", example: "Input: 4 → Output: 6", hint: "Add 0 + 1 + 2 + 3." },
    secondQuestion: { title: "Two dimensions", prompt: "A matrix traversal visits n rows and m columns. State the time complexity.", example: "Output: O(nm)", hint: "Each of n rows contains m visits." },
    links: []
  },
  "w3-lesson-9": {
    overview: "Recursive complexity depends on both the number of recursive calls and the work done outside those calls.",
    concepts: [
      "A function making one call on n−1 and doing O(1) extra work has T(n)=T(n−1)+O(1), so its time is O(n).",
      "A function making two calls on roughly n/2 and doing O(n) merging work has O(n log n) time, assuming an appropriate base case.",
      "Stack depth is determined by the longest path through the call tree, not the total number of calls."
    ],
    code: `static int countDown(int n) {
    if (n <= 0) return 0;
    return 1 + countDown(n - 1);
}`,
    walkthrough: "Each call does constant work and makes one smaller call, producing n+1 calls for non-negative n.",
    pitfalls: "Two recursive calls do not automatically mean O(2ⁿ); their input sizes matter.",
    question: { title: "One recursive branch", prompt: "State the time complexity of countDown(n) for n ≥ 0.", example: "Output: O(n)", hint: "The input decreases by one per call." },
    secondQuestion: { title: "Halving recursion", prompt: "A function makes one recursive call on floor(n/2), doing constant work each call. Give its time complexity.", example: "Output: O(log n)", hint: "Count the number of halvings before reaching the base case." },
    links: []
  },
  "w3-lesson-10": {
    overview: "A recurrence defines an algorithm's running time in terms of smaller inputs. Solving it reveals how the work accumulates.",
    concepts: [
      "Write the base case and recursive term explicitly. For example, T(n)=T(n−1)+1 with T(0)=1 describes one smaller call and constant additional work.",
      "Expand repeatedly: T(n)=T(n−2)+2, and after n expansions the result is T(0)+n, or Θ(n).",
      "Recursion trees group the costs of calls by depth. Sum the cost of all levels, taking care with non-power-of-two input sizes."
    ],
    code: `// T(0) = 1
// T(n) = T(n - 1) + 1
//      = T(0) + n
//      = Θ(n)`,
    walkthrough: "Each expansion adds one unit until the input reaches zero, giving n additional units.",
    pitfalls: "A recurrence without a terminating base case does not describe a terminating algorithm.",
    question: { title: "Expand a recurrence", prompt: "Given T(0)=1 and T(n)=T(n−1)+2, calculate T(3).", example: "Input: 3 → Output: 7", hint: "Add 2 three times to T(0)." },
    secondQuestion: { title: "Halving recurrence", prompt: "For powers of two, give a tight bound for T(n)=T(n/2)+1 with T(1)=1.", example: "Output: Θ(log n)", hint: "There is one unit of work for each halving." },
    links: []
  },
  "w3-lesson-11": {
    overview: "The Master Theorem solves a common class of divide-and-conquer recurrences T(n)=aT(n/b)+f(n), under its stated conditions.",
    concepts: [
      "Here a ≥ 1 is the number of equal-sized recursive subproblems and b > 1 is the factor by which each subproblem shrinks.",
      "Compare f(n) with n^(log_b a). When f(n) is polynomially smaller, the recursive work dominates; when it matches the standard equal case, an additional log n factor appears.",
      "When f(n) is polynomially larger and the regularity condition holds, the non-recursive work dominates. Not every recurrence satisfies the theorem's conditions."
    ],
    code: `// T(n) = 2T(n/2) + n
// a = 2, b = 2, n^(log₂ 2) = n
// Equal case: T(n) = Θ(n log n)`,
    walkthrough: "The work outside recursion matches n^(log₂2), so each level costs Θ(n) across Θ(log n) levels.",
    pitfalls: "Do not apply the basic theorem directly to unequal subproblem sizes or recurrences like T(n−1).",
    question: { title: "Merge-sort recurrence", prompt: "Solve T(n)=2T(n/2)+n, with constant base cost.", example: "Output: Θ(n log n)", hint: "Compare n to n^(log₂2)." },
    secondQuestion: { title: "Single half", prompt: "Solve T(n)=T(n/2)+1, with constant base cost.", example: "Output: Θ(log n)", hint: "a=1 and b=2, so the comparison term is n⁰." },
    links: []
  },
  "w3-lesson-12": {
    overview: "Amortised analysis bounds the average cost per operation over a sequence, even if individual operations sometimes cost much more.",
    concepts: [
      "A dynamic array occasionally grows and copies its elements. If capacity grows geometrically, the total copying over many appends is linear in the number of appends.",
      "The amortised O(1) cost of append does not mean every append is O(1): an individual resize may take O(n).",
      "Amortised analysis is over a sequence of operations and does not inherently depend on probabilities, unlike average-case analysis."
    ],
    code: `// Capacity: 1 → 2 → 4 → 8 ...
// Copy costs across growth: 1 + 2 + 4 + ...
// Total copying for n appends is O(n).`,
    walkthrough: "With geometric growth, the previous capacities form a geometric series whose total is proportional to the final capacity.",
    pitfalls: "Growing capacity by a constant amount instead of a constant factor can cause quadratic total copying over many appends.",
    question: { title: "Occasional resize", prompt: "Can a single dynamic-array append take O(n) while append is amortised O(1)?", example: "Output: yes", hint: "Consider an append that triggers a resize and copies n existing elements." },
    secondQuestion: { title: "Geometric copies", prompt: "If capacities grow 1, 2, 4, 8, how many elements are copied during those three growth steps?", example: "Output: 1 + 2 + 4 = 7", hint: "Add the old capacities copied at each resize." },
    links: []
  }
};
