import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldFiveLessons: Record<string, Topic> = {
  "w5-lesson-1": {
    overview: "Java strings represent text as immutable sequences of UTF-16 code units. They provide methods for inspecting and comparing text.",
    concepts: [
      "String literals use double quotes. length() returns the number of UTF-16 code units, while charAt(i) returns one code unit at a zero-based index.",
      "Use equals to compare contents and equalsIgnoreCase for case-insensitive comparison. The == operator compares references rather than string contents.",
      "substring(begin, end) includes begin and excludes end. An empty string has length zero; it is different from a null reference."
    ],
    code: `String s = "quest";
System.out.println(s.length()); // 5
System.out.println(s.charAt(0)); // q
System.out.println(s.substring(1, 4)); // ues`,
    walkthrough: "substring(1,4) selects positions 1, 2 and 3, ending before index 4.",
    pitfalls: "A Unicode character outside the basic multilingual plane can use two UTF-16 code units, so length() is not necessarily a count of user-perceived characters.",
    question: { title: "Extract text", prompt: "What does \"ocean\".substring(1, 4) return?", example: "Output: cea", hint: "The end index is excluded." },
    secondQuestion: { title: "Compare contents", prompt: "Choose an appropriate Java method to test whether two non-null strings contain identical text.", example: "Input: \"sea\", \"sea\" → true", hint: "Use equals rather than ==." },
    links: []
  },
  "w5-lesson-2": {
    overview: "String objects are immutable: their contents cannot be changed after creation. The string pool lets Java reuse certain string objects, but reference identity is not a reliable content comparison.",
    concepts: [
      "Methods such as replace and toUpperCase return a result; they do not modify the original string. Assign the returned value if you need to use it.",
      "String literals are interned, so identical literals can refer to the same pooled object. Strings constructed at runtime may have the same content but different references.",
      "Immutability makes strings safe to share and allows their hash code to remain stable, which is useful when using strings as map keys."
    ],
    code: `String a = "sea";
String b = new String("sea");
System.out.println(a.equals(b)); // true
String c = a.replace('s', 't');
System.out.println(a); // sea
System.out.println(c); // tea`,
    walkthrough: "a and b have the same content; replace produces a new value while a still refers to \"sea\".",
    pitfalls: "Do not depend on == yielding either a particular pooled or non-pooled identity result to compare text.",
    question: { title: "Replacement", prompt: "After s=\"cat\" and t=s.replace('c','b'), what are s and t?", example: "Output: s=\"cat\", t=\"bat\"", hint: "String methods do not mutate the original." },
    secondQuestion: { title: "Equality", prompt: "Why should equals be used instead of == to compare the text of two strings?", example: "Output: equals compares content; == compares references", hint: "Equal text can exist in two different objects." },
    links: []
  },
  "w5-lesson-3": {
    overview: "StringBuilder is mutable and supports efficient repeated edits. StringBuffer offers a similar interface with synchronized methods for individual operations.",
    concepts: [
      "Use append, insert, delete and reverse on a builder, then call toString to obtain a String. StringBuilder is usually suitable for local, single-threaded construction.",
      "Repeated concatenation in a loop can create many intermediate strings; a builder generally avoids repeated full copying as the text grows.",
      "Synchronized StringBuffer methods do not automatically make a sequence of multiple operations atomic. Shared mutable state still requires careful coordination."
    ],
    code: `StringBuilder result = new StringBuilder();
result.append("DSA");
result.append(" Quest");
System.out.println(result.toString()); // DSA Quest`,
    walkthrough: "The two append calls update the same builder, and toString returns the completed text.",
    pitfalls: "Do not share a StringBuilder between threads without external synchronization. Builder positions use UTF-16 indices.",
    question: { title: "Build a string", prompt: "Append \"a\", \"b\" and \"c\" in order using a StringBuilder.", example: "Output: abc", hint: "Create a builder and call append three times." },
    secondQuestion: { title: "Remove a range", prompt: "Given a builder containing \"abcd\", delete indices [1,3).", example: "Output: ad", hint: "The ending index of delete is exclusive." },
    links: []
  },
  "w5-lesson-4": {
    overview: "String traversal inspects characters in a chosen order. In Java, decide whether you are iterating UTF-16 code units or Unicode code points.",
    concepts: [
      "A for loop from 0 to s.length()−1 can read each UTF-16 code unit using charAt(i). This is sufficient for explicitly ASCII-only inputs.",
      "For Unicode code points, use s.codePoints() or codePointAt and advance by Character.charCount(codePoint). A code point can use one or two char values.",
      "Neither code units nor code points necessarily equal user-perceived characters: a visible character can contain multiple combining code points."
    ],
    code: `String s = "cat";
for (int i = 0; i < s.length(); i++) {
    System.out.println(s.charAt(i));
}`,
    walkthrough: "The loop prints c, a and t on separate lines, then stops before the invalid index 3.",
    pitfalls: "charAt(0) on an empty string throws an exception. Be explicit about Unicode requirements.",
    question: { title: "Count letters", prompt: "Count occurrences of 'a' in the ASCII string \"banana\".", example: "Output: 3", hint: "Traverse the string and increment a counter when the character matches." },
    secondQuestion: { title: "Print backward", prompt: "Print the ASCII string \"code\" in reverse order.", example: "Output: edoc", hint: "Start at length−1 and decrement." },
    links: []
  },
  "w5-lesson-5": {
    overview: "A palindrome reads the same from both ends under a specified comparison rule. Two pointers can compare corresponding positions without creating a reversed copy.",
    concepts: [
      "Set left to the first position and right to the last. Compare, move inward, and stop early when a pair differs.",
      "Define whether case, punctuation, spaces and Unicode are significant; normalizing them changes the problem.",
      "For an ASCII-only input, two-pointer palindrome checking takes O(n) time and O(1) auxiliary space."
    ],
    code: `boolean palindrome = true;
for (int l = 0, r = s.length() - 1; l < r; l++, r--) {
    if (s.charAt(l) != s.charAt(r)) {
        palindrome = false;
        break;
    }
} // compares UTF-16 code units`,
    walkthrough: "For \"level\", l and r first compare l/l, then e/e. The center needs no comparison.",
    pitfalls: "This exact comparison treats uppercase and lowercase as different and is not a grapheme-aware Unicode palindrome check.",
    question: { title: "Check symmetry", prompt: "Is the exact string \"radar\" a palindrome?", example: "Output: true", hint: "Compare the first and last characters and move inward." },
    secondQuestion: { title: "Case matters", prompt: "Is \"Aa\" a palindrome when comparing characters exactly?", example: "Output: false", hint: "Uppercase A and lowercase a are different." },
    links: [
      { title: "Valid Palindrome", difficulty: "Easy", url: "https://leetcode.com/problems/valid-palindrome/" },
      { title: "Longest Palindromic Substring", difficulty: "Medium", url: "https://leetcode.com/problems/longest-palindromic-substring/" }
    ]
  },
  "w5-lesson-6": {
    overview: "Anagrams contain the same characters with the same frequencies, even if their order differs.",
    concepts: [
      "For lowercase English letters, use an array of 26 counts, increment for the first string and decrement for the second. Every final count must be zero.",
      "Sorting both strings and comparing them is another approach, usually O(n log n) time. Counting is O(n) time with constant space for a fixed alphabet.",
      "Clarify whether case, spaces and Unicode normalization matter before comparing."
    ],
    code: `int[] count = new int[26];
for (char c : a.toCharArray()) count[c - 'a']++;
for (char c : b.toCharArray()) count[c - 'a']--;
boolean anagram = true;
for (int value : count) if (value != 0) anagram = false;
// assumes both strings contain lowercase English letters`,
    walkthrough: "\"listen\" and \"silent\" increment and decrement exactly the same character counts, leaving all zeroes.",
    pitfalls: "The 26-element array assumes every character is a lowercase English letter. Use a map or other representation for a broader alphabet.",
    question: { title: "Anagram check", prompt: "Are \"race\" and \"care\" anagrams under exact lowercase comparison?", example: "Output: true", hint: "Compare the count of each letter." },
    secondQuestion: { title: "Frequency mismatch", prompt: "Are \"aab\" and \"abb\" anagrams?", example: "Output: false", hint: "Compare how many times a and b appear." },
    links: [{ title: "Valid Anagram", difficulty: "Easy", url: "https://leetcode.com/problems/valid-anagram/" }]
  },
  "w5-lesson-7": {
    overview: "Frequency counts can identify repeating characters or the first character that occurs exactly once.",
    concepts: [
      "Count all characters first. For the first non-repeating character, scan the original text again and return the first position whose count is one.",
      "A HashMap can hold frequencies for arbitrary keys; an array is simpler for a small fixed alphabet.",
      "If no such character exists, define an explicit result, such as index −1. A unique character is not necessarily the lexicographically smallest."
    ],
    code: `int[] count = new int[26]; // lowercase English
for (int i = 0; i < s.length(); i++) count[s.charAt(i) - 'a']++;
int first = -1;
for (int i = 0; i < s.length(); i++) {
    if (count[s.charAt(i) - 'a'] == 1) { first = i; break; }
}`,
    walkthrough: "In \"aabcc\", b has frequency one and first appears at index 2.",
    pitfalls: "A single left-to-right pass cannot know that a character is unique until later occurrences have been examined.",
    question: { title: "First unique", prompt: "Find the first non-repeating character in \"aabbcd\".", example: "Output: c at index 4", hint: "Count first, then scan in original order." },
    secondQuestion: { title: "Duplicate characters", prompt: "Which characters occur more than once in \"banana\"?", example: "Output: a and n", hint: "Inspect each frequency rather than each position." },
    links: [{ title: "First Unique Character in a String", difficulty: "Easy", url: "https://leetcode.com/problems/first-unique-character-in-a-string/" }]
  },
  "w5-lesson-8": {
    overview: "The longest common prefix is the longest sequence of starting characters shared by every string in a collection.",
    concepts: [
      "Begin with the first string as a candidate and shorten it until each subsequent string starts with that candidate.",
      "Another approach compares characters column by column until a mismatch or the end of one string is reached.",
      "An empty string makes the common prefix empty. Define a result for an empty list; returning an empty string is a common convention."
    ],
    code: `String prefix = words.length == 0 ? "" : words[0];
for (int i = 1; i < words.length; i++) {
    while (!words[i].startsWith(prefix)) {
        prefix = prefix.substring(0, prefix.length() - 1);
    }
}`,
    walkthrough: "For [\"flower\", \"flow\", \"flight\"], the candidate shrinks to \"fl\", which all three share.",
    pitfalls: "Check the empty-list case before accessing words[0]. The example assumes non-null strings.",
    question: { title: "Shared start", prompt: "Find the longest common prefix of [\"car\", \"cart\", \"care\"].", example: "Output: car", hint: "Compare characters from the beginning until one string ends or differs." },
    secondQuestion: { title: "No common start", prompt: "Find the longest common prefix of [\"sea\", \"tree\"].", example: "Output: empty string", hint: "Compare the first characters." },
    links: [{ title: "Longest Common Prefix", difficulty: "Easy", url: "https://leetcode.com/problems/longest-common-prefix/" }]
  },
  "w5-lesson-9": {
    overview: "A substring is a contiguous portion of a string. A subsequence keeps character order but can skip positions.",
    concepts: [
      "In \"abcde\", \"bcd\" is a substring and a subsequence; \"ace\" is a subsequence but not a substring.",
      "To test whether one string is a subsequence of another, scan the larger string and advance a pointer whenever its next character matches.",
      "A string of length n has n(n+1)/2 non-empty index ranges for substrings; multiple ranges can produce identical text."
    ],
    code: `int j = 0;
for (int i = 0; i < text.length() && j < pattern.length(); i++) {
    if (text.charAt(i) == pattern.charAt(j)) j++;
}
boolean isSubsequence = j == pattern.length();`,
    walkthrough: "For text \"abcde\" and pattern \"ace\", the pointer advances on a, c and e, reaching the end of the pattern.",
    pitfalls: "The empty string is a subsequence of every string. This example compares UTF-16 code units.",
    question: { title: "Subsequence check", prompt: "Is \"ace\" a subsequence of \"abcde\"?", example: "Output: true", hint: "Match each character in order, allowing skipped characters." },
    secondQuestion: { title: "Contiguous check", prompt: "Is \"ace\" a substring of \"abcde\"?", example: "Output: false", hint: "A substring must use consecutive positions." },
    links: [{ title: "Is Subsequence", difficulty: "Easy", url: "https://leetcode.com/problems/is-subsequence/" }]
  },
  "w5-lesson-10": {
    overview: "Run-length compression encodes consecutive repeated characters as a character and its run length. A rotation moves a prefix to the end or a suffix to the beginning.",
    concepts: [
      "To encode runs, scan until the character changes, output the previous character and its count, then start a new run.",
      "For equal-length strings, b is a rotation of a if b occurs inside a+a. The empty string is a rotation of itself.",
      "A compact encoding can be ambiguous if input characters include digits unless a separator or escaping rule is specified."
    ],
    code: `boolean rotation = a.length() == b.length()
    && (a + a).contains(b);`,
    walkthrough: "\"cdea\" is a rotation of \"acde\": it occurs in \"acdeacde\" starting at index 1.",
    pitfalls: "State the compression format and how counts of one are represented. Doubling a string uses O(n) extra space.",
    question: { title: "Encode runs", prompt: "Encode each run as its lowercase character followed by its count.", example: "Input: aaabbc → Output: a3b2c1", hint: "Count adjacent equal characters, not all equal characters globally." },
    secondQuestion: { title: "Rotation check", prompt: "Is \"cab\" a rotation of \"abc\"?", example: "Output: true", hint: "Look for cab in abcabc." },
    links: [{ title: "String Compression", difficulty: "Medium", url: "https://leetcode.com/problems/string-compression/" }]
  },
  "w5-lesson-11": {
    overview: "Pattern matching finds positions where a pattern occurs in a text. The simplest approach compares the pattern at every possible starting position.",
    concepts: [
      "For each starting index i from 0 through text length minus pattern length, compare pattern characters to the corresponding text characters.",
      "Naive matching takes O((n−m+1)m) worst-case comparisons for text length n and non-empty pattern length m. Faster algorithms reuse information from earlier comparisons.",
      "Specify whether overlapping matches count and what an empty pattern should return."
    ],
    code: `int first = -1;
for (int i = 0; i + pattern.length() <= text.length(); i++) {
    if (text.startsWith(pattern, i)) {
        first = i;
        break;
    }
}`,
    walkthrough: "In \"bananas\", \"ana\" first matches at index 1; another overlapping match starts at index 3.",
    pitfalls: "Do not skip overlapping matches when the task asks for all occurrences. The example returns 0 for an empty pattern.",
    question: { title: "First match", prompt: "Find the first occurrence of \"aba\" in \"ababa\".", example: "Output: 0", hint: "Test each valid starting position." },
    secondQuestion: { title: "Overlapping matches", prompt: "Find all starting indices of \"aa\" in \"aaa\".", example: "Output: [0, 1]", hint: "The second match overlaps the first." },
    links: [{ title: "Find the Index of the First Occurrence in a String", difficulty: "Easy", url: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/" }]
  },
  "w5-lesson-12": {
    overview: "Rabin–Karp uses a rolling hash to compare a pattern with successive windows of text. Candidate hash matches must be checked against the actual characters.",
    concepts: [
      "Compute a polynomial hash for the pattern and the first window. Update the window hash by removing the outgoing character's contribution and incorporating the incoming one.",
      "A different string can have the same hash, so verify each hash match to ensure correctness. With a well-distributed hash, expected matching work is often near O(n+m); worst case can be O(nm).",
      "Choose the modulus and arithmetic type carefully. Normalize negative remainders and prevent overflow before applying the modulus."
    ],
    code: `// Returns the first match; an empty pattern matches at index 0.
static int rabinKarp(String text, String pattern) {
    int n = text.length(), m = pattern.length();
    if (m == 0) return 0;
    if (m > n) return -1;
    long base = 256, mod = 1_000_000_007L;
    long patternHash = 0, windowHash = 0, highest = 1;
    for (int i = 0; i < m; i++) {
        patternHash = (patternHash * base + pattern.charAt(i)) % mod;
        windowHash = (windowHash * base + text.charAt(i)) % mod;
        if (i < m - 1) highest = highest * base % mod;
    }
    for (int start = 0; start <= n - m; start++) {
        if (windowHash == patternHash && text.startsWith(pattern, start))
            return start;
        if (start < n - m) {
            long outgoing = text.charAt(start) * highest % mod;
            windowHash = (windowHash - outgoing + mod) % mod;
            windowHash = (windowHash * base + text.charAt(start + m)) % mod;
        }
    }
    return -1;
}`,
    walkthrough: "For text \"banana\" and pattern \"ana\", the first window \"ban\" is different. Remove b's contribution, shift the hash and add a: the next window is \"ana\", so character verification returns index 1. For \"cat\" and \"dog\", no window matches and the answer is -1.",
    pitfalls: "A hash alone is not proof of equality. Java's % may be negative after subtraction, so the example adds the modulus before taking the remainder. It compares UTF-16 code units.",
    question: { title: "Hash collision", prompt: "If two windows have equal hashes, must their contents be equal?", example: "Output: no", hint: "Multiple strings can map to the same finite hash." },
    secondQuestion: { title: "Verify candidates", prompt: "A window hash matches the pattern hash. What should the algorithm check next?", example: "Output: compare the actual characters", hint: "Eliminate false positives from collisions." },
    links: [{ title: "Find the Index of the First Occurrence in a String", difficulty: "Easy", url: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/" }]
  },
  "w5-lesson-13": {
    overview: "Knuth–Morris–Pratt (KMP) finds pattern occurrences in linear time by using a prefix-function table to avoid rechecking known matches.",
    concepts: [
      "For each pattern position, the prefix function stores the length of the longest proper prefix that is also a suffix of the pattern ending there.",
      "On mismatch after j matched characters, move j to prefix[j−1] rather than restarting from zero. The text index does not move backward.",
      "Building the table takes O(m), and scanning text takes O(n), for O(n+m) time and O(m) auxiliary space."
    ],
    code: `// Returns the first match; an empty pattern matches at index 0.
static int kmp(String text, String pattern) {
    int m = pattern.length();
    if (m == 0) return 0;
    int[] pi = new int[m];
    for (int i = 1, j = 0; i < m; i++) {
        while (j > 0 && pattern.charAt(i) != pattern.charAt(j)) j = pi[j - 1];
        if (pattern.charAt(i) == pattern.charAt(j)) j++;
        pi[i] = j;
    }
    for (int i = 0, j = 0; i < text.length(); i++) {
        while (j > 0 && text.charAt(i) != pattern.charAt(j)) j = pi[j - 1];
        if (text.charAt(i) == pattern.charAt(j)) j++;
        if (j == m) return i - m + 1;
    }
    return -1;
}`,
    walkthrough: "For pattern \"abab\", the prefix table is [0,0,1,2]: the final prefix \"ab\" also appears as a suffix. In text \"aabab\", the first mismatch after matching a falls back to length zero; the match then begins at index 1. No match returns -1.",
    pitfalls: "A proper prefix is shorter than the full string. Handle an empty pattern separately before accessing its first character.",
    question: { title: "Prefix table", prompt: "Give the prefix table for \"aaa\".", example: "Output: [0, 1, 2]", hint: "For each position, find the longest proper prefix that is also a suffix." },
    secondQuestion: { title: "Fallback", prompt: "If j matched characters are followed by a mismatch and j>0, which table entry provides the next candidate length?", example: "Output: pi[j−1]", hint: "Use the longest border of the matched prefix." },
    links: [{ title: "Find the Index of the First Occurrence in a String", difficulty: "Easy", url: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/" }]
  },
  "w5-lesson-14": {
    overview: "The Z algorithm computes, for each position, how many characters match the beginning of the string starting at that position.",
    concepts: [
      "Z[i] is the length of the longest substring starting at i that equals a prefix of the string. The usual convention sets Z[0] to 0.",
      "Maintain a rightmost interval [l,r] known to match the prefix. Reuse an earlier Z value within it, then extend comparisons when needed.",
      "The Z array can be built in O(n) time. For pattern matching, concatenate pattern, a separator not present in the input, and text; positions with Z at least the pattern length are matches."
    ],
    code: `int[] z = new int[s.length()];
for (int i = 1, l = 0, r = 0; i < s.length(); i++) {
    if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);
    while (i + z[i] < s.length() && s.charAt(z[i]) == s.charAt(i + z[i])) z[i]++;
    if (i + z[i] - 1 > r) { l = i; r = i + z[i] - 1; }
}`,
    walkthrough: "For \"aaaa\", Z is [0,3,2,1]: each suffix matches the corresponding prefix until it ends.",
    pitfalls: "Use a separator guaranteed not to appear in the pattern or text, or use another representation that cannot collide.",
    question: { title: "Z values", prompt: "Find Z for \"aaa\" using Z[0]=0.", example: "Output: [0, 2, 1]", hint: "Compare each suffix with the prefix." },
    secondQuestion: { title: "Interpret Z", prompt: "If Z[3]=4, how many characters from index 3 match the string's prefix?", example: "Output: 4", hint: "Z directly stores the matching prefix length." },
    links: []
  },
  "w5-lesson-15": {
    overview: "Manacher's algorithm computes palindrome radii around every center in linear time by reusing information from a mirrored center.",
    concepts: [
      "Palindromes can have odd centers (one character) or even centers (between characters). Implementations may use separate radius arrays or transform the string with separators.",
      "Maintain the rightmost known palindrome. A center inside it can start with information from its mirror, capped by the known right boundary; then expand as needed.",
      "The algorithm takes O(n) time and O(n) space. Radius definitions vary, so document whether the center and separators are included."
    ],
    code: `static String longestPalindrome(String s) {
    int n = s.length(), bestStart = 0, bestLength = 0;
    int[] odd = new int[n], even = new int[n];
    int left = 0, right = -1;
    for (int i = 0; i < n; i++) {
        int radius = i > right ? 1 : Math.min(odd[left + right - i], right - i + 1);
        while (i - radius >= 0 && i + radius < n
                && s.charAt(i - radius) == s.charAt(i + radius)) radius++;
        odd[i] = radius;
        if (2 * radius - 1 > bestLength) {
            bestStart = i - radius + 1;
            bestLength = 2 * radius - 1;
        }
        if (i + radius - 1 > right) {
            left = i - radius + 1;
            right = i + radius - 1;
        }
    }
    left = 0; right = -1;
    for (int i = 0; i < n; i++) {
        int radius = i > right ? 0 : Math.min(even[left + right - i + 1], right - i + 1);
        while (i - radius - 1 >= 0 && i + radius < n
                && s.charAt(i - radius - 1) == s.charAt(i + radius)) radius++;
        even[i] = radius;
        if (2 * radius > bestLength) {
            bestStart = i - radius;
            bestLength = 2 * radius;
        }
        if (i + radius - 1 > right) {
            left = i - radius;
            right = i + radius - 1;
        }
    }
    return s.substring(bestStart, bestStart + bestLength);
}`,
    walkthrough: "For \"racecar\", the odd center is e at index 3: radius 4 covers indices 0 through 6. For \"abba\", the even center is between the two b characters and radius 2 covers the whole string. The method returns an empty string for empty input.",
    pitfalls: "The odd radius includes its center; the even radius counts characters on either side of the gap. The code compares UTF-16 code units and may return any longest palindrome if there are ties.",
    question: { title: "Odd center", prompt: "What is the center of the palindrome \"level\"?", example: "Output: v at index 2", hint: "An odd-length palindrome has one middle character." },
    secondQuestion: { title: "Even center", prompt: "Where is the center of \"abba\"?", example: "Output: between indices 1 and 2", hint: "An even-length palindrome has a center between two characters." },
    links: [{ title: "Longest Palindromic Substring", difficulty: "Medium", url: "https://leetcode.com/problems/longest-palindromic-substring/" }]
  },
  "w5-lesson-16": {
    overview: "Minimum-window substring finds the shortest contiguous segment of a source string containing the required characters, including multiplicities.",
    concepts: [
      "Build counts for the required characters, extend the right boundary until the window satisfies every required count, then shrink the left boundary while it remains valid.",
      "Track how many required character occurrences are still missing. A valid window can contain extra characters, but cannot omit required duplicates.",
      "With constant-time count updates, each boundary advances at most n times, giving O(n+m) time for source and target lengths n and m."
    ],
    code: `// Counts Java UTF-16 code units; returns "" if no window exists.
static String minWindow(String text, String target) {
    if (target.isEmpty()) return "";
    int[] need = new int[Character.MAX_VALUE + 1];
    for (int i = 0; i < target.length(); i++) need[target.charAt(i)]++;
    int missing = target.length(), left = 0, bestStart = 0;
    int bestLength = Integer.MAX_VALUE;
    for (int right = 0; right < text.length(); right++) {
        char added = text.charAt(right);
        if (need[added] > 0) missing--;
        need[added]--;
        while (missing == 0) {
            if (right - left + 1 < bestLength) {
                bestStart = left;
                bestLength = right - left + 1;
            }
            char removed = text.charAt(left++);
            need[removed]++;
            if (need[removed] > 0) missing++;
        }
    }
    return bestLength == Integer.MAX_VALUE
        ? "" : text.substring(bestStart, bestStart + bestLength);
}`,
    walkthrough: "For \"aabcbc\" and \"abc\", the first valid window is \"aabc\". Dropping its extra a gives \"abc\" at indices 1–3. For \"aaab\" and \"aab\", both a characters are required, so the shortest answer is \"aab\".",
    pitfalls: "Checking only distinct characters fails when the target contains duplicates. The code counts UTF-16 code units rather than Unicode code points; an empty target or a missing window returns an empty string.",
    question: { title: "Small window", prompt: "Find the shortest substring of \"aabc\" containing one a, b and c.", example: "Output: abc", hint: "After satisfying all three counts, move the left boundary right." },
    secondQuestion: { title: "Repeated requirement", prompt: "Does \"ab\" satisfy target \"aab\"?", example: "Output: no", hint: "The target requires two occurrences of a." },
    links: [{ title: "Minimum Window Substring", difficulty: "Hard", url: "https://leetcode.com/problems/minimum-window-substring/" }]
  },
  "w5-lesson-17": {
    overview: "A suffix array stores the starting indices of a string's suffixes in lexicographic order. It supports substring search and other advanced text queries.",
    concepts: [
      "For \"banana\", suffixes include \"banana\", \"anana\" and \"nana\". Sorting all suffixes conceptually yields indices [5,3,1,0,4,2].",
      "Binary search over sorted suffixes can locate a pattern range. Comparing a pattern to a suffix may cost O(m) per comparison for pattern length m.",
      "An LCP array records common-prefix lengths between neighbouring sorted suffixes and supports repeated-substring analysis. Practical suffix-array construction methods avoid naively materializing and sorting all suffix strings."
    ],
    code: `// "banana" sorted suffixes: a, ana, anana, banana, na, nana
int[] suffixArray = {5, 3, 1, 0, 4, 2};`,
    walkthrough: "The smallest suffix is \"a\" at index 5; the next is \"ana\" at index 3.",
    pitfalls: "This example illustrates the representation rather than construction. Substring allocation in a naive approach can consume substantial time and memory.",
    question: { title: "List suffixes", prompt: "List the non-empty suffixes of \"aba\" in lexicographic order.", example: "Output: a, aba, ba", hint: "Write the suffix starting at each index, then sort." },
    secondQuestion: { title: "Suffix indices", prompt: "Give the suffix array for \"aba\".", example: "Output: [2, 0, 1]", hint: "Use the starting indices of the sorted suffixes." },
    links: []
  }
};
