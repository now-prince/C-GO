import type { TopicLessonContent } from '../../types/syllabus';

export const SECTION_B1_LESSONS: Record<string, TopicLessonContent> = {
  'b1-intro-structure': {
    introduction:
      'C is a fast, portable, procedural language. Every C program follows a standard structure starting at main().',
    simpleExplanation:
      'A C program is like a letter: headers at the top (#include), the main body where action starts (int main(void)), and return 0; at the bottom to sign off.',
    examDefinition:
      'C is a structured, middle-level, procedural programming language developed by Dennis Ritchie in 1972. Every C program consists of preprocessor directives, optional global declarations, and functions, with main() as the mandatory entry point.',
    detailedExplanation: [
      'C is called "middle-level" because it combines high-level control structures (loops, functions) with low-level memory access (pointers). Compilation runs in four stages: Preprocessing -> Compilation -> Assembly -> Linking.'
    ],
    subtopics: [
      {
        title: 'Structure of a C Program',
        explanation: 'Standard sections from top to bottom:',
        points: [
          'Documentation: /* multi-line */ or // single-line comments.',
          'Preprocessor: #include <stdio.h> for standard I/O.',
          'main() function: int main(void) { declarations; statements; return 0; }.',
          'User-defined functions: Optional helper functions below main().'
        ]
      }
    ],
    syntax: [
      {
        label: 'Standard C11 Skeleton',
        syntax: `#include <stdio.h>

int main(void) {
    int x = 10;
    printf("x = %d\\n", x);
    return 0;
}`
      }
    ],
    examples: [
      {
        title: 'Basic Annotated C Program',
        problemStatement: 'Display a greeting and the sum of two integers.',
        code: `#include <stdio.h>

int main(void) {
    int a = 15, b = 25;
    int sum = a + b;

    printf("Sum = %d\\n", sum);
    return 0;
}`,
        expectedOutput: `Sum = 40`,
        approach: 'Include <stdio.h>, declare variables, compute sum, print it, and return 0.',
        lineExplanations: [
          '#include <stdio.h> provides printf().',
          'return 0; tells the OS the program succeeded.'
        ]
      }
    ],
    questions: [
      {
        id: 'b1-q1',
        category: 'Definition',
        question: 'Why is C called a middle-level language?',
        answer:
          'C supports high-level features (functions, loops) while also allowing low-level memory and bit manipulation (pointers, bitwise operators).\n\nRemember with an analogy: An SUV drives smoothly on city highways (high-level) yet can still handle rough off-road trails (low-level).'
      },
      {
        id: 'b1-q2',
        category: 'Conceptual',
        question: 'What is the role of main() and return 0;?',
        answer:
          'main() is the mandatory starting point of execution. return 0; exits main() and signals to the operating system that the program finished without errors.\n\nRemember with an analogy: main() is the front door of a building where every visitor enters, and return 0; is signing out safely at the reception desk.'
      },
      {
        id: 'b1-q3',
        category: 'Conceptual',
        question: 'What are the four stages of building a C program?',
        answer:
          'Preprocessing (#include/#define) -> Compilation (to object code) -> Linking (combining libraries like stdio) -> Execution.\n\nRemember with an analogy: Preparing a book—editing the draft (preprocessing), printing pages (compiling), binding them with the cover (linking), and reading it (execution).'
      },
      {
        id: 'b1-q4',
        category: 'Difference',
        question: 'Differentiate between // and /* ... */ comments.',
        answer:
          '// comments out the rest of a single line. /* ... */ comments out multiple lines and cannot be nested.\n\nRemember with an analogy: // is a quick sticky note on one line, while /* ... */ is putting a whole paragraph inside brackets.'
      }
    ],
    revision: {
      summaryPoints: [
        'Entry point: int main(void) ... return 0;.',
        'Every statement ends with a semicolon (;).',
        'Build flow: Preprocess -> Compile -> Link -> Execute.'
      ]
    }
  },

  'b2-data-types-variables': {
    introduction:
      'Data types tell C what kind of data a variable holds and how much memory to reserve.',
    simpleExplanation:
      'A variable is a labelled storage box, and its data type decides what fits inside—whole numbers (int), decimals (float/double), or a character (char).',
    examDefinition:
      'A data type specifies the size, range, and valid operations for data. A variable is a named memory location whose value can change. Type conversion converts a value from one type to another, either implicitly (by the compiler) or explicitly using a cast.',
    detailedExplanation: [
      'Modifiers (short, long, signed, unsigned) adjust integer range/size. Identifiers must start with a letter or underscore (_), cannot be keywords, and are case-sensitive. Use const to make a variable read-only.'
    ],
    subtopics: [
      {
        title: 'Basic Types & Type Conversion',
        explanation: 'Core types and casting rules:',
        points: [
          'char (1 byte, %c), int (typically 4 bytes, %d), float (4 bytes, %f), double (8 bytes, %lf in scanf), void (no value).',
          'Implicit conversion: Smaller type promotes to larger type automatically (int + double -> double).',
          'Explicit cast: (double) a / b forces floating-point division.'
        ]
      }
    ],
    syntax: [
      {
        label: 'Variables, const, and Explicit Cast',
        syntax: `const double PI = 3.14159;
int a = 7, b = 2;
double avg = (double) a / b;  /* 3.5 */`
      }
    ],
    examples: [
      {
        title: 'Integer Division vs Explicit Casting',
        problemStatement: 'Show how (double) casting fixes truncated integer division.',
        code: `#include <stdio.h>

int main(void) {
    int total = 7, count = 2;
    printf("Without cast: %.2f\\n", (double)(total / count));
    printf("With cast:    %.2f\\n", (double) total / count);
    return 0;
}`,
        expectedOutput: `Without cast: 3.00
With cast:    3.50`,
        approach: 'Cast total to double before dividing so count promotes to double.',
        lineExplanations: [
          '(total / count) divides integers first (giving 3).',
          '(double) total / count converts 7 to 7.0 first (giving 3.5).'
        ]
      }
    ],
    questions: [
      {
        id: 'b2-q1',
        category: 'Difference',
        question: 'Distinguish between variable declaration and initialisation.',
        answer:
          'Declaration reserves memory with a name and type (int x;). Initialisation gives it a starting value at the same time (int x = 10;).\n\nRemember with an analogy: Buying an empty locker is declaration; putting your backpack inside on day one is initialisation.'
      },
      {
        id: 'b2-q2',
        category: 'Difference',
        question: 'Compare implicit type conversion and explicit type casting.',
        answer:
          'Implicit conversion is done automatically by the compiler (promoting int to double). Explicit casting is forced by the programmer using (type) expr.\n\nRemember with an analogy: Pouring water from a small cup into a large jug happens effortlessly (implicit), while trimming a photo to fit a specific frame requires scissors (explicit).'
      },
      {
        id: 'b2-q3',
        category: 'Conceptual',
        question: 'State the rules for naming identifiers in C.',
        answer:
          'Start with a letter or _, use only letters/digits/_, no spaces, cannot be a C keyword, and names are case-sensitive.\n\nRemember with an analogy: Like creating a vehicle licence plate—only allowed characters are permitted, and no two reserved government codes can be used.'
      },
      {
        id: 'b2-q4',
        category: 'Output',
        question: 'Why do uninitialised local variables cause bugs?',
        answer:
          'Local variables are not zeroed automatically; they hold random garbage left in memory until assigned.\n\nRemember with an analogy: Moving into an uncleaned hotel room—whatever the previous guest left behind is still on the table until you clear it.'
      }
    ],
    revision: {
      summaryPoints: [
        'Basic types: char (%c), int (%d), float (%f), double (%lf), void.',
        'Always initialise local variables before reading them.',
        '(double)a / b gives 3.5; (double)(a / b) gives 3.0.'
      ]
    }
  },

  'b3-operators-expressions': {
    introduction:
      'Operators perform calculations and comparisons on variables. Precedence and associativity decide the exact order of evaluation.',
    simpleExplanation:
      'Just like BODMAS in school maths, C multiplies and divides before adding and subtracting, and uses parentheses () to override the order.',
    examDefinition:
      'An operator is a symbol specifying an operation on operands. Precedence defines which operator evaluates first, while associativity defines the direction (left-to-right or right-to-left) when operators tie.',
    detailedExplanation: [
      'Relational and logical expressions evaluate to 1 (true) or 0 (false). Logical && and || use short-circuiting: if the left side decides the answer, the right side is skipped.'
    ],
    subtopics: [
      {
        title: 'Operator Groups & Precedence',
        explanation: 'From highest precedence to lowest:',
        points: [
          '1. Parentheses () (L->R)',
          '2. Unary ++, --, !, (type) (R->L)',
          '3. Arithmetic *, /, % then +, - (L->R; % is integers only)',
          '4. Relational <, <=, >, >= then ==, != (L->R)',
          '5. Logical && then || (L->R)',
          '6. Ternary ?: and Assignment =, +=, -= (R->L)',
          'Bitwise: &, |, ^, ~, <<, >> (operate on individual bits).'
        ]
      }
    ],
    syntax: [
      {
        label: 'Ternary and Pre/Post Increment',
        syntax: `int max = (a > b) ? a : b;
int x = 5;
int r1 = ++x;  /* x becomes 6, r1 = 6 */
int r2 = x++;  /* r2 = 6, then x becomes 7 */`
      }
    ],
    examples: [
      {
        title: 'Pre-increment, Post-increment & Precedence',
        problemStatement: 'Show ++a vs b++ and evaluate 10 + 4 * 2 - 6 / 2.',
        code: `#include <stdio.h>

int main(void) {
    int a = 5, b = 5;
    printf("++a = %d, b++ = %d\\n", ++a, b++);
    printf("10 + 4 * 2 - 6 / 2 = %d\\n", 10 + 4 * 2 - 6 / 2);
    return 0;
}`,
        expectedOutput: `++a = 6, b++ = 5
10 + 4 * 2 - 6 / 2 = 15`,
        approach: '++a updates first; b++ uses 5 first; * and / run before + and -.',
        lineExplanations: [
          '4 * 2 = 8 and 6 / 2 = 3 happen first, then 10 + 8 - 3 = 15.'
        ]
      }
    ],
    questions: [
      {
        id: 'b3-q1',
        category: 'Difference',
        question: 'Distinguish between = and ==.',
        answer:
          '= assigns a value to a variable (x = 5). == compares two values for equality and returns 1 or 0 (x == 5).\n\nRemember with an analogy: = is putting a name tag on a box ("this is 5"), while == is checking a label ("is this 5?").'
      },
      {
        id: 'b3-q2',
        category: 'Difference',
        question: 'Explain ++i (pre-increment) vs i++ (post-increment).',
        answer:
          '++i adds 1 first and then uses the new value. i++ uses the current value first and then adds 1.\n\nRemember with an analogy: ++i is getting a raise before calculating this month’s pay; i++ is getting paid first and receiving the raise next month.'
      },
      {
        id: 'b3-q3',
        category: 'Conceptual',
        question: 'What is short-circuit evaluation in && and ||?',
        answer:
          'In A && B, if A is false, B is skipped. In A || B, if A is true, B is skipped.\n\nRemember with an analogy: If a locked door requires two keys and the first key doesn’t fit, you don’t bother testing the second key.'
      },
      {
        id: 'b3-q4',
        category: 'Difference',
        question: 'Compare & (bitwise AND) and && (logical AND).',
        answer:
          '& compares individual binary bits of integers. && checks truth values (non-zero vs 0) and returns 1 or 0.\n\nRemember with an analogy: & checks every single switch on a breaker panel one by one, while && only checks whether the whole house has power.'
      }
    ],
    revision: {
      summaryPoints: [
        '% works on integers only.',
        'Precedence: () -> Unary -> *,/,% -> +,- -> Relational -> && -> || -> ?: -> =.',
        'Never modify the same variable twice in one expression (e.g., x = x++ + ++x).'
      ]
    }
  },

  'b4-io-functions': {
    introduction:
      'Standard I/O functions in <stdio.h> let your program read keyboard input and print output to the screen.',
    simpleExplanation:
      'printf() prints formatted text, scanf() reads typed values into variables, and getchar()/putchar() handle one character at a time.',
    examDefinition:
      'printf() and scanf() perform formatted I/O using format specifiers (%d, %f, %lf, %c, %s), while getchar() and putchar() perform unformatted single-character I/O.',
    detailedExplanation: [
      'Always pass the memory address (&var) to scanf() for scalar variables so it can store the input. Use %lf for double in scanf() and " %c" (leading space) to skip leftover newlines.'
    ],
    subtopics: [
      {
        title: 'Key Functions & Specifiers',
        explanation: 'Common <stdio.h> tools:',
        points: [
          'Specifiers: %d (int), %f (float), %lf (double in scanf), %c (char), %s (string).',
          'Escape sequences: \\n (newline), \\t (tab), \\\\ (backslash).',
          'getchar() returns int (to support EOF); putchar(ch) prints one character.'
        ]
      }
    ],
    syntax: [
      {
        label: 'Formatted & Character I/O',
        syntax: `scanf("%d %lf", &age, &gpa);
printf("Age: %d, GPA: %.2f\\n", age, gpa);
int ch = getchar();
putchar(ch);`
      }
    ],
    examples: [
      {
        title: 'Reading and Formatting Input',
        problemStatement: 'Read an integer roll number and percentage, then print them.',
        code: `#include <stdio.h>

int main(void) {
    int roll;
    double pct;

    printf("Enter roll and percentage: ");
    scanf("%d %lf", &roll, &pct);
    printf("Roll: %d\\tPercentage: %.2f%%\\n", roll, pct);
    return 0;
}`,
        expectedOutput: `Enter roll and percentage: 104 86.756
Roll: 104	Percentage: 86.76%`,
        approach: 'Use &roll and &pct in scanf(), and %.2f in printf() to round to 2 decimals.',
        lineExplanations: [
          '%% prints a literal % sign.'
        ]
      }
    ],
    questions: [
      {
        id: 'b4-q1',
        category: 'Conceptual',
        question: 'Why does scanf() need & before variable names?',
        answer:
          'C passes arguments by value. Passing &var gives scanf() the variable’s memory address so it can write the user’s input directly into that variable.\n\nRemember with an analogy: To get a parcel delivered, you must give the courier your home address, not a photo of your house.'
      },
      {
        id: 'b4-q2',
        category: 'Conceptual',
        question: 'Why does getchar() return int instead of char?',
        answer:
          'So it can return every valid character plus the negative sentinel value EOF (-1) when input ends.\n\nRemember with an analogy: A scoreboard needs an extra slot beyond 0–9 if it also has to show "-1" for a cancelled match.'
      },
      {
        id: 'b4-q3',
        category: 'Difference',
        question: 'Compare printf()/scanf() with getchar()/putchar().',
        answer:
          'printf()/scanf() handle formatted numbers, strings, and multiple values. getchar()/putchar() handle only one unformatted character at a time.\n\nRemember with an analogy: printf/scanf is a full-service post office handling letters and parcels, while getchar/putchar is a simple mail slot for single postcards.'
      },
      {
        id: 'b4-q4',
        category: 'Output',
        question: 'What does printf("%.2f", 3.14159); output?',
        answer:
          '3.14 (rounded to 2 decimal places).\n\nRemember with an analogy: Rounding a grocery bill from $3.14159 to the nearest cent ($3.14).'
      }
    ],
    revision: {
      summaryPoints: [
        'Requires #include <stdio.h>.',
        'Use & in scanf() for int/float/double/char.',
        'Use %lf for double in scanf(), %.2f for 2 decimal places in printf().'
      ]
    }
  },

  'b5-preprocessor-directives': {
    introduction:
      'Preprocessor directives (#include, #define) run before compilation to insert headers and expand macros.',
    simpleExplanation:
      'The preprocessor is an assistant that does text find-and-replace on your file right before the compiler reads it.',
    examDefinition:
      'The C Preprocessor processes directives beginning with # (with no trailing semicolon) before compilation, handling header inclusion (#include) and macro substitution (#define).',
    detailedExplanation: [
      'Never put a semicolon at the end of #define. Always wrap function-like macro parameters in parentheses—e.g. #define SQ(x) ((x)*(x))—to avoid operator precedence bugs.'
    ],
    subtopics: [
      {
        title: '#include and #define',
        explanation: 'Two essential directives:',
        points: [
          '#include <stdio.h>: Searches standard library folders.',
          '#include "file.h": Searches current project folder first.',
          'Object-like macro: #define PI 3.14159.',
          'Function-like macro: #define SQ(x) ((x) * (x)).'
        ]
      }
    ],
    syntax: [
      {
        label: 'Directives (No Semicolons)',
        syntax: `#include <stdio.h>
#define PI 3.14159
#define SQ(x) ((x) * (x))`
      }
    ],
    examples: [
      {
        title: 'Using #define Macros Safely',
        problemStatement: 'Compute the area of a circle using PI and SQ(x).',
        code: `#include <stdio.h>

#define PI 3.14159
#define SQ(x) ((x) * (x))

int main(void) {
    double r = 3.0;
    printf("Area = %.2f\\n", PI * SQ(r + 1.0));
    return 0;
}`,
        expectedOutput: `Area = 50.27`,
        approach: 'Parentheses around (x) ensure SQ(3.0 + 1.0) expands to ((4.0) * (4.0)) = 16.0.',
        lineExplanations: [
          'Without parentheses around (x), 3.0 + 1.0 * 3.0 + 1.0 would evaluate to 7.0.'
        ]
      }
    ],
    questions: [
      {
        id: 'b5-q1',
        category: 'Difference',
        question: 'Compare #include <file.h> and #include "file.h".',
        answer:
          '<file.h> searches standard compiler directories. "file.h" searches the local project directory first before falling back to standard directories.\n\nRemember with an analogy: Looking up a word in a public dictionary (<...>) versus checking your personal notebook on your desk first ("...").'
      },
      {
        id: 'b5-q2',
        category: 'Conceptual',
        question: 'Why must function-like macro parameters be parenthesised?',
        answer:
          'Macros do pure text replacement, so #define SQ(x) x*x turns SQ(2+3) into 2+3*2+3 = 11 instead of 25. ((x)*(x)) fixes precedence.\n\nRemember with an analogy: Putting gift items inside a sealed box before shipping so they don’t get mixed up with other items on the truck.'
      },
      {
        id: 'b5-q3',
        category: 'Difference',
        question: 'Compare #define constants and const variables.',
        answer:
          '#define is typeless text replacement before compilation. const creates a typed, scoped read-only variable.\n\nRemember with an analogy: #define is using "Find & Replace" in a document; const is writing a rule in permanent ink on a form.'
      },
      {
        id: 'b5-q4',
        category: 'Conceptual',
        question: 'Why should macros not end with a semicolon?',
        answer:
          'Because the semicolon becomes part of the replacement text and causes syntax errors wherever the macro is expanded.\n\nRemember with an analogy: If a stamp accidentally includes a full stop at the end, stamping it in the middle of a sentence breaks the grammar.'
      }
    ],
    revision: {
      summaryPoints: [
        'Directives start with # and have NO semicolon.',
        '#include <...> = system header; "..." = local header.',
        'Always parenthesise macro parameters: #define SQ(x) ((x) * (x)).'
      ]
    }
  }
};
