import type { SectionId, SectionMeta, TopicRecord } from '../types/syllabus';
import { LESSONS } from './lessons';

export const SECTIONS: SectionMeta[] = [
  {
    id: 'section-a',
    code: 'A',
    title: 'Programming Fundamentals',
    description:
      'Foundational problem-solving concepts including the Program Development Life Cycle, algorithms, flowcharts, pseudocode, and decision tables.',
    order: 1,
  },
  {
    id: 'section-b',
    code: 'B',
    title: 'C Language Basics',
    description:
      'Core C syntax, data types, operators, standard I/O, preprocessor directives, control flow statements, and 1D/2D arrays.',
    order: 2,
  },
  {
    id: 'section-c',
    code: 'C',
    title: 'Functions and Pointers',
    description:
      'Memory addresses, pointer arithmetic, modular functions, argument passing, recursion, storage classes, and dynamic memory allocation.',
    order: 3,
  },
  {
    id: 'section-d',
    code: 'D',
    title: 'Advanced C Concepts',
    description:
      'Strings, structures and unions, reference variables (C vs C++), searching and sorting algorithms, and file handling in C.',
    order: 4,
  },
];

const RAW_TOPICS: TopicRecord[] = [
  // SECTION A — Programming Fundamentals
  {
    id: 'a1-pdlc',
    sectionId: 'section-a',
    orderInSection: 1,
    globalOrder: 1,
    title: 'Program Development Life Cycle (PDLC)',
    shortDescription:
      'Structured stages of designing, coding, testing, documenting, and maintaining software.',
    isProgrammingTopic: false,
    isContentReady: false,
  },
  {
    id: 'a2-algorithms-flowcharts-pseudocode',
    sectionId: 'section-a',
    orderInSection: 2,
    globalOrder: 2,
    title: 'Algorithms, Flowcharts and Pseudocode',
    shortDescription:
      'Step-by-step problem representation using structured logic, visual symbols, and English-like notation.',
    isProgrammingTopic: false,
    isContentReady: false,
  },
  {
    id: 'a3-decision-tables',
    sectionId: 'section-a',
    orderInSection: 3,
    globalOrder: 3,
    title: 'Decision Tables',
    shortDescription:
      'Tabular representation of complex conditions, alternatives, actions, and decision rules.',
    isProgrammingTopic: false,
    isContentReady: false,
  },

  // SECTION B — C Language Basics
  {
    id: 'b1-intro-structure',
    sectionId: 'section-b',
    orderInSection: 1,
    globalOrder: 4,
    title: 'Introduction and Structure of C Program',
    shortDescription:
      'Characteristics of C, anatomy of a C source file, headers, main(), comments, and compilation flow.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'b2-data-types-variables',
    sectionId: 'section-b',
    orderInSection: 2,
    globalOrder: 5,
    title: 'Data Types, Variables and Type Conversion',
    shortDescription:
      'Primitive and derived types, identifiers, constants, modifiers, implicit promotion, and explicit casting.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'b3-operators-expressions',
    sectionId: 'section-b',
    orderInSection: 3,
    globalOrder: 6,
    title: 'Operators, Expressions and Precedence',
    shortDescription:
      'Arithmetic, relational, logical, bitwise, assignment, and conditional operators with precedence rules.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'b4-io-functions',
    sectionId: 'section-b',
    orderInSection: 4,
    globalOrder: 7,
    title: 'Input/Output Functions (printf, scanf, getchar, putchar)',
    shortDescription:
      'Formatted and character-based standard I/O, format specifiers, escape sequences, and address-of usage.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'b5-preprocessor-directives',
    sectionId: 'section-b',
    orderInSection: 5,
    globalOrder: 8,
    title: 'Preprocessor Directives (#include, #define)',
    shortDescription:
      'Compile-time text substitution, header inclusion, object-like and function-like macros.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'b6-conditional-statements',
    sectionId: 'section-b',
    orderInSection: 6,
    globalOrder: 9,
    title: 'Conditional Statements (if-else, switch)',
    shortDescription:
      'Branching control flow with if, if-else, nested if, else-if ladder, and switch-case.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'b7-looping-statements',
    sectionId: 'section-b',
    orderInSection: 7,
    globalOrder: 10,
    title: 'Looping Statements (for, while, do-while)',
    shortDescription:
      'Entry-controlled and exit-controlled iteration, loop control components, and nested loops.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'b8-jump-statements',
    sectionId: 'section-b',
    orderInSection: 8,
    globalOrder: 11,
    title: 'Jump Statements (break, continue, goto)',
    shortDescription:
      'Unconditional transfer of control inside loops and switch blocks, and cautions around goto.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'b9-arrays',
    sectionId: 'section-b',
    orderInSection: 9,
    globalOrder: 12,
    title: 'Arrays (1D and 2D)',
    shortDescription:
      'Contiguous fixed-size collections, zero-based indexing, bounds safety, and matrix operations.',
    isProgrammingTopic: true,
    isContentReady: false,
  },

  // SECTION C — Functions and Pointers
  {
    id: 'c1-pointers-arithmetic',
    sectionId: 'section-c',
    orderInSection: 1,
    globalOrder: 13,
    title: 'Pointers and Pointer Arithmetic',
    shortDescription:
      'Memory addresses, dereferencing, null pointers, pointer arithmetic, and array-pointer equivalence.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'c2-library-user-functions',
    sectionId: 'section-c',
    orderInSection: 2,
    globalOrder: 14,
    title: 'Library and User-Defined Functions',
    shortDescription:
      'Modular decomposition using prototypes, definitions, calls, parameters, and return values.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'c3-call-by-value-reference',
    sectionId: 'section-c',
    orderInSection: 3,
    globalOrder: 15,
    title: 'Call by Value and Call by Reference',
    shortDescription:
      'Value-passing semantics in C and simulating call-by-reference using pointer parameters.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'c4-recursion',
    sectionId: 'section-c',
    orderInSection: 4,
    globalOrder: 16,
    title: 'Recursion',
    shortDescription:
      'Self-referential functions, base and recursive cases, call stack execution, and classic problems.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'c5-storage-classes',
    sectionId: 'section-c',
    orderInSection: 5,
    globalOrder: 17,
    title: 'Storage Classes (auto, static, extern, register)',
    shortDescription:
      'Scope, lifetime, default initial values, storage location, and linkage of C variables.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'c6-dynamic-memory-allocation',
    sectionId: 'section-c',
    orderInSection: 6,
    globalOrder: 18,
    title: 'Dynamic Memory Allocation (malloc, calloc, realloc, free)',
    shortDescription:
      'Runtime heap allocation, NULL checks, resizing blocks, preventing memory leaks and dangling pointers.',
    isProgrammingTopic: true,
    isContentReady: false,
  },

  // SECTION D — Advanced C Concepts
  {
    id: 'd1-strings',
    sectionId: 'section-d',
    orderInSection: 1,
    globalOrder: 19,
    title: 'Strings and String Handling Functions',
    shortDescription:
      'Null-terminated character arrays, safe string I/O, and standard string.h library functions.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'd2-structures-unions',
    sectionId: 'section-d',
    orderInSection: 2,
    globalOrder: 20,
    title: 'Structures and Unions',
    shortDescription:
      'User-defined heterogeneous types, member access, arrays/pointers to structs, and shared union memory.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'd3-reference-variables',
    sectionId: 'section-d',
    orderInSection: 3,
    globalOrder: 21,
    title: 'Reference Variables',
    shortDescription:
      'Clarifying reference variables in C vs C++, why standard C lacks C++ references, and pointer alternatives.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'd4-searching',
    sectionId: 'section-d',
    orderInSection: 4,
    globalOrder: 22,
    title: 'Searching (Linear and Binary Search)',
    shortDescription:
      'Sequential scanning vs divide-and-conquer search on sorted arrays, dry runs, and complexity.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'd5-sorting',
    sectionId: 'section-d',
    orderInSection: 5,
    globalOrder: 23,
    title: 'Sorting (Bubble, Selection and Insertion Sort)',
    shortDescription:
      'Comparison-based sorting algorithms, pass-by-pass dry runs, implementations, and complexity comparison.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
  {
    id: 'd6-file-handling',
    sectionId: 'section-d',
    orderInSection: 6,
    globalOrder: 24,
    title: 'File Handling in C',
    shortDescription:
      'Persistent file I/O using FILE pointers, fopen/fclose, file modes, and text read/write functions.',
    isProgrammingTopic: true,
    isContentReady: false,
  },
];

export const TOPICS: TopicRecord[] = RAW_TOPICS.map((topic) => {
  const lessonContent = LESSONS[topic.id];
  return {
    ...topic,
    isContentReady: Boolean(lessonContent),
    content: lessonContent,
  };
});

export function getSectionById(sectionId: string): SectionMeta | undefined {
  return SECTIONS.find((section) => section.id === sectionId);
}

export function getTopicsBySection(sectionId: SectionId): TopicRecord[] {
  return TOPICS.filter((topic) => topic.sectionId === sectionId).sort(
    (a, b) => a.orderInSection - b.orderInSection
  );
}

export function getTopicById(topicId: string): TopicRecord | undefined {
  return TOPICS.find((topic) => topic.id === topicId);
}

export function getAdjacentTopics(topicId: string): {
  previous: TopicRecord | null;
  next: TopicRecord | null;
} {
  const index = TOPICS.findIndex((topic) => topic.id === topicId);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? TOPICS[index - 1] : null,
    next: index < TOPICS.length - 1 ? TOPICS[index + 1] : null,
  };
}
