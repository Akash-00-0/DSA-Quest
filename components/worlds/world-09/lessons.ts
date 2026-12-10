import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldNineLessons: Record<string, Topic> = {
  "w9-lesson-1": {
    overview: "A linked-list node stores a value and a reference to another node. Connecting nodes makes a sequence that can grow without moving every existing value.",
    concepts: [
      "In Java, a reference identifies an object. A Node with value 4 and next pointing to a node containing 7 represents 4→7.",
      "The head reference identifies the first node; a null head means an empty list. A null next marks the end of an ordinary singly linked list.",
      "Each node is a separate object: there is no constant-time indexing like an array. The examples below use the Node definition in this topic."
    ],
    code: `static class Node {
    int value;
    Node next;
    Node(int value) { this.value = value; }
}
Node head = new Node(4);
head.next = new Node(7);
System.out.println(head.next.value); // 7`,
    walkthrough: "head points to the first node, whose value is 4. head.next points to the second node, whose value is 7; its next is initially null. An empty list is represented by head = null.",
    pitfalls: "Check for null before reading .value or .next. Changing a reference changes which node is reached; it does not copy the node.",
    question: { title: "Follow a reference", prompt: "For head→5→9→null, what is head.next.value?", example: "Output: 9", hint: "head.next refers to the second node." },
    secondQuestion: { title: "Empty list", prompt: "How is an empty list represented if head is a Node reference?", example: "Output: head is null", hint: "There is no first node." },
    links: [{ title: "Design Linked List", difficulty: "Medium", url: "https://leetcode.com/problems/design-linked-list/" }]
  },
  "w9-lesson-2": {
    overview: "A singly linked list points forward from one node to the next. Starting at the head, you can visit every node in order.",
    concepts: [
      "Appending a node needs a reference to the current tail. If only the head is stored, finding the tail costs O(n); maintaining a tail makes an individual append O(1).",
      "Prepending is O(1): point the new node at the old head, then change head. Remember that replacing the head must be visible to the caller.",
      "Unlike an array, finding position i takes O(i) time and each node needs an extra reference. Nodes need not occupy adjacent memory."
    ],
    code: `// Uses Node from the previous topic.
static Node prepend(Node head, int value) {
    Node node = new Node(value);
    node.next = head;
    return node;
}
Node head = null;
head = prepend(head, 2);
head = prepend(head, 1); // 1 → 2 → null`,
    walkthrough: "Starting from an empty list, prepend 2 to get 2→null. Prepending 1 links the new node to the old head, giving 1→2→null. The same operation works on an empty list.",
    pitfalls: "Assign the returned head: Java passes the reference value to the method, so changing only the local parameter does not replace the caller's head.",
    question: { title: "Prepend twice", prompt: "Starting with 3→4, prepend 2 and then 1.", example: "Output: 1→2→3→4", hint: "Each new node becomes the head." },
    secondQuestion: { title: "Random access", prompt: "With only a head reference, what is the worst-case time to reach index i?", example: "Output: O(i)", hint: "Follow links from the beginning." },
    links: [{ title: "Design Linked List", difficulty: "Medium", url: "https://leetcode.com/problems/design-linked-list/" }]
  },
  "w9-lesson-3": {
    overview: "Traversal walks along next references until null. Searching compares each visited value with the target.",
    concepts: [
      "Start at head, examine the current node, and move to current.next. Reaching null means every node in a finite, acyclic list has been considered.",
      "A linear search is O(n) time and O(1) auxiliary space. It can stop early when it finds the first matching value.",
      "Keep a separate traversal reference if you still need the original head after the scan. Duplicate values are allowed unless the task says otherwise."
    ],
    code: `// Returns the first zero-based index, or -1.
static int find(Node head, int target) {
    int index = 0;
    for (Node node = head; node != null; node = node.next) {
        if (node.value == target) return index;
        index++;
    }
    return -1;
}`,
    walkthrough: "Searching 4→7→4 for 4 returns 0 immediately. Searching the same list for 9 visits all three nodes and returns -1.",
    pitfalls: "This loop assumes the list has no cycle. Advancing head itself loses the local reference to the start unless it was saved.",
    question: { title: "Find the first match", prompt: "Find the first index of 8 in 3→8→8.", example: "Output: 1", hint: "Indices start at zero." },
    secondQuestion: { title: "Search an empty list", prompt: "What does find(null, 5) return?", example: "Output: -1", hint: "The loop does not execute." },
    links: [{ title: "Design Linked List", difficulty: "Medium", url: "https://leetcode.com/problems/design-linked-list/" }]
  },
  "w9-lesson-4": {
    overview: "Insertion and deletion change links. When the operation affects the first node, the head reference must also change.",
    concepts: [
      "To insert after a known node, set newNode.next to the old successor before linking the predecessor to newNode.",
      "To remove a node after a known predecessor, connect the predecessor directly to the removed node's successor. If the head is removed, return the next node as the new head.",
      "Changing known links is O(1), but finding a predecessor in a singly linked list can take O(n). A dummy node before the head simplifies head deletion."
    ],
    code: `// Delete the first occurrence; returns the possibly new head.
static Node deleteFirst(Node head, int value) {
    Node dummy = new Node(0);
    dummy.next = head;
    Node prev = dummy;
    while (prev.next != null && prev.next.value != value) prev = prev.next;
    if (prev.next != null) prev.next = prev.next.next;
    return dummy.next;
}`,
    walkthrough: "For 2→4→6, deleting 4 changes 2.next to 6. Deleting 2 instead changes dummy.next to 4, so the returned head is 4. A missing value leaves the list unchanged.",
    pitfalls: "Do not dereference prev.next before checking it is non-null. Reassign head from the method's return value.",
    question: { title: "Delete the head", prompt: "Remove the first 5 from 5→6→5.", example: "Output: 6→5", hint: "Return the former second node." },
    secondQuestion: { title: "Insert after a node", prompt: "Insert 9 after 2 in 2→3.", example: "Output: 2→9→3", hint: "Connect 9 to 3 before replacing 2's link." },
    links: [{ title: "Design Linked List", difficulty: "Medium", url: "https://leetcode.com/problems/design-linked-list/" }]
  },
  "w9-lesson-5": {
    overview: "Reversing a singly linked list changes each next reference to point toward the previous node.",
    concepts: [
      "Keep three references: previous, current, and next. Save current.next before changing it, or the remaining list becomes unreachable.",
      "Point current.next to previous, then advance previous and current. At the end, previous is the new head.",
      "Every node is visited once, so time is O(n) and auxiliary space is O(1). The operation modifies the original links."
    ],
    code: `static Node reverse(Node head) {
    Node previous = null, current = head;
    while (current != null) {
        Node next = current.next;
        current.next = previous;
        previous = current;
        current = next;
    }
    return previous;
}`,
    walkthrough: "For 1→2→3, first save 2 and reverse 1's link to null. Then reverse 2 and 3, giving 3→2→1→null. Reversing null returns null.",
    pitfalls: "Save next before overwriting current.next. Return and use the new head; the old head becomes the tail.",
    question: { title: "Reverse three nodes", prompt: "Reverse 4→5→6.", example: "Output: 6→5→4", hint: "Reverse each arrow one at a time." },
    secondQuestion: { title: "One node", prompt: "What is the result of reversing 7→null?", example: "Output: 7→null", hint: "There is no other node to move." },
    links: [{ title: "Reverse Linked List", difficulty: "Easy", url: "https://leetcode.com/problems/reverse-linked-list/" }]
  },
  "w9-lesson-6": {
    overview: "Fast and slow pointers find the middle of a finite linked list in one traversal.",
    concepts: [
      "Move slow one node and fast two nodes per iteration. When fast cannot advance two steps, slow is at the middle.",
      "With the loop shown, an even-length list returns the second of its two middle nodes. A different loop condition can select the first.",
      "The method uses O(n) time and O(1) auxiliary space. It returns null for an empty list."
    ],
    code: `static Node middle(Node head) {
    Node slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}`,
    walkthrough: "On 1→2→3→4→5, slow reaches 3 as fast reaches 5. On 1→2→3→4, slow ends at 3, the second middle.",
    pitfalls: "Check fast and fast.next before accessing fast.next.next. The algorithm assumes no cycle.",
    question: { title: "Odd length", prompt: "Find the middle of 2→4→6.", example: "Output: 4", hint: "One node remains on either side." },
    secondQuestion: { title: "Even length", prompt: "Using the displayed method, find the middle of 1→2→3→4.", example: "Output: 3", hint: "This version selects the second middle." },
    links: [{ title: "Middle of the Linked List", difficulty: "Easy", url: "https://leetcode.com/problems/middle-of-the-linked-list/" }]
  },
  "w9-lesson-7": {
    overview: "A fixed gap between two pointers can locate a node counted from the end without first calculating the list length.",
    concepts: [
      "For deletion of the nth node from the end, add a dummy before the head and advance fast n nodes from the dummy.",
      "Move fast and slow together until fast is at the last node. Slow is then just before the node to delete, including when that node is the head.",
      "The scan takes O(n) time and O(1) auxiliary space. The example rejects n ≤ 0 or n larger than the list length."
    ],
    code: `static Node removeNthFromEnd(Node head, int n) {
    if (n <= 0) throw new IllegalArgumentException("n must be positive");
    Node dummy = new Node(0);
    dummy.next = head;
    Node fast = dummy, slow = dummy;
    for (int i = 0; i < n; i++) {
        fast = fast.next;
        if (fast == null) throw new IllegalArgumentException("n exceeds list length");
    }
    while (fast.next != null) {
        fast = fast.next;
        slow = slow.next;
    }
    slow.next = slow.next.next;
    return dummy.next;
}`,
    walkthrough: "For 1→2→3→4 and n=2, the node to remove is 3, giving 1→2→4. If n=4, slow remains at the dummy and deletion returns 2 as the new head.",
    pitfalls: "The nth node from the end uses one-based n. Without a dummy, deleting the head requires a separate case.",
    question: { title: "Remove from end", prompt: "Remove the second node from the end of 1→2→3.", example: "Output: 1→3", hint: "Count 3 as first, then 2 as second." },
    secondQuestion: { title: "Remove only node", prompt: "Remove the first node from the end of 8.", example: "Output: empty list", hint: "The only node is also the head." },
    links: [{ title: "Remove Nth Node From End of List", difficulty: "Medium", url: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" }]
  },
  "w9-lesson-8": {
    overview: "A cycle exists when following next references eventually revisits the same node instead of reaching null.",
    concepts: [
      "A set of visited node references detects the first repeated node. Check identity, not just stored values: two different nodes may contain equal values.",
      "A hash set uses O(n) expected time and O(n) space for n distinct visited nodes. Floyd's two-pointer method reduces auxiliary space to O(1).",
      "A self-loop is a cycle of length one. Empty and single-node lists without a self-loop have no cycle."
    ],
    code: `static boolean hasCycle(Node head) {
    java.util.Set<Node> visited = new java.util.HashSet<>();
    for (Node node = head; node != null; node = node.next) {
        if (!visited.add(node)) return true;
    }
    return false;
} // Node uses Object's identity-based equals and hashCode`,
    walkthrough: "In 1→2→3→2, the second visit to the actual node 2 is rejected by the set, so a cycle exists. In 1→1→null, the equal values belong to different nodes and there is no cycle.",
    pitfalls: "If Node overrides equals/hashCode by value, use an identity-based set instead. A normal traversal without cycle detection may never terminate.",
    question: { title: "Repeated values", prompt: "Does 1→1→null necessarily contain a cycle?", example: "Output: no", hint: "Equal values do not imply the same node." },
    secondQuestion: { title: "Self reference", prompt: "A node's next points to itself. Is there a cycle?", example: "Output: yes", hint: "Following next returns to the same object." },
    links: [{ title: "Linked List Cycle", difficulty: "Easy", url: "https://leetcode.com/problems/linked-list-cycle/" }]
  },
  "w9-lesson-9": {
    overview: "Floyd's cycle algorithm uses slow and fast pointers to detect a cycle and, if one exists, locate its entry.",
    concepts: [
      "Advance slow by one link and fast by two. If fast reaches null there is no cycle; a meeting proves both pointers are in the cycle.",
      "After a meeting, reset one pointer to head. Move both one step at a time; their next meeting is the cycle entry.",
      "If the distance from head to entry is a and the distance from entry to the first meeting is b, the speed difference implies a+b is a multiple of the cycle length. Thus walking a more steps from the meeting reaches the entry."
    ],
    code: `static Node cycleEntry(Node head) {
    Node slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) {
            Node fromHead = head;
            while (fromHead != slow) {
                fromHead = fromHead.next;
                slow = slow.next;
            }
            return fromHead;
        }
    }
    return null;
}`,
    walkthrough: "For 1→2→3→4→2, the pointers first meet inside the loop. Reset one to 1 and move both equally; they meet at node 2, the entry. A list ending at null returns null.",
    pitfalls: "The first meeting is not necessarily the entry. Compare node references with == and check null before advancing fast.",
    question: { title: "Find the entry", prompt: "In A→B→C→B, which node is the cycle entry?", example: "Output: B", hint: "It is the first node reached twice when following links from A." },
    secondQuestion: { title: "No loop", prompt: "What does cycleEntry return for A→B→null?", example: "Output: null", hint: "Fast eventually reaches the end." },
    links: [{ title: "Linked List Cycle", difficulty: "Easy", url: "https://leetcode.com/problems/linked-list-cycle/" }, { title: "Linked List Cycle II", difficulty: "Medium", url: "https://leetcode.com/problems/linked-list-cycle-ii/" }]
  },
  "w9-lesson-10": {
    overview: "Merging two sorted linked lists builds one sorted list by repeatedly choosing the smaller current node.",
    concepts: [
      "Use a dummy head and a tail reference. Link the smaller current node after tail, then advance that list and tail.",
      "When one list ends, attach the remaining suffix from the other list. The suffix is already sorted.",
      "The scan takes O(m+n) time and O(1) auxiliary space when reusing nodes. The example changes the input links."
    ],
    code: `static Node merge(Node a, Node b) {
    Node dummy = new Node(0), tail = dummy;
    while (a != null && b != null) {
        if (a.value <= b.value) {
            tail.next = a;
            a = a.next;
        } else {
            tail.next = b;
            b = b.next;
        }
        tail = tail.next;
    }
    tail.next = a != null ? a : b;
    return dummy.next;
} // assumes separate, acyclic lists sorted ascending`,
    walkthrough: "Merge 1→4 and 2→3 by choosing 1, then 2, then 3; attach the remaining 4. Merging an empty list with 2→5 returns 2→5.",
    pitfalls: "The input lists must be sorted and not share nodes for this in-place version. Use new nodes if the original lists must remain unchanged.",
    question: { title: "Merge values", prompt: "Merge 1→3 and 2→4.", example: "Output: 1→2→3→4", hint: "Choose the smaller front value each time." },
    secondQuestion: { title: "One empty list", prompt: "Merge empty and 2→2.", example: "Output: 2→2", hint: "Attach the remaining suffix." },
    links: [{ title: "Merge Two Sorted Lists", difficulty: "Easy", url: "https://leetcode.com/problems/merge-two-sorted-lists/" }]
  },
  "w9-lesson-11": {
    overview: "Intersection means two lists share the very same node, not merely an equal value. A palindrome list reads the same forward and backward.",
    concepts: [
      "To find an intersection in two acyclic lists, walk one pointer from each head. When a pointer reaches null, redirect it to the other head.",
      "Both pointers traverse the same combined distance, so they meet at the shared node or at null if the lists are disjoint. This takes O(m+n) time and O(1) space.",
      "For palindrome checking, find the middle, reverse the second half, compare corresponding values, then reverse that half again if the list must be restored."
    ],
    code: `static Node intersection(Node a, Node b) {
    Node p = a, q = b;
    while (p != q) {
        p = p == null ? b : p.next;
        q = q == null ? a : q.next;
    }
    return p;
} // assumes both lists are acyclic`,
    walkthrough: "If A is 1→3→7 and B is 2→7, with the same actual node 7 shared, the pointers meet at that node. Separate nodes both containing 7 are not an intersection. The values 1→2→1 form a palindrome.",
    pitfalls: "Use reference identity (==) for intersection, but compare values for palindrome checking. The two-pointer intersection method assumes acyclic lists.",
    question: { title: "Shared node", prompt: "Two lists join at the same node C and share the remaining suffix. What is their first intersection?", example: "Output: C", hint: "The node object, not just its value, must be shared." },
    secondQuestion: { title: "Palindrome", prompt: "Is 1→2→2→1 a palindrome?", example: "Output: yes", hint: "Compare values from both ends." },
    links: [{ title: "Intersection of Two Linked Lists", difficulty: "Easy", url: "https://leetcode.com/problems/intersection-of-two-linked-lists/" }, { title: "Palindrome Linked List", difficulty: "Easy", url: "https://leetcode.com/problems/palindrome-linked-list/" }]
  },
  "w9-lesson-12": {
    overview: "Reversing nodes in groups of k reverses each complete block while leaving a final shorter block unchanged.",
    concepts: [
      "Use a dummy before the head. Before changing links, check that k nodes exist after the previous group; if not, stop.",
      "Save the node after the group. Reverse the group's links so its old first node points to that saved successor, then connect the previous group to the new first node.",
      "Each node is processed a constant number of times: O(n) time and O(1) auxiliary space. k must be positive."
    ],
    code: `static Node reverseGroups(Node head, int k) {
    if (k <= 0) throw new IllegalArgumentException("k must be positive");
    Node dummy = new Node(0);
    dummy.next = head;
    Node before = dummy;
    while (true) {
        Node last = before;
        for (int i = 0; i < k && last != null; i++) last = last.next;
        if (last == null) break;
        Node after = last.next, previous = after, current = before.next;
        while (current != after) {
            Node next = current.next;
            current.next = previous;
            previous = current;
            current = next;
        }
        Node oldFirst = before.next;
        before.next = last;
        before = oldFirst;
    }
    return dummy.next;
}`,
    walkthrough: "For 1→2→3→4→5 and k=2, reverse [1,2] and [3,4], giving 2→1→4→3→5. The final node stays in place. With k=1, all nodes remain in their original order.",
    pitfalls: "Check the whole group exists before reversing. This example changes links, not node values, and leaves incomplete groups untouched.",
    question: { title: "Pairs", prompt: "Reverse 1→2→3→4→5 in groups of two.", example: "Output: 2→1→4→3→5", hint: "Leave the final group of one unchanged." },
    secondQuestion: { title: "Short list", prompt: "Reverse 1→2 in groups of three.", example: "Output: 1→2", hint: "There is no complete group." },
    links: [{ title: "Reverse Nodes in k-Group", difficulty: "Hard", url: "https://leetcode.com/problems/reverse-nodes-in-k-group/" }]
  },
  "w9-lesson-13": {
    overview: "Flattening a multilevel doubly linked list turns child lists into one linear doubly linked list, visiting each child before the original next node.",
    concepts: [
      "A node may have prev, next and child references. For depth-first flattening, put the child chain immediately after its parent, then continue with the saved next chain.",
      "A stack records deferred next nodes. When a child exists, push the current next before following the child; clear child after using it.",
      "Every node is visited once, so time is O(n). The explicit stack can hold O(n) deferred nodes in the worst case."
    ],
    code: `// DNode has int value and DNode prev, next, child.
static DNode flatten(DNode head) {
    if (head == null) return null;
    java.util.Deque<DNode> pending = new java.util.ArrayDeque<>();
    DNode current = head;
    while (current != null) {
        if (current.child != null) {
            if (current.next != null) pending.push(current.next);
            current.next = current.child;
            current.child.prev = current;
            current.child = null;
        } else if (current.next == null && !pending.isEmpty()) {
            current.next = pending.pop();
            current.next.prev = current;
        }
        current = current.next;
    }
    return head;
} // assumes a well-formed acyclic multilevel list`,
    walkthrough: "If 1→2→3 and node 2 has child 4→5, save 3, visit the child and reconnect it afterward: 1↔2↔4↔5↔3. If there are no children, the original order stays unchanged.",
    pitfalls: "Update both next and prev and clear each child reference. This depth-first order is specific to the stated multilevel-list definition.",
    question: { title: "Flatten a child", prompt: "In 1→2→3, node 2 has child 4. Give depth-first order.", example: "Output: 1,2,4,3", hint: "Visit the child before the saved next node." },
    secondQuestion: { title: "No children", prompt: "Flatten 1→2 with no child references.", example: "Output: 1→2", hint: "There is nothing to splice in." },
    links: [{ title: "Flatten a Multilevel Doubly Linked List", difficulty: "Medium", url: "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/" }]
  },
  "w9-lesson-14": {
    overview: "An LRU cache holds a limited number of entries and evicts the least recently used entry when a new one exceeds capacity.",
    concepts: [
      "A hash map locates entries by key; a doubly linked list keeps them ordered by recent use. Reads and updates move an entry to the most-recent end.",
      "When inserting beyond capacity, remove the least-recent entry from both the list and the map. With a good hash distribution, operations are expected O(1).",
      "Java's LinkedHashMap can maintain access order for this use case. Decide whether unsuccessful lookups and updates count as access; its access-order rules are documented by Java."
    ],
    code: `static class Lru extends java.util.LinkedHashMap<Integer, Integer> {
    private final int capacity;
    Lru(int capacity) {
        super(16, 0.75f, true);
        if (capacity < 0) throw new IllegalArgumentException("negative capacity");
        this.capacity = capacity;
    }
    @Override protected boolean removeEldestEntry(
            java.util.Map.Entry<Integer, Integer> eldest) {
        return size() > capacity;
    }
}
Lru cache = new Lru(2);
cache.put(1, 10); cache.put(2, 20); cache.get(1);
cache.put(3, 30); // key 2 is evicted`,
    walkthrough: "After inserting 1 and 2, reading 1 makes it more recent than 2. Inserting 3 evicts 2. A cache of capacity zero immediately evicts every inserted entry.",
    pitfalls: "Access-order iteration can change after get; LinkedHashMap is not automatically thread-safe. A missing key returns null in this example, so account for nullable values.",
    question: { title: "Eviction", prompt: "Capacity 2: put A, put B, get A, put C. Which key is evicted?", example: "Output: B", hint: "Reading A makes it most recent." },
    secondQuestion: { title: "Zero capacity", prompt: "What remains after inserting one key into a capacity-0 cache?", example: "Output: no entries", hint: "The cache cannot hold any items." },
    links: [{ title: "LRU Cache", difficulty: "Medium", url: "https://leetcode.com/problems/lru-cache/" }]
  }
};
