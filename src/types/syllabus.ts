export type ReadingUnitId = 'unit-1' | 'unit-2';

export interface ReadingQuestion {
  question: string;
  options?: string[];
  answer: string;
}

export interface AcademicReading {
  id: string;
  unitId: ReadingUnitId;
  orderInUnit: number;
  globalOrder: number;
  label: string;
  title: string;
  /** Part A: Complete reading or study excerpt + copyright note where applicable */
  isFullOriginalText: boolean;
  sourceNote?: string;
  paragraphs: string[];
  /** Part B: Questions given in the textbook (Main Idea Check & A Closer Look) */
  textbookQuestions: ReadingQuestion[];
  /** Part C: Additional exam-relevant questions (PYQ patterns) */
  additionalQuestions: ReadingQuestion[];
  /** Part D: Concise reading summary */
  summary: string;
}

export interface VocabularyWord {
  id: string;
  word: string;
  meaning: string;
  analogy: string;
  source: 'The Written Word' | 'Making Connections (Unit 1)' | 'Making Connections (Unit 2)';
  isHighFrequency?: boolean;
}

export interface ModelDocument {
  title: string;
  prompt?: string;
  content: string;
}

export interface SolvedPYQ {
  year: string;
  question: string;
  answer: string;
}
