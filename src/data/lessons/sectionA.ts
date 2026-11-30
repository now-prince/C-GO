import type { TopicLessonContent } from '../../types/syllabus';

export const SECTION_A_LESSONS: Record<string, TopicLessonContent> = {
  'a1-pdlc': {
    introduction:
      'The Program Development Life Cycle (PDLC) is the step-by-step process used to build reliable, bug-free software.',
    simpleExplanation:
      'Think of building a house: you plan the blueprint first, then build, inspect for defects, write the manual, and maintain it.',
    examDefinition:
      'PDLC is a systematic sequence of phases—problem analysis, solution design, coding, testing and debugging, documentation, and maintenance—followed to develop and maintain a program.',
    detailedExplanation: [
      'Following PDLC prevents messy code and catches logic mistakes early before writing C statements. If testing reveals a flaw, you loop back to design or coding to fix it.'
    ],
    subtopics: [
      {
        title: 'Six Stages of PDLC',
        explanation: 'Every program moves through these six stages in order:',
        points: [
          '1. Problem Analysis: Identify inputs, expected outputs, and constraints.',
          '2. Solution Design: Plan logic using algorithms, flowcharts, or pseudocode.',
          '3. Coding: Translate the design into valid C syntax.',
          '4. Testing & Debugging: Run test cases to find and fix syntax, runtime, and logical errors.',
          '5. Documentation: Add code comments (internal) and user guides (external).',
          '6. Maintenance: Deploy and update the program over time.'
        ]
      }
    ],
    diagrams: [
      {
        title: 'PDLC Flow',
        content: [
          '1. Analysis -> 2. Design -> 3. Coding -> 4. Testing & Debugging -> 5. Documentation -> 6. Maintenance',
          '                  ^                                |',
          '                  +------ Fix logic / bugs --------+'
        ].join('\n')
      }
    ],
    examples: [
      {
        title: 'Pass/Fail Checker (PDLC in Practice)',
        problemStatement:
          'Check if a student mark (0–100) is a PASS (>= 40) or FAIL, rejecting invalid marks.',
        code: `#include <stdio.h>

int main(void) {
    int mark;
    printf("Enter mark (0-100): ");
    scanf("%d", &mark);

    if (mark < 0 || mark > 100) {
        printf("Invalid mark.\\n");
    } else if (mark >= 40) {
        printf("PASS\\n");
    } else {
        printf("FAIL\\n");
    }
    return 0;
}`,
        expectedOutput: `Enter mark (0-100): 72
PASS`,
        approach: 'Validate bounds (0–100) first, then check the pass threshold (40).',
        lineExplanations: [
          'mark < 0 || mark > 100 catches invalid inputs.',
          'mark >= 40 decides PASS vs FAIL.'
        ]
      }
    ],
    questions: [
      {
        id: 'a1-q1',
        category: 'Definition',
        question: 'What are the six stages of PDLC?',
        answer:
          '1. Problem Analysis, 2. Solution Design, 3. Coding, 4. Testing & Debugging, 5. Documentation, and 6. Implementation & Maintenance.\n\nRemember with an analogy: Cooking a new dish follows the same path—check ingredients (analysis), pick a recipe (design), cook (coding), taste and adjust salt (testing/debugging), write the recipe card (documentation), and tweak it next time (maintenance).'
      },
      {
        id: 'a1-q2',
        category: 'Difference',
        question: 'Distinguish between syntax, runtime, and logical errors.',
        answer:
          'Syntax errors break C grammar rules and stop compilation (e.g., missing semicolon). Runtime errors happen while running (e.g., divide by zero). Logical errors compile and run, but give wrong answers due to flawed logic.\n\nRemember with an analogy: A syntax error is a spelling mistake in a letter; a runtime error is tripping while delivering it; a logical error is delivering the right letter to the wrong address.'
      },
      {
        id: 'a1-q3',
        category: 'Difference',
        question: 'What is the difference between testing and debugging?',
        answer:
          'Testing runs the program with inputs to check if bugs exist. Debugging finds the root cause of a bug and fixes it.\n\nRemember with an analogy: A medical check-up that spots a fever is testing; finding the infection and prescribing medicine is debugging.'
      },
      {
        id: 'a1-q4',
        category: 'Difference',
        question: 'Differentiate between internal and external documentation.',
        answer:
          'Internal documentation is comments and clear variable names inside the source code. External documentation is separate user manuals and design notes.\n\nRemember with an analogy: Labels stuck inside a car’s engine bay are internal documentation; the owner’s handbook in the glovebox is external documentation.'
      }
    ],
    revision: {
      summaryPoints: [
        'Stages: Analysis -> Design -> Coding -> Testing & Debugging -> Documentation -> Maintenance.',
        'Syntax error = compile-time; Runtime/Logical error = execution-time.',
        'Testing detects bugs; debugging fixes them.'
      ]
    }
  },

  'a2-algorithms-flowcharts-pseudocode': {
    introduction:
      'Algorithms, flowcharts, and pseudocode let you plan program logic clearly before writing C code.',
    simpleExplanation:
      'An algorithm is a numbered recipe, a flowchart is a visual map of that recipe, and pseudocode is a plain-English draft that looks like code.',
    examDefinition:
      'An algorithm is a finite sequence of unambiguous steps to solve a problem. A flowchart is its graphical diagram using standard symbols. Pseudocode is an informal, English-like structured notation for expressing logic.',
    detailedExplanation: [
      'Every valid algorithm must have five properties: Input, Output, Definiteness (clear steps), Finiteness (must stop), and Effectiveness (basic, doable steps).'
    ],
    subtopics: [
      {
        title: 'Flowchart Symbols',
        explanation: 'Standard symbols connected by top-to-bottom arrows:',
        points: [
          'Oval: Start / Stop.',
          'Parallelogram: Input / Output.',
          'Rectangle: Processing / Calculation.',
          'Diamond: Decision (Yes / No).'
        ]
      }
    ],
    diagrams: [
      {
        title: 'Flowchart: Largest of Two Numbers (A, B)',
        content: [
          '    ( Start )',
          '        |',
          '        v',
          '   / Read A, B /',
          '        |',
          '        v',
          '  < Is A > B ? >',
          '   /          \\',
          ' Yes           No',
          '  |             |',
          '  v             v',
          '[Print A]    [Print B]',
          '  \\             /',
          '   +-----+-----+',
          '         |',
          '         v',
          '     ( Stop )'
        ].join('\n')
      }
    ],
    examples: [
      {
        title: 'Sum of First N Natural Numbers',
        problemStatement: 'Compute 1 + 2 + ... + N for a positive integer N.',
        code: `#include <stdio.h>

int main(void) {
    int n, sum = 0;
    printf("Enter N: ");
    scanf("%d", &n);

    for (int i = 1; i <= n; i++) {
        sum += i;
    }

    printf("Sum = %d\\n", sum);
    return 0;
}`,
        expectedOutput: `Enter N: 5
Sum = 15`,
        approach: 'Initialise sum = 0 and add i from 1 to N.',
        lineExplanations: [
          'for loop repeats N times, adding each i to sum.'
        ]
      }
    ],
    questions: [
      {
        id: 'a2-q1',
        category: 'Definition',
        question: 'List the five characteristics of a good algorithm.',
        answer:
          'Input (zero or more), Output (at least one), Definiteness (clear steps), Finiteness (terminates in finite steps), and Effectiveness (each step is basic and doable).\n\nRemember with an analogy: A GPS route has a start (input), destination (output), exact turn names (definiteness), a finish point (finiteness), and drivable roads (effectiveness).'
      },
      {
        id: 'a2-q2',
        category: 'Conceptual',
        question: 'Name the four main flowchart symbols and their uses.',
        answer:
          'Oval (Start/Stop), Parallelogram (Input/Output), Rectangle (Process/Calculation), and Diamond (Decision with Yes/No branches).\n\nRemember with an analogy: Road signs use distinct shapes—an octagon always means Stop, and a diamond warns of a fork ahead—so drivers recognise them instantly.'
      },
      {
        id: 'a2-q3',
        category: 'Difference',
        question: 'Compare algorithms, flowcharts, and pseudocode.',
        answer:
          'An algorithm is a numbered list of steps; a flowchart shows those steps visually with shapes and arrows; pseudocode uses indented, code-like English without strict compiler syntax.\n\nRemember with an analogy: Giving directions by text message (algorithm), drawing a map (flowchart), and writing shorthand turn notes (pseudocode).'
      },
      {
        id: 'a2-q4',
        category: 'Conceptual',
        question: 'What is a dry run?',
        answer:
          'A dry run is manually tracing an algorithm step by step on paper with sample inputs to verify the output.\n\nRemember with an analogy: Walking through a fire drill before a real emergency to make sure every exit works.'
      }
    ],
    revision: {
      summaryPoints: [
        '5 properties: Input, Output, Definiteness, Finiteness, Effectiveness.',
        'Symbols: Oval (Start/Stop), Parallelogram (I/O), Rectangle (Process), Diamond (Decision).',
        'Dry run = paper trace with sample values.'
      ]
    }
  },

  'a3-decision-tables': {
    introduction:
      'Decision tables organise complex multi-condition rules into a clean grid so no case is forgotten.',
    simpleExplanation:
      'It is a cheat-sheet table: the top half lists Yes/No questions, and the bottom half ticks which action to take for each column.',
    examDefinition:
      'A decision table is a tabular representation of decision logic that maps combinations of conditions to corresponding actions using numbered rules.',
    detailedExplanation: [
      'A decision table has four quadrants: Condition Stub (top-left), Condition Entries (top-right), Action Stub (bottom-left), and Action Entries (bottom-right). With N binary (Y/N) conditions, there are 2^N possible rules. A dash (-) means "don’t care".'
    ],
    subtopics: [
      {
        title: 'Four Quadrants & Construction',
        explanation: 'Every column on the right is one complete Rule:',
        points: [
          'Condition Stub: Lists all conditions.',
          'Condition Entries: Y, N, or - (don’t care) for each rule.',
          'Action Stub: Lists all possible actions.',
          'Action Entries: Marks X for actions triggered by that rule.'
        ]
      }
    ],
    diagrams: [
      {
        title: 'Library Borrowing Decision Table (2^2 = 4 Rules)',
        content: [
          '+------------------------------+----+----+----+----+',
          '| Conditions / Actions         | R1 | R2 | R3 | R4 |',
          '+------------------------------+----+----+----+----+',
          '| C1: Valid member card?       | Y  | Y  | N  | N  |',
          '| C2: Any overdue books?       | N  | Y  | N  | Y  |',
          '+------------------------------+----+----+----+----+',
          '| A1: Allow borrowing          | X  |    |    |    |',
          '| A2: Ask to pay fine          |    | X  |    | X  |',
          '| A3: Deny borrowing           |    |    | X  | X  |',
          '+------------------------------+----+----+----+----+'
        ].join('\n')
      }
    ],
    examples: [
      {
        title: 'Decision Table in C',
        problemStatement: 'Implement the library borrowing decision table in C.',
        code: `#include <stdio.h>

int main(void) {
    int cardValid = 1, overdue = 0;

    if (cardValid && !overdue) {
        printf("Allow borrowing.\\n");
    } else if (cardValid && overdue) {
        printf("Ask to pay fine.\\n");
    } else if (!cardValid && !overdue) {
        printf("Deny borrowing.\\n");
    } else {
        printf("Pay fine and deny borrowing.\\n");
    }
    return 0;
}`,
        expectedOutput: `Allow borrowing.`,
        approach: 'Map each rule column (R1–R4) to one if-else-if branch.',
        lineExplanations: [
          'Each branch matches one unique combination of cardValid and overdue.'
        ]
      }
    ],
    questions: [
      {
        id: 'a3-q1',
        category: 'Definition',
        question: 'What are the four quadrants of a decision table?',
        answer:
          'Condition Stub (top-left), Condition Entries (top-right), Action Stub (bottom-left), and Action Entries (bottom-right).\n\nRemember with an analogy: A restaurant combo menu—top lists choices (veg/non-veg, spicy/mild), bottom ticks what arrives on your plate for each combo column.'
      },
      {
        id: 'a3-q2',
        category: 'Conceptual',
        question: 'How many rules exist for 3 binary (Yes/No) conditions, and what does "-" mean?',
        answer:
          '2^3 = 8 rules. A dash (-) means "don’t care"—the condition does not affect the outcome of that rule.\n\nRemember with an analogy: At a movie theatre, if a ticket is free for infants under 2 regardless of weekday or weekend, the day of the week is a "don’t care" (-).'
      },
      {
        id: 'a3-q3',
        category: 'Difference',
        question: 'When is a decision table better than a flowchart?',
        answer:
          'Decision tables are better for checking many simultaneous conditions without missing combinations; flowcharts are better for showing sequential steps and loops.\n\nRemember with an analogy: A tax-slab chart (decision table) beats a winding board game (flowchart) when checking multiple rules at once.'
      },
      {
        id: 'a3-q4',
        category: 'Conceptual',
        question: 'State one advantage and one limitation of decision tables.',
        answer:
          'Advantage: Guarantees all combinations are covered. Limitation: Cannot represent loops or step-by-step order well.\n\nRemember with an analogy: A flight checklist ensures nothing is missed, but it doesn’t show the route on a map.'
      }
    ],
    revision: {
      summaryPoints: [
        '4 quadrants: Condition Stub, Condition Entries, Action Stub, Action Entries.',
        'N binary conditions = 2^N rules; "-" = don’t care.',
        'Best for multi-condition rules; poor for loops.'
      ]
    }
  }
};
