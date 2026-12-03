export type ExamId = 'communicative-english' | 'fundamentals-of-electronics';

export type SectionId = 'section-a' | 'section-b' | 'section-c' | 'section-d';

export interface SectionMeta {
  id: SectionId;
  code: 'A' | 'B' | 'C' | 'D';
  title: string;
  referenceText: string;
  description: string;
  order: number;
}

export interface VocabularyEntry {
  word: string;
  partOfSpeech: string;
  meaning: string;
  usage: string;
  example: string;
  commonMistake?: string;
}

export interface UsagePair {
  useThis: string;
  avoidThis: string;
  note?: string;
}

export interface LessonExample {
  title: string;
  prompt?: string;
  content: string;
  note?: string;
}

export interface PassageMCQ {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PassageShortQA {
  question: string;
  answer: string;
}

export interface ReadingPassage {
  title: string;
  label: string;
  passage: string[];
  mcqs?: PassageMCQ[];
  shortQuestions?: PassageShortQA[];
}

export interface QuestionAnswer {
  id: string;
  question: string;
  category:
    | 'Definition'
    | 'Short Answer'
    | 'Descriptive'
    | 'Vocabulary'
    | 'Usage'
    | 'Reading MCQ'
    | 'Letter Writing'
    | 'Report Writing';
  /** Concise, exam-ready answer; ends with "Remember with an analogy: ..." */
  answer: string;
}

export interface RevisionNotes {
  summaryPoints: string[];
  keyFormats?: string[];
  examTips?: string[];
}

export interface TopicLessonContent {
  whatItMeans: string;
  importantPoints: string[];
  examReadyAnswer?: string;
  vocabularyItems?: VocabularyEntry[];
  usagePairs?: UsagePair[];
  formatTemplate?: {
    title: string;
    template: string;
    parts?: string[];
  };
  examples?: LessonExample[];
  readingPassages?: ReadingPassage[];
  questions: QuestionAnswer[];
  revision: RevisionNotes;
}

export interface TopicRecord {
  id: string;
  examId: ExamId;
  sectionId: SectionId;
  orderInSection: number;
  globalOrder: number;
  title: string;
  shortDescription: string;
  isSupplementary?: boolean;
  isContentReady: boolean;
  content?: TopicLessonContent;
}
