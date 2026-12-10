import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldSixLessons: Record<string, Topic> = {
  "w6-lesson-1": {
    overview: "Linear search checks values one at a time until it finds the target or reaches the end. It works even when the data is not sorted.",
    concepts: [
      "Start at index 0 and compare each value with the target. Return the index as soon as the first match is found.",
      "If no value matches, return a clearly defined result such as −1. An empty array also returns −1.",
      "The worst case examines n elements, so time is O(n); only a few variables are needed, giving O(1) auxiliary space."
    ],
    code: `static int search(int[] a, int target) {
    for (int i = 0; i < a.length; i++) {
        if (a[i] == target) return i;
    }
    return -1;
}`,
    walkthrough: "Searching [7, 3, 5] for 3 compares 7 first, then returns index 1. Searching for 9 checks all three values and returns −1.",
    pitfalls: "Returning immediately finds the first match, not necessarily every match. Clearly specify what the caller needs.",
    question: { title: "First match", prompt: "Find the first index of 4 in [8, 4, 2, 4].", example: "Input: target 4 → Output: 1", hint: "Scan left to right and stop at the first match." },
    secondQuestion: { title: "Missing value", prompt: "Find 6 in [2, 3, 5], returning −1 if absent.", example: "Output: −1", hint: "Check every value before declaring it missing." },
    links: []
  },
  "w6-lesson-2": {
    overview: "Binary search finds a target in a sorted array by repeatedly discarding a half that cannot contain the answer.",
    concepts: [
      "Keep inclusive boundaries left and right. Compare the middle value with the target; if it is smaller, continue to the right, otherwise continue to the left.",
      "When left becomes greater than right, the search range is empty. A match can occur at the first or last position, so both boundaries must be included.",
      "Each step roughly halves the range, giving O(log n) worst-case time and O(1) extra space for the iterative method."
    ],
    code: `static int binarySearch(int[] a, int target) {
    int left = 0, right = a.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
    walkthrough: "In [2, 4, 6, 8, 10], looking for 8 starts at 6. Since 6 is smaller, search the right half and find 8 at index 3.",
    pitfalls: "The array must be sorted according to the comparison. With duplicates, this version can return any matching index.",
    question: { title: "Find the index", prompt: "Find 7 in sorted [1, 3, 5, 7, 9].", example: "Output: 3", hint: "Compare with the middle value 5, then keep the right half." },
    secondQuestion: { title: "Absent target", prompt: "Search for 4 in sorted [1, 3, 5]. What is the result?", example: "Output: −1", hint: "Stop once the remaining range is empty." },
    links: [{ title: "Binary Search", difficulty: "Easy", url: "https://leetcode.com/problems/binary-search/" }]
  },
  "w6-lesson-3": {
    overview: "Iterative and recursive binary search use the same comparisons but store the remaining search range differently.",
    concepts: [
      "The iterative form updates left and right inside a loop. The recursive form calls itself with the remaining half and stops when the range is empty.",
      "Both forms take O(log n) worst-case time on a sorted array. The iterative version uses O(1) auxiliary space; recursion uses O(log n) call-stack space.",
      "Use mid = left + (right − left)/2 to avoid adding two potentially large indices."
    ],
    code: `static int search(int[] a, int x, int left, int right) {
    if (left > right) return -1;
    int mid = left + (right - left) / 2;
    if (a[mid] == x) return mid;
    if (a[mid] < x) return search(a, x, mid + 1, right);
    return search(a, x, left, mid - 1);
}`,
    walkthrough: "For [1, 3, 5, 7] and 7, the first midpoint is index 1. The next call searches indices 2 through 3.",
    pitfalls: "Do not repeat a range that includes a midpoint already known to be wrong; that can cause infinite recursion.",
    question: { title: "Base case", prompt: "When does the recursive version return −1?", example: "Output: when left > right", hint: "No indices remain in the search range." },
    secondQuestion: { title: "Space use", prompt: "What auxiliary space does recursive binary search use for n elements?", example: "Output: O(log n)", hint: "Count the maximum number of active calls." },
    links: []
  },
  "w6-lesson-4": {
    overview: "When a sorted array has duplicate values, finding any match is different from finding its first or last occurrence.",
    concepts: [
      "To find the first occurrence, record a match and continue searching to its left. For the last occurrence, continue to the right.",
      "Another approach computes lower and upper bounds: the first occurrence is lowerBound(target), and the last is upperBound(target)−1 if a match exists.",
      "Both searches are O(log n) time on sorted arrays and should return a sentinel when the target is missing."
    ],
    code: `int left = 0, right = a.length - 1, first = -1;
while (left <= right) {
    int mid = left + (right - left) / 2;
    if (a[mid] >= target) {
        if (a[mid] == target) first = mid;
        right = mid - 1;
    } else left = mid + 1;
}`,
    walkthrough: "In [1, 2, 2, 2, 5], finding a 2 at index 2 is not enough: continue left to find index 1.",
    pitfalls: "Confirm the returned index actually contains the target; the insertion position alone is not proof of a match.",
    question: { title: "First and last", prompt: "Find the first and last index of 2 in [1, 2, 2, 2, 5].", example: "Output: [1, 3]", hint: "Search left after a match for the first, right for the last." },
    secondQuestion: { title: "No occurrence", prompt: "Find the first and last index of 3 in [1, 2, 4].", example: "Output: [−1, −1]", hint: "There is no matching element." },
    links: [{ title: "Find First and Last Position of Element in Sorted Array", difficulty: "Medium", url: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" }]
  },
  "w6-lesson-5": {
    overview: "Lower bound and upper bound locate positions around a target in a sorted sequence. They make duplicate counts and insertion positions easy to calculate.",
    concepts: [
      "The lower bound is the first index with value ≥ target. The upper bound is the first index with value > target.",
      "Either bound may equal n, which means no matching position exists inside the array. Their difference gives the number of target occurrences.",
      "Use a half-open search interval [left,right), initially [0,n). A boundary equal to n is valid as a result even though a[n] is not a valid element."
    ],
    code: `int left = 0, right = a.length;
while (left < right) {
    int mid = left + (right - left) / 2;
    if (a[mid] < target) left = mid + 1;
    else right = mid;
}
// left is the lower bound`,
    walkthrough: "In [1, 2, 2, 5], lower bound of 2 is 1 and upper bound is 3, so there are two 2s.",
    pitfalls: "Do not read a[bound] without checking bound < a.length. Use > rather than ≥ when implementing the upper bound.",
    question: { title: "Find bounds", prompt: "Find lower and upper bounds of 3 in [1, 3, 3, 3, 8].", example: "Output: 1 and 4", hint: "Find the first value ≥3 and first value >3." },
    secondQuestion: { title: "Beyond the end", prompt: "Find the lower bound of 9 in [1, 2, 5].", example: "Output: 3", hint: "No element is ≥9, so the answer is the array length." },
    links: [{ title: "Search Insert Position", difficulty: "Easy", url: "https://leetcode.com/problems/search-insert-position/" }]
  },
  "w6-lesson-6": {
    overview: "The search-insert position is where a target can be placed in sorted order. With duplicates, using the lower bound chooses the first valid matching position.",
    concepts: [
      "Find the first position whose value is at least the target. If every value is smaller, the position is the array length.",
      "Binary search computes this position in O(log n) time. Actually inserting into an array or ArrayList can still take O(n) time because elements may need shifting.",
      "For an empty array, the correct insertion index is 0."
    ],
    code: `int left = 0, right = a.length;
while (left < right) {
    int mid = left + (right - left) / 2;
    if (a[mid] < target) left = mid + 1;
    else right = mid;
}
return left;`,
    walkthrough: "For [1, 3, 5, 7], target 4 belongs at index 2, between 3 and 5.",
    pitfalls: "The insertion position may be n. Do not treat it as an existing element without a bounds check.",
    question: { title: "Insert in the middle", prompt: "Where should 4 be inserted in [1, 3, 5, 7]?", example: "Output: 2", hint: "Find the first element at least 4." },
    secondQuestion: { title: "Insert at the end", prompt: "Where should 9 be inserted in [1, 2, 7]?", example: "Output: 3", hint: "All existing values are smaller." },
    links: [{ title: "Search Insert Position", difficulty: "Easy", url: "https://leetcode.com/problems/search-insert-position/" }]
  },
  "w6-lesson-7": {
    overview: "A rotated sorted array is a sorted array shifted around a pivot, such as [4, 5, 1, 2, 3]. It is not globally sorted, but one half around a midpoint is sorted when values are distinct.",
    concepts: [
      "Compare the middle with the left boundary to identify a sorted half. Check whether the target lies within that half; otherwise search the other half.",
      "For distinct values, each iteration discards about half the range, giving O(log n) time and O(1) auxiliary space.",
      "With duplicates, equal boundary and midpoint values can hide which half is sorted. Shrinking ambiguous boundaries may degrade the worst case to O(n)."
    ],
    code: `if (a[left] <= a[mid]) { // left half sorted; distinct values
    if (a[left] <= target && target < a[mid]) right = mid - 1;
    else left = mid + 1;
} else { // right half sorted
    if (a[mid] < target && target <= a[right]) left = mid + 1;
    else right = mid - 1;
}`,
    walkthrough: "For [4, 5, 6, 1, 2, 3], the left part [4,5,6] is sorted. Target 2 is outside it, so search the right part.",
    pitfalls: "Check for a[mid] == target before discarding a half. The shown conditions assume distinct values.",
    question: { title: "Find the target", prompt: "Find 1 in [4, 5, 6, 1, 2, 3].", example: "Output: index 3", hint: "Identify the sorted half before choosing which half to discard." },
    secondQuestion: { title: "Unrotated case", prompt: "Is [1, 2, 3, 4] also a valid rotated sorted array?", example: "Output: yes, with zero rotation", hint: "A rotation can move by zero positions." },
    links: [{ title: "Search in Rotated Sorted Array", difficulty: "Medium", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/" }]
  },
  "w6-lesson-8": {
    overview: "A peak is an element that is at least or strictly greater than its neighbours, depending on the problem definition. Specify how endpoints and equal values are handled.",
    concepts: [
      "For the common distinct-neighbour version, compare mid with mid+1. If mid is lower, a peak exists to the right; otherwise a peak exists at or to the left.",
      "Keep the interval non-empty and stop when left equals right. This takes O(log n) comparisons and O(1) auxiliary space.",
      "Some arrays have multiple valid peaks. The algorithm can return any valid peak unless the task demands a particular one."
    ],
    code: `int left = 0, right = a.length - 1; // non-empty; adjacent values differ
while (left < right) {
    int mid = left + (right - left) / 2;
    if (a[mid] < a[mid + 1]) left = mid + 1;
    else right = mid;
}
return left;`,
    walkthrough: "For [1, 3, 5, 2], compare 3 and 5, move right, then find 5 at index 2.",
    pitfalls: "This strict-peak version assumes adjacent values differ and treats outside-array neighbours as smaller. Handle empty arrays separately.",
    question: { title: "Locate a peak", prompt: "Find a peak index in [1, 3, 5, 2], treating endpoints as having an outside neighbour smaller than any value.", example: "Output: 2", hint: "5 is greater than both of its neighbours." },
    secondQuestion: { title: "Endpoint peak", prompt: "Find a peak in [1, 2, 3] under the same endpoint rule.", example: "Output: index 2", hint: "The final element can be a peak." },
    links: [{ title: "Find Peak Element", difficulty: "Medium", url: "https://leetcode.com/problems/find-peak-element/" }]
  },
  "w6-lesson-9": {
    overview: "Searching a matrix depends on how its rows and columns are ordered. Different ordering guarantees allow different search strategies.",
    concepts: [
      "If every row and column is sorted ascending, start at the top-right: move left when the value is too large and down when it is too small. This takes O(rows+columns).",
      "If each row is sorted and every row begins after the previous row ends, treat the rectangular matrix as one sorted sequence and use binary search in O(log(rows×columns)).",
      "For an unordered matrix, checking every cell takes O(rows×columns). Validate empty and jagged inputs before using rectangular indexing."
    ],
    code: `int row = 0, col = columns - 1;
while (row < rows && col >= 0) {
    if (matrix[row][col] == target) return true;
    if (matrix[row][col] > target) col--;
    else row++;
}
return false; // rows and columns each sorted`,
    walkthrough: "In [[1,4],[2,5]], searching for 2 starts at 4, moves left to 1, then down to 2.",
    pitfalls: "Rows and columns sorted individually do not necessarily make the flattened matrix sorted.",
    question: { title: "Find an element", prompt: "Search for 4 in [[1,4,7],[2,5,8],[3,6,9]].", example: "Output: true", hint: "Start at the top-right and eliminate a row or column." },
    secondQuestion: { title: "Check the assumption", prompt: "Is [[1,4],[2,5]] sorted when flattened row by row?", example: "Output: no; flattened it is [1,4,2,5]", hint: "Compare the final value of one row with the first of the next." },
    links: []
  },
  "w6-lesson-10": {
    overview: "Binary search on the answer searches possible results rather than array positions. It works when a yes/no feasibility test changes in one direction across the candidate range.",
    concepts: [
      "Define a monotonic predicate: for example, if capacity c is sufficient, every larger capacity is also sufficient.",
      "To find the smallest feasible answer, keep the feasible half when a candidate works and the larger half when it does not. Establish valid bounds first.",
      "Total time is the cost of one feasibility check multiplied by O(log R), where R is the candidate-range size."
    ],
    code: `long low = minCandidate, high = maxCandidate; // high is feasible
while (low < high) {
    long mid = low + (high - low) / 2;
    if (feasible(mid)) high = mid;
    else low = mid + 1;
}
return low;`,
    walkthrough: "If capacities below 7 fail and 7 or more work, each check narrows the search toward 7, the first feasible capacity.",
    pitfalls: "Binary search is not valid if feasibility changes back and forth. Ensure at least one candidate is feasible or handle the no-solution case.",
    question: { title: "First feasible", prompt: "The feasible capacities are 6, 7 and 8 among candidates 1 through 8. What is the minimum feasible capacity?", example: "Output: 6", hint: "Find the boundary between false and true." },
    secondQuestion: { title: "Monotonicity", prompt: "A predicate is true at 2, false at 3 and true at 4. Can a standard first-true binary search be relied on?", example: "Output: no", hint: "The values do not have a single false-to-true boundary." },
    links: []
  },
  "w6-lesson-11": {
    overview: "The integer square root of a non-negative integer x is the greatest integer r such that r² ≤ x.",
    concepts: [
      "Binary search the possible roots. A candidate is feasible when its square is no greater than x.",
      "Use a long for mid×mid when x is an int, or compare mid ≤ x/mid for positive mid to avoid multiplication overflow.",
      "For non-negative int input, this takes O(log x) time. Handle x=0 separately when using division."
    ],
    code: `static int integerSqrt(int x) {
    int left = 0, right = x, answer = 0;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if ((long) mid * mid <= x) {
            answer = mid;
            left = mid + 1;
        } else right = mid - 1;
    }
    return answer;
} // x >= 0`,
    walkthrough: "For x=8, 2²=4 is allowed but 3²=9 is too large, so the integer square root is 2.",
    pitfalls: "The square of an int can overflow before comparison unless converted to long first.",
    question: { title: "Perfect square", prompt: "Find the integer square root of 25.", example: "Output: 5", hint: "5×5 equals 25." },
    secondQuestion: { title: "Round down", prompt: "Find the integer square root of 15.", example: "Output: 3", hint: "3²≤15, but 4²>15." },
    links: [{ title: "Sqrt(x)", difficulty: "Easy", url: "https://leetcode.com/problems/sqrtx/" }]
  },
  "w6-lesson-12": {
    overview: "Aggressive Cows and Allocate Books are classic examples of using binary search over possible answers with a greedy feasibility check.",
    concepts: [
      "For placing cows in sorted stall positions, test a minimum separation d by greedily placing each cow in the earliest stall at least d from the last. Larger d is harder to satisfy.",
      "For allocating contiguous books to students, test a maximum page limit by greedily filling each student's allocation until the next book would exceed the limit. Larger limits are easier to satisfy.",
      "Sort stall positions for the first problem; keep book order for the second. Validate cases such as more cows than stalls or more students than books under the task's rules."
    ],
    code: `int placed = 1, last = stalls[0]; // sorted, non-empty
for (int i = 1; i < stalls.length; i++) {
    if ((long) stalls[i] - last >= distance) {
        placed++;
        last = stalls[i];
    }
}
boolean feasible = placed >= cows;`,
    walkthrough: "In stalls [1, 2, 4, 8, 9], distance 3 allows placements at 1, 4 and 8, so it is feasible for three cows.",
    pitfalls: "For the book problem, each student's books must remain contiguous; sorting page counts changes the problem.",
    question: { title: "Place three cows", prompt: "Can three cows be placed in [1, 2, 4, 8, 9] with minimum distance 3?", example: "Output: yes: 1, 4, 8", hint: "Place each cow as early as the gap allows." },
    secondQuestion: { title: "Allocate books", prompt: "Split [10, 20, 30] in order between two students to minimize the maximum pages assigned.", example: "Output: 30, using [10,20] and [30]", hint: "Compare the two possible non-empty contiguous splits." },
    links: []
  },
  "w6-lesson-13": {
    overview: "Exponential search finds a range by doubling its size before using binary search. Ternary search either splits a search range into thirds or optimizes a unimodal function, depending on the problem.",
    concepts: [
      "For a sorted array, exponential search checks indices 1, 2, 4 and so on until the target is bracketed or the array ends; then binary search that bounded range.",
      "Searching a sorted array by comparing two midpoints is possible with ternary search, but binary search is usually simpler and uses fewer comparisons per step.",
      "Optimization ternary search needs a unimodal function on the chosen interval; arbitrary functions can have several peaks and invalidate its elimination rule."
    ],
    code: `int bound = 1; // non-empty sorted array; a[0] checked first
while (bound < a.length && a[bound] < target) {
    if (bound > a.length / 2) { bound = a.length; break; }
    bound *= 2;
}
// Binary-search indices bound/2 through min(bound, a.length-1).`,
    walkthrough: "For [1, 3, 5, 7, 9], target 7 is bracketed after checking positions 1, 2 and 4; binary search the bounded interval.",
    pitfalls: "Check the first element and empty input before doubling. Avoid overflow while doubling indices.",
    question: { title: "Doubling range", prompt: "Which positions are checked during the doubling step before reaching index 8?", example: "Output: 1, 2, 4, 8", hint: "Double the previous index." },
    secondQuestion: { title: "Optimization assumption", prompt: "Why is ternary optimization unsafe for a function with several unrelated peaks?", example: "Output: discarded regions may contain the global optimum", hint: "Its elimination step depends on unimodality." },
    links: []
  },
  "w6-lesson-14": {
    overview: "Quickselect finds the kth element in sorted order without fully sorting the array. It uses a partition operation related to quicksort.",
    concepts: [
      "Choose a pivot and partition the range so smaller and larger elements are on opposite sides. The pivot's final index tells you which side can contain the desired rank.",
      "Continue only on the side containing the target index. Average time is O(n); poor pivots can lead to O(n²) worst-case time.",
      "Be explicit about whether k is zero-based, one-based, kth smallest or kth largest. A typical in-place partition changes the input array."
    ],
    code: `// For a 0-based target index k after partition:
if (pivotIndex == k) return a[k];
if (k < pivotIndex) right = pivotIndex - 1;
else left = pivotIndex + 1;`,
    walkthrough: "In [7, 2, 5], the second smallest is 5. Partition around 5 to place 2 on one side and 7 on the other.",
    pitfalls: "The code is a partition-loop outline, not a complete implementation. Handle duplicates carefully and validate the rank.",
    question: { title: "Second smallest", prompt: "Find the second smallest value in [7, 2, 5].", example: "Output: 5", hint: "Sorted order would be [2, 5, 7]." },
    secondQuestion: { title: "Rank conversion", prompt: "What zero-based sorted index corresponds to the third smallest element?", example: "Output: 2", hint: "Subtract one from the one-based rank." },
    links: [{ title: "Kth Largest Element in an Array", difficulty: "Medium", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/" }]
  }
};
