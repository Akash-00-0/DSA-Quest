import type { ChallengeQuestion } from "./curriculum";

type Question = [string, string[], number, string];

function challenge(easy: Question, medium: Question, hard: Question): ChallengeQuestion[] {
  return [easy, medium, hard].map(([question, options, answer, explanation], index) => ({
    difficulty: (["Easy", "Medium", "Hard"] as const)[index],
    question,
    options,
    answer,
    explanation,
  }));
}

export const worldChallenges: Record<number, ChallengeQuestion[]> = {
  2: challenge(
    ["What is the GCD of 12 and 18?", ["2", "3", "6", "12"], 2, "6 is the largest positive integer dividing both numbers."],
    ["What is 2⁵ mod 7?", ["1", "2", "4", "5"], 2, "2⁵ is 32 and 32 has remainder 4 modulo 7."],
    ["How many ways can you choose 2 items from 5 distinct items, ignoring order?", ["5", "10", "20", "25"], 1, "The binomial coefficient C(5,2) is 5×4/(2×1) = 10."]
  ),
  3: challenge(
    ["What is the time complexity of one pass through n items?", ["O(1)", "O(log n)", "O(n)", "O(n²)"], 2, "One constant-time operation per item gives linear time."],
    ["What is the complexity of two nested loops, each running n times?", ["O(log n)", "O(n)", "O(n²)", "O(2ⁿ)"], 2, "The inner operation runs n × n times."],
    ["What is the complexity of T(n) = 2T(n/2) + n with a constant base case?", ["O(log n)", "O(n)", "O(n log n)", "O(n²)"], 2, "There are logarithmically many levels, each doing O(n) work."]
  ),
  4: challenge(
    ["Which index accesses the first element of a Java array?", ["0", "1", "-1", "array.length"], 0, "Java arrays use zero-based indexing."],
    ["What is the sum of indices 1 through 3 in [2, 4, 1, 3]?", ["5", "6", "8", "10"], 2, "The values are 4, 1 and 3, which sum to 8."],
    ["What is the maximum non-empty contiguous subarray sum of [-2, 3, -1, 4, -5]?", ["3", "4", "6", "7"], 2, "The subarray [3, -1, 4] sums to 6."]
  ),
  5: challenge(
    ["Which Java method compares String contents?", ["==", "equals()", "length()", "charAt()"], 1, "equals() compares String contents; == compares references."],
    ["Which of these is a palindrome?", ["algorithm", "level", "array", "coding"], 1, "level reads the same forward and backward."],
    ["What is the length of the longest substring without repeated characters in 'abba'?", ["1", "2", "3", "4"], 1, "The longest valid substrings, such as 'ab' and 'ba', have length 2."]
  ),
  6: challenge(
    ["What prerequisite does ordinary binary search require?", ["The array is sorted", "The array has even length", "All values are distinct", "Values are positive"], 0, "Binary search uses ordering to discard half the search range."],
    ["What is the worst-case time complexity of binary search on n sorted elements?", ["O(1)", "O(log n)", "O(n)", "O(n²)"], 1, "Each comparison halves the remaining search interval."],
    ["In [1, 2, 2, 2, 4], what is the zero-based index of the first 2?", ["0", "1", "2", "3"], 1, "The first occurrence is at index 1; continue searching left after finding a match."]
  ),
  7: challenge(
    ["Which sorting algorithm repeatedly swaps adjacent out-of-order values?", ["Bubble sort", "Merge sort", "Counting sort", "Heap sort"], 0, "Bubble sort compares neighbouring values and swaps them as needed."],
    ["What is merge sort's worst-case time complexity?", ["O(log n)", "O(n)", "O(n log n)", "O(n²)"], 2, "There are O(log n) levels, each with O(n) merging work."],
    ["What does a stable sort preserve?", ["Original order of equal keys", "Original order of all keys", "Constant memory", "Already-sorted input only"], 0, "Equal-key elements retain their relative order."]
  ),
  8: challenge(
    ["Which technique maintains a contiguous range as its endpoints move?", ["Sliding window", "Binary heap", "Tree rotation", "Union-find"], 0, "A sliding window maintains information about a contiguous range."],
    ["For non-negative values, which technique can find a pair with a target sum in a sorted array?", ["Two pointers", "Depth-first search", "Heapify", "Topological sort"], 0, "Move the left or right pointer based on whether the sum is too small or too large."],
    ["What is the sum of indices 2 through 4 if prefix[0]=0 and prefix[i+1] is the sum through index i?", ["prefix[4] - prefix[2]", "prefix[5] - prefix[2]", "prefix[4] - prefix[1]", "prefix[5] - prefix[3]"], 1, "Subtract the sum before index 2 from the sum through index 4."]
  ),
  9: challenge(
    ["What does a node in a singly linked list usually contain?", ["A value and a next reference", "Only an index", "A value and two children", "A sorted array"], 0, "Each node holds data and a reference to the next node."],
    ["What is the time to find the last node of a singly linked list without a tail reference?", ["O(1)", "O(log n)", "O(n)", "O(n²)"], 2, "The list must be traversed from its head."],
    ["Why can Floyd's cycle detection use constant extra space?", ["It changes every node", "It uses two pointers", "It sorts the list", "It stores visited nodes"], 1, "Slow and fast pointers detect a cycle without storing a visited set."]
  ),
  10: challenge(
    ["Which order does a stack use?", ["FIFO", "LIFO", "Sorted order", "Random order"], 1, "Last in, first out means the latest pushed item is removed first."],
    ["Which structure is commonly used to check balanced parentheses?", ["Stack", "Queue", "Heap", "Array sorting"], 0, "Push opening brackets and match each closing bracket with the top."],
    ["For [2, 1, 4], what is the next greater element to the right of 2?", ["1", "2", "4", "None"], 2, "4 is the first later value greater than 2."]
  ),
  11: challenge(
    ["What does a HashSet primarily store?", ["Unique values", "Key-value pairs", "Only sorted values", "Only integers"], 0, "A set contains no duplicate elements."],
    ["What is a hash collision?", ["Two keys produce the same hash", "Two equal keys have different values", "A map has no entries", "A key is removed"], 0, "Distinct keys may have the same hash and must still be distinguished."],
    ["In Java, what must hold for two equal objects used as hash keys?", ["Their hashCode values are equal", "Their references are identical", "They have different hashCode values", "They must be strings"], 0, "The equals/hashCode contract requires equal objects to have equal hash codes."]
  ),
  12: challenge(
    ["What prevents a recursive function from calling itself forever?", ["A reachable base case", "A larger input", "A global variable", "Sorting"], 0, "A reachable base case stops recursive calls."],
    ["How many subsets does a set of 3 distinct items have?", ["3", "6", "8", "9"], 2, "Each item has two choices: included or excluded, giving 2³ subsets."],
    ["What does backtracking do after exploring a choice?", ["Undoes the choice before exploring alternatives", "Always exits the program", "Sorts the input", "Keeps every choice permanently"], 0, "Restoring state lets subsequent branches explore independent choices."]
  ),
  13: challenge(
    ["How many children can a binary-tree node have at most?", ["1", "2", "3", "Unlimited"], 1, "A binary node has at most a left and a right child."],
    ["Which traversal visits root before its children?", ["Preorder", "Inorder", "Postorder", "Reverse inorder"], 0, "Preorder visits root, then left subtree, then right subtree."],
    ["What is the height in edges of a root with one child and one grandchild in a chain?", ["1", "2", "3", "4"], 1, "The longest root-to-leaf path has two edges."]
  ),
  14: challenge(
    ["In a min-heap, how does a parent compare to its children?", ["It is no greater than either child", "It is always greater", "It is equal to both", "No ordering is required"], 0, "The min-heap property makes each parent no greater than its children."],
    ["What traversal yields sorted keys in a valid BST with distinct keys?", ["Preorder", "Inorder", "Postorder", "Level order"], 1, "Inorder visits left subtree, root and right subtree."],
    ["What is the worst-case height of an unbalanced BST with n nodes?", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], 2, "A BST can degenerate into a chain of n nodes."]
  ),
  15: challenge(
    ["What characterises a greedy algorithm?", ["It makes locally preferred choices", "It tries all choices", "It always uses recursion", "It always sorts numbers"], 0, "Greedy algorithms select a local choice at each step."],
    ["For selecting the most non-overlapping intervals, which ordering supports the standard greedy algorithm?", ["Earliest finishing time", "Latest finishing time", "Longest duration first", "Random order"], 0, "Choosing the earliest finishing compatible interval leaves the most room for later intervals."],
    ["Does choosing a locally optimal move always guarantee a globally optimal solution?", ["Yes, for all problems", "No; a correctness argument is needed", "Only when input is sorted", "Only for arrays"], 1, "Greedy choices require a proof, such as an exchange argument, for the specific problem."]
  ),
  16: challenge(
    ["Which data structure normally manages the frontier in breadth-first search?", ["Queue", "Stack", "Heap only", "Hash function"], 0, "BFS explores vertices in discovery order with a queue."],
    ["Which algorithm finds shortest paths in an unweighted graph?", ["BFS", "Binary search", "Merge sort", "Heap sort"], 0, "BFS processes vertices by increasing number of edges from the source."],
    ["When is Dijkstra's standard algorithm valid for shortest paths?", ["When edge weights are non-negative", "Only for trees", "When every edge is negative", "Only for undirected graphs"], 0, "Standard Dijkstra relies on non-negative edge weights."]
  ),
  17: challenge(
    ["What does memoisation store?", ["Previously computed subproblem results", "Only input values", "A sorted list", "Program source code"], 0, "Memoisation reuses answers instead of recomputing the same subproblem."],
    ["Which recurrence describes Fibonacci numbers for n ≥ 2?", ["F(n)=F(n-1)+F(n-2)", "F(n)=2F(n-1)", "F(n)=n²", "F(n)=F(n+1)"], 0, "Each Fibonacci number is the sum of its previous two."],
    ["In 0/1 knapsack, how often may each item be selected?", ["At most once", "Unlimited times", "Exactly twice", "Only if its weight is zero"], 0, "The 0/1 choice is to take or leave each item once."]
  ),
  18: challenge(
    ["What kind of keys is a trie commonly used to store?", ["Strings or sequences", "Only floating-point values", "Only images", "Only graph edges"], 0, "Trie edges can represent successive characters or other sequence elements."],
    ["What does a union-find structure efficiently track?", ["Disjoint sets", "Sorted substrings", "Binary search indices", "Stack order"], 0, "Union-find merges sets and checks representatives."],
    ["For an associative range-sum operation, what is a typical segment-tree query complexity?", ["O(1)", "O(log n)", "O(n²)", "O(2ⁿ)"], 1, "A balanced segment tree visits O(log n) relevant nodes for a range query."]
  ),
  19: challenge(
    ["What is the output of x XOR x for any integer x?", ["0", "1", "x", "-1"], 0, "Each bit XOR itself is zero."],
    ["What is a topological ordering defined for?", ["A directed acyclic graph", "Any undirected cycle", "Only a linked list", "A weighted array"], 0, "A topological order exists precisely for directed acyclic graphs."],
    ["For modular multiplication, why might intermediate overflow matter?", ["The product can overflow before the modulus is applied", "Modulo always prevents overflow", "Java integers are unbounded", "It matters only for addition"], 0, "The multiplication is evaluated in its operand type before the remainder operation."]
  ),
  20: challenge(
    ["What should you clarify before designing an interview solution?", ["Inputs, outputs and constraints", "Only the variable names", "The interviewer's keyboard", "The final answer without reasoning"], 0, "Understanding constraints and expected behaviour determines the appropriate algorithm."],
    ["Why test empty, minimal and boundary inputs?", ["They can reveal edge-case bugs", "They guarantee correctness alone", "They replace complexity analysis", "They make compilation unnecessary"], 0, "Boundary cases expose assumptions that ordinary examples may miss."],
    ["When comparing two valid solutions, what should you discuss?", ["Correctness and time/space trade-offs", "Only the number of lines", "Only the programming language", "Only the function name"], 0, "Correctness, complexity and constraints are central to an informed comparison."]
  ),
};
