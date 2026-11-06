import type { ElectronicsTopic } from '../../types/syllabus';

export const SECTION_A_TOPICS: ElectronicsTopic[] = [
  {
    id: 'pn-junction-diode',
    sectionId: 'section-a',
    order: 1,
    title: 'PN Junction Diode',
    isImportant: true,
    explanation:
      'A PN junction diode is a two-terminal semiconductor device formed by joining P-type (excess holes) and N-type (excess electrons) silicon or germanium on a single crystal. Its two terminals are the Anode (P-side) and Cathode (N-side).\n\nFormation & Depletion Region:\nWhen P and N regions meet, electrons from the N-side diffuse into the P-side and holes from the P-side diffuse into the N-side. This leaves behind immobile positive donor ions on the N-side and negative acceptor ions on the P-side, creating a carrier-free Depletion Region that acts as a potential barrier (≈ 0.7 V for Silicon, ≈ 0.3 V for Germanium).\n\nForward Bias:\nConnect the positive terminal of a DC source to P and the negative terminal to N. The external voltage opposes the barrier, narrows the depletion region, and allows large current to flow once the applied voltage crosses the knee voltage (0.7 V for Si).\n\nReverse Bias:\nConnect the negative terminal to P and the positive terminal to N. Majority carriers are pulled away from the junction, widening the depletion region. Only a tiny minority-carrier reverse saturation current (in μA) flows until reverse breakdown occurs.\n\nV–I Characteristics & Applications:\nThe forward curve rises sharply after the knee voltage, while the reverse curve stays nearly flat until breakdown. Because it conducts in one direction only, a PN diode is used in half-wave and full-wave rectifiers, clippers, clampers, and reverse-polarity protection.',
    keyPoints: [
      'Two terminals: Anode (P-side) and Cathode (N-side).',
      'Knee / cut-in voltage: 0.7 V (Si), 0.3 V (Ge).',
      'Allows current in one direction only (unidirectional).',
      'Applications: Half-wave and full-wave rectifiers, clippers, clampers, and protection circuits.',
    ],
    analogy:
      'A diode is like a one-way door at a shop that opens when you push forward but stays locked if you push from the other side.',
    diagramIds: ['pn-diode-vi'],
  },
  {
    id: 'zener-diode',
    sectionId: 'section-a',
    order: 2,
    title: 'Zener Diode',
    isImportant: true,
    explanation:
      'A Zener diode is a heavily doped PN junction diode specially designed to operate safely and continuously in the reverse breakdown region without damage. Heavy doping makes its depletion layer extremely thin, producing a very strong electric field across the junction.\n\nWorking in Forward & Reverse Bias:\nIn forward bias, a Zener diode behaves just like a standard silicon diode (cut-in ≈ 0.7 V). In reverse bias, only tiny leakage current flows until the applied voltage reaches the Zener breakdown voltage (Vz). At Vz, reverse current rises sharply while the voltage across the diode remains nearly constant.\n\nBreakdown Mechanisms:\n• Zener Breakdown (Vz < 6 V): Intense electric field in the thin depletion layer directly pulls valence electrons out of covalent bonds.\n• Avalanche Breakdown (Vz > 6 V): High-speed minority carriers collide with crystal atoms and knock out additional electrons in a chain reaction.\n\nVoltage Regulation & Applications:\nConnected in reverse bias across a load with a series resistor Rs, a Zener diode absorbs excess supply or load fluctuations to keep output voltage fixed at Vz. It is used in DC voltage regulators, over-voltage protection, meter protection, and waveform clipping.',
    keyPoints: [
      'Always connected in reverse bias for voltage regulation.',
      'Zener breakdown (< 6 V): intense electric field pulls electrons out of covalent bonds.',
      'Avalanche breakdown (> 6 V): high-speed carriers collide and knock out more electrons.',
      'Applications: Voltage regulator, over-voltage protection, and waveform clipping.',
    ],
    analogy:
      'A Zener diode is like an overflow pipe in a water tank that keeps the water at one steady height even when extra water pours in.',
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
    isImportant: true,
    explanation:
      'A Light Emitting Diode (LED) is a specially doped PN junction diode made from direct-bandgap compound semiconductors (such as GaAs, GaP, or GaAsP) that emits visible or infrared light when forward biased.\n\nWorking Principle (Electroluminescence):\nWhen forward voltage is applied, electrons from the N-region and holes from the P-region cross the junction and recombine. In direct-bandgap materials, the energy lost during electron–hole recombination is released directly as light photons rather than heat. The emitted colour depends on the bandgap energy (red ~1.8 V, green ~2.2 V, blue/white ~3.0–3.3 V).\n\nCircuit Requirement & Terminals:\nThe longer lead is the Anode (+) and the shorter lead (or flat rim side) is the Cathode (-). An LED must always be connected in series with a current-limiting resistor R = (Vcc - V_LED) / I_LED to prevent burnout.\n\nAdvantages & Applications:\nLEDs offer low power consumption, fast switching, long operating life, and compact size. They are used in power indicators, 7-segment displays, traffic lights, TV remote controls (IR), and optical-fiber communication.',
    keyPoints: [
      'Operates in forward bias (typical drop: 1.8 V–3.3 V depending on colour).',
      'Longer lead is Anode (+), shorter lead / flat edge is Cathode (-).',
      'Advantages: Low power consumption, fast switching, long life, and compact size.',
      'Applications: Power indicators, 7-segment displays, optical fiber communication, and TV remotes.',
    ],
    analogy:
      'An LED is like a tiny doorbell light that glows whenever electricity flows through it in the right direction.',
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
    isImportant: true,
    explanation:
      'A Bipolar Junction Transistor (BJT) is a three-terminal, current-controlled semiconductor device in which conduction involves both majority and minority carriers (electrons and holes). It is available in two structures: NPN and PNP.\n\nStructure & Terminals:\n• Emitter (E): Heavily doped region that injects charge carriers into the base.\n• Base (B): Very thin, lightly doped middle region that passes most carriers to the collector.\n• Collector (C): Moderately doped, largest-area region that collects carriers and dissipates heat.\n\nWorking & Current Relations:\nIn normal operation, a small base current (IB) controls a much larger collector current (IC). The terminal currents follow IE = IB + IC, with DC current gain β = IC / IB (typically 50–300) and α = IC / IE.\n\nOperating Regions & Modes:\n• Active Region (BE forward, CB reverse): Linear current amplification (IC = β · IB); used in amplifiers.\n• Cutoff Region (both junctions reverse biased): Zero collector current; acts as an OFF switch.\n• Saturation Region (both junctions forward biased): Maximum collector current; acts as an ON switch.',
    keyPoints: [
      'Bipolar: conduction involves both electrons and holes.',
      'Current relation: IE = IB + IC, and current gain β = IC / IB.',
      'Active region (BE forward, CB reverse): used as an amplifier.',
      'Cutoff (both reverse) = Switch OFF; Saturation (both forward) = Switch ON.',
    ],
    analogy:
      'A BJT is like a water tap where a tiny turn of your fingers lets a strong stream of water flow out.',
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
    isImportant: true,
    explanation:
      'A Field Effect Transistor (FET) is a three-terminal, voltage-controlled, unipolar semiconductor device where current flows through only one type of carrier (electrons in n-channel, holes in p-channel). Its three terminals are Gate (G), Drain (D), and Source (S).\n\nJFET Working Principle:\nIn a Junction FET (JFET), reverse-biasing the Gate–Source junction (VGS) widens the depletion layer inside the conducting channel, pinching the channel narrower and reducing Drain current (ID). Because the Gate junction is reverse biased, input impedance is very high.\n\nMOSFET Structure & Types:\nA Metal-Oxide-Semiconductor FET (MOSFET) places a thin silicon dioxide (SiO2) insulating layer between the Gate and channel, giving extremely high input impedance (10¹⁰–10¹⁴ Ω):\n• Depletion MOSFET (D-MOSFET): Has a built-in physical channel and is normally ON at VGS = 0; VGS can enhance or deplete current.\n• Enhancement MOSFET (E-MOSFET): Has no channel at VGS = 0 (normally OFF); applying sufficient VGS induces a conducting channel.\n\nAdvantages & Applications:\nFETs offer very high input impedance, low noise, small chip area, and better thermal stability than BJTs (no thermal runaway). Enhancement MOSFETs (NMOS and PMOS) form CMOS logic used in microprocessors and memory chips.',
    keyPoints: [
      'Terminals: Gate (G), Drain (D), Source (S).',
      'Voltage-controlled (VGS controls ID) with extremely high input impedance and low noise.',
      'Better thermal stability than BJTs (no thermal runaway).',
      'MOSFETs form the backbone of modern microprocessors and memory chips (CMOS).',
    ],
    analogy:
      'An FET is like squeezing a garden hose from the outside to control the water flow without touching the water.',
    diagramIds: ['fet-mosfet'],
  },
  {
    id: 'analog-digital-signals',
    sectionId: 'section-a',
    order: 6,
    title: 'Analog and Digital Signals',
    explanation:
      'Signals carry information as electrical voltage or current variations over time. Electronic systems classify signals into Analog and Digital.\n\nAnalog Signals:\nAn analog signal varies smoothly and continuously in both time and amplitude, taking infinitely many values within a range. Natural physical quantities such as human speech, temperature, light intensity, and sound waves are analog. However, analog signals are sensitive to electrical noise and degrade when copied or transmitted long distances.\n\nDigital Signals:\nA digital signal is discrete in time and amplitude, representing data using distinct voltage levels—typically binary 0 (LOW, e.g., 0 V) and 1 (HIGH, e.g., +5 V or +3.3 V).\n\nWhy Digital Systems Dominate:\nDigital signals have high noise immunity because small voltage fluctuations do not flip a 0 into a 1. They are also easy to store in semiconductor memory, compress, encrypt, and check for transmission errors using parity bits. Real-world analog inputs enter computers through ADCs and leave via DACs.',
    keyPoints: [
      'Analog: continuous waveform, infinite values, sensitive to noise.',
      'Digital: discrete square levels (0 and 1), high noise immunity, easy storage.',
      'Real-world physical quantities are analog; computers process digital data via ADC/DAC.',
    ],
    analogy:
      'An analog signal is like a smooth ramp with every height in between, while a digital signal is like stairs with fixed steps.',
    diagramIds: ['analog-digital'],
  },
  {
    id: 'sampling-theorem',
    sectionId: 'section-a',
    order: 7,
    title: 'Sampling Theorem',
    explanation:
      'Sampling is the first step in converting a continuous-time analog signal into a digital signal. It measures the amplitude of the analog waveform at uniform time intervals Ts (the sampling period), where the sampling frequency is fs = 1 / Ts.\n\nNyquist–Shannon Sampling Theorem:\nA band-limited analog signal containing frequencies up to a maximum frequency fmax can be completely and accurately reconstructed from its samples if and only if the sampling frequency fs is at least twice fmax:\n  fs ≥ 2 · fmax\nThe minimum required sampling rate fs(min) = 2 · fmax is called the Nyquist Rate, and Ts(max) = 1 / (2 · fmax) is the Nyquist Interval.\n\nAliasing & Prevention:\nIf the signal is sampled too slowly (fs < 2 · fmax, called undersampling), high-frequency components fold back into lower frequencies and distort the reconstructed signal—an error known as Aliasing. To prevent aliasing, an anti-aliasing low-pass filter removes frequencies above fs / 2 before sampling.',
    keyPoints: [
      'Nyquist rate = 2 · fmax (minimum required sampling frequency).',
      'Nyquist condition: fs ≥ 2 · fmax.',
      'Aliasing occurs when fs < 2 · fmax and is prevented using an anti-aliasing low-pass filter.',
    ],
    analogy:
      'Sampling is like taking photos of a moving car—if you take enough photos quickly, you can tell where it went.',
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
      'Digital systems represent numbers, instructions, and text using positional number systems and binary codes.\n\nNumber Systems & Conversions:\n• Binary (base 2: 0, 1), Octal (base 8: 0–7), Decimal (base 10: 0–9), Hexadecimal (base 16: 0–9, A–F).\n• Decimal to base r: repeatedly divide the integer part by r (read remainders bottom-up) and repeatedly multiply the fractional part by r (read integer carries top-down).\n• Binary ↔ Octal / Hex: group binary bits in 3s for Octal and 4s for Hexadecimal.\n\nBinary Arithmetic & Complements:\n• Binary addition rules: 0+0=0, 0+1=1, 1+0=1, 1+1=10 (sum 0, carry 1).\n• 1’s Complement: invert every bit (0↔1). 2’s Complement: 1’s complement + 1. Subtraction A - B is performed by adding A to the 2’s complement of B.\n• Floating-Point Representation: stores real numbers as Sign (1 bit), Biased Exponent, and Mantissa (e.g., IEEE 754 32-bit: 1 sign, 8 exponent with bias 127, 23 mantissa).\n\nBinary & Character Codes:\n• BCD (8421): encodes each decimal digit (0–9) into 4 bits.\n• Excess-3: unweighted, self-complementing code formed by adding 3 (0011) to each BCD digit.\n• Gray Code: unweighted code where consecutive numbers differ by only 1 bit, preventing transition errors.\n• Alphanumeric & Error Detection: ASCII (7-bit, 128 characters), EBCDIC (8-bit, 256 characters), and Even/Odd Parity bits for single-bit error detection.',
    keyPoints: [
      'Binary addition: 0+0=0, 0+1=1, 1+0=1, 1+1=10 (sum 0, carry 1).',
      '1’s complement = flip bits; 2’s complement = 1’s complement + 1.',
      'Floating-point representation stores Sign, Exponent, and Mantissa (e.g., IEEE 754 32-bit: 1 sign, 8 exponent, 23 mantissa).',
      'Parity bit (Even/Odd): adds 1 extra bit so total 1s are even (even parity) or odd (odd parity) for single-bit error detection.',
    ],
    analogy:
      'Number systems are like counting the same apples individually or in dozens—the number of apples stays the same, only the group size changes.',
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
