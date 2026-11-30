import type { TopicLessonContent } from '../../types/syllabus';

export const SECTION_C_LESSONS: Record<string, TopicLessonContent> = {
  'c1-pointers-arithmetic': {
    introduction:
      'Pointers store memory addresses directly, enabling array traversal, dynamic memory, and modifying caller variables.',
    simpleExplanation:
      'If a variable is a house holding a value, a pointer is a slip of paper with that house’s street address written on it.',
    examDefinition:
      'A pointer is a variable that stores the memory address of another variable. & (address-of) gets an address, and * (dereference) accesses the value at that address.',
    detailedExplanation: [
      'Pointer arithmetic scales by sizeof(*p): if p is int * (4 bytes) at address 1000, p + 1 is 1004. Only p +/- k, p1 - p2 (same array), and comparisons are valid—adding or multiplying pointers is illegal. Always initialise unused pointers to NULL.'
    ],
    subtopics: [
      {
        title: 'Pointer Rules & Array Link',
        explanation: 'Key facts:',
        points: [
          'int x = 10; int *p = &x; (*p is 10).',
          'NULL pointer: int *p = NULL; (check p != NULL before dereferencing).',
          'Array equivalence: arr[i] == *(arr + i).'
        ]
      }
    ],
    syntax: [
      {
        label: 'Pointer Declaration & Dereference',
        syntax: `int x = 25;
int *p = &x;
*p = 50;          /* x becomes 50 */
int *q = NULL;    /* Safe empty pointer */`
      }
    ],
    diagrams: [
      {
        title: 'Memory Diagram: int x = 42; int *p = &x;',
        content: [
          '  x (0x1000)         p (0x1008)',
          '  +--------+         +----------+',
          '  |   42   | <------ |  0x1000  |',
          '  +--------+         +----------+'
        ].join('\n')
      }
    ],
    examples: [
      {
        title: 'Pointer Dereferencing & Array Traversal',
        problemStatement: 'Modify a variable via a pointer and sum an array using pointer arithmetic.',
        code: `#include <stdio.h>

int main(void) {
    int num = 10, *ptr = &num;
    *ptr = 99;
    printf("num = %d\\n", num);

    int arr[4] = {5, 10, 15, 20};
    int *p = arr, sum = 0;
    for (int i = 0; i < 4; i++) {
        sum += *(p + i);
    }
    printf("Sum = %d\\n", sum);
    return 0;
}`,
        expectedOutput: `num = 99
Sum = 50`,
        approach: 'Use *ptr = 99 to update num, and *(p + i) to read arr[i].',
        lineExplanations: [
          'arr decays to &arr[0], so p points to the start of arr.'
        ]
      }
    ],
    questions: [
      {
        id: 'c1-q1',
        category: 'Definition',
        question: 'What is a pointer, and what do & and * do?',
        answer:
          'A pointer stores a memory address. & returns a variable’s address; * accesses the value at a pointer’s address.\n\nRemember with an analogy: Think of a house address—the slip of paper doesn’t contain the house, it tells you where to find it (&), and visiting that address lets you see inside (*).'
      },
      {
        id: 'c1-q2',
        category: 'Conceptual',
        question: 'What is a NULL pointer, and why use it?',
        answer:
          'A NULL pointer points to nothing (NULL). Initialising unused pointers to NULL and checking p != NULL prevents crashes from wild garbage addresses.\n\nRemember with an analogy: Writing "Vacant" on an empty mailbox so the courier doesn’t try to deliver mail to a random stranger.'
      },
      {
        id: 'c1-q3',
        category: 'Conceptual',
        question: 'If int *p is at address 2000 (sizeof(int) = 4), what is p + 3?',
        answer:
          '2012 (2000 + 3 * 4), because pointer arithmetic steps by the size of the data type.\n\nRemember with an analogy: Skipping 3 houses down a street where each house lot is 4 metres wide moves you 12 metres forward.'
      },
      {
        id: 'c1-q4',
        category: 'Conceptual',
        question: 'Which arithmetic operations are invalid on pointers?',
        answer:
          'Adding (p1 + p2), multiplying (p1 * p2), or dividing (p1 / p2) two pointers are illegal.\n\nRemember with an analogy: Subtracting two street addresses tells you how many houses apart they are, but adding two street addresses together makes no sense.'
      }
    ],
    revision: {
      summaryPoints: [
        '& = address of; * = value at address.',
        'p + k advances by k * sizeof(*p) bytes.',
        'Initialise unused pointers to NULL; arr[i] == *(arr + i).'
      ]
    }
  },

  'c2-library-user-functions': {
    introduction:
      'Functions break large programs into small, reusable blocks.',
    simpleExplanation:
      'A function is like a kitchen blender: you give it inputs (arguments), it runs a task, and it hands back a result (return value).',
    examDefinition:
      'A function is a self-contained block of code performing a specific task. Library functions come from standard headers (<stdio.h>, <math.h>), while user-defined functions are written by the programmer using a prototype, call, and definition.',
    detailedExplanation: [
      'Functions fall into 4 categories based on arguments and return values: (1) no args, no return; (2) args, no return; (3) no args, with return; (4) args and return.'
    ],
    subtopics: [
      {
        title: 'Prototype, Definition, and Call',
        explanation: 'Three parts of a user-defined function:',
        points: [
          'Prototype: int add(int a, int b); (placed before main() for compiler type-checking).',
          'Call: int s = add(3, 4); (3 and 4 are actual arguments).',
          'Definition: int add(int a, int b) { return a + b; } (a and b are formal parameters).'
        ]
      }
    ],
    syntax: [
      {
        label: 'Function Structure',
        syntax: `int add(int a, int b);   /* Prototype */

int main(void) {
    int s = add(3, 4);   /* Call */
    return 0;
}

int add(int a, int b) {  /* Definition */
    return a + b;
}`
      }
    ],
    examples: [
      {
        title: 'Prime Checker Function',
        problemStatement: 'Write a function isPrime(int n) returning 1 if prime, 0 otherwise.',
        code: `#include <stdio.h>

int isPrime(int n);

int main(void) {
    int n = 17;
    printf("%d is %s\\n", n, isPrime(n) ? "prime" : "not prime");
    return 0;
}

int isPrime(int n) {
    if (n <= 1) return 0;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}`,
        expectedOutput: `17 is prime`,
        approach: 'Check divisors from 2 up to sqrt(n) using i * i <= n.',
        lineExplanations: [
          'isPrime(n) returns 1 (true) or 0 (false) back to main().'
        ]
      }
    ],
    questions: [
      {
        id: 'c2-q1',
        category: 'Definition',
        question: 'What is a function prototype, and why is it needed?',
        answer:
          'A prototype declares a function’s name, return type, and parameter types before main(), letting the compiler verify calls before seeing the full body.\n\nRemember with an analogy: A movie trailer tells you the cast and genre before the full film starts.'
      },
      {
        id: 'c2-q2',
        category: 'Difference',
        question: 'Distinguish between actual arguments and formal parameters.',
        answer:
          'Actual arguments are the real values passed at the call site. Formal parameters are the local variables in the function header that receive copies.\n\nRemember with an analogy: When you order a custom cake, your written order slip is the actual argument, and the baker’s blank recipe template slots are the formal parameters.'
      },
      {
        id: 'c2-q3',
        category: 'Difference',
        question: 'Compare library functions and user-defined functions.',
        answer:
          'Library functions are pre-written in standard headers (e.g., printf). User-defined functions are written by the programmer for custom tasks.\n\nRemember with an analogy: Buying ready-made bread from a bakery (library) versus baking your own special recipe at home (user-defined).'
      },
      {
        id: 'c2-q4',
        category: 'Conceptual',
        question: 'How many values can return send back directly from a C function?',
        answer:
          'At most one value. To modify multiple caller variables, pass pointers.\n\nRemember with an analogy: A single-slot coin return tray can hand back one item at a time.'
      }
    ],
    revision: {
      summaryPoints: [
        'Three parts: Prototype, Call, Definition.',
        'Actual arguments (call) -> copied to Formal parameters (definition).',
        'void = no return value or no parameters.'
      ]
    }
  },

  'c3-call-by-value-reference': {
    introduction:
      'C always passes arguments by value, and simulates "call by reference" by passing pointers.',
    simpleExplanation:
      'Call by value hands over a photocopy (original stays safe). Pointer-based "call by reference" hands over your house key so the function can change the original.',
    examDefinition:
      'In Call by Value, copies of arguments are passed so the caller’s variables cannot be modified. Standard C does not support C++ reference variables; "Call by Reference" in C is achieved by passing pointers (&var) by value and modifying the target via *ptr.',
    detailedExplanation: [
      'Never use C++ syntax like void swap(int &a, int &b) in C—that is invalid C. Always use pointers: void swap(int *a, int *b) called with swap(&x, &y).'
    ],
    subtopics: [
      {
        title: 'Call by Value vs Pointer-Based Call by Reference',
        explanation: 'Key comparison:',
        points: [
          'Call by Value: Passes copies; original stays untouched; safer for read-only work.',
          'Pointer Passing ("Call by Reference" in C): Passes &x to int *p; *p modifies x directly.'
        ]
      }
    ],
    syntax: [
      {
        label: 'Value vs Pointer Parameter (Standard C)',
        syntax: `void byVal(int x);       /* Call: byVal(a); */
void byPtr(int *p);      /* Call: byPtr(&a); */`
      }
    ],
    examples: [
      {
        title: 'Swap: Call by Value vs Pointer-Based Swap',
        problemStatement: 'Show why value swap leaves main() unchanged while pointer swap swaps x and y.',
        code: `#include <stdio.h>

void swapVal(int a, int b) {
    int t = a; a = b; b = t;
}

void swapPtr(int *a, int *b) {
    int t = *a; *a = *b; *b = t;
}

int main(void) {
    int x = 10, y = 20;
    swapVal(x, y);
    printf("After swapVal: x=%d, y=%d\\n", x, y);
    swapPtr(&x, &y);
    printf("After swapPtr: x=%d, y=%d\\n", x, y);
    return 0;
}`,
        expectedOutput: `After swapVal: x=10, y=20
After swapPtr: x=20, y=10`,
        approach: 'swapPtr dereferences *a and *b to swap the actual memory in main().',
        lineExplanations: [
          'swapVal swaps only local copies a and b.'
        ]
      }
    ],
    questions: [
      {
        id: 'c3-q1',
        category: 'Difference',
        question: 'Compare Call by Value and Call by Reference (pointer-based) in C.',
        answer:
          'Call by Value passes copies so caller variables stay unchanged. Pointer-based Call by Reference passes addresses (&x) so the function can modify caller variables via *p.\n\nRemember with an analogy: Sending a photocopy of a document to a friend (they can mark up the copy, your original is untouched) versus sharing a live whiteboard (changes appear on your board).'
      },
      {
        id: 'c3-q2',
        category: 'Conceptual',
        question: 'Does standard C have native C++-style reference variables?',
        answer:
          'No. Standard C always passes by value and achieves reference-like modification using pointers (*p), never int &a.\n\nRemember with an analogy: C has no wireless remote control—you must run a physical cable (a pointer) to connect to the device.'
      },
      {
        id: 'c3-q3',
        category: 'Output',
        question: 'What does void inc(int n){n++;} int main(void){int a=5; inc(a); printf("%d",a);} print?',
        answer:
          '5, because inc() only increments its local copy n.\n\nRemember with an analogy: Crossing out a number on a sticky-note copy doesn’t change the number written in the main ledger.'
      },
      {
        id: 'c3-q4',
        category: 'Conceptual',
        question: 'Why can a function modify an array without using &?',
        answer:
          'An array argument automatically decays to a pointer to its first element (&arr[0]).\n\nRemember with an analogy: Handing someone the front-door key to a warehouse gives them access to every shelf inside without copying the warehouse.'
      }
    ],
    revision: {
      summaryPoints: [
        'C passes all arguments by value.',
        '"Call by reference" in C = passing pointers (&x) and dereferencing (*p).',
        'Never use C++ int &x in C.'
      ]
    }
  },

  'c4-recursion': {
    introduction:
      'Recursion is when a function solves a problem by calling itself on smaller inputs until hitting a base case.',
    simpleExplanation:
      'Like opening nested Russian dolls: each doll holds a smaller doll until you reach the tiniest solid doll (the base case), then you close them back up.',
    examDefinition:
      'Recursion is a technique where a function calls itself directly or indirectly. Every recursive function requires a Base Case (to stop) and a Recursive Case (moving toward the base case).',
    detailedExplanation: [
      'Each recursive call creates a new frame on the Call Stack. Missing or unreachable base cases cause infinite recursion and a Stack Overflow crash.'
    ],
    subtopics: [
      {
        title: 'Base Case, Recursive Case & Call Stack',
        explanation: 'How recursion runs and terminates:',
        points: [
          'Base Case: Stops recursion (e.g., if (n <= 1) return 1;).',
          'Recursive Case: Calls itself with smaller input (e.g., n * fact(n - 1)).',
          'Call Stack: Stores each call’s local state in LIFO order.'
        ]
      }
    ],
    diagrams: [
      {
        title: 'Call Stack for factorial(3)',
        content: [
          'factorial(3) -> calls factorial(2) -> calls factorial(1) [returns 1]',
          '  returns 3*2=6  <-  returns 2*1=2  <-+'
        ].join('\n')
      }
    ],
    examples: [
      {
        title: 'Recursive Factorial',
        problemStatement: 'Compute n! using recursion.',
        code: `#include <stdio.h>

long long factorial(int n) {
    if (n <= 1) return 1;          /* Base case */
    return n * factorial(n - 1);   /* Recursive case */
}

int main(void) {
    printf("5! = %lld\\n", factorial(5));
    return 0;
}`,
        expectedOutput: `5! = 120`,
        approach: 'Multiply n by factorial(n - 1) until n <= 1.',
        lineExplanations: [
          'long long prevents overflow for moderate n.'
        ]
      }
    ],
    questions: [
      {
        id: 'c4-q1',
        category: 'Definition',
        question: 'What are the two mandatory parts of a recursive function?',
        answer:
          'A Base Case (stopping condition) and a Recursive Case (self-call moving toward the base case).\n\nRemember with an analogy: Climbing down a ladder—the recursive case is stepping down one rung at a time, and the base case is reaching the ground so you stop.'
      },
      {
        id: 'c4-q2',
        category: 'Conceptual',
        question: 'What happens if a recursive function has no base case?',
        answer:
          'It calls itself forever until the Call Stack runs out of memory, causing a Stack Overflow.\n\nRemember with an analogy: Stacking dinner plates endlessly until the pile topples over.'
      },
      {
        id: 'c4-q3',
        category: 'Difference',
        question: 'Compare recursion and iteration (loops).',
        answer:
          'Recursion uses self-calls and stack memory (clean for trees/divide-and-conquer); iteration uses loops with O(1) stack memory and less overhead.\n\nRemember with an analogy: Recursion is passing a task down a chain of helpers; iteration is one worker repeating the task in a loop.'
      },
      {
        id: 'c4-q4',
        category: 'Output',
        question: 'What does fun(3) print? void fun(int n){ if(n==0) return; fun(n-1); printf("%d ", n); }',
        answer:
          '1 2 3, because printf runs while the stack unwinds after fun(0) returns.\n\nRemember with an analogy: Walking into a tunnel dropping numbered pebbles, then picking them up and reading them in reverse on your way back out.'
      }
    ],
    revision: {
      summaryPoints: [
        'Needs Base Case + Recursive Case.',
        'Missing base case -> Stack Overflow.',
        'Call stack unwinds in LIFO order.'
      ]
    }
  },

  'c5-storage-classes': {
    introduction:
      'Storage classes control where a variable lives, its default value, who can see it (scope), and how long it lasts (lifetime).',
    simpleExplanation:
      'auto is a temporary day-pass that vanishes when a function ends; static is a permanent locker that remembers its value between visits.',
    examDefinition:
      'A storage class specifies a variable’s storage location, default initial value, scope, and lifetime. C has four storage classes: auto, static, extern, and register.',
    detailedExplanation: [
      'auto (default for locals) lives on the stack with garbage default. register requests a CPU register (so &var is illegal). static local variables default to 0 and keep their value across calls. extern shares globals across multiple .c files.'
    ],
    subtopics: [
      {
        title: 'Comparison of the Four Storage Classes',
        explanation: 'Quick reference:',
        points: [
          'auto: Stack | Default: Garbage | Scope: Local | Lifetime: Block.',
          'register: CPU register | Default: Garbage | Scope: Local | Lifetime: Block (& illegal).',
          'static (local): Data segment | Default: 0 | Scope: Local | Lifetime: Entire program.',
          'extern: Data segment | Default: 0 | Scope: Global (multi-file) | Lifetime: Entire program.'
        ]
      }
    ],
    syntax: [
      {
        label: 'Storage Class Keywords',
        syntax: `auto int a = 5;
register int i;
static int count = 0;
extern int shared;`
      }
    ],
    examples: [
      {
        title: 'auto vs static Local Variables',
        problemStatement: 'Call a function 3 times to compare auto and static.',
        code: `#include <stdio.h>

void demo(void) {
    auto int a = 0;
    static int s = 0;
    a++;
    s++;
    printf("auto=%d, static=%d\\n", a, s);
}

int main(void) {
    demo(); demo(); demo();
    return 0;
}`,
        expectedOutput: `auto=1, static=1
auto=1, static=2
auto=1, static=3`,
        approach: 'a resets to 0 on every call; s is initialised once and retains its value.',
        lineExplanations: [
          'static int s = 0; runs only once.'
        ]
      }
    ],
    questions: [
      {
        id: 'c5-q1',
        category: 'Difference',
        question: 'Compare auto and static local variables.',
        answer:
          'auto variables re-create on every call with garbage defaults and die when the block ends. static locals initialise once to 0 and keep their value for the whole program.\n\nRemember with an analogy: auto is a whiteboard wiped clean after every class; static is a tally counter mounted on the wall.'
      },
      {
        id: 'c5-q2',
        category: 'Conceptual',
        question: 'Why is & illegal on a register variable?',
        answer:
          'CPU registers do not have RAM memory addresses, so C forbids taking & of a register variable.\n\nRemember with an analogy: Holding a coin in your hand rather than a locker—it doesn’t have a locker number.'
      },
      {
        id: 'c5-q3',
        category: 'Conceptual',
        question: 'What is the purpose of extern?',
        answer:
          'extern declares a global variable defined in another .c file so multiple files can share it.\n\nRemember with an analogy: A signpost in one room pointing to the main noticeboard in the hallway.'
      },
      {
        id: 'c5-q4',
        category: 'Output',
        question: 'What is the default value of an uninitialised static int x;?',
        answer:
          '0.\n\nRemember with an analogy: A brand-new digital odometer always starts at 0000.'
      }
    ],
    revision: {
      summaryPoints: [
        'auto: block lifetime, garbage default.',
        'register: CPU register hint, no &.',
        'static: 0 default, retains value across calls (local) or file-private (global).',
        'extern: shares globals across files.'
      ]
    }
  },

  'c6-dynamic-memory-allocation': {
    introduction:
      'Dynamic Memory Allocation (DMA) lets a program request and free Heap memory at runtime when sizes are not known beforehand.',
    simpleExplanation:
      'Static arrays are a fixed-size bus; DMA is renting exact seats on demand from the Heap and returning them with free() when done.',
    examDefinition:
      'DMA allocates and frees Heap memory at runtime using <stdlib.h> functions: malloc(), calloc(), realloc(), and free().',
    detailedExplanation: [
      'Always check if (ptr == NULL) after allocation. Always call free(ptr) when finished and set ptr = NULL; to avoid memory leaks and dangling pointers.'
    ],
    subtopics: [
      {
        title: 'DMA Functions (<stdlib.h>)',
        explanation: 'Four functions to know:',
        points: [
          'malloc(bytes): Allocates uninitialised block.',
          'calloc(n, size): Allocates n * size bytes, zero-initialised.',
          'realloc(ptr, new_bytes): Resizes an existing block.',
          'free(ptr): Releases Heap memory.'
        ]
      }
    ],
    syntax: [
      {
        label: 'Safe malloc, realloc, and free',
        syntax: `int *p = malloc(n * sizeof(int));
if (p == NULL) return 1;
free(p);
p = NULL;`
      }
    ],
    examples: [
      {
        title: 'Dynamic Array with malloc, realloc, and free',
        problemStatement: 'Allocate 3 ints, resize to 5 ints, print, and free.',
        code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *arr = malloc(3 * sizeof(int));
    if (arr == NULL) return 1;
    arr[0] = 10; arr[1] = 20; arr[2] = 30;

    int *tmp = realloc(arr, 5 * sizeof(int));
    if (tmp == NULL) { free(arr); return 1; }
    arr = tmp;
    arr[3] = 40; arr[4] = 50;

    for (int i = 0; i < 5; i++) printf("%d ", arr[i]);
    printf("\\n");

    free(arr);
    arr = NULL;
    return 0;
}`,
        expectedOutput: `10 20 30 40 50 `,
        approach: 'Check NULL on both malloc and realloc, use a temp pointer for realloc, then free and nullify.',
        lineExplanations: [
          'tmp prevents losing arr if realloc fails.'
        ]
      }
    ],
    questions: [
      {
        id: 'c6-q1',
        category: 'Difference',
        question: 'Compare malloc() and calloc().',
        answer:
          'malloc(bytes) takes 1 argument and leaves memory uninitialised (garbage). calloc(n, size) takes 2 arguments and initialises all bytes to 0.\n\nRemember with an analogy: Renting an empty apartment as-is (malloc) versus renting one that is freshly cleaned and reset to zero clutter (calloc).'
      },
      {
        id: 'c6-q2',
        category: 'Conceptual',
        question: 'What is a memory leak, and how do you prevent it?',
        answer:
          'A memory leak happens when Heap memory is allocated but never freed with free(). Prevent it by calling free() on every allocated block.\n\nRemember with an analogy: Checking out library books and never returning them until the library runs out of books.'
      },
      {
        id: 'c6-q3',
        category: 'Conceptual',
        question: 'What is a dangling pointer?',
        answer:
          'A pointer that still points to memory after free() was called. Set ptr = NULL; immediately after free(ptr);.\n\nRemember with an analogy: Keeping a key to a hotel room after you’ve already checked out.'
      },
      {
        id: 'c6-q4',
        category: 'Conceptual',
        question: 'Why check if (ptr == NULL) after malloc()?',
        answer:
          'malloc() returns NULL if the system is out of memory; dereferencing NULL crashes the program.\n\nRemember with an analogy: Checking if a parking spot is actually available before pulling your car in.'
      }
    ],
    revision: {
      summaryPoints: [
        'Header: <stdlib.h>; allocates on the Heap.',
        'malloc = garbage; calloc = zeroed.',
        'Check ptr == NULL; free(ptr) and set ptr = NULL;.'
      ]
    }
  }
};
