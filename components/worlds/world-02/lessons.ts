import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldTwoLessons: Record<string, Topic> = {
  "w2-lesson-1": {
    overview: "A number system represents values using positional digits. In base b, each position represents a power of b, and valid digit values range from 0 to b − 1.",
    concepts: [
      "Decimal uses base 10, binary base 2, octal base 8 and hexadecimal base 16. For example, binary 1011 equals 1×8 + 0×4 + 1×2 + 1 = 11 in decimal.",
      "To convert a non-negative integer from decimal to binary, repeatedly divide by 2, record each remainder, then read the remainders in reverse. Zero is represented as 0.",
      "Java supports binary literals with 0b and hexadecimal literals with 0x. Integer.toBinaryString converts an int to its binary representation."
    ],
    code: `int value = 0b1011;
System.out.println(value); // 11
System.out.println(Integer.toBinaryString(13)); // 1101`,
    walkthrough: "The binary digits 1011 have place values 8, 4, 2 and 1, so their sum is 11. Decimal 13 is binary 1101.",
    pitfalls: "Binary representations of negative Java ints use two's-complement bit patterns; they are not simply a minus sign followed by magnitude.",
    question: { title: "Binary to decimal", prompt: "Convert binary 11010 to decimal by adding the active place values.", example: "Input: 11010₂ → Output: 26₁₀", hint: "The active place values are 16, 8 and 2." },
    secondQuestion: { title: "Decimal to binary", prompt: "Convert the non-negative decimal number 19 to binary using repeated division.", example: "Input: 19 → Output: 10011", hint: "Record the remainders after dividing by 2, then reverse them." },
    links: [{ title: "Excel Sheet Column Number", difficulty: "Easy", url: "https://leetcode.com/problems/excel-sheet-column-number/" }]
  },
  "w2-lesson-2": {
    overview: "Parity describes whether an integer is even or odd. A prime is an integer greater than 1 with exactly two positive divisors, while a composite integer greater than 1 has more than two.",
    concepts: [
      "An even integer is divisible by 2; an odd integer is not. In Java, n % 2 == 0 tests evenness, including for negative integers.",
      "To check primality for n > 1, try divisors from 2 through the integer square root of n. A composite number must have a factor at or below its square root.",
      "Neither 0 nor 1 is prime or composite. The number 2 is prime and is the only even prime."
    ],
    code: `static boolean isPrime(int n) {
    if (n < 2) return false;
    for (int d = 2; d <= n / d; d++) {
        if (n % d == 0) return false;
    }
    return true;
}`,
    walkthrough: "For 29, test 2, 3, 4 and 5. None divides 29, so it is prime. The division-based bound avoids overflowing d*d.",
    pitfalls: "Java's remainder for negative odd values can be -1; test n % 2 != 0 rather than n % 2 == 1.",
    question: { title: "Prime check", prompt: "Determine whether 49 is prime, and name a divisor if it is not.", example: "Input: 49 → Output: composite", hint: "Check divisors through 7." },
    secondQuestion: { title: "Count evens", prompt: "Count even values in an integer array, including negative numbers and zero.", example: "Input: [-4, -3, 0, 7, 8] → Output: 3", hint: "Use n % 2 == 0 for each value." },
    links: []
  },
  "w2-lesson-3": {
    overview: "A factor divides an integer without a remainder. A multiple of a number is obtained by multiplying it by an integer.",
    concepts: [
      "For positive n, a positive divisor d satisfies n % d == 0. For example, the positive factors of 12 are 1, 2, 3, 4, 6 and 12.",
      "Divisors occur in pairs: if d divides n, then n / d is also a divisor. Checking only up to the square root finds every pair.",
      "When n is a perfect square, its square root pairs with itself and must be counted only once."
    ],
    code: `int n = 36;
int count = 0;
for (int d = 1; d <= n / d; d++) {
    if (n % d == 0) {
        count += d == n / d ? 1 : 2;
    }
}
System.out.println(count); // 9`,
    walkthrough: "The divisor pairs of 36 are (1,36), (2,18), (3,12), (4,9) and (6,6). Count the last pair once.",
    pitfalls: "The example assumes n > 0. Define what you mean for zero and negative inputs before implementing a general factor function.",
    question: { title: "List factors", prompt: "List the positive factors of 18 in ascending order.", example: "Input: 18 → Output: 1, 2, 3, 6, 9, 18", hint: "Test each candidate for zero remainder." },
    secondQuestion: { title: "Count divisors", prompt: "Count the positive divisors of a positive integer.", example: "Input: 16 → Output: 5", hint: "Count both divisors in each pair, except the square-root pair." },
    links: []
  },
  "w2-lesson-4": {
    overview: "Prime factorisation writes an integer greater than 1 as a product of primes. This representation is unique apart from factor order.",
    concepts: [
      "Repeatedly divide by each candidate divisor while it divides the remaining number. Record each division; repeated prime factors appear multiple times.",
      "Test candidates while d ≤ remaining / d. If the remaining value is greater than 1 afterwards, it is itself a prime factor.",
      "Factorisation helps compute divisor counts, GCD and LCM. For n = p^a × q^b, the number of positive divisors is (a+1)(b+1)."
    ],
    code: `int n = 60;
for (int d = 2; d <= n / d; d++) {
    while (n % d == 0) {
        System.out.print(d + \" \");
        n /= d;
    }
}
if (n > 1) System.out.print(n); // 2 2 3 5`,
    walkthrough: "60 becomes 30 and then 15 after dividing by 2 twice; dividing by 3 leaves 5, which is the final prime factor.",
    pitfalls: "The factorisation of 1 is empty. Do not treat 1 as a prime factor.",
    question: { title: "Factor 84", prompt: "List the prime factors of 84, including repetitions.", example: "Input: 84 → Output: 2, 2, 3, 7", hint: "Divide by 2 until no longer possible, then try the next candidates." },
    secondQuestion: { title: "Divisors from powers", prompt: "Use 72 = 2³ × 3² to calculate its number of positive divisors.", example: "Input: 72 → Output: 12", hint: "For each prime exponent, choose any exponent from zero through that value." },
    links: []
  },
  "w2-lesson-5": {
    overview: "The greatest common divisor (GCD) is the largest positive integer dividing both numbers. Euclid's algorithm finds it using repeated remainders.",
    concepts: [
      "For non-negative a and b, gcd(a,b) = gcd(b,a % b) when b is nonzero. When b becomes zero, a is the GCD.",
      "The algorithm works because the common divisors of a and b are exactly the common divisors of b and a − qb, where q is an integer quotient.",
      "A common convention is gcd(a,0)=a for non-negative a, including gcd(0,0)=0. The number of remainder steps is logarithmic in the input magnitude."
    ],
    code: `static int gcd(int a, int b) {
    while (b != 0) {
        int remainder = a % b;
        a = b;
        b = remainder;
    }
    return a;
} // assumes a, b >= 0`,
    walkthrough: "gcd(48,18) becomes gcd(18,12), gcd(12,6), then gcd(6,0), giving 6.",
    pitfalls: "Normalize negative inputs carefully; Math.abs(Integer.MIN_VALUE) overflows as an int.",
    question: { title: "Trace Euclid", prompt: "Use the Euclidean algorithm to find gcd(30, 21), showing each remainder.", example: "Input: 30, 21 → Output: 3", hint: "30 % 21 = 9; continue with 21 and 9." },
    secondQuestion: { title: "Simplify a fraction", prompt: "Reduce a fraction with positive numerator and denominator to lowest terms.", example: "Input: 18/24 → Output: 3/4", hint: "Divide both values by their GCD." },
    links: [{ title: "Greatest Common Divisor of Strings", difficulty: "Easy", url: "https://leetcode.com/problems/greatest-common-divisor-of-strings/" }]
  },
  "w2-lesson-6": {
    overview: "The least common multiple (LCM) of two positive integers is the smallest positive integer divisible by both.",
    concepts: [
      "For positive a and b, gcd(a,b) × lcm(a,b) = a × b. Therefore compute lcm as (a / gcd(a,b)) × b.",
      "Dividing before multiplying reduces the chance of overflow, but does not eliminate it. Use a sufficiently wide type and check the range when needed.",
      "A common programming convention defines lcm(a,0) as 0. State the convention explicitly when inputs can contain zero."
    ],
    code: `int a = 12, b = 18;
// gcd is the non-negative Euclidean method from the previous topic.
long lcm = (long) (a / gcd(a, b)) * b;
System.out.println(lcm); // 36`,
    walkthrough: "gcd(12,18) is 6. Divide 12 by 6, then multiply by 18 to obtain 36.",
    pitfalls: "The displayed formula assumes positive inputs. Handle the both-zero case before dividing by gcd and account for overflow.",
    question: { title: "Find the LCM", prompt: "Calculate the least common multiple of 8 and 12.", example: "Input: 8, 12 → Output: 24", hint: "Their GCD is 4." },
    secondQuestion: { title: "Meeting schedules", prompt: "Two events repeat every 4 and 6 days. If both happen today, after how many days will they next coincide?", example: "Input: 4, 6 → Output: 12", hint: "Find the smallest positive common multiple." },
    links: []
  },
  "w2-lesson-7": {
    overview: "The sieve of Eratosthenes finds all primes up to a limit by marking multiples of each prime as composite.",
    concepts: [
      "Create a boolean array for values 0 through n. Treat 0 and 1 as non-prime; for each unmarked p from 2 through √n, mark its multiples.",
      "Start marking at p × p: any smaller multiple of p already has a smaller prime factor. Marking each prime's multiples gives O(n log log n) time and O(n) space.",
      "Use a wider multiplication or a safe division bound when computing p × p near integer limits."
    ],
    code: `int n = 20;
boolean[] composite = new boolean[n + 1];
for (int p = 2; p <= n / p; p++) {
    if (!composite[p]) {
        for (int m = p * p; m <= n; m += p) composite[m] = true;
    }
}
for (int i = 2; i <= n; i++)
    if (!composite[i]) System.out.print(i + \" \");`,
    walkthrough: "The first pass marks multiples of 2 starting at 4; the next unmarked candidate 3 marks multiples starting at 9. Remaining unmarked values from 2 to 20 are prime.",
    pitfalls: "Do not report 0 or 1 as prime. A boolean array of size n+1 needs sufficient memory.",
    question: { title: "Primes up to 15", prompt: "List every prime not greater than 15.", example: "Input: 15 → Output: 2, 3, 5, 7, 11, 13", hint: "Mark multiples of 2 and 3, leaving the primes." },
    secondQuestion: { title: "Why start at the square?", prompt: "Explain why the sieve can start marking multiples of 5 at 25 rather than 10.", example: "For example, 15 was already marked as a multiple of 3.", hint: "Every smaller multiple 5 × k has k < 5." },
    links: [{ title: "Count Primes", difficulty: "Medium", url: "https://leetcode.com/problems/count-primes/" }]
  },
  "w2-lesson-8": {
    overview: "Modular arithmetic groups integers by their remainders modulo a positive integer. It is useful when only a remainder matters or a problem requests an answer modulo m.",
    concepts: [
      "For m > 0, numbers a and b are congruent modulo m if m divides a − b. For example, 17 and 5 are congruent modulo 12.",
      "Addition and multiplication can be reduced along the way: (a+b) mod m equals ((a mod m)+(b mod m)) mod m. The analogous rule holds for multiplication.",
      "Java's % is a remainder operator and can return a negative value for a negative dividend. Math.floorMod(a,m) produces a non-negative result for positive m."
    ],
    code: `int m = 7;
int a = Math.floorMod(-3, m); // 4
int b = 5;
int sum = (a + b) % m;
System.out.println(sum); // 2`,
    walkthrough: "-3 is congruent to 4 modulo 7. Adding 5 gives 9, whose remainder modulo 7 is 2.",
    pitfalls: "Reducing operands does not prevent overflow in an intermediate multiplication; use a wider type or an appropriate modular multiplication method.",
    question: { title: "Clock arithmetic", prompt: "A clock reads 10 on a 12-hour cycle. What number does it show after 5 hours? Represent 12 as 0 when calculating.", example: "Input: 10, 5 → Output: 3", hint: "Compute (10 + 5) modulo 12." },
    secondQuestion: { title: "Negative remainder", prompt: "Find the non-negative remainder of -8 modulo 5.", example: "Input: -8, modulus 5 → Output: 2", hint: "Add a multiple of 5 until the equivalent value lies from 0 through 4." },
    links: []
  },
  "w2-lesson-9": {
    overview: "Fast exponentiation computes powers by repeatedly squaring a base and halving the exponent. It uses logarithmically many iterations for a non-negative integer exponent.",
    concepts: [
      "When the exponent is odd, multiply the result by the current base. Square the base and halve the exponent each iteration.",
      "Maintain the invariant that result × base^exponent equals the original power. Stop when exponent reaches zero; any nonzero base to the zero power is 1.",
      "For modular exponentiation, take the modulus after multiplication. Choose a type large enough for each intermediate product."
    ],
    code: `static long power(long base, int exponent) {
    long result = 1;
    while (exponent > 0) {
        if ((exponent & 1) == 1) result *= base;
        exponent /= 2;
        if (exponent > 0) base *= base;
    }
    return result;
} // assumes exponent >= 0 and no overflow`,
    walkthrough: "For 2⁵, take 2 into the result, square the base to 4, then square to 16 and multiply: 2 × 16 = 32.",
    pitfalls: "This integer version does not handle negative exponents and can overflow long. Use modular arithmetic or a different numeric representation where appropriate.",
    question: { title: "Trace a power", prompt: "Use repeated squaring to calculate 3⁴.", example: "Input: 3, 4 → Output: 81", hint: "Square 3 to get 9, then square 9." },
    secondQuestion: { title: "Power modulo", prompt: "Compute 2¹⁰ modulo 7.", example: "Input: 2, 10, 7 → Output: 2", hint: "Reduce intermediate products modulo 7; 2³ is congruent to 1." },
    links: [{ title: "Pow(x, n)", difficulty: "Medium", url: "https://leetcode.com/problems/powx-n/" }]
  },
  "w2-lesson-10": {
    overview: "Permutations count arrangements where order matters; combinations count selections where order does not matter.",
    concepts: [
      "The factorial n! is n × (n−1) × ... × 1, with 0! = 1. For n distinct items, n! counts all their arrangements.",
      "The number of ordered selections of r from n distinct items is P(n,r) = n!/(n−r)!. The number of unordered selections is C(n,r) = n!/(r!(n−r)!).",
      "These formulas assume 0 ≤ r ≤ n and no repeated selection. Different constraints, such as repeated values, change the count."
    ],
    code: `// Count unordered pairs among 5 distinct items.
int n = 5;
int pairs = n * (n - 1) / 2;
System.out.println(pairs); // 10`,
    walkthrough: "There are 5 × 4 ordered choices of two distinct items, but each unordered pair appears twice, so there are 10 pairs.",
    pitfalls: "Factorials grow quickly and overflow fixed-width integers. Integer division must be applied in a way that preserves exactness.",
    question: { title: "Arrange three", prompt: "How many different orders can three distinct books be placed in?", example: "Input: 3 books → Output: 6", hint: "There are 3 choices for the first place, then 2, then 1." },
    secondQuestion: { title: "Choose a pair", prompt: "How many ways can two distinct people be selected from a group of four?", example: "Input: 4 choose 2 → Output: 6", hint: "Divide ordered selections by 2 because order does not matter." },
    links: []
  },
  "w2-lesson-11": {
    overview: "A logarithm reverses exponentiation: log₂ n asks what power of 2 produces n. Mathematical induction proves a statement for all integers in a specified range.",
    concepts: [
      "Repeatedly halving a positive input reaches 1 in O(log n) steps. This explains the number of iterations in binary search.",
      "An induction proof establishes a base case, assumes the statement for an arbitrary n, then proves it for n+1 using that assumption.",
      "For example, the sum 1 + ... + n = n(n+1)/2 holds at n=1; adding n+1 to the assumed formula yields (n+1)(n+2)/2."
    ],
    code: `int n = 16;
int steps = 0;
while (n > 1) {
    n /= 2;
    steps++;
}
System.out.println(steps); // 4`,
    walkthrough: "16 becomes 8, 4, 2 and 1, taking four halvings. This matches log₂ 16 = 4.",
    pitfalls: "The induction step must prove the next case from the hypothesis; checking a few examples alone is not a proof.",
    question: { title: "Halving", prompt: "How many halvings take 32 to 1?", example: "Input: 32 → Output: 5", hint: "Trace 32, 16, 8, 4, 2, 1." },
    secondQuestion: { title: "Induction base", prompt: "Check the base case n=1 for the formula 1 + ... + n = n(n+1)/2.", example: "Input: n=1 → both sides equal 1", hint: "Substitute 1 into both sides." },
    links: []
  },
  "w2-lesson-12": {
    overview: "Bitwise operators work on the individual bits of integer values. They are useful for masks, parity checks and compact state representations.",
    concepts: [
      "AND (&) keeps a 1 only when both bits are 1. OR (|) keeps a 1 when either bit is 1. XOR (^) keeps a 1 when bits differ.",
      "A mask 1 << k selects bit k, counting from zero. Test whether that bit is set with (n & (1 << k)) != 0.",
      "For a positive integer n, n & (n−1) clears its lowest set bit. Repeating this operation counts set bits in a number."
    ],
    code: `int n = 13; // binary 1101
int count = 0;
while (n != 0) {
    n &= n - 1;
    count++;
}
System.out.println(count); // 3`,
    walkthrough: "13 (1101) becomes 12 (1100), then 8 (1000), then 0, so three set bits were cleared.",
    pitfalls: "Java int shifts use only the low five bits of the shift distance; use long and 1L << k when working with appropriate long bit positions.",
    question: { title: "Test a bit", prompt: "Is bit 2 set in decimal 10, where the least significant bit is bit 0?", example: "Input: n=10, bit=2 → Output: false", hint: "10 is binary 1010; bit 2 has value 4." },
    secondQuestion: { title: "Count bits", prompt: "Count the set bits in the binary representation of positive integer 11.", example: "Input: 11 → Output: 3", hint: "11 is binary 1011." },
    links: [{ title: "Number of 1 Bits", difficulty: "Easy", url: "https://leetcode.com/problems/number-of-1-bits/" }]
  }
};
