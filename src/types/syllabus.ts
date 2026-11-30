export type SectionId = 'section-a' | 'section-b' | 'section-c' | 'section-d';

export interface SectionMeta {
  id: SectionId;
  code: 'A' | 'B' | 'C' | 'D';
  title: string;
  description: string;
  order: number;
}

export interface SubtopicConcept {
  title: string;
  explanation: string;
  points?: string[];
}

export interface SyntaxItem {
  label: string;
  syntax: string;
  notes?: string;
}

export interface CodeExample {
  title: string;
  problemStatement: string;
  code: string;
  expectedOutput: string;
  approach: string;
  lineExplanations: string[];
  edgeCases?: string[];
}

export interface DiagramBlock {
  title: string;
  caption?: string;
  /** Structured text/ASCII or SVG/HTML representation rendered safely */
  content: string;
}

export interface QuestionAnswer {
  id: string;
  question: string;
  category:
    | 'Definition'
    | 'Conceptual'
    | 'Difference'
    | 'Syntax'
    | 'Output'
    | 'Programming';
  answer: string;
  codeSnippet?: string;
  expectedOutput?: string;
}

export interface RevisionNotes {
  summaryPoints: string[];
  keySyntax?: string[];
  importantDistinctions?: string[];
  examTips?: string[];
}

export interface TopicLessonContent {
  introduction: string;
  simpleExplanation: string;
  examDefinition: string;
  detailedExplanation: string[];
  subtopics: SubtopicConcept[];
  syntax?: SyntaxItem[];
  diagrams?: DiagramBlock[];
  examples?: CodeExample[];
  questions: QuestionAnswer[];
  revision: RevisionNotes;
}

export interface TopicRecord {
  id: string;
  sectionId: SectionId;
  orderInSection: number;
  globalOrder: number;
  title: string;
  shortDescription: string;
  isProgrammingTopic: boolean;
  /** True once Phase 2 educational content has been authored for this topic */
  isContentReady: boolean;
  content?: TopicLessonContent;
}
