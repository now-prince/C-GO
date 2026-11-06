import type { ElectronicsTopic } from '../../types/syllabus';

export const SECTION_B_TOPICS: ElectronicsTopic[] = [
  {
    id: 'logic-gates',
    sectionId: 'section-b',
    order: 9,
    title: 'Logic Gates (Basic & Derived)',
    explanation:
      'Logic gates are the fundamental digital circuits that accept one or more binary inputs (0 or 1) and produce a single binary output according to a fixed Boolean rule.\n\nBasic Gates:\n• AND Gate (Y = A · B): Output is 1 only when all inputs are 1; otherwise 0.\n• OR Gate (Y = A + B): Output is 1 when at least one input is 1; output is 0 only when all inputs are 0.\n• NOT Gate / Inverter (Y = A\'): Single-input gate whose output is always the complement of its input.\n\nUniversal & Derived Gates:\n• NAND Gate (Y = (A · B)\'): AND followed by NOT; output is 0 only when all inputs are 1.\n• NOR Gate (Y = (A + B)\'): OR followed by NOT; output is 1 only when all inputs are 0.\n• XOR Gate (Y = A ⊕ B = A\'B + AB\'): Output is 1 when inputs are different (01 or 10); acts as an inequality detector and modulo-2 adder.\n• XNOR Gate (Y = A ⊙ B = AB + A\'B\'): Output is 1 when inputs are equal (00 or 11); acts as an equality detector.',
    keyPoints: [
      'Basic gates: AND, OR, NOT.',
      'Universal gates: NAND, NOR.',
      'Arithmetic / comparison gates: XOR (inequality detector) and XNOR (equality detector).',
    ],
    analogy:
      'An AND gate is like needing both your key and a password to open a locker, while an OR gate is like opening the door with either a key or a card.',
    diagramIds: ['logic-gates-basic', 'logic-gates-universal-xor'],
  },
  {
    id: 'universal-gates',
    sectionId: 'section-b',
    order: 10,
    title: 'Universal Gates (NAND and NOR)',
    explanation:
      'NAND and NOR gates are called Universal Gates because any basic logic gate (NOT, AND, OR) and any combinational or sequential digital circuit can be constructed using only NAND gates or only NOR gates.\n\nImplementing Basic Gates Using Only NAND:\n• NOT Gate: Connect both inputs of a NAND gate together → Y = (A · A)\' = A\'.\n• AND Gate: Pass the NAND output through a second NAND inverter → Y = ((AB)\')\' = AB.\n• OR Gate: Invert A and B using two NAND gates, then feed them into a third NAND gate → Y = (A\' · B\')\' = A + B.\n\nImplementing Basic Gates Using Only NOR:\n• NOT Gate: Tie both inputs together → Y = (A + A)\' = A\'.\n• OR Gate: Invert the NOR output with another NOR inverter → Y = ((A + B)\')\' = A + B.\n• AND Gate: Invert A and B with two NOR gates, then feed into a third NOR gate → Y = (A\' + B\')\' = A · B.\n\nWhy Universal Gates Are Preferred:\nFabricating circuits using a single standard gate IC (such as 7400 quad NAND or 7402 quad NOR) simplifies inventory, reduces cost, and minimizes PCB complexity.',
    keyPoints: [
      'NAND as NOT: tie both inputs together → (A·A)\' = A\'.',
      'NAND as AND: invert NAND output with another NAND → ((AB)\')\' = AB.',
      'NAND as OR: invert both inputs first → (A\'·B\')\' = A + B.',
      'NOR follows the exact dual pattern for NOT, OR, and AND.',
    ],
    analogy:
      'Universal gates are like plain building blocks—using just that one shape, you can build any toy house or tower.',
    diagramIds: ['universal-nand-nor'],
  },
  {
    id: 'boolean-algebra',
    sectionId: 'section-b',
    order: 11,
    title: 'Boolean Algebra Laws',
    explanation:
      'Boolean algebra is the mathematical system used to represent, analyze, and simplify digital logic circuits. Variables take only two values (0 and 1), and operations are OR (+), AND (·), and NOT (\').\n\nFundamental Laws of Boolean Algebra:\n• Identity Laws: A + 0 = A,  A · 1 = A\n• Null / Domination Laws: A + 1 = 1,  A · 0 = 0\n• Idempotent Laws: A + A = A,  A · A = A\n• Complement / Inverse Laws: A + A\' = 1,  A · A\' = 0\n• Involution (Double Negation): (A\')\' = A\n• Commutative Laws: A + B = B + A,  A · B = B · A\n• Associative Laws: (A + B) + C = A + (B + C),  (A · B) · C = A · (B · C)\n• Distributive Laws: A(B + C) = AB + AC,  and  A + BC = (A + B)(A + C)\n• Absorption Laws: A + AB = A,  and  A(A + B) = A\n\nImportance:\nSimplifying Boolean expressions eliminates redundant terms and reduces the total number of logic gates, which lowers hardware cost, chip area, power consumption, and propagation delay.',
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
      'Simplifying Boolean rules is like shortening a long shopping list by removing repeated items so you finish faster.',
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
      'De Morgan’s theorems are two fundamental Boolean identities used to simplify complemented expressions and convert between AND/OR and NAND/NOR logic.\n\nFirst Theorem:\n(A + B)\' = A\' · B\'\nStatement: The complement of a logical sum equals the product of the individual complements. Logically, a NOR gate is equivalent to an AND gate with inverted (bubbled) inputs.\n\nSecond Theorem:\n(A · B)\' = A\' + B\'\nStatement: The complement of a logical product equals the sum of the individual complements. Logically, a NAND gate is equivalent to an OR gate with inverted (bubbled) inputs.\n\nProof & Practical Rule:\nBoth theorems are proved by constructing truth tables for all four combinations of A and B (00, 01, 10, 11) and showing the left-hand side and right-hand side columns match identically. To apply them quickly: "Break the bar, change the sign" (+ changes to ·, and · changes to +).',
    keyPoints: [
      'Rule of thumb: "Break the bar, change the sign" (+ becomes ·, and · becomes +).',
      'Both theorems are proved directly by comparing truth tables for all 4 combinations of A and B.',
      'Essential for converting SOP/POS expressions into NAND-only or NOR-only logic.',
    ],
    analogy:
      'Saying "I want neither tea nor coffee" means the exact same thing as "no tea AND no coffee."',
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
    isImportant: true,
    explanation:
      'A Karnaugh Map (K-Map) is a graphical grid method for simplifying Boolean expressions into minimal Sum of Products (SOP) or Product of Sums (POS) form without lengthy algebraic steps. A K-Map for n variables has 2ⁿ cells.\n\nGray Code Ordering & Minterms/Maxterms:\nRows and columns are labeled in Gray code order (00, 01, 11, 10) so any two adjacent cells—including opposite wrap-around edges—differ by only one variable.\n• Minterm (m): A product term where 1 = unprimed variable and 0 = primed variable; used in SOP (Σm).\n• Maxterm (M): A sum term where 0 = unprimed variable and 1 = primed variable; used in POS (ΠM).\n\nGrouping Rules for SOP Minimization:\n1. Place 1s in minterm cells and 0s elsewhere.\n2. Group adjacent 1s into the largest power-of-2 rectangles: Octet (8 cells eliminates 3 variables), Quad (4 cells eliminates 2 variables), Pair (2 cells eliminates 1 variable).\n3. Overlap groups only when needed to cover an uncovered 1; never form redundant groups.\n\nDon’t Care Conditions (X):\nDon’t Care combinations (such as 1010–1111 in BCD) may be treated as 1 or 0—include an X in a group only if it creates a larger power-of-2 group.',
    keyPoints: [
      'Minterm (m): product term where variable = 1 (unprimed), 0 (primed) → SOP (Σm).',
      'Maxterm (M): sum term where variable = 0 (unprimed), 1 (primed) → POS (ΠM).',
      'Group sizes must be powers of 2: 8, 4, 2, or 1; overlapping groups are allowed if they cover new 1s.',
      'Don’t Care (X): invalid/unused input combinations included in a group only if they enlarge it.',
    ],
    analogy:
      'A K-Map is like grouping friends sitting next to each other at a table so they can share one big pizza order instead of ordering separately.',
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
