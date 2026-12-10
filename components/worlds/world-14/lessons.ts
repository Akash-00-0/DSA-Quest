import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldFourteenLessons: Record<string, Topic> = {
  "w14-lesson-1": {
    overview: "A binary search tree (BST) places smaller keys in the left subtree and larger keys in the right subtree of each node.",
    concepts: [
      "The rule applies to the whole subtree, not just immediate children. This lesson assumes distinct integer keys.",
      "Search compares the target with the current key and discards one subtree at each step. An inorder traversal visits keys in ascending order.",
      "Operations take O(h) time for tree height h. A balanced tree has h=O(log n), but an unbalanced chain can have h=O(n)."
    ],
    code: `// Node has int value and Node left, right, as in World 13.
static Node search(Node root, int key) {
    while (root != null && root.value != key)
        root = key < root.value ? root.left : root.right;
    return root;
}`,
    walkthrough: "In a tree with root 8, left child 3 and right child 10, searching for 3 moves left and finds it. Searching for 9 moves right, then left to null, so it is absent.",
    pitfalls: "A general binary tree need not obey BST ordering. Decide how duplicates are stored before changing the strict comparisons.",
    question: { title: "Search path", prompt: "Root 8 has children 3 and 10. Which direction starts a search for 10?", example: "Output: right", hint: "10 is greater than 8." },
    secondQuestion: { title: "Inorder", prompt: "Give the inorder sequence for that tree.", example: "Output: [3,8,10]", hint: "Visit left, root, right." },
    links: [{ title: "Search in a Binary Search Tree", difficulty: "Easy", url: "https://leetcode.com/problems/search-in-a-binary-search-tree/" }]
  },
  "w14-lesson-2": {
    overview: "BST insertion follows the search path to an empty position; deletion reconnects the remaining subtrees while preserving their order.",
    concepts: [
      "Insert a missing key where search reaches null. With distinct keys, ignore or reject an existing key according to the chosen API.",
      "To delete a leaf, remove its reference. For one child, replace the node with its child; for two children, replace its key with the minimum from its right subtree and delete that successor.",
      "Search, insertion and deletion each take O(h) time, where h can be linear in an unbalanced tree."
    ],
    code: `static Node insert(Node root, int key) {
    if (root == null) return new Node(key);
    if (key < root.value) root.left = insert(root.left, key);
    else if (key > root.value) root.right = insert(root.right, key);
    return root;
} // duplicate keys leave the tree unchanged`,
    walkthrough: "Insert 5 into root 8 with left child 3: 5 is less than 8 but greater than 3, so it becomes 3's right child. Deleting 8 with children 3 and 10 can replace 8 with successor 10.",
    pitfalls: "Assign the returned root, especially when inserting into an empty tree. The snippet implements insertion; deletion must handle all three cases.",
    question: { title: "Insert", prompt: "Insert 6 into a BST with root 8 and left child 3.", example: "Output: 6 becomes the right child of 3", hint: "Compare with 8, then 3." },
    secondQuestion: { title: "Delete a leaf", prompt: "Delete leaf 3 from root 8 with children 3 and 10.", example: "Output: root 8 has only right child 10", hint: "Remove the reference to the leaf." },
    links: [{ title: "Insert into a Binary Search Tree", difficulty: "Medium", url: "https://leetcode.com/problems/insert-into-a-binary-search-tree/" }, { title: "Delete Node in a BST", difficulty: "Medium", url: "https://leetcode.com/problems/delete-node-in-a-bst/" }]
  },
  "w14-lesson-3": {
    overview: "The minimum of a BST is its leftmost node, and the maximum is its rightmost. Validation must check bounds inherited from every ancestor.",
    concepts: [
      "Follow left links until none remains for the minimum; follow right links for the maximum. An empty tree has neither.",
      "Validate each node against an exclusive lower and upper bound. The left subtree inherits the upper bound from its parent; the right inherits the lower bound.",
      "Using long bounds lets int keys include Integer.MIN_VALUE and Integer.MAX_VALUE without sentinel collisions."
    ],
    code: `static boolean valid(Node node, long low, long high) {
    if (node == null) return true;
    if (node.value <= low || node.value >= high) return false;
    return valid(node.left, low, node.value)
        && valid(node.right, node.value, high);
}
// valid(root, Long.MIN_VALUE, Long.MAX_VALUE)`,
    walkthrough: "A root 10 with right child 15 and 15's left child 6 is invalid: 6 is less than its parent but also must exceed ancestor 10. A single node at Integer.MIN_VALUE is valid.",
    pitfalls: "Comparing only each node to its parent misses ancestor violations. The code assumes strict ordering and int-valued nodes.",
    question: { title: "Minimum", prompt: "For root 8, left child 3, and 3's left child 1, what is the minimum?", example: "Output: 1", hint: "Follow left links." },
    secondQuestion: { title: "Ancestor bound", prompt: "Is 6 valid inside the right subtree of root 10?", example: "Output: no", hint: "Every key in that subtree must exceed 10." },
    links: [{ title: "Validate Binary Search Tree", difficulty: "Medium", url: "https://leetcode.com/problems/validate-binary-search-tree/" }]
  },
  "w14-lesson-4": {
    overview: "A key's predecessor is the greatest key smaller than it; its successor is the smallest key larger than it.",
    concepts: [
      "For a node with a left subtree, its predecessor is the maximum in that subtree. With a right subtree, its successor is that subtree's minimum.",
      "Without the relevant subtree, track the best ancestor candidate while searching from the root. A missing predecessor or successor is possible.",
      "These operations take O(h) time and O(1) auxiliary space with iterative search."
    ],
    code: `static Node successor(Node root, int key) {
    Node answer = null;
    while (root != null) {
        if (root.value > key) {
            answer = root;
            root = root.left;
        } else root = root.right;
    }
    return answer;
} // smallest stored key strictly greater than key`,
    walkthrough: "For keys [2,5,8,10], successor(5) is 8; successor(10) is null. The method also finds the next larger stored key when the requested key itself is absent.",
    pitfalls: "Successor means the next key in sorted order, not necessarily a direct child. Specify whether the query key must be present.",
    question: { title: "Successor", prompt: "Find the successor of 5 among keys [2,5,8,10].", example: "Output: 8", hint: "Choose the smallest key greater than 5." },
    secondQuestion: { title: "No predecessor", prompt: "What is the predecessor of the minimum key?", example: "Output: none", hint: "No stored key is smaller." },
    links: [{ title: "Minimum Absolute Difference in BST", difficulty: "Easy", url: "https://leetcode.com/problems/minimum-absolute-difference-in-bst/" }]
  },
  "w14-lesson-5": {
    overview: "Inorder traversal of a BST visits keys in sorted order, making it useful for selecting the kth smallest key.",
    concepts: [
      "Visit left, node, right; count each visited node. The kth visited key is the kth smallest for one-based k.",
      "Reverse inorder visits keys from largest to smallest. An iterative stack can stop early after k visits.",
      "Without subtree sizes, a search can visit O(n) nodes. Maintaining subtree counts supports O(h) rank selection but requires updating counts on changes."
    ],
    code: `static int kthSmallest(Node root, int k) {
    if (k <= 0) throw new IllegalArgumentException("k must be positive");
    java.util.Deque<Node> stack = new java.util.ArrayDeque<>();
    Node node = root;
    while (node != null || !stack.isEmpty()) {
        while (node != null) { stack.push(node); node = node.left; }
        node = stack.pop();
        if (--k == 0) return node.value;
        node = node.right;
    }
    throw new IllegalArgumentException("k exceeds node count");
}`,
    walkthrough: "For BST keys [1,3,5,8], the third visited inorder key is 5. k=1 returns 1; k larger than the node count is rejected.",
    pitfalls: "k is one-based. Duplicate policy determines whether repeated keys represent separate ranks.",
    question: { title: "Third smallest", prompt: "Find the third smallest among BST keys [1,3,5,8].", example: "Output: 5", hint: "Count in ascending order." },
    secondQuestion: { title: "Largest", prompt: "Which traversal order visits the largest key first?", example: "Output: right, root, left", hint: "Reverse inorder." },
    links: [{ title: "Kth Smallest Element in a BST", difficulty: "Medium", url: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" }]
  },
  "w14-lesson-6": {
    overview: "In a BST, ordering helps locate the lowest common ancestor of two keys without searching both subtrees.",
    concepts: [
      "If both keys are smaller than the current key, their LCA must lie left. If both are larger, it must lie right.",
      "Otherwise the keys split across the current node, or one equals it, so the current node is the LCA.",
      "The walk takes O(h) time and O(1) space. The example assumes both distinct keys are present."
    ],
    code: `static Node bstLca(Node root, int p, int q) {
    while (root != null) {
        if (p < root.value && q < root.value) root = root.left;
        else if (p > root.value && q > root.value) root = root.right;
        else return root;
    }
    return null;
} // both keys are assumed present`,
    walkthrough: "With root 8 and children 3 and 10, keys 3 and 10 split at 8, so 8 is the LCA. Keys 8 and 3 also have LCA 8.",
    pitfalls: "The split alone does not prove both keys exist. Check presence separately when the input does not guarantee it.",
    question: { title: "Split", prompt: "What is the LCA of 3 and 10 when both are children of root 8?", example: "Output: 8", hint: "They lie on opposite sides." },
    secondQuestion: { title: "Ancestor", prompt: "What is the LCA of root 8 and its child 3?", example: "Output: 8", hint: "A node can be its own ancestor." },
    links: [{ title: "Lowest Common Ancestor of a Binary Search Tree", difficulty: "Medium", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" }]
  },
  "w14-lesson-7": {
    overview: "AVL and red-black trees are self-balancing BSTs that keep operations logarithmic by maintaining structural rules after updates.",
    concepts: [
      "An AVL tree limits the height difference of a node's left and right subtrees to at most one. Rotations restore balance after insertion or deletion.",
      "A red-black tree uses color and path constraints to bound height. Recoloring and rotations restore those constraints after changes.",
      "Both support O(log n) search, insertion and deletion. Java TreeMap provides a sorted map based on a red-black tree implementation."
    ],
    code: `java.util.TreeMap<Integer, String> map = new java.util.TreeMap<>();
map.put(3, "three"); map.put(1, "one"); map.put(2, "two");
System.out.println(map.keySet()); // [1, 2, 3]
System.out.println(map.ceilingKey(2)); // 2`,
    walkthrough: "Inserting 3, 1, 2 into an AVL tree makes node 3 left-heavy; a left rotation at 1 followed by a right rotation at 3 can place 2 at the root. TreeMap exposes sorted keys without requiring users to perform rotations.",
    pitfalls: "Balanced does not mean perfectly balanced at every node. The code uses TreeMap; it is not an AVL implementation.",
    question: { title: "Balance factor", prompt: "An AVL node has left height 3 and right height 1. Is it balanced?", example: "Output: no", hint: "The difference is 2." },
    secondQuestion: { title: "Sorted keys", prompt: "What is TreeMap's key order after inserting 3,1,2?", example: "Output: 1,2,3", hint: "TreeMap orders keys." },
    links: []
  },
  "w14-lesson-8": {
    overview: "Treaps combine BST ordering by key with heap ordering by priority. B-trees store multiple keys per node to reduce the number of storage accesses.",
    concepts: [
      "A treap assigns a priority to each key and rotates to maintain both ordering rules. Independent random priorities give expected logarithmic height.",
      "A B-tree keeps keys sorted inside nodes and has many children per node. Its balanced height and high branching factor suit block-oriented storage.",
      "Treap worst-case height can still be linear; a B-tree's exact occupancy limits depend on its chosen degree and root rules."
    ],
    code: `// Treap example (min-priority convention):
// key 5, priority 1 is above key 2, priority 7.
// Inorder keys: [2, 5]; priorities increase downward.
int[] sortedKeys = {2, 5};
System.out.println(sortedKeys[0]); // 2`,
    walkthrough: "Keys 2 and 5 satisfy the BST rule when 2 is left of 5; priorities 7 and 1 satisfy the min-heap rule because 1 is at the root. A B-tree might keep several sorted keys in one node rather than one key per node.",
    pitfalls: "The example illustrates invariants rather than implementing a treap or B-tree. A B-tree is not the same as a binary tree.",
    question: { title: "Treap order", prompt: "Which two orderings does a treap maintain?", example: "Output: BST by key and heap by priority", hint: "The two properties use different fields." },
    secondQuestion: { title: "B-tree nodes", prompt: "Can a B-tree node contain multiple keys?", example: "Output: yes", hint: "That allows a high branching factor." },
    links: []
  },
  "w14-lesson-9": {
    overview: "A binary heap is a complete binary tree with an ordering rule between each parent and its children.",
    concepts: [
      "A max-heap's parent is at least as large as each child; a min-heap's parent is at most as large. The root is therefore an extreme value.",
      "In a zero-based array, children of index i are 2i+1 and 2i+2, and the parent of i>0 is (i−1)/2.",
      "A heap is only partially ordered. Siblings and different branches need not be sorted relative to one another."
    ],
    code: `int[] maxHeap = {9, 5, 7, 2, 4};
int parent = 1;
int left = 2 * parent + 1, right = 2 * parent + 2;
System.out.println(maxHeap[left]);  // 2
System.out.println(maxHeap[right]); // 4`,
    walkthrough: "In [9,5,7,2,4], 9 is the maximum at the root. The children of 5 are 2 and 4. In [9,5,7], the array is not globally sorted despite satisfying the heap rule.",
    pitfalls: "Check child indices against the heap size. A heap does not provide efficient search for an arbitrary value.",
    question: { title: "Children", prompt: "What are the children indices of index 2?", example: "Output: 5 and 6", hint: "Use 2i+1 and 2i+2." },
    secondQuestion: { title: "Root", prompt: "What value is at the root of a max-heap?", example: "Output: a maximum value", hint: "Every parent is at least its children." },
    links: [{ title: "Kth Largest Element in an Array", difficulty: "Medium", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/" }]
  },
  "w14-lesson-10": {
    overview: "Min-heaps and max-heaps provide efficient access to the smallest and largest elements respectively.",
    concepts: [
      "Insert at the end and sift up until the parent-child rule holds. Remove the root by moving the last item to the root and sifting down.",
      "Insertion and root removal take O(log n); reading the root takes O(1). Building a heap from an array can take O(n).",
      "A max-heap does not make the minimum easy to find, and equal values may appear in any heap-valid arrangement."
    ],
    code: `java.util.PriorityQueue<Integer> min = new java.util.PriorityQueue<>();
java.util.PriorityQueue<Integer> max =
    new java.util.PriorityQueue<>(java.util.Comparator.reverseOrder());
for (int x : new int[]{3, 1, 5}) { min.add(x); max.add(x); }
System.out.println(min.remove()); // 1
System.out.println(max.remove()); // 5`,
    walkthrough: "For values 3,1,5, the min-heap removes 1 first and the max-heap removes 5 first. Both contain the same values but use opposite priority orders.",
    pitfalls: "Use a comparator rather than negating integers to simulate a max-heap; negating Integer.MIN_VALUE overflows.",
    question: { title: "Min root", prompt: "What is the root of a min-heap containing 7,2,4?", example: "Output: 2", hint: "The smallest value has highest priority." },
    secondQuestion: { title: "Max root", prompt: "What is the root of a max-heap containing 7,2,4?", example: "Output: 7", hint: "The largest value has highest priority." },
    links: [{ title: "Kth Largest Element in an Array", difficulty: "Medium", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/" }]
  },
  "w14-lesson-11": {
    overview: "Heapify restores the heap property in a subtree; bottom-up heap construction applies it from the last parent to the root.",
    concepts: [
      "For a max-heap, compare a node with its children, swap it with the largest child if necessary, then continue from that child.",
      "Leaves are already heaps. Start at index n/2−1 and work backward, so both child subtrees are heaps before processing a parent.",
      "Bottom-up heap building is O(n), not O(n log n), because most nodes are near the bottom and move only a short distance."
    ],
    code: `static void siftDown(int[] a, int root, int size) {
    while (root < size / 2) {
        int child = root * 2 + 1;
        if (child + 1 < size && a[child + 1] > a[child]) child++;
        if (a[root] >= a[child]) return;
        int t = a[root]; a[root] = a[child]; a[child] = t;
        root = child;
    }
}
static void buildHeap(int[] a) {
    for (int i = a.length / 2 - 1; i >= 0; i--) siftDown(a, i, a.length);
}`,
    walkthrough: "For [1,3,2], sifting root 1 swaps it with 3, producing max-heap [3,1,2]. An empty array requires no work.",
    pitfalls: "siftDown assumes its child subtrees are already heaps. Heap size can be smaller than the backing array during heap sort.",
    question: { title: "Build heap", prompt: "Heapify [1,3,2] into a max-heap.", example: "Output: [3,1,2]", hint: "Swap the root with its largest child." },
    secondQuestion: { title: "Last parent", prompt: "What is the last parent index in a zero-based heap of 5 nodes?", example: "Output: 1", hint: "Compute n/2−1 using integer division." },
    links: [{ title: "Sort an Array", difficulty: "Medium", url: "https://leetcode.com/problems/sort-an-array/" }]
  },
  "w14-lesson-12": {
    overview: "Heap sort builds a max-heap and repeatedly moves the maximum into its final position at the end of the array.",
    concepts: [
      "After building the heap, swap the root with the last unsorted item, reduce heap size, and sift the new root down.",
      "The sorted suffix grows from right to left while the remaining prefix stays a max-heap.",
      "Heap sort has O(n log n) worst-case time and O(1) auxiliary space with iterative sift-down. It is not generally stable."
    ],
    code: `// Uses buildHeap and siftDown from the preceding topic.
static void heapSort(int[] a) {
    buildHeap(a);
    for (int end = a.length - 1; end > 0; end--) {
        int t = a[0]; a[0] = a[end]; a[end] = t;
        siftDown(a, 0, end);
    }
}`,
    walkthrough: "For [3,1,2], swap max 3 to the end and restore heap [2,1], then swap 2 into place. The result is [1,2,3]. Empty and single-element arrays need no swaps.",
    pitfalls: "The sift-down range excludes the sorted suffix. A heap itself is not a sorted array.",
    question: { title: "Sort", prompt: "Sort [4,1,3] ascending.", example: "Output: [1,3,4]", hint: "Repeatedly place the maximum at the end." },
    secondQuestion: { title: "Stability", prompt: "Is standard in-place heap sort generally stable?", example: "Output: no", hint: "Long-distance swaps can reorder equal keys." },
    links: [{ title: "Sort an Array", difficulty: "Medium", url: "https://leetcode.com/problems/sort-an-array/" }]
  },
  "w14-lesson-13": {
    overview: "Java PriorityQueue is a heap-backed queue ordered by a comparator or by the elements' natural ordering.",
    concepts: [
      "offer adds an element, peek reads the minimum, and poll removes it; peek and poll return null for an empty queue.",
      "A reverse-order comparator makes integers behave as a max-heap. Equal priorities do not guarantee insertion-order ties.",
      "Insertion and removal of the root take O(log n), peek is O(1), and iteration is not sorted."
    ],
    code: `java.util.PriorityQueue<Integer> q =
    new java.util.PriorityQueue<>(java.util.Comparator.reverseOrder());
q.offer(2); q.offer(7); q.offer(4);
System.out.println(q.poll()); // 7
System.out.println(q.peek()); // 4`,
    walkthrough: "With reverse order, 7 is removed first from [2,7,4], leaving 4 as the next highest. On an empty queue, poll returns null.",
    pitfalls: "Do not modify a queued object's priority field without removing and reinserting it. Iterating over a PriorityQueue is not a sorted traversal.",
    question: { title: "Max-heap", prompt: "Insert 1,5,3 into a reverse-order PriorityQueue and poll twice.", example: "Output: 5,3", hint: "The largest value has priority." },
    secondQuestion: { title: "Empty poll", prompt: "What does poll return on an empty PriorityQueue?", example: "Output: null", hint: "It does not throw for an empty queue." },
    links: [{ title: "Kth Largest Element in an Array", difficulty: "Medium", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/" }]
  },
  "w14-lesson-14": {
    overview: "A size-k min-heap keeps the k largest values seen so far; its root is the kth largest of those values.",
    concepts: [
      "Insert each value, and if the heap grows beyond k, remove its minimum. The discarded value cannot be among the current k largest.",
      "After processing n values, the root is the kth largest when 1≤k≤n. Duplicates count as separate positions unless stated otherwise.",
      "The algorithm takes O(n log k) time and O(k) space."
    ],
    code: `static int kthLargest(int[] a, int k) {
    if (k < 1 || k > a.length) throw new IllegalArgumentException("invalid k");
    java.util.PriorityQueue<Integer> heap = new java.util.PriorityQueue<>();
    for (int value : a) {
        heap.add(value);
        if (heap.size() > k) heap.remove();
    }
    return heap.peek();
}`,
    walkthrough: "For [3,1,5,4] and k=2, the heap retains 4 and 5, so its root 4 is second largest. For [2,2,1], the second largest is 2 when duplicates count.",
    pitfalls: "The kth largest is not necessarily the kth distinct value. Top-k frequency problems first count occurrences and then rank entries by frequency.",
    question: { title: "Second largest", prompt: "Find the second largest of [3,1,5,4].", example: "Output: 4", hint: "Keep the two largest values." },
    secondQuestion: { title: "Duplicates", prompt: "Find the second largest of [2,2,1], counting duplicate positions.", example: "Output: 2", hint: "The sorted order starts with 2,2." },
    links: [{ title: "Kth Largest Element in an Array", difficulty: "Medium", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/" }, { title: "Top K Frequent Elements", difficulty: "Medium", url: "https://leetcode.com/problems/top-k-frequent-elements/" }]
  },
  "w14-lesson-15": {
    overview: "A min-heap can merge k sorted linked lists by tracking their current smallest nodes.",
    concepts: [
      "Insert the head of every nonempty list. Repeatedly remove the smallest node, append it to the output, and insert its next node if present.",
      "The heap contains at most one candidate per input list, so its minimum is the next value overall.",
      "For N total nodes and k lists, time is O(N log(k+1)) and heap space is O(k). The example reuses nodes."
    ],
    code: `static Node mergeK(Node[] lists) {
    java.util.PriorityQueue<Node> heap =
        new java.util.PriorityQueue<>(java.util.Comparator.comparingInt(n -> n.value));
    for (Node head : lists) if (head != null) heap.add(head);
    Node dummy = new Node(0), tail = dummy;
    while (!heap.isEmpty()) {
        Node node = heap.remove();
        if (node.next != null) heap.add(node.next);
        tail.next = node;
        tail = node;
    }
    tail.next = null;
    return dummy.next;
} // Node has value and next; lists are sorted, disjoint and acyclic`,
    walkthrough: "Merge 1→4, 2→3 and an empty list: the heap chooses 1,2,3,4. If every list is empty, the result is null.",
    pitfalls: "The snippet assumes disjoint lists and rewires their nodes. Use copies if callers must retain the original lists.",
    question: { title: "Merge", prompt: "Merge 1→4 and 2→3.", example: "Output: 1→2→3→4", hint: "Choose the smallest current head." },
    secondQuestion: { title: "Empty lists", prompt: "What is the merge of two empty lists?", example: "Output: empty", hint: "The heap starts empty." },
    links: [{ title: "Merge k Sorted Lists", difficulty: "Hard", url: "https://leetcode.com/problems/merge-k-sorted-lists/" }]
  },
  "w14-lesson-16": {
    overview: "Two heaps maintain the median of a stream: a max-heap holds the lower half and a min-heap holds the upper half.",
    concepts: [
      "Keep all lower-half values no larger than all upper-half values. Rebalance so the lower heap has either the same size or one extra item.",
      "If sizes differ, the lower root is the median. If they match, average the two roots.",
      "Adding a value takes O(log n), reading the median O(1), and storage O(n). Widen before adding roots to avoid integer overflow."
    ],
    code: `static class MedianStream {
    private final java.util.PriorityQueue<Integer> lower =
        new java.util.PriorityQueue<>(java.util.Comparator.reverseOrder());
    private final java.util.PriorityQueue<Integer> upper = new java.util.PriorityQueue<>();
    void add(int x) {
        lower.add(x);
        upper.add(lower.remove());
        if (upper.size() > lower.size()) lower.add(upper.remove());
    }
    double median() {
        if (lower.isEmpty()) throw new java.util.NoSuchElementException("empty stream");
        return lower.size() > upper.size() ? lower.peek()
            : ((long) lower.peek() + upper.peek()) / 2.0;
    }
}`,
    walkthrough: "After adding 1 and 3, the roots are 1 and 3, so the median is 2. After adding 2, the lower heap has one extra item with root 2, so the median remains 2.",
    pitfalls: "An empty stream has no median. Add the two int roots as long before dividing by 2.0.",
    question: { title: "Even count", prompt: "Find the median of [1,3].", example: "Output: 2", hint: "Average the two middle values." },
    secondQuestion: { title: "Odd count", prompt: "Find the median of [1,3,2].", example: "Output: 2", hint: "Sort and take the middle value." },
    links: [{ title: "Find Median from Data Stream", difficulty: "Hard", url: "https://leetcode.com/problems/find-median-from-data-stream/" }]
  }
};
