export type ITSectionId =
  | 'section-a'
  | 'section-b'
  | 'section-c'
  | 'section-d';

export interface ITSubtopic {
  title: string;
  explanation: string;
  points?: string[];
}

export interface ITClassification {
  name: string;
  description: string;
}

export interface ITFormula {
  label: string;
  expression: string;
  note?: string;
}

export interface ITTableSpec {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ITQuestionAnswerItem {
  id: string;
  question: string;
  marks?: string;
  answer: string[];
}

export interface ITTopicQuestions {
  topicId: string;
  topicOrder: number;
  topicTitle: string;
  sectionId: ITSectionId;
  questions: ITQuestionAnswerItem[];
}

export interface ITResourceMapping {
  primarySources: (
    | 'Fundamentals of Computers (Balagurusamy)'
    | 'Introduction to Computers (Peter Norton, 6th Ed.)'
    | 'External Educational Reference (Gap Fill)'
  )[];
  relevantChaptersAndPages: string[];
  internalSubtopics: string[];
  diagramsOrTablesAvailable: boolean;
  diagramTableNotes?: string;
  needsExternalResearch: boolean;
  externalResearchScope?: string;
}

export interface ITTopic {
  id: string;
  sectionId: ITSectionId;
  order: number;
  orderInSection: number;
  title: string;
  contentStatus: 'scaffolded' | 'populated';
  definition?: string;
  explanation?: string;
  internalSubtopics?: ITSubtopic[];
  workingPrinciple?: string;
  classificationsOrTypes?: ITClassification[];
  characteristicsOrFunctions?: string[];
  applications?: string[];
  formulas?: ITFormula[];
  tables?: ITTableSpec[];
  diagramIds?: string[];
  analogy?: string;
  examples?: string[];
  resourceMapping: ITResourceMapping;
}
