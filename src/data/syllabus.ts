export const ENGLISH_EXAM_META = {
  id: 'communicative-english' as const,
  title: 'Communicative English',
  courseCode: 'ENL1001',
  programme: 'MCA (Five Year Integrated Programme) · Semester-I',
  totalMarks: 100,
  duration: '3 Hours',
  paperPattern:
    'Eight questions of equal marks are set (two from each of the four sections). Attempt five questions in total: at least one from each section, and the fifth from any section.',
};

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

export const READING_UNITS = [
  {
    id: 'unit-1' as const,
    title: 'Section 1 (Unit 1): World Health in the Twenty-first Century',
    reference: 'Making Connections (2nd Ed.) — Unit 1, pp. 1–56',
  },
  {
    id: 'unit-2' as const,
    title: 'Section 2 (Unit 2): Living in a Multicultural Society',
    reference: 'Making Connections (2nd Ed.) — Unit 2, pp. 57–110',
  },
];
