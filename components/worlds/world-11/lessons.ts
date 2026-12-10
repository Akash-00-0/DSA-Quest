import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldElevenLessons: Record<string, Topic> = {
  "w11-lesson-1": {
    overview: "Hashing converts a key into a hash value, helping a data structure choose where to store or find it.",
    concepts: [
      "A hash function maps a potentially large set of keys to a finite set of hash values. A table then maps the hash to a bucket or position.",
      "Different keys can have the same hash, so a hash table must resolve collisions and compare keys for equality before declaring a match.",
      "With a suitable hash function and controlled load, a HashMap often supports expected O(1) lookup and insertion; worst-case costs depend on collisions and implementation."
    ],
    code: `String key = "cat";
int hash = key.hashCode();
int buckets = 8;
int index = Math.floorMod(hash, buckets);
System.out.println(index); // a bucket from 0 to 7`,
    walkthrough: "If two keys map to bucket 3, they are candidates in the same bucket, not necessarily equal. For any hash, floorMod with 8 returns a valid bucket index from 0 to 7.",
    pitfalls: "A hash is not a unique identifier. Math.abs(hash) can remain negative for Integer.MIN_VALUE; use an appropriate non-negative mapping.",
    question: { title: "Collision", prompt: "Can two different keys map to the same bucket?", example: "Output: yes", hint: "There are finitely many buckets." },
    secondQuestion: { title: "Bucket range", prompt: "What bucket indices are possible with 4 buckets?", example: "Output: 0,1,2,3", hint: "Indices are zero-based." },
    links: [{ title: "Design HashMap", difficulty: "Easy", url: "https://leetcode.com/problems/design-hashmap/" }]
  },
  "w11-lesson-2": {
    overview: "A collision happens when different keys map to the same table location. Collision resolution lets both keys remain accessible.",
    concepts: [
      "Chaining keeps a collection of entries in each bucket. Lookup scans or otherwise searches the entries in the selected bucket and checks key equality.",
      "Open addressing stores entries in the table itself and probes alternative slots when the first is occupied.",
      "As load grows, collisions generally become more frequent. Resizing and redistributing entries helps preserve expected performance."
    ],
    code: `java.util.Map<String, Integer> scores = new java.util.HashMap<>();
scores.put("Aa", 1);
scores.put("BB", 2);
System.out.println("Aa".hashCode() == "BB".hashCode()); // true
System.out.println(scores.get("Aa")); // 1
System.out.println(scores.get("BB")); // 2`,
    walkthrough: "The strings \"Aa\" and \"BB\" have the same Java hash code but are not equal. HashMap keeps both values and retrieves them by checking the keys.",
    pitfalls: "Equal hashes do not imply equal keys. Actual HashMap bucket handling is implementation-dependent; do not assume one collision strategy applies to every hash table.",
    question: { title: "Same hash", prompt: "If unequal keys share a hash code, can a correct map hold both?", example: "Output: yes", hint: "It resolves the collision and checks equality." },
    secondQuestion: { title: "Retrieve", prompt: "After putting Aa→1 and BB→2 in a HashMap, what does get(\"BB\") return?", example: "Output: 2", hint: "A hash collision must not overwrite an unequal key." },
    links: [{ title: "Design HashMap", difficulty: "Easy", url: "https://leetcode.com/problems/design-hashmap/" }]
  },
  "w11-lesson-3": {
    overview: "Chaining and open addressing are two families of collision resolution. They differ in where colliding entries are stored.",
    concepts: [
      "With chaining, a bucket contains multiple entries, often in a list or another structure. A lookup checks entries in that bucket until it finds an equal key.",
      "With linear probing, an occupied slot sends the search to the next slot, wrapping around if needed. A lookup follows the same probe sequence used during insertion.",
      "Deleting an open-addressed entry needs special care: simply marking its slot never-used can make a later colliding key unreachable. Tombstones or a suitable rehashing strategy preserve search chains."
    ],
    code: `// Linear probing example: keys are non-negative, -1 means empty.
static int findSlot(int[] table, int key) {
    if (key < 0 || table.length == 0) throw new IllegalArgumentException();
    int start = key % table.length;
    for (int step = 0; step < table.length; step++) {
        int i = (int) (((long) start + step) % table.length);
        if (table[i] == -1 || table[i] == key) return i;
    }
    return -1; // table full and key absent
}`,
    walkthrough: "With five slots, keys 1 and 6 both start at index 1. After storing 1 there, linear probing places 6 at index 2. A full table without the key returns -1.",
    pitfalls: "The snippet assumes no deletions and reserves -1 as empty; it is not a full map. Always bound probing so a full table does not cause an infinite loop.",
    question: { title: "Probe", prompt: "In a 5-slot table, index 1 contains key 1. Where can key 6 go using linear probing?", example: "Output: index 2 if empty", hint: "Both keys start at index 1." },
    secondQuestion: { title: "Deletion", prompt: "Why is marking a deleted slot as never-used unsafe for linear probing?", example: "Output: it can stop a search before a later colliding key", hint: "The probe chain may continue beyond that slot." },
    links: [{ title: "Design HashSet", difficulty: "Easy", url: "https://leetcode.com/problems/design-hashset/" }]
  },
  "w11-lesson-4": {
    overview: "HashMap stores key-value pairs; HashSet stores distinct values. Both use hashing to locate entries.",
    concepts: [
      "Use put and get for a map, and add and contains for a set. Adding an existing equal set element does not create a second copy.",
      "HashMap and HashSet provide expected constant-time basic operations under suitable hash distribution; neither promises sorted iteration order.",
      "A map can store a null value, so get returning null alone does not distinguish an absent key from a key explicitly mapped to null; containsKey does."
    ],
    code: `java.util.Map<String, Integer> count = new java.util.HashMap<>();
count.put("a", 2);
count.put("b", 1);
java.util.Set<String> seen = new java.util.HashSet<>();
seen.add("a");
System.out.println(seen.add("a")); // false
System.out.println(count.get("b")); // 1`,
    walkthrough: "The map associates a with 2 and b with 1. The set already contains a, so adding it again returns false. A missing map key returns null unless a default is requested.",
    pitfalls: "Do not depend on HashMap iteration order. Avoid changing fields used by equals/hashCode while an object is a key.",
    question: { title: "Duplicate set item", prompt: "Add 3, 3, 4 to a set. How many distinct values are stored?", example: "Output: 2", hint: "A set keeps each equal value once." },
    secondQuestion: { title: "Map update", prompt: "Put x→1, then x→5. What does get(x) return?", example: "Output: 5", hint: "The later put replaces the value for the same key." },
    links: [{ title: "Contains Duplicate", difficulty: "Easy", url: "https://leetcode.com/problems/contains-duplicate/" }, { title: "Design HashMap", difficulty: "Easy", url: "https://leetcode.com/problems/design-hashmap/" }]
  },
  "w11-lesson-5": {
    overview: "LinkedHashMap preserves a predictable iteration order; TreeMap keeps keys ordered by their natural order or a supplied comparator.",
    concepts: [
      "A default LinkedHashMap iterates keys in insertion order. An access-order LinkedHashMap instead moves accessed entries to the recent end.",
      "TreeMap supports sorted-key operations such as firstKey and ceilingKey, typically in O(log n) time. HashMap does not maintain sorted keys.",
      "Choose ordering based on the task: sorted keys, insertion order and access order are different requirements."
    ],
    code: `java.util.Map<Integer, String> insertion = new java.util.LinkedHashMap<>();
insertion.put(3, "c"); insertion.put(1, "a");
System.out.println(insertion.keySet()); // [3, 1]
java.util.Map<Integer, String> sorted = new java.util.TreeMap<>();
sorted.put(3, "c"); sorted.put(1, "a");
System.out.println(sorted.keySet()); // [1, 3]`,
    walkthrough: "Both maps contain the same keys, but LinkedHashMap shows 3 then 1 because that was the insertion order; TreeMap shows 1 then 3 because keys are sorted.",
    pitfalls: "A TreeMap comparator defines key ordering and treats keys comparing as zero as the same map key. Do not assume access-order iteration behaves like insertion order.",
    question: { title: "Insertion order", prompt: "Insert keys 5, 2, 4 into a default LinkedHashMap. What is key iteration order?", example: "Output: 5,2,4", hint: "Remember the insertion sequence." },
    secondQuestion: { title: "Sorted order", prompt: "Insert keys 5, 2, 4 into a TreeMap. What is key iteration order?", example: "Output: 2,4,5", hint: "TreeMap sorts its keys." },
    links: [{ title: "LRU Cache", difficulty: "Medium", url: "https://leetcode.com/problems/lru-cache/" }]
  },
  "w11-lesson-6": {
    overview: "A frequency map records how many times each value appears.",
    concepts: [
      "For each value, get its current count or zero and add one. This single scan takes expected O(n) time with a hash map.",
      "Frequency maps help find duplicates, compare anagrams and count matching pairs. If a value occurs f times, it forms f(f−1)/2 unordered pairs of equal values.",
      "Use a fixed array for a small known range, or a map when keys are sparse or not integers."
    ],
    code: `int[] a = {2, 1, 2, 3, 2};
java.util.Map<Integer, Integer> freq = new java.util.HashMap<>();
for (int value : a)
    freq.put(value, freq.getOrDefault(value, 0) + 1);
System.out.println(freq.get(2)); // 3
System.out.println(freq.getOrDefault(8, 0)); // 0`,
    walkthrough: "Scanning [2,1,2,3,2] changes the count for 2 from 1 to 2 to 3. A missing key such as 8 has count zero when getOrDefault is used.",
    pitfalls: "If counts or pair totals can exceed int, use long. HashMap iteration order is not the order of first appearance.",
    question: { title: "Count occurrences", prompt: "Count each value in [4,4,1,4,1].", example: "Output: 4→3, 1→2", hint: "Increment one counter per element." },
    secondQuestion: { title: "Equal pairs", prompt: "How many unordered pairs can be made from three equal values?", example: "Output: 3", hint: "Use 3×2/2." },
    links: [{ title: "Ransom Note", difficulty: "Easy", url: "https://leetcode.com/problems/ransom-note/" }, { title: "Top K Frequent Elements", difficulty: "Medium", url: "https://leetcode.com/problems/top-k-frequent-elements/" }]
  },
  "w11-lesson-7": {
    overview: "Two Sum finds two different indices whose values add to a target. A hash map can remember values already visited.",
    concepts: [
      "For each value x, look for target−x among earlier values. If found, its index and the current index form an answer.",
      "Check before inserting the current value so one element is never paired with itself. Storing an earlier index also handles duplicate values.",
      "Expected time is O(n) and extra space O(n). Use a wider type for the complement if input integers can overflow subtraction."
    ],
    code: `static int[] twoSum(int[] a, int target) {
    java.util.Map<Long, Integer> seen = new java.util.HashMap<>();
    for (int i = 0; i < a.length; i++) {
        long complement = (long) target - a[i];
        Integer j = seen.get(complement);
        if (j != null) return new int[]{j, i};
        seen.putIfAbsent((long) a[i], i);
    }
    return new int[]{-1, -1};
}`,
    walkthrough: "For [2,7,11] and target 9, store 2 at index 0. At 7, the complement is 2, so return [0,1]. For [3,3] and target 6, the second 3 finds the first.",
    pitfalls: "Return indices if the problem asks for indices, and check before storing. A sorted two-pointer variant may change original indices unless they are preserved.",
    question: { title: "Find indices", prompt: "Find two indices totaling 8 in [1,5,3].", example: "Output: [1,2]", hint: "At 3, look for a previously seen 5." },
    secondQuestion: { title: "Duplicate values", prompt: "Find two indices totaling 6 in [3,3].", example: "Output: [0,1]", hint: "Two equal values can occupy different indices." },
    links: [{ title: "Two Sum", difficulty: "Easy", url: "https://leetcode.com/problems/two-sum/" }]
  },
  "w11-lesson-8": {
    overview: "Prefix sums and a frequency map count contiguous subarrays whose sum equals a target, including when values are negative.",
    concepts: [
      "Let prefix be the running sum. A previous prefix equal to prefix−k marks the beginning of a subarray ending here whose sum is k.",
      "Store frequencies, not just presence: the same earlier prefix may occur several times and each occurrence represents a different start.",
      "Initialize the frequency of zero to one for a subarray beginning at index 0. Query before inserting the current prefix to avoid counting an empty subarray."
    ],
    code: `static long countSum(int[] a, long k) {
    java.util.Map<Long, Long> freq = new java.util.HashMap<>();
    freq.put(0L, 1L);
    long prefix = 0, answer = 0;
    for (int value : a) {
        prefix += value;
        answer += freq.getOrDefault(prefix - k, 0L);
        freq.put(prefix, freq.getOrDefault(prefix, 0L) + 1);
    }
    return answer;
}`,
    walkthrough: "For [1,1,1] and k=2, the prefixes 2 and 3 find previous prefixes 0 and 1, producing two ranges. For [0,0] and k=0, both single elements and the whole array count: 3.",
    pitfalls: "A sliding window that assumes positive values does not generally work with negatives. Use long for large running sums and counts.",
    question: { title: "Two ranges", prompt: "Count subarrays summing to 2 in [1,1,1].", example: "Output: 2", hint: "Both adjacent pairs qualify." },
    secondQuestion: { title: "Repeated prefixes", prompt: "Count non-empty zero-sum subarrays in [0,0].", example: "Output: 3", hint: "Count two singletons and the full array." },
    links: [{ title: "Subarray Sum Equals K", difficulty: "Medium", url: "https://leetcode.com/problems/subarray-sum-equals-k/" }]
  },
  "w11-lesson-9": {
    overview: "The longest consecutive sequence is the longest run of integer values that differ by one, regardless of their positions in the input.",
    concepts: [
      "Put the values in a set. Start counting only from a value whose predecessor is absent; otherwise the same run would be scanned repeatedly.",
      "For each start, advance while the next integer is present and track the longest run. Duplicates do not extend a run.",
      "With expected O(1) set operations, the method takes expected O(n) time and O(n) space. Guard against integer overflow at both ends."
    ],
    code: `static int longestRun(int[] a) {
    java.util.Set<Integer> set = new java.util.HashSet<>();
    for (int x : a) set.add(x);
    int best = 0;
    for (int x : set) {
        if (x != Integer.MIN_VALUE && set.contains(x - 1)) continue;
        int length = 1, current = x;
        while (current != Integer.MAX_VALUE && set.contains(current + 1)) {
            current++;
            length++;
        }
        best = Math.max(best, length);
    }
    return best;
}`,
    walkthrough: "For [100,4,200,1,3,2], only 1 starts the run 1,2,3,4, so the answer is 4. For [7,7], duplicates still give length 1.",
    pitfalls: "Do not start a full scan from every value; that can repeat work. Integer.MAX_VALUE and Integer.MIN_VALUE must not wrap into each other.",
    question: { title: "Find a run", prompt: "Find the longest consecutive run length in [5,2,3,4,9].", example: "Output: 4", hint: "The run is 2,3,4,5." },
    secondQuestion: { title: "Duplicates", prompt: "Find the longest run length in [2,2,3].", example: "Output: 2", hint: "Count distinct consecutive values." },
    links: [{ title: "Longest Consecutive Sequence", difficulty: "Medium", url: "https://leetcode.com/problems/longest-consecutive-sequence/" }]
  },
  "w11-lesson-10": {
    overview: "Java's Collections Framework provides interfaces and implementations for groups of objects, including lists, sets, queues and maps.",
    concepts: [
      "A List keeps an ordered sequence and permits duplicates. A Set represents distinct elements; a Queue commonly processes elements in FIFO order.",
      "Map stores key-value associations and is part of the framework, but does not extend the Collection interface.",
      "Select an implementation based on required operations and order: ArrayList supports indexed access, HashSet offers expected fast membership, and TreeSet keeps sorted values."
    ],
    code: `java.util.List<Integer> list = new java.util.ArrayList<>();
list.add(2); list.add(2);
java.util.Set<Integer> set = new java.util.HashSet<>(list);
java.util.Queue<Integer> queue = new java.util.ArrayDeque<>(list);
System.out.println(list.size());  // 2
System.out.println(set.size());   // 1
System.out.println(queue.poll()); // 2`,
    walkthrough: "The list stores both copies of 2. Constructing a set removes the duplicate, leaving size 1. The queue retains both and returns the first value when polled.",
    pitfalls: "Interface types describe behavior; individual implementations have different complexity and ordering. Generic collections store objects, so primitive int values are boxed to Integer.",
    question: { title: "Duplicates", prompt: "A list contains [1,1,2]. How many elements are in a set made from it?", example: "Output: 2", hint: "Only distinct values remain." },
    secondQuestion: { title: "Choose a structure", prompt: "Which common interface represents key-value associations?", example: "Output: Map", hint: "Keys are associated with values." },
    links: [{ title: "Intersection of Two Arrays", difficulty: "Easy", url: "https://leetcode.com/problems/intersection-of-two-arrays/" }]
  },
  "w11-lesson-11": {
    overview: "Generics let collections specify the type of objects they contain. Iterators visit elements without requiring the caller to know the collection's internal representation.",
    concepts: [
      "List<String> accepts String values and returns String values without manual casts. Generic type parameters must be reference types, so use Integer rather than int.",
      "An Iterator provides hasNext and next. Its remove method can safely remove the last returned element during that iteration when supported.",
      "Modifying many collections directly while iterating can cause ConcurrentModificationException; use iterator.remove or another documented approach."
    ],
    code: `java.util.List<Integer> values = new java.util.ArrayList<>();
values.add(1); values.add(2); values.add(3);
java.util.Iterator<Integer> it = values.iterator();
while (it.hasNext()) {
    if (it.next() % 2 == 0) it.remove();
}
System.out.println(values); // [1, 3]`,
    walkthrough: "The iterator visits 1, 2 and 3. When it sees 2, iterator.remove deletes that last returned element, leaving [1,3]. An empty list causes no loop iterations.",
    pitfalls: "Call next before iterator.remove, and do not call remove twice for the same element. Some iterators do not support removal.",
    question: { title: "Filter with an iterator", prompt: "Remove odd values from [1,2,3,4]. What remains?", example: "Output: [2,4]", hint: "Use the iterator's remove after visiting each odd value." },
    secondQuestion: { title: "Generic type", prompt: "Which type parameter holds boxed integers: List<int> or List<Integer>?", example: "Output: List<Integer>", hint: "Java generics use reference types." },
    links: []
  },
  "w11-lesson-12": {
    overview: "equals defines logical equality; hashCode supplies a hash used by hash-based collections to locate candidate keys.",
    concepts: [
      "The contract requires equal objects to have equal hash codes. Unequal objects may still share a hash code.",
      "If a class defines logical equality, implement both equals and hashCode consistently using the same significant fields. Equality should be reflexive, symmetric and transitive.",
      "Keep key fields immutable while the object is in a HashMap or HashSet. Changing the hash after insertion can make an entry difficult to find."
    ],
    code: `// A record generates value-based equals and hashCode.
record Point(int x, int y) {}
Point a = new Point(2, 3);
Point b = new Point(2, 3);
java.util.Set<Point> set = new java.util.HashSet<>();
set.add(a); set.add(b);
System.out.println(a.equals(b)); // true
System.out.println(set.size());  // 1`,
    walkthrough: "Two separate Point(2,3) objects compare equal because their coordinates match. Their generated hash codes are consistent, so the set keeps one logical value. Point(2,4) is different.",
    pitfalls: "Equal hash codes alone do not prove equality. Arrays inside a record use their own equals semantics, which compare array identity unless handled explicitly.",
    question: { title: "Equality contract", prompt: "If a.equals(b) is true, what must be true of their hash codes?", example: "Output: they must be equal", hint: "Hash-based collections depend on this rule." },
    secondQuestion: { title: "Hash collision", prompt: "If two objects have the same hash code, must they be equal?", example: "Output: no", hint: "Different keys may collide." },
    links: [{ title: "Contains Duplicate", difficulty: "Easy", url: "https://leetcode.com/problems/contains-duplicate/" }]
  }
};
