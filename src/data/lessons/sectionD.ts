import type { TopicLessonContent } from '../../types/syllabus';

export const SECTION_D_LESSONS: Record<string, TopicLessonContent> = {
  'd1-strings': {
    introduction:
      'In C, strings are character arrays ending with a null terminator \'\\0\'.',
    simpleExplanation:
      'A C string is a char array with a "stop sign" (\'\\0\') at the end so functions know where the text finishes.',
    examDefinition:
      'A string in C is a 1D char array terminated by the null character (\'\\0\'). Standard string functions are declared in <string.h>.',
    detailedExplanation: [
      'Always reserve length + 1 bytes for \'\\0\'. Use fgets(buf, sizeof(buf), stdin) for safe line input (never gets()). Compare strings with strcmp(s1, s2) == 0, not s1 == s2.'
    ],
    subtopics: [
      {
        title: 'Standard <string.h> Functions',
        explanation: 'Four essential functions:',
        points: [
          'strlen(s): Returns length excluding \'\\0\'.',
          'strcpy(dest, src): Copies src into dest.',
          'strcat(dest, src): Appends src to dest.',
          'strcmp(s1, s2): Returns 0 if equal, <0 if s1 < s2, >0 if s1 > s2.'
        ]
      }
    ],
    syntax: [
      {
        label: 'String Declaration & <string.h>',
        syntax: `#include <string.h>
char s1[20] = "MCA";
size_t len = strlen(s1);
if (strcmp(s1, "MCA") == 0) { /* equal */ }`
      }
    ],
    examples: [
      {
        title: 'String Length, Copy, Concatenate & Compare',
        problemStatement: 'Demonstrate strlen, strcpy, strcat, and strcmp.',
        code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char s1[30] = "MCA", copy[30];
    printf("Length: %zu\\n", strlen(s1));

    strcpy(copy, s1);
    strcat(s1, " C Quest");
    printf("Concatenated: %s\\n", s1);

    if (strcmp(copy, "MCA") == 0) {
        printf("copy matches MCA\\n");
    }
    return 0;
}`,
        expectedOutput: `Length: 3
Concatenated: MCA C Quest
copy matches MCA`,
        approach: 'Ensure destination buffers (size 30) are large enough to avoid overflow.',
        lineExplanations: [
          '%zu prints the size_t returned by strlen().'
        ]
      }
    ],
    questions: [
      {
        id: 'd1-q1',
        category: 'Definition',
        question: 'Why must char s[6] be used to store "HELLO"?',
        answer:
          '5 bytes hold H-E-L-L-O, and 1 extra byte holds the null terminator \'\\0\'.\n\nRemember with an analogy: A train with 5 passenger cars still needs a caboose at the end to mark where the train finishes.'
      },
      {
        id: 'd1-q2',
        category: 'Conceptual',
        question: 'Why use strcmp(s1, s2) == 0 instead of s1 == s2?',
        answer:
          's1 == s2 compares memory addresses, not characters. strcmp() compares the text character by character.\n\nRemember with an analogy: Comparing two envelopes by their street addresses instead of opening them to compare the letters inside.'
      },
      {
        id: 'd1-q3',
        category: 'Conceptual',
        question: 'Why is fgets() preferred over gets()?',
        answer:
          'gets() has no buffer-size check and causes buffer overflows (removed in C11); fgets() safely limits characters read.\n\nRemember with an analogy: Pouring water into a cup with an automatic shut-off valve (fgets) instead of a hose with no shut-off (gets).'
      },
      {
        id: 'd1-q4',
        category: 'Output',
        question: 'What does strcmp("cat", "dog") return?',
        answer:
          'A negative integer (< 0), because \'c\' comes before \'d\' in ASCII.\n\nRemember with an analogy: Looking up two words in a dictionary—"cat" appears earlier than "dog", so it has a lower position.'
      }
    ],
    revision: {
      summaryPoints: [
        'Strings end with \'\\0\'; allocate length + 1 bytes.',
        '<string.h>: strlen, strcpy, strcat, strcmp.',
        'Compare with strcmp(a, b) == 0; read lines safely with fgets().'
      ]
    }
  },

  'd2-structures-unions': {
    introduction:
      'Structures and unions group variables of different types under one user-defined name.',
    simpleExplanation:
      'A struct is a form with separate boxes for Roll, Name, and GPA. A union is a single shared box that holds only one field at a time.',
    examDefinition:
      'A structure (struct) groups heterogeneous members where each member has its own memory. A union shares one memory block among all members, equal in size to its largest member.',
    detailedExplanation: [
      'Use dot (s.roll) for struct variables and arrow (p->roll) for struct pointers. In a union, writing one member overwrites the others because all members start at the same address.'
    ],
    subtopics: [
      {
        title: 'struct vs union',
        explanation: 'Key differences:',
        points: [
          'struct: Separate memory per member; all members active; size >= sum of members.',
          'union: Shared memory; one active member at a time; size = largest member.',
          'Operators: . (variable) and -> (pointer).'
        ]
      }
    ],
    syntax: [
      {
        label: 'struct and union',
        syntax: `struct Student { int roll; char name[20]; float gpa; };
union Data { int i; float f; };`
      }
    ],
    examples: [
      {
        title: 'Array of Structures & Pointer Access',
        problemStatement: 'Store 2 students and access fields with . and ->.',
        code: `#include <stdio.h>

struct Student {
    int roll;
    char name[20];
    float gpa;
};

int main(void) {
    struct Student s[2] = {{101, "Aarav", 8.7f}, {102, "Diya", 9.2f}};
    for (int i = 0; i < 2; i++) {
        printf("%d %s %.1f\\n", s[i].roll, s[i].name, s[i].gpa);
    }
    struct Student *p = &s[0];
    printf("First via ptr: %s\\n", p->name);
    return 0;
}`,
        expectedOutput: `101 Aarav 8.7
102 Diya 9.2
First via ptr: Aarav`,
        approach: 'Use s[i].field for array elements and p->field for the pointer.',
        lineExplanations: [
          'p->name is shorthand for (*p).name.'
        ]
      }
    ],
    questions: [
      {
        id: 'd2-q1',
        category: 'Difference',
        question: 'Compare struct and union.',
        answer:
          'struct gives every member separate memory (size >= sum of members). union shares one memory block among all members (size = largest member, one active value at a time).\n\nRemember with an analogy: A struct is a backpack with separate pockets for a book, bottle, and laptop; a union is a single lunchbox that holds either rice OR soup at one time.'
      },
      {
        id: 'd2-q2',
        category: 'Difference',
        question: 'When do you use . vs ->?',
        answer:
          'Use . with a struct/union variable (s.roll), and -> with a pointer to a struct/union (p->roll).\n\nRemember with an analogy: Opening your own wallet directly (.) versus asking a friend holding your wallet to check inside (->).'
      },
      {
        id: 'd2-q3',
        category: 'Output',
        question: 'If union U has int (4B), double (8B), and char (1B), what is sizeof(union U)?',
        answer:
          '8 bytes (the size of its largest member, double).\n\nRemember with an analogy: A parking garage built for 1 truck, 1 car, or 1 bike at a time only needs to be as big as the truck.'
      },
      {
        id: 'd2-q4',
        category: 'Conceptual',
        question: 'Why can sizeof(struct S) exceed the sum of its members’ sizes?',
        answer:
          'Due to memory alignment padding added by the compiler between members.\n\nRemember with an analogy: Packing boxes onto pallets with small foam spacers so every heavy box sits neatly on a grid line.'
      }
    ],
    revision: {
      summaryPoints: [
        'struct = separate memory; union = shared memory (size = largest member).',
        'Use . for variables, -> for pointers.'
      ]
    }
  },

  'd3-reference-variables': {
    introduction:
      'Reference variables exist in C++, NOT in standard C. In C, pointers perform reference-like access.',
    simpleExplanation:
      'A C++ reference is an automatic nickname for a variable. Standard C does not have this—C uses pointers (*p and &x) instead.',
    examDefinition:
      'A reference variable (C++) is an alias for an existing variable (int &r = x;). Standard C does NOT support C++-style reference variables; C achieves indirect modification strictly through pointers.',
    detailedExplanation: [
      'Never write int &r = x; or void swap(int &a, int &b) in a C program—it will fail to compile in C. Always use C pointers (int *p = &x;).'
    ],
    subtopics: [
      {
        title: 'Standard C Pointers vs C++ References',
        explanation: 'Exam-critical distinction:',
        points: [
          'Standard C: Uses pointers (int *p = &x; *p = 20;); can be NULL and reassigned.',
          'C++ Only (NOT C): Uses int &r = x; cannot be NULL or rebound.'
        ]
      }
    ],
    syntax: [
      {
        label: 'Standard C Pointer vs C++ Reference (Comparison)',
        syntax: `/* Standard C (Valid C11) */
int x = 10;
int *p = &x;
*p = 25;

/* C++ ONLY (Invalid in C) */
// int &r = x; r = 25;`
      }
    ],
    examples: [
      {
        title: 'Pointer-Based Modification in Standard C',
        problemStatement: 'Modify a variable indirectly using a C pointer.',
        code: `#include <stdio.h>

void addTen(int *p) {
    if (p != NULL) *p += 10;
}

int main(void) {
    int score = 40;
    addTen(&score);
    printf("score = %d\\n", score);
    return 0;
}`,
        expectedOutput: `score = 50`,
        approach: 'Pass &score to addTen(int *p) and update via *p.',
        lineExplanations: [
          'Standard C uses *p and &score rather than C++ & references.'
        ]
      }
    ],
    questions: [
      {
        id: 'd3-q1',
        category: 'Conceptual',
        question: 'Does standard C support C++-style reference variables (int &r = x;)?',
        answer:
          'No. int &r = x; is C++-only syntax and causes a compile error in standard C.\n\nRemember with an analogy: Asking for an automatic transmission in a manual-only vintage car—that feature belongs to a different model (C++).'
      },
      {
        id: 'd3-q2',
        category: 'Conceptual',
        question: 'How does C achieve reference-like behaviour?',
        answer:
          'By using pointers: passing &var to a function expecting int *p and modifying *p.\n\nRemember with an analogy: Instead of giving someone a magic twin name tag, you hand them the exact GPS coordinates (&var) to visit and edit.'
      },
      {
        id: 'd3-q3',
        category: 'Difference',
        question: 'Compare C pointers and C++ reference variables.',
        answer:
          'A C pointer holds an address explicitly, needs *, can be NULL, and can be reassigned. A C++ reference is an automatic alias, cannot be NULL, and cannot be rebound.\n\nRemember with an analogy: A pointer is a changeable forwarding address card, while a C++ reference is a permanent nickname.'
      },
      {
        id: 'd3-q4',
        category: 'Programming',
        question: 'Write a standard C function to double an int in place.',
        answer:
          'void makeDouble(int *p) { if (p != NULL) *p *= 2; }\n\nRemember with an analogy: Sending a tailor to your home address (*p) to alter your suit right in your closet.'
      }
    ],
    revision: {
      summaryPoints: [
        'Standard C has NO C++ reference variables (int &r is C++ only).',
        'Use C pointers (int *p = &x;) for indirect modification.'
      ]
    }
  },

  'd4-searching': {
    introduction:
      'Searching finds the index of a target key in an array using Linear Search or Binary Search.',
    simpleExplanation:
      'Linear search checks every item one by one. Binary search opens a sorted list in the middle and throws away half each step.',
    examDefinition:
      'Linear Search sequentially scans an array in O(n) time. Binary Search divides a SORTED array in half on each step, running in O(log n) time.',
    detailedExplanation: [
      'Binary Search REQUIRES sorted input. Compute mid = low + (high - low) / 2 while low <= high.'
    ],
    subtopics: [
      {
        title: 'Linear vs Binary Search',
        explanation: 'Key comparison:',
        points: [
          'Linear Search: Works on unsorted or sorted data; O(n) worst-case.',
          'Binary Search: Sorted data ONLY; O(log n) worst-case; O(1) best-case.'
        ]
      }
    ],
    examples: [
      {
        title: 'Linear Search',
        problemStatement: 'Search for key 23 in an unsorted array.',
        code: `#include <stdio.h>

int linearSearch(const int a[], int n, int key) {
    for (int i = 0; i < n; i++) {
        if (a[i] == key) return i;
    }
    return -1;
}

int main(void) {
    int a[] = {14, 7, 23, 9, 15};
    printf("Index: %d\\n", linearSearch(a, 5, 23));
    return 0;
}`,
        expectedOutput: `Index: 2`,
        approach: 'Scan 0..n-1 and return index on match or -1.',
        lineExplanations: [
          '-1 means not found.'
        ]
      },
      {
        title: 'Binary Search (Sorted Array)',
        problemStatement: 'Search for key 31 in a sorted array.',
        code: `#include <stdio.h>

int binarySearch(const int a[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == key) return mid;
        else if (key < a[mid]) high = mid - 1;
        else low = mid + 1;
    }
    return -1;
}

int main(void) {
    int sorted[] = {5, 12, 19, 25, 31, 42};
    printf("Index: %d\\n", binarySearch(sorted, 6, 31));
    return 0;
}`,
        expectedOutput: `Index: 4`,
        approach: 'Repeatedly compare key with a[mid] and halve [low, high].',
        lineExplanations: [
          'sorted[] must be sorted in ascending order.'
        ]
      }
    ],
    questions: [
      {
        id: 'd4-q1',
        category: 'Conceptual',
        question: 'What is the mandatory requirement for Binary Search?',
        answer:
          'The array must be sorted; otherwise discarding half the array can miss the target.\n\nRemember with an analogy: You can only jump to the middle of a dictionary to find a word because its pages are in alphabetical order.'
      },
      {
        id: 'd4-q2',
        category: 'Difference',
        question: 'Compare Linear Search and Binary Search.',
        answer:
          'Linear Search works on any array in O(n) time. Binary Search requires sorted data and runs in O(log n) time.\n\nRemember with an analogy: Finding a friend in a random crowd by checking every face (Linear) versus finding a page number in a numbered book by opening to the middle (Binary).'
      },
      {
        id: 'd4-q3',
        category: 'Conceptual',
        question: 'Why write mid = low + (high - low) / 2?',
        answer:
          'It prevents integer overflow when low + high exceeds INT_MAX.\n\nRemember with an analogy: Measuring the halfway point between two mileposts by taking half the distance between them rather than adding two huge numbers together.'
      },
      {
        id: 'd4-q4',
        category: 'Output',
        question: 'What does a search function return when the key is absent?',
        answer:
          '-1, since valid array indices are 0 or greater.\n\nRemember with an analogy: An elevator panel showing "-1" for a floor that doesn’t exist above ground.'
      }
    ],
    revision: {
      summaryPoints: [
        'Linear: any array, O(n).',
        'Binary: SORTED array only, O(log n), loop while (low <= high).'
      ]
    }
  },

  'd5-sorting': {
    introduction:
      'Sorting arranges elements in ascending or descending order. Bubble, Selection, and Insertion Sort are the three classic O(n^2) sorts.',
    simpleExplanation:
      'Bubble sort swaps neighbours; Selection sort picks the smallest item each round; Insertion sort slides each card into its sorted spot.',
    examDefinition:
      'Sorting orders elements sequentially. Bubble, Selection, and Insertion Sort are in-place comparison sorts with O(n^2) worst-case time and O(1) space.',
    detailedExplanation: [
      'Bubble Sort compares adjacent pairs (best O(n) with swapped flag). Selection Sort finds the minimum and does at most n - 1 swaps total. Insertion Sort shifts larger elements right and is O(n) on nearly sorted data.'
    ],
    subtopics: [
      {
        title: 'Complexity Summary',
        explanation: 'All three are in-place (O(1) extra space):',
        points: [
          'Bubble Sort: Best O(n) (with flag), Worst O(n^2).',
          'Selection Sort: Always O(n^2), fewest swaps (<= n - 1).',
          'Insertion Sort: Best O(n) (sorted), Worst O(n^2).'
        ]
      }
    ],
    examples: [
      {
        title: 'Bubble Sort',
        problemStatement: 'Sort an array using Bubble Sort.',
        code: `#include <stdio.h>

void bubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
}

int main(void) {
    int a[] = {64, 34, 25, 12, 22};
    bubbleSort(a, 5);
    for (int i = 0; i < 5; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`,
        expectedOutput: `12 22 25 34 64 `,
        approach: 'Swap out-of-order neighbours; stop early if a pass makes 0 swaps.',
        lineExplanations: [
          'n - 1 - i skips already-sorted elements at the end.'
        ]
      },
      {
        title: 'Selection Sort',
        problemStatement: 'Sort an array using Selection Sort.',
        code: `#include <stdio.h>

void selectionSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int min = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[min]) min = j;
        }
        int t = a[i]; a[i] = a[min]; a[min] = t;
    }
}

int main(void) {
    int a[] = {29, 10, 14, 37, 13};
    selectionSort(a, 5);
    for (int i = 0; i < 5; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`,
        expectedOutput: `10 13 14 29 37 `,
        approach: 'Pick the smallest element in [i..n-1] and swap it into index i.',
        lineExplanations: [
          'Performs at most one swap per outer pass.'
        ]
      },
      {
        title: 'Insertion Sort',
        problemStatement: 'Sort an array using Insertion Sort.',
        code: `#include <stdio.h>

void insertionSort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = a[i], j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}

int main(void) {
    int a[] = {12, 11, 13, 5, 6};
    insertionSort(a, 5);
    for (int i = 0; i < 5; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`,
        expectedOutput: `5 6 11 12 13 `,
        approach: 'Shift larger sorted elements right and insert key into the gap.',
        lineExplanations: [
          'j >= 0 is checked first so a[-1] is never accessed.'
        ]
      }
    ],
    questions: [
      {
        id: 'd5-q1',
        category: 'Difference',
        question: 'Compare Bubble, Selection, and Insertion Sort.',
        answer:
          'All three are O(n^2) worst-case, O(1) space. Bubble swaps neighbours; Selection minimises swaps (<= n-1); Insertion is fastest (O(n)) on nearly sorted data.\n\nRemember with an analogy: Organising books on a shelf—comparing pairs next to each other (Bubble), picking the shortest book for slot 1 (Selection), or sliding each new book into its right spot (Insertion).'
      },
      {
        id: 'd5-q2',
        category: 'Conceptual',
        question: 'Which sort makes the fewest swaps?',
        answer:
          'Selection Sort (at most n - 1 swaps).\n\nRemember with an analogy: Moving heavy furniture by picking the exact piece for each corner once rather than sliding pieces back and forth.'
      },
      {
        id: 'd5-q3',
        category: 'Conceptual',
        question: 'What does "in-place sorting" mean?',
        answer:
          'Sorting inside the original array using only O(1) extra memory.\n\nRemember with an analogy: Rearranging people in a single row of chairs without bringing in extra chairs.'
      },
      {
        id: 'd5-q4',
        category: 'Conceptual',
        question: 'Why does Insertion Sort run in O(n) on an already-sorted array?',
        answer:
          'The inner while loop exits immediately on the first check for every element, doing zero shifts.\n\nRemember with an analogy: Checking a pre-sorted deck of playing cards—you glance at each card and leave it right where it is.'
      }
    ],
    revision: {
      summaryPoints: [
        'All three: O(n^2) worst-case, O(1) extra space.',
        'Selection = fewest swaps; Insertion = O(n) best-case on sorted input.'
      ]
    }
  },

  'd6-file-handling': {
    introduction:
      'File handling saves data permanently on disk using a FILE pointer in <stdio.h>.',
    simpleExplanation:
      'Like borrowing a notebook: open it (fopen), check you found it (fp != NULL), read/write (fgets/fprintf), and close it (fclose).',
    examDefinition:
      'File handling uses a FILE * stream pointer and <stdio.h> functions (fopen, fclose, fprintf, fscanf, fgetc, fputc, fgets, fputs) to read and write disk files.',
    detailedExplanation: [
      'Always check if (fp == NULL) after fopen() and always call fclose(fp) when finished so buffered writes are saved to disk.'
    ],
    subtopics: [
      {
        title: 'File Modes & Functions',
        explanation: 'Essential modes and I/O calls:',
        points: [
          '"r": Read (fails if file missing).',
          '"w": Write (creates new or erases existing file).',
          '"a": Append (writes at end without erasing).',
          'Read/Write: fprintf/fscanf (formatted), fgets/fputs (lines), fgetc/fputc (chars).'
        ]
      }
    ],
    syntax: [
      {
        label: 'Safe File Open, Write, Close',
        syntax: `FILE *fp = fopen("data.txt", "w");
if (fp == NULL) return 1;
fprintf(fp, "Hello\\n");
fclose(fp);`
      }
    ],
    examples: [
      {
        title: 'Write and Read a Text File',
        problemStatement: 'Write two lines to a file, close it, then read and print them.',
        code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("student.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "Name: Aarav\\nMarks: 88\\n");
    fclose(fp);

    fp = fopen("student.txt", "r");
    if (fp == NULL) return 1;
    char line[100];
    while (fgets(line, sizeof(line), fp) != NULL) {
        printf("%s", line);
    }
    fclose(fp);
    return 0;
}`,
        expectedOutput: `Name: Aarav
Marks: 88`,
        approach: 'Check NULL after each fopen(), close after writing, then read with fgets() until NULL.',
        lineExplanations: [
          'fclose(fp) flushes written data to disk before reopening in "r" mode.'
        ]
      }
    ],
    questions: [
      {
        id: 'd6-q1',
        category: 'Difference',
        question: 'Compare "r", "w", and "a" file modes.',
        answer:
          '"r" reads an existing file (NULL if missing). "w" creates or erases a file for writing. "a" appends to the end without erasing existing content.\n\nRemember with an analogy: Reading a diary ("r"), tearing out all pages to start fresh ("w"), or adding a new entry at the bottom ("a").'
      },
      {
        id: 'd6-q2',
        category: 'Conceptual',
        question: 'Why check if (fp == NULL) after fopen()?',
        answer:
          'fopen() returns NULL if the file cannot be opened; using a NULL pointer crashes the program.\n\nRemember with an analogy: Checking that a door actually unlocked before walking into the room.'
      },
      {
        id: 'd6-q3',
        category: 'Conceptual',
        question: 'Why is fclose(fp) necessary?',
        answer:
          'It flushes buffered data to disk so nothing is lost and releases the OS file handle.\n\nRemember with an analogy: Saving and closing a notebook before putting it back on the shelf so pages don’t get damaged.'
      },
      {
        id: 'd6-q4',
        category: 'Conceptual',
        question: 'Why avoid while (!feof(fp))?',
        answer:
          'feof(fp) only triggers after a failed read, causing the last line to be processed twice. Loop on fgets(...) != NULL or fgetc(...) != EOF instead.\n\nRemember with an analogy: Waiting for the coffee pot to sputter empty before stopping instead of checking if the cup is full first.'
      }
    ],
    revision: {
      summaryPoints: [
        'FILE *fp; check fp == NULL; always call fclose(fp).',
        'Modes: "r" (read), "w" (overwrite), "a" (append).',
        'Loop on fgets != NULL or fgetc != EOF, not !feof(fp).'
      ]
    }
  }
};
