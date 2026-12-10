import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldSevenLessons: Record<string, Topic> = {
  "w7-lesson-1": {
    overview: "Sorting arranges values according to an ordering, such as numbers from smallest to largest. It makes later tasks like binary search and duplicate detection easier.",
    concepts: [
      "Ascending order places smaller values first; descending order reverses that order. Sorting can also use a custom key, such as a person's age.",
      "Compare algorithms by time, extra memory, whether they preserve equal-key order, and whether the input is already partially sorted.",
      "In Java, Arrays.sort sorts primitive arrays in ascending order. Sorting takes time, so include its cost when analysing the complete solution."
    ],
    code: `int[] a = {5, 1, 3};
Arrays.sort(a); // [1, 3, 5]
// import java.util.Arrays`,
    walkthrough: "The original order [5,1,3] becomes [1,3,5]. The sort changes the existing array.",
    pitfalls: "Binary search needs the same ordering used for sorting. Sorting can destroy the original index order.",
    question: { title: "Ascending order", prompt: "Sort [4, 1, 3, 1] ascending.", example: "Output: [1, 1, 3, 4]", hint: "Place the smallest remaining value next." },
    secondQuestion: { title: "Descending order", prompt: "Sort [−1, 2, 0] descending.", example: "Output: [2, 0, −1]", hint: "Place larger values first." },
    links: []
  },
  "w7-lesson-2": {
    overview: "A stable sort preserves the original relative order of equal keys. An in-place sort uses only a small amount of extra working memory.",
    concepts: [
      "If two records have the same score, a stable sort by score keeps them in their original order relative to each other.",
      "Stability concerns equal keys, not whether the entire input order remains unchanged. It is useful when sorting by one key after a previous stable sort by another.",
      "In-place has different definitions in different discussions; specify whether logarithmic recursion-stack space is allowed. Stable and in-place are separate properties."
    ],
    code: `// Records: (name, score)
// Input:  (A, 2), (B, 1), (C, 2)
// Stable ascending by score: (B, 1), (A, 2), (C, 2)`,
    walkthrough: "A and C both have score 2, so the stable output keeps A before C.",
    pitfalls: "Do not infer stability just from an algorithm being in-place. The exact implementation matters.",
    question: { title: "Equal keys", prompt: "Stably sort (A,1), (B,2), (C,1) by the number.", example: "Output: (A,1), (C,1), (B,2)", hint: "Keep A before C because their keys are equal." },
    secondQuestion: { title: "Separate properties", prompt: "Can a sorting algorithm be stable but use an auxiliary array?", example: "Output: yes", hint: "Stability and memory usage describe different things." },
    links: []
  },
  "w7-lesson-3": {
    overview: "Bubble sort repeatedly compares neighbouring elements and swaps a pair when it is out of order.",
    concepts: [
      "After one complete pass through the unsorted portion, its largest element has moved to the end.",
      "Repeat passes over the remaining prefix. If a pass performs no swaps, the array is already sorted and the algorithm can stop.",
      "Worst-case time is O(n²); extra space is O(1). Swapping only when the left value is strictly greater keeps equal values stable."
    ],
    code: `for (int end = a.length - 1; end > 0; end--) {
    boolean swapped = false;
    for (int i = 0; i < end; i++) {
        if (a[i] > a[i + 1]) {
            int t = a[i]; a[i] = a[i + 1]; a[i + 1] = t;
            swapped = true;
        }
    }
    if (!swapped) break;
}`,
    walkthrough: "One pass on [3,1,2] swaps 3 with 1 and then with 2, producing [1,2,3].",
    pitfalls: "Use i < end so that i+1 remains a valid index. The early-exit version still has quadratic worst-case time.",
    question: { title: "One pass", prompt: "Perform one full bubble pass on [3, 2, 1].", example: "Output: [2, 1, 3]", hint: "Compare and swap adjacent pairs from left to right." },
    secondQuestion: { title: "Already sorted", prompt: "What happens when a full pass makes no swaps?", example: "Output: the algorithm can stop", hint: "Every adjacent pair is already ordered." },
    links: []
  },
  "w7-lesson-4": {
    overview: "Selection sort repeatedly chooses the smallest remaining element and places it at the next output position.",
    concepts: [
      "For each position i, scan the suffix i..n−1 for its minimum, then swap that minimum with a[i].",
      "After each pass, the prefix through i is sorted and contains the smallest values. The remaining suffix can still be unordered.",
      "Standard selection sort takes O(n²) comparisons and O(1) auxiliary space. Swapping can change the relative order of equal-key records, so the usual version is not stable."
    ],
    code: `for (int i = 0; i < a.length; i++) {
    int min = i;
    for (int j = i + 1; j < a.length; j++)
        if (a[j] < a[min]) min = j;
    int t = a[i]; a[i] = a[min]; a[min] = t;
}`,
    walkthrough: "For [4,2,3], the first scan selects 2 and swaps it to the front: [2,4,3].",
    pitfalls: "Find the minimum over the unsorted suffix, not the entire array on every pass.",
    question: { title: "First pass", prompt: "What is [5, 2, 4] after the first selection-sort pass?", example: "Output: [2, 5, 4]", hint: "Swap the smallest value with the first position." },
    secondQuestion: { title: "Comparisons", prompt: "How many comparisons find the minimum in an unsorted suffix of length 4?", example: "Output: 3", hint: "Treat the first item as the initial minimum." },
    links: []
  },
  "w7-lesson-5": {
    overview: "Insertion sort grows a sorted prefix by inserting each next value into its correct position.",
    concepts: [
      "Store the next value, shift larger values in the sorted prefix one step to the right, and insert the stored value in the opening.",
      "An already sorted array needs O(n) comparisons with the usual implementation; worst-case time is O(n²), with O(1) auxiliary space.",
      "Shifting only values strictly greater than the inserted key preserves the order of equal-key records."
    ],
    code: `for (int i = 1; i < a.length; i++) {
    int value = a[i], j = i - 1;
    while (j >= 0 && a[j] > value) {
        a[j + 1] = a[j];
        j--;
    }
    a[j + 1] = value;
}`,
    walkthrough: "In [2,4,3], inserting 3 shifts 4 right and places 3 between 2 and 4.",
    pitfalls: "Save the current value before shifting, and check j >= 0 before reading a[j].",
    question: { title: "Insert a value", prompt: "Insert 3 into the sorted prefix [1, 4, 5].", example: "Output: [1, 3, 4, 5]", hint: "Shift 5 and 4 to the right." },
    secondQuestion: { title: "Sorted input", prompt: "For [1,2,3], how many elements move when insertion sort processes the final 3?", example: "Output: 0", hint: "3 is already at the end of the sorted prefix." },
    links: []
  },
  "w7-lesson-6": {
    overview: "Merge sort divides the input into halves, sorts them, and merges the sorted halves back together.",
    concepts: [
      "A range of zero or one element is already sorted. Recursively sort each half, then merge by repeatedly taking the smaller front value.",
      "There are O(log n) levels, each doing O(n) total merging work, so time is O(n log n). Standard array merging uses O(n) auxiliary space.",
      "When equal values are taken from the left half first, the merge preserves stability."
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
    walkthrough: "Merging [1,4] and [2,3] chooses 1, 2, 3 and then the remaining 4.",
    pitfalls: "Ranges use an exclusive right endpoint. Taking equal values from the left first preserves stability; the temporary array uses O(n) space.",
    question: { title: "Merge halves", prompt: "Merge sorted [1, 5] and [2, 4].", example: "Output: [1, 2, 4, 5]", hint: "Compare the first remaining value from each half." },
    secondQuestion: { title: "Base case", prompt: "Does a one-element range require further splitting?", example: "Output: no", hint: "A single element is already sorted." },
    links: [{ title: "Merge Sorted Array", difficulty: "Easy", url: "https://leetcode.com/problems/merge-sorted-array/" }]
  },
  "w7-lesson-7": {
    overview: "Quicksort partitions a range around a pivot and recursively sorts the parts on either side.",
    concepts: [
      "A partition arranges values around a chosen pivot. The exact position and treatment of equal values depend on the partition scheme.",
      "Balanced partitions give O(n log n) average time, but repeatedly choosing extreme pivots can lead to O(n²) time.",
      "Typical in-place implementations use stack space for recursion and are not stable. Randomized pivot selection reduces dependence on input order but does not eliminate the worst case."
    ],
    code: `// Call quickSort(a, 0, a.length - 1).
static void quickSort(int[] a, int low, int high) {
    if (low >= high) return;
    int pivot = a[high], boundary = low;
    for (int i = low; i < high; i++) {
        if (a[i] <= pivot) {
            int temp = a[boundary]; a[boundary] = a[i]; a[i] = temp;
            boundary++;
        }
    }
    int temp = a[boundary]; a[boundary] = a[high]; a[high] = temp;
    quickSort(a, low, boundary - 1);
    quickSort(a, boundary + 1, high);
}`,
    walkthrough: "For [5,1,3], choose 3 as the pivot. Move 1 to the left, then put 3 at the boundary, producing [1,3,5]. The two remaining ranges have one element each. On [2,2,1], the first pivot is 1 and both 2s remain on the right.",
    pitfalls: "This simple last-element pivot can cause O(n²) time and O(n) stack depth on sorted or equal inputs, risking stack overflow. Random pivots or three-way partitioning can improve typical behavior.",
    question: { title: "Partition", prompt: "Place 3 between the smaller and larger values of [5, 1, 3].", example: "One output: [1, 3, 5]", hint: "1 is less than 3 and 5 is greater." },
    secondQuestion: { title: "Worst case", prompt: "What can happen if every pivot is the smallest element of its range?", example: "Output: highly unbalanced partitions and O(n²) time", hint: "One recursive range shrinks by only one element." },
    links: [{ title: "Sort an Array", difficulty: "Medium", url: "https://leetcode.com/problems/sort-an-array/" }]
  },
  "w7-lesson-8": {
    overview: "Heap sort builds a max-heap, then repeatedly moves its largest value to the end of the unsorted range.",
    concepts: [
      "In a zero-based binary max-heap, children of index i are at 2i+1 and 2i+2. Each parent is at least as large as its children.",
      "Build a heap, swap the root with the last unsorted value, shrink the heap, and sift the new root down to restore the heap property.",
      "Heap sort has O(n log n) worst-case time and can use O(1) auxiliary space with iterative sift-down. It is generally not stable."
    ],
    code: `static void heapSort(int[] a) {
    for (int i = a.length / 2 - 1; i >= 0; i--) siftDown(a, i, a.length);
    for (int end = a.length - 1; end > 0; end--) {
        int temp = a[0]; a[0] = a[end]; a[end] = temp;
        siftDown(a, 0, end);
    }
}

static void siftDown(int[] a, int root, int size) {
    while (root < size / 2) {
        int child = 2 * root + 1;
        if (child + 1 < size && a[child + 1] > a[child]) child++;
        if (a[root] >= a[child]) return;
        int temp = a[root]; a[root] = a[child]; a[child] = temp;
        root = child;
    }
}`,
    walkthrough: "For [9,5,7], the max heap is already built. Swap 9 to the end and sift 7 down in the remaining heap; then swap 7 to its final position, leaving [5,7,9]. Empty and single-element arrays need no swaps.",
    pitfalls: "A heap is only partially ordered; the left and right children are not necessarily sorted relative to each other.",
    question: { title: "Heap root", prompt: "What is the largest value in a max-heap [8, 4, 6]?", example: "Output: 8", hint: "The max-heap root is the largest." },
    secondQuestion: { title: "Children", prompt: "What are the child indices of index 2 in a zero-based binary heap?", example: "Output: 5 and 6", hint: "Use 2i+1 and 2i+2." },
    links: [{ title: "Sort an Array", difficulty: "Medium", url: "https://leetcode.com/problems/sort-an-array/" }]
  },
  "w7-lesson-9": {
    overview: "Counting sort counts how often each integer key appears, then reconstructs or places the values in sorted order.",
    concepts: [
      "For values in a known small range 0..k, increment count[value] for every element, then output each value according to its count.",
      "The basic value reconstruction takes O(n+k) time and O(k) counting space. Stable record sorting needs cumulative positions and output storage.",
      "For negative keys, use an offset based on the minimum value. If the range is much larger than n, another sorting approach may be more practical."
    ],
    code: `int[] count = new int[4]; // values are 0..3
for (int value : a) count[value]++;
int pos = 0;
for (int value = 0; value < count.length; value++)
    for (int c = 0; c < count[value]; c++) a[pos++] = value;`,
    walkthrough: "For [2,0,2,1], counts are [1,1,2,0], so reconstruction gives [0,1,2,2].",
    pitfalls: "The example assumes every input value lies from 0 to 3. Large ranges can consume excessive memory.",
    question: { title: "Count values", prompt: "Give the counts of 0, 1 and 2 in [2,0,2,1].", example: "Output: [1, 1, 2]", hint: "Increment one counter for each input value." },
    secondQuestion: { title: "Reconstruct", prompt: "What sorted array corresponds to counts [0,2,1] for values 0,1,2?", example: "Output: [1, 1, 2]", hint: "Write each value as many times as its count." },
    links: []
  },
  "w7-lesson-10": {
    overview: "Radix sort processes keys digit by digit; bucket sort distributes values into groups that can be sorted separately.",
    concepts: [
      "Least-significant-digit radix sort applies a stable sort to each digit from right to left. Stability preserves the ordering established by earlier passes.",
      "Bucket sort places values into ranges, sorts within each bucket, and concatenates buckets in order. Its performance depends on distribution and the method used inside each bucket.",
      "For fixed-width non-negative integers, radix sort can run in O(d(n+b)) with d digits and base b, using extra storage."
    ],
    code: `// Decimal LSD radix sort for non-negative integers.
static void radixSort(int[] a) {
    int max = 0;
    for (int value : a) {
        if (value < 0) throw new IllegalArgumentException("non-negative values only");
        max = Math.max(max, value);
    }
    int[] out = new int[a.length];
    for (long place = 1; max / place > 0; place *= 10) {
        int[] count = new int[10];
        for (int value : a) count[(int) (value / place % 10)]++;
        for (int d = 1; d < 10; d++) count[d] += count[d - 1];
        for (int i = a.length - 1; i >= 0; i--) {
            int digit = (int) (a[i] / place % 10);
            out[--count[digit]] = a[i];
        }
        System.arraycopy(out, 0, a, 0, a.length);
    }
}`,
    walkthrough: "The ones pass keeps 21 before 11 because both end in 1. The tens pass then places the 1x values before 21.",
    pitfalls: "An unstable digit pass can destroy earlier ordering. Handling negative values requires an explicitly designed strategy.",
    question: { title: "Ones pass", prompt: "Stably order [23, 12, 11] by their ones digits.", example: "Output: [11, 12, 23]", hint: "The ones digits are 3, 2 and 1." },
    secondQuestion: { title: "Why stability?", prompt: "Why must an LSD radix digit pass be stable?", example: "Output: it preserves order established by less-significant digits", hint: "Equal current digits still need the earlier ordering." },
    links: []
  },
  "w7-lesson-11": {
    overview: "Shell sort improves insertion sort by first sorting elements separated by gaps. TimSort is an adaptive stable sorting algorithm based on existing ordered runs.",
    concepts: [
      "Shell sort performs gapped insertion sorts for a decreasing sequence of gaps ending at 1. Its complexity depends on the chosen gap sequence.",
      "TimSort identifies ascending or descending runs, prepares short runs, and merges them while maintaining invariants. It benefits when input already has long runs.",
      "Java's object-array sorting is specified to be stable; do not assume every implementation detail or sorting algorithm is guaranteed for all types or runtimes."
    ],
    code: `static void shellSort(int[] a) {
    for (int gap = a.length / 2; gap > 0; gap /= 2) {
        for (int i = gap; i < a.length; i++) {
            int value = a[i], j = i;
            while (j >= gap && a[j - gap] > value) {
                a[j] = a[j - gap];
                j -= gap;
            }
            a[j] = value;
        }
    }
}
// Java's stable object sort: Arrays.sort(objects, comparator);`,
    walkthrough: "For [5,2,4,1], gap-2 groups are [5,4] and [2,1]. Sorting each gives [4,1,5,2] before the final pass.",
    pitfalls: "Do not claim a single universal time bound for every Shell-sort gap sequence.",
    question: { title: "Gap groups", prompt: "For indices 0 through 5, list the two groups used by gap 2.", example: "Output: [0,2,4] and [1,3,5]", hint: "Start at each offset below the gap." },
    secondQuestion: { title: "Existing runs", prompt: "Why can an adaptive sort benefit from an already ordered input?", example: "Output: it can reuse long ordered runs", hint: "It need not treat every element as an unrelated run." },
    links: []
  },
  "w7-lesson-12": {
    overview: "Comparable defines a natural ordering on a class; Comparator defines an ordering separately and allows multiple ways to sort the same type.",
    concepts: [
      "Comparable<T> provides compareTo. Comparator<T> provides compare and can be created with helper methods such as comparingInt.",
      "A comparison returns a negative number, zero, or a positive number depending on relative order. Avoid subtraction for integer comparisons because it can overflow.",
      "A comparator should be consistent and transitive. Define how null values are handled if they can appear."
    ],
    code: `Comparator<String> byLength =
    Comparator.comparingInt(String::length);
words.sort(byLength);
// import java.util.Comparator`,
    walkthrough: "Sorting [\"sea\",\"a\",\"is\"] by length puts \"a\" first, then \"is\", then \"sea\".",
    pitfalls: "Use Integer.compare(a,b), not a−b, to avoid overflow. A comparator that violates its contract can break sorting.",
    question: { title: "Compare integers", prompt: "What is the sign of Integer.compare(3, 8)?", example: "Output: negative", hint: "3 is less than 8." },
    secondQuestion: { title: "Choose an ordering", prompt: "How can one class support sorting people by name and separately by age?", example: "Output: use two Comparator instances", hint: "A comparator can be supplied independently of the class." },
    links: []
  },
  "w7-lesson-13": {
    overview: "Custom object sorting orders records by one or more fields using a comparator.",
    concepts: [
      "Choose the primary field, then add tie-breakers. For example, sort by score descending and then name ascending.",
      "Comparator.comparingInt, reversed and thenComparing make the sort rule explicit and avoid fragile arithmetic comparisons.",
      "Consider whether equal keys should preserve input order, and specify how missing or null field values should be treated."
    ],
    code: `Comparator<Player> order =
    Comparator.comparingInt(Player::score).reversed()
              .thenComparing(Player::name);
players.sort(order);`,
    walkthrough: "With scores 9, 7 and 9, both score-9 players come first; their names break the tie.",
    pitfalls: "Call reversed on the intended comparison: reversing the entire chained comparator reverses tie-breakers too.",
    question: { title: "Score and name", prompt: "Sort (Zoe,8), (Ana,9), (Bo,9) by score descending then name ascending.", example: "Output: (Ana,9), (Bo,9), (Zoe,8)", hint: "Sort by score first; compare names only on ties." },
    secondQuestion: { title: "Tie-breaker", prompt: "If two players have equal scores, which field is consulted next in the example?", example: "Output: name", hint: "Read the thenComparing clause." },
    links: []
  },
  "w7-lesson-14": {
    overview: "Randomized sorting and selection use random choices, often for pivots, to reduce sensitivity to particular input orders.",
    concepts: [
      "Randomized quicksort picks a pivot randomly before partitioning. Expected time is O(n log n), although individual runs can still have O(n²) worst-case time.",
      "Randomized quickselect keeps only the partition containing the requested rank. Its expected time is O(n), with O(n²) worst case.",
      "Randomness changes performance characteristics, not the required correctness: every pivot choice must produce a valid partition."
    ],
    code: `int pivotIndex = low + random.nextInt(high - low + 1);
int pivot = a[pivotIndex];
// Partition the range around pivot before recursing or selecting.`,
    walkthrough: "For [9,1,5], choosing pivot 5 separates the smaller value 1 from the larger value 9.",
    pitfalls: "This snippet selects a pivot but does not implement partitioning. For reproducible tests, supply a seeded random generator.",
    question: { title: "Choose a rank", prompt: "Find the second smallest value in [9, 1, 5].", example: "Output: 5", hint: "The values in sorted order are [1,5,9]." },
    secondQuestion: { title: "Random pivot", prompt: "Does choosing a pivot randomly guarantee O(n log n) time on every quicksort run?", example: "Output: no", hint: "Unbalanced partitions are still possible." },
    links: []
  }
};
