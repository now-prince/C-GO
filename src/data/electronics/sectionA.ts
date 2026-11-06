import type { ElectronicsTopic } from '../../types/syllabus';

export const SECTION_A_TOPICS: ElectronicsTopic[] = [
  {
    id: 'pn-junction-diode',
    sectionId: 'section-a',
    order: 1,
    title: 'PN Junction Diode',
    explanation:
      'A PN junction diode is a two-terminal semiconductor device formed by joining P-type (excess holes) and N-type (excess electrons) silicon or germanium. At the boundary, charge carriers diffuse and leave behind a narrow depletion region that acts as a potential barrier.\n\nIn forward bias (positive terminal to P, negative to N), the barrier shrinks and current flows freely once the applied voltage crosses the knee voltage (≈ 0.7 V for Silicon, ≈ 0.3 V for Germanium). In reverse bias (negative to P, positive to N), the barrier widens and only a tiny leakage current flows until breakdown.',
    keyPoints: [
      'Two terminals: Anode (P-side) and Cathode (N-side).',
      'Knee / cut-in voltage: 0.7 V (Si), 0.3 V (Ge).',
      'Allows current in one direction only (unidirectional).',
      'Applications: Half-wave and full-wave rectifiers, clippers, clampers, and protection circuits.',
    ],
    analogy:
      'A PN junction diode works like a one-way turnstile at a metro station that lets people pass forward after a small push but blocks anyone trying to walk backward.',
    diagramIds: ['pn-diode-vi'],
  },
  {
    id: 'zener-diode',
    sectionId: 'section-a',
    order: 2,
    title: 'Zener Diode',
    explanation:
      'A Zener diode is a heavily doped PN junction diode specifically designed to operate safely in the reverse breakdown region without getting damaged. Because of heavy doping, its depletion layer is very thin.\n\nIn forward bias it behaves like a normal diode, but in reverse bias, once the voltage reaches the Zener breakdown voltage (Vz), the voltage across it remains nearly constant even when current changes. This property makes it ideal as a voltage regulator.',
    keyPoints: [
      'Always connected in reverse bias for voltage regulation.',
      'Zener breakdown (< 6 V): intense electric field pulls electrons out of covalent bonds.',
      'Avalanche breakdown (> 6 V): high-speed carriers collide and knock out more electrons.',
      'Applications: Voltage regulator, over-voltage protection, and waveform clipping.',
    ],
    analogy:
      'A Zener diode acts like an overflow valve on a water tank that stays shut during normal pressure and opens smoothly to hold the water level constant when pressure rises.',
    diagramIds: ['zener-diode'],
    numericalExamples: [
      {
        question:
          'A 5 V Zener diode regulator is powered by a 12 V DC supply through a 350 Ω series resistor Rs. Find the total current through Rs.',
        formula: 'I = (Vin - Vz) / Rs',
        steps: [
          'Voltage drop across Rs = Vin - Vz = 12 V - 5 V = 7 V',
          'I = 7 V / 350 Ω = 0.02 A = 20 mA',
        ],
        answer: 'I = 20 mA',
      },
      {
        question:
          'In the above circuit, if a load resistor RL = 1 kΩ is connected across the 5 V Zener, find the load current IL and Zener current Iz.',
        formula: 'IL = Vz / RL,  Iz = I - IL',
        steps: [
          'IL = 5 V / 1000 Ω = 0.005 A = 5 mA',
          'Iz = I - IL = 20 mA - 5 mA = 15 mA',
        ],
        answer: 'IL = 5 mA, Iz = 15 mA',
      },
    ],
  },
  {
    id: 'led',
    sectionId: 'section-a',
    order: 3,
    title: 'Light Emitting Diode (LED)',
    explanation:
      'An LED is a specially doped PN junction diode made from direct-bandgap materials (such as GaAs or GaP) that emits visible or infrared light when forward biased. When electrons cross the junction and recombine with holes, energy is released as photons—a process called electroluminescence.\n\nAn LED always requires a series current-limiting resistor to prevent excessive current from burning it out. The emitted colour depends on the semiconductor bandgap.',
    keyPoints: [
      'Operates in forward bias (typical drop: 1.8 V–3.3 V depending on colour).',
      'Longer lead is Anode (+), shorter lead / flat edge is Cathode (-).',
      'Advantages: Low power consumption, fast switching, long life, and compact size.',
      'Applications: Power indicators, 7-segment displays, optical fiber communication, and TV remotes.',
    ],
    analogy:
      'An LED is like a glowing toll booth that lights up a bulb every time a car crosses from one side to the other in the allowed direction.',
    diagramIds: ['led-circuit'],
    numericalExamples: [
      {
        question:
          'A red LED with a forward voltage drop of 2 V and rated current of 15 mA is connected to a 5 V supply. Find the required series resistor R.',
        formula: 'R = (Vcc - V_LED) / I_LED',
        steps: [
          'Voltage across resistor = 5 V - 2 V = 3 V',
          'R = 3 V / 0.015 A = 200 Ω (nearest standard resistor: 220 Ω)',
        ],
        answer: 'R = 200 Ω (use 220 Ω standard)',
      },
    ],
  },
  {
    id: 'bjt',
    sectionId: 'section-a',
    order: 4,
    title: 'Bipolar Junction Transistor (BJT)',
    explanation:
      'A BJT is a three-terminal, current-controlled semiconductor device with three doped regions: Emitter (heavily doped, supplies carriers), Base (very thin and lightly doped), and Collector (moderately doped, largest area to dissipate heat). It comes in NPN and PNP types.\n\nA small base current (Ib) controls a much larger collector current (Ic = β · Ib). Depending on biasing, a BJT operates in three regions: Active (amplifier), Cutoff (OFF switch), and Saturation (ON switch).',
    keyPoints: [
      'Bipolar: conduction involves both electrons and holes.',
      'Current relation: IE = IB + IC, and current gain β = IC / IB.',
      'Active region (BE forward, CB reverse): used as an amplifier.',
      'Cutoff (both reverse) = Switch OFF; Saturation (both forward) = Switch ON.',
    ],
    analogy:
      'A BJT is like a tap valve where a small twist of your fingers on the handle (base current) controls a strong gush of water through the main pipe (collector current).',
    diagramIds: ['bjt-types'],
    numericalExamples: [
      {
        question:
          'A BJT has a current gain β = 100 and a base current IB = 25 μA. Calculate the collector current IC and emitter current IE.',
        formula: 'IC = β · IB,  IE = IB + IC',
        steps: [
          'IC = 100 × 25 μA = 2500 μA = 2.5 mA',
          'IE = 0.025 mA + 2.5 mA = 2.525 mA',
        ],
        answer: 'IC = 2.5 mA, IE = 2.525 mA',
      },
    ],
  },
  {
    id: 'fet-mosfet',
    sectionId: 'section-a',
    order: 5,
    title: 'FET and MOSFET',
    explanation:
      'A Field Effect Transistor (FET) is a three-terminal (Gate, Drain, Source), voltage-controlled, unipolar device where current flows through only one type of carrier (electrons in n-channel or holes in p-channel). The voltage applied at the Gate creates an electric field that controls channel conductivity, giving FETs a very high input impedance.\n\nA MOSFET (Metal-Oxide-Semiconductor FET) insulates the Gate from the channel with a thin SiO2 layer, pushing input impedance even higher. MOSFETs exist in Depletion type (normally ON) and Enhancement type (normally OFF—widely used in CMOS digital ICs).',
    keyPoints: [
      'Terminals: Gate (G), Drain (D), Source (S).',
      'Voltage-controlled (VGS controls ID) with extremely high input impedance and low noise.',
      'Better thermal stability than BJTs (no thermal runaway).',
      'MOSFETs form the backbone of modern microprocessors and memory chips (CMOS).',
    ],
    analogy:
      'An FET is like pinching a garden hose from the outside: your hand (Gate voltage) narrows or widens the water path without any water touching your hand.',
    diagramIds: ['fet-mosfet'],
  },
  {
    id: 'analog-digital-signals',
    sectionId: 'section-a',
    order: 6,
    title: 'Analog and Digital Signals',
    explanation:
      'An analog signal varies continuously in both time and amplitude and can take infinitely many values within a range (such as human voice or temperature). A digital signal is discrete and represents information using distinct voltage levels, usually binary 0 (LOW) and 1 (HIGH).\n\nDigital systems are preferred in computing and communication because they resist noise better, can be stored and encrypted easily, and allow error detection.',
    keyPoints: [
      'Analog: continuous waveform, infinite values, sensitive to noise.',
      'Digital: discrete square levels (0 and 1), high noise immunity, easy storage.',
      'Real-world physical quantities are analog; computers process digital data via ADC/DAC.',
    ],
    analogy:
      'An analog signal is like a smooth ramp where you can stand at any height, while a digital signal is like a staircase where you can only stand on fixed steps.',
    diagramIds: ['analog-digital'],
  },
  {
    id: 'sampling-theorem',
    sectionId: 'section-a',
    order: 7,
    title: 'Sampling Theorem',
    explanation:
      'Sampling is the process of measuring a continuous analog signal at regular time intervals Ts = 1 / fs to convert it into discrete values. According to the Nyquist–Shannon Sampling Theorem, a band-limited signal with maximum frequency fmax can be perfectly reconstructed from its samples if and only if the sampling frequency fs is at least twice fmax.\n\nIf fs < 2·fmax (undersampling), higher frequencies fold back into lower frequencies and distort the signal—a phenomenon called aliasing.',
    keyPoints: [
      'Nyquist rate = 2 · fmax (minimum required sampling frequency).',
      'Nyquist condition: fs ≥ 2 · fmax.',
      'Aliasing occurs when fs < 2 · fmax and is prevented using an anti-aliasing low-pass filter.',
    ],
    analogy:
      'Sampling is like taking snapshots of a spinning fan: if you snap photos fast enough, you see its true rotation, but if you snap too slowly, the blades appear to spin backward.',
    diagramIds: ['sampling-theorem'],
    numericalExamples: [
      {
        question:
          'An audio signal contains frequencies up to 4 kHz. Find its Nyquist sampling rate and minimum sampling interval Ts.',
        formula: 'fs(min) = 2 · fmax,  Ts = 1 / fs',
        steps: [
          'fs(min) = 2 × 4 kHz = 8 kHz = 8000 samples/second',
          'Ts = 1 / 8000 s = 0.000125 s = 125 μs',
        ],
        answer: 'fs(min) = 8 kHz, Ts = 125 μs',
      },
    ],
  },
  {
    id: 'number-systems-codes',
    sectionId: 'section-a',
    order: 8,
    title: 'Number Systems, Binary Arithmetic, Complements & Character Codes',
    explanation:
      'Digital systems use positional number systems defined by their base (radix): Binary (base 2: 0–1), Octal (base 8: 0–7), Decimal (base 10: 0–9), and Hexadecimal (base 16: 0–9, A–F). To convert decimal to base r, divide the integer part repeatedly by r (read remainders bottom-up) and multiply the fractional part repeatedly by r (read carries top-down).\n\nNegative numbers and subtraction in computers use 1’s complement (invert every bit) and 2’s complement (1’s complement + 1). Standard digital codes include BCD (4 bits per decimal digit 0–9), Excess-3 (BCD + 3, self-complementing), Gray code (adjacent values differ by 1 bit), and alphanumeric codes ASCII (7-bit, 128 characters) and EBCDIC (8-bit, 256 characters).',
    keyPoints: [
      'Binary addition: 0+0=0, 0+1=1, 1+0=1, 1+1=10 (sum 0, carry 1).',
      '1’s complement = flip bits; 2’s complement = 1’s complement + 1.',
      'Floating-point representation stores Sign, Exponent, and Mantissa (e.g., IEEE 754 32-bit: 1 sign, 8 exponent, 23 mantissa).',
      'Parity bit (Even/Odd): adds 1 extra bit so total 1s are even (even parity) or odd (odd parity) for single-bit error detection.',
    ],
    analogy:
      'Number bases are like measuring the same distance in inches, feet, or meters—the quantity stays identical, only the grouping unit changes.',
    numericalExamples: [
      {
        question: 'Convert (57)₁₀ into Binary and Octal.',
        formula: 'Repeated division by 2 and 8',
        steps: [
          'Binary (÷ 2): 57÷2=28 R1, 28÷2=14 R0, 14÷2=7 R0, 7÷2=3 R1, 3÷2=1 R1, 1÷2=0 R1 → (111001)₂',
          'Octal (÷ 8): 57÷8=7 R1, 7÷8=0 R7 → (71)₈',
        ],
        answer: '(57)₁₀ = (111001)₂ = (71)₈',
      },
      {
        question: 'Convert (7A)₁₆ into Binary and Decimal.',
        formula: 'Each Hex digit = 4 binary bits; positional weights 16¹, 16⁰',
        steps: [
          '7 → 0111, A (10) → 1010 → Binary = (01111010)₂ = (1111010)₂',
          'Decimal = 7 × 16¹ + 10 × 16⁰ = 112 + 10 = 122',
        ],
        answer: '(7A)₁₆ = (1111010)₂ = (122)₁₀',
      },
      {
        question: 'Subtract (0101)₂ from (1001)₂ using 2’s complement.',
        formula: 'A - B = A + (2’s complement of B)',
        steps: [
          '1’s complement of 0101 = 1010; 2’s complement = 1010 + 1 = 1011',
          'Add: 1001 + 1011 = 1 0100',
          'Discard end-around carry (1) → Result = 0100',
        ],
        answer: '(0100)₂ (which is 9 - 5 = 4)',
      },
    ],
    extraQuestions: [
      {
        question: 'Why is Gray code used in rotary encoders and K-maps?',
        answer:
          'Because only one bit changes between consecutive numbers in Gray code, it prevents false intermediate states during transitions.',
      },
      {
        question: 'What is the difference between ASCII and EBCDIC?',
        answer:
          'ASCII is a 7-bit code (128 characters) used universally in PCs and web standards, while EBCDIC is an 8-bit code (256 characters) used mainly on IBM mainframes.',
      },
    ],
  },
];
