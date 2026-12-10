import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldEighteenLessons: Record<string, Topic> = {
  "w18-lesson-1": {
    overview: "A trie stores strings as paths of characters, sharing common prefixes between words.",
    concepts: [
      "The root represents the empty prefix. Each edge represents a character; a terminal marker distinguishes a complete word from a prefix.",
      "Insert or search a word by following one edge per character. For a fixed alphabet, these operations take O(L) for word length L.",
      "A trie makes prefix queries natural but can use substantial memory for child references, especially with a large alphabet."
    ],
    code: `static class TrieNode {
    TrieNode[] next = new TrieNode[26];
    boolean word;
}
TrieNode root = new TrieNode();
root.next['c' - 'a'] = new TrieNode(); // prefix "c"`,
    walkthrough: "The words \"car\" and \"cat\" share the path c→a, then branch to r and t. The prefix \"ca\" exists even if it is not itself a stored word.",
    pitfalls: "A path existing does not prove a full word exists; check the terminal marker. This example assumes lowercase English letters.",
    question: { title: "Shared prefix", prompt: "What prefix do \"car\" and \"cat\" share?", example: "Output: ca", hint: "Read matching characters from the start." },
    secondQuestion: { title: "Word marker", prompt: "Does the path for \"ca\" imply that \"ca\" was inserted as a word?", example: "Output: no", hint: "It might only be a prefix." },
    links: [{ title: "Implement Trie (Prefix Tree)", difficulty: "Medium", url: "https://leetcode.com/problems/implement-trie-prefix-tree/" }]
  },
  "w18-lesson-2": {
    overview: "Trie insertion creates missing edges; search follows edges and checks the end marker. Deletion must preserve prefixes used by other words.",
    concepts: [
      "To insert a lowercase word, create a node for each missing character and mark the final node as a complete word.",
      "To search, follow each character; a missing edge means absent. At the end, require the terminal flag for an exact match.",
      "Deletion first clears the word flag; nodes may be removed only when they are not terminal and have no remaining children."
    ],
    code: `static class Trie {
    static class Node {
        Node[] next = new Node[26];
        boolean word;
    }
    private final Node root = new Node();

    private void validate(String s) {
        for (char c : s.toCharArray())
            if (c < 'a' || c > 'z')
                throw new IllegalArgumentException("lowercase only");
    }
    void insert(String s) {
        validate(s);
        Node node = root;
        for (char c : s.toCharArray()) {
            int i = c - 'a';
            if (node.next[i] == null) node.next[i] = new Node();
            node = node.next[i];
        }
        node.word = true;
    }
    private Node find(String s) {
        validate(s);
        Node node = root;
        for (char c : s.toCharArray()) {
            node = node.next[c - 'a'];
            if (node == null) return null;
        }
        return node;
    }
    boolean contains(String s) {
        Node node = find(s);
        return node != null && node.word;
    }
    boolean startsWith(String s) { return find(s) != null; }
    boolean delete(String s) {
        if (!contains(s)) return false;
        remove(root, s, 0);
        return true;
    }
    private boolean remove(Node node, String s, int pos) {
        if (pos == s.length()) node.word = false;
        else {
            int i = s.charAt(pos) - 'a';
            if (remove(node.next[i], s, pos + 1)) node.next[i] = null;
        }
        if (node.word) return false;
        for (Node child : node.next) if (child != null) return false;
        return true;
    }
}`,
    walkthrough: "Create a Trie, call insert(\"car\") and insert(\"cat\"), then delete(\"car\"). contains(\"car\") is false, but contains(\"cat\") remains true because its shared c→a path is kept. An inserted empty string marks the root terminal.",
    pitfalls: "This trie stores unique lowercase words, not duplicate counts. Recursive deletion uses O(L) call-stack space and preserves children needed by longer words.",
    question: { title: "Delete safely", prompt: "After inserting car and cat, can deleting car remove the shared ca path?", example: "Output: no", hint: "cat still needs it." },
    secondQuestion: { title: "Empty word", prompt: "Where is the terminal marker for an inserted empty string?", example: "Output: at the root", hint: "No edge is traversed." },
    links: [{ title: "Implement Trie (Prefix Tree)", difficulty: "Medium", url: "https://leetcode.com/problems/implement-trie-prefix-tree/" }]
  },
  "w18-lesson-3": {
    overview: "Prefix matching finds words that start with a given sequence of characters.",
    concepts: [
      "Walk the prefix through the trie. If an edge is missing, no stored word begins with that prefix.",
      "If the prefix path exists, explore descendants to enumerate matching words. A terminal marker along the path may itself represent a word.",
      "Checking a prefix takes O(L); enumeration additionally costs time proportional to the visited subtree and output."
    ],
    code: `static boolean startsWith(TrieNode root, String prefix) {
    TrieNode node = root;
    for (char c : prefix.toCharArray()) {
        int i = c - 'a';
        if (i < 0 || i >= 26) throw new IllegalArgumentException("lowercase only");
        if (node.next[i] == null) return false;
        node = node.next[i];
    }
    return true;
}`,
    walkthrough: "After inserting \"car\" and \"cat\", startsWith(\"ca\") is true and startsWith(\"dog\") is false. The empty prefix reaches the root; this implementation returns true even for an empty trie.",
    pitfalls: "Prefix existence and exact word existence are different. If the task defines empty-prefix behavior differently, handle it explicitly.",
    question: { title: "Prefix", prompt: "Is \"ca\" a prefix of \"cat\"?", example: "Output: yes", hint: "Compare from the first character." },
    secondQuestion: { title: "Not prefix", prompt: "Is \"at\" a prefix of \"cat\"?", example: "Output: no", hint: "It does not start at the beginning." },
    links: [{ title: "Implement Trie (Prefix Tree)", difficulty: "Medium", url: "https://leetcode.com/problems/implement-trie-prefix-tree/" }]
  },
  "w18-lesson-4": {
    overview: "A bitwise trie stores integers one bit at a time and can find a value that maximises XOR with a query.",
    concepts: [
      "At each bit from most significant to least, prefer the opposite bit because it sets that XOR bit to 1; take the same bit if no opposite branch exists.",
      "Earlier, more significant XOR bits outweigh all later bits for an unsigned comparison.",
      "For fixed-width integers, insertion and query each take O(bit width). Decide whether XOR results are compared as signed or unsigned."
    ],
    code: `static class XorTrie {
    static class Node { Node[] next = new Node[2]; }
    private final Node root = new Node();
    private boolean empty = true;

    void insert(int value) {
        Node node = root;
        for (int bit = 31; bit >= 0; bit--) {
            int b = (value >>> bit) & 1;
            if (node.next[b] == null) node.next[b] = new Node();
            node = node.next[b];
        }
        empty = false;
    }
    int maxUnsignedXor(int value) {
        if (empty) throw new IllegalStateException("empty trie");
        Node node = root;
        int answer = 0;
        for (int bit = 31; bit >= 0; bit--) {
            int b = (value >>> bit) & 1;
            int wanted = b ^ 1;
            if (node.next[wanted] != null) {
                answer |= 1 << bit;
                node = node.next[wanted];
            } else node = node.next[b];
        }
        return answer;
    }
} // Use Integer.toUnsignedString(result) to print the unsigned value.`,
    walkthrough: "Create an XorTrie, insert 2 and 4, then call maxUnsignedXor(5). XOR results are 7 and 1, so the method returns 7. It prefers opposite bits at each available higher position.",
    pitfalls: "The method maximises the XOR result as an unsigned 32-bit value. Its returned int can appear negative when printed as signed; use unsigned comparison or formatting.",
    question: { title: "XOR pair", prompt: "Compute 5 XOR 2.", example: "Output: 7", hint: "0101 XOR 0010 = 0111." },
    secondQuestion: { title: "Preferred bit", prompt: "For a query bit 0, which candidate bit sets the XOR bit to 1?", example: "Output: 1", hint: "XOR is 1 when bits differ." },
    links: [{ title: "Maximum XOR of Two Numbers in an Array", difficulty: "Medium", url: "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/" }]
  },
  "w18-lesson-5": {
    overview: "Bitwise operators work on the binary digits of integer values.",
    concepts: [
      "AND (&) keeps bits set in both operands; OR (|) sets bits present in either; XOR (^) sets bits that differ; NOT (~) flips bits.",
      "Left shift moves bits left, signed right shift extends the sign bit, and unsigned right shift fills high bits with zero.",
      "Java integers are fixed-width two's-complement values. Shift counts are masked, and overflowing shifts discard bits."
    ],
    code: `int a = 5, b = 3; // 0101 and 0011
System.out.println(a & b); // 1
System.out.println(a | b); // 7
System.out.println(a ^ b); // 6`,
    walkthrough: "5 AND 3 is 0001=1; OR is 0111=7; XOR is 0110=6. XORing a value with itself gives zero.",
    pitfalls: "Do not confuse bitwise & and | with short-circuit boolean && and ||. Negative ints have a set sign bit.",
    question: { title: "AND", prompt: "Compute 5 AND 3.", example: "Output: 1", hint: "Only the lowest bit is set in both." },
    secondQuestion: { title: "XOR", prompt: "Compute 5 XOR 5.", example: "Output: 0", hint: "Equal bits produce zero." },
    links: [{ title: "Single Number", difficulty: "Easy", url: "https://leetcode.com/problems/single-number/" }]
  },
  "w18-lesson-6": {
    overview: "A bitmask lets you set, clear, toggle or test individual bits in an integer.",
    concepts: [
      "Set bit i with x | (1 << i); clear it with x & ~(1 << i). Toggle it with x ^ (1 << i).",
      "Test bit i using (x & (1 << i)) != 0. Bit positions are zero-based from the least significant bit.",
      "For Java int masks, use positions 0 through 31 deliberately; use 1L << i for a long mask."
    ],
    code: `int x = 5; // 0101
int set = x | (1 << 1);       // 7
int clear = x & ~(1 << 2);    // 1
int toggle = x ^ (1 << 0);    // 4
boolean bit = (x & (1 << 2)) != 0; // true`,
    walkthrough: "Starting from 0101, setting bit 1 gives 0111, clearing bit 2 gives 0001, and toggling bit 0 gives 0100. Each operation above starts from the original x.",
    pitfalls: "Java masks shift distances; 1 << 32 is equivalent to 1 << 0. Parenthesise masks to make precedence clear.",
    question: { title: "Set bit", prompt: "Set bit 1 of 5 (0101).", example: "Output: 7", hint: "OR with 0010." },
    secondQuestion: { title: "Clear bit", prompt: "Clear bit 2 of 5.", example: "Output: 1", hint: "Remove the 4's bit." },
    links: [{ title: "Counting Bits", difficulty: "Easy", url: "https://leetcode.com/problems/counting-bits/" }]
  },
  "w18-lesson-7": {
    overview: "Brian Kernighan's algorithm counts set bits by repeatedly clearing the lowest set bit.",
    concepts: [
      "For a nonzero x, x & (x−1) removes its least significant 1 bit.",
      "Repeat until x becomes zero; the number of iterations equals the number of set bits in its fixed-width representation.",
      "The method works for negative Java ints too, treating all 32 bits as the representation."
    ],
    code: `static int bitCount(int x) {
    int count = 0;
    while (x != 0) {
        x &= x - 1;
        count++;
    }
    return count;
}`,
    walkthrough: "For 12 (1100), the first operation gives 8 (1000), then zero, so the count is 2. For zero, the loop never runs.",
    pitfalls: "Negative ints can contain many set bits because Java uses two's complement. The algorithm counts all 32 bits, not just a signless magnitude.",
    question: { title: "Count", prompt: "How many set bits are in 12 (1100)?", example: "Output: 2", hint: "Clear one set bit per iteration." },
    secondQuestion: { title: "Zero", prompt: "How many set bits are in 0?", example: "Output: 0", hint: "No iteration is needed." },
    links: [{ title: "Number of 1 Bits", difficulty: "Easy", url: "https://leetcode.com/problems/number-of-1-bits/" }]
  },
  "w18-lesson-8": {
    overview: "A bitmask represents a subset: bit i is 1 exactly when item i is selected.",
    concepts: [
      "For n items, masks 0 through 2^n−1 describe every subset. Test each bit to list the selected items.",
      "The empty mask represents the empty subset; a mask with all n bits set represents the full set.",
      "Enumeration needs O(n2^n) time if every mask scans all n bits. It is suitable only when n is small enough."
    ],
    code: `int n = 3;
for (int mask = 0; mask < (1 << n); mask++) {
    java.util.List<Integer> chosen = new java.util.ArrayList<>();
    for (int i = 0; i < n; i++) if ((mask & (1 << i)) != 0) chosen.add(i);
    System.out.println(chosen);
} // assumes 0 <= n < 31`,
    walkthrough: "For three items, mask 101 selects indices 0 and 2. Mask 000 selects none; there are eight masks in total.",
    pitfalls: "Exponential output grows quickly. The example uses int shifts and explicitly restricts n.",
    question: { title: "Interpret mask", prompt: "Which indices are selected by mask 101 for three items?", example: "Output: 0 and 2", hint: "Read set bits from right to left." },
    secondQuestion: { title: "Count masks", prompt: "How many subsets do 3 distinct items have?", example: "Output: 8", hint: "Each item has two choices." },
    links: [{ title: "Subsets", difficulty: "Medium", url: "https://leetcode.com/problems/subsets/" }]
  },
  "w18-lesson-9": {
    overview: "A segment tree stores summaries for ranges, supporting updates and range queries without scanning every element.",
    concepts: [
      "Each node represents a segment; its value combines summaries of its two children. Sum, minimum and maximum are common associative operations.",
      "A point update changes one leaf and recomputes ancestors. A range query combines only segments that cover the requested range.",
      "Building takes O(n), point update and range query O(log n), and the usual array representation uses O(n) space."
    ],
    code: `static class SegmentTree {
    private final int n;
    private final long[] tree;
    SegmentTree(long[] values) {
        n = values.length;
        tree = new long[2 * n];
        for (int i = 0; i < n; i++) tree[n + i] = values[i];
        for (int i = n - 1; i > 0; i--)
            tree[i] = tree[2 * i] + tree[2 * i + 1];
    }
    void set(int index, long value) {
        if (index < 0 || index >= n) throw new IndexOutOfBoundsException();
        int p = n + index;
        tree[p] = value;
        while (p > 1) {
            p /= 2;
            tree[p] = tree[2 * p] + tree[2 * p + 1];
        }
    }
    long sum(int left, int right) { // zero-based, [left, right)
        if (left < 0 || left > right || right > n)
            throw new IndexOutOfBoundsException();
        long result = 0;
        for (left += n, right += n; left < right; left /= 2, right /= 2) {
            if ((left & 1) == 1) result += tree[left++];
            if ((right & 1) == 1) result += tree[--right];
        }
        return result;
    }
}`,
    walkthrough: "Create a SegmentTree from [2,1,3,4]. sum(0,4) returns 10. After set(1,5), only the changed leaf's ancestors are updated and sum(0,4) returns 14. sum(1,3) returns 8.",
    pitfalls: "Ranges use an exclusive right endpoint. Empty ranges sum to zero. Long sums can still overflow if inputs are too large.",
    question: { title: "Combine", prompt: "What is the sum of child segments with sums 3 and 7?", example: "Output: 10", hint: "Add the summaries." },
    secondQuestion: { title: "Update", prompt: "What is the total of [2,5,3,4]?", example: "Output: 14", hint: "Add the four values." },
    links: [{ title: "Range Sum Query - Mutable", difficulty: "Medium", url: "https://leetcode.com/problems/range-sum-query-mutable/" }]
  },
  "w18-lesson-10": {
    overview: "Lazy propagation delays applying range updates to every descendant of a segment tree node.",
    concepts: [
      "For a range-add update covering a whole node, adjust its stored sum by delta×segment length and record delta as pending for its children.",
      "Before descending into children, push the pending update to them so their summaries become correct.",
      "Range addition and range sum can then both take O(log n) per operation. The lazy operation and summary must be combined consistently."
    ],
    code: `static class LazySumTree {
    private final int n;
    private final long[] tree, lazy;
    LazySumTree(long[] values) {
        if (values.length == 0) throw new IllegalArgumentException("empty array");
        n = values.length;
        tree = new long[4 * n];
        lazy = new long[4 * n];
        build(1, 0, n, values);
    }
    private void build(int p, int l, int r, long[] a) {
        if (r - l == 1) { tree[p] = a[l]; return; }
        int m = l + (r - l) / 2;
        build(2*p, l, m, a);
        build(2*p+1, m, r, a);
        tree[p] = tree[2*p] + tree[2*p+1];
    }
    private void apply(int p, int length, long delta) {
        tree[p] += delta * length;
        lazy[p] += delta;
    }
    private void push(int p, int l, int m, int r) {
        if (lazy[p] != 0) {
            apply(2*p, m-l, lazy[p]);
            apply(2*p+1, r-m, lazy[p]);
            lazy[p] = 0;
        }
    }
    private void check(int l, int r) {
        if (l < 0 || l > r || r > n) throw new IndexOutOfBoundsException();
    }
    void add(int l, int r, long delta) {
        check(l, r);
        add(1, 0, n, l, r, delta);
    }
    private void add(int p, int l, int r, int ql, int qr, long delta) {
        if (qr <= l || r <= ql) return;
        if (ql <= l && r <= qr) { apply(p, r-l, delta); return; }
        int m = l + (r-l)/2;
        push(p, l, m, r);
        add(2*p, l, m, ql, qr, delta);
        add(2*p+1, m, r, ql, qr, delta);
        tree[p] = tree[2*p] + tree[2*p+1];
    }
    long sum(int l, int r) {
        check(l, r);
        return sum(1, 0, n, l, r);
    }
    private long sum(int p, int l, int r, int ql, int qr) {
        if (qr <= l || r <= ql) return 0;
        if (ql <= l && r <= qr) return tree[p];
        int m = l + (r-l)/2;
        push(p, l, m, r);
        return sum(2*p, l, m, ql, qr) + sum(2*p+1, m, r, ql, qr);
    }
}`,
    walkthrough: "Create a LazySumTree from [1,2,3,4], then call add(0,4,3). sum(0,4) returns 22; sum(1,3) returns 11. The pending +3 is pushed to children only when a later operation needs them.",
    pitfalls: "Ranges are zero-based and half-open. This implementation requires a nonempty array; long multiplication and sums must remain in range.",
    question: { title: "Range add", prompt: "Add 2 to each of three values. How much does their total increase?", example: "Output: 6", hint: "Multiply delta by segment length." },
    secondQuestion: { title: "Pending change", prompt: "Why store a lazy marker?", example: "Output: to defer updating descendants until needed", hint: "The parent summary can be updated immediately." },
    links: [{ title: "Range Sum Query - Mutable", difficulty: "Medium", url: "https://leetcode.com/problems/range-sum-query-mutable/" }]
  },
  "w18-lesson-11": {
    overview: "A Fenwick tree, or binary indexed tree, maintains prefix sums under point updates.",
    concepts: [
      "Using one-based indices, i & -i gives the size of the block ending at i. A prefix query repeatedly subtracts this value.",
      "A point update adds delta at i and repeatedly advances by i & -i, updating every containing block.",
      "Both operations take O(log n), with O(n) storage. A range sum [l,r] is prefix(r)−prefix(l−1)."
    ],
    code: `static void add(long[] bit, int i, long delta) {
    if (i <= 0 || i >= bit.length) throw new IllegalArgumentException("index");
    for (; i < bit.length; i += i & -i) bit[i] += delta;
}
static long prefix(long[] bit, int i) {
    if (i < 0 || i >= bit.length) throw new IllegalArgumentException("index");
    long sum = 0;
    for (; i > 0; i -= i & -i) sum += bit[i];
    return sum;
}`,
    walkthrough: "For values [2,1,3], prefix(2)=3 and prefix(3)=6. The sum of one-based range [2,3] is 6−2=4.",
    pitfalls: "Index 0 cannot be used for updates: i & -i would be zero and the loop would never advance. The code checks indices explicitly.",
    question: { title: "Range sum", prompt: "For [2,1,3], find the sum of positions 2 through 3, one-based.", example: "Output: 4", hint: "Subtract prefix(1) from prefix(3)." },
    secondQuestion: { title: "Low bit", prompt: "What is 6 & -6?", example: "Output: 2", hint: "It isolates the lowest set bit." },
    links: [{ title: "Range Sum Query - Mutable", difficulty: "Medium", url: "https://leetcode.com/problems/range-sum-query-mutable/" }]
  },
  "w18-lesson-12": {
    overview: "A sparse table precomputes answers for power-of-two ranges, making static range-minimum queries fast.",
    concepts: [
      "Let table[k][i] be the minimum over 2^k values starting at i. Combine two adjacent halves from level k−1.",
      "For a range of length L, take k=floor(log2 L). Its minimum is the min of the two length-2^k blocks covering its ends.",
      "The blocks can overlap because min is idempotent. Preprocessing takes O(n log n), and each minimum query takes O(1)."
    ],
    code: `static class SparseMin {
    private final int[][] table;
    private final int[] log;
    SparseMin(int[] a) {
        if (a.length == 0) throw new IllegalArgumentException("empty array");
        log = new int[a.length + 1];
        for (int i = 2; i < log.length; i++) log[i] = log[i / 2] + 1;
        table = new int[log[a.length] + 1][a.length];
        System.arraycopy(a, 0, table[0], 0, a.length);
        for (int k = 1; k < table.length; k++) {
            int width = 1 << k, half = width / 2;
            for (int i = 0; i + width <= a.length; i++)
                table[k][i] = Math.min(table[k-1][i], table[k-1][i+half]);
        }
    }
    int min(int left, int right) { // nonempty [left, right)
        if (left < 0 || left >= right || right > table[0].length)
            throw new IndexOutOfBoundsException();
        int k = log[right - left], width = 1 << k;
        return Math.min(table[k][left], table[k][right - width]);
    }
}`,
    walkthrough: "Create SparseMin from [4,2,5,1]. min(0,4) returns 1, while min(0,3) returns 2. For the length-3 query, two length-2 blocks overlap, but taking min twice does not change the answer.",
    pitfalls: "Queries must be nonempty and use an exclusive right endpoint. Overlapping blocks work for min, not ordinary sum; updates require rebuilding.",
    question: { title: "Range minimum", prompt: "Find the minimum of [4,2,5].", example: "Output: 2", hint: "Compare the values." },
    secondQuestion: { title: "Overlap", prompt: "Why can overlapping blocks answer a minimum query?", example: "Output: min(x,x)=x", hint: "Repeated values do not change a minimum." },
    links: [{ title: "Range Sum Query - Immutable", difficulty: "Easy", url: "https://leetcode.com/problems/range-sum-query-immutable/" }]
  },
  "w18-lesson-13": {
    overview: "Square-root decomposition divides an array into blocks and stores a summary for each block.",
    concepts: [
      "Choose block size around √n. For a range query, scan partial blocks at both ends and use precomputed summaries for full blocks.",
      "For point updates and sum queries, update the value and its block sum. A query takes O(√n) with a suitable block size.",
      "This is simpler than some trees but may be slower. Different update/query types require different block summaries."
    ],
    code: `static class BlockSums {
    private final long[] values, sums;
    private final int blockSize;
    BlockSums(long[] input) {
        values = input.clone();
        blockSize = Math.max(1, (int) Math.sqrt(values.length));
        sums = new long[(values.length + blockSize - 1) / blockSize];
        for (int i = 0; i < values.length; i++) sums[i / blockSize] += values[i];
    }
    void set(int i, long value) {
        if (i < 0 || i >= values.length) throw new IndexOutOfBoundsException();
        sums[i / blockSize] += value - values[i];
        values[i] = value;
    }
    long sum(int left, int right) { // [left, right)
        if (left < 0 || left > right || right > values.length)
            throw new IndexOutOfBoundsException();
        long result = 0;
        while (left < right && left % blockSize != 0) result += values[left++];
        while (right - left >= blockSize) {
            result += sums[left / blockSize];
            left += blockSize;
        }
        while (left < right) result += values[left++];
        return result;
    }
}`,
    walkthrough: "Create BlockSums from [1,2,3,4,5,6]; its size-2 blocks have sums 3,7,11. sum(2,4) uses the middle block and returns 7. After set(2,8), the same query returns 12.",
    pitfalls: "Ranges are zero-based and half-open; empty ranges return zero. Use bounded values so long sums and update differences do not overflow.",
    question: { title: "Blocks", prompt: "With size 2, give block sums of [1,2,3,4].", example: "Output: [3,7]", hint: "Sum each pair." },
    secondQuestion: { title: "Point update", prompt: "If one value increases by 3, how does its block sum change?", example: "Output: increases by 3", hint: "Only that block contains the changed value." },
    links: [{ title: "Range Sum Query - Mutable", difficulty: "Medium", url: "https://leetcode.com/problems/range-sum-query-mutable/" }]
  },
  "w18-lesson-14": {
    overview: "Ordered sets keep unique keys sorted; multisets also track how many times each key occurs.",
    concepts: [
      "Java TreeSet supports sorted membership and operations such as floor and ceiling in O(log n). It stores unique keys.",
      "Java has no built-in TreeMultiset; a TreeMap from value to count can represent duplicates.",
      "When removing one occurrence, decrement the count and remove the key only when its count becomes zero."
    ],
    code: `java.util.TreeMap<Integer, Integer> counts = new java.util.TreeMap<>();
counts.merge(3, 1, Integer::sum);
counts.merge(3, 1, Integer::sum);
counts.merge(1, 1, Integer::sum);
System.out.println(counts.firstKey()); // 1
System.out.println(counts.get(3));    // 2`,
    walkthrough: "Adding 3 twice and 1 once produces counts {1:1,3:2}; the smallest key is 1. Removing one 3 should leave count 1.",
    pitfalls: "TreeSet alone drops duplicates. firstKey throws for an empty TreeMap, so check emptiness when necessary.",
    question: { title: "Counts", prompt: "What is the count of 3 after inserting 3 twice?", example: "Output: 2", hint: "A multiset records multiplicity." },
    secondQuestion: { title: "Minimum", prompt: "What is the smallest key among 1 and 3?", example: "Output: 1", hint: "TreeMap orders keys." },
    links: []
  },
  "w18-lesson-15": {
    overview: "A persistent data structure preserves access to earlier versions after an update.",
    concepts: [
      "Path copying creates new nodes only along the changed path and shares unchanged subtrees with older versions.",
      "In a persistent segment tree, a point update creates O(log n) new nodes while retaining the old root.",
      "Persistence uses extra memory for versions. Shared nodes must not be modified in place."
    ],
    code: `// Version 0: [1,2,3]; version 1 changes index 1 to 5.
int[] v0 = {1,2,3};
int[] v1 = v0.clone();
v1[1] = 5;
System.out.println(v0[1]); // 2
System.out.println(v1[1]); // 5`,
    walkthrough: "The example retains old value 2 in version 0 while version 1 has 5. A persistent tree achieves similar version semantics without cloning the entire array on each point update.",
    pitfalls: "The example uses a full array copy for clarity; it is not a persistent segment-tree implementation. Mutating shared tree nodes would corrupt older versions.",
    question: { title: "Old version", prompt: "After changing version 1, what does version 0 still store at index 1?", example: "Output: 2", hint: "Older versions remain accessible." },
    secondQuestion: { title: "Sharing", prompt: "Can unchanged immutable subtrees be shared between versions?", example: "Output: yes", hint: "They need not be copied." },
    links: []
  },
  "w18-lesson-16": {
    overview: "Skip lists use layered forward links for expected fast ordered search. Bloom filters compactly test possible membership.",
    concepts: [
      "A skip list uses randomly chosen levels; search moves right while possible and drops levels as needed. Expected search, insert and delete are O(log n).",
      "A Bloom filter sets several bit positions per item. If any queried bit is zero, the item is definitely absent; if all are set, it may be present.",
      "A Bloom filter can produce false positives, but not false negatives under its insertion/query assumptions. A standard Bloom filter cannot safely delete arbitrary items."
    ],
    code: `java.util.BitSet filter = new java.util.BitSet(8);
// Illustrative hash positions for one inserted item:
filter.set(2); filter.set(5);
boolean possiblyPresent = filter.get(2) && filter.get(5);
System.out.println(possiblyPresent); // true`,
    walkthrough: "After setting bits 2 and 5, a query using those positions is possibly present, but another item may have set the same bits. If a required bit is zero, the item was not inserted under the same hash rules.",
    pitfalls: "The snippet illustrates bits, not production hashing. Bloom filters do not identify which item set a bit, and skip-list worst-case search can be linear.",
    question: { title: "Bloom filter", prompt: "A queried bit is zero. Can the item have been inserted with the same hash functions?", example: "Output: no", hint: "Insertion would have set every required bit." },
    secondQuestion: { title: "False positive", prompt: "If all queried bits are one, is membership guaranteed?", example: "Output: no", hint: "Other items may have set those bits." },
    links: []
  }
};
