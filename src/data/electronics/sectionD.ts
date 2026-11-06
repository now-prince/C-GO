import type { ElectronicsTopic } from '../../types/syllabus';

export const SECTION_D_TOPICS: ElectronicsTopic[] = [
  {
    id: 'dac',
    sectionId: 'section-d',
    order: 22,
    title: 'Digital-to-Analog Converters (DAC)',
    isImportant: true,
    explanation:
      'A Digital-to-Analog Converter (DAC) translates an n-bit binary input from a digital system into a proportional analog voltage or current to drive real-world devices such as speakers, motors, and displays.\n\nKey Formulas:\n• Voltage Resolution (Step Size) = V_FS / (2ⁿ - 1), where V_FS is the full-scale output voltage.\n• Percentage Resolution = [1 / (2ⁿ - 1)] × 100%.\n\n1. Binary Weighted Resistor DAC:\nUses an inverting op-amp summing amplifier where each bit D3..D0 switches a resistor weighted in powers of 2 (R for MSB, 2R, 4R, 8R for LSB):\n  Vout = -(D3 + D2/2 + D1/4 + D0/8) · Vref · (Rf / R)\nSimple, but requires a huge range of precision resistors for higher bit counts.\n\n2. R–2R Ladder DAC:\nUses only two resistor values (R and 2R) arranged in a repeating ladder network, producing binary-weighted voltages (E/2, E/4, E/8, E/16). Because only two values are needed, it is easy to fabricate accurately inside ICs.',
    keyPoints: [
      'Step size / Voltage Resolution = V_FS / (2ⁿ - 1), where V_FS is full-scale voltage.',
      'Percentage Resolution = [1 / (2ⁿ - 1)] × 100%.',
      'R–2R Ladder is preferred over Weighted Resistor DAC because it needs only two resistor values.',
    ],
    analogy:
      'A DAC is like turning digital music numbers back into real sound coming out of your speaker.',
    diagramIds: ['dac-weighted-r2r'],
    numericalExamples: [
      {
        question:
          'Calculate the percentage resolution of a 6-bit DAC and a 12-bit DAC.',
        formula: '% Resolution = [1 / (2ⁿ - 1)] × 100',
        steps: [
          'For 6-bit: 2⁶ - 1 = 63 → (1 / 63) × 100 = 1.587%',
          'For 12-bit: 2¹² - 1 = 4095 → (1 / 4095) × 100 = 0.0244%',
        ],
        answer: '6-bit: 1.587%, 12-bit: 0.0244%',
      },
      {
        question:
          'A 4-bit DAC has a full-scale output of 10 V. Find its step size and the analog output for binary input 1010.',
        formula: 'Step = V_FS / (2ⁿ - 1),  Vout = Step × Decimal(input)',
        steps: [
          'Step size = 10 V / (2⁴ - 1) = 10 / 15 = 0.667 V',
          'Decimal value of 1010₂ = 10',
          'Vout = 0.667 V × 10 = 6.67 V',
        ],
        answer: 'Step = 0.667 V, Vout = 6.67 V',
      },
    ],
  },
  {
    id: 'adc',
    sectionId: 'section-d',
    order: 23,
    title: 'Analog-to-Digital Converters (ADC)',
    isImportant: true,
    explanation:
      'An Analog-to-Digital Converter (ADC) converts a continuous analog voltage (such as sensor output) into an n-bit binary number through three stages: Sampling, Quantization (rounding to discrete levels), and Encoding.\n\n1. Flash (Parallel) ADC:\nUses a resistor voltage divider and 2ⁿ - 1 comparators in parallel to compare the analog input simultaneously against all reference levels, followed by a priority encoder. It completes conversion in 1 clock cycle (fastest ADC), but hardware doubles with every added bit.\n\n2. Successive Approximation Register (SAR) ADC:\nUses a Sample-and-Hold (S/H) circuit, comparator, SAR control logic, output register, and an internal DAC. It performs a binary search from MSB to LSB—setting each bit to 1, comparing the DAC voltage to Vin, and keeping or clearing the bit—taking exactly n clock cycles for n bits.\n\n3. Dual-Slope ADC:\nIntegrates the input voltage for a fixed time and de-integrates with a reference; slower, but highly immune to noise (used in digital multimeters).',
    keyPoints: [
      'Flash ADC: fastest (1 clock cycle), needs 2ⁿ - 1 comparators (e.g., 3-bit needs 7 comparators).',
      'SAR ADC: n clock cycles for n bits; offers the best balance of speed, cost, and resolution.',
      'Dual-Slope ADC: slower but highly noise-immune (used in digital multimeters).',
    ],
    analogy:
      'A Flash ADC checks someone’s height against a wall chart all at once, while a SAR ADC guesses a number by asking "higher or lower?" step by step.',
    diagramIds: ['adc-flash-sar'],
  },
  {
    id: 'logic-families',
    sectionId: 'section-d',
    order: 24,
    title: 'Logic Families and IC Parameters',
    isImportant: true,
    explanation:
      'Digital ICs are classified into logic families based on the internal semiconductor devices used to build their gates.\n\nMajor Logic Families:\n• TTL (Transistor–Transistor Logic): Built with BJTs, operates on +5 V, offers fast switching and moderate fan-out (~10), but consumes higher static power.\n• MOS & CMOS (Complementary MOSFET): Built using matched NMOS and PMOS pairs. Consumes almost zero static power, operates over 3 V–15 V, and offers very high fan-out (50+) and high noise immunity.\n• ECL (Emitter-Coupled Logic): Non-saturated BJT family; the fastest logic family, but has high power consumption.\n\nImportant IC Parameters:\n• Fan-out: Maximum number of standard gate inputs one gate output can reliably drive.\n• Propagation Delay (tpd): Average time taken for an output to change after an input changes (in ns).\n• Power Dissipation (PD): Average electrical power consumed per gate (in mW or μW).\n• Noise Margin: Maximum unwanted noise voltage a gate tolerates without misreading 0 or 1.\n• Figure of Merit = tpd × PD (smaller is better).',
    keyPoints: [
      'Fan-out: maximum number of standard gate inputs one gate output can reliably drive.',
      'Propagation Delay (tpd): time taken for an output to respond after an input changes (in ns).',
      'Power Dissipation: average electrical power consumed by a gate (in mW or μW).',
      'Noise Margin: maximum unwanted noise voltage a gate can tolerate without misreading 0 or 1.',
      'Figure of Merit (Speed-Power Product) = Propagation Delay × Power Dissipation (smaller is better).',
    ],
    analogy:
      'Fan-out is like how many plugs you can connect to one power strip before it gets overloaded.',
  },
  {
    id: 'semiconductor-memory',
    sectionId: 'section-d',
    order: 25,
    title: 'Semiconductor Memory & Address Selection',
    isImportant: true,
    explanation:
      'Semiconductor memory stores binary instructions and data in a matrix of storage cells arranged into words. A memory chip with k address lines and an m-bit data bus stores 2ᵏ × m bits.\n\nAddress Selection Logic:\nWhen the CPU places a k-bit address on the Address Bus, a k-to-2ᵏ Address Decoder activates exactly one word line inside the memory array. Chip Select (CS) enables the chip, and Read/Write (R/W) control lines transfer the m-bit word between the selected cells and the Data Bus.\n\nRAM (Random Access Memory) & Its Types:\nRAM is volatile read/write memory (loses data when power turns off):\n• SRAM (Static RAM): Uses flip-flop latches (6 transistors per cell). Very fast, needs no refresh, but costlier and less dense; used in CPU cache.\n• DRAM (Dynamic RAM): Stores each bit as electric charge on a tiny capacitor with 1 transistor. Very dense and inexpensive, but charge leaks so it requires periodic refresh cycles; used as main system memory.',
    keyPoints: [
      'Memory capacity = 2ᵏ × m bits (k = address lines, m = data bus width).',
      'RAM is volatile (loses data when power turns off); ROM is non-volatile.',
      'SRAM (flip-flop cells): faster, costlier, no refresh needed; DRAM (capacitor cells): denser, cheaper, needs refresh.',
    ],
    analogy:
      'Address selection is like a hotel clerk reading your room number and handing you the key to only that room.',
    diagramIds: ['memory-hierarchy'],
    numericalExamples: [
      {
        question: 'How many address lines are required for a 4K × 8 memory chip?',
        formula: 'Number of locations = 2ᵏ',
        steps: [
          '4K = 4 × 1024 = 4096 locations',
          '4096 = 2¹² → k = 12 address lines',
        ],
        answer: '12 address lines (and 8 data lines)',
      },
    ],
  },
  {
    id: 'rom-types',
    sectionId: 'section-d',
    order: 26,
    title: 'ROM, PROM, EPROM, and EEPROM',
    isImportant: true,
    explanation:
      'ROM (Read-Only Memory) is non-volatile semiconductor memory that retains permanent firmware, BIOS, and startup instructions even when power is switched off.\n\nTypes of ROM:\n• Masked ROM: Data is permanently written by the manufacturer during chip fabrication; cannot be altered afterward (low cost for mass production).\n• PROM (Programmable ROM): Manufactured blank with microscopic fuses at each cell. The user programs it once using a PROM programmer to blow selected fuses (One-Time Programmable / OTP).\n• EPROM (Erasable PROM): Stores bits as trapped charge on floating-gate MOSFETs. Erased completely by exposing its transparent quartz window to ultraviolet (UV) light for ~20 minutes, then reprogrammed.\n• EEPROM (Electrically Erasable PROM): Erased and rewritten electrically byte-by-byte while still in the circuit—no UV light or chip removal needed. Flash memory is a high-density form of EEPROM.',
    keyPoints: [
      'PROM: One-time programmable (fuse-link technology).',
      'EPROM: UV-light erasable (identifiable by transparent quartz window on the IC package).',
      'EEPROM / Flash: Electrically erasable and reprogrammable without removing from circuit.',
    ],
    analogy:
      'ROM is a printed book, PROM is writing in pen, EPROM is a board you wipe clean in sunlight, and EEPROM is a notebook you can erase and rewrite anytime.',
  },
  {
    id: 'keyboard-interfacing',
    sectionId: 'section-d',
    order: 27,
    title: 'Input Devices and Keyboard Interfacing',
    explanation:
      'Input devices convert user actions and physical media into binary data for the processor.\n\nKeyboard Matrix Interfacing:\nTo avoid dedicating one I/O pin per key, switches are arranged in a 2D row-and-column matrix (e.g., 8 rows × 8 columns = 64 keys using only 16 lines). A keyboard controller scans rows sequentially, reads the column lines to find which key closed the circuit, and looks up its ASCII scan code.\n\nKey Debouncing:\nMechanical key contacts bounce for 10–20 ms when pressed, which could register as multiple presses. Hardware RC filters or software delay loops ignore bounces until the contact settles.\n\nOther Input Devices:\n• Mouse: Optical sensor or rotary encoder tracks X–Y movement.\n• Scanner: Illuminates a page and uses a CCD/CIS sensor array + ADC to digitize images.\n• Light Pen: Detects CRT beam sweep timing to identify screen coordinates.',
    keyPoints: [
      'Matrix scanning reduces wiring from N pins to √N rows + √N columns.',
      'Key debounce eliminates false multiple triggers caused by spring bounce.',
      'Other common input devices: Mouse (optical/rotary encoder), Scanner (CCD/CIS), and Light Pen.',
    ],
    analogy:
      'A keyboard grid is like a bingo card where pressing one box tells the computer its exact row and column.',
  },
  {
    id: 'seven-segment-display',
    sectionId: 'section-d',
    order: 28,
    title: 'Multiplexed 7-Segment Display',
    explanation:
      'A 7-segment display contains seven bar-shaped LEDs labeled a–g (plus an optional decimal point dp) arranged in a figure-8 to display digits 0–9 and hex letters.\n\nConfigurations & Decoding:\n• Common Cathode (CC): All LED cathodes connect to GND; a HIGH (1) turns a segment ON (driven by IC 7448).\n• Common Anode (CA): All LED anodes connect to +Vcc; a LOW (0) turns a segment ON (driven by IC 7447 BCD-to-7-Segment decoder).\n\nMultiplexed Multi-Digit Display Working:\nDriving 4 separate digits directly would require 4 × 7 = 28 I/O pins. In a multiplexed display, all digits share the same 7 segment lines (a–g), while separate digit-enable transistors turn ON only one digit at a time. The controller cycles through digits faster than 50 Hz; due to human persistence of vision, all digits appear steadily lit while saving pins and power.',
    keyPoints: [
      'Driven by a BCD-to-7-Segment Decoder (e.g., IC 7447 for CA, 7448 for CC).',
      'Multiplexing saves microcontroller pins, hardware cost, and average current.',
    ],
    analogy:
      'A multiplexed display flashes digits one by one so fast that your eyes see all of them glowing together.',
    diagramIds: ['7-segment-mux'],
  },
  {
    id: 'crt-display',
    sectionId: 'section-d',
    order: 29,
    title: 'Cathode Ray Tube (CRT)',
    explanation:
      'A Cathode Ray Tube (CRT) is a vacuum-tube display device used in traditional monitors, TVs, and cathode-ray oscilloscopes (CROs).\n\nMain Internal Components:\n1. Electron Gun: Consists of a heater, cathode (emits electrons via thermionic emission), control grid (controls beam brightness), and accelerating/focusing anodes (form a narrow, high-speed beam).\n2. Deflection System: Vertical and horizontal deflection plates (electrostatic in CROs) or magnetic coils (in TVs) steer the electron beam to any (X, Y) screen position.\n3. Phosphor-Coated Screen: Emits visible light when struck by high-energy electrons.\n\nWorking (Raster Scan):\nThe beam sweeps horizontally left-to-right across each line from top to bottom at a high refresh rate (>60 Hz) to prevent flicker. Modern systems replace bulky CRTs with flat, low-power LCD and OLED displays.',
    keyPoints: [
      'Main parts: Electron gun (heater, cathode, control grid, focusing anode), deflection system, and phosphor screen.',
      'Raster scan sweeps line-by-line top to bottom; refresh rate prevents flicker.',
      'Replaced in modern systems by flat, low-power LCD/OLED panels.',
    ],
    analogy:
      'A CRT screen works like moving a tiny glowing dot across a dark wall so fast that your eyes see a full picture.',
    diagramIds: ['crt-display'],
  },
  {
    id: 'printers',
    sectionId: 'section-d',
    order: 30,
    title: 'Printers (Impact and Non-Impact)',
    explanation:
      'Printers produce permanent hard-copy output from digital documents and are grouped into Impact and Non-Impact types.\n\n1. Impact Printers:\nForm characters by mechanically striking metal pins or character hammers against an inked ribbon onto paper.\n• Examples: Dot-Matrix Printer (9 or 24 pins form dot patterns), Daisy-Wheel Printer.\n• Characteristics: Noisy and slower (measured in CPS), but low running cost and able to print multi-part carbon copies.\n\n2. Non-Impact Printers:\nForm text and graphics without physical contact with the paper.\n• Inkjet Printer: Sprays microscopic liquid ink droplets through tiny nozzles onto paper.\n• Laser Printer: Uses a laser beam to draw an electrostatic image on a rotating drum, attracts dry toner powder, and fuses it onto paper with heat.\n• Characteristics: Quiet, fast (measured in PPM), and high print quality (measured in DPI).',
    keyPoints: [
      'Impact: Dot-Matrix (pins strike ribbon), noisy, supports carbon copies.',
      'Non-Impact: Inkjet (liquid droplets) and Laser (electrostatic toner + fuser), quiet and high DPI.',
      'Speed is measured in CPS (characters/sec) or PPM (pages/min); quality in DPI (dots/inch).',
    ],
    analogy:
      'An impact printer stamps letters onto paper like a typewriter, while a non-impact printer sprays ink or toner quietly without touching the paper.',
  },
  {
    id: 'parallel-serial-interfaces',
    sectionId: 'section-d',
    order: 31,
    title: 'Parallel and Serial Interfaces',
    explanation:
      'Digital systems exchange data with peripherals and other computers using either Parallel or Serial interfaces.\n\n1. Parallel Interface:\nTransfers an entire group of bits (e.g., 8 or 16 bits) simultaneously over separate parallel wires in one clock cycle.\n• Advantage: High throughput over very short distances (such as internal CPU buses and legacy LPT printer ports).\n• Limitation: Expensive bulky cables, crosstalk, and clock skew limit cable length.\n\n2. Serial Interface:\nTransfers data sequentially, one bit at a time, over a single data line or twisted pair.\n• Asynchronous Serial (e.g., UART, RS-232): No shared clock line; uses Start and Stop bits to frame each byte.\n• Synchronous Serial (e.g., SPI, I2C, USB): Shares a clock signal or embeds clock timing for high-speed long-distance communication with fewer pins and lower cost.',
    keyPoints: [
      'Parallel: n wires, simultaneous bits, short distance (internal buses, older LPT printers).',
      'Serial: 1 data line, bit-by-bit, long distance, lower cost (USB, RS-232, Ethernet).',
      'Serial modes: Asynchronous (start/stop bits, e.g., UART) vs Synchronous (shared clock line, e.g., SPI).',
    ],
    analogy:
      'Parallel transfer is like 8 friends walking side by side through a wide gate, while serial transfer is like walking single file through a narrow door.',
    diagramIds: ['parallel-serial'],
  },
];
