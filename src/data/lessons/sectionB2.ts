import type { TopicLessonContent } from '../../types/syllabus';

export const SECTION_B2_LESSONS: Record<string, TopicLessonContent> = {
  'b6-conditional-statements': {
    introduction:
      'Conditional statements let a C program choose different paths based on conditions.',
    simpleExplanation:
      'They act like forks in a road: if a condition is true, take path A; otherwise take path B (or pick from a menu with switch).',
    examDefinition:
      'Conditional statements evaluate a condition and execute a specific block of code when it is true (non-zero). C provides if, if-else, nested if, else-if ladder, and switch-case.',
    detailedExplanation: [
      'Use else-if ladders for ranges (e.g., marks >= 75). Use switch for exact integer or char constants. Always end each switch case with break; unless you want fall-through.'
    ],
    subtopics: [
      {
        title: 'if-else vs switch',
        explanation: 'Choosing the right branching construct:',
        points: [
          'if / if-else / else-if ladder: Works with any relational or logical condition, including ranges and floats.',
          'switch: Works only on int or char equality against constant case labels; requires break; to stop fall-through; has optional default:.'
        ]
      }
    ],
    syntax: [
      {
        label: 'else-if Ladder & switch-case',
        syntax: `if (score >= 75) {
    printf("Distinction");
} else if (score >= 40) {
    printf("Pass");
} else {
    printf("Fail");
}

switch (choice) {
    case 1: printf("One"); break;
    case 2: printf("Two"); break;
    default: printf("Other");
}`
      }
    ],
    diagrams: [
      {
        title: 'if-else Flow',
        content: [
          '  < condition ? >',
          '   /           \\',
          ' True         False',
          '  v             v',
          '[if block]  [else block]'
        ].join('\n')
      }
    ],
    examples: [
      {
        title: 'Simple Menu Calculator using switch',
        problemStatement: 'Perform +, -, *, / on two numbers based on an operator.',
        code: `#include <stdio.h>

int main(void) {
    char op = '*';
    double a = 6.0, b = 4.5;

    switch (op) {
        case '+': printf("%.2f\\n", a + b); break;
        case '-': printf("%.2f\\n", a - b); break;
        case '*': printf("%.2f\\n", a * b); break;
        case '/':
            if (b != 0.0) printf("%.2f\\n", a / b);
            else printf("Divide by zero!\\n");
            break;
        default: printf("Invalid operator\\n");
    }
    return 0;
}`,
        expectedOutput: `27.00`,
        approach: 'Switch on char op, guard division by zero, and use break after every case.',
        lineExplanations: [
          'break prevents execution from falling into the next case.'
        ]
      }
    ],
    questions: [
      {
        id: 'b6-q1',
        category: 'Difference',
        question: 'Compare else-if ladder and switch.',
        answer:
          'else-if can test ranges, floats, and complex boolean conditions. switch only tests equality of a single int or char against constant case values.\n\nRemember with an analogy: else-if is a doctor checking fever ranges ("above 102", "99 to 102"), while switch is an elevator button panel jumping straight to an exact floor number.'
      },
      {
        id: 'b6-q2',
        category: 'Conceptual',
        question: 'What happens if break is omitted in a switch case?',
        answer:
          'Execution falls through and runs the next case(s) until a break or the end of switch is reached.\n\nRemember with an analogy: Forgetting to close a tap on the top floor lets water spill down into every apartment below.'
      },
      {
        id: 'b6-q3',
        category: 'Conceptual',
        question: 'Can switch test a float or a string?',
        answer:
          'No. switch only accepts integral types (int, char, enum).\n\nRemember with an analogy: A vending machine slot only accepts exact coin tokens, not folded paper bills or custom notes.'
      },
      {
        id: 'b6-q4',
        category: 'Conceptual',
        question: 'How does C resolve a dangling else (nested if without braces)?',
        answer:
          'C always pairs an else with the nearest preceding unmatched if. Always use { } braces to be clear.\n\nRemember with an analogy: In a queue, a lost child holds the hand of the nearest parent right in front of them.'
      }
    ],
    revision: {
      summaryPoints: [
        'Use else-if for ranges; switch for exact int/char constants.',
        'Always add break; at the end of switch cases.',
        'Use { } braces to avoid dangling-else ambiguity.'
      ]
    }
  },

  'b7-looping-statements': {
    introduction:
      'Loops repeat a block of code automatically until a stopping condition is met.',
    simpleExplanation:
      'Instead of typing the same line 10 times, a loop runs it 10 times using a counter or condition.',
    examDefinition:
      'Looping statements repeatedly execute a block while a condition is true. C has two entry-controlled loops (for, while) and one exit-controlled loop (do-while).',
    detailedExplanation: [
      'Entry-controlled loops (for, while) check the condition BEFORE running the body (0 or more times). Exit-controlled loops (do-while) run the body FIRST and check AFTER (at least 1 time), ending with a semicolon (;).'
    ],
    subtopics: [
      {
        title: 'The Three Loops',
        explanation: 'When to use each:',
        points: [
          'for (init; cond; update): Best when iteration count is known.',
          'while (cond): Best when repeating until an event/condition changes.',
          'do { ... } while (cond);: Best for menus that must run at least once.'
        ]
      }
    ],
    syntax: [
      {
        label: 'for, while, and do-while',
        syntax: `for (int i = 1; i <= 5; i++) { printf("%d ", i); }
while (n > 0) { n /= 10; }
do { printf("Menu\\n"); } while (choice != 0);`
      }
    ],
    diagrams: [
      {
        title: 'Entry-Controlled vs Exit-Controlled',
        content: [
          'while:    [Test Condition] --True--> [Body] --+',
          '                 ^                            |',
          '                 +----------------------------+',
          '',
          'do-while: [Body] --> [Test Condition] --True--+'
        ].join('\n')
      }
    ],
    examples: [
      {
        title: 'Reverse an Integer using while Loop',
        problemStatement: 'Reverse the digits of 1234.',
        code: `#include <stdio.h>

int main(void) {
    int num = 1234, rev = 0;

    while (num > 0) {
        rev = rev * 10 + (num % 10);
        num /= 10;
    }

    printf("Reversed = %d\\n", rev);
    return 0;
}`,
        expectedOutput: `Reversed = 4321`,
        approach: 'Extract the last digit with % 10, append to rev, and drop it with /= 10.',
        lineExplanations: [
          'num % 10 gets the last digit; num /= 10 removes it.'
        ]
      },
      {
        title: 'Right-Triangle Pattern (Nested Loops)',
        problemStatement: 'Print 4 rows of stars using nested for loops.',
        code: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 4; i++) {
        for (int j = 1; j <= i; j++) {
            printf("* ");
        }
        printf("\\n");
    }
    return 0;
}`,
        expectedOutput: `* 
* * 
* * * 
* * * * `,
        approach: 'Outer loop counts rows (1..4); inner loop prints i stars per row.',
        lineExplanations: [
          'printf("\\n") moves to the next row after the inner loop finishes.'
        ]
      }
    ],
    questions: [
      {
        id: 'b7-q1',
        category: 'Difference',
        question: 'Compare while and do-while loops.',
        answer:
          'while is entry-controlled: it checks the condition first, so the body runs 0 or more times. do-while is exit-controlled: it runs the body first, then checks, so it runs at least once.\n\nRemember with an analogy: while is checking if a pool is warm before jumping in; do-while is jumping in first and then deciding whether to swim another lap.'
      },
      {
        id: 'b7-q2',
        category: 'Conceptual',
        question: 'What is an infinite loop? Give an example.',
        answer:
          'A loop whose condition never becomes false, e.g., while (1) { ... } or for (;;) { ... }.\n\nRemember with an analogy: A merry-go-round with no operator to press the stop button.'
      },
      {
        id: 'b7-q3',
        category: 'Output',
        question: 'What does int i = 10; do { printf("%d", i); i++; } while (i < 5); print?',
        answer:
          '10. Even though 10 < 5 is false, do-while always executes its body once before checking.\n\nRemember with an analogy: A restaurant with a "taste one bite before you decide" policy—you always get at least one bite.'
      },
      {
        id: 'b7-q4',
        category: 'Conceptual',
        question: 'What happens if you put a semicolon right after for (i = 0; i < 5; i++);?',
        answer:
          'The loop has an empty body and runs 5 times doing nothing; the block after it runs only once.\n\nRemember with an analogy: Reading "Repeat 5 times." and stopping at the period before reading the actual instruction on the next line.'
      }
    ],
    revision: {
      summaryPoints: [
        'for / while = entry-controlled (0+ runs); do-while = exit-controlled (1+ runs).',
        'do-while ends with a semicolon (;).',
        'Nested loops: inner loop completes fully for every single outer step.'
      ]
    }
  },

  'b8-jump-statements': {
    introduction:
      'Jump statements immediately redirect control inside loops, switches, or functions.',
    simpleExplanation:
      'In a loop, break hits the emergency exit, continue skips to the next lap, and goto jumps directly to a labelled line.',
    examDefinition:
      'Jump statements (break, continue, goto) unconditionally transfer control within a function.',
    detailedExplanation: [
      'break exits the innermost loop or switch. continue skips the rest of the current loop iteration and starts the next one. goto jumps to a named label in the same function, but should be avoided because it makes code hard to trace.'
    ],
    subtopics: [
      {
        title: 'break, continue, and goto',
        explanation: 'Three jump statements at a glance:',
        points: [
          'break: Exits the innermost loop or switch immediately.',
          'continue: Skips remaining statements in the current iteration and jumps to the next iteration.',
          'goto label;: Jumps to label: in the same function (discouraged).'
        ]
      }
    ],
    syntax: [
      {
        label: 'Jump Statements',
        syntax: `break;
continue;
goto cleanup;
...
cleanup:
    printf("Done\\n");`
      }
    ],
    examples: [
      {
        title: 'break vs continue in a Loop',
        problemStatement: 'Print 1..10, skip multiples of 3, and stop at 8.',
        code: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 10; i++) {
        if (i == 8) break;
        if (i % 3 == 0) continue;
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`,
        expectedOutput: `1 2 4 5 7 `,
        approach: 'break exits at 8; continue skips 3 and 6.',
        lineExplanations: [
          'When i is 3 or 6, continue jumps straight to i++.'
        ]
      }
    ],
    questions: [
      {
        id: 'b8-q1',
        category: 'Difference',
        question: 'Distinguish between break and continue.',
        answer:
          'break exits the entire innermost loop or switch. continue skips only the current iteration and moves to the next one.\n\nRemember with an analogy: Watching a TV series—break is turning off the TV and leaving the room; continue is hitting "Skip Episode" to watch the next one.'
      },
      {
        id: 'b8-q2',
        category: 'Conceptual',
        question: 'Why is goto discouraged in structured programming?',
        answer:
          'goto creates tangled control flow ("spaghetti code") that is hard to read, test, and debug.\n\nRemember with an analogy: Reading a book that tells you "jump to page 94, then back to page 12"—you quickly lose track of the story.'
      },
      {
        id: 'b8-q3',
        category: 'Conceptual',
        question: 'In nested loops, what does break exit?',
        answer:
          'Only the innermost loop containing the break; the outer loop keeps running.\n\nRemember with an analogy: Stepping out of a classroom exits only that room, not the entire school building.'
      },
      {
        id: 'b8-q4',
        category: 'Conceptual',
        question: 'Can goto jump to a label in another function?',
        answer:
          'No. goto can only jump to a label inside the same function.\n\nRemember with an analogy: An intercom inside one apartment can call another room in that apartment, not a different house.'
      }
    ],
    revision: {
      summaryPoints: [
        'break = exit innermost loop/switch.',
        'continue = skip to next loop iteration.',
        'goto = jump to label in same function (avoid).'
      ]
    }
  },

  'b9-arrays': {
    introduction:
      'Arrays store multiple values of the same data type together under one name.',
    simpleExplanation:
      'An array is a row of numbered lockers starting at 0—every locker holds the same type of item, and you open any locker by its index.',
    examDefinition:
      'An array is a fixed-size, contiguous collection of homogeneous (same-type) elements accessed by zero-based integer indices (0 to N - 1).',
    detailedExplanation: [
      'C does NOT check array bounds—accessing outside 0..N-1 causes undefined behaviour. 2D arrays represent tables/matrices and are stored row by row (row-major order).'
    ],
    subtopics: [
      {
        title: '1D & 2D Arrays',
        explanation: 'Key rules:',
        points: [
          '1D: int a[5] = {10, 20, 30, 40, 50}; (valid indices: 0 to 4).',
          'Partial initialisation zeroes remaining elements: int x[5] = {1, 2}; -> {1, 2, 0, 0, 0}.',
          '2D: int m[2][3]; (2 rows, 3 columns, stored in row-major order).'
        ]
      }
    ],
    syntax: [
      {
        label: '1D and 2D Arrays',
        syntax: `int arr[5] = {12, 18, 25, 10, 35};
int mat[2][2] = {{1, 2}, {3, 4}};`
      }
    ],
    examples: [
      {
        title: 'Sum of 1D Array Elements',
        problemStatement: 'Compute the sum and average of 5 integers in an array.',
        code: `#include <stdio.h>

int main(void) {
    int arr[5] = {12, 18, 25, 10, 35};
    int sum = 0;

    for (int i = 0; i < 5; i++) {
        sum += arr[i];
    }

    printf("Sum = %d, Avg = %.2f\\n", sum, (double) sum / 5);
    return 0;
}`,
        expectedOutput: `Sum = 100, Avg = 20.00`,
        approach: 'Loop i from 0 to 4 and accumulate arr[i].',
        lineExplanations: [
          'i < 5 keeps indices strictly within 0..4.'
        ]
      },
      {
        title: '2x2 Matrix Addition (2D Array)',
        problemStatement: 'Add two 2x2 matrices and print the result.',
        code: `#include <stdio.h>

int main(void) {
    int a[2][2] = {{1, 2}, {3, 4}};
    int b[2][2] = {{5, 6}, {7, 8}};

    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            printf("%d ", a[i][j] + b[i][j]);
        }
        printf("\\n");
    }
    return 0;
}`,
        expectedOutput: `6 8 
10 12 `,
        approach: 'Use nested loops for rows (i) and columns (j).',
        lineExplanations: [
          'a[i][j] + b[i][j] adds corresponding cells.'
        ]
      }
    ],
    questions: [
      {
        id: 'b9-q1',
        category: 'Definition',
        question: 'What is an array, and what are its valid indices?',
        answer:
          'An array is a contiguous, fixed-size collection of same-type elements. For size N, valid indices are 0 to N - 1.\n\nRemember with an analogy: A row of 5 apartment mailboxes numbered 0 through 4—every box is the same size and sits side by side.'
      },
      {
        id: 'b9-q2',
        category: 'Conceptual',
        question: 'What happens if you access arr[5] on int arr[5];?',
        answer:
          'Out-of-bounds access causes undefined behaviour (garbage values or crashes) because C performs no automatic bounds checking.\n\nRemember with an analogy: Walking off the edge of a 5-step staircase into empty air because there is no guardrail.'
      },
      {
        id: 'b9-q3',
        category: 'Conceptual',
        question: 'How are 2D arrays stored in memory?',
        answer:
          'In row-major order—row 0 is stored contiguously first, followed by row 1, and so on.\n\nRemember with an analogy: Reading a book page—you finish every word on line 1 left-to-right before moving to line 2.'
      },
      {
        id: 'b9-q4',
        category: 'Output',
        question: 'What is stored in int x[4] = {7};?',
        answer:
          '{7, 0, 0, 0}—unspecified elements are automatically zero-initialised.\n\nRemember with an analogy: Filling the first slot of an empty egg carton with one egg leaves the rest empty (0).'
      }
    ],
    revision: {
      summaryPoints: [
        'Contiguous memory, same data type, 0-based indices (0 to N - 1).',
        'No bounds checking in C—always guard i < N.',
        '2D arrays use row-major order.'
      ]
    }
  }
};
