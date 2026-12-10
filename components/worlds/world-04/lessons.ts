import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldFourLessons: Record<string, Topic> = {
  "w4-lesson-1": {
    overview: "An array stores an ordered, fixed-length sequence of values. Every element has the same declared type and an index beginning at zero.",
    concepts: [
      "Create an array with a literal such as int[] a = {4, 7, 9}, or allocate one with new int[3]. A newly allocated int array contains zeroes.",
      "For an array of length n, valid indices are 0 through n−1. Reading or updating an element by index is O(1); scanning all n values is O(n).",
      "Java arrays have a fixed length. To grow one, create another array or use a resizable collection such as ArrayList."
    ],
    code: `int[] a = {4, 7, 9};
System.out.println(a[1]); // 7
a[1] = 5;
System.out.println(a.length); // 3`,
    walkthrough: "The second element is at index 1. Assigning to that index changes the array without changing its length.",
    pitfalls: "a[a.length] is outside the array. Check for an empty array before accessing a[0].",
    question: { title: "Read the positions", prompt: "For [8, 3, 6, 2], report the values at indices 0 and 2.", example: "Input: [8, 3, 6, 2] → Output: 8, 6", hint: "Counting indices begins at 0." },
    secondQuestion: { title: "Update an element", prompt: "Replace the final element of a non-empty array with 0.", example: "Input: [1, 2, 3] → Output: [1, 2, 0]", hint: "The last index is length−1." },
    links: [{ title: "Two Sum", difficulty: "Easy", url: "https://leetcode.com/problems/two-sum/" }]
  },
  "w4-lesson-2": {
    overview: "Traversal visits the elements of an array. Updates change elements in place; keep the loop bounds and index needs explicit.",
    concepts: [
      "Use an indexed for loop when you need positions or want to replace values. The loop condition i < a.length visits each valid index once.",
      "An enhanced for loop provides each value without an index. Assigning to its loop variable does not replace the corresponding array element.",
      "If each update takes constant time, a full traversal is O(n) time and O(1) auxiliary space."
    ],
    code: `int[] a = {1, 3, 5};
for (int i = 0; i < a.length; i++) {
    a[i] *= 2;
}
// a is now [2, 6, 10]`,
    walkthrough: "Indices 0, 1 and 2 are visited in order; each element is replaced by twice its previous value.",
    pitfalls: "Do not use <= a.length as the loop condition; it attempts one invalid access.",
    question: { title: "Increment values", prompt: "Add 1 to every value of an array in place.", example: "Input: [2, 0, -1] → Output: [3, 1, 0]", hint: "Use an indexed loop and assign to a[i]." },
    secondQuestion: { title: "Sum odd values", prompt: "Return the sum of all odd values in an array.", example: "Input: [1, 4, 3, 6] → Output: 4", hint: "Visit each value and test value % 2 != 0." },
    links: []
  },
  "w4-lesson-3": {
    overview: "Insertion and deletion in the middle of an array require shifting elements. A Java array's allocated length does not change, so distinguish capacity from the number of used positions.",
    concepts: [
      "To insert at index k when spare capacity exists, shift occupied elements at indices k through size−1 one position right, starting at the end; then write the new value and increase size.",
      "To delete index k, shift subsequent occupied elements left and decrease the logical size. The unused final slot is no longer part of the logical sequence.",
      "Worst-case insertion or deletion takes O(n) time because many elements may move. ArrayList manages resizing but still shifts elements for middle operations."
    ],
    code: `// a has spare capacity; 0 <= k <= size.
for (int i = size; i > k; i--) {
    a[i] = a[i - 1];
}
a[k] = value;
size++;`,
    walkthrough: "For [2, 4, 6] with capacity 4, inserting 3 at index 1 moves 6 and 4 right, producing [2, 3, 4, 6].",
    pitfalls: "Check capacity before inserting and shift right-to-left to avoid overwriting values that have not yet moved.",
    question: { title: "Insert in the middle", prompt: "Insert 9 at index 1 in the logical sequence [2, 4, 6].", example: "Input: [2, 4, 6], k=1 → Output: [2, 9, 4, 6]", hint: "Shift elements starting from the end." },
    secondQuestion: { title: "Delete a position", prompt: "Delete index 2 from [5, 6, 7, 8] while preserving order.", example: "Input: [5, 6, 7, 8], k=2 → Output: [5, 6, 8]", hint: "Shift later elements one position left." },
    links: []
  },
  "w4-lesson-4": {
    overview: "Searching finds an element satisfying a condition. Choose a method based on whether the array is sorted and whether duplicate values matter.",
    concepts: [
      "Linear search checks values one at a time and works on unsorted arrays. It takes O(n) worst-case time and O(1) auxiliary space.",
      "Binary search compares the middle value of a sorted array and discards half the remaining range. It takes O(log n) worst-case time.",
      "Specify what to return when the target is missing or occurs more than once. A basic binary search may return any matching index."
    ],
    code: `static int find(int[] a, int target) {
    for (int i = 0; i < a.length; i++) {
        if (a[i] == target) return i;
    }
    return -1;
}`,
    walkthrough: "Searching [4, 7, 7] for 7 returns index 1 because the first matching value is encountered there.",
    pitfalls: "Do not apply standard binary search to an unsorted array. Use a distinct sentinel such as −1 for a missing index.",
    question: { title: "Find a target", prompt: "Return the first index of 8 in [3, 8, 2, 8].", example: "Input: [3, 8, 2, 8], target 8 → Output: 1", hint: "Scan left to right and stop on the first match." },
    secondQuestion: { title: "Missing target", prompt: "Return the first index of 5 in [2, 4, 6], or −1 if absent.", example: "Input: [2, 4, 6], target 5 → Output: −1", hint: "If no element matches, return the sentinel after the loop." },
    links: []
  },
  "w4-lesson-5": {
    overview: "Reversing swaps elements from opposite ends. Rotation moves elements around the array while preserving their relative circular order.",
    concepts: [
      "Reverse in place by swapping a[left] with a[right], then moving both pointers inward. This takes O(n) time and O(1) auxiliary space.",
      "To rotate right by k, normalize k modulo n, reverse the whole array, reverse its first k elements, then reverse the rest.",
      "The three-reversal approach assumes a non-empty array and a non-negative rotation count. Handle n=0 before calculating k % n."
    ],
    code: `static void reverse(int[] a, int left, int right) {
    while (left < right) {
        int temp = a[left];
        a[left++] = a[right];
        a[right--] = temp;
    }
}`,
    walkthrough: "Reversing [1, 2, 3, 4] swaps 1 with 4 and 2 with 3, giving [4, 3, 2, 1].",
    pitfalls: "State the rotation direction. A right rotation by n positions leaves the array unchanged.",
    question: { title: "Reverse", prompt: "Reverse [2, 5, 7] in place.", example: "Input: [2, 5, 7] → Output: [7, 5, 2]", hint: "Swap the ends and move inward." },
    secondQuestion: { title: "Rotate right", prompt: "Rotate [1, 2, 3, 4] right by one position.", example: "Input: [1, 2, 3, 4], k=1 → Output: [4, 1, 2, 3]", hint: "The last value wraps around to the front." },
    links: [{ title: "Rotate Array", difficulty: "Medium", url: "https://leetcode.com/problems/rotate-array/" }]
  },
  "w4-lesson-6": {
    overview: "A single pass can track minimum and maximum values. The second-largest value requires deciding whether duplicate values count as distinct ranks.",
    concepts: [
      "Initialize the minimum and maximum from the first value of a non-empty array, then compare each remaining value. This takes O(n) time and O(1) extra space.",
      "For a second distinct largest value, maintain the largest and the best strictly smaller candidate. Duplicates of the maximum do not become second place.",
      "If the array has fewer than two distinct values, report that no second distinct largest value exists."
    ],
    code: `int min = a[0], max = a[0]; // a is non-empty
for (int value : a) {
    min = Math.min(min, value);
    max = Math.max(max, value);
}`,
    walkthrough: "For [5, 2, 5, 3], the minimum is 2, the maximum is 5, and the second distinct largest is 3.",
    pitfalls: "Initializing the maximum to 0 fails for arrays containing only negative values. Avoid numeric sentinel values that could also be legitimate elements.",
    question: { title: "Extremes", prompt: "Find the minimum and maximum of [-7, -2, -9].", example: "Input: [-7, -2, -9] → Output: min −9, max −2", hint: "Initialize both from the first value." },
    secondQuestion: { title: "Second distinct largest", prompt: "Find the second distinct largest value in [4, 9, 9, 2].", example: "Input: [4, 9, 9, 2] → Output: 4", hint: "Ignore duplicates of the largest value." },
    links: []
  },
  "w4-lesson-7": {
    overview: "Missing-element and duplicate-element problems require precise assumptions about the expected range, count, and number of repetitions.",
    concepts: [
      "If an array contains n distinct values from 0 through n with exactly one missing, subtract the array sum from n(n+1)/2. Use a wide type for the expected sum.",
      "Alternatively, XOR the expected and actual values: equal values cancel, leaving the missing value. This works only under the stated assumptions.",
      "A HashSet can detect the first repeated value in an arbitrary integer array in expected O(n) time and O(n) space."
    ],
    code: `int n = a.length; // distinct values from 0..n
long expected = (long) n * (n + 1L) / 2;
for (int value : a) expected -= value;
System.out.println(expected);`,
    walkthrough: "For [3, 0, 1], the expected sum for 0..3 is 6 and the observed sum is 4, so the missing value is 2.",
    pitfalls: "A single sum cannot reliably identify arbitrary multiple missing or duplicate values. Check the problem's guarantees first.",
    question: { title: "Missing number", prompt: "The array has distinct values from 0 through 4 with one missing. Find it.", example: "Input: [4, 0, 1, 3] → Output: 2", hint: "Compare the expected and actual sums." },
    secondQuestion: { title: "First repeat", prompt: "Find the first value that repeats as you scan [4, 2, 5, 2, 4] from left to right.", example: "Input: [4, 2, 5, 2, 4] → Output: 2", hint: "Keep a set of values already seen." },
    links: [{ title: "Missing Number", difficulty: "Easy", url: "https://leetcode.com/problems/missing-number/" }]
  },
  "w4-lesson-8": {
    overview: "Frequency counting records how often each value appears. It turns repeated searches into lookups of previously accumulated counts.",
    concepts: [
      "For a small known value range, use an int array indexed by value or by an offset. For arbitrary integer values, use HashMap<Integer, Integer>.",
      "Update a count with getOrDefault(value, 0) + 1. A hash map provides expected O(n) time for n updates and O(k) space for k distinct values.",
      "Define whether order matters: a HashMap does not promise insertion order, while LinkedHashMap retains it."
    ],
    code: `Map<Integer, Integer> count = new HashMap<>();
for (int value : a) {
    count.put(value, count.getOrDefault(value, 0) + 1);
}
// import java.util.Map and java.util.HashMap`,
    walkthrough: "For [2, 1, 2], the resulting counts are 2→2 and 1→1.",
    pitfalls: "A frequency array indexed directly by value needs bounds checks, especially when negative integers are allowed.",
    question: { title: "Count occurrences", prompt: "Count how often each number appears in [3, 1, 3, 2, 1].", example: "Output: 1→2, 2→1, 3→2", hint: "Increment a stored count on each visit." },
    secondQuestion: { title: "Unique values", prompt: "Count values that appear exactly once in [2, 2, 4, 6, 6, 8].", example: "Output: 2", hint: "Build counts, then count entries with frequency one." },
    links: []
  },
  "w4-lesson-9": {
    overview: "Two-pointer techniques compact desired values at the front of an array. Moving zeroes and removing sorted duplicates are related but have different requirements.",
    concepts: [
      "To move zeroes while preserving nonzero order, scan left to right, write each nonzero at the next free position, then fill the remainder with zeroes.",
      "To remove duplicates from a sorted array, write each new distinct value after the previously written value. Return the new logical length; the original Java array length stays fixed.",
      "Both methods run in O(n) time and O(1) auxiliary space. Confirm whether order must be preserved and whether the input is sorted."
    ],
    code: `int write = 0;
for (int value : a) {
    if (value != 0) a[write++] = value;
}
while (write < a.length) a[write++] = 0;`,
    walkthrough: "For [0, 4, 0, 2], write 4 and 2 first, then fill the last two positions with zeroes.",
    pitfalls: "The sorted-duplicates method relies on equal values being adjacent. It does not remove all duplicates from arbitrary unsorted input.",
    question: { title: "Move zeroes", prompt: "Move zeroes to the end while preserving the order of other values.", example: "Input: [0, 5, 0, 3] → Output: [5, 3, 0, 0]", hint: "Track the next write position for nonzero values." },
    secondQuestion: { title: "Compact distinct values", prompt: "Remove duplicates from sorted [1, 1, 2, 3, 3] and give the logical prefix and length.", example: "Output: prefix [1, 2, 3], length 3", hint: "Write a value only when it differs from the previous distinct value." },
    links: [{ title: "Move Zeroes", difficulty: "Easy", url: "https://leetcode.com/problems/move-zeroes/" }]
  },
  "w4-lesson-10": {
    overview: "Merging combines two sorted sequences into one sorted sequence by repeatedly selecting the smallest remaining element.",
    concepts: [
      "Keep one index for each input. Compare current elements, append the smaller one, and advance its index; then append whichever input remains.",
      "For arrays of lengths n and m, merging into a new result takes O(n+m) time and O(n+m) output space.",
      "If merging into a first array with sufficient spare capacity, filling from the back prevents overwriting its unmerged values."
    ],
    code: `int i = 0, j = 0, k = 0;
while (i < a.length && j < b.length) {
    result[k++] = a[i] <= b[j] ? a[i++] : b[j++];
}
while (i < a.length) result[k++] = a[i++];
while (j < b.length) result[k++] = b[j++];`,
    walkthrough: "For [1, 4] and [2, 3], select 1, then 2, then 3, and append the remaining 4.",
    pitfalls: "Allocate result with space for both inputs and handle empty arrays or leftover elements.",
    question: { title: "Merge two lists", prompt: "Merge [1, 3, 5] and [2, 4] into sorted order.", example: "Output: [1, 2, 3, 4, 5]", hint: "Compare the next unused element of each input." },
    secondQuestion: { title: "Merge duplicates", prompt: "Merge [1, 1] and [1, 2], retaining duplicates.", example: "Output: [1, 1, 1, 2]", hint: "Equal elements are still separate elements." },
    links: [{ title: "Merge Sorted Array", difficulty: "Easy", url: "https://leetcode.com/problems/merge-sorted-array/" }]
  },
  "w4-lesson-11": {
    overview: "Kadane's algorithm finds the maximum sum of a non-empty contiguous subarray in linear time.",
    concepts: [
      "At each element, decide whether the best subarray ending there starts fresh with the element or extends the previous best ending sum.",
      "Maintain a separate global maximum. Initialize both values from the first element so arrays containing only negative values work correctly.",
      "The algorithm uses O(n) time and O(1) auxiliary space. Use long if sums may exceed the int range."
    ],
    code: `long ending = a[0], best = a[0]; // a is non-empty
for (int i = 1; i < a.length; i++) {
    ending = Math.max((long) a[i], ending + a[i]);
    best = Math.max(best, ending);
}`,
    walkthrough: "For [-2, 3, -1, 4], the best ending sums are −2, 3, 2 and 6; the maximum is 6.",
    pitfalls: "Initializing the answer to 0 incorrectly allows an empty subarray when all values are negative and a non-empty subarray is required.",
    question: { title: "Maximum contiguous sum", prompt: "Find the maximum non-empty contiguous subarray sum of [-3, 4, -1, 2].", example: "Output: 5", hint: "The subarray [4, −1, 2] is a candidate." },
    secondQuestion: { title: "All negative", prompt: "Find the maximum non-empty contiguous subarray sum of [-4, -2, -7].", example: "Output: −2", hint: "Choose the least negative single element." },
    links: [{ title: "Maximum Subarray", difficulty: "Medium", url: "https://leetcode.com/problems/maximum-subarray/" }]
  },
  "w4-lesson-12": {
    overview: "A subarray is contiguous; a subsequence preserves order but may skip elements. Confusing the two leads to different algorithms and counts.",
    concepts: [
      "For [1, 2, 3], [1, 2] is a subarray, whereas [1, 3] is a subsequence but not a subarray.",
      "An array of length n has n(n+1)/2 non-empty contiguous subarrays, determined by choosing start and end indices.",
      "There are 2ⁿ index-based subsequences including the empty subsequence; equal values can produce duplicate value sequences."
    ],
    code: `for (int start = 0; start < a.length; start++) {
    for (int end = start; end < a.length; end++) {
        // [start, end] identifies one non-empty subarray.
    }
}`,
    walkthrough: "For three elements the six index ranges are [0,0], [0,1], [0,2], [1,1], [1,2] and [2,2].",
    pitfalls: "Enumerating index ranges takes Θ(n²), but printing every element of every range can take Θ(n³).",
    question: { title: "Contiguous or not", prompt: "Is [2, 4] a subarray or only a subsequence of [2, 3, 4]?", example: "Output: subsequence, not a subarray", hint: "A subarray cannot skip the middle element." },
    secondQuestion: { title: "Count subarrays", prompt: "How many non-empty subarrays does an array of length 4 have?", example: "Input: 4 → Output: 10", hint: "Use n(n+1)/2." },
    links: []
  },
  "w4-lesson-13": {
    overview: "Prefix and suffix sums precompute cumulative totals so repeated range-sum queries can be answered quickly.",
    concepts: [
      "With prefix[0]=0 and prefix[i+1]=prefix[i]+a[i], the sum of inclusive range [l,r] is prefix[r+1]−prefix[l].",
      "Building prefix sums takes O(n) time and O(n) space, and each static range query takes O(1). A suffix sum similarly records totals from the right.",
      "These precomputed arrays become stale if the original values change; rebuild them or use an appropriate dynamic data structure."
    ],
    code: `long[] prefix = new long[a.length + 1];
for (int i = 0; i < a.length; i++) {
    prefix[i + 1] = prefix[i] + a[i];
}
long rangeSum = prefix[r + 1] - prefix[l];`,
    walkthrough: "For [2, 4, 1, 3], prefix is [0, 2, 6, 7, 10]; indices 1..3 sum to 10−2=8.",
    pitfalls: "Check 0 ≤ l ≤ r < n and use a type wide enough to store cumulative totals.",
    question: { title: "Range sum", prompt: "Find the sum of indices 1 through 2 in [3, 5, 2, 7].", example: "Output: 7", hint: "Subtract the prefix before index 1 from the prefix through index 2." },
    secondQuestion: { title: "Build a prefix", prompt: "Build the prefix array with initial zero for [1, 2, 3].", example: "Output: [0, 1, 3, 6]", hint: "Each entry adds the next input value." },
    links: []
  },
  "w4-lesson-14": {
    overview: "A difference array represents changes between adjacent elements. It makes many offline range-addition updates efficient.",
    concepts: [
      "For an inclusive update [l,r] adding delta, add delta at diff[l] and subtract it at diff[r+1] if that index exists.",
      "After processing all updates, a prefix sum over diff gives the cumulative change at each position. Add it to the original value.",
      "For n elements and q updates, this takes O(n+q) time and O(n) extra space when answers are needed only after all updates."
    ],
    code: `long[] diff = new long[a.length + 1];
// Add delta to each index in inclusive range [l, r].
diff[l] += delta;
diff[r + 1] -= delta;
long change = 0;
for (int i = 0; i < a.length; i++) {
    change += diff[i];
    a[i] += change; // a is long[]
}`,
    walkthrough: "Adding 3 on indices 1..2 creates differences [0, 3, 0, −3]; the running changes are 0, 3, 3.",
    pitfalls: "Updates use inclusive bounds here. Allocate the extra slot for r+1 and validate indices before applying updates.",
    question: { title: "One range update", prompt: "Add 2 to indices 1 through 3 of [0, 0, 0, 0, 0].", example: "Output: [0, 2, 2, 2, 0]", hint: "The change begins at index 1 and stops after index 3." },
    secondQuestion: { title: "Overlapping updates", prompt: "Starting from [0, 0, 0], add 2 on [0,1] and add 3 on [1,2].", example: "Output: [2, 5, 3]", hint: "Overlapping updates add together." },
    links: []
  },
  "w4-lesson-15": {
    overview: "A two-dimensional array represents rows of values. In Java it is an array of arrays, so rows can have different lengths.",
    concepts: [
      "Access an element with matrix[row][column]. matrix.length is the row count; matrix[row].length is the length of that particular row.",
      "A rectangular m×n traversal visits each position with nested loops and costs O(mn). For jagged arrays, use the actual length of each row.",
      "A newly allocated int[rows][columns] contains zeroes. A matrix can also have zero rows, so check before accessing matrix[0]."
    ],
    code: `int[][] matrix = {{1, 2}, {3, 4}};
int sum = 0;
for (int[] row : matrix) {
    for (int value : row) sum += value;
}
System.out.println(sum); // 10`,
    walkthrough: "The loops visit 1, 2, 3 and 4, adding them to produce 10.",
    pitfalls: "Do not assume every row has matrix[0].length unless the input guarantees a rectangular matrix.",
    question: { title: "Matrix element", prompt: "For [[1,2,3],[4,5,6]], identify the value at row 1, column 2.", example: "Output: 6", hint: "Both indices start at zero." },
    secondQuestion: { title: "Sum a row", prompt: "Find the sum of the second row in [[2,3],[4,5]].", example: "Output: 9", hint: "The second row is at index 1." },
    links: []
  },
  "w4-lesson-16": {
    overview: "Matrix traversal follows an explicit order; rotation changes positions. A clockwise 90-degree rotation maps row r, column c to row c, column rows−1−r.",
    concepts: [
      "Row-major traversal visits all columns of each row before moving to the next row. Column-major traversal visits rows inside each column.",
      "For a square matrix, transpose across the main diagonal, then reverse each row to rotate 90 degrees clockwise in place.",
      "A non-square matrix changes dimensions when rotated, so a separate result matrix is a straightforward approach."
    ],
    code: `// a is an n × n matrix.
for (int r = 0; r < n; r++) {
    for (int c = r + 1; c < n; c++) {
        int temp = a[r][c]; a[r][c] = a[c][r]; a[c][r] = temp;
    }
}
for (int[] row : a) {
    for (int l = 0, r = n - 1; l < r; l++, r--) {
        int temp = row[l]; row[l] = row[r]; row[r] = temp;
    }
}`,
    walkthrough: "Transposing [[1,2],[3,4]] gives [[1,3],[2,4]]; reversing each row gives [[3,1],[4,2]].",
    pitfalls: "The in-place transpose shown assumes a square rectangular matrix; reversing rows after transpose gives clockwise, not counterclockwise, rotation.",
    question: { title: "Clockwise rotation", prompt: "Rotate [[1,2],[3,4]] clockwise by 90 degrees.", example: "Output: [[3,1],[4,2]]", hint: "Transpose and reverse each row." },
    secondQuestion: { title: "Transpose", prompt: "Transpose [[1,2,3],[4,5,6]].", example: "Output: [[1,4],[2,5],[3,6]]", hint: "Swap the role of row and column in a new matrix." },
    links: [{ title: "Rotate Image", difficulty: "Medium", url: "https://leetcode.com/problems/rotate-image/" }]
  },
  "w4-lesson-17": {
    overview: "Spiral traversal visits the outer boundary of a matrix before moving inward. Matrix-search strategies depend on the ordering guarantees.",
    concepts: [
      "For spiral order, maintain top, bottom, left and right bounds. Visit the top row, right column, bottom row and left column, shrinking the corresponding bound after each pass.",
      "Check that the remaining bounds are still valid before visiting the bottom row or left column; otherwise a single remaining row or column may be printed twice.",
      "If rows and columns are each sorted ascending, searching from the top-right can eliminate a row or column per comparison, taking O(m+n) time."
    ],
    code: `// Rectangular matrix with rows and columns sorted ascending:
int r = 0, c = cols - 1;
while (r < rows && c >= 0) {
    if (a[r][c] == target) return true;
    if (a[r][c] > target) c--;
    else r++;
}
return false;`,
    walkthrough: "From the top-right, a value that is too large eliminates its column; a value that is too small eliminates its row.",
    pitfalls: "The top-right search requires both row and column ordering. Handle an empty matrix before reading its first row.",
    question: { title: "Spiral a rectangle", prompt: "List [[1,2,3],[4,5,6]] in clockwise spiral order.", example: "Output: [1, 2, 3, 6, 5, 4]", hint: "Visit the top row, then the right edge, then the remaining bottom row." },
    secondQuestion: { title: "Search a sorted matrix", prompt: "In [[1,4],[2,5]], find whether 2 exists using the top-right strategy.", example: "Output: true", hint: "Compare 4 first, then move left because 4 is too large." },
    links: [{ title: "Spiral Matrix", difficulty: "Medium", url: "https://leetcode.com/problems/spiral-matrix/" }]
  },
  "w4-lesson-18": {
    overview: "The maximum-sum rectangle problem finds a non-empty contiguous rectangle with the largest sum in a matrix.",
    concepts: [
      "Fix a top and bottom row, sum each column between those rows, then find the maximum contiguous subarray in the resulting one-dimensional array using Kadane's algorithm.",
      "Try all row pairs while incrementally accumulating column sums. For an m×n matrix this takes O(m²n) time and O(n) auxiliary space.",
      "For all-negative input, initialize the global and Kadane answers from actual elements so a non-empty rectangle is selected."
    ],
    code: `long best = Long.MIN_VALUE;
for (int top = 0; top < rows; top++) {
    long[] sums = new long[cols];
    for (int bottom = top; bottom < rows; bottom++) {
        for (int c = 0; c < cols; c++) sums[c] += a[bottom][c];
        long ending = sums[0], rowBest = sums[0];
        for (int c = 1; c < cols; c++) {
            ending = Math.max(sums[c], ending + sums[c]);
            rowBest = Math.max(rowBest, ending);
        }
        best = Math.max(best, rowBest);
    }
} // assumes a non-empty rectangular matrix`,
    walkthrough: "For [[1,−2],[3,4]], combining both rows gives column sums [4,2] and sum 6. The bottom row alone sums to 7, so it is the best rectangle.",
    pitfalls: "The rectangle must be contiguous in both dimensions. Guard empty matrices and use a sufficiently wide sum type.",
    question: { title: "Best rectangle", prompt: "Find the maximum non-empty rectangle sum in [[1,−2],[3,4]].", example: "Output: 7", hint: "Consider the entire bottom row." },
    secondQuestion: { title: "Negative matrix", prompt: "Find the maximum non-empty rectangle sum in [[−3,−1],[−2,−4]].", example: "Output: −1", hint: "A rectangle can consist of one cell." },
    links: [{ title: "Max Sum of Rectangle No Larger Than K", difficulty: "Hard", url: "https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/" }]
  }
};
