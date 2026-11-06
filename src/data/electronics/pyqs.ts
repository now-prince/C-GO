import type { ElectronicsPYQPaper } from '../../types/syllabus';

export const ELECTRONICS_PYQ_PAPERS: ElectronicsPYQPaper[] = [
  {
    id: 'bca-101873-2024',
    title: 'BCA 1st Semester (2024–28) — Principles of Digital Electronics',
    subtitle: 'Paper Code: BCA01002T (Subject Code: 101873) · 100 Marks · 3 Hours',
    instructions:
      'Attempt five questions in all, selecting at least one question from each of the four sections (A–D). All questions carry equal marks (20 marks each).',
    sections: [
      {
        title: 'Section A',
        items: [
          {
            number: 'Q1',
            question: 'What is 1’s complement? Why and how do we use it?',
            marks: 20,
            solution: [
              'Definition: The 1’s complement of a binary number is obtained by inverting every bit (replacing each 0 with 1 and each 1 with 0). For example, the 1’s complement of 1010₂ is 0101₂.',
              'Why we use it: Digital hardware is built with adders. Instead of building a separate subtractor circuit, computers represent negative numbers in complement form and perform subtraction (A - B) using binary addition.',
              'How to use it for subtraction (A - B):',
              '1. Take the 1’s complement of B.',
              '2. Add it to A.',
              '3. If a carry-out (end-around carry) is generated, add 1 to the LSB of the sum to get the positive result. If no carry-out is generated, the result is negative—take the 1’s complement of the sum and attach a minus sign.',
            ],
          },
          {
            number: 'Q2',
            question: 'Explain how floating point representation is done.',
            marks: 20,
            solution: [
              'Floating-point representation stores very large or very small real numbers (with fractional parts) in scientific binary notation: N = (-1)^S × M × 2^E.',
              'It divides a binary word into three fields:',
              '1. Sign bit (S): 1 bit (0 for positive, 1 for negative).',
              '2. Exponent (E): stores the power of 2 in biased form (e.g., IEEE 754 single-precision 32-bit uses 8 bits with bias 127, so stored E = actual exponent + 127).',
              '3. Mantissa / Significand (M): stores the fractional digits of the normalized number (1.xxxx...), where the leading 1 is implicit in IEEE 754 (23 bits in 32-bit format).',
              'Example: -6.5₁₀ = -110.1₂ = -1.101 × 2² → S = 1, E = 127 + 2 = 129 (10000001₂), M = 101000...0.',
            ],
          },
        ],
      },
      {
        title: 'Section B',
        items: [
          {
            number: 'Q3',
            question: 'What is Karnaugh map? How is it used?',
            marks: 20,
            diagramId: 'kmap-2-3-4',
            solution: [
              'A Karnaugh Map (K-Map) is a graphical grid method for simplifying Boolean expressions into minimal Sum of Products (SOP) or Product of Sums (POS) form without algebraic manipulation.',
              'How it is used:',
              '1. Draw a grid of 2ⁿ cells for n variables, labeling rows and columns in Gray code order (00, 01, 11, 10) so adjacent cells differ by only 1 bit.',
              '2. Enter 1s in the cells corresponding to minterms (for SOP) and 0s elsewhere.',
              '3. Group adjacent 1s (including wrap-around edges) into the largest possible rectangles of size 8, 4, 2, or 1.',
              '4. For each group, drop any variable that changes value (both 0 and 1 appear) and keep only the constant variables.',
              '5. OR all resulting product terms together to obtain the minimized SOP expression.',
            ],
          },
          {
            number: 'Q4',
            question: 'What are don’t care conditions? How are they used?',
            marks: 20,
            solution: [
              'Don’t Care conditions (denoted by X or d) are input combinations that either never occur in practice or whose output does not affect system operation (for example, binary values 1010 to 1111 in a 4-bit BCD circuit).',
              'How they are used in K-Map simplification:',
              '• A don’t care cell X may be treated as either 1 or 0—whichever leads to a simpler circuit.',
              '• Include an X inside a group of 1s ONLY if it helps form a larger power-of-2 group (such as turning a Pair into a Quad or a Quad into an Octet).',
              '• Never form a group consisting solely of X cells; leave unused Xs out (treated as 0).',
            ],
          },
        ],
      },
      {
        title: 'Section C',
        items: [
          {
            number: 'Q5',
            question: 'Explain the working of a multiplexer.',
            marks: 20,
            diagramId: 'mux-demux',
            solution: [
              'A Multiplexer (MUX), also called a data selector, is a combinational circuit with 2ⁿ data inputs, n select lines, and 1 output. It selects one of the 2ⁿ inputs based on the binary code applied to the select lines and routes it to the output.',
              'Working of a 4:1 MUX (Inputs I0–I3, Select lines S1, S0, Output Y):',
              '• Boolean equation: Y = S1\'S0\'I0 + S1\'S0I1 + S1S0\'I2 + S1S0I3.',
              '• When S1S0 = 00, only the first AND gate is enabled, so Y = I0.',
              '• Similarly, 01 selects I1, 10 selects I2, and 11 selects I3.',
              'Applications: Data routing, parallel-to-serial conversion, and implementing Boolean functions.',
            ],
          },
          {
            number: 'Q6',
            question: 'What is a counter? Give and explain design of a counter.',
            marks: 20,
            diagramId: 'counters-ripple-sync',
            solution: [
              'A counter is a sequential logic circuit made of flip-flops that cycles through a fixed sequence of binary states on each incoming clock pulse.',
              'Design of a 2-Bit Asynchronous (Ripple) Up Counter (counts 00 → 01 → 10 → 11 → 00):',
              '1. Take two negative-edge-triggered JK (or T) flip-flops, FF0 (LSB Q0) and FF1 (MSB Q1).',
              '2. Tie J = K = 1 (or T = 1) on both flip-flops so they operate in Toggle mode.',
              '3. Connect the external clock (CLK) only to FF0. Connect Q0 output to the clock input of FF1.',
              '4. Working: On every falling clock edge, Q0 toggles (0→1→0→1). Whenever Q0 transitions from 1→0 (falling edge), it triggers FF1 to toggle Q1, producing the binary count 00, 01, 10, 11.',
            ],
          },
        ],
      },
      {
        title: 'Section D',
        items: [
          {
            number: 'Q7',
            question: 'What is address selection logic? How does it work?',
            marks: 20,
            diagramId: 'memory-hierarchy',
            solution: [
              'Address selection logic is the decoding circuitry inside a memory unit that translates a binary memory address from the CPU into a single active word line, selecting exactly one memory location for reading or writing.',
              'How it works:',
              '1. A memory with 2ᵏ locations receives a k-bit address over the Address Bus.',
              '2. A k-to-2ᵏ Address Decoder activates one unique output word line matching that k-bit address while keeping all other lines inactive.',
              '3. Chip Select (CS) enables the memory chip, and the Read/Write (R/W) control signal determines whether data moves from the selected cells to the Data Bus (Read) or from the Data Bus into the cells (Write).',
            ],
          },
          {
            number: 'Q8',
            question: 'Describe PROMs and EPROMs.',
            marks: 20,
            solution: [
              'PROM (Programmable Read-Only Memory): A non-volatile memory chip manufactured blank with intact microscopic fuses at every cell. Using a PROM programmer, the user permanently blows selected fuses to store 0s and 1s. It is One-Time Programmable (OTP) and cannot be erased.',
              'EPROM (Erasable Programmable Read-Only Memory): A non-volatile memory that can be erased and reprogrammed multiple times. Data is stored as trapped electric charges in floating-gate MOSFETs. Exposing the chip’s transparent quartz window to ultraviolet (UV) light for ~20 minutes drains all trapped charges, erasing the entire chip before reprogramming.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'digital-electronics-sem1-70m',
    title: 'Digital Electronics — Semester-I Examination',
    subtitle: '70 Marks · 3 Hours · Sections A, B (12 Marks each) & Section C (11 × 2 = 22 Marks)',
    instructions:
      'Attempt any two questions each from Section A and Section B (12 marks each). Section C is compulsory (11 short questions × 2 marks = 22 marks).',
    sections: [
      {
        title: 'Section A (Attempt any 2 · 12 Marks each)',
        items: [
          {
            number: 'Q1(a)',
            question: 'Which gates are called Universal gates? Explain with truth table.',
            marks: 4,
            diagramId: 'logic-gates-universal-xor',
            solution: [
              'NAND and NOR gates are called Universal Gates because any basic gate (NOT, AND, OR) and any digital logic circuit can be constructed using only NAND gates or only NOR gates.',
              'NAND Truth Table (Y = (A·B)\'): 00→1, 01→1, 10→1, 11→0.',
              'NOR Truth Table (Y = (A+B)\'): 00→1, 01→0, 10→0, 11→0.',
            ],
          },
          {
            number: 'Q1(b)',
            question: 'Explain Ex-or gate and Ex-Nor gate in detail.',
            marks: 4,
            solution: [
              'Ex-OR (XOR, Y = A ⊕ B = A\'B + AB\'): Output is 1 when the two inputs are different (01 or 10) and 0 when they are equal (00 or 11). Used in adders and parity generators.',
              'Ex-NOR (XNOR, Y = A ⊙ B = AB + A\'B\'): Output is 1 when both inputs are equal (00 or 11) and 0 when they differ. Used as an equality comparator.',
            ],
          },
          {
            number: 'Q1(c)',
            question: 'State and prove De Morgan’s first theorem.',
            marks: 4,
            solution: [
              'Statement: The complement of the sum of two variables equals the product of their individual complements: (A + B)\' = A\' · B\'.',
              'Proof by Truth Table:',
              '• A=0, B=0: (0+0)\' = 1 and 0\'·0\' = 1·1 = 1',
              '• A=0, B=1: (0+1)\' = 0 and 0\'·1\' = 1·0 = 0',
              '• A=1, B=0: (1+0)\' = 0 and 1\'·0\' = 0·1 = 0',
              '• A=1, B=1: (1+1)\' = 0 and 1\'·1\' = 0·0 = 0',
              'Since both columns match for all inputs, (A + B)\' = A\' · B\' is proved.',
            ],
          },
          {
            number: 'Q2',
            question:
              '(a) Subtract (0101)₂ from (1001)₂  |  (b) Add (1011)₂ + (1101)₂  |  (c) Convert (7A)₁₆ to Binary and Decimal  |  (d) Convert (57)₁₀ to Binary and Octal.',
            marks: 12,
            solution: [
              '(a) 1001 - 0101: Using 2’s complement of 0101 (1011): 1001 + 1011 = 1 0100 → discard carry → (0100)₂.',
              '(b) 1011 + 1101 = (11000)₂ (11 + 13 = 24).',
              '(c) (7A)₁₆: 7 = 0111, A = 1010 → Binary = (01111010)₂ = (1111010)₂. Decimal = 7×16 + 10 = (122)₁₀.',
              '(d) (57)₁₀: Binary (÷2) = (111001)₂; Octal (÷8) = (71)₈.',
            ],
          },
          {
            number: 'Q3',
            question:
              'Simplify using laws of Boolean algebra: (i) F = A\'B + AB\' + A\'B\', (ii) Prove A + AB = A, (iii) Simplify F = (A+B)(A+C), (iv) Convert F = Σ(1, 2, 5, 7) to minimized SOP form.',
            marks: 12,
            solution: [
              '(i) F = A\'(B + B\') + AB\' = A\' + AB\' = (A\' + A)(A\' + B\') = A\' + B\'.',
              '(ii) A + AB = A(1 + B) = A · 1 = A (Proved).',
              '(iii) F = AA + AC + AB + BC = A(1 + C + B) + BC = A + BC.',
              '(iv) Σ(1, 2, 5, 7) = A\'B\'C + A\'BC\' + AB\'C + ABC = B\'C(A\'+A) + AC(B\'+B) + A\'BC\' = B\'C + AC + A\'BC\'.',
            ],
          },
          {
            number: 'Q4',
            question:
              '(a) Reduce F(A, B) = Σ(0, 2, 3) using K-map  |  (b) Reduce y(A, B, C) = Σ(0, 1, 3, 6, 7)  |  (c) What is 1’s and 2’s complement?',
            marks: 12,
            solution: [
              '(a) F(A, B) = Σ(0, 2, 3): Pair (m0, m2) = B\', Pair (m2, m3) = A → F = A + B\'.',
              '(b) y(A, B, C) = Σ(0, 1, 3, 6, 7): Pair (0,1) = A\'B\', Pair (1,3) = A\'C, Pair (6,7) = AB → y = A\'B\' + A\'C + AB.',
              '(c) 1’s complement is formed by inverting every bit (0↔1). 2’s complement is formed by adding 1 to the 1’s complement, giving a unique zero and simpler signed subtraction.',
            ],
          },
        ],
      },
      {
        title: 'Section B (Attempt any 2 · 12 Marks each)',
        items: [
          {
            number: 'Q5',
            question:
              '(a) Explain SR Flip-flop in detail  |  (b) What is Race around condition of JK flip-flop?  |  (c) Discuss the truth table of D Flip-flop.',
            marks: 12,
            diagramId: 'flip-flop-sr',
            solution: [
              '(a) SR Flip-Flop: A 1-bit bistable memory with Set (S), Reset (R), and Clock (CLK). S=1,R=0 sets Q=1; S=0,R=1 resets Q=0; S=0,R=0 holds state; S=1,R=1 is invalid.',
              '(b) Race-Around Condition: In a level-triggered JK flip-flop with J=K=1, if the clock pulse width exceeds propagation delay, Q toggles repeatedly during one clock pulse, making the final state unpredictable. Solved via edge triggering or Master–Slave JK.',
              '(c) D Flip-Flop Truth Table: On active clock edge, D=0 gives Q(n+1)=0 and D=1 gives Q(n+1)=1 (Q(n+1) = D). Eliminates the invalid state.',
            ],
          },
          {
            number: 'Q6',
            question: 'Explain Binary weighted resistor D/A converter.',
            marks: 12,
            diagramId: 'dac-weighted-r2r',
            solution: [
              'A Binary Weighted Resistor DAC converts an n-bit binary word into an analog voltage using an inverting op-amp summing amplifier.',
              'Each digital bit D3 (MSB) to D0 (LSB) switches a resistor whose conductance is weighted by powers of 2: R for MSB, 2R, 4R, and 8R for LSB.',
              'Output equation: Vout = -(D3 + D2/2 + D1/4 + D0/8) · Vref · (Rf / R).',
              'Advantage: Simple circuit. Disadvantage: Requires a wide range of accurate resistor values for higher bit counts (e.g., 8-bit needs R to 128R).',
            ],
          },
          {
            number: 'Q7',
            question: 'Explain Full adder combinational circuit in detail.',
            marks: 12,
            diagramId: 'half-full-adder',
            solution: [
              'A Full Adder is a combinational circuit that adds three 1-bit binary inputs (A, B, and carry-in Cin) to produce Sum (S) and Carry-out (Cout).',
              'Logic equations:',
              '• Sum: S = A ⊕ B ⊕ Cin',
              '• Carry-out: Cout = AB + BCin + ACin (or AB + Cin(A ⊕ B))',
              'Implementation: Constructed using two Half Adders and one OR gate. Multiple Full Adders are cascaded to form n-bit parallel adders inside an ALU.',
            ],
          },
          {
            number: 'Q8',
            question:
              '(a) Design a 4-to-1 multiplexer using basic logic gates  |  (b) Implement F(A, B, C) = Σ(1, 2, 6, 7) using a 4-to-1 multiplexer  |  (c) Show how multiple 4-to-1 multiplexers can be combined to form an 8-to-1 multiplexer.',
            marks: 12,
            diagramId: 'mux-demux',
            solution: [
              '(a) 4:1 MUX using basic gates: Use two NOT gates for S1\', S0\', four 3-input AND gates (each combining one data input I0–I3 with its corresponding select combination), and one 4-input OR gate giving Y = S1\'S0\'I0 + S1\'S0I1 + S1S0\'I2 + S1S0I3.',
              '(b) Implement F(A,B,C) = Σ(1,2,6,7) with A,B on S1,S0: AB=00 (m0,m1) → I0 = C; AB=01 (m2,m3) → I1 = C\'; AB=10 (m4,m5) → I2 = 0; AB=11 (m6,m7) → I3 = 1.',
              '(c) Combining 4:1 MUXes into 8:1 MUX: Connect I0–I3 to the first 4:1 MUX and I4–I7 to the second 4:1 MUX, both sharing select lines S1, S0. Feed both outputs into a 2:1 MUX (or two AND + OR gates) controlled by MSB select line S2.',
            ],
          },
        ],
      },
      {
        title: 'Section C (Compulsory · 11 × 2 = 22 Marks)',
        items: [
          {
            number: '(i)',
            question: 'Define Minimum terms and Maximum terms in K-Map.',
            marks: 2,
            solution: [
              'Minterm: A product (AND) term containing all variables (primed for 0, unprimed for 1) where the function equals 1 (used in SOP). Maxterm: A sum (OR) term containing all variables (unprimed for 0, primed for 1) where the function equals 0 (used in POS).',
            ],
          },
          {
            number: '(ii)',
            question: 'Draw circuit of AND gate and OR gate.',
            marks: 2,
            diagramId: 'logic-gates-basic',
            solution: [
              'AND gate outputs HIGH (1) only when all inputs are 1 (diode/switch series logic). OR gate outputs HIGH (1) when at least one input is 1 (parallel switch logic).',
            ],
          },
          {
            number: '(iii)',
            question: 'Write any two characteristics of IC.',
            marks: 2,
            solution: [
              '1. Fan-out: Maximum number of gate inputs an IC output can reliably drive. 2. Propagation delay: Time taken for output to respond to an input change (plus low power dissipation and high reliability).',
            ],
          },
          {
            number: '(iv)',
            question: 'What is half adder?',
            marks: 2,
            solution: [
              'A Half Adder is a combinational circuit that adds two 1-bit binary numbers (A and B) to produce Sum (S = A ⊕ B) and Carry (C = A · B).',
            ],
          },
          {
            number: '(v)',
            question: 'Write any two applications of Multiplexer.',
            marks: 2,
            solution: [
              '1. Parallel-to-serial data conversion and communication channel sharing. 2. Implementing Boolean logic functions without extra gates.',
            ],
          },
          {
            number: '(vi)',
            question: 'Write any two laws of Boolean algebra.',
            marks: 2,
            solution: [
              '1. Commutative Law: A + B = B + A and A · B = B · A. 2. Distributive Law: A(B + C) = AB + AC.',
            ],
          },
          {
            number: '(vii)',
            question: 'What is Flip Flop?',
            marks: 2,
            solution: [
              'A Flip-Flop is a 1-bit sequential memory circuit (bistable multivibrator) with two stable states (0 and 1) whose output changes only on an active clock signal.',
            ],
          },
          {
            number: '(viii)',
            question: 'What are the types of Logic Gates?',
            marks: 2,
            solution: [
              'Basic gates (AND, OR, NOT), Universal gates (NAND, NOR), and Derived/Arithmetic gates (XOR, XNOR).',
            ],
          },
          {
            number: '(ix)',
            question: 'What do you mean by K-map?',
            marks: 2,
            solution: [
              'A Karnaugh Map (K-Map) is a Gray-code ordered grid diagram used to visually simplify Boolean expressions by grouping adjacent 1s (or 0s) in powers of 2.',
            ],
          },
          {
            number: '(x)',
            question: 'Convert (452)₁₀ into Binary number system.',
            marks: 2,
            solution: [
              'Repeatedly divide 452 by 2: 452 = 256 + 128 + 64 + 4 → (111000100)₂.',
            ],
          },
          {
            number: '(xi)',
            question: 'What is the difference between odd parity and even parity?',
            marks: 2,
            solution: [
              'In Even Parity, the parity bit (0 or 1) makes the total count of 1s in the data word even. In Odd Parity, the parity bit makes the total count of 1s odd.',
            ],
          },
        ],
      },
    ],
  },
];
