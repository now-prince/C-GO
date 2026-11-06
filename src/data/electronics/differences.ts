import type { ElectronicsDifference } from '../../types/syllabus';

export const ELECTRONICS_DIFFERENCES: ElectronicsDifference[] = [
  {
    id: 'pn-vs-zener',
    title: 'PN Junction Diode vs Zener Diode',
    columns: ['Basis', 'PN Junction Diode', 'Zener Diode'],
    rows: [
      [
        'Doping level',
        'A PN junction diode is moderately doped, so its depletion layer is comparatively wide.',
        'A Zener diode is heavily doped, which creates a very thin depletion layer.',
      ],
      [
        'Operating bias',
        'It is normally operated in forward bias, allowing current to flow easily in one direction.',
        'It is normally operated in reverse bias inside the breakdown region.',
      ],
      [
        'Reverse breakdown',
        'If pushed into reverse breakdown without protection, excessive current can permanently damage it.',
        'It is specifically designed to operate safely in reverse breakdown without damage.',
      ],
      [
        'Voltage behavior',
        'In forward bias, it maintains a small drop (about 0.7 V for silicon) while conducting.',
        'In reverse breakdown, it holds the output voltage nearly constant even when current changes.',
      ],
      [
        'Main applications',
        'It is mainly used in half-wave and full-wave rectifiers, clippers, and switching circuits.',
        'It is mainly used as a voltage regulator and for over-voltage protection.',
      ],
    ],
  },
  {
    id: 'bjt-vs-fet',
    title: 'BJT vs FET',
    columns: ['Basis', 'BJT', 'FET'],
    rows: [
      [
        'Working principle',
        'A BJT is a current-controlled device in which a small base current controls a larger collector current.',
        'A FET is a voltage-controlled device in which the gate voltage controls the current flowing through the channel.',
      ],
      [
        'Charge carriers',
        'A BJT uses both electrons and holes for conduction, so it is called a bipolar device.',
        'A FET uses only one type of majority charge carrier, so it is called a unipolar device.',
      ],
      [
        'Input impedance',
        'A BJT generally has lower input impedance because its base-emitter junction is forward biased.',
        'A FET has very high input impedance because the gate draws almost zero current.',
      ],
      [
        'Terminals',
        'A BJT has three terminals named Emitter (E), Base (B), and Collector (C).',
        'A FET has three terminals named Source (S), Gate (G), and Drain (D).',
      ],
      [
        'Thermal stability',
        'A BJT is more prone to thermal runaway when temperature rises during high-current operation.',
        'A FET has better thermal stability and does not suffer from thermal runaway.',
      ],
    ],
  },
  {
    id: 'analog-vs-digital',
    title: 'Analog Signals vs Digital Signals',
    columns: ['Basis', 'Analog Signal', 'Digital Signal'],
    rows: [
      [
        'Signal nature',
        'An analog signal varies smoothly and continuously with time over a range of values.',
        'A digital signal changes in discrete steps and represents data using two levels: 0 and 1.',
      ],
      [
        'Possible values',
        'It can take infinitely many amplitude values between its minimum and maximum limits.',
        'It can take only a finite set of predefined binary voltage levels.',
      ],
      [
        'Noise immunity',
        'Noise directly alters the continuous waveform, making analog signals harder to clean up.',
        'Small noise fluctuations are ignored as long as the signal stays within 0 or 1 thresholds.',
      ],
      [
        'Storage and processing',
        'Analog signals are difficult to store, copy, or encrypt without losing quality.',
        'Digital signals can be easily stored in memory, compressed, encrypted, and processed by computers.',
      ],
      [
        'Examples',
        'Common examples include human voice, temperature variations, and natural sound waves.',
        'Common examples include binary computer data, clock pulses, and digital audio files.',
      ],
    ],
    diagramId: 'analog-digital',
  },
  {
    id: 'half-vs-full-adder',
    title: 'Half Adder vs Full Adder',
    columns: ['Basis', 'Half Adder', 'Full Adder'],
    rows: [
      [
        'Number of inputs',
        'A Half Adder takes two 1-bit binary inputs (A and B) and cannot accept a carry-in.',
        'A Full Adder takes three 1-bit inputs: two operand bits (A, B) plus a carry-in (Cin).',
      ],
      [
        'Sum expression',
        'It produces Sum using one XOR gate according to the equation S = A ⊕ B.',
        'It produces Sum by XORing all three inputs according to S = A ⊕ B ⊕ Cin.',
      ],
      [
        'Carry expression',
        'It generates Carry using one AND gate as C = A · B.',
        'It generates Carry-out using Cout = AB + BCin + ACin.',
      ],
      [
        'Multi-bit addition',
        'It can only add the least significant bit (LSB) column because it ignores any previous carry.',
        'Multiple Full Adders can be chained together to add multi-bit binary numbers.',
      ],
      [
        'Circuit construction',
        'It is built directly from one XOR gate and one AND gate.',
        'It can be built using two Half Adders combined with one OR gate.',
      ],
    ],
    diagramId: 'half-full-adder',
  },
  {
    id: 'half-vs-full-subtractor',
    title: 'Half Subtractor vs Full Subtractor',
    columns: ['Basis', 'Half Subtractor', 'Full Subtractor'],
    rows: [
      [
        'Number of inputs',
        'A Half Subtractor accepts two 1-bit inputs (A and B) and has no borrow-in input.',
        'A Full Subtractor accepts three 1-bit inputs: A, B, and a borrow-in (Bin) from the previous stage.',
      ],
      [
        'Difference expression',
        'It calculates the Difference between two bits using D = A ⊕ B.',
        'It calculates the Difference including the incoming borrow using D = A ⊕ B ⊕ Bin.',
      ],
      [
        'Borrow expression',
        'It generates a Borrow output using B = A\' · B.',
        'It generates a Borrow-out output using Bout = A\'B + A\'Bin + BBin.',
      ],
      [
        'Multi-bit subtraction',
        'It is limited to single-bit subtraction where no borrow arrives from a lower bit.',
        'Multiple Full Subtractors can be cascaded to subtract multi-bit binary numbers.',
      ],
      [
        'Circuit construction',
        'It requires one XOR gate, one NOT gate, and one AND gate.',
        'It can be constructed using two Half Subtractors and one OR gate.',
      ],
    ],
    diagramId: 'half-full-subtractor',
  },
  {
    id: 'sr-vs-jk-flip-flop',
    title: 'SR Flip-Flop vs JK Flip-Flop',
    columns: ['Basis', 'SR Flip-Flop', 'JK Flip-Flop'],
    rows: [
      [
        'Input terminals',
        'It has two control inputs labeled S (Set) and R (Reset) along with a clock input.',
        'It has two control inputs labeled J (analogous to Set) and K (analogous to Reset) plus a clock.',
      ],
      [
        'When both inputs are 1',
        'Setting S = 1 and R = 1 creates an invalid/forbidden state where Q and Q\' become unpredictable.',
        'Setting J = 1 and K = 1 toggles the output to its opposite state (Q(n+1) = Q(n)\').',
      ],
      [
        'Output feedback',
        'There is no feedback connection from outputs Q and Q\' back to the input gates.',
        'Outputs Q and Q\' are fed back to the input NAND gates to resolve the invalid condition.',
      ],
      [
        'Race-around condition',
        'It does not suffer from the race-around condition because 1,1 is forbidden.',
        'In a level-triggered JK flip-flop, J = K = 1 causes continuous toggling if the clock pulse is too wide.',
      ],
      [
        'Typical applications',
        'It is mainly used for simple 1-bit memory storage and switch debouncing.',
        'It is widely used in binary counters, frequency dividers, and control registers.',
      ],
    ],
  },
  {
    id: 'siso-sipo-piso-pipo',
    title: 'SISO vs SIPO vs PISO vs PIPO Shift Registers',
    columns: ['Basis', 'SISO', 'SIPO', 'PISO', 'PIPO'],
    rows: [
      [
        'How data enters',
        'Data enters serially, one bit per clock pulse, into the first flip-flop.',
        'Data enters serially, one bit per clock pulse, through a single input line.',
        'All data bits are loaded simultaneously in parallel into the flip-flops.',
        'All data bits are loaded simultaneously in parallel on a single clock edge.',
      ],
      [
        'How data leaves',
        'Data shifts out serially, one bit per clock pulse, from the last flip-flop.',
        'All stored bits are read out simultaneously from parallel output lines.',
        'Stored bits are shifted out one by one serially over a single output line.',
        'All stored bits are available simultaneously on parallel output pins.',
      ],
      [
        'Clock cycles needed',
        'An n-bit SISO register takes n clocks to load and n - 1 clocks to shift data out.',
        'An n-bit SIPO register takes n clock cycles to load all bits before parallel reading.',
        'It loads all bits in 1 clock cycle and takes n - 1 clocks to shift them out serially.',
        'It loads and outputs all n bits in a single clock cycle, making it the fastest mode.',
      ],
      [
        'Primary application',
        'Used to introduce controlled time delays in digital signal paths.',
        'Used to convert incoming serial communication data into parallel CPU words.',
        'Used to convert parallel computer data into a serial stream for transmission.',
        'Used as a fast temporary storage buffer inside registers.',
      ],
    ],
    diagramId: 'shift-registers',
  },
  {
    id: 'sync-vs-async-counter',
    title: 'Asynchronous (Ripple) vs Synchronous Counter',
    columns: ['Basis', 'Asynchronous (Ripple) Counter', 'Synchronous Counter'],
    rows: [
      [
        'Clocking method',
        'Only the first flip-flop receives the external clock; each next flip-flop is clocked by the previous output.',
        'All flip-flops receive the same external clock signal simultaneously.',
      ],
      [
        'Propagation delay',
        'Delays add up from stage to stage (ripple effect), making the counter slower at higher bit counts.',
        'Every flip-flop changes state together within one clock period, making it much faster.',
      ],
      [
        'Decoding glitches',
        'Intermediate transition states can cause brief decoding glitches during counting.',
        'Simultaneous switching eliminates ripple glitches and ensures clean state transitions.',
      ],
      [
        'Hardware complexity',
        'The circuit is very simple and requires minimal extra logic gates.',
        'It requires additional combinational logic gates to steer the J/K or T inputs.',
      ],
    ],
    diagramId: 'counters-ripple-sync',
  },
  {
    id: 'mux-vs-demux',
    title: 'Multiplexer (MUX) vs Demultiplexer (DEMUX)',
    columns: ['Basis', 'Multiplexer (MUX)', 'Demultiplexer (DEMUX)'],
    rows: [
      [
        'Core function',
        'A Multiplexer acts as a data selector that routes one of many inputs to a single output.',
        'A Demultiplexer acts as a data distributor that sends one input to one of many outputs.',
      ],
      [
        'Input and output lines',
        'It has 2ⁿ data input lines, n select lines, and 1 output line (many-to-one).',
        'It has 1 data input line, n select lines, and 2ⁿ output lines (one-to-many).',
      ],
      [
        'Role of select lines',
        'The binary value on the select lines chooses which input line connects to the output.',
        'The binary value on the select lines chooses which output line receives the input.',
      ],
      [
        'Data conversion role',
        'It is used at the transmitting end for parallel-to-serial data conversion.',
        'It is used at the receiving end for serial-to-parallel data distribution.',
      ],
      [
        'Logic design use',
        'A MUX can directly implement Boolean functions without needing extra logic gates.',
        'A DEMUX behaves like a binary decoder when its data input acts as an Enable pin.',
      ],
    ],
    diagramId: 'mux-demux',
  },
  {
    id: 'encoder-vs-decoder',
    title: 'Encoder vs Decoder',
    columns: ['Basis', 'Encoder', 'Decoder'],
    rows: [
      [
        'Core operation',
        'An Encoder converts an active input line into its corresponding n-bit binary code.',
        'A Decoder converts an n-bit binary code into one active output line.',
      ],
      [
        'Input and output count',
        'It takes up to 2ⁿ input lines and produces n binary output lines.',
        'It takes n binary input lines and activates one of 2ⁿ output lines.',
      ],
      [
        'Information flow',
        'It compresses many separate input signals into a compact binary representation.',
        'It expands a compact binary code to select a specific device or memory location.',
      ],
      [
        'Practical examples',
        'Used in keyboards to convert key presses into binary scan codes (e.g., 8:3 priority encoder).',
        'Used in memory address selection and 7-segment display drivers (e.g., 2:4 or 3:8 decoder).',
      ],
    ],
    diagramId: 'encoder-decoder',
  },
  {
    id: 'dac-vs-adc',
    title: 'DAC vs ADC',
    columns: ['Basis', 'DAC (Digital-to-Analog Converter)', 'ADC (Analog-to-Digital Converter)'],
    rows: [
      [
        'Conversion direction',
        'A DAC converts an n-bit binary digital number into a proportional analog voltage or current.',
        'An ADC converts a continuous analog voltage into an equivalent n-bit binary number.',
      ],
      [
        'Input and output',
        'Its input is discrete digital bits from a processor, and its output is an analog signal.',
        'Its input is a continuous analog signal from a sensor, and its output is binary bits.',
      ],
      [
        'Common circuits',
        'Popular designs include the Binary Weighted Resistor DAC and the R–2R Ladder DAC.',
        'Popular designs include the Flash ADC, Successive Approximation (SAR) ADC, and Dual-Slope ADC.',
      ],
      [
        'Where it is used',
        'Placed at the output stage of a digital system to drive speakers, motors, or displays.',
        'Placed at the input stage of a digital system to read microphones, temperature, or light sensors.',
      ],
    ],
  },
  {
    id: 'ttl-vs-cmos',
    title: 'TTL vs CMOS Logic Families',
    columns: ['Basis', 'TTL', 'CMOS'],
    rows: [
      [
        'Transistor technology',
        'TTL ICs are built using Bipolar Junction Transistors (BJTs) and resistors.',
        'CMOS ICs are built using complementary pairs of NMOS and PMOS field-effect transistors.',
      ],
      [
        'Power consumption',
        'TTL gates draw steady current continuously, resulting in higher static power dissipation.',
        'CMOS gates consume almost zero static power and draw power mainly while switching.',
      ],
      [
        'Supply voltage',
        'Standard TTL operates strictly on a fixed +5 V DC supply.',
        'CMOS operates over a wide supply range, typically from +3 V to +15 V.',
      ],
      [
        'Fan-out capability',
        'Standard TTL has a moderate fan-out of about 10 gate inputs.',
        'CMOS has a very high fan-out (50 or more) because its gate input impedance is extremely high.',
      ],
      [
        'Noise immunity',
        'TTL has moderate noise margin (around 0.4 V), making it more sensitive to voltage spikes.',
        'CMOS offers much higher noise immunity (about 30%–45% of supply voltage).',
      ],
    ],
  },
  {
    id: 'ram-vs-rom',
    title: 'RAM vs ROM',
    columns: ['Basis', 'RAM (Random Access Memory)', 'ROM (Read-Only Memory)'],
    rows: [
      [
        'Volatility',
        'RAM is volatile memory, meaning all stored data is lost as soon as power is turned off.',
        'ROM is non-volatile memory, meaning stored data remains intact even without power.',
      ],
      [
        'Read and write access',
        'The CPU can both read from and write to RAM rapidly during program execution.',
        'In normal operation, data in ROM can only be read and cannot be modified by running programs.',
      ],
      [
        'Subtypes',
        'Main types are SRAM (flip-flop based, fast cache) and DRAM (capacitor based, main memory).',
        'Main types include Masked ROM, PROM, EPROM, and EEPROM.',
      ],
      [
        'Role in a system',
        'Stores active programs, variables, and operating system data currently in use.',
        'Stores permanent firmware and startup boot instructions (such as BIOS).',
      ],
    ],
  },
  {
    id: 'prom-eprom-eeprom',
    title: 'PROM vs EPROM vs EEPROM',
    columns: ['Basis', 'PROM', 'EPROM', 'EEPROM'],
    rows: [
      [
        'Reprogrammability',
        'PROM is One-Time Programmable (OTP); once written, its data cannot be changed.',
        'EPROM can be erased and reprogrammed multiple times using an external programmer.',
        'EEPROM can be erased and rewritten thousands of times while still inside the circuit.',
      ],
      [
        'Erasure mechanism',
        'It uses microscopic fuses that are permanently blown, so it cannot be erased.',
        'It is erased by shining ultraviolet (UV) light through a transparent quartz window for ~20 minutes.',
        'It is erased electrically by applying a controlled voltage pulse without needing UV light.',
      ],
      [
        'Granularity of erasure',
        'Erasure is not supported.',
        'The entire memory chip must be erased all at once before writing new data.',
        'Individual bytes can be erased and updated selectively without wiping the whole chip.',
      ],
      [
        'Convenience and use',
        'Low cost for permanent firmware that never needs updates.',
        'Used during development when occasional full firmware updates are needed.',
        'Used for storing configuration settings, calibration data, and Flash-style updates.',
      ],
    ],
  },
  {
    id: 'impact-vs-non-impact-printers',
    title: 'Impact vs Non-Impact Printers',
    columns: ['Basis', 'Impact Printer', 'Non-Impact Printer'],
    rows: [
      [
        'Printing mechanism',
        'A print head mechanically strikes an inked ribbon against the paper to form characters.',
        'Characters are formed without physical contact by spraying ink droplets or fusing toner with heat.',
      ],
      [
        'Noise and speed',
        'Mechanical striking makes them noisy and generally slower in pages per minute.',
        'Lack of mechanical impact makes them quiet and much faster.',
      ],
      [
        'Carbon copies',
        'Because of physical impact, they can print multi-part carbon copies in one pass.',
        'They cannot produce carbon copies because nothing presses against the paper.',
      ],
      [
        'Print quality and examples',
        'They offer lower resolution (DPI) and include Dot-Matrix and Daisy-Wheel printers.',
        'They produce crisp, high-DPI text and graphics and include Inkjet and Laser printers.',
      ],
    ],
  },
  {
    id: 'parallel-vs-serial',
    title: 'Parallel vs Serial Interface',
    columns: ['Basis', 'Parallel Interface', 'Serial Interface'],
    rows: [
      [
        'Data transmission',
        'Multiple bits (such as 8 or 16 bits) are transmitted simultaneously in a single clock cycle.',
        'Data is transmitted sequentially, one bit at a time, along a single data path.',
      ],
      [
        'Wiring and pin count',
        'Requires many separate data wires and connector pins, increasing cable bulk and cost.',
        'Requires only one or two data wires, keeping cables thin, simple, and inexpensive.',
      ],
      [
        'Effective distance',
        'Best suited for short distances because signal skew and crosstalk distort data on long wires.',
        'Reliable over long distances because there is no skew between parallel data lines.',
      ],
      [
        'Examples',
        'Used in internal CPU buses and legacy LPT printer ports.',
        'Used in USB, RS-232, UART, SPI, I2C, and modern high-speed links.',
      ],
    ],
    diagramId: 'parallel-serial',
  },
];
