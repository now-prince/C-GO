import type { ElectronicsTopic } from '../../types/syllabus';

export const SECTION_D_TOPICS: ElectronicsTopic[] = [
  {
    id: 'dac',
    sectionId: 'section-d',
    order: 22,
    title: 'Digital-to-Analog Converters (DAC)',
    explanation:
      'A DAC converts an n-bit binary number into a proportional analog voltage or current so digital computers can drive real-world actuators like speakers and motors.\n\nTwo classic DAC designs are:\n1. Binary Weighted Resistor DAC: uses an op-amp summing amplifier with resistor values R, 2R, 4R, 8R… weighted by bit position. Simple, but requires very large, precise resistor ratios for high bit counts.\n2. R–2R Ladder DAC: uses only two resistor values (R and 2R) in a ladder network, making it easy to fabricate accurately inside ICs.',
    keyPoints: [
      'Step size / Voltage Resolution = V_FS / (2ⁿ - 1), where V_FS is full-scale voltage.',
      'Percentage Resolution = [1 / (2ⁿ - 1)] × 100%.',
      'R–2R Ladder is preferred over Weighted Resistor DAC because it needs only two resistor values.',
    ],
    analogy:
      'A DAC is like a set of calibrated weights (8g, 4g, 2g, 1g) placed on a balance scale—combining them produces any smooth total weight.',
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
    explanation:
      'An ADC converts a continuous analog voltage (such as sensor output) into an n-bit binary number through sampling, quantization, and encoding.\n\nTwo major ADC types are:\n1. Flash (Parallel) ADC: compares the input simultaneously against 2ⁿ - 1 reference voltages using parallel comparators and a priority encoder. It is the fastest ADC, though hardware grows exponentially with n.\n2. Successive Approximation Register (SAR) ADC: uses a binary search algorithm with an internal DAC and comparator, testing one bit per clock cycle from MSB to LSB (n clock cycles total).',
    keyPoints: [
      'Flash ADC: fastest (1 clock cycle), needs 2ⁿ - 1 comparators (e.g., 3-bit needs 7 comparators).',
      'SAR ADC: n clock cycles for n bits; offers the best balance of speed, cost, and resolution.',
      'Dual-Slope ADC: slower but highly noise-immune (used in digital multimeters).',
    ],
    analogy:
      'A Flash ADC is like checking someone’s height against 7 height marks all at once, while a SAR ADC is like guessing a number between 1 and 100 by repeatedly asking "higher or lower?"',
    diagramIds: ['adc-flash-sar'],
  },
  {
    id: 'logic-families',
    sectionId: 'section-d',
    order: 24,
    title: 'Logic Families and IC Parameters',
    explanation:
      'Digital ICs are grouped into logic families based on the transistors used inside them. The two dominant families are TTL (Transistor-Transistor Logic, built with BJTs, 5 V supply, fast) and CMOS (Complementary MOSFET, built with NMOS + PMOS pairs, extremely low static power consumption, wide 3 V–15 V range).\n\nKey IC performance parameters determine speed, power, and compatibility when connecting gates together.',
    keyPoints: [
      'Fan-out: maximum number of standard gate inputs one gate output can reliably drive.',
      'Propagation Delay (tpd): time taken for an output to respond after an input changes (in ns).',
      'Power Dissipation: average electrical power consumed by a gate (in mW or μW).',
      'Noise Margin: maximum unwanted noise voltage a gate can tolerate without misreading 0 or 1.',
      'Figure of Merit (Speed-Power Product) = Propagation Delay × Power Dissipation (smaller is better).',
    ],
    analogy:
      'Fan-out is like how many extension lamps you can plug into one wall socket before the voltage sags and dims them.',
  },
  {
    id: 'semiconductor-memory',
    sectionId: 'section-d',
    order: 25,
    title: 'Semiconductor Memory & Address Selection',
    explanation:
      'Semiconductor memory stores binary instructions and data in an array of storage cells organized into words. A memory chip with k address lines can uniquely address 2ᵏ memory locations.\n\nAddress Selection Logic uses an address decoder to activate exactly one word line corresponding to the binary address on the Address Bus, while Read/Write (R/W) and Chip Select (CS) lines control whether data flows in or out over the Data Bus. RAM (Random Access Memory) is volatile read/write memory—SRAM uses flip-flops (fast, cache) while DRAM uses tiny capacitors (dense, needs periodic refresh).',
    keyPoints: [
      'Memory capacity = 2ᵏ × m bits (k = address lines, m = data bus width).',
      'RAM is volatile (loses data when power turns off); ROM is non-volatile.',
      'SRAM (flip-flop cells): faster, costlier, no refresh needed; DRAM (capacitor cells): denser, cheaper, needs refresh.',
    ],
    analogy:
      'Address selection logic works like a hotel receptionist reading your room number (address) and unlocking only that specific door (word line).',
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
    explanation:
      'ROM (Read-Only Memory) is non-volatile memory that retains firmware and boot instructions even without power.\n\n• Masked ROM: permanently programmed by the manufacturer during fabrication.\n• PROM (Programmable ROM): bought blank and programmed once by blowing microscopic fuses with a PROM programmer (OTP).\n• EPROM (Erasable PROM): erased completely by exposing its quartz window to UV light for ~20 minutes, then reprogrammed.\n• EEPROM (Electrically Erasable PROM): erased and rewritten byte-by-byte electrically in-circuit (basis of Flash memory).',
    keyPoints: [
      'PROM: One-time programmable (fuse-link technology).',
      'EPROM: UV-light erasable (identifiable by transparent quartz window on the IC package).',
      'EEPROM / Flash: Electrically erasable and reprogrammable without removing from circuit.',
    ],
    analogy:
      'ROM is a printed book, PROM is filling out a form in permanent ink, EPROM is a whiteboard erased under a UV lamp, and EEPROM is a tablet where you edit single words anytime.',
  },
  {
    id: 'keyboard-interfacing',
    sectionId: 'section-d',
    order: 27,
    title: 'Input Devices and Keyboard Interfacing',
    explanation:
      'Input devices convert human actions into binary codes a computer understands. A keyboard arranges mechanical or membrane switches in a 2D row-and-column matrix to minimize I/O pins (e.g., an 8×8 matrix reads 64 keys using only 16 lines).\n\nA keyboard controller scans rows one by one and reads columns to detect a pressed key, applies debouncing (ignoring rapid mechanical contact bounce for ~10–20 ms), and outputs the corresponding ASCII scan code.',
    keyPoints: [
      'Matrix scanning reduces wiring from N pins to √N rows + √N columns.',
      'Key debounce eliminates false multiple triggers caused by spring bounce.',
      'Other common input devices: Mouse (optical/rotary encoder), Scanner (CCD/CIS), and Light Pen.',
    ],
    analogy:
      'A matrix keyboard is like a chessboard coordinate system—pressing a square connects one row and one column to reveal its exact address.',
  },
  {
    id: 'seven-segment-display',
    sectionId: 'section-d',
    order: 28,
    title: 'Multiplexed 7-Segment Display',
    explanation:
      'A 7-segment display contains seven bar-shaped LEDs labeled a through g (plus an optional decimal point dp) arranged in a figure-8 to show digits 0–9. In Common Cathode (CC), all cathodes tie to GND and a HIGH (1) lights a segment; in Common Anode (CA), all anodes tie to Vcc and a LOW (0) lights a segment.\n\nWhen driving multiple digits (such as a 4-digit clock), instead of using 28 separate wires, all digits share the same 7 segment lines (a–g) and are switched ON one digit at a time at >50 Hz. Human persistence of vision blends them into a steady display.',
    keyPoints: [
      'Driven by a BCD-to-7-Segment Decoder (e.g., IC 7447 for CA, 7448 for CC).',
      'Multiplexing saves microcontroller pins, hardware cost, and average current.',
    ],
    analogy:
      'A multiplexed display works like a sparkler spun quickly in the dark—even though only one spot glows at a time, your eye sees a complete, steady circle.',
    diagramIds: ['7-segment-mux'],
  },
  {
    id: 'crt-display',
    sectionId: 'section-d',
    order: 29,
    title: 'Cathode Ray Tube (CRT)',
    explanation:
      'A Cathode Ray Tube (CRT) is a vacuum-tube display device used in classic monitors and oscilloscopes. Inside the tube, a heated cathode inside an electron gun emits a focused beam of high-speed electrons.\n\nVertical and horizontal deflection plates (electrostatic in oscilloscopes, electromagnetic coils in TVs) steer the beam across a phosphor-coated inner screen, which glows visibly wherever the beam strikes.',
    keyPoints: [
      'Main parts: Electron gun (heater, cathode, control grid, focusing anode), deflection system, and phosphor screen.',
      'Raster scan sweeps line-by-line top to bottom; refresh rate prevents flicker.',
      'Replaced in modern systems by flat, low-power LCD/OLED panels.',
    ],
    analogy:
      'A CRT works like painting with a fast flashlight beam across glow-in-the-dark wallpaper so quickly that the entire picture stays lit.',
    diagramIds: ['crt-display'],
  },
  {
    id: 'printers',
    sectionId: 'section-d',
    order: 30,
    title: 'Printers (Impact and Non-Impact)',
    explanation:
      'Printers produce permanent hard-copy output from digital data and fall into two categories:\n\n1. Impact Printers (e.g., Dot-Matrix, Daisy-Wheel): strike an inked ribbon mechanically against paper. They are noisy and slower, but cheap per page and can print multi-part carbon copies.\n2. Non-Impact Printers (e.g., Inkjet, Laser): form characters without physical contact—Inkjet sprays microscopic ink droplets, while Laser uses a laser beam on a photosensitive drum and fuses toner powder with heat for fast, high-resolution prints.',
    keyPoints: [
      'Impact: Dot-Matrix (pins strike ribbon), noisy, supports carbon copies.',
      'Non-Impact: Inkjet (liquid droplets) and Laser (electrostatic toner + fuser), quiet and high DPI.',
      'Speed is measured in CPS (characters/sec) or PPM (pages/min); quality in DPI (dots/inch).',
    ],
    analogy:
      'An impact printer is like a typewriter hitting ribbon onto paper, whereas a laser printer is like a photocopier baking dry ink onto the page.',
  },
  {
    id: 'parallel-serial-interfaces',
    sectionId: 'section-d',
    order: 31,
    title: 'Parallel and Serial Interfaces',
    explanation:
      'Digital devices communicate over either a parallel or serial interface. A Parallel interface sends multiple bits (e.g., 8 or 16 bits) simultaneously over separate wires, offering high speed over short distances (such as internal CPU buses), but suffers from skew and crosstalk over long cables.\n\nA Serial interface sends data one bit after another over a single wire pair (e.g., USB, RS-232, UART, SPI, I2C). Serial links require fewer pins, cost less, avoid clock skew, and reliably reach much longer distances at high clock speeds.',
    keyPoints: [
      'Parallel: n wires, simultaneous bits, short distance (internal buses, older LPT printers).',
      'Serial: 1 data line, bit-by-bit, long distance, lower cost (USB, RS-232, Ethernet).',
      'Serial modes: Asynchronous (start/stop bits, e.g., UART) vs Synchronous (shared clock line, e.g., SPI).',
    ],
    analogy:
      'Parallel communication is an 8-lane highway where 8 cars arrive side-by-side over a short bridge, while serial is a fast single-lane bullet train track built for long cross-country trips.',
    diagramIds: ['parallel-serial'],
  },
];
