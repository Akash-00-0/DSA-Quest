import type { LearningContent, PracticeQuestion } from "../lessonTypes";

export const additionalWorldOneQuestions: Record<string, PracticeQuestion> = {
  "w1-lesson-1": {
    title: "Count matches",
    prompt: "Describe an algorithm that counts how many times a target appears in a list of integers. Explain what happens when the list is empty.",
    example: "Input: [2, 4, 2], target 2 → Output: 2",
    hint: "Begin with a count of zero and examine each item once."
  },
  "w1-lesson-2": {
    title: "Compile and run",
    prompt: "Create a file named Main.java containing a public Main class that prints Ready. Compile and run it from a terminal.",
    example: "Output: Ready",
    hint: "Use javac Main.java first, then java Main."
  },
  "w1-lesson-3": {
    title: "Three lines",
    prompt: "Write a complete Java application that prints three different numbers on separate lines.",
    example: "Output:\n1\n2\n3",
    hint: "Put three println calls inside the main method."
  },
  "w1-lesson-4": {
    title: "Swap values",
    prompt: "Store two integers in variables, swap their values using a temporary variable, and print the new values.",
    example: "Input: a=3, b=8 → Output: a=8, b=3",
    hint: "Save the first value before overwriting it."
  },
  "w1-lesson-5": {
    title: "Read a full name",
    prompt: "Read a complete line containing a person's name and print a greeting that includes the name.",
    example: "Input: Ada Lovelace → Output: Hello, Ada Lovelace",
    hint: "Use nextLine rather than next to include spaces."
  },
  "w1-lesson-6": {
    title: "Divisible by both",
    prompt: "Given an integer, print true if it is divisible by both 2 and 3, otherwise print false.",
    example: "Input: 18 → Output: true",
    hint: "Combine two remainder comparisons using &&."
  },
  "w1-lesson-7": {
    title: "Day category",
    prompt: "Given a number from 1 to 7, with 1 representing Monday, print Weekday for 1–5 and Weekend for 6–7.",
    example: "Input: 6 → Output: Weekend",
    hint: "Use an if/else or group the appropriate cases in a switch."
  },
  "w1-lesson-8": {
    title: "Count digits",
    prompt: "Count the decimal digits in a non-negative integer. Treat zero as having one digit.",
    example: "Input: 1204 → Output: 4",
    hint: "Repeatedly divide by 10; handle zero separately or use a do-while loop."
  },
  "w1-lesson-9": {
    title: "Skip negatives",
    prompt: "Given an array of integers, sum values until the first zero, ignoring any negative values before it.",
    example: "Input: [3, -2, 4, 0, 9] → Output: 7",
    hint: "Use continue for negatives and break for zero."
  },
  "w1-lesson-10": {
    title: "Number triangle",
    prompt: "Given n, print n rows. On each row i, print the numbers from 1 through i separated by spaces.",
    example: "Input: 3 → Output:\n1\n1 2\n1 2 3",
    hint: "The outer loop selects a row and the inner loop counts up to that row."
  },
  "w1-lesson-11": {
    title: "Is even?",
    prompt: "Write a method isEven that takes an int and returns true when it is even. Call it for two different inputs.",
    example: "Input: 8 → Output: true; Input: 5 → Output: false",
    hint: "Return the result of a remainder comparison."
  },
  "w1-lesson-12": {
    title: "Overloaded sum",
    prompt: "Write two methods named sum: one accepts two int values, and one accepts three. Each returns their sum.",
    example: "Input: sum(2, 3, 4) → Output: 9",
    hint: "Distinguish the overloads by their number of parameters."
  },
  "w1-lesson-13": {
    title: "Reverse traversal",
    prompt: "Print an array's elements in reverse order without modifying the array.",
    example: "Input: [4, 7, 9] → Output: 9 7 4",
    hint: "Start at length - 1 and decrement the index until it reaches zero."
  },
  "w1-lesson-14": {
    title: "First and last",
    prompt: "Given a non-empty string, print its first and last characters.",
    example: "Input: \"quest\" → Output: q t",
    hint: "Use charAt(0) and charAt(length() - 1)."
  },
  "w1-lesson-15": {
    title: "Find the off-by-one",
    prompt: "A loop over an array uses i <= values.length. Explain the failure and correct the condition.",
    example: "Input: values=[4, 5] → corrected loop visits indices 0 and 1 only",
    hint: "The last valid index is one less than the array length."
  }
};

export const worldOneLessons: Record<string, LearningContent> = {
  "w1-lesson-1": {
    overview: "Programming means giving a computer precise instructions to transform input into useful output. A program is written in a language such as Java and executed by a computer.",
    concepts: [
      "An algorithm is a finite sequence of clear steps for solving a problem. For example, to find the largest number, keep the largest value seen so far and compare it with each remaining value.",
      "A data structure is a way to organize data. An array stores a sequence of values that can be accessed by index; other structures make different operations easier.",
      "DSA combines the two: pick a suitable structure, design an algorithm, test edge cases, and consider how its time and memory needs grow with input size."
    ],
    code: `int[] scores = {4, 9, 2};
int largest = scores[0];
for (int score : scores) {
    if (score > largest) largest = score;
}
System.out.println(largest); // 9`,
    walkthrough: "Start with 4. Comparing 9 replaces it; comparing 2 leaves 9 unchanged. This assumes the array contains at least one value.",
    pitfalls: "An algorithm needs a defined input, output and stopping condition. Do not access the first element of an empty array.",
    question: { title: "Find the smallest", prompt: "Given a non-empty list of integers, describe steps to find its smallest value. Then implement them in Java.", example: "Input: [8, 3, 5] → Output: 3", hint: "Keep the smallest value seen so far and update it when you find a smaller one." },
    links: []
  },
  "w1-lesson-2": {
    overview: "The JDK (Java Development Kit) contains the Java compiler and tools needed to build programs. VS Code is an editor; it uses an installed JDK to compile and run Java.",
    concepts: [
      "Install a supported JDK from a trusted vendor, then verify the installation in a new terminal with java -version and javac -version. The first runs Java; the second is the compiler.",
      "Install VS Code and its Java extension pack. Open a folder for your project, create Main.java and let the extension detect the JDK.",
      "From a terminal in that folder, run javac Main.java to produce Main.class, then java Main to run it. Compiler errors must be fixed before running."
    ],
    code: `java -version
javac -version
javac Main.java
java Main`,
    walkthrough: "The first two commands show the installed runtime and compiler versions. The last two compile and run a file named Main.java.",
    pitfalls: "If javac is not found, install a JDK (not only a runtime) and check your PATH. Restart the terminal after changing environment variables.",
    question: { title: "Check your setup", prompt: "Install a JDK and VS Code, then verify both Java commands in your terminal. Record the version and the steps you used in Notes.", example: "Expected: both commands print version information.", hint: "Open a fresh terminal after installation; VS Code's Java extensions can help select a JDK." },
    links: []
  },
  "w1-lesson-3": {
    overview: "A Java application starts at its main method. Source code is compiled into bytecode, which the Java Virtual Machine (JVM) executes.",
    concepts: [
      "A class groups code. If a class is public, its source file must use the same name: public class Main belongs in Main.java.",
      "public static void main(String[] args) is the conventional entry point. The JVM calls it when you run the class; args holds command-line arguments.",
      "Statements normally end with a semicolon. Curly braces group the class and method bodies; Java distinguishes uppercase and lowercase names."
    ],
    code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, DSA!");
    }
}`,
    walkthrough: "Save this as Main.java, compile with javac Main.java, and run java Main. println prints the message and starts a new line.",
    pitfalls: "Use straight double quotes around text and match every opening brace with a closing brace.",
    question: { title: "Introduce yourself", prompt: "Create a Java program that prints your name on one line and your learning goal on another.", example: "Output:\nAsha\nI want to learn DSA", hint: "Use two System.out.println statements inside main." },
    links: []
  },
  "w1-lesson-4": {
    overview: "A variable has a name, a type, and a value. Java checks types at compile time, helping catch incompatible operations before a program runs.",
    concepts: [
      "int stores whole numbers, long stores a larger range, double stores floating-point values, boolean stores true or false, and char stores one UTF-16 code unit. String is a reference type used for text.",
      "Declare a variable with its type and name; initialize it before reading it. Reassigning changes its value unless it is declared final.",
      "Integer division discards the fractional part: 7 / 2 is 3. Use a floating-point operand, such as 7.0 / 2, for 3.5. Fixed-size integer arithmetic can overflow."
    ],
    code: `int problems = 7;
double hours = 2.0;
double perHour = problems / hours;
boolean ready = problems > 0;
System.out.println(perHour); // 3.5`,
    walkthrough: "Because hours is double, Java performs floating-point division. The comparison produces a boolean.",
    pitfalls: "Choose a type that can hold the input and result; do not assume floating-point values represent all decimal fractions exactly.",
    question: { title: "Average score", prompt: "Given two integer scores, calculate their average as a double, including halves.", example: "Input: 7, 8 → Output: 7.5", hint: "Divide by 2.0 rather than 2. Consider integer overflow for very large scores." },
    links: []
  },
  "w1-lesson-5": {
    overview: "Programs often read input, process it, and display output. In Java, Scanner can read tokens from standard input, while System.out prints results.",
    concepts: [
      "Import java.util.Scanner, then create a Scanner from System.in. nextInt reads an integer token; next reads one whitespace-delimited word; nextLine reads the rest of a line.",
      "System.out.print does not add a newline, whereas println does. Format results carefully when a problem expects a specific output.",
      "After nextInt, the newline can remain in the input. Calling nextLine once consumes the rest of that line before reading a full line of text."
    ],
    code: `import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        int age = input.nextInt();
        input.nextLine(); // consume the rest of the line
        String name = input.nextLine();
        System.out.println(name + \" is \" + age);
    }
}`,
    walkthrough: "For input lines 12 and Mira, the program prints 'Mira is 12'. The first nextLine consumes the newline after 12.",
    pitfalls: "Input must match the requested type. Many online judges expect only the requested output, not extra prompts.",
    question: { title: "Read a rectangle", prompt: "Read two integers representing width and height, then print their product.", example: "Input: 4 3 → Output: 12", hint: "Read two values with nextInt and multiply them." },
    links: []
  },
  "w1-lesson-6": {
    overview: "Operators combine values or compare them. Arithmetic creates numbers, comparison produces booleans, and logical operators combine conditions.",
    concepts: [
      "Use +, -, *, / and % for arithmetic. For integers, / truncates toward zero; % gives the remainder. For example, 13 % 5 is 3.",
      "Comparisons such as ==, !=, < and >= produce boolean results. Use = to assign a value; == compares primitive values.",
      "&& means both conditions must be true; || means at least one must be true; ! negates a condition. Java short-circuits && and || when the result is already determined."
    ],
    code: `int n = 14;
boolean even = n % 2 == 0;
boolean inRange = n >= 1 && n <= 20;
System.out.println(even && inRange); // true`,
    walkthrough: "14 has remainder 0 when divided by 2, and it lies between 1 and 20, so both conditions are true.",
    pitfalls: "Do not divide or take the remainder by zero. Parentheses make a complex expression easier to read.",
    question: { title: "Last digit", prompt: "For a non-negative integer, print its final decimal digit.", example: "Input: 347 → Output: 7", hint: "Use the remainder after division by 10." },
    links: []
  },
  "w1-lesson-7": {
    overview: "Conditionals choose which code to run. Use if and else for boolean tests, and switch when selecting among discrete cases.",
    concepts: [
      "An if block executes only when its condition is true. An else-if chain tests alternatives in order; an optional else handles everything not matched.",
      "A traditional switch selects a case based on a value. Use break to prevent falling through to the next case, unless fall-through is intentional.",
      "Consider boundaries explicitly. For example, decide which branch handles zero and whether an endpoint belongs inside a range."
    ],
    code: `int n = -3;
if (n > 0) {
    System.out.println(\"positive\");
} else if (n < 0) {
    System.out.println(\"negative\");
} else {
    System.out.println(\"zero\");
}`,
    walkthrough: "The first condition is false and the second is true, so the program prints negative.",
    pitfalls: "Order overlapping conditions from the most specific to the most general. Use == for primitive comparisons, not assignment.",
    question: { title: "Ticket price", prompt: "Print 5 for ages under 12, 8 for ages 12 through 17, and 12 for ages 18 or above. Assume age is non-negative.", example: "Input: 12 → Output: 8", hint: "Check age < 12 first, then age < 18." },
    links: [{ title: "Fizz Buzz", difficulty: "Easy", url: "https://leetcode.com/problems/fizz-buzz/" }]
  },
  "w1-lesson-8": {
    overview: "A loop repeats a block while a condition holds. Loops are essential for examining every item in an array or repeating a calculation.",
    concepts: [
      "A for loop groups initialization, condition and update: for (int i = 0; i < n; i++). It is useful when the number of iterations is known.",
      "A while loop checks its condition before each iteration. A do-while loop checks after its body, so the body runs at least once.",
      "Track the loop variable and ensure it eventually makes the condition false. A trace table can show the variable and result after each iteration."
    ],
    code: `int sum = 0;
for (int i = 1; i <= 4; i++) {
    sum += i;
}
System.out.println(sum); // 10`,
    walkthrough: "The loop adds 1, 2, 3 and 4. When i becomes 5 the condition is false and the loop stops.",
    pitfalls: "Confusing < and <= causes off-by-one errors. Check whether the loop also behaves correctly for zero iterations.",
    question: { title: "Sum the even numbers", prompt: "Given a non-negative integer n, sum all even integers from 1 through n.", example: "Input: 7 → Output: 12 (2 + 4 + 6)", hint: "Start at 2 and increase the loop variable by 2." },
    links: [{ title: "Fizz Buzz", difficulty: "Easy", url: "https://leetcode.com/problems/fizz-buzz/" }]
  },
  "w1-lesson-9": {
    overview: "break and continue change the flow inside a loop. They help express early exits and skipped iterations without changing the loop's overall purpose.",
    concepts: [
      "break immediately exits the nearest enclosing loop (or switch). For example, stop searching once the target is found.",
      "continue skips the remaining statements in the current iteration and proceeds to the next iteration. In a for loop, the update runs before the next condition check.",
      "In nested loops, an unlabeled break or continue affects only the innermost loop. Java also supports labels when you explicitly need an outer loop."
    ],
    code: `for (int i = 1; i <= 6; i++) {
    if (i == 3) continue;
    if (i == 5) break;
    System.out.print(i + \" \");
} // 1 2 4`,
    walkthrough: "The loop skips 3, prints 4, then exits when i is 5. It never reaches 6.",
    pitfalls: "In a while loop, ensure a continue does not skip the update needed to make progress, or the loop may never terminate.",
    question: { title: "First multiple", prompt: "Given positive integers n and k, find the first multiple of k in the range 1 through n, or print -1 if none exists.", example: "Input: n=3, k=5 → Output: -1", hint: "Check each number and break when you find a match. Keep a default result of -1." },
    links: []
  },
  "w1-lesson-10": {
    overview: "Pattern programming builds shapes one row at a time. Nested loops make the relationship between rows, columns, and printed characters visible.",
    concepts: [
      "The outer loop usually controls the current row. An inner loop prints the characters belonging to that row.",
      "Derive the number of characters from the row index. A triangle with rows numbered from 1 prints row stars on each row.",
      "Print a newline after completing a row. For aligned patterns, calculate the number of spaces separately from the number of stars."
    ],
    code: `for (int row = 1; row <= 3; row++) {
    for (int col = 1; col <= row; col++) {
        System.out.print(\"*\");
    }
    System.out.println();
}`,
    walkthrough: "The inner loop prints 1, then 2, then 3 stars; println moves to the next row after each group.",
    pitfalls: "Use print inside a row and println after the inner loop. Check the first and last rows for off-by-one errors.",
    question: { title: "Descending triangle", prompt: "Given n, print n rows of stars, starting with n stars and removing one star per row.", example: "Input: 3 → Output:\n***\n**\n*", hint: "Count rows down from n to 1, printing row stars each time." },
    links: []
  },
  "w1-lesson-11": {
    overview: "Methods give a name to reusable behavior. Parameters are inputs to a method; a return value sends a result back to its caller.",
    concepts: [
      "A method declaration specifies a return type, name, parameter types, and body. void means the method does not return a value.",
      "Call a static method from main using its name and arguments. Arguments must match the parameter types and order.",
      "Local variables exist within their scope. Java passes argument values by value; for object references the copied value still refers to the same object."
    ],
    code: `static int square(int value) {
    return value * value;
}
// Inside main:
int result = square(4);
System.out.println(result); // 16`,
    walkthrough: "The call passes 4 to value, computes 4 * 4, and returns 16 to the caller. Place square inside the class, outside main.",
    pitfalls: "Every path through a non-void method must return a compatible value. A method definition cannot be nested inside main.",
    question: { title: "Larger of two", prompt: "Write a method maxOfTwo that accepts two int values and returns the larger one.", example: "Input: 4, 9 → Output: 9", hint: "Use an if statement or a conditional expression; equal values should still return that value." },
    links: []
  },
  "w1-lesson-12": {
    overview: "Method overloading allows methods in the same class to share a name when their parameter lists differ. Java selects an applicable overload at compile time.",
    concepts: [
      "Overloads can differ in the number or types of parameters. For example, area(int side) and area(int width, int height) describe related operations.",
      "The return type alone does not distinguish overloads. Changing only int to double in the return type creates a duplicate method signature.",
      "The compiler chooses an applicable overload based on argument types and permitted conversions. Keep overloads conceptually related to avoid confusion."
    ],
    code: `static int area(int side) {
    return side * side;
}
static int area(int width, int height) {
    return width * height;
}
// area(3) is 9; area(3, 4) is 12`,
    walkthrough: "One argument selects the square overload; two arguments select the rectangle overload.",
    pitfalls: "Overloading is different from overriding, which involves inherited methods. Return type alone cannot distinguish overloads.",
    question: { title: "Overload a greeting", prompt: "Write greet(String name) and greet(String name, int count). The first prints once; the second prints the greeting count times.", example: "Input: greet(\"Lee\", 2) → two greeting lines", hint: "Give the methods different parameter counts and use a loop in the second." },
    links: []
  },
  "w1-lesson-13": {
    overview: "An array stores a fixed number of values of one element type. Indexing begins at zero, making arrays a fundamental way to represent ordered input.",
    concepts: [
      "Create an array with a literal such as int[] a = {3, 6, 9}, or allocate one with new int[3]. Its length is available as a.length.",
      "Valid indices run from 0 to a.length - 1. Access and update an element with a[index]; an invalid index throws an exception.",
      "Traverse with a for loop when you need the index, or an enhanced for loop when you only need each value. Decide what to do for an empty array."
    ],
    code: `int[] a = {3, 6, 9};
int sum = 0;
for (int i = 0; i < a.length; i++) {
    sum += a[i];
}
System.out.println(sum); // 18`,
    walkthrough: "The loop visits indices 0, 1 and 2, adding each value. It stops before index 3, which is outside the array.",
    pitfalls: "Array length is fixed after creation. Avoid using <= a.length as the loop condition.",
    question: { title: "Count above a threshold", prompt: "Given an integer array and a threshold, count how many values are strictly greater than the threshold.", example: "Input: [2, 5, 5, 8], threshold 4 → Output: 3", hint: "Start a counter at zero and inspect each element once." },
    links: [
      { title: "Two Sum", difficulty: "Easy", url: "https://leetcode.com/problems/two-sum/" },
      { title: "Product of Array Except Self", difficulty: "Medium", url: "https://leetcode.com/problems/product-of-array-except-self/" },
      { title: "First Missing Positive", difficulty: "Hard", url: "https://leetcode.com/problems/first-missing-positive/" }
    ]
  },
  "w1-lesson-14": {
    overview: "A String represents text. In Java strings are immutable: operations that appear to change a string produce a new value instead.",
    concepts: [
      "Use length() to get the number of UTF-16 code units and charAt(i) to access one code unit by zero-based index. Valid indices are less than length().",
      "Use equals to compare string contents, not ==, which compares references. String methods such as substring return new strings.",
      "For repeated modifications, StringBuilder can be more convenient than repeatedly constructing new strings. Unicode characters outside the basic multilingual plane can occupy two UTF-16 code units."
    ],
    code: `String word = \"code\";
for (int i = 0; i < word.length(); i++) {
    System.out.println(word.charAt(i));
}
System.out.println(word.equals(\"code\")); // true`,
    walkthrough: "The loop prints c, o, d and e on separate lines. equals checks the contents of the two strings.",
    pitfalls: "An empty string has length 0, so charAt(0) is invalid. Avoid using == for content equality.",
    question: { title: "Count vowels", prompt: "Count lowercase English vowels in a string containing only lowercase English letters.", example: "Input: \"quest\" → Output: 2", hint: "Traverse the string and compare each character with a, e, i, o and u." },
    links: [
      { title: "Valid Palindrome", difficulty: "Easy", url: "https://leetcode.com/problems/valid-palindrome/" },
      { title: "Longest Substring Without Repeating Characters", difficulty: "Medium", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { title: "Minimum Window Substring", difficulty: "Hard", url: "https://leetcode.com/problems/minimum-window-substring/" }
    ]
  },
  "w1-lesson-15": {
    overview: "Debugging is the process of finding and correcting a program's mistakes. Understanding variables, method calls, and references helps explain what the program actually does.",
    concepts: [
      "Reproduce a problem with a small input, predict the expected output, then compare it with the actual output. Read compiler errors and exception stack traces from the relevant line.",
      "Set a breakpoint in VS Code and run the debugger. Step over a line, inspect local variables, and step into a method when you need to understand its behavior.",
      "Each method call has its own local variables. Objects and arrays are accessed through references; two variables can refer to the same array, so an update through one is visible through the other."
    ],
    code: `int[] first = {2, 4};
int[] second = first;
second[0] = 9;
System.out.println(first[0]); // 9`,
    walkthrough: "first and second hold references to the same array. Updating its first element via second is visible through first.",
    pitfalls: "A reference assignment does not copy an array. Use first.clone() when you need a separate shallow copy of a one-dimensional array.",
    question: { title: "Trace an alias", prompt: "Before running the code, predict the two printed values: int[] a = {5}; int[] b = a; b[0] = 7; print a[0], then b[0]. Explain why.", example: "Expected output: 7, 7", hint: "Both variables refer to the same array; draw one array with two arrows pointing to it." },
    links: []
  }
};
