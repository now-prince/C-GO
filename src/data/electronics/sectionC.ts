import type { ElectronicsTopic } from '../../types/syllabus';

export const SECTION_C_TOPICS: ElectronicsTopic[] = [
  {
    id: 'sr-flip-flop',
    sectionId: 'section-c',
    order: 14,
    title: 'SR Flip-Flop',
    isImportant: true,
    explanation:
      'A flip-flop is a 1-bit sequential memory circuit (bistable multivibrator) with two stable states (0 and 1) and two complementary outputs, Q and Q\'. Unlike combinational circuits, its output depends on both current inputs and the previous stored state.\n\nStructure & Inputs:\nThe clocked SR (Set–Reset) flip-flop has two synchronous control inputs, S (Set) and R (Reset), a Clock (CLK) input, and often asynchronous active-low Preset (PR) and Clear (CLR) inputs to force Q = 1 or Q = 0 immediately.\n\nWorking & Output Behaviour (when CLK is active):\n• S = 0, R = 0 (Hold): No change; output retains its previous state Q(n).\n• S = 0, R = 1 (Reset): Resets output to Q(n+1) = 0 and Q\' = 1.\n• S = 1, R = 0 (Set): Sets output to Q(n+1) = 1 and Q\' = 0.\n• S = 1, R = 1 (Invalid / Forbidden): Forces both Q and Q\' to the same state, making the next state unpredictable when CLK goes LOW.\n\nApplications:\nUsed in basic 1-bit memory latches, switch debouncing circuits, and building blocks for registers.',
    keyPoints: [
      'Stores 1 bit of binary data.',
      'Preset (PR) and Clear (CLR) are asynchronous active-low inputs used to force Q=1 or Q=0 immediately.',
      'Limitation: S=1, R=1 produces an indeterminate/invalid state.',
    ],
    analogy:
      'An SR flip-flop is like a fan with separate ON and OFF buttons—pressing both at the same time confuses it.',
    diagramIds: ['flip-flop-sr'],
  },
  {
    id: 'jk-flip-flop',
    sectionId: 'section-c',
    order: 15,
    title: 'JK Flip-Flop and Race-Around Condition',
    isImportant: true,
    explanation:
      'The JK flip-flop is an improved version of the SR flip-flop that eliminates the invalid state by feeding outputs Q and Q\' back to the input NAND gates. Its inputs are J (Set-like) and K (Reset-like), plus CLK.\n\nWorking & Output Behaviour (when CLK is active):\n• J = 0, K = 0 (Hold): Q(n+1) = Q(n) — output stays unchanged.\n• J = 0, K = 1 (Reset): Q(n+1) = 0.\n• J = 1, K = 0 (Set): Q(n+1) = 1.\n• J = 1, K = 1 (Toggle): Q(n+1) = Q(n)\' — output switches to its complement.\n\nCharacteristic Equation:\nQ(n+1) = J·Q(n)\' + K\'·Q(n).\n\nRace-Around Condition & Solution:\nIn a level-triggered JK flip-flop, when J = 1, K = 1, and the clock HIGH pulse width (tp) is longer than the flip-flop’s propagation delay (tpd), the output toggles continuously back and forth during a single clock pulse. This instability is called the Race-Around Condition, leaving the final state uncertain. It is solved by using Edge Triggering or a Master–Slave JK flip-flop.',
    keyPoints: [
      'J=0, K=0 → Hold; J=0, K=1 → Reset (0); J=1, K=0 → Set (1); J=1, K=1 → Toggle.',
      'Race-Around Condition occurs when J=K=1 and CLK pulse width > propagation delay.',
      'Solved by using Edge Triggering or a Master–Slave JK flip-flop.',
    ],
    analogy:
      'Race-around is like holding down a button that keeps flipping a light ON and OFF so fast that you cannot tell which state it will stop in.',
    diagramIds: ['flip-flop-jk-d-t'],
  },
  {
    id: 'd-t-flip-flops',
    sectionId: 'section-c',
    order: 16,
    title: 'D and T Flip-Flops',
    isImportant: true,
    explanation:
      'D and T flip-flops are simplified single-input flip-flops derived from SR and JK flip-flops for data storage and counting.\n\nD (Data / Delay) Flip-Flop:\nConstructed by connecting input D directly to S (or J) and its complement D\' to R (or K) through an inverter. Because S and R are always opposite, the invalid state is impossible.\n• Working: On an active clock edge, whatever bit is at D transfers directly to Q (Q(n+1) = D).\n• Applications: Shift registers, data latches, and buffer memory.\n\nT (Toggle) Flip-Flop:\nConstructed by tying the J and K inputs of a JK flip-flop together into a single input T.\n• Working: When T = 0, Q holds its previous state (Q(n+1) = Qn). When T = 1, Q toggles on every active clock pulse (Q(n+1) = Qn\').\n• Characteristic Equation: Q(n+1) = Qn\'T + QnT\' = Qn ⊕ T.\n• Applications: Because Q changes at half the clock frequency when T = 1, T flip-flops act as divide-by-2 frequency dividers and form binary counters.',
    keyPoints: [
      'D Flip-Flop: eliminates invalid state; used in latches, shift registers, and memory.',
      'T Flip-Flop: characteristic equation Q(n+1) = Qn\'T + QnT\' = Qn ⊕ T.',
      'T Flip-Flop with T=1 acts as a divide-by-2 frequency divider.',
    ],
    analogy:
      'A D flip-flop is like a photo that saves exactly what you see at the moment you click, while a T flip-flop is like a pen button that clicks out and back in each time.',
    diagramIds: ['flip-flop-jk-d-t'],
  },
  {
    id: 'edge-triggering',
    sectionId: 'section-c',
    order: 17,
    title: 'Edge Triggering and Master–Slave Flip-Flops',
    explanation:
      'Clocked flip-flops are triggered either by clock voltage levels or by brief clock transitions (edges).\n\nLevel Triggering vs Edge Triggering:\nIn a level-triggered latch, the output responds continuously while CLK is HIGH (or LOW), which can cause timing glitches and race-around. Edge triggering restricts output changes to the brief rising transition (0→1, positive-edge, shown by a triangle on CLK) or falling transition (1→0, negative-edge, shown by a bubble + triangle).\n\nMaster–Slave JK Flip-Flop Working:\nA Master–Slave flip-flop eliminates race-around by cascading two gated latches (Master and Slave) driven by complementary clocks:\n1. When CLK = 1: The Master flip-flop is enabled and responds to J and K inputs, while the Slave is disabled (isolated) and holds the old output.\n2. When CLK = 0: The Master locks its state, and the inverted clock enables the Slave to copy the Master’s output to Q and Q\'.\nBecause the output changes only once per complete clock cycle on the falling edge, race-around is completely prevented.',
    keyPoints: [
      'Positive-edge symbol: triangle on CLK input; Negative-edge: bubble + triangle.',
      'Master–Slave isolates input from output so toggling happens at most once per clock period.',
    ],
    analogy:
      'A Master–Slave flip-flop is like a bank double door where the first door closes before the second door opens, so nobody rushes straight through.',
  },
  {
    id: 'shift-registers',
    sectionId: 'section-c',
    order: 18,
    title: 'Shift Registers (SISO, SIPO, PISO, PIPO)',
    isImportant: true,
    explanation:
      'A shift register is a sequential circuit made of a chain of flip-flops (typically D flip-flops) sharing a common clock pulse, used to store an n-bit binary word and shift data one bit per clock cycle.\n\nFour Modes of Operation:\n1. SISO (Serial-In Serial-Out): Data bits enter one by one at the first flip-flop and exit one by one from the last flip-flop. An n-bit SISO needs n clocks to load and n - 1 clocks to shift out; used for time delay.\n2. SIPO (Serial-In Parallel-Out): Data enters serially one bit per clock, and once loaded, all n bits are read simultaneously from Q0–Qn-1; used for serial-to-parallel conversion.\n3. PISO (Parallel-In Serial-Out): All n bits are loaded simultaneously using a Load/Shift control, then shifted out serially one bit per clock; used for parallel-to-serial transmission.\n4. PIPO (Parallel-In Parallel-Out): All n bits are loaded and read out simultaneously in a single clock pulse; used as fast temporary storage.',
    keyPoints: [
      'SISO: requires n clock pulses to load and n-1 to shift out.',
      'SIPO: converts serial communication data into parallel words.',
      'PISO: converts parallel CPU data into serial stream for transmission.',
      'PIPO: loads and reads all n bits in a single clock pulse.',
    ],
    analogy:
      'A shift register is like students standing in a line passing a notebook from one person to the next on each bell.',
    diagramIds: ['shift-registers'],
  },
  {
    id: 'counters',
    sectionId: 'section-c',
    order: 19,
    title: 'Counters (Asynchronous & Synchronous)',
    explanation:
      'A counter is a sequential circuit built from flip-flops (usually JK or T flip-flops in toggle mode) that steps through a fixed sequence of binary states on incoming clock pulses. An n-bit binary counter has up to 2ⁿ states (Modulus = 2ⁿ).\n\n1. Asynchronous (Ripple) Counter:\nOnly the first flip-flop (LSB) receives the external clock; each subsequent flip-flop is clocked by the output of the preceding stage. Though simple to build, propagation delays add up across stages, limiting maximum speed.\n\n2. Synchronous Counter:\nAll flip-flops share the same external clock simultaneously, with combinational logic gates controlling when each stage toggles. All bits update together, making synchronous counters fast and glitch-free.\n\nUp, Down & Mod-N Counters:\n• Up Counter counts forward (00 → 01 → 10 → 11); Down Counter counts backward (11 → 10 → 01 → 00).\n• Mod-N Counter counts N distinct states (0 to N - 1) and resets on state N (e.g., Mod-10 / Decade counter counts 0–9 using 4 flip-flops). Applications include digital clocks, frequency dividers, and event counters.',
    keyPoints: [
      'Mod-N counter counts N distinct states (0 to N-1); needs n flip-flops where 2ⁿ ≥ N.',
      'Ripple counter: simple hardware, slower due to cascading delay.',
      'Synchronous counter: common clock, faster, requires combinational steering gates.',
      'Applications: Digital clocks, frequency division, event counting, and program counters.',
    ],
    analogy:
      'A ripple counter is like dominoes falling one by one, while a synchronous counter is like soldiers turning together on one whistle.',
    diagramIds: ['counters-ripple-sync'],
  },
  {
    id: 'adders-subtractors',
    sectionId: 'section-c',
    order: 20,
    title: 'Adders and Subtractors (Half & Full)',
    explanation:
      'Adders and subtractors are combinational logic circuits inside a CPU’s Arithmetic Logic Unit (ALU) that perform binary arithmetic.\n\n1. Half Adder & Full Adder:\n• Half Adder: Adds two 1-bit inputs (A, B) to produce Sum (S = A ⊕ B) and Carry (C = A · B). It uses 1 XOR and 1 AND gate, but cannot accept a carry-in.\n• Full Adder: Adds three 1-bit inputs (A, B, Cin) to produce Sum (S = A ⊕ B ⊕ Cin) and Carry-out (Cout = AB + BCin + ACin). Built using two Half Adders and one OR gate, Full Adders are chained together to build n-bit parallel adders.\n\n2. Half Subtractor & Full Subtractor:\n• Half Subtractor: Computes A - B with two outputs: Difference (D = A ⊕ B) and Borrow (B = A\' · B).\n• Full Subtractor: Computes A - B - Bin with Difference (D = A ⊕ B ⊕ Bin) and Borrow-out (Bout = A\'B + A\'Bin + BBin). Built from two Half Subtractors and an OR gate for multi-bit subtraction.',
    keyPoints: [
      'Half Adder: 2 inputs, 2 outputs (S, C); cannot handle incoming carry.',
      'Full Adder: 3 inputs, 2 outputs (S, Cout); chained to build n-bit parallel adders.',
      'Half Subtractor: D = A ⊕ B, Borrow = A\'B.',
      'Full Subtractor: D = A ⊕ B ⊕ Bin, Bout = A\'B + A\'Bin + BBin.',
    ],
    analogy:
      'A Half Adder is like adding two single digits with no carry from before, while a Full Adder also adds the carry from the previous column.',
    diagramIds: ['half-full-adder', 'half-full-subtractor'],
  },
  {
    id: 'mux-demux-encoder-decoder',
    sectionId: 'section-c',
    order: 21,
    title: 'Multiplexers, Demultiplexers, Encoders & Decoders',
    isImportant: true,
    explanation:
      'These four combinational circuits route, select, and translate binary lines in digital systems.\n\n1. Multiplexer (MUX — Data Selector):\nHas 2ⁿ data inputs, n select lines, and 1 output. The binary code on the select lines connects one chosen input to the output (e.g., 4:1 MUX: Y = S1\'S0\'I0 + S1\'S0I1 + S1S0\'I2 + S1S0I3). Two 4:1 MUXes plus a 2:1 MUX form an 8:1 MUX. Used in data routing and Boolean function implementation.\n\n2. Demultiplexer (DEMUX — Data Distributor):\nHas 1 data input, n select lines, and 2ⁿ outputs. It routes the single input to one selected output line (serial-to-parallel distribution).\n\n3. Encoder & Decoder:\n• Encoder (2ⁿ → n): Converts one active input line into an n-bit binary code (e.g., 4:2 or 8:3 priority encoder used in keyboards).\n• Decoder (n → 2ⁿ): Converts an n-bit binary input into 2ⁿ distinct output lines (e.g., 2:4 or 3:8 decoder used in memory address selection and 7-segment display drivers).',
    keyPoints: [
      'MUX: many-to-one; implements Boolean functions directly (e.g., 3-variable function using 4:1 MUX).',
      'Combine two 4:1 MUXes + one 2:1 MUX (using MSB select) to build an 8:1 MUX.',
      'DEMUX: one-to-many; functionally identical to a decoder with an Enable input.',
      'Encoder: 2ⁿ → n compression; Decoder: n → 2ⁿ expansion.',
    ],
    analogy:
      'A Multiplexer is like choosing one TV channel out of four to watch on one screen, while a Demultiplexer sends one call to one chosen phone out of four.',
    diagramIds: ['mux-demux', 'encoder-decoder'],
    extraQuestions: [
      {
        question: 'How do you implement F(A, B, C) = Σ(1, 2, 6, 7) using a 4:1 MUX?',
        answer:
          'Connect A and B to select lines S1, S0. Group minterms by (A,B): for AB=00 (m0,m1) only m1=1 → I0 = C; for AB=01 (m2,m3) only m2=1 → I1 = C\'; for AB=10 (m4,m5) neither → I2 = 0; for AB=11 (m6,m7) both → I3 = 1.',
      },
    ],
  },
];
