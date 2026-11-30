# C QUEST --- C Programming Exam Preparation App

## Three-Phase Product Requirements Document (PRD)

**Purpose:** Build a personal, mobile-first digital textbook for
preparing for the MCA FYIP Semester-I C Programming (CSL1010)
examination.

**Product name:** C QUEST\
**Primary user:** One student\
**Platform:** Responsive web application (mobile-first,
desktop-compatible)\
**Content model:** Bundled, locally available educational content\
**Development approach:** Build in three phases: foundation, educational
content, and UI/UX polish.

------------------------------------------------------------------------

# 1. Product Vision

C QUEST is a structured digital textbook that presents the student's
exact C Programming syllabus in a clear, sequential, beginner-friendly
and exam-oriented way.

The application should help the student learn independently. It is not
intended to act as an AI tutor, automated course, or gamified learning
platform. The quality and completeness of the educational content are
the highest priorities.

The app should feel like a carefully designed textbook combined with a
clean developer documentation interface.

## 1.1 Core goals

-   Cover every topic and subtopic in the supplied syllabus.
-   Present topics in the exact syllabus order.
-   Explain concepts from beginner level while retaining formal,
    exam-ready definitions.
-   Include correct C syntax, complete programs, expected outputs and
    explanations where relevant.
-   Provide meaningful questions with complete model answers for every
    topic.
-   Make it easy to move sequentially through the syllabus.
-   Work well on mobile phones and desktop computers.
-   Keep the application lightweight and usable without login or a
    backend.

## 1.2 Non-goals

Do not build: - Login, registration or user accounts. - Backend
services, databases or cloud synchronisation. - External AI APIs or
chatbot functionality. - Mock examination systems or timed tests. -
Marks-based answer modes or 4/6/8-mark answer switching. - XP, coins,
stars, streaks, leaderboards, badges or rewards. - Unnecessary social,
community or collaboration features. - Unrelated C chapters or material
outside the supplied syllabus.

The student is responsible for learning. The application is a
well-organised digital textbook.

------------------------------------------------------------------------

# 2. Exact Syllabus

Preserve the following syllabus exactly. Do not rename, omit, merge,
reorder or add unrelated topics.

## SECTION A --- Programming Fundamentals

1.  Program Development Life Cycle (PDLC)
2.  Algorithms, Flowcharts and Pseudocode
3.  Decision Tables

## SECTION B --- C Language Basics

1.  Introduction and Structure of C Program
2.  Data Types, Variables and Type Conversion
3.  Operators, Expressions and Precedence
4.  Input/Output Functions (`printf`, `scanf`, `getchar`, `putchar`)
5.  Preprocessor Directives (`#include`, `#define`)
6.  Conditional Statements (`if-else`, `switch`)
7.  Looping Statements (`for`, `while`, `do-while`)
8.  Jump Statements (`break`, `continue`, `goto`)
9.  Arrays (1D and 2D)

## SECTION C --- Functions and Pointers

1.  Pointers and Pointer Arithmetic
2.  Library and User-Defined Functions
3.  Call by Value and Call by Reference
4.  Recursion
5.  Storage Classes (`auto`, `static`, `extern`, `register`)
6.  Dynamic Memory Allocation (`malloc`, `calloc`, `realloc`, `free`)

## SECTION D --- Advanced C Concepts

1.  Strings and String Handling Functions
2.  Structures and Unions
3.  Reference Variables
4.  Searching (Linear and Binary Search)
5.  Sorting (Bubble, Selection and Insertion Sort)
6.  File Handling in C

**Total: 4 sections and 24 topics.**

------------------------------------------------------------------------

# 3. Educational Content Standards

The content must be complete, accurate and useful for examination
preparation. Avoid filler, vague explanations, repetitive questions and
placeholder text.

## 3.1 Standard lesson structure

Use the following structure where appropriate. Do not force irrelevant
sections into a topic.

1.  **Topic introduction:** A short explanation of what the topic covers
    and why it matters.
2.  **Simple explanation:** Explain the concept in beginner-friendly
    language.
3.  **Exam-ready definition:** Provide a concise, formally worded
    definition suitable for written answers.
4.  **Detailed explanation:** Explain the important concepts and
    subtopics in a logical sequence.
5.  **Syntax:** Include correct syntax wherever the topic involves C
    language constructs.
6.  **Examples:** Provide relevant examples, illustrations, dry runs or
    programs.
7.  **Questions and answers:** Include meaningful questions with
    complete model answers.
8.  **Quick revision:** Summarise the essential facts, rules, syntax or
    differences.

The amount of detail should match the topic. For example, PDLC needs
lifecycle stages and a diagram, while pointers need syntax, memory
concepts and programs.

## 3.2 Question bank requirements

-   Include approximately 6--10 meaningful questions per topic, or more
    when the topic requires it.
-   Provide a complete, understandable model answer for every question.
-   Include definitions, conceptual questions, differences, syntax
    questions, output-based questions and programming questions where
    relevant.
-   Avoid duplicate questions that test the same fact with slightly
    different wording.
-   Do not introduce marks-based answer modes.
-   Answers should be detailed enough to study from, but not padded with
    irrelevant information.

## 3.3 Programming example requirements

For programming-oriented topics, include approximately 3--6 examples,
increasing from basic to more challenging.

Each program example should contain: - A clear problem statement. - A
complete, compilable C program. - Expected output. - A short explanation
of the approach. - Explanation of important statements or lines. -
Relevant edge cases or common mistakes where useful.

Use standard C (preferably C11). Code must be syntactically valid,
correctly formatted and technically accurate. Do not provide pseudocode
in place of a requested C program.

## 3.4 Technical accuracy rules

These points are mandatory:

-   Standard C does **not** support C++-style reference variables.
-   C passes function arguments by value. What is commonly called "call
    by reference" in C is achieved by passing pointers and modifying the
    values through those pointers. Explain this distinction accurately.
-   Do not use C++ reference syntax such as `int &x` in C examples.
-   Binary search requires the input data to be sorted.
-   Ensure array indexes remain within valid bounds.
-   Use correct format specifiers and appropriate pointer types.
-   Explain dynamic memory allocation and check allocation results where
    appropriate.
-   Include required headers in every complete program.
-   Ensure expected outputs match the programs.
-   Do not teach non-standard compiler-specific behaviour as standard C
    without clearly labelling it.

------------------------------------------------------------------------

# 4. Application Scope and Structure

## 4.1 Main pages

Build the following pages:

### Home page

-   Display the C QUEST name and a concise description.
-   Show the four syllabus sections in their correct order.
-   Show overall topic completion progress.
-   Provide a clear "Continue Learning" action that opens the next
    incomplete topic.
-   Keep the page focused and uncluttered.

### Section overview page

-   Display the section title and short introduction.
-   List all topics in that section in syllabus order.
-   Show a subtle completion indicator for each topic.
-   Allow the student to open any topic.

### Individual topic lesson page

-   Display section name, topic title and position in the syllabus.
-   Present the complete lesson content in a readable sequence.
-   Include code blocks, outputs, diagrams and question-answer sections
    where relevant.
-   Provide Previous Topic, Next Topic and Mark as Completed actions.
-   Include breadcrumbs or another clear way to return to the section.

### Question bank page

-   Organise questions by section and topic.
-   Allow answers to be expanded and collapsed.
-   Make it easy to review questions without navigating through every
    lesson.
-   Keep the questions and answers searchable or filterable if this can
    be implemented simply without adding unnecessary complexity.

### Revision page

-   Collect concise revision notes from all 24 topics.
-   Organise notes by section.
-   Include key definitions, syntax patterns, important distinctions,
    formulas or algorithm steps where relevant.
-   Keep it suitable for quick revision before the examination.

## 4.2 Navigation

-   Follow the syllabus order: Section A → Section B → Section C →
    Section D.
-   Provide Previous and Next topic navigation.
-   Provide section-level navigation.
-   Show the current section and topic.
-   Ensure no route is broken or leads to an empty page.
-   Navigation should remain easy to use on a narrow mobile screen.

## 4.3 Progress tracking

Progress tracking should be lightweight and local.

-   Allow the student to mark a topic as completed or incomplete.
-   Show topic completion status on section pages.
-   Show overall completion on the home page.
-   Provide a Continue Learning action.
-   Store progress in `localStorage` or another simple browser-local
    mechanism.
-   Provide a reset-progress action with a confirmation step.
-   Do not add scores, points, streaks, badges or reward mechanics.

------------------------------------------------------------------------

# 5. Recommended Technology

Use a lightweight, maintainable frontend stack:

-   **React**
-   **TypeScript**
-   **Vite**
-   **Tailwind CSS**
-   **React Router**
-   **Lucide React** for icons

Use suitable alternatives only if there is a clear technical reason.
Avoid unnecessary dependencies.

## 5.1 Architecture

Keep educational content separate from UI components.

Use a structured content model with typed fields. A topic record should
support fields such as:

-   Unique topic ID.
-   Section ID and section title.
-   Topic title and order.
-   Short description.
-   Simple explanation.
-   Formal exam-ready definition.
-   Detailed explanation.
-   Subtopics or key concepts.
-   Syntax, where applicable.
-   Examples and complete programs.
-   Expected outputs.
-   Program explanations.
-   Questions and model answers.
-   Quick revision notes.

The content architecture should make it easy to review, correct and
expand lessons without rewriting page components.

------------------------------------------------------------------------

# 6. PHASE 1 --- Foundation and Core Application

## Objective

Create the working application structure, routing, content architecture
and core navigation. The purpose of this phase is to establish a
reliable foundation, not to spend time on elaborate visual effects.

## 6.1 Project setup

-   Create the React + TypeScript + Vite project.
-   Configure Tailwind CSS.
-   Install and configure React Router.
-   Add Lucide React icons.
-   Establish a clean, maintainable folder structure.
-   Ensure the development server and production build work.

## 6.2 Build the core pages

Create functional versions of:

-   Home page.
-   Section overview page.
-   Individual topic lesson page template.
-   Question bank page.
-   Revision page.

All pages must be connected through working routes.

## 6.3 Register the syllabus

-   Add all four sections.
-   Register all 24 topics exactly as supplied in Section 2.
-   Preserve their original order.
-   Ensure each topic has a unique, stable ID.
-   Do not omit any topic.
-   Do not add unrelated topics.

During this phase, the content structure may be populated incrementally,
but do not leave misleading placeholder lessons that could be mistaken
for completed educational content.

## 6.4 Navigation and progress functionality

Implement:

-   Section-to-topic navigation.
-   Previous and Next topic navigation.
-   Breadcrumbs or equivalent navigation context.
-   Mark topic as completed/incomplete.
-   Overall and section-level progress indicators.
-   Continue Learning.
-   Local progress persistence.
-   Reset progress with confirmation.

## 6.5 Phase 1 acceptance criteria

Phase 1 is complete only when:

-   The application starts successfully.
-   All five main page types exist.
-   All four sections and 24 topics are registered.
-   Every topic route opens correctly.
-   Previous/Next navigation follows the exact syllabus order.
-   Progress state persists after refreshing the browser.
-   Reset progress works.
-   No broken imports, missing routes or obvious runtime errors remain.
-   The content and UI architecture are ready for Phase 2.

Do not treat a visual mock-up or a static screenshot as a completed
Phase 1 application.

------------------------------------------------------------------------

# 7. PHASE 2 --- Educational Content, Refinement and Functional Tuning

## Objective

Populate the application with complete, high-quality educational content
for all 24 topics. This is the most important phase.

Do not prioritise decorative UI work over content quality.

## 7.1 Content requirements for every topic

Where relevant, each topic must include:

-   Beginner-friendly explanation.
-   Formal exam-ready definition.
-   Detailed explanation of all syllabus subtopics.
-   Correct syntax.
-   Relevant examples.
-   Complete programs with expected outputs.
-   Explanation of important statements.
-   Approximately 6--10 meaningful questions and complete model answers.
-   Quick revision notes.

Do not leave any topic as a title, a short paragraph or a list of
keywords.

## 7.2 Topic-specific content checklist

### SECTION A --- Programming Fundamentals

#### 1. Program Development Life Cycle (PDLC)

Cover: - Meaning and purpose of PDLC. - Major stages of program
development. - Problem definition and analysis. - Designing the
solution. - Coding. - Testing and debugging. - Documentation. -
Implementation and maintenance. - A clear lifecycle diagram. - A simple
example that illustrates the stages.

#### 2. Algorithms, Flowcharts and Pseudocode

Cover: - Meaning and characteristics of an algorithm. - Rules for
writing algorithms. - Flowchart meaning and purpose. - Common flowchart
symbols and their uses. - Flowchart rules and direction of flow. -
Meaning and conventions of pseudocode. - Differences between algorithms,
flowcharts and pseudocode. - Worked examples, such as finding the
largest of two or three numbers or calculating a sum. - Clear diagrams
and step-by-step dry runs.

#### 3. Decision Tables

Cover: - Meaning and purpose of decision tables. - Conditions, condition
alternatives, actions and rules. - How to construct a decision table. -
How to read and interpret rules. - A worked example. - Advantages,
limitations and suitable use cases.

### SECTION B --- C Language Basics

#### 1. Introduction and Structure of C Program

Cover: - Introduction and important characteristics of C. - Basic
structure of a C program. - Header files and `main()`. - Declaration and
executable statements. - Comments and return statements. - A complete
annotated program. - Compilation and execution at a beginner level.

#### 2. Data Types, Variables and Type Conversion

Cover: - Basic and derived data types. - Variables, constants and
identifiers. - Declaration and initialisation. - Type modifiers where
relevant. - Implicit and explicit type conversion. - Type casting
examples. - Common mistakes involving data types.

#### 3. Operators, Expressions and Precedence

Cover: - Arithmetic operators. - Relational operators. - Logical
operators. - Assignment operators. - Increment and decrement
operators. - Conditional operator. - Bitwise operators where included in
the course context. - Expressions and evaluation. - Operator precedence
and associativity. - Worked expression-evaluation examples.

#### 4. Input/Output Functions

Cover: - `printf()`. - `scanf()`. - `getchar()`. - `putchar()`. - Format
specifiers. - Escape sequences where relevant. - Address operator use
with `scanf()`. - Complete input/output examples and common mistakes.

#### 5. Preprocessor Directives

Cover: - Purpose of the C preprocessor. - `#include`. - `#define`. -
Header files. - Object-like and function-like macros where
appropriate. - Examples and common precautions.

#### 6. Conditional Statements

Cover: - Simple `if`. - `if-else`. - Nested `if`. - `else-if` ladder. -
`switch`. - `break` in `switch`. - Syntax, flow diagrams and complete
programs. - Explain when to use each form.

#### 7. Looping Statements

Cover: - `for` loop. - `while` loop. - `do-while` loop. -
Entry-controlled and exit-controlled loops. - Initialisation, condition
and update. - Nested loops. - Dry runs and flow diagrams. - Examples
such as summation, multiplication tables and pattern generation where
appropriate.

#### 8. Jump Statements

Cover: - `break`. - `continue`. - `goto`. - Syntax and control flow. -
Differences between the statements. - Suitable examples and cautions
about `goto`.

#### 9. Arrays (1D and 2D)

Cover: - Array meaning and purpose. - Declaration and initialisation. -
Indexing and valid bounds. - Traversing and updating elements. -
One-dimensional arrays. - Two-dimensional arrays. - Matrix input/output
and basic operations where relevant. - Complete programs and dry runs.

### SECTION C --- Functions and Pointers

#### 1. Pointers and Pointer Arithmetic

Cover: - Memory addresses. - Pointer declaration and initialisation. -
Address operator `&`. - Dereference operator `*`. - Null pointers. -
Pointer types. - Pointer arithmetic and its limitations. - Relationship
between arrays and pointers where relevant. - Memory diagrams. -
Complete, safe examples.

#### 2. Library and User-Defined Functions

Cover: - Function purpose and benefits. - Function
declaration/prototype. - Function definition. - Function call. -
Parameters and return values. - Library functions and user-defined
functions. - Categories of functions based on arguments and return
values. - Complete examples.

#### 3. Call by Value and Call by Reference

Cover: - How argument passing works in C. - Call by value. -
Pointer-based modification of caller variables. - Side-by-side
comparison and programs. - Explicitly clarify that C itself passes
arguments by value; "call by reference" is commonly used as a teaching
label for passing pointers to achieve reference-like effects. - Do not
use C++ reference variable syntax.

#### 4. Recursion

Cover: - Meaning of recursion. - Base case. - Recursive case. - How
recursive calls execute and return. - Call stack at a beginner-friendly
level. - Examples such as factorial and Fibonacci where appropriate. -
Dry runs and common mistakes.

#### 5. Storage Classes

Cover: - `auto`. - `static`. - `extern`. - `register`. - Scope, lifetime
and linkage where relevant. - Differences between the storage classes. -
Clear examples and comparison table.

#### 6. Dynamic Memory Allocation

Cover: - Static versus dynamic memory allocation. - Heap memory at a
beginner-friendly level. - `malloc()`. - `calloc()`. - `realloc()`. -
`free()`. - Required header file. - Checking allocation results. -
Memory leaks and dangling pointers. - Complete examples.

### SECTION D --- Advanced C Concepts

#### 1. Strings and String Handling Functions

Cover: - Character arrays and strings. - Null terminator `'\0'`. -
String declaration and initialisation. - Reading and displaying
strings. - `strlen()`, `strcpy()`, `strcat()` and `strcmp()` where
relevant. - Required header file. - Buffer-size precautions. - Complete
examples.

#### 2. Structures and Unions

Cover: - Meaning and purpose of structures. - Structure declaration and
initialisation. - Accessing members using the dot operator. - Arrays of
structures where relevant. - Pointers to structures where relevant. -
Meaning and purpose of unions. - Memory usage and member-sharing
differences. - Structure versus union comparison. - Complete examples.

#### 3. Reference Variables

Cover: - Explain the term in the context of the syllabus. - Clearly
distinguish C from C++. - State that standard C does not provide
C++-style reference variables. - Explain pointer-based alternatives in
C. - Do not provide C++ reference syntax as a C program. - If a
comparison with C++ is useful, label it explicitly as C++ syntax and
keep it separate from C examples.

#### 4. Searching --- Linear and Binary Search

Cover: - Meaning and purpose of searching. - Linear search algorithm and
dry run. - Binary search algorithm and dry run. - Complete C programs
for both. - Clearly state that binary search requires sorted data. -
Compare their time complexity and suitable use cases.

#### 5. Sorting --- Bubble, Selection and Insertion Sort

Cover: - Meaning and purpose of sorting. - Bubble sort. - Selection
sort. - Insertion sort. - Step-by-step dry runs. - Complete C
programs. - Comparison of approaches and time complexity. - Explain the
important passes and swaps/shifts.

#### 6. File Handling in C

Cover: - Why file handling is needed. - `FILE` pointer. - Opening and
closing files. - `fopen()` and `fclose()`. - File modes such as read,
write and append. - Reading and writing functions such as `fprintf()`,
`fscanf()`, `fgetc()`, `fputc()`, `fgets()` and `fputs()` where
relevant. - Checking whether a file opened successfully. - Complete
file-handling programs. - Explain common errors and safe file handling.

## 7.3 Content validation

Before marking Phase 2 complete:

-   Verify that all 24 topics contain real lesson content.
-   Verify that all syllabus subtopics are covered.
-   Verify that every question has a complete answer.
-   Compile or carefully validate all C programs.
-   Check expected outputs against actual program behaviour.
-   Check syntax, headers, format specifiers and array bounds.
-   Check that examples progress from easier to harder.
-   Check that no C++-only syntax is presented as standard C.
-   Check that binary search examples use sorted data.
-   Remove all placeholder content and duplicated questions.

## 7.4 Phase 2 acceptance criteria

Phase 2 is complete only when the application functions as a genuinely
useful digital textbook for the entire supplied syllabus. A topic title
or short summary is not sufficient.

------------------------------------------------------------------------

# 8. PHASE 3 --- UI/UX, Mobile Optimisation and Final Quality Assurance

## Objective

Apply the final visual design, improve readability and usability,
optimise for mobile devices, and test the complete application.

The interface should feel premium, restrained and focused on learning.

## 8.1 Visual direction

**Design language:** Premium minimal dark mode; digital textbook meets
developer documentation.

Avoid: - Children's educational game aesthetics. - Generic LMS
templates. - Busy dashboards. - Excessive gradients. - Neon colours. -
Glassmorphism. - Huge decorative cards. - Unnecessary animations. -
Excessive borders and visual noise.

## 8.2 Colour palette

Use this palette consistently:

  Purpose                Colour
  ---------------------- -----------
  Main background        `#0B0D0F`
  Secondary background   `#14181C`
  Elevated surfaces      `#1B2025`
  Primary text           `#F5F6F7`
  Secondary text         `#9BA3AB`
  Accent                 `#B5F36A`

Use the accent colour sparingly for primary actions, active states and
subtle progress indicators. Maintain strong text contrast.

## 8.3 Typography

-   Use **Inter** for interface and lesson text.
-   Use **JetBrains Mono** for code.
-   Establish a clear hierarchy for page titles, section headings, topic
    headings, body text and captions.
-   Keep paragraphs readable and avoid overly wide text lines.
-   Ensure code is legible on small screens.

## 8.4 Mobile-first requirements

The mobile experience is the priority.

-   Use a compact header.
-   Use a collapsible navigation drawer or similarly compact navigation.
-   Make touch targets comfortable to tap.
-   Keep lesson content readable without zooming.
-   Ensure diagrams and tables adapt to narrow screens.
-   Allow code blocks to scroll horizontally without causing the entire
    page to overflow.
-   Keep Previous and Next actions easy to reach.
-   Avoid layouts that depend on hover.
-   Test common mobile widths and orientations.

Desktop should use the available space effectively, with a compact
sidebar and a comfortable lesson content width.

## 8.5 Lesson page presentation

-   Use a clean reading layout.
-   Separate explanations, examples, notes and questions with restrained
    visual hierarchy.
-   Use collapsible sections only where they improve navigation.
-   Render code with syntax highlighting.
-   Add a working copy-code button.
-   Display expected output in a separate, clearly labelled panel.
-   Use horizontal scrolling for long code lines.
-   Render diagrams using HTML, SVG or Mermaid rather than screenshots.
-   Keep question answers expandable and easy to scan.

## 8.6 Interaction and motion

-   Use subtle transitions only when they improve feedback.
-   Respect reduced-motion preferences.
-   Ensure buttons, links, drawers, accordions and copy controls work.
-   Provide clear active, hover, focus and disabled states.
-   Maintain keyboard accessibility for essential controls.

## 8.7 Final quality assurance

Test the complete application on mobile and desktop.

Verify: - All routes open. - All 24 topics are present and in the
correct order. - All section and topic navigation works. - Previous and
Next navigation works at section boundaries. - Completion toggles
work. - Progress persists after refresh. - Reset progress works. -
Question answers expand and collapse correctly. - Code copy buttons
work. - Code blocks and diagrams fit mobile layouts. - No horizontal
page overflow exists. - No broken images, missing icons or missing
assets exist. - No browser console errors remain. - TypeScript checks
pass. - Production build succeeds. - Educational content is complete and
technically accurate.

## 8.8 Phase 3 acceptance criteria

The final result must be a working, polished, responsive
application---not merely a design prototype or a report describing what
should be built.

------------------------------------------------------------------------

# 9. Overall Definition of Done

C QUEST is complete when all of the following are true:

-   [ ] The application is built and runs successfully.
-   [ ] All four syllabus sections are included.
-   [ ] All 24 syllabus topics are included in the exact order.
-   [ ] Every topic has complete, beginner-friendly and exam-ready
    content.
-   [ ] All relevant syntax and subtopics are covered.
-   [ ] Programming topics contain progressive, complete examples with
    outputs and explanations.
-   [ ] Every topic has meaningful questions and complete model answers.
-   [ ] Technical C accuracy has been checked.
-   [ ] Home, section, lesson, question bank and revision pages work.
-   [ ] Sequential navigation works.
-   [ ] Local topic progress works and persists.
-   [ ] Code blocks, outputs, copy controls and diagrams work.
-   [ ] The interface is mobile-first and responsive.
-   [ ] The application has no unnecessary gamification or unrelated
    features.
-   [ ] There are no placeholder lessons or unfinished sections.
-   [ ] The production build succeeds without errors.

------------------------------------------------------------------------

# 10. Final Instruction to the Development Agent

Build C QUEST in the three phases described in this document.

1.  Complete and verify Phase 1 before moving on.
2.  Complete the educational content for all 24 topics in Phase 2.
    Content completeness and correctness take priority over visual
    polish.
3.  Complete Phase 3 only after the application and its educational
    content are in place.
4.  Do not silently skip topics, simplify away syllabus subtopics or
    substitute placeholder content.
5.  Do not add features that are explicitly excluded from the scope.
6.  Make actual changes to the project, run the application, test it and
    fix errors. Do not stop after generating a plan or describing the
    implementation.

**The final deliverable is a complete, accurate, mobile-first C
Programming digital textbook for the exact MCA FYIP Semester-I syllabus
supplied in this PRD.**
