import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldTwelveLessons: Record<string, Topic> = {
  "w12-lesson-1": {
    overview: "Recursion solves a problem by calling the same method on a smaller version until a base condition stops further calls.",
    concepts: [
      "A base case gives an answer directly. A recursive case reduces the problem and uses the smaller result to construct the current answer.",
      "For factorial, n! = n × (n−1)! and 0! = 1. Each call waits for the smaller call before multiplying.",
      "Check that every path moves toward a base case. Recursion uses call-stack memory and sufficiently deep recursion can overflow the stack."
    ],
    code: `static long factorial(int n) {
    if (n < 0 || n > 20) throw new IllegalArgumentException("n must be 0..20");
    if (n == 0) return 1;
    return n * factorial(n - 1);
}`,
    walkthrough: "factorial(3) waits for factorial(2), which waits for factorial(1), then factorial(0)=1. Returning gives 1, 2 and finally 6. factorial(0) returns 1 immediately.",
    pitfalls: "A missing or unreachable base case causes unbounded calls. The example limits n to 20 because 21! does not fit in long.",
    question: { title: "Trace factorial", prompt: "Calculate factorial(4) using the recursive definition.", example: "Output: 24", hint: "4 × 3 × 2 × 1." },
    secondQuestion: { title: "Base case", prompt: "What is factorial(0)?", example: "Output: 1", hint: "The base case is defined directly." },
    links: [{ title: "Fibonacci Number", difficulty: "Easy", url: "https://leetcode.com/problems/fibonacci-number/" }]
  },
  "w12-lesson-2": {
    overview: "The call stack stores active method calls. A recursion tree illustrates which calls produce which smaller calls.",
    concepts: [
      "Each call has its own local variables and waits until its recursive calls return. The deepest active chain determines maximum stack depth.",
      "Naive Fibonacci makes two calls for n≥2: fib(n−1) and fib(n−2). The same subproblem appears repeatedly in its recursion tree.",
      "Naive Fibonacci has exponential time and O(n) maximum stack space. Memoisation can avoid repeated calculations."
    ],
    code: `static int fib(int n) {
    if (n < 0 || n > 30) throw new IllegalArgumentException("n must be 0..30");
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}`,
    walkthrough: "fib(4) calls fib(3) and fib(2); fib(3) also calls fib(2), so fib(2) is computed twice. The result is 3. fib(0) is a direct base case.",
    pitfalls: "The total number of calls is not the same as maximum simultaneous stack depth. This example deliberately uses naive recursion for learning and limits n.",
    question: { title: "Repeated call", prompt: "Which subproblem is evaluated twice in the naive recursion tree for fib(4)?", example: "Output: fib(2)", hint: "One fib(2) comes directly from fib(4), another from fib(3)." },
    secondQuestion: { title: "Trace values", prompt: "What is fib(5) if fib(0)=0 and fib(1)=1?", example: "Output: 5", hint: "Add the two preceding values." },
    links: [{ title: "Fibonacci Number", difficulty: "Easy", url: "https://leetcode.com/problems/fibonacci-number/" }]
  },
  "w12-lesson-3": {
    overview: "Direct recursion calls the same method directly. A recursive call is in tail position when no further computation is needed after it returns.",
    concepts: [
      "A tail-recursive method can carry accumulated work in parameters. For example, a running sum is updated before making the next call.",
      "Tail position is a property of the call, not a guarantee of optimisation. Java does not guarantee tail-call elimination.",
      "An equivalent loop can avoid deep call stacks in Java. Mutual recursion is different: two or more methods call one another."
    ],
    code: `static long sumTail(int n, long total) {
    if (n < 0) throw new IllegalArgumentException("n must be non-negative");
    if (n == 0) return total;
    return sumTail(n - 1, total + n);
}
// sumTail(3, 0) returns 6`,
    walkthrough: "sumTail(3,0) calls sumTail(2,3), then sumTail(1,5), then sumTail(0,6), which returns 6. The final recursive call has no addition waiting afterward.",
    pitfalls: "Java may retain every stack frame even in tail-recursive code. The running total can overflow long for sufficiently large inputs.",
    question: { title: "Accumulator", prompt: "What is sumTail(4,0)?", example: "Output: 10", hint: "Add 4, 3, 2 and 1 to the accumulator." },
    secondQuestion: { title: "Tail position", prompt: "Is return 1 + f(n-1) a tail call?", example: "Output: no", hint: "An addition remains after f returns." },
    links: [{ title: "Fibonacci Number", difficulty: "Easy", url: "https://leetcode.com/problems/fibonacci-number/" }]
  },
  "w12-lesson-4": {
    overview: "Recursion and iteration can express many of the same algorithms, but they manage repeated work differently.",
    concepts: [
      "Recursion stores unfinished calls on the call stack. Iteration usually stores state in local variables or an explicit data structure.",
      "A loop is often simpler for a single chain of repeated steps. Recursion can make branching structures such as trees easier to express.",
      "Compare both time and auxiliary space: a linear recursive sum uses O(n) stack space; its iterative version uses O(1)."
    ],
    code: `static long sumIterative(int n) {
    if (n < 0) throw new IllegalArgumentException("n must be non-negative");
    long sum = 0;
    for (int i = 1; i <= n; i++) {
        sum += i;
        if (i == n) break; // avoids int wraparound when n is MAX_VALUE
    }
    return sum;
}`,
    walkthrough: "For n=3, the loop adds 1, 2 and 3 to get 6. For n=0, it adds nothing and returns 0. A recursive version can produce the same result with additional stack frames.",
    pitfalls: "Do not assume recursion is automatically faster or optimised away. Very large inputs require careful attention to numeric ranges and runtime.",
    question: { title: "Sum", prompt: "Find the sum from 1 through 4.", example: "Output: 10", hint: "Add each value once." },
    secondQuestion: { title: "Memory", prompt: "What auxiliary space does a loop with a fixed number of local variables use?", example: "Output: O(1)", hint: "The number of variables does not grow with n." },
    links: [{ title: "Fibonacci Number", difficulty: "Easy", url: "https://leetcode.com/problems/fibonacci-number/" }]
  },
  "w12-lesson-5": {
    overview: "Recursive array and string methods process one position and delegate the remaining positions to another call.",
    concepts: [
      "Pass an index instead of copying a shorter array at each step. The base case occurs when the index reaches the array length.",
      "Return the current value plus the result for the remaining suffix. The call stack then combines results while returning.",
      "A length-n scan takes O(n) time and O(n) stack space. Iteration avoids the call stack when recursion is not required."
    ],
    code: `static long sumFrom(int[] a, int index) {
    if (index < 0 || index > a.length) throw new IllegalArgumentException("index");
    if (index == a.length) return 0;
    return a[index] + sumFrom(a, index + 1);
}
// sumFrom(new int[]{2, 4, 1}, 0) returns 7`,
    walkthrough: "For [2,4,1], sumFrom at indices 0,1,2 waits for the empty suffix at index 3. Returning combines 0+1+4+2=7. An empty array starts at the base case.",
    pitfalls: "Do not read a[index] before checking the base case. Deep recursion can overflow the JVM stack.",
    question: { title: "Suffix sum", prompt: "For [3,5,2], what is sumFrom at index 1?", example: "Output: 7", hint: "Add 5 and 2." },
    secondQuestion: { title: "Empty suffix", prompt: "What is sumFrom([3,5], 2)?", example: "Output: 0", hint: "Index 2 equals the array length." },
    links: []
  },
  "w12-lesson-6": {
    overview: "Backtracking explores choices, then undoes each choice before trying another. Subsets can be generated by including or excluding every element.",
    concepts: [
      "At each index choose to exclude the value or include it. When every index has been decided, copy the current path into the results.",
      "Remove the included value after returning so the path is correct for later branches. Copying is essential because the path continues to change.",
      "For n distinct elements there are 2^n subsets; storing all results requires space proportional to the output."
    ],
    code: `static void subsets(int[] a, int i, java.util.List<Integer> path,
                    java.util.List<java.util.List<Integer>> result) {
    if (i == a.length) {
        result.add(new java.util.ArrayList<>(path));
        return;
    }
    subsets(a, i + 1, path, result);
    path.add(a[i]);
    subsets(a, i + 1, path, result);
    path.remove(path.size() - 1);
}
// Call with i=0 and empty path and result; assumes distinct values.`,
    walkthrough: "For [1,2], decisions produce [], [2], [1] and [1,2]. For an empty input, there is one subset: the empty subset.",
    pitfalls: "Store a copy of path, not the same mutable list. Duplicate input values can create duplicate value subsets unless handled separately.",
    question: { title: "List subsets", prompt: "List the subsets of [a,b].", example: "Output: [], [a], [b], [a,b]", hint: "Choose include or exclude for each item." },
    secondQuestion: { title: "Count subsets", prompt: "How many subsets do 3 distinct items have?", example: "Output: 8", hint: "There are two choices per item." },
    links: [{ title: "Subsets", difficulty: "Medium", url: "https://leetcode.com/problems/subsets/" }, { title: "Subsets II", difficulty: "Medium", url: "https://leetcode.com/problems/subsets-ii/" }]
  },
  "w12-lesson-7": {
    overview: "Permutations arrange selected items in order; combinations select items without caring about order.",
    concepts: [
      "For permutations of distinct values, choose any unused value for the next position, recurse, then mark it unused.",
      "For combinations, choose only indices after the last selected index. This prevents [1,2] and [2,1] from being counted separately.",
      "There are n! permutations of n distinct items and n-choose-k combinations of size k. Generating results necessarily costs time proportional to the output."
    ],
    code: `static void combinations(int[] a, int start, int k,
        java.util.List<Integer> path, java.util.List<java.util.List<Integer>> out) {
    if (path.size() == k) {
        out.add(new java.util.ArrayList<>(path));
        return;
    }
    for (int i = start; i < a.length; i++) {
        path.add(a[i]);
        combinations(a, i + 1, k, path, out);
        path.remove(path.size() - 1);
    }
} // distinct values, 0 <= k <= a.length`,
    walkthrough: "For [1,2,3] and k=2, choosing increasing indices yields [1,2], [1,3], [2,3]. For k=0 the single combination is []. Permutations of [1,2] are [1,2] and [2,1].",
    pitfalls: "Do not use the combination rule for permutations where order matters. Duplicate values require a separate deduplication strategy.",
    question: { title: "Combinations", prompt: "Choose two values from [1,2,3], ignoring order.", example: "Output: [1,2], [1,3], [2,3]", hint: "Only choose later indices after each selection." },
    secondQuestion: { title: "Permutations", prompt: "List the permutations of [a,b].", example: "Output: [a,b], [b,a]", hint: "Order matters." },
    links: [{ title: "Permutations", difficulty: "Medium", url: "https://leetcode.com/problems/permutations/" }, { title: "Combinations", difficulty: "Medium", url: "https://leetcode.com/problems/combinations/" }]
  },
  "w12-lesson-8": {
    overview: "Combination Sum searches for combinations of positive candidate values that add to a target, allowing a candidate to be reused.",
    concepts: [
      "Maintain a remaining target and a starting index. At index i, choose a[i] and recurse with the same i to permit reuse.",
      "Use nondecreasing indices so the same values in different orders do not create duplicate combinations.",
      "If candidates are positive, remaining target decreases on each choice; stop when it is zero or a candidate is too large. Complexity depends on the number of possibilities and output."
    ],
    code: `static void combinationSum(int[] a, int start, int remaining,
        java.util.List<Integer> path, java.util.List<java.util.List<Integer>> out) {
    if (remaining == 0) {
        out.add(new java.util.ArrayList<>(path));
        return;
    }
    for (int i = start; i < a.length; i++) {
        if (a[i] > remaining) continue;
        path.add(a[i]);
        combinationSum(a, i, remaining - a[i], path, out);
        path.remove(path.size() - 1);
    }
} // distinct positive candidates; target >= 0`,
    walkthrough: "For candidates [2,3,6,7] and target 7, choosing 2 twice and 3 gives [2,2,3]; choosing 7 gives [7]. Target 0 produces the empty combination.",
    pitfalls: "Zero or negative candidates break the strictly decreasing remaining-target argument and can cause infinite recursion. The snippet assumes distinct candidates.",
    question: { title: "Reusable values", prompt: "Find combinations from [2,3] totaling 6, allowing reuse.", example: "Output: [2,2,2], [3,3]", hint: "Choose a value more than once if needed." },
    secondQuestion: { title: "No solution", prompt: "Find combinations from [4,5] totaling 3.", example: "Output: none", hint: "Both positive candidates exceed the target." },
    links: [{ title: "Combination Sum", difficulty: "Medium", url: "https://leetcode.com/problems/combination-sum/" }, { title: "Combination Sum II", difficulty: "Medium", url: "https://leetcode.com/problems/combination-sum-ii/" }]
  },
  "w12-lesson-9": {
    overview: "N-Queens places n queens on an n×n chessboard so no two share a row, column or diagonal.",
    concepts: [
      "Place exactly one queen per row. Before choosing a column, check that no earlier queen uses the same column or either diagonal.",
      "For positions (r,c), equal r−c identifies one diagonal and equal r+c identifies the other. Boolean arrays can track occupied columns and diagonals.",
      "Backtrack by clearing the chosen column and diagonals after exploring a branch. Search is exponential; pruning rejects conflicts early."
    ],
    code: `static int queens(int n, int row, boolean[] col, boolean[] down, boolean[] up) {
    if (row == n) return 1;
    int count = 0;
    for (int c = 0; c < n; c++) {
        int d = row - c + n - 1, u = row + c;
        if (col[c] || down[d] || up[u]) continue;
        col[c] = down[d] = up[u] = true;
        count += queens(n, row + 1, col, down, up);
        col[c] = down[d] = up[u] = false;
    }
    return count;
}
// For n >= 1: queens(n, 0, new boolean[n],
//     new boolean[2*n-1], new boolean[2*n-1]) counts solutions.`,
    walkthrough: "A 1×1 board has one valid placement. A 4×4 board has two arrangements; once a queen is placed, its column and two diagonals are unavailable to later rows.",
    pitfalls: "Restore every occupancy marker after recursion. This method counts arrangements rather than returning boards, and int counts can overflow for large n.",
    question: { title: "Small board", prompt: "How many ways can one queen be placed on a 1×1 board?", example: "Output: 1", hint: "There is only one square." },
    secondQuestion: { title: "Diagonal conflict", prompt: "Do queens at (0,0) and (1,1) attack each other?", example: "Output: yes", hint: "Their row minus column is the same." },
    links: [{ title: "N-Queens", difficulty: "Hard", url: "https://leetcode.com/problems/n-queens/" }]
  },
  "w12-lesson-10": {
    overview: "A Sudoku solver fills empty cells while respecting row, column and 3×3 box constraints.",
    concepts: [
      "Choose an empty cell, try digits 1 through 9 that do not already occur in its row, column or box, and recurse to the next empty cell.",
      "If a choice leads to a dead end, restore the cell to empty and try another digit. If no empty cell remains, a valid completion has been found.",
      "Selecting the cell with fewest candidates can reduce search, but worst-case backtracking remains exponential in the number of empty cells."
    ],
    code: `static boolean allowed(char[][] board, int row, int col, char digit) {
    for (int i = 0; i < 9; i++) {
        if (board[row][i] == digit || board[i][col] == digit) return false;
        int r = (row / 3) * 3 + i / 3;
        int c = (col / 3) * 3 + i % 3;
        if (board[r][c] == digit) return false;
    }
    return true;
} // For an empty cell in a 9x9 board; '.' denotes empty.`,
    walkthrough: "For an empty cell at row 4, column 5, inspect row 4, column 5 and rows 3–5/columns 3–5. If any contains 7, 7 cannot be placed there; if none does, 7 is a candidate, not necessarily part of a complete solution.",
    pitfalls: "The snippet checks a candidate only; a full solver must choose cells, recurse and restore failed choices. Validate the initial board and define behavior for unsolvable or multiple-solution puzzles.",
    question: { title: "Row conflict", prompt: "Can 5 be placed in an empty cell if its row already contains 5?", example: "Output: no", hint: "Each row may contain a digit only once." },
    secondQuestion: { title: "Box coordinates", prompt: "Which rows and columns form the 3×3 box containing (4,5), zero-based?", example: "Output: rows 3–5, columns 3–5", hint: "Round each coordinate down to a multiple of 3." },
    links: [{ title: "Sudoku Solver", difficulty: "Hard", url: "https://leetcode.com/problems/sudoku-solver/" }]
  },
  "w12-lesson-11": {
    overview: "A maze can be modelled as a grid graph: open cells are vertices and allowed moves connect neighbouring cells.",
    concepts: [
      "For reachability, depth-first search explores valid neighbours and marks visited cells so cycles cannot cause infinite recursion.",
      "For listing every simple path, mark a cell on entry and unmark it on backtracking; each path may use a cell at most once.",
      "A reachability DFS visits each cell at most once and takes O(rows×columns) time and space. Enumerating all paths can be exponential."
    ],
    code: `static boolean reachable(int[][] grid, int r, int c, boolean[][] seen) {
    int rows = grid.length, cols = grid[0].length;
    if (r < 0 || r >= rows || c < 0 || c >= cols ||
            grid[r][c] == 0 || seen[r][c]) return false;
    if (r == rows - 1 && c == cols - 1) return true;
    seen[r][c] = true;
    return reachable(grid, r + 1, c, seen) || reachable(grid, r - 1, c, seen)
        || reachable(grid, r, c + 1, seen) || reachable(grid, r, c - 1, seen);
} // non-empty rectangular grid, 1=open, 0=blocked`,
    walkthrough: "For [[1,1],[0,1]], start at (0,0), go right and then down to reach (1,1). In [[1,0],[0,1]], neither initial move is open, so the target cannot be reached.",
    pitfalls: "This method answers reachability, not all paths or the shortest path. It assumes a non-empty rectangular grid and a matching seen array.",
    question: { title: "Reachable", prompt: "Can you reach the bottom-right of [[1,1],[0,1]] using four-direction moves?", example: "Output: yes", hint: "Move right, then down." },
    secondQuestion: { title: "Blocked", prompt: "Can you reach the bottom-right of [[1,0],[0,1]]?", example: "Output: no", hint: "Both neighbours of the start are blocked." },
    links: []
  },
  "w12-lesson-12": {
    overview: "Word Search finds whether a word can be traced through neighbouring grid cells without reusing a cell within the same path.",
    concepts: [
      "Start from each cell matching the first character. Recursively match the next character in one of four neighbouring cells.",
      "Mark the current cell while exploring and unmark it before returning, even when a branch succeeds, so other searches see a clean board.",
      "The search may explore exponentially many paths in the word length; board bounds, mismatched letters and visited cells prune branches."
    ],
    code: `static boolean search(char[][] board, String word, int r, int c,
                      int i, boolean[][] used) {
    if (i == word.length()) return true;
    if (r < 0 || r >= board.length || c < 0 || c >= board[0].length
            || used[r][c] || board[r][c] != word.charAt(i)) return false;
    used[r][c] = true;
    boolean found = search(board, word, r + 1, c, i + 1, used)
        || search(board, word, r - 1, c, i + 1, used)
        || search(board, word, r, c + 1, i + 1, used)
        || search(board, word, r, c - 1, i + 1, used);
    used[r][c] = false;
    return found;
} // non-empty rectangular board; call from every starting cell`,
    walkthrough: "On [[A,B],[C,D]], the word ABD follows A→B→D. ABA fails from A because returning to the same A would reuse a cell in one path.",
    pitfalls: "This is the recursive search from one start; an outer loop must try every start. The example treats an empty word as found and assumes a rectangular non-empty board.",
    question: { title: "Trace a word", prompt: "Can ABD be traced on [[A,B],[C,D]] using four-direction moves?", example: "Output: yes", hint: "Move right from A, then down." },
    secondQuestion: { title: "No reuse", prompt: "Can ABA be traced on [[A,B],[C,D]] without reusing a cell?", example: "Output: no", hint: "The only A was already used." },
    links: [{ title: "Word Search", difficulty: "Medium", url: "https://leetcode.com/problems/word-search/" }]
  },
  "w12-lesson-13": {
    overview: "Palindrome partitioning divides a string into contiguous pieces, each of which reads the same forward and backward.",
    concepts: [
      "At a starting index, try each possible ending index. Recurse only when the chosen substring is a palindrome.",
      "When the start reaches the string length, copy the selected pieces as one complete partition. Remove the last piece before trying the next ending.",
      "There can be exponentially many partitions. Precomputing palindrome ranges can reduce repeated checks but uses additional space."
    ],
    code: `static boolean palindrome(String s, int left, int right) {
    while (left < right) if (s.charAt(left++) != s.charAt(right--)) return false;
    return true;
}
static void partitions(String s, int start, java.util.List<String> path,
                       java.util.List<java.util.List<String>> out) {
    if (start == s.length()) {
        out.add(new java.util.ArrayList<>(path));
        return;
    }
    for (int end = start; end < s.length(); end++) {
        if (!palindrome(s, start, end)) continue;
        path.add(s.substring(start, end + 1));
        partitions(s, end + 1, path, out);
        path.remove(path.size() - 1);
    }
}`,
    walkthrough: "For \"aab\", choosing \"a\" then \"a\" then \"b\" yields [a,a,b]; choosing \"aa\" then \"b\" yields [aa,b]. The whole \"aab\" is not a palindrome.",
    pitfalls: "Pieces must cover the original string in order without gaps. Copy the path at the base case; the palindrome check uses UTF-16 code units.",
    question: { title: "Partition", prompt: "List palindrome partitions of \"aa\".", example: "Output: [a,a], [aa]", hint: "Try a cut after the first character and no cut." },
    secondQuestion: { title: "Invalid piece", prompt: "Is [ab] a palindrome partition of \"ab\"?", example: "Output: no", hint: "The piece ab is not a palindrome." },
    links: [{ title: "Palindrome Partitioning", difficulty: "Medium", url: "https://leetcode.com/problems/palindrome-partitioning/" }]
  },
  "w12-lesson-14": {
    overview: "Generate Parentheses creates all valid arrangements of n opening and n closing parentheses.",
    concepts: [
      "Track how many opening and closing parentheses have been used. Add an opening parenthesis while opens < n.",
      "Add a closing parenthesis only when closes < opens, so no prefix contains more closing than opening parentheses.",
      "When both counts reach n, record the completed sequence. The number of valid sequences is the nth Catalan number, so output size grows quickly."
    ],
    code: `static void generate(int n, int open, int close, String path,
                     java.util.List<String> out) {
    if (open == n && close == n) {
        out.add(path);
        return;
    }
    if (open < n) generate(n, open + 1, close, path + "(", out);
    if (close < open) generate(n, open, close + 1, path + ")", out);
} // call with n >= 0, open=close=0, path=""`,
    walkthrough: "For n=2, the valid results are \"(())\" and \"()()\". A prefix like \")(\" is never explored because it starts with too many closings. For n=0 the result is the empty string.",
    pitfalls: "Using the correct final counts is not enough: every prefix must also be valid. This example copies strings at each branch for clarity.",
    question: { title: "Two pairs", prompt: "List valid parentheses strings for n=2.", example: "Output: (()), ()()", hint: "A closing bracket needs an unmatched opening first." },
    secondQuestion: { title: "Invalid prefix", prompt: "Can a valid parentheses string start with ')'?", example: "Output: no", hint: "There is no opening bracket to close." },
    links: [{ title: "Generate Parentheses", difficulty: "Medium", url: "https://leetcode.com/problems/generate-parentheses/" }]
  },
  "w12-lesson-15": {
    overview: "Pruning stops exploring a branch as soon as it cannot lead to a valid answer. It can greatly reduce work without changing the set of correct results.",
    concepts: [
      "In a positive-number sum problem, a branch whose remaining target becomes negative cannot recover, so it can be rejected.",
      "In combinations, if fewer remaining elements exist than choices still needed, stop the branch. This is safe because no completion is possible.",
      "Always justify a pruning rule from the problem's constraints; an incorrect assumption, such as positivity when negatives are allowed, may discard valid answers."
    ],
    code: `static void choose(int[] a, int start, int k,
                   java.util.List<Integer> path, java.util.List<java.util.List<Integer>> out) {
    if (path.size() == k) {
        out.add(new java.util.ArrayList<>(path));
        return;
    }
    int needed = k - path.size();
    if (a.length - start < needed) return;
    for (int i = start; i <= a.length - needed; i++) {
        path.add(a[i]);
        choose(a, i + 1, k, path, out);
        path.remove(path.size() - 1);
    }
} // distinct values, 0 <= k <= a.length`,
    walkthrough: "Choosing 3 from 4 items, if only one item remains while two are still needed, that branch cannot succeed. Choosing 0 items succeeds immediately with the empty combination.",
    pitfalls: "Pruning improves practical performance but does not guarantee polynomial time for problems with exponentially many outputs. Do not prune sums based on positivity if negative values are allowed.",
    question: { title: "Too few items", prompt: "You still need 3 items but only 2 remain. Can this combination branch succeed?", example: "Output: no", hint: "There are not enough available choices." },
    secondQuestion: { title: "Negative values", prompt: "Can a negative remaining target always be pruned if later candidates may be negative?", example: "Output: no", hint: "A negative candidate can increase the remaining target after subtraction." },
    links: [{ title: "Combinations", difficulty: "Medium", url: "https://leetcode.com/problems/combinations/" }, { title: "N-Queens", difficulty: "Hard", url: "https://leetcode.com/problems/n-queens/" }]
  }
};
