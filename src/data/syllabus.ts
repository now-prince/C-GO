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
  programme: 'MCA (Five Year Integrated Programme) · Semester-I',
};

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
