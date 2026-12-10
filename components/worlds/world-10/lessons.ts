import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldTenLessons: Record<string, Topic> = {
  "w10-lesson-1": {
    overview: "A stack is a last-in, first-out structure: the most recently added item is the first one removed.",
    concepts: [
      "Push adds an item to the top; pop removes and returns the top; peek reads it without removal. Think of plates stacked on a table.",
      "Java's ArrayDeque supports stack operations at one end. Push, pop and peek are normally O(1) amortised; it does not permit null elements.",
      "Stacks help with nested structures, undo operations, depth-first search and remembering unfinished work."
    ],
    code: `java.util.Deque<Integer> stack = new java.util.ArrayDeque<>();
stack.push(2);
stack.push(5);
System.out.println(stack.peek()); // 5
System.out.println(stack.pop());  // 5
System.out.println(stack.pop());  // 2`,
    walkthrough: "After pushing 2 and then 5, 5 is on top. Peeking leaves it there; popping removes 5, then the next pop removes 2. A new empty deque has no top.",
    pitfalls: "pop and element-style methods throw on an empty deque; check isEmpty first or choose a method with an explicit empty result.",
    question: { title: "Push and pop", prompt: "Push 1, 2, 3, then pop twice. Which values are removed?", example: "Output: 3, then 2", hint: "The last pushed value comes out first." },
    secondQuestion: { title: "Peek", prompt: "Push 4 and peek twice without popping. What does each peek return?", example: "Output: 4, 4", hint: "Peek does not remove the item." },
    links: [{ title: "Min Stack", difficulty: "Medium", url: "https://leetcode.com/problems/min-stack/" }]
  },
  "w10-lesson-2": {
    overview: "An array-backed stack keeps a count of items and places its top at the last occupied position.",
    concepts: [
      "For size elements, valid positions are 0 through size−1. Push writes at size and increments it; pop decrements size and reads the old top.",
      "A fixed-capacity array must report overflow on push and underflow on pop. A dynamic array can grow, giving amortised O(1) push.",
      "Encapsulating the array and size prevents callers from breaking the stack's invariants."
    ],
    code: `static class IntStack {
    private final int[] data;
    private int size;
    IntStack(int capacity) {
        if (capacity < 0) throw new IllegalArgumentException("negative capacity");
        data = new int[capacity];
    }
    void push(int value) {
        if (size == data.length) throw new IllegalStateException("stack full");
        data[size++] = value;
    }
    int pop() {
        if (size == 0) throw new java.util.NoSuchElementException("stack empty");
        return data[--size];
    }
}`,
    walkthrough: "With capacity 2, push 7 then 8 writes indices 0 and 1. Pop decrements size to 1 and returns 8. Pushing a third value without popping reports that the stack is full.",
    pitfalls: "This is a fixed-capacity stack, not a resizable one. Test both overflow and underflow instead of silently returning a valid-looking value.",
    question: { title: "Stack size", prompt: "Push 4, push 5, pop once. What is the size?", example: "Output: 1", hint: "Two additions followed by one removal." },
    secondQuestion: { title: "Underflow", prompt: "What should the displayed pop do when size is zero?", example: "Output: throw NoSuchElementException", hint: "There is no top to remove." },
    links: [{ title: "Implement Stack using Queues", difficulty: "Easy", url: "https://leetcode.com/problems/implement-stack-using-queues/" }]
  },
  "w10-lesson-3": {
    overview: "A queue is first-in, first-out: the earliest item added is the first one removed.",
    concepts: [
      "Enqueue adds at the back; dequeue removes from the front. Peek observes the front without removing it.",
      "ArrayDeque implements Queue efficiently for typical operations. offer adds, poll removes or returns null when empty, and peek reads or returns null.",
      "Breadth-first search uses a queue to process nodes in order of distance from the start."
    ],
    code: `java.util.Queue<Integer> queue = new java.util.ArrayDeque<>();
queue.offer(2);
queue.offer(5);
System.out.println(queue.peek()); // 2
System.out.println(queue.poll()); // 2
System.out.println(queue.poll()); // 5
System.out.println(queue.poll()); // null`,
    walkthrough: "After adding 2 and 5, the front is 2. Two polls return 2 then 5, and a third returns null because the queue is empty.",
    pitfalls: "ArrayDeque does not allow null elements, so null from poll unambiguously means empty for this implementation.",
    question: { title: "Queue order", prompt: "Enqueue A, B and C, then dequeue twice. What comes out?", example: "Output: A, then B", hint: "The oldest item leaves first." },
    secondQuestion: { title: "Empty queue", prompt: "What does ArrayDeque.poll() return when empty?", example: "Output: null", hint: "poll signals emptiness rather than throwing." },
    links: [{ title: "Implement Queue using Stacks", difficulty: "Easy", url: "https://leetcode.com/problems/implement-queue-using-stacks/" }]
  },
  "w10-lesson-4": {
    overview: "A deque supports insertion and removal at both ends. A circular queue reuses array positions by wrapping indices around.",
    concepts: [
      "In a circular array of capacity c, the next position after index i is (i+1) % c. Track size as well as head so full and empty are distinguishable.",
      "A deque supports addFirst, addLast, removeFirst and removeLast. It can act as a stack, queue or sliding-window candidate list.",
      "These operations can be O(1); a dynamically growing deque occasionally resizes, giving amortised bounds."
    ],
    code: `java.util.Deque<Integer> d = new java.util.ArrayDeque<>();
d.addLast(2);
d.addFirst(1);
d.addLast(3);
System.out.println(d.removeFirst()); // 1
System.out.println(d.removeLast());  // 3
// 2 remains`,
    walkthrough: "Starting empty, add 2 at the back, 1 at the front and 3 at the back: [1,2,3]. Removing from each end leaves [2]. In a capacity-4 ring, advancing index 3 wraps to 0.",
    pitfalls: "Modulo by zero is invalid, so a circular array needs positive capacity. Distinguish full from empty rather than relying on head == tail alone.",
    question: { title: "Deque operations", prompt: "AddLast(1), addFirst(2), removeLast(). What remains?", example: "Output: [2]", hint: "The deque was [2,1] before removal." },
    secondQuestion: { title: "Wrap around", prompt: "What is the next index after 4 in a ring of capacity 5?", example: "Output: 0", hint: "Compute (4+1) % 5." },
    links: [{ title: "Design Circular Deque", difficulty: "Medium", url: "https://leetcode.com/problems/design-circular-deque/" }]
  },
  "w10-lesson-5": {
    overview: "A priority queue removes the item with highest priority according to an ordering, rather than the oldest item.",
    concepts: [
      "Java's PriorityQueue is a min-heap by default: peek and poll expose the smallest element. Provide a reverse comparator for a max-heap.",
      "Offer and poll are O(log n), while peek is O(1). Iterating the queue does not guarantee sorted order.",
      "Priority queues are useful for top-k selection, scheduling and shortest-path algorithms when their conditions are satisfied."
    ],
    code: `java.util.PriorityQueue<Integer> pq = new java.util.PriorityQueue<>();
pq.offer(7); pq.offer(2); pq.offer(5);
System.out.println(pq.poll()); // 2
System.out.println(pq.poll()); // 5
System.out.println(pq.peek()); // 7`,
    walkthrough: "Although 7 was inserted first, 2 is the smallest, so it leaves first. Then 5 leaves, and 7 remains. A max-heap would return 7 first.",
    pitfalls: "Do not assume priority-queue iteration is sorted. For a max-heap use Comparator.reverseOrder(), not subtraction that may overflow.",
    question: { title: "Min-heap order", prompt: "Insert 9, 1, 4 into a min-priority queue and poll twice.", example: "Output: 1, 4", hint: "The smallest value leaves first." },
    secondQuestion: { title: "Peek", prompt: "What does peek return after inserting 3 and 8 into a min-heap?", example: "Output: 3", hint: "Peek reads the smallest without removing it." },
    links: [{ title: "Kth Largest Element in a Stream", difficulty: "Easy", url: "https://leetcode.com/problems/kth-largest-element-in-a-stream/" }]
  },
  "w10-lesson-6": {
    overview: "A stack checks whether nested brackets are correctly matched and closed in the right order.",
    concepts: [
      "Push each opening bracket. For a closing bracket, the most recent unmatched opening must have the corresponding type.",
      "Reject a closing bracket if the stack is empty or the types differ. At the end, reject any unmatched openings.",
      "For n bracket characters, this takes O(n) time and up to O(n) stack space."
    ],
    code: `static boolean balanced(String s) {
    java.util.Deque<Character> stack = new java.util.ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(' || c == '[' || c == '{') stack.push(c);
        else {
            if (c != ')' && c != ']' && c != '}')
                throw new IllegalArgumentException("brackets only");
            if (stack.isEmpty()) return false;
            char open = stack.pop();
            if ((c == ')' && open != '(') || (c == ']' && open != '[')
                    || (c == '}' && open != '{')) return false;
        }
    }
    return stack.isEmpty();
}`,
    walkthrough: "For \"([])\", push ( and [, then ] matches [, and ) matches (. For \"([)]\", the first closing ) sees [ on top, so the order is invalid.",
    pitfalls: "Equal counts alone are insufficient: \"([)]\" has equal numbers but incorrect nesting. This method accepts only bracket characters.",
    question: { title: "Nested brackets", prompt: "Is \"{[()]}\" balanced?", example: "Output: true", hint: "Each closing bracket matches the latest opening bracket." },
    secondQuestion: { title: "Wrong order", prompt: "Is \"([)]\" balanced?", example: "Output: false", hint: "The first closing bracket does not match the top." },
    links: [{ title: "Valid Parentheses", difficulty: "Easy", url: "https://leetcode.com/problems/valid-parentheses/" }]
  },
  "w10-lesson-7": {
    overview: "Infix, prefix and postfix write operators in different positions relative to their operands.",
    concepts: [
      "Infix puts the operator between operands: 2+3. Prefix puts it before them: + 2 3. Postfix puts it after them: 2 3 +.",
      "Infix needs precedence and parentheses to express evaluation order. Prefix and postfix use operator position and arity, so explicit parentheses are unnecessary for unambiguous token sequences.",
      "In postfix evaluation, push operands; on a binary operator pop the right operand first, then the left."
    ],
    code: `// Infix:  (2 + 3) * 4
// Prefix: * + 2 3 4
// Postfix: 2 3 + 4 *
java.util.Deque<Integer> values = new java.util.ArrayDeque<>();
values.push(2); values.push(3);
int right = values.pop(), left = values.pop();
values.push(left + right); // 5`,
    walkthrough: "Postfix 2 3 + 4 * first combines 2 and 3 into 5, then multiplies 5 by 4, producing 20. For 8 3 -, the result is 5, not -5.",
    pitfalls: "Operand order matters for subtraction and division. Split multi-digit numbers into tokens rather than treating every character as a separate number.",
    question: { title: "Convert notation", prompt: "Write (3+4)×2 in postfix.", example: "Output: 3 4 + 2 *", hint: "Place each operator after its operands." },
    secondQuestion: { title: "Order matters", prompt: "Evaluate postfix 9 4 -.", example: "Output: 5", hint: "The first popped value is the right operand." },
    links: [{ title: "Evaluate Reverse Polish Notation", difficulty: "Medium", url: "https://leetcode.com/problems/evaluate-reverse-polish-notation/" }]
  },
  "w10-lesson-8": {
    overview: "A stack evaluates postfix expressions by reducing each operator and its operands to a single value.",
    concepts: [
      "Read tokens left to right. Push numbers; for a binary operator, pop right and left, calculate left operator right, then push the result.",
      "Valid input must have enough operands for each operator and exactly one result at the end. Division by zero and malformed tokens should be reported.",
      "Infix-to-postfix conversion uses an operator stack and precedence rules; the method below evaluates already-tokenised postfix rather than converting infix."
    ],
    code: `static int evaluate(String[] tokens) {
    java.util.Deque<Integer> stack = new java.util.ArrayDeque<>();
    for (String token : tokens) {
        if (token.equals("+") || token.equals("-") ||
            token.equals("*") || token.equals("/")) {
            if (stack.size() < 2) throw new IllegalArgumentException("missing operand");
            int right = stack.pop(), left = stack.pop();
            switch (token) {
                case "+": stack.push(left + right); break;
                case "-": stack.push(left - right); break;
                case "*": stack.push(left * right); break;
                default: stack.push(left / right);
            }
        } else stack.push(Integer.parseInt(token));
    }
    if (stack.size() != 1) throw new IllegalArgumentException("invalid expression");
    return stack.pop();
}`,
    walkthrough: "Tokens [\"2\",\"3\",\"+\",\"4\",\"*\"] produce stack [5] after +, then [20] after *. Tokens [\"8\",\"3\",\"-\"] produce 5.",
    pitfalls: "Java integer division truncates toward zero and division by zero throws. This example uses int arithmetic, which can overflow.",
    question: { title: "Evaluate", prompt: "Evaluate postfix 5 2 * 3 +.", example: "Output: 13", hint: "Multiply first, then add 3." },
    secondQuestion: { title: "Division", prompt: "Using Java integer division, evaluate postfix -7 2 /.", example: "Output: -3", hint: "Java truncates toward zero." },
    links: [{ title: "Evaluate Reverse Polish Notation", difficulty: "Medium", url: "https://leetcode.com/problems/evaluate-reverse-polish-notation/" }]
  },
  "w10-lesson-9": {
    overview: "The next greater element for a position is the first strictly larger value to its right.",
    concepts: [
      "Scan from right to left, maintaining a stack of candidate values. Remove candidates less than or equal to the current value because the current value blocks them.",
      "After popping, the top is the next greater value, if one exists. Then push the current value for positions to its left.",
      "Each value is pushed once and popped at most once, so total time is O(n), with O(n) stack and output space."
    ],
    code: `static int[] nextGreater(int[] a) {
    int[] answer = new int[a.length];
    java.util.Deque<Integer> stack = new java.util.ArrayDeque<>();
    for (int i = a.length - 1; i >= 0; i--) {
        while (!stack.isEmpty() && stack.peek() <= a[i]) stack.pop();
        answer[i] = stack.isEmpty() ? -1 : stack.peek();
        stack.push(a[i]);
    }
    return answer;
}`,
    walkthrough: "For [2,1,3], scanning from the right records no greater value for 3, then 3 for 1, then 3 for 2: [3,3,-1]. Equal values are removed because the question asks for strictly greater.",
    pitfalls: "If -1 is a legitimate value, the sentinel can be ambiguous; returning indices or a separate presence flag avoids that. Adjust the comparison for next smaller or non-strict variants.",
    question: { title: "Next larger values", prompt: "Find the next greater value to the right for [4,1,2].", example: "Output: [-1,2,-1]", hint: "Look for the first strictly greater value, not the maximum suffix." },
    secondQuestion: { title: "Equal values", prompt: "Find the next strictly greater value for each position in [2,2].", example: "Output: [-1,-1]", hint: "Equal is not greater." },
    links: [{ title: "Next Greater Element I", difficulty: "Easy", url: "https://leetcode.com/problems/next-greater-element-i/" }, { title: "Daily Temperatures", difficulty: "Medium", url: "https://leetcode.com/problems/daily-temperatures/" }]
  },
  "w10-lesson-10": {
    overview: "The stock span for a day is the number of consecutive days ending today whose prices are no greater than today's price.",
    concepts: [
      "Store pairs of price and span in a decreasing stack. A new price absorbs each top pair whose price is less than or equal to it.",
      "The absorbed pair's span represents a whole block of earlier days, so add that span rather than checking each day again.",
      "Each pair is pushed once and popped at most once, so n calls take O(n) total time and O(n) space."
    ],
    code: `static class StockSpanner {
    private final java.util.Deque<int[]> stack = new java.util.ArrayDeque<>();
    int next(int price) {
        int span = 1;
        while (!stack.isEmpty() && stack.peek()[0] <= price) {
            span += stack.pop()[1];
        }
        stack.push(new int[]{price, span});
        return span;
    }
}`,
    walkthrough: "For prices [100,80,60,70], the spans are [1,1,1,2]. On 70, the previous 60 is included, but 80 stops the span. Equal prices are included.",
    pitfalls: "The span counts consecutive days ending today, not all previous days with a smaller price. Use <= when equal prices qualify.",
    question: { title: "Span", prompt: "Find spans for [10,20,15,20].", example: "Output: [1,2,1,4]", hint: "At the last 20, all previous prices are at most 20." },
    secondQuestion: { title: "Decreasing", prompt: "What are the spans for [5,4,3]?", example: "Output: [1,1,1]", hint: "Each previous price is higher." },
    links: [{ title: "Online Stock Span", difficulty: "Medium", url: "https://leetcode.com/problems/online-stock-span/" }]
  },
  "w10-lesson-11": {
    overview: "The largest histogram rectangle uses a contiguous set of bars, with its height limited by the shortest bar in that range.",
    concepts: [
      "Keep a stack of indices whose bar heights are non-decreasing. When a shorter bar arrives, pop taller bars and calculate their largest possible rectangles.",
      "For a popped bar, the right boundary is just before the current index; the left boundary is just after the new stack top, or zero when the stack is empty.",
      "A final zero-height sentinel flushes remaining bars. Each index is pushed and popped at most once, yielding O(n) time and O(n) space."
    ],
    code: `static long largestRectangle(int[] heights) {
    java.util.Deque<Integer> stack = new java.util.ArrayDeque<>();
    long best = 0;
    for (int i = 0; i <= heights.length; i++) {
        int height = i == heights.length ? 0 : heights[i];
        while (!stack.isEmpty() && heights[stack.peek()] > height) {
            int h = heights[stack.pop()];
            int left = stack.isEmpty() ? 0 : stack.peek() + 1;
            best = Math.max(best, (long) h * (i - left));
        }
        if (i < heights.length) stack.push(i);
    }
    return best;
} // heights are non-negative`,
    walkthrough: "For [2,1,2], height 2 cannot span the middle, but height 1 spans all three bars, giving area 3. For [2,2], the rectangle spans both bars and has area 4.",
    pitfalls: "Width is the number of bars between the limiting smaller bars. Use long for area and assume non-negative heights for the sentinel.",
    question: { title: "Small histogram", prompt: "Find the largest rectangle in [2,1,2].", example: "Output: 3", hint: "Height 1 can cover all three bars." },
    secondQuestion: { title: "Two equal bars", prompt: "Find the largest rectangle in [3,3].", example: "Output: 6", hint: "Use both bars at height 3." },
    links: [{ title: "Largest Rectangle in Histogram", difficulty: "Hard", url: "https://leetcode.com/problems/largest-rectangle-in-histogram/" }]
  },
  "w10-lesson-12": {
    overview: "A monotonic deque finds the maximum in every fixed-size sliding window without scanning the whole window repeatedly.",
    concepts: [
      "Store indices in decreasing order of their values. Before adding an index, remove smaller or equal values at the back because the newer value dominates them.",
      "Remove indices from the front when they leave the window. The front then identifies the maximum of the current window.",
      "Every index enters and leaves the deque at most once, giving O(n) time and O(k) deque space for window size k."
    ],
    code: `static int[] windowMax(int[] a, int k) {
    if (k < 1 || k > a.length) throw new IllegalArgumentException("invalid k");
    int[] result = new int[a.length - k + 1];
    java.util.Deque<Integer> deque = new java.util.ArrayDeque<>();
    for (int i = 0; i < a.length; i++) {
        while (!deque.isEmpty() && deque.peekFirst() <= i - k) deque.removeFirst();
        while (!deque.isEmpty() && a[deque.peekLast()] <= a[i]) deque.removeLast();
        deque.addLast(i);
        if (i >= k - 1) result[i - k + 1] = a[deque.peekFirst()];
    }
    return result;
}`,
    walkthrough: "For [1,3,2,5] with k=2, windows [1,3], [3,2] and [2,5] have maxima [3,3,5]. The newer 5 makes older smaller candidates unnecessary.",
    pitfalls: "Store indices rather than only values so expired entries can be identified. Validate k before allocating the output.",
    question: { title: "Window maxima", prompt: "Find length-2 window maxima in [4,2,6].", example: "Output: [4,6]", hint: "Compare each adjacent pair." },
    secondQuestion: { title: "Window of one", prompt: "Find length-1 maxima in [2,1].", example: "Output: [2,1]", hint: "Each window contains one element." },
    links: [{ title: "Sliding Window Maximum", difficulty: "Hard", url: "https://leetcode.com/problems/sliding-window-maximum/" }]
  },
  "w10-lesson-13": {
    overview: "A monotonic stack or deque maintains candidates in sorted order so dominated elements can be discarded efficiently.",
    concepts: [
      "For next greater elements scanned from the right, discard stack values no larger than the current value. They cannot be the answer for this position or any earlier position that sees the current value first.",
      "For a sliding-window maximum, a deque also removes expired indices from the front. A plain stack cannot efficiently remove the oldest candidate.",
      "Even if a single iteration pops many elements, each element can be popped only once; this gives linear total work."
    ],
    code: `int[] a = {2, 1, 3};
java.util.Deque<Integer> candidates = new java.util.ArrayDeque<>();
for (int value : a) {
    while (!candidates.isEmpty() && candidates.peek() <= value)
        candidates.pop();
    candidates.push(value);
} // top-to-bottom values: 3`,
    walkthrough: "Process 2 then 1: the top-to-bottom stack is [1,2]. On 3, both smaller values are removed and 3 remains. With [3,2,1], all three remain until a larger value arrives.",
    pitfalls: "Choose strict versus non-strict comparisons based on whether equal values should count. The snippet illustrates candidate maintenance, not a complete next-greater output.",
    question: { title: "Pop candidates", prompt: "A decreasing candidate stack has top-to-bottom [1,2]. What remains after processing 3?", example: "Output: [3]", hint: "Both 1 and 2 are dominated by 3." },
    secondQuestion: { title: "Total work", prompt: "If n items are each pushed once, how many times can they be popped in total?", example: "Output: at most n", hint: "A popped item is no longer on the stack." },
    links: [{ title: "Daily Temperatures", difficulty: "Medium", url: "https://leetcode.com/problems/daily-temperatures/" }, { title: "Sliding Window Maximum", difficulty: "Hard", url: "https://leetcode.com/problems/sliding-window-maximum/" }]
  },
  "w10-lesson-14": {
    overview: "A min stack supports normal stack operations and also returns the minimum value currently stored.",
    concepts: [
      "Store a parallel minimum for every pushed value: the new minimum is min(value, previous minimum).",
      "Pop from both stacks together. The minimum stack's top always corresponds to the minimum of all current values.",
      "Push, pop, top and minimum are O(1); the additional minimum stack uses O(n) space."
    ],
    code: `static class MinStack {
    private final java.util.Deque<Integer> values = new java.util.ArrayDeque<>();
    private final java.util.Deque<Integer> mins = new java.util.ArrayDeque<>();
    void push(int value) {
        values.push(value);
        mins.push(mins.isEmpty() ? value : Math.min(value, mins.peek()));
    }
    int pop() {
        if (values.isEmpty()) throw new java.util.NoSuchElementException("stack empty");
        mins.pop();
        return values.pop();
    }
    int min() {
        if (mins.isEmpty()) throw new java.util.NoSuchElementException("stack empty");
        return mins.peek();
    }
}`,
    walkthrough: "Push 4, 2, 3: minima are 4, 2, 2. Popping 3 leaves minimum 2; popping 2 then restores minimum 4. Duplicate minima are stored at each corresponding depth.",
    pitfalls: "Pop both stacks together. A single global minimum cannot recover the previous minimum after the current minimum is removed.",
    question: { title: "Track minimum", prompt: "Push 5, 1, 3 and pop once. What is the minimum?", example: "Output: 1", hint: "The 1 is still in the stack." },
    secondQuestion: { title: "Duplicate minimum", prompt: "Push 2, 1, 1 and pop once. What is the minimum?", example: "Output: 1", hint: "Another 1 remains." },
    links: [{ title: "Min Stack", difficulty: "Medium", url: "https://leetcode.com/problems/min-stack/" }]
  },
  "w10-lesson-15": {
    overview: "Two stacks can implement a queue by separating incoming items from outgoing items.",
    concepts: [
      "Push new values onto an input stack. When the output stack is empty, move every input value to it; this reverses their order.",
      "Pop from the output stack to dequeue the oldest value. Do not transfer again while output still contains older values.",
      "Each item is moved between stacks at most once, making enqueue and dequeue amortised O(1), though one dequeue can cost O(n)."
    ],
    code: `static class TwoStackQueue {
    private final java.util.Deque<Integer> in = new java.util.ArrayDeque<>();
    private final java.util.Deque<Integer> out = new java.util.ArrayDeque<>();
    void enqueue(int value) { in.push(value); }
    int dequeue() {
        if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());
        if (out.isEmpty()) throw new java.util.NoSuchElementException("queue empty");
        return out.pop();
    }
}`,
    walkthrough: "Enqueue 1 then 2. Transfer both to the output stack so 1 is on top, then dequeue 1. If 3 is enqueued before the next dequeue, 2 still leaves before 3.",
    pitfalls: "Transferring into a non-empty output stack would place newer values ahead of older ones. A single transfer can take linear time even though the amortised cost is constant.",
    question: { title: "FIFO from stacks", prompt: "Enqueue 1, 2; dequeue; enqueue 3; dequeue twice. Give outputs.", example: "Output: 1, 2, 3", hint: "Do not transfer new input while older output remains." },
    secondQuestion: { title: "Empty dequeue", prompt: "What happens when the displayed queue is empty and dequeue is called?", example: "Output: NoSuchElementException", hint: "There is no value to return." },
    links: [{ title: "Implement Queue using Stacks", difficulty: "Easy", url: "https://leetcode.com/problems/implement-queue-using-stacks/" }, { title: "Implement Stack using Queues", difficulty: "Easy", url: "https://leetcode.com/problems/implement-stack-using-queues/" }]
  }
};
