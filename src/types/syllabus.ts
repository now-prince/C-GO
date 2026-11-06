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

export type ElectronicsSectionId =
  | 'section-a'
  | 'section-b'
  | 'section-c'
  | 'section-d';

export type ElectronicsDiagramId =
  | 'pn-diode-vi'
  | 'zener-diode'
  | 'led-circuit'
  | 'bjt-types'
  | 'fet-mosfet'
  | 'analog-digital'
  | 'sampling-theorem'
  | 'logic-gates-basic'
  | 'logic-gates-universal-xor'
  | 'universal-nand-nor'
  | 'kmap-2-3-4'
  | 'flip-flop-sr'
  | 'flip-flop-jk-d-t'
  | 'shift-registers'
  | 'counters-ripple-sync'
  | 'half-full-adder'
  | 'half-full-subtractor'
  | 'mux-demux'
  | 'encoder-decoder'
  | 'dac-weighted-r2r'
  | 'adc-flash-sar'
  | 'memory-hierarchy'
  | '7-segment-mux'
  | 'crt-display'
  | 'parallel-serial';

export interface ElectronicsNumericalExample {
  question: string;
  formula?: string;
  steps: string[];
  answer: string;
}

export interface ElectronicsTopicQuestion {
  question: string;
  answer: string;
}

export interface ElectronicsTopic {
  id: string;
  sectionId: ElectronicsSectionId;
  order: number;
  title: string;
  explanation: string;
  keyPoints?: string[];
  analogy: string;
  diagramIds?: ElectronicsDiagramId[];
  numericalExamples?: ElectronicsNumericalExample[];
  extraQuestions?: ElectronicsTopicQuestion[];
}

export interface NumericalPracticeQuestion {
  id: string;
  question: string;
  formula?: string;
  steps: string[];
  answer: string;
}

export interface NumericalPracticeCategory {
  id: string;
  sectionLabel: string;
  title: string;
  topicId: string;
  questions: NumericalPracticeQuestion[];
}

export interface ElectronicsPYQItem {
  number: string;
  question: string;
  marks?: number;
  solution: string[];
  diagramId?: ElectronicsDiagramId;
}

export interface ElectronicsPYQSection {
  title: string;
  note?: string;
  items: ElectronicsPYQItem[];
}

export interface ElectronicsPYQPaper {
  id: string;
  title: string;
  subtitle: string;
  instructions: string;
  sections: ElectronicsPYQSection[];
}
