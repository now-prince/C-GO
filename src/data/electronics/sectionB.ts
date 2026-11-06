import type { ElectronicsTopic } from '../../types/syllabus';

export const SECTION_B_TOPICS: ElectronicsTopic[] = [
  {
    id: 'logic-gates',
    sectionId: 'section-b',
    order: 9,
    title: 'Logic Gates (Basic & Derived)',
    explanation:
      'Logic gates are the fundamental digital building blocks that take one or more binary inputs (0 or 1) and produce a single binary output based on a logical rule.\n\nThe three basic gates are AND (Y = A·B, output 1 only when all inputs are 1), OR (Y = A+B, output 1 when any input is 1), and NOT (Y = A\', inverts the input). Derived gates include XOR (Y = A⊕B = A\'B + AB\', output 1 when inputs differ) and XNOR (Y = A⊙B = AB + A\'B\', output 1 when inputs are equal).',
    keyPoints: [
      'Basic gates: AND, OR, NOT.',
      'Universal gates: NAND, NOR.',
      'Arithmetic / comparison gates: XOR (inequality detector) and XNOR (equality detector).',
    ],
    analogy:
      'An AND gate is like two switches in series where both must be ON to light a bulb, whereas an OR gate is two switches in parallel where either switch turns the bulb ON.',
    diagramIds: ['logic-gates-basic', 'logic-gates-universal-xor'],
  },
  {
    id: 'universal-gates',
    sectionId: 'section-b',
    order: 10,
    title: 'Universal Gates (NAND and NOR)',
    explanation:
      'NAND and NOR are called Universal Gates because any basic logic gate (NOT, AND, OR) and any complex Boolean circuit can be built using only NAND gates or only NOR gates.\n\nNAND is an AND gate followed by a NOT gate (Y = (A·B)\' — output is 0 only when all inputs are 1). NOR is an OR gate followed by a NOT gate (Y = (A+B)\' — output is 1 only when all inputs are 0). Manufacturers prefer universal gates because one IC type can implement an entire circuit.',
    keyPoints: [
      'NAND as NOT: tie both inputs together → (A·A)\' = A\'.',
      'NAND as AND: invert NAND output with another NAND → ((AB)\')\' = AB.',
      'NAND as OR: invert both inputs first → (A\'·B\')\' = A + B.',
      'NOR follows the exact dual pattern for NOT, OR, and AND.',
    ],
    analogy:
      'Universal gates are like standard 2×2 LEGO bricks—even though there is only one brick shape, you can snap them together to build any structure.',
    diagramIds: ['universal-nand-nor'],
  },
  {
    id: 'boolean-algebra',
    sectionId: 'section-b',
    order: 11,
    title: 'Boolean Algebra Laws',
    explanation:
      'Boolean algebra is the mathematical system used to analyze and simplify digital logic circuits using binary variables (0 and 1) and three operations: OR (+), AND (·), and NOT (\').\n\nApplying Boolean laws reduces the number of logic gates needed in a circuit, lowering cost, chip area, power consumption, and propagation delay.',
    keyPoints: [
      'Identity: A + 0 = A,  A · 1 = A',
      'Null / Domination: A + 1 = 1,  A · 0 = 0',
      'Idempotent: A + A = A,  A · A = A',
      'Inverse / Complement: A + A\' = 1,  A · A\' = 0',
      'Commutative & Associative: A + B = B + A,  A · B = B · A',
      'Distributive: A(B + C) = AB + AC,  and  A + BC = (A + B)(A + C)',
      'Absorption: A + AB = A,  and  A(A + B) = A',
    ],
    analogy:
      'Boolean simplification is like editing a long, wordy sentence down to a crisp three-word instruction that still means the exact same thing.',
    numericalExamples: [
      {
        question: 'Prove the Absorption Law: A + AB = A.',
        formula: 'Distributive & Null Laws',
        steps: [
          'A + AB = A(1 + B)',
          'Since 1 + B = 1 (Null Law), A(1) = A',
        ],
        answer: 'A + AB = A (Proved)',
      },
      {
        question: 'Simplify F = (A + B)(A + C).',
        formula: 'Distributive & Idempotent Laws',
        steps: [
          'F = A·A + A·C + B·A + B·C',
          'F = A + AC + AB + BC  (since A·A = A)',
          'F = A(1 + C + B) + BC = A(1) + BC = A + BC',
        ],
        answer: 'F = A + BC',
      },
      {
        question: 'Simplify F = A\'B + AB\' + A\'B\'.',
        formula: 'Distributive & Inverse Laws',
        steps: [
          'Group first and third terms: F = A\'(B + B\') + AB\'',
          'Since B + B\' = 1: F = A\'(1) + AB\' = A\' + AB\'',
          'Apply A\' + AB\' = (A\' + A)(A\' + B\') = 1·(A\' + B\') = A\' + B\'',
        ],
        answer: 'F = A\' + B\'',
      },
    ],
  },
  {
    id: 'de-morgans-theorems',
    sectionId: 'section-b',
    order: 12,
    title: 'De Morgan’s Theorems',
    explanation:
      'De Morgan’s theorems provide two fundamental rules for breaking a complement bar over an OR or AND expression:\n\n1. First Theorem: (A + B)\' = A\' · B\' (The complement of a sum equals the product of the complements — a NOR gate equals a bubbled AND gate).\n2. Second Theorem: (A · B)\' = A\' + B\' (The complement of a product equals the sum of the complements — a NAND gate equals a bubbled OR gate).',
    keyPoints: [
      'Rule of thumb: "Break the bar, change the sign" (+ becomes ·, and · becomes +).',
      'Both theorems are proved directly by comparing truth tables for all 4 combinations of A and B.',
      'Essential for converting SOP/POS expressions into NAND-only or NOR-only logic.',
    ],
    analogy:
      'Saying "neither tea nor coffee is available" is identical to saying "tea is not available AND coffee is not available."',
    numericalExamples: [
      {
        question: 'Apply De Morgan’s theorem to simplify Y = ((A + B\') · C)\'.',
        formula: '(X · Y)\' = X\' + Y\' and (X + Y)\' = X\' · Y\'',
        steps: [
          'Break outer bar: Y = (A + B\')\' + C\'',
          'Break inner bar: Y = (A\' · (B\')\') + C\' = A\'B + C\'',
        ],
        answer: 'Y = A\'B + C\'',
      },
    ],
  },
  {
    id: 'k-map',
    sectionId: 'section-b',
    order: 13,
    title: 'Karnaugh Map (K-Map) Simplification',
    explanation:
      'A Karnaugh Map (K-Map) is a graphical grid method for simplifying Boolean expressions without writing lengthy algebraic steps. Cells are arranged in Gray code order (00, 01, 11, 10) so any two adjacent cells—including wrap-around edges—differ by only one variable.\n\nIn Sum of Products (SOP, Σm), place 1s in minterm cells and group adjacent 1s into the largest powers of 2 (Octet = 8, Quad = 4, Pair = 2). Variables that change inside a group are eliminated. Don’t Care conditions (X or d) may be treated as 1 or 0—whichever forms a larger group.',
    keyPoints: [
      'Minterm (m): product term where variable = 1 (unprimed), 0 (primed) → SOP (Σm).',
      'Maxterm (M): sum term where variable = 0 (unprimed), 1 (primed) → POS (ΠM).',
      'Group sizes must be powers of 2: 8, 4, 2, or 1; overlapping groups are allowed if they cover new 1s.',
      'Don’t Care (X): invalid/unused input combinations included in a group only if they enlarge it.',
    ],
    analogy:
      'A K-Map is like seating guests on a wrap-around grid so neighbors who share the same preference can be merged into one big table order.',
    diagramIds: ['kmap-2-3-4'],
    numericalExamples: [
      {
        question: 'Reduce F(A, B) = Σm(0, 2, 3) using a 2-variable K-Map.',
        formula: '2-Variable K-Map: m0=00, m1=01, m2=10, m3=11',
        steps: [
          'Place 1s at m0 (A=0,B=0), m2 (A=1,B=0), m3 (A=1,B=1).',
          'Pair 1 (m0, m2): A changes (0→1), B stays 0 → B\'.',
          'Pair 2 (m2, m3): A stays 1, B changes (0→1) → A.',
        ],
        answer: 'F = A + B\'',
      },
      {
        question: 'Reduce y(A, B, C) = Σm(0, 1, 3, 6, 7) using a 3-variable K-Map.',
        formula: '3-Variable K-Map (rows A=0,1; cols BC=00,01,11,10)',
        steps: [
          'Place 1s at m0(000), m1(001), m3(011), m6(110), m7(111).',
          'Pair (m0, m1): A=0, B=0, C changes → A\'B\'.',
          'Pair (m1, m3): A=0, C=1, B changes → A\'C.',
          'Pair (m6, m7): A=1, B=1, C changes → AB.',
        ],
        answer: 'y = A\'B\' + A\'C + AB',
      },
    ],
  },
];
