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
  isImportant?: boolean;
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

export interface ElectronicsDifference {
  id: string;
  title: string;
  columns: string[];
  rows: string[][];
  diagramId?: ElectronicsDiagramId;
}
