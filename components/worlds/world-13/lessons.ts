import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldThirteenLessons: Record<string, Topic> = {
  "w13-lesson-1": {
    overview: "A tree is a connected, acyclic structure of nodes. In a rooted tree, every non-root node has one parent and may have children.",
    concepts: [
      "The root is the starting node; a leaf has no children. A node's ancestors lie on the path from the root to it, and its descendants lie below it.",
      "Depth is commonly measured in edges from the root, so the root has depth 0. Height may be measured in edges or nodes; state the convention.",
      "A tree with n nodes has n−1 edges when n>0. A subtree consists of a node and all its descendants."
    ],
    code: `// Tree:      1
//           / \\
//          2   3
//         /
//        4
int nodeCount = 4;
int edgeCount = nodeCount - 1; // 3
// Depth of 4 is 2 edges; its parent is 2.`,
    walkthrough: "In this tree 1 is the root, 2 and 3 are its children, and 3 and 4 are leaves. The path 1→2→4 contains two edges, so node 4 has depth 2.",
    pitfalls: "Depth and height are sometimes counted in nodes rather than edges. A tree has no cycles; repeated references to the same node are not a normal tree.",
    question: { title: "Count edges", prompt: "How many edges does a tree with 6 nodes have?", example: "Output: 5", hint: "A nonempty tree has one fewer edge than nodes." },
    secondQuestion: { title: "Identify a leaf", prompt: "In 1 with children 2 and 3, which nodes are leaves?", example: "Output: 2 and 3", hint: "A leaf has no children." },
    links: [{ title: "Maximum Depth of Binary Tree", difficulty: "Easy", url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" }]
  },
  "w13-lesson-2": {
    overview: "A binary tree has at most two children per node, called left and right. Different shape constraints define special binary-tree families.",
    concepts: [
      "A full binary tree has either zero or two children at every node. A perfect binary tree is full and has all leaves at the same depth.",
      "A complete binary tree fills every level except possibly the last, and fills the last from left to right. Completeness is not the same as fullness.",
      "A skewed tree can have height O(n), whereas a balanced tree has logarithmic height under an appropriate balance definition."
    ],
    code: `// Complete but not full:
//     1
//    / \\
//   2   3
//  /
// 4
// Last level is filled from the left.`,
    walkthrough: "The four-node example is complete because node 4 occupies the leftmost position on the final level. It is not full because node 2 has exactly one child. A single node is both full and perfect.",
    pitfalls: "A binary tree is not automatically a binary search tree: left and right values need not be ordered.",
    question: { title: "Full tree", prompt: "Is a tree where the root has exactly one child full?", example: "Output: no", hint: "Every node must have zero or two children." },
    secondQuestion: { title: "Perfect tree", prompt: "Is a single-node binary tree perfect?", example: "Output: yes", hint: "Its only node is a leaf at the same depth as itself." },
    links: [{ title: "Symmetric Tree", difficulty: "Easy", url: "https://leetcode.com/problems/symmetric-tree/" }]
  },
  "w13-lesson-3": {
    overview: "A Java binary-tree node usually stores a value and references to its left and right children.",
    concepts: [
      "A null reference represents a missing child. An empty tree has a null root.",
      "Starting from the root, recursive methods can process each child's subtree independently.",
      "The lessons in this world use this Node class; each node should have at most one parent in an ordinary tree."
    ],
    code: `static class Node {
    int value;
    Node left, right;
    Node(int value) { this.value = value; }
}
Node root = new Node(1);
root.left = new Node(2);
root.right = new Node(3);
System.out.println(root.left.value); // 2`,
    walkthrough: "The root holds 1, its left child holds 2 and its right child holds 3. Both children initially have null left and right references.",
    pitfalls: "Check a child reference for null before reading its value. This representation alone does not enforce search-tree ordering.",
    question: { title: "Access a child", prompt: "For root 1 with left child 2, what is root.left.value?", example: "Output: 2", hint: "Follow the left reference." },
    secondQuestion: { title: "Empty tree", prompt: "How can an empty binary tree be represented?", example: "Output: root is null", hint: "There is no first node." },
    links: [{ title: "Same Tree", difficulty: "Easy", url: "https://leetcode.com/problems/same-tree/" }]
  },
  "w13-lesson-4": {
    overview: "Depth-first traversals visit the root and its subtrees in different orders.",
    concepts: [
      "Preorder visits root, left, right. Inorder visits left, root, right. Postorder visits left, right, root.",
      "Recursion naturally follows these rules: process the current node before, between or after the two recursive calls.",
      "Each traversal takes O(n) time and O(h) call-stack space for n nodes and height h. A skewed tree can have h=O(n)."
    ],
    code: `static void inorder(Node node, java.util.List<Integer> out) {
    if (node == null) return;
    inorder(node.left, out);
    out.add(node.value);
    inorder(node.right, out);
}`,
    walkthrough: "For root 1 with left child 2 and right child 3, preorder is [1,2,3], inorder is [2,1,3], and postorder is [2,3,1]. An empty tree produces an empty traversal.",
    pitfalls: "Inorder produces sorted values only for a valid binary search tree, not for every binary tree.",
    question: { title: "Preorder", prompt: "Give preorder for root 1 with children 2 and 3.", example: "Output: [1,2,3]", hint: "Visit root before both children." },
    secondQuestion: { title: "Postorder", prompt: "Give postorder for root 1 with children 2 and 3.", example: "Output: [2,3,1]", hint: "Visit root after both children." },
    links: [{ title: "Binary Tree Inorder Traversal", difficulty: "Easy", url: "https://leetcode.com/problems/binary-tree-inorder-traversal/" }, { title: "Binary Tree Preorder Traversal", difficulty: "Easy", url: "https://leetcode.com/problems/binary-tree-preorder-traversal/" }]
  },
  "w13-lesson-5": {
    overview: "Level-order traversal visits a tree one depth at a time, usually from left to right.",
    concepts: [
      "Use a queue. Start with the root; remove a node, process it, then enqueue its non-null children.",
      "To separate levels, capture the queue size at the start of each level and process exactly that many nodes before starting the next.",
      "Each node enters and leaves the queue once: O(n) time. The queue can hold O(w) nodes, where w is the maximum width."
    ],
    code: `static java.util.List<java.util.List<Integer>> levels(Node root) {
    java.util.List<java.util.List<Integer>> result = new java.util.ArrayList<>();
    if (root == null) return result;
    java.util.Queue<Node> queue = new java.util.ArrayDeque<>();
    queue.add(root);
    while (!queue.isEmpty()) {
        int size = queue.size();
        java.util.List<Integer> level = new java.util.ArrayList<>();
        for (int i = 0; i < size; i++) {
            Node node = queue.remove();
            level.add(node.value);
            if (node.left != null) queue.add(node.left);
            if (node.right != null) queue.add(node.right);
        }
        result.add(level);
    }
    return result;
}`,
    walkthrough: "For root 1 with children 2 and 3, the first queue batch gives [1], then the next gives [2,3]. An empty root returns [].",
    pitfalls: "Do not let children added during a level extend the current batch. ArrayDeque does not allow null elements.",
    question: { title: "Two levels", prompt: "Give levels for root 1 with children 2 and 3.", example: "Output: [[1],[2,3]]", hint: "Group nodes by depth." },
    secondQuestion: { title: "Empty tree", prompt: "What levels does an empty tree have?", example: "Output: []", hint: "There is no root to enqueue." },
    links: [{ title: "Binary Tree Level Order Traversal", difficulty: "Medium", url: "https://leetcode.com/problems/binary-tree-level-order-traversal/" }]
  },
  "w13-lesson-6": {
    overview: "Depth measures distance from the root; height measures distance down to a leaf. Diameter is the longest path between any two nodes.",
    concepts: [
      "This lesson counts height in nodes: null has height 0, and a leaf has height 1. Its depth from the root is counted in edges.",
      "A path passing through a node can use the deepest left branch and deepest right branch. Their heights in nodes sum to that path's length in edges.",
      "Compute each subtree height once while updating a maximum diameter. This takes O(n) time and O(h) recursion space."
    ],
    code: `static int height(Node node, int[] diameter) {
    if (node == null) return 0;
    int left = height(node.left, diameter);
    int right = height(node.right, diameter);
    diameter[0] = Math.max(diameter[0], left + right);
    return 1 + Math.max(left, right);
}
// int[] diameter = {0}; height(root, diameter);
// diameter[0] is measured in edges.`,
    walkthrough: "For root 1 with leaf children 2 and 3, each child has height 1, so the path 2→1→3 has diameter 2 edges. A single node has diameter 0.",
    pitfalls: "The longest path need not pass through the root. Do not mix node-count and edge-count height conventions.",
    question: { title: "Diameter", prompt: "Find the diameter in edges of root 1 with two leaf children.", example: "Output: 2", hint: "The path goes from one leaf through the root to the other." },
    secondQuestion: { title: "Single node", prompt: "What is the diameter in edges of a single-node tree?", example: "Output: 0", hint: "The longest path uses no edges." },
    links: [{ title: "Maximum Depth of Binary Tree", difficulty: "Easy", url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" }, { title: "Diameter of Binary Tree", difficulty: "Easy", url: "https://leetcode.com/problems/diameter-of-binary-tree/" }]
  },
  "w13-lesson-7": {
    overview: "A root-to-leaf path sum adds node values along a path from the root to a leaf.",
    concepts: [
      "Subtract each visited value from the remaining target. At a leaf, check whether its value equals the remaining target.",
      "A node with one missing child is not a leaf; a missing child cannot by itself complete a path.",
      "Negative values are allowed in the example, so do not stop merely because a partial sum exceeds the target."
    ],
    code: `static boolean hasPathSum(Node node, long target) {
    if (node == null) return false;
    if (node.left == null && node.right == null) return node.value == target;
    long remaining = target - node.value;
    return hasPathSum(node.left, remaining) || hasPathSum(node.right, remaining);
}`,
    walkthrough: "For root 5 with left leaf 4 and right leaf 2, target 9 succeeds via 5→4, while target 5 fails because the root is not a leaf. An empty tree has no root-to-leaf path.",
    pitfalls: "Only a leaf can finish the path. Long arithmetic reduces overflow risk compared with int, though any finite type has limits.",
    question: { title: "Find a path", prompt: "Root 3 has leaves 2 and 4. Is there a root-to-leaf sum of 7?", example: "Output: yes, 3→4", hint: "Add the values along each path." },
    secondQuestion: { title: "Not a leaf", prompt: "Root 3 has a child 2. Does target 3 match a root-to-leaf path?", example: "Output: no", hint: "The root is not a leaf." },
    links: [{ title: "Path Sum", difficulty: "Easy", url: "https://leetcode.com/problems/path-sum/" }, { title: "Path Sum II", difficulty: "Medium", url: "https://leetcode.com/problems/path-sum-ii/" }]
  },
  "w13-lesson-8": {
    overview: "The lowest common ancestor (LCA) of two nodes is their deepest shared ancestor. A node may be an ancestor of itself.",
    concepts: [
      "Search both subtrees. If the two target nodes are found on opposite sides, the current node is their LCA.",
      "If the current node is one target, it is returned upward: it is the LCA when the other target is below it.",
      "A single traversal takes O(n) time and O(h) stack space. The method below assumes both distinct target nodes exist in the tree."
    ],
    code: `static Node lca(Node root, Node p, Node q) {
    if (root == null || root == p || root == q) return root;
    Node left = lca(root.left, p, q);
    Node right = lca(root.right, p, q);
    if (left != null && right != null) return root;
    return left != null ? left : right;
} // p and q are present in the tree`,
    walkthrough: "For root 1 with children 2 and 3, the LCA of 2 and 3 is 1. The LCA of 1 and 2 is 1 because a node is its own ancestor.",
    pitfalls: "Compare node identity, not only values. If a target may be absent, add separate presence checks; this method alone does not report that case.",
    question: { title: "Opposite sides", prompt: "Root 1 has children 2 and 3. What is LCA(2,3)?", example: "Output: node 1", hint: "Their shared path begins at the root." },
    secondQuestion: { title: "Ancestor target", prompt: "What is LCA(1,2) in the same tree?", example: "Output: node 1", hint: "A node may be its own ancestor." },
    links: [{ title: "Lowest Common Ancestor of a Binary Tree", difficulty: "Medium", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" }]
  },
  "w13-lesson-9": {
    overview: "Boundary traversal visits the outside of a binary tree, usually anticlockwise: root, left boundary, leaves, then right boundary in reverse.",
    concepts: [
      "The left boundary follows left children when available, otherwise right children; the right boundary mirrors this rule.",
      "Add leaves from left to right separately, but exclude them from boundary lists to avoid duplicates. Add the right boundary bottom-up.",
      "Handle a root that is itself a leaf once. The full traversal can visit every node, taking O(n) time."
    ],
    code: `static void leaves(Node node, java.util.List<Integer> out) {
    if (node == null) return;
    if (node.left == null && node.right == null) {
        out.add(node.value);
        return;
    }
    leaves(node.left, out);
    leaves(node.right, out);
} // Collects the leaf portion of a boundary traversal.`,
    walkthrough: "For root 1 with children 2 and 3, both children are leaves, giving boundary [1,2,3]. For a single node [1], add the root only once.",
    pitfalls: "This helper collects leaves only; full boundary traversal must separately add non-leaf left and reversed right boundaries without duplicates. Conventions may differ.",
    question: { title: "Three nodes", prompt: "Give anticlockwise boundary order for root 1 with leaf children 2 and 3.", example: "Output: [1,2,3]", hint: "Visit root, then leaves from left to right." },
    secondQuestion: { title: "Single node", prompt: "What is the boundary of a single-node tree 7?", example: "Output: [7]", hint: "Do not add the root twice." },
    links: []
  },
  "w13-lesson-10": {
    overview: "Vertical, top and bottom views group nodes by their horizontal position relative to the root.",
    concepts: [
      "Assign the root column 0; a left child has column−1 and a right child column+1. Traversal tracks both column and depth.",
      "A top view chooses a shallowest node in each column; a bottom view chooses a deepest one. Ties at the same depth require an explicit policy.",
      "Vertical-order problems may additionally sort by row and value, so read the requested tie rules instead of assuming every definition is identical."
    ],
    code: `// Root 1 is column 0; its children 2 and 3 are columns -1 and 1.
java.util.TreeMap<Integer, Integer> top = new java.util.TreeMap<>();
// In breadth-first order, record the first node seen in each column:
top.putIfAbsent(0, 1);
top.putIfAbsent(-1, 2);
top.putIfAbsent(1, 3);
System.out.println(top.values()); // [2, 1, 3]`,
    walkthrough: "For root 1 with children 2 and 3, columns -1, 0 and 1 contain 2, 1 and 3. Both top and bottom views are [2,1,3]. If a deeper node also has column 0, the top view keeps 1.",
    pitfalls: "The snippet demonstrates recording columns, not a full traversal. Define tie handling and maintain row information for problems that require it.",
    question: { title: "Columns", prompt: "What columns do the root's left and right children occupy?", example: "Output: -1 and 1", hint: "Start the root at 0." },
    secondQuestion: { title: "Top view", prompt: "Give the top view of root 1 with children 2 and 3.", example: "Output: [2,1,3]", hint: "Read columns from left to right." },
    links: [{ title: "Vertical Order Traversal of a Binary Tree", difficulty: "Hard", url: "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/" }]
  },
  "w13-lesson-11": {
    overview: "A side view selects one visible node per level; zigzag traversal alternates the order in which levels are reported.",
    concepts: [
      "For a right-side view, process each level from left to right and record the final node of the level.",
      "For zigzag traversal, preserve normal breadth-first exploration but reverse the reported order on alternating levels.",
      "A queue processes n nodes in O(n) time; extra space is bounded by the maximum width plus stored output."
    ],
    code: `static java.util.List<Integer> rightView(Node root) {
    java.util.List<Integer> result = new java.util.ArrayList<>();
    if (root == null) return result;
    java.util.Queue<Node> queue = new java.util.ArrayDeque<>();
    queue.add(root);
    while (!queue.isEmpty()) {
        int size = queue.size();
        for (int i = 0; i < size; i++) {
            Node node = queue.remove();
            if (i == size - 1) result.add(node.value);
            if (node.left != null) queue.add(node.left);
            if (node.right != null) queue.add(node.right);
        }
    }
    return result;
}`,
    walkthrough: "For root 1 with children 2 and 3, the right view is [1,3]. Zigzag levels are [[1],[3,2]] when the second level is reported right to left.",
    pitfalls: "The rightmost node at a level need not be reached by repeatedly following only right children. The code shows the right view; zigzag needs alternating output order.",
    question: { title: "Right view", prompt: "Give the right view for root 1 with children 2 and 3.", example: "Output: [1,3]", hint: "Take the last node at each level." },
    secondQuestion: { title: "Zigzag", prompt: "Give the second zigzag level for children 2 and 3 if that level is right-to-left.", example: "Output: [3,2]", hint: "Reverse their normal level order." },
    links: [{ title: "Binary Tree Right Side View", difficulty: "Medium", url: "https://leetcode.com/problems/binary-tree-right-side-view/" }, { title: "Binary Tree Zigzag Level Order Traversal", difficulty: "Medium", url: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/" }]
  },
  "w13-lesson-12": {
    overview: "Preorder and inorder traversals can reconstruct a binary tree when every node value is unique.",
    concepts: [
      "The first preorder value is the root. Find it in inorder: values before it form the left subtree, and values after it form the right subtree.",
      "The number of left-subtree values determines where its portion ends in preorder. Recurse on matching half-open ranges.",
      "A value-to-inorder-index map enables O(n) expected construction time; the recursive stack uses O(h) space. Duplicate values require extra rules or information."
    ],
    code: `static Node build(int[] pre, int start, int left, int right,
                  java.util.Map<Integer, Integer> pos) {
    if (left == right) return null;
    int value = pre[start], mid = pos.get(value);
    Node root = new Node(value);
    root.left = build(pre, start + 1, left, mid, pos);
    root.right = build(pre, start + 1 + mid - left, mid + 1, right, pos);
    return root;
} // valid consistent traversals with unique values; right is exclusive`,
    walkthrough: "Preorder [1,2,3] starts with root 1. Inorder [2,1,3] places 2 on its left and 3 on its right. A single traversal alone may not uniquely determine a general binary tree.",
    pitfalls: "Build pos from inorder before calling build(pre,0,0,inorder.length,pos). Validate input separately if it may be inconsistent or contain duplicate values.",
    question: { title: "Identify root", prompt: "What is the root if preorder is [4,2,3]?", example: "Output: 4", hint: "Preorder visits root first." },
    secondQuestion: { title: "Split inorder", prompt: "For root 4 and inorder [2,4,3], which values are left and right?", example: "Output: left [2], right [3]", hint: "Split around the root." },
    links: [{ title: "Construct Binary Tree from Preorder and Inorder Traversal", difficulty: "Medium", url: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/" }]
  },
  "w13-lesson-13": {
    overview: "Serialisation converts a tree into data that can be stored or sent; deserialisation reconstructs the tree from that data.",
    concepts: [
      "Preorder can record each value and an explicit marker for every null child. The markers preserve the shape even when values repeat.",
      "To read the stream, consume one token: a null marker makes an empty subtree; a value creates a node followed by its left and right subtrees.",
      "Both directions process O(n) tokens and use O(h) recursion space, in addition to the encoded output."
    ],
    code: `static void encode(Node node, java.util.List<String> tokens) {
    if (node == null) {
        tokens.add("#");
        return;
    }
    tokens.add(Integer.toString(node.value));
    encode(node.left, tokens);
    encode(node.right, tokens);
}`,
    walkthrough: "A root 1 with left child 2 encodes as [1,2,#,#,#]. The first two # markers are 2's missing children; the last is 1's missing right child. An empty tree encodes as [#].",
    pitfalls: "This code writes tokens only; a decoder must consume them in the same order and reject malformed input. Choose an unambiguous representation for values and markers.",
    question: { title: "Encode a leaf", prompt: "Encode a single node 5 using preorder and # for null.", example: "Output: [5,#,#]", hint: "A leaf has two null children." },
    secondQuestion: { title: "Why null markers?", prompt: "Why record missing children in a preorder encoding?", example: "Output: to preserve the tree's shape", hint: "The same values could appear in differently shaped trees." },
    links: [{ title: "Serialize and Deserialize Binary Tree", difficulty: "Hard", url: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" }]
  },
  "w13-lesson-14": {
    overview: "Morris traversal performs inorder traversal with O(1) auxiliary space by temporarily adding links called threads.",
    concepts: [
      "When a node has no left child, visit it and move right. Otherwise find the rightmost node in its left subtree, called its inorder predecessor.",
      "If the predecessor's right link is null, temporarily link it to the current node and go left. If that link already points back to the current node, remove it, visit the current node, and go right.",
      "Every temporary link is created and removed, restoring the tree. The traversal takes O(n) time and O(1) extra working space, excluding output."
    ],
    code: `static java.util.List<Integer> morris(Node root) {
    java.util.List<Integer> out = new java.util.ArrayList<>();
    Node current = root;
    while (current != null) {
        if (current.left == null) {
            out.add(current.value);
            current = current.right;
        } else {
            Node predecessor = current.left;
            while (predecessor.right != null && predecessor.right != current)
                predecessor = predecessor.right;
            if (predecessor.right == null) {
                predecessor.right = current;
                current = current.left;
            } else {
                predecessor.right = null;
                out.add(current.value);
                current = current.right;
            }
        }
    }
    return out;
}`,
    walkthrough: "For root 2 with left child 1, temporarily link 1.right to 2, visit 1, follow the thread back, remove it, then visit 2. The output is [1,2] and the original links are restored.",
    pitfalls: "The tree is temporarily modified; interrupted traversal or concurrent readers can observe threads. The output list still uses O(n) space.",
    question: { title: "Visit order", prompt: "Give inorder for root 2 with left child 1.", example: "Output: [1,2]", hint: "Visit the left subtree before the root." },
    secondQuestion: { title: "Restore the tree", prompt: "What happens to each temporary thread after it is used?", example: "Output: it is removed", hint: "Morris traversal must restore original links." },
    links: [{ title: "Binary Tree Inorder Traversal", difficulty: "Easy", url: "https://leetcode.com/problems/binary-tree-inorder-traversal/" }]
  },
  "w13-lesson-15": {
    overview: "Flattening a binary tree to a linked list rewires nodes into preorder using right pointers, with every left pointer set to null.",
    concepts: [
      "For each node with a left subtree, find the rightmost node in that subtree, attach the original right subtree there, then move the left subtree to the right.",
      "Continue down the new right chain. The resulting order is root, original left subtree, original right subtree.",
      "This in-place approach uses O(1) auxiliary space and O(n) time for an ordinary tree; it changes the original tree."
    ],
    code: `static void flattenTree(Node root) {
    Node current = root;
    while (current != null) {
        if (current.left != null) {
            Node last = current.left;
            while (last.right != null) last = last.right;
            last.right = current.right;
            current.right = current.left;
            current.left = null;
        }
        current = current.right;
    }
}`,
    walkthrough: "For root 1 with children 2 and 3, attach 3 after 2 and move 2 to the right of 1. The chain is 1→2→3, with all left references null. An empty tree stays empty.",
    pitfalls: "This modifies the input tree. The desired order is preorder, not sorted order or level order.",
    question: { title: "Flatten", prompt: "Flatten root 1 with children 2 and 3 in preorder.", example: "Output: 1→2→3", hint: "Visit root, left, then right." },
    secondQuestion: { title: "Left pointers", prompt: "What should every left reference be after flattening?", example: "Output: null", hint: "The list uses right references only." },
    links: [{ title: "Flatten Binary Tree to Linked List", difficulty: "Medium", url: "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/" }]
  }
};
