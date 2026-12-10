import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldNineteenLessons: Record<string, Topic> = {
  "w19-lesson-1": {
    overview: "Divide and conquer splits a problem into smaller pieces, solves them, then combines their answers.",
    concepts: [
      "Merge sort splits an array, sorts each half and merges the results. Its recurrence is T(n)=2T(n/2)+O(n).",
      "The base case stops the division. The merge work totals O(n) per level across O(log n) levels, giving O(n log n) time.",
      "A different number of subproblems or merge cost produces a different complexity; analyse the recurrence rather than assuming a fixed bound."
    ],
    code: `static void mergeSort(int[] a) {
    mergeSort(a, new int[a.length], 0, a.length);
}
static void mergeSort(int[] a, int[] temp, int left, int right) {
    if (right - left <= 1) return;
    int mid = left + (right - left) / 2;
    mergeSort(a, temp, left, mid);
    mergeSort(a, temp, mid, right);
    int i = left, j = mid, k = left;
    while (i < mid && j < right)
        temp[k++] = a[i] <= a[j] ? a[i++] : a[j++];
    while (i < mid) temp[k++] = a[i++];
    while (j < right) temp[k++] = a[j++];
    System.arraycopy(temp, left, a, left, right - left);
}`,
    walkthrough: "Merging [1,4] and [2,3] chooses 1,2,3,4. A single-element array is already sorted and needs no split.",
    pitfalls: "Ranges use an exclusive right endpoint. The implementation uses O(n) extra array space and O(log n) recursion depth.",
    question: { title: "Merge", prompt: "Merge sorted [1,3] and [2,4].", example: "Output: [1,2,3,4]", hint: "Choose the smaller front value." },
    secondQuestion: { title: "Base case", prompt: "Does a one-element array need further sorting?", example: "Output: no", hint: "It is already sorted." },
    links: [{ title: "Merge Sorted Array", difficulty: "Easy", url: "https://leetcode.com/problems/merge-sorted-array/" }]
  },
  "w19-lesson-2": {
    overview: "Randomised algorithms use random choices to influence their performance or output; their guarantees must be stated carefully.",
    concepts: [
      "Randomised quicksort chooses a pivot randomly, reducing dependence on a particular input ordering. Its expected time is O(n log n), while worst-case time remains O(n²).",
      "A Las Vegas algorithm always returns a correct answer but has random running time; a Monte Carlo algorithm may have a bounded probability of error.",
      "Use a fixed seed in tests to reproduce a sequence of random choices. Randomness is not a substitute for proving correctness."
    ],
    code: `java.util.Random random = new java.util.Random(42);
int low = 0, high = 4;
int pivotIndex = low + random.nextInt(high - low + 1);
System.out.println(pivotIndex); // an index from 0 through 4`,
    walkthrough: "For a five-element range, every pivot index from 0 through 4 is possible. Regardless of which index is chosen, a correct partition must preserve all elements.",
    pitfalls: "The snippet selects a pivot, not a complete sort. java.util.Random is not suitable for security-sensitive randomness.",
    question: { title: "Expected versus worst", prompt: "Does random pivot selection guarantee every quicksort run is O(n log n)?", example: "Output: no", hint: "Unbalanced partitions are still possible." },
    secondQuestion: { title: "Reproducibility", prompt: "How can a test repeat the same pseudo-random sequence?", example: "Output: use the same seed", hint: "The generator is deterministic for a seed." },
    links: [{ title: "Kth Largest Element in an Array", difficulty: "Medium", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/" }]
  },
  "w19-lesson-3": {
    overview: "Meet in the middle splits a large search into two smaller searches, then combines their results.",
    concepts: [
      "For subset sum, enumerate all sums in each half. For each left sum, search the right sums for target−left.",
      "For n elements, each half has about 2^(n/2) subsets, often much smaller than 2^n full subsets.",
      "Sorting one list permits binary search; a hash set gives expected constant-time membership. Memory is exponential in half the input size."
    ],
    code: `int[] leftSums = {0, 2, 3, 5}; // subsets of [2,3]
int[] rightSums = {0, 4};      // subsets of [4]
int target = 7;
boolean found = false;
for (int a : leftSums)
    for (int b : rightSums) if (a + b == target) found = true;
System.out.println(found); // true`,
    walkthrough: "For [2,3,4] and target 7, left sum 3 combines with right sum 4. For target 6, left sum 2 combines with 4.",
    pitfalls: "The snippet uses nested loops for a tiny illustration; use a sorted list or set to realise the intended speedup.",
    question: { title: "Combine", prompt: "Can left sum 3 and right sum 4 reach target 7?", example: "Output: yes", hint: "Add the two sums." },
    secondQuestion: { title: "Split", prompt: "How many subset sums exist for a half with 4 items before deduplication?", example: "Output: 16", hint: "There are 2^4 subsets." },
    links: [{ title: "Partition Equal Subset Sum", difficulty: "Medium", url: "https://leetcode.com/problems/partition-equal-subset-sum/" }]
  },
  "w19-lesson-4": {
    overview: "Offline query processing collects queries before answering them, allowing reordering or preprocessing.",
    concepts: [
      "Sort queries by a threshold or endpoint and advance through data once, maintaining only items relevant to the current query.",
      "Store each query's original index so answers can be restored to input order after sorting.",
      "Offline methods require all relevant queries in advance; an online system cannot reorder unknown future requests."
    ],
    code: `static int[] countAtMost(int[] values, int[] thresholds) {
    int[] sorted = values.clone();
    java.util.Arrays.sort(sorted);
    Integer[] order = new Integer[thresholds.length];
    for (int i = 0; i < order.length; i++) order[i] = i;
    java.util.Arrays.sort(order,
        java.util.Comparator.comparingInt(i -> thresholds[i]));
    int[] answer = new int[thresholds.length];
    int count = 0;
    for (int index : order) {
        while (count < sorted.length && sorted[count] <= thresholds[index])
            count++;
        answer[index] = count;
    }
    return answer;
} // countAtMost(new int[]{1,3,5}, new int[]{4,2}) returns [2,1].`,
    walkthrough: "countAtMost([1,3,5], [4,2]) returns [2,1]: threshold 4 includes 1 and 3, while threshold 2 includes only 1. Processing sorted queries avoids rescanning values and the original indices restore answer order.",
    pitfalls: "The method sorts a copy of the values and restores answers to query order. It requires all queries in advance; sorting costs O(n log n + q log q).",
    question: { title: "Threshold", prompt: "How many values in [1,3,5] are at most 4?", example: "Output: 2", hint: "Count 1 and 3." },
    secondQuestion: { title: "Order", prompt: "Why save each query's original index?", example: "Output: to return answers in the original order", hint: "Queries may be sorted during processing." },
    links: []
  },
  "w19-lesson-5": {
    overview: "Mo's algorithm answers offline range queries by ordering them so a maintained window moves relatively little.",
    concepts: [
      "Divide left endpoints into blocks of roughly √n and sort queries by block, then by right endpoint.",
      "Maintain a current [left,right] window; add or remove one element as either boundary moves. The maintained statistic must support those updates efficiently.",
      "For constant-time add/remove, a common bound is O((n+q)√n) with a suitable block size, plus sorting and result costs."
    ],
    code: `// Moving a current inclusive window to a new inclusive query:
while (left > queryLeft) add(--left);
while (right < queryRight) add(++right);
while (left < queryLeft) remove(left++);
while (right > queryRight) remove(right--);`,
    walkthrough: "Moving [1,2] to [0,3] adds indices 0 and 3. Moving next to [1,3] removes index 0. For distinct counts, add/remove maintain value frequencies.",
    pitfalls: "The code shows boundary movement only; sorting queries and implementing add/remove are required. Standard Mo's algorithm is offline and does not directly handle arbitrary updates.",
    question: { title: "Expand", prompt: "Which indices are added moving [1,2] to [0,3]?", example: "Output: 0 and 3", hint: "Extend both boundaries." },
    secondQuestion: { title: "Shrink", prompt: "Which index is removed moving [0,3] to [1,3]?", example: "Output: 0", hint: "Move the left boundary right." },
    links: []
  },
  "w19-lesson-6": {
    overview: "Computational geometry solves problems involving points, lines and shapes, often using vector arithmetic.",
    concepts: [
      "The cross product of vectors AB and AC indicates orientation: positive for counterclockwise, negative for clockwise and zero for collinear points.",
      "Squared distances avoid square roots when only comparing distances. Cast before subtraction and multiplication to reduce overflow risk.",
      "Floating-point equality is delicate; exact integer arithmetic is useful when coordinate bounds permit it."
    ],
    code: `static long cross(int ax, int ay, int bx, int by, int cx, int cy) {
    long abx = (long) bx - ax, aby = (long) by - ay;
    long acx = (long) cx - ax, acy = (long) cy - ay;
    return abx * acy - aby * acx;
} // coordinate bounds must ensure products and result fit long`,
    walkthrough: "For A=(0,0), B=(1,0), C=(1,1), cross=1, so the turn is counterclockwise. C=(2,0) gives zero, so the points are collinear.",
    pitfalls: "Even long can overflow for unrestricted int coordinates. State coordinate limits and use wider exact arithmetic if necessary.",
    question: { title: "Orientation", prompt: "What is the orientation of (0,0), (1,0), (1,1)?", example: "Output: counterclockwise", hint: "The cross product is positive." },
    secondQuestion: { title: "Collinear", prompt: "Are (0,0), (1,0), (2,0) collinear?", example: "Output: yes", hint: "Their cross product is zero." },
    links: [{ title: "Erect the Fence", difficulty: "Hard", url: "https://leetcode.com/problems/erect-the-fence/" }]
  },
  "w19-lesson-7": {
    overview: "A convex hull is the smallest convex polygon containing all input points. Graham scan constructs a hull using orientation tests.",
    concepts: [
      "Choose an anchor, sort points by polar angle and process them using a stack. Remove turns that violate the desired convex orientation.",
      "Collinear points and duplicate coordinates require an explicit policy: keep only extreme points or include every boundary point.",
      "Sorting dominates at O(n log n); each point enters and leaves the stack at most once."
    ],
    code: `// Orientation of A=(0,0), B=(1,0), C=(1,1):
long cross = 1L * 1 - 0L * 1;
System.out.println(cross > 0); // true: counterclockwise`,
    walkthrough: "The four corners of a square form its hull; a point strictly inside is excluded. Collinear points on an edge may be retained or omitted depending on the problem.",
    pitfalls: "The snippet illustrates a turn test, not the full scan. Tie handling for collinear points is essential, especially when all boundary points are required.",
    question: { title: "Interior point", prompt: "Is a strictly interior point a corner of the convex hull?", example: "Output: no", hint: "The outer boundary already contains it." },
    secondQuestion: { title: "Turn", prompt: "What does a positive 2D cross product indicate?", example: "Output: counterclockwise turn", hint: "Use the standard orientation convention." },
    links: [{ title: "Erect the Fence", difficulty: "Hard", url: "https://leetcode.com/problems/erect-the-fence/" }]
  },
  "w19-lesson-8": {
    overview: "The closest-pair problem finds the two points with minimum Euclidean distance.",
    concepts: [
      "A brute-force solution compares every pair in O(n²) time and is a useful reference for testing.",
      "A divide-and-conquer method sorts points by x, solves both halves, then checks candidates near the dividing line ordered by y.",
      "With careful merging and strip processing, the planar algorithm runs in O(n log n). Duplicate points immediately give distance zero."
    ],
    code: `long dx = 3, dy = 4;
long squaredDistance = dx * dx + dy * dy;
System.out.println(squaredDistance); // 25`,
    walkthrough: "Points (0,0) and (3,4) have squared distance 25 and distance 5. Two identical points have distance 0.",
    pitfalls: "The snippet computes one squared distance, not the full closest-pair algorithm. Guard against overflow for large coordinate differences.",
    question: { title: "Distance", prompt: "What is the distance between (0,0) and (3,4)?", example: "Output: 5", hint: "Use the 3-4-5 triangle." },
    secondQuestion: { title: "Duplicates", prompt: "What is the minimum distance if two input points are identical?", example: "Output: 0", hint: "Their coordinate differences are zero." },
    links: []
  },
  "w19-lesson-9": {
    overview: "Suffix arrays and suffix trees organise suffixes of a string to support efficient text queries.",
    concepts: [
      "A suffix array stores starting indices of all suffixes in lexicographic order. Binary search can locate the range of suffixes beginning with a pattern.",
      "An LCP array stores common-prefix lengths of adjacent sorted suffixes, helping identify repeated substrings.",
      "A suffix tree compresses common suffix paths into edges. Practical construction and memory costs depend on the chosen algorithm and representation."
    ],
    code: `// Sorted suffixes of "banana": a, ana, anana, banana, na, nana.
int[] suffixArray = {5,3,1,0,4,2};
System.out.println(suffixArray[0]); // 5`,
    walkthrough: "The smallest suffix of \"banana\" is \"a\", starting at index 5. The adjacent suffixes \"ana\" and \"anana\" share prefix \"ana\" of length 3.",
    pitfalls: "The example illustrates the representation, not an efficient construction algorithm. A naive approach storing all suffix strings can use quadratic space.",
    question: { title: "Suffixes", prompt: "Sort the nonempty suffixes of \"aba\".", example: "Output: a, aba, ba", hint: "Write the suffix at each starting index." },
    secondQuestion: { title: "LCP", prompt: "What is the common-prefix length of \"ana\" and \"anana\"?", example: "Output: 3", hint: "The shorter suffix is a prefix of the longer." },
    links: [{ title: "Longest Duplicate Substring", difficulty: "Hard", url: "https://leetcode.com/problems/longest-duplicate-substring/" }]
  },
  "w19-lesson-10": {
    overview: "Rolling hashes update a window's hash efficiently; Aho–Corasick matches many patterns using a trie and failure links.",
    concepts: [
      "A rolling hash removes the outgoing character's contribution and adds the incoming one. Equal hashes are candidates, not proof of equal strings.",
      "Aho–Corasick builds a trie of patterns and failure links to the longest useful suffix, reporting matches while scanning the text.",
      "For a fixed alphabet and suitable representation, preprocessing and scanning are linear in pattern length plus text length and reported matches."
    ],
    code: `String text = "ababa";
String pattern = "aba";
System.out.println(text.startsWith(pattern, 0)); // true
System.out.println(text.startsWith(pattern, 2)); // true`,
    walkthrough: "The pattern \"aba\" occurs at positions 0 and 2 in \"ababa\"; matches overlap. Aho–Corasick can find several different patterns in the same scan.",
    pitfalls: "The snippet verifies candidate positions rather than implementing a hash or automaton. Verify hash matches against characters to avoid collision errors.",
    question: { title: "Overlapping matches", prompt: "Where does \"aba\" occur in \"ababa\"?", example: "Output: 0 and 2", hint: "Matches can overlap." },
    secondQuestion: { title: "Hash collision", prompt: "Do equal hashes prove two strings are equal?", example: "Output: no", hint: "Different strings can share a hash." },
    links: [{ title: "Find the Index of the First Occurrence in a String", difficulty: "Easy", url: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/" }]
  },
  "w19-lesson-11": {
    overview: "A suffix automaton is a compact state machine representing all substrings of a string.",
    concepts: [
      "A state represents a group of substrings with the same set of ending positions. Transitions append characters, and suffix links connect to shorter related states.",
      "Build the automaton incrementally, sometimes cloning a state when one transition needs to represent two different length ranges.",
      "For a fixed alphabet with suitable transitions, construction is linear in string length and uses O(n) states."
    ],
    code: `String s = "aba";
java.util.Set<String> substrings = new java.util.HashSet<>();
for (int i=0; i<s.length(); i++)
    for (int j=i+1; j<=s.length(); j++) substrings.add(s.substring(i,j));
System.out.println(substrings.size()); // 5: a, b, ab, ba, aba`,
    walkthrough: "\"aba\" has five distinct nonempty substrings: a, b, ab, ba and aba. A suffix automaton represents these paths compactly without materialising every substring.",
    pitfalls: "The example enumerates substrings for understanding, not a suffix-automaton implementation. Construction needs careful clone and suffix-link handling.",
    question: { title: "Distinct substrings", prompt: "How many distinct nonempty substrings does \"aa\" have?", example: "Output: 2", hint: "They are a and aa." },
    secondQuestion: { title: "Substring", prompt: "Is \"ba\" a substring of \"aba\"?", example: "Output: yes", hint: "It occupies consecutive positions 1 and 2." },
    links: [{ title: "Longest Duplicate Substring", difficulty: "Hard", url: "https://leetcode.com/problems/longest-duplicate-substring/" }]
  },
  "w19-lesson-12": {
    overview: "Heavy-light decomposition (HLD) breaks tree paths into a small number of contiguous segments for path queries.",
    concepts: [
      "For each node, select a child with the largest subtree as heavy; other child edges are light. Heavy edges form chains.",
      "Crossing a light edge at least roughly halves the remaining subtree size, so a root-to-node path crosses O(log n) light edges.",
      "Assign positions along chains and use a segment tree or Fenwick tree for segment queries. A path query commonly costs O(log² n)."
    ],
    code: `// Root has child subtree sizes 5 and 2.
int leftSize = 5, rightSize = 2;
String heavyChild = leftSize >= rightSize ? "left" : "right";
System.out.println(heavyChild); // left`,
    walkthrough: "If the root's child subtrees have sizes 5 and 2, choose the size-5 child as heavy. A path crossing the smaller child's light edge enters a substantially smaller subtree.",
    pitfalls: "The snippet selects one heavy child only. A complete HLD must compute subtree sizes, chain heads, positions and the required range-query structure.",
    question: { title: "Heavy child", prompt: "Which child is heavy if subtree sizes are 5 and 2?", example: "Output: the size-5 child", hint: "Choose the largest subtree." },
    secondQuestion: { title: "Path queries", prompt: "What structure can answer range sums along each heavy chain?", example: "Output: a segment tree or Fenwick tree", hint: "Chains are mapped to contiguous positions." },
    links: []
  },
  "w19-lesson-13": {
    overview: "Centroid decomposition recursively splits a tree around vertices whose removal leaves no component larger than half the current tree.",
    concepts: [
      "Find a centroid by using subtree sizes. Removing it separates the tree into smaller components; recursively decompose each component.",
      "Each decomposition level shrinks component size by at least half, giving O(log n) decomposition depth.",
      "The resulting centroid tree helps answer problems involving distances or paths through different parts of the original tree."
    ],
    code: `// A chain of 5 nodes: 0--1--2--3--4.
int centroid = 2;
int leftComponentSize = 2, rightComponentSize = 2;
System.out.println(leftComponentSize <= 5 / 2 && rightComponentSize <= 5 / 2);`,
    walkthrough: "Removing node 2 from a five-node chain leaves components {0,1} and {3,4}, each size 2. A two-node tree has either node as a centroid.",
    pitfalls: "A centroid is not necessarily the root, and a tree can have two centroids. Size calculations must refer to the current component.",
    question: { title: "Chain centroid", prompt: "What is a centroid of 0--1--2--3--4?", example: "Output: 2", hint: "Remove the middle node." },
    secondQuestion: { title: "Two nodes", prompt: "How many centroids can a two-node tree have?", example: "Output: 2", hint: "Removing either leaves one node." },
    links: []
  },
  "w19-lesson-14": {
    overview: "Binary lifting precomputes ancestors at powers of two to answer ancestor and lowest-common-ancestor (LCA) queries efficiently.",
    concepts: [
      "up[k][v] stores the 2^k-th ancestor of v. Build it from up[k−1][up[k−1][v]], handling the root convention.",
      "To find an LCA, first lift the deeper node to equal depth, then lift both from high powers down until their parents match.",
      "Preprocessing takes O(n log n) time and space; each query takes O(log n)."
    ],
    code: `// Given valid up[k-1] entries and a self-parenting root:
up[k][v] = up[k - 1][up[k - 1][v]];`,
    walkthrough: "In 0→1→2→3, the 2-step ancestor of 3 is 1. The LCA of 2 and 3 is 2 because 2 lies on the path from the root to 3.",
    pitfalls: "The snippet is one table transition, not a complete LCA implementation. Choose and consistently use a root-parent convention.",
    question: { title: "Ancestor", prompt: "In 0→1→2→3, what is the 2-step ancestor of 3?", example: "Output: 1", hint: "Move to 2, then 1." },
    secondQuestion: { title: "LCA", prompt: "In that chain, what is LCA(2,3)?", example: "Output: 2", hint: "A node is its own ancestor." },
    links: [{ title: "Lowest Common Ancestor of a Binary Tree", difficulty: "Medium", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" }]
  },
  "w19-lesson-15": {
    overview: "Network flow sends a quantity through directed edges subject to capacities and conservation at intermediate vertices.",
    concepts: [
      "The maximum-flow problem maximises flow from source to sink without exceeding edge capacities.",
      "Residual edges represent remaining capacity and possible cancellation of previous flow. Augmenting paths increase the total until no such path remains.",
      "The max-flow/min-cut theorem states that maximum flow equals the capacity of a minimum source-sink cut."
    ],
    code: `// Two independent source-to-sink paths with capacities 3 and 2.
int pathOne = 3, pathTwo = 2;
System.out.println(pathOne + pathTwo); // max flow 5 in this network`,
    walkthrough: "If source→A→sink has capacity 3 on both edges and source→B→sink has capacity 2 on both, send 3 and 2 for total 5. The two outgoing source edges form a cut of capacity 5.",
    pitfalls: "The example is a simple network, not a general max-flow implementation. Reverse residual edges are essential for revising earlier choices.",
    question: { title: "Two paths", prompt: "What is the total flow of independent paths carrying 3 and 2?", example: "Output: 5", hint: "Add the path flows." },
    secondQuestion: { title: "Capacity", prompt: "Can an edge of capacity 3 carry flow 4?", example: "Output: no", hint: "Flow cannot exceed capacity." },
    links: []
  },
  "w19-lesson-16": {
    overview: "Bipartite matching chooses edges between two groups so each vertex participates in at most one chosen edge.",
    concepts: [
      "A matching is maximum when no other matching has more edges. A greedy first match can be suboptimal.",
      "An augmenting path alternates unmatched and matched edges; flipping those edges increases matching size by one.",
      "Matching can be reduced to maximum flow using unit capacities from source to left vertices, across allowed edges, and from right vertices to sink."
    ],
    code: `// A can match 1 or 2; B can match only 1.
String[] matching = {"A-2", "B-1"};
System.out.println(matching.length); // 2`,
    walkthrough: "If A first takes 1, B is blocked. Reassign A to 2 and B to 1 to obtain two matches. A single edge can match at most one pair.",
    pitfalls: "Maximum matching is not the same as a maximal matching; a maximal matching cannot add a single edge but may still be improvable by rearranging.",
    question: { title: "Reassign", prompt: "A can use 1 or 2; B can use only 1. What is the maximum matching size?", example: "Output: 2", hint: "Give 2 to A and 1 to B." },
    secondQuestion: { title: "Constraint", prompt: "Can a vertex appear in two edges of the same matching?", example: "Output: no", hint: "Each vertex may be matched once." },
    links: []
  },
  "w19-lesson-17": {
    overview: "Rollback DSU supports undoing recent unions; persistent DSU supports querying earlier versions under a specified persistence model.",
    concepts: [
      "A rollback DSU records each change to parent and size on a history stack. Undo restores changes back to a saved snapshot.",
      "Union by size keeps height logarithmic without path compression, making each union's changes small and easy to undo.",
      "Offline dynamic connectivity can apply edges during time intervals and roll back when leaving a segment of time."
    ],
    code: `static class RollbackDSU {
    private final int[] parent, size;
    private final java.util.List<int[]> history = new java.util.ArrayList<>();
    RollbackDSU(int n) {
        if (n < 0) throw new IllegalArgumentException("negative size");
        parent = new int[n];
        size = new int[n];
        for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
    }
    int find(int x) {
        if (x < 0 || x >= parent.length) throw new IndexOutOfBoundsException();
        while (parent[x] != x) x = parent[x];
        return x;
    }
    boolean union(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (size[a] < size[b]) { int t = a; a = b; b = t; }
        history.add(new int[]{b, a, size[a]});
        parent[b] = a;
        size[a] += size[b];
        return true;
    }
    int snapshot() { return history.size(); }
    void rollback(int snapshot) {
        if (snapshot < 0 || snapshot > history.size())
            throw new IllegalArgumentException("invalid snapshot");
        while (history.size() > snapshot) {
            int[] change = history.remove(history.size() - 1);
            parent[change[0]] = change[0];
            size[change[1]] = change[2];
        }
    }
}`,
    walkthrough: "Create RollbackDSU(3) and save snapshot(). union(0,1) creates {0,1},{2}; find(0) equals find(1). Calling rollback with the saved snapshot restores three separate sets.",
    pitfalls: "Snapshots are stack positions: after rolling back and making new unions, old snapshots from the discarded branch are no longer valid. Path compression is omitted so changes can be undone.",
    question: { title: "Rollback", prompt: "After union(0,1), what does rolling back to the earlier snapshot restore?", example: "Output: separate sets {0} and {1}", hint: "Undo the union's parent and size changes." },
    secondQuestion: { title: "Compression", prompt: "Why is standard path compression often omitted in rollback DSU?", example: "Output: it changes many parent pointers that would need undoing", hint: "Rollback records mutations." },
    links: []
  },
  "w19-lesson-18": {
    overview: "Link-cut trees maintain a changing forest and support operations on paths without rebuilding the whole tree.",
    concepts: [
      "Typical operations include link two separate trees, cut an existing edge, and query or update information along a path.",
      "A common implementation uses splay trees to represent preferred paths and expose a requested path.",
      "Operations have amortised O(log n) bounds in standard implementations, but correctness requires careful handling of reversals and lazy updates."
    ],
    code: `// Initially: 0--1 and isolated 2.
// link(1,2) creates 0--1--2.
// cut(0,1) leaves isolated 0 and component 1--2.`,
    walkthrough: "Linking 1 and 2 connects the two components. Cutting 0--1 then separates 0 from the remaining 1--2 component.",
    pitfalls: "This is an operations example, not a link-cut implementation. Linking nodes already connected would create a cycle and is invalid for a forest.",
    question: { title: "Link", prompt: "Link 1 to isolated 2 in 0--1. Are 0 and 2 connected?", example: "Output: yes", hint: "The resulting path is 0--1--2." },
    secondQuestion: { title: "Cut", prompt: "Cut 0--1 from 0--1--2. Are 0 and 2 connected?", example: "Output: no", hint: "The path has been broken." },
    links: []
  },
  "w19-lesson-19": {
    overview: "FFT and NTT accelerate convolution, a common operation in polynomial multiplication.",
    concepts: [
      "The coefficient of x^k in a product is the sum of a[i]×b[k−i]. Direct convolution takes O(nm).",
      "FFT uses complex roots of unity and runs in O(N log N) for a suitably padded transform size N. NTT uses modular arithmetic and suitable roots of unity.",
      "FFT needs rounding and numerical-error care; NTT needs an appropriate modulus and transform length."
    ],
    code: `// (1 + 2x)(3 + 4x) = 3 + 10x + 8x².
int[] a = {1,2}, b = {3,4}, c = new int[3];
for (int i=0; i<a.length; i++)
    for (int j=0; j<b.length; j++) c[i+j] += a[i]*b[j];
System.out.println(java.util.Arrays.toString(c)); // [3,10,8]`,
    walkthrough: "The middle coefficient is 1×4 + 2×3 = 10. The direct loop is easy to understand; transforms become useful for much larger polynomials.",
    pitfalls: "This is direct convolution, not an FFT or NTT. Choose padding and arithmetic carefully in a transform implementation.",
    question: { title: "Convolution", prompt: "What is the coefficient of x in (1+2x)(3+4x)?", example: "Output: 10", hint: "Add 1×4 and 2×3." },
    secondQuestion: { title: "Constant term", prompt: "What is the constant coefficient in the same product?", example: "Output: 3", hint: "Multiply the two constant terms." },
    links: []
  },
  "w19-lesson-20": {
    overview: "External-memory algorithms minimise costly disk transfers; parallel algorithms distribute work across multiple processing units.",
    concepts: [
      "External merge sort sorts chunks that fit in memory, writes sorted runs, then merges them using buffered reads and writes.",
      "Parallel work must be partitioned and combined safely. Speedup is limited by serial work, communication and scheduling overhead.",
      "Measure the relevant resource: RAM algorithms often count operations, while external-memory algorithms also count block transfers."
    ],
    code: `// Two sorted runs produced by an external sort:
int[] run1 = {1,4}, run2 = {2,3};
// A merge reads the smallest front element from either run.
System.out.println(Math.min(run1[0], run2[0])); // 1`,
    walkthrough: "Merge runs [1,4] and [2,3] by reading 1,2,3,4. In a real external sort the runs may be files and each read is buffered rather than loading everything into memory.",
    pitfalls: "The snippet illustrates one merge comparison, not disk I/O or a parallel implementation. Parallel execution does not guarantee linear speedup.",
    question: { title: "Merge runs", prompt: "Merge sorted runs [1,4] and [2,3].", example: "Output: [1,2,3,4]", hint: "Repeatedly choose the smaller front value." },
    secondQuestion: { title: "Bottleneck", prompt: "Why might adding processors fail to double performance?", example: "Output: serial work and overhead limit speedup", hint: "Not all work can be parallelised." },
    links: [{ title: "Merge Sorted Array", difficulty: "Easy", url: "https://leetcode.com/problems/merge-sorted-array/" }]
  }
};
