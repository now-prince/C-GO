import type { ElectronicsTopic } from '../../types/syllabus';

export const SECTION_C_TOPICS: ElectronicsTopic[] = [
  {
    id: 'sr-flip-flop',
    sectionId: 'section-c',
    order: 14,
    title: 'SR Flip-Flop',
    explanation:
      'A flip-flop is a 1-bit sequential memory element (bistable multivibrator) with two stable states (0 and 1) and two complementary outputs, Q and Q\'. The SR (Set–Reset) flip-flop has two control inputs, S (Set) and R (Reset), plus a clock (CLK) input.\n\nWhen CLK is active: S=1, R=0 sets Q=1; S=0, R=1 resets Q=0; S=0, R=0 holds the previous state; and S=1, R=1 is invalid/forbidden because it forces both Q and Q\' to the same state, making the next state unpredictable.',
    keyPoints: [
      'Stores 1 bit of binary data.',
      'Preset (PR) and Clear (CLR) are asynchronous active-low inputs used to force Q=1 or Q=0 immediately.',
      'Limitation: S=1, R=1 produces an indeterminate/invalid state.',
    ],
    analogy:
      'An SR flip-flop is like a light switch with separate ON (Set) and OFF (Reset) buttons—pressing both at once creates a conflict.',
    diagramIds: ['flip-flop-sr'],
  },
  {
    id: 'jk-flip-flop',
    sectionId: 'section-c',
    order: 15,
    title: 'JK Flip-Flop and Race-Around Condition',
    explanation:
      'The JK flip-flop improves on the SR flip-flop by eliminating the invalid state. Its inputs J (like Set) and K (like Reset) behave identically to S and R for 00, 01, and 10, while J=1, K=1 causes the output to toggle (Q(n+1) = Q(n)\').\n\nIn a level-triggered JK flip-flop, when J=1, K=1 and the clock pulse width (tp) is longer than the propagation delay (tpd), the output toggles continuously back and forth during a single clock pulse. This instability is called the Race-Around Condition, leaving the final output unpredictable when the clock goes LOW.',
    keyPoints: [
      'J=0, K=0 → Hold; J=0, K=1 → Reset (0); J=1, K=0 → Set (1); J=1, K=1 → Toggle.',
      'Race-Around Condition occurs when J=K=1 and CLK pulse width > propagation delay.',
      'Solved by using Edge Triggering or a Master–Slave JK flip-flop.',
    ],
    analogy:
      'Race-around is like holding down a push-button toggle switch that flips faster than your finger can lift—you never know if it ends up ON or OFF.',
    diagramIds: ['flip-flop-jk-d-t'],
  },
  {
    id: 'd-t-flip-flops',
    sectionId: 'section-c',
    order: 16,
    title: 'D and T Flip-Flops',
    explanation:
      'The D (Data or Delay) flip-flop has a single data input D connected to S and its complement D\' connected to R. Whatever bit is present at D appears at Q on the active clock edge (Q(n+1) = D), making it ideal for registers and data storage.\n\nThe T (Toggle) flip-flop ties J and K together into one input T. When T=0, Q holds its value; when T=1, Q toggles on every clock pulse (Q(n+1) = Qn ⊕ T). Because it divides input frequency by 2, the T flip-flop is the core building block of binary counters.',
    keyPoints: [
      'D Flip-Flop: eliminates invalid state; used in latches, shift registers, and memory.',
      'T Flip-Flop: characteristic equation Q(n+1) = Qn\'T + QnT\' = Qn ⊕ T.',
      'T Flip-Flop with T=1 acts as a divide-by-2 frequency divider.',
    ],
    analogy:
      'A D flip-flop is like a camera shutter that captures exactly what is in front of it at the instant of the click, while a T flip-flop is like a ballpoint pen clicker that alternates between out and in.',
    diagramIds: ['flip-flop-jk-d-t'],
  },
  {
    id: 'edge-triggering',
    sectionId: 'section-c',
    order: 17,
    title: 'Edge Triggering and Master–Slave Flip-Flops',
    explanation:
      'In level-triggered flip-flops, the output can change throughout the entire time the clock is HIGH (or LOW), which causes timing glitches and race-around. Edge triggering restricts output changes to the brief rising (0→1, positive-edge) or falling (1→0, negative-edge) transition of the clock.\n\nA Master–Slave flip-flop cascades two clocked latches: the Master responds when CLK=1, while the Slave is isolated; when CLK drops to 0, the Master locks and the Slave copies the Master’s output. Thus the output changes only once per clock cycle, completely eliminating race-around.',
    keyPoints: [
      'Positive-edge symbol: triangle on CLK input; Negative-edge: bubble + triangle.',
      'Master–Slave isolates input from output so toggling happens at most once per clock period.',
    ],
    analogy:
      'A Master–Slave flip-flop works like an airlock with two doors: the outer door closes completely before the inner door opens, so nothing rushes straight through.',
  },
  {
    id: 'shift-registers',
    sectionId: 'section-c',
    order: 18,
    title: 'Shift Registers (SISO, SIPO, PISO, PIPO)',
    explanation:
      'A shift register is a group of flip-flops (usually D flip-flops) connected in cascade sharing a common clock, used to store and shift binary data one bit per clock pulse. An n-bit register stores n bits.\n\nDepending on how data enters and leaves, there are four modes: SISO (Serial-In Serial-Out, time delay), SIPO (Serial-In Parallel-Out, serial-to-parallel conversion), PISO (Parallel-In Serial-Out, parallel-to-serial conversion), and PIPO (Parallel-In Parallel-Out, fast temporary storage).',
    keyPoints: [
      'SISO: requires n clock pulses to load and n-1 to shift out.',
      'SIPO: converts serial communication data into parallel words.',
      'PISO: converts parallel CPU data into serial stream for transmission.',
      'PIPO: loads and reads all n bits in a single clock pulse.',
    ],
    analogy:
      'A shift register is like a bucket brigade where each person holds one bucket and passes it one step down the line on every whistle blow.',
    diagramIds: ['shift-registers'],
  },
  {
    id: 'counters',
    sectionId: 'section-c',
    order: 19,
    title: 'Counters (Asynchronous & Synchronous)',
    explanation:
      'A counter is a sequential circuit built from flip-flops that steps through a predefined sequence of states on incoming clock pulses. An n-bit binary counter has 2ⁿ states (Modulus = 2ⁿ).\n\nIn an Asynchronous (Ripple) counter, only the first flip-flop receives the external clock; each subsequent flip-flop is clocked by the previous flip-flop’s output, creating cumulative propagation delay. In a Synchronous counter, all flip-flops share the same external clock simultaneously, making it much faster and free of ripple glitches.',
    keyPoints: [
      'Mod-N counter counts N distinct states (0 to N-1); needs n flip-flops where 2ⁿ ≥ N.',
      'Ripple counter: simple hardware, slower due to cascading delay.',
      'Synchronous counter: common clock, faster, requires combinational steering gates.',
      'Applications: Digital clocks, frequency division, event counting, and program counters.',
    ],
    analogy:
      'A ripple counter is like dominoes falling one after another, whereas a synchronous counter is like a marching band turning together on a single drumbeat.',
    diagramIds: ['counters-ripple-sync'],
  },
  {
    id: 'adders-subtractors',
    sectionId: 'section-c',
    order: 20,
    title: 'Adders and Subtractors (Half & Full)',
    explanation:
      'Adders and subtractors are combinational circuits inside the CPU’s ALU that perform binary arithmetic.\n\nA Half Adder adds two 1-bit inputs (A, B) to produce Sum (S = A ⊕ B) and Carry (C = A·B). A Full Adder adds three bits (A, B, and Cin) to produce Sum (S = A ⊕ B ⊕ Cin) and Carry-out (Cout = AB + BCin + ACin), and can be built from two Half Adders plus an OR gate.\n\nA Half Subtractor computes A - B giving Difference (D = A ⊕ B) and Borrow (Bout = A\'B). A Full Subtractor computes A - B - Bin giving Difference (D = A ⊕ B ⊕ Bin) and Borrow-out (Bout = A\'B + A\'Bin + BBin).',
    keyPoints: [
      'Half Adder: 2 inputs, 2 outputs (S, C); cannot handle incoming carry.',
      'Full Adder: 3 inputs, 2 outputs (S, Cout); chained to build n-bit parallel adders.',
      'Half Subtractor: D = A ⊕ B, Borrow = A\'B.',
      'Full Subtractor: D = A ⊕ B ⊕ Bin, Bout = A\'B + A\'Bin + BBin.',
    ],
    analogy:
      'A Half Adder is like adding single-digit numbers without a carry-in column, while a Full Adder includes the carry carried over from the previous column.',
    diagramIds: ['half-full-adder', 'half-full-subtractor'],
  },
  {
    id: 'mux-demux-encoder-decoder',
    sectionId: 'section-c',
    order: 21,
    title: 'Multiplexers, Demultiplexers, Encoders & Decoders',
    explanation:
      'A Multiplexer (MUX, data selector) has 2ⁿ data inputs, n select lines, and 1 output—it routes one selected input to the output. A Demultiplexer (DEMUX, data distributor) has 1 input, n select lines, and 2ⁿ outputs—it sends the single input to one selected output line.\n\nAn Encoder converts 2ⁿ active input lines into an n-bit binary code (e.g., 4:2 or 8:3 priority encoder). A Decoder performs the reverse operation, converting an n-bit binary input into 2ⁿ distinct output lines (e.g., 2:4 or 3:8 decoder used in memory address selection).',
    keyPoints: [
      'MUX: many-to-one; implements Boolean functions directly (e.g., 3-variable function using 4:1 MUX).',
      'Combine two 4:1 MUXes + one 2:1 MUX (using MSB select) to build an 8:1 MUX.',
      'DEMUX: one-to-many; functionally identical to a decoder with an Enable input.',
      'Encoder: 2ⁿ → n compression; Decoder: n → 2ⁿ expansion.',
    ],
    analogy:
      'A Multiplexer is a railway track merge directing one of four incoming trains onto a single main line, while a Demultiplexer is the track splitter at the destination.',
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
