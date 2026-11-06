export const ELECTRONICS_EXAM_META = {
  id: 'fundamentals-of-electronics' as const,
  title: 'Fundamentals of Electronics',
  courseCode: 'ELE1091',
  programme: 'MCA (Five Year Integrated Programme) · Semester-I',
  totalTopics: 31,
  totalSections: 4,
};

export const ELECTRONICS_SECTIONS = [
  {
    id: 'section-a' as const,
    label: 'Section A',
    title: 'Electronics Basics',
    description:
      'Semiconductor devices (PN diode, Zener, LED, BJT, FET, MOSFET), analog/digital signals, sampling theorem, number systems, arithmetic, and character codes.',
  },
  {
    id: 'section-b' as const,
    label: 'Section B',
    title: 'Logic Gates & Boolean Algebra',
    description:
      'Logic gates, universal gates, Boolean algebra laws, De Morgan’s theorems, and Karnaugh Map (K-Map) minimization.',
  },
  {
    id: 'section-c' as const,
    label: 'Section C',
    title: 'Digital Circuits',
    description:
      'Flip-flops (SR, JK, D, T), edge triggering, shift registers, counters, adders, subtractors, multiplexers, demultiplexers, encoders, and decoders.',
  },
  {
    id: 'section-d' as const,
    label: 'Section D',
    title: 'Advanced Digital Electronics',
    description:
      'ADC & DAC circuits, logic families and IC parameters, memory types, input/output devices, 7-segment displays, CRT, printers, and parallel/serial interfaces.',
  },
];
