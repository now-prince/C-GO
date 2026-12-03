import type { SectionId, SectionMeta, TopicRecord } from '../types/syllabus';
import { LESSONS } from './lessons';

export const ENGLISH_EXAM_META = {
  id: 'communicative-english' as const,
  title: 'Communicative English-I',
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

export const ENGLISH_SECTIONS: SectionMeta[] = [
  {
    id: 'section-a',
    code: 'A',
    title: 'Vocabulary',
    referenceText: 'The Written Word by Vandana R. Singh',
    description:
      'High-frequency word list, meanings in context, and correct usage of commonly used words and phrases.',
    order: 1,
  },
  {
    id: 'section-b',
    code: 'B',
    title: 'Letter and Report Writing',
    referenceText: 'The Written Word by Vandana R. Singh',
    description:
      'Formal letter format and model letters, report writing format and models, plus supplementary PYQ formats.',
    order: 2,
  },
  {
    id: 'section-c',
    code: 'C',
    title: 'Academic Reading',
    referenceText: 'Making Connections (2nd Ed.) — Section 1',
    description:
      'Reading tactics, purposes of reading, continuing ideas, cause and effect, passive voice, and Section 1 comprehension.',
    order: 3,
  },
  {
    id: 'section-d',
    code: 'D',
    title: 'Advanced Academic Reading',
    referenceText: 'Making Connections (2nd Ed.) — Section 2',
    description:
      'Finding main ideas (EHFT strategy), inferences, author’s tone/purpose, paragraph prediction, and Section 2 practice.',
    order: 4,
  },
];

const RAW_ENGLISH_TOPICS: Omit<TopicRecord, 'isContentReady' | 'content'>[] = [
  // SECTION A — Vocabulary
  {
    id: 'eng-a1-word-list',
    examId: 'communicative-english',
    sectionId: 'section-a',
    orderInSection: 1,
    globalOrder: 1,
    title: 'High-Frequency Word List',
    shortDescription:
      'Essential words from Chapter 2 (The Written Word) with simple meanings, usage, and examples.',
  },
  {
    id: 'eng-a2-correct-usage',
    examId: 'communicative-english',
    sectionId: 'section-a',
    orderInSection: 2,
    globalOrder: 2,
    title: 'Correct Usage of Commonly Used Words and Phrases',
    shortDescription:
      'Common errors, redundant phrases, and exact prepositions (Use These vs Avoid These).',
  },

  // SECTION B — Letter and Report Writing
  {
    id: 'eng-b1-formal-letters',
    examId: 'communicative-english',
    sectionId: 'section-b',
    orderInSection: 1,
    globalOrder: 3,
    title: 'Formal Letter Writing',
    shortDescription:
      'Exact formal letter format, part-by-part guide, and model letters (library order, editor, complaint).',
  },
  {
    id: 'eng-b2-report-writing',
    examId: 'communicative-english',
    sectionId: 'section-b',
    orderInSection: 2,
    globalOrder: 4,
    title: 'Report Writing',
    shortDescription:
      'Informative & analytical reports, rules, 5-part format, and exam-ready model reports.',
  },
  {
    id: 'eng-b3-effective-writing-supplementary',
    examId: 'communicative-english',
    sectionId: 'section-b',
    orderInSection: 3,
    globalOrder: 5,
    title: 'Effective Writing & Supplementary PYQ Formats',
    shortDescription:
      'Guidelines for effective writing (PYQ) plus clearly labelled supplementary Notice & Resume formats.',
    isSupplementary: true,
  },

  // SECTION C — Academic Reading (Section 1)
  {
    id: 'eng-c1-reading-skills-purposes',
    examId: 'communicative-english',
    sectionId: 'section-c',
    orderInSection: 1,
    globalOrder: 6,
    title: 'Reading Skills, Meaning & Purposes of Reading',
    shortDescription:
      'Tactics to enhance reading (skim, scan, preview), reading for meaning, and purposes of reading.',
  },
  {
    id: 'eng-c2-continuing-ideas',
    examId: 'communicative-english',
    sectionId: 'section-c',
    orderInSection: 2,
    globalOrder: 7,
    title: 'Skills & Strategies 1: Continuing Ideas',
    shortDescription:
      'Tracking reference markers (this, these, such) and summary nouns across sentences.',
  },
  {
    id: 'eng-c3-cause-and-effect',
    examId: 'communicative-english',
    sectionId: 'section-c',
    orderInSection: 3,
    globalOrder: 8,
    title: 'Skills & Strategies 2: Cause and Effect',
    shortDescription:
      'Spotting cause-and-effect markers (because of, due to, resulted in) and causal chains.',
  },
  {
    id: 'eng-c4-passive-voice-comprehension',
    examId: 'communicative-english',
    sectionId: 'section-c',
    orderInSection: 4,
    globalOrder: 9,
    title: 'Skills & Strategies 3: Passive Voice & Practice Passage',
    shortDescription:
      'Recognising passive structures in academic texts plus Section 1 comprehension practice.',
  },

  // SECTION D — Advanced Academic Reading (Section 2)
  {
    id: 'eng-d1-main-ideas-ehft',
    examId: 'communicative-english',
    sectionId: 'section-d',
    orderInSection: 1,
    globalOrder: 10,
    title: 'Skills & Strategies 4: Main Ideas (EHFT Strategy)',
    shortDescription:
      'Early Hypothesis Formation & Testing, pivot words (however/although), and rejecting distractors.',
  },
  {
    id: 'eng-d2-inferences-tone-purpose',
    examId: 'communicative-english',
    sectionId: 'section-d',
    orderInSection: 2,
    globalOrder: 11,
    title: 'Inferences, Implied Meaning & Paragraph Prediction',
    shortDescription:
      'Drawing logical inferences, reading author’s tone/purpose, and predicting preceding paragraphs.',
  },
  {
    id: 'eng-d3-complex-passage-practice',
    examId: 'communicative-english',
    sectionId: 'section-d',
    orderInSection: 3,
    globalOrder: 12,
    title: 'Section 2 Advanced Reading Comprehension Practice',
    shortDescription:
      'Multi-paragraph practice passage with main-idea matching, context vocabulary, and inferences.',
  },
];

export const ENGLISH_TOPICS: TopicRecord[] = RAW_ENGLISH_TOPICS.map((topic) => {
  const lessonContent = LESSONS[topic.id];
  return {
    ...topic,
    isContentReady: Boolean(lessonContent),
    content: lessonContent,
  };
});

export function getSectionById(sectionId: string): SectionMeta | undefined {
  return ENGLISH_SECTIONS.find((section) => section.id === sectionId);
}

export function getTopicsBySection(sectionId: SectionId): TopicRecord[] {
  return ENGLISH_TOPICS.filter((topic) => topic.sectionId === sectionId).sort(
    (a, b) => a.orderInSection - b.orderInSection
  );
}

export function getTopicById(topicId: string): TopicRecord | undefined {
  return ENGLISH_TOPICS.find((topic) => topic.id === topicId);
}

export function getAdjacentTopics(topicId: string): {
  previous: TopicRecord | null;
  next: TopicRecord | null;
} {
  const index = ENGLISH_TOPICS.findIndex((topic) => topic.id === topicId);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? ENGLISH_TOPICS[index - 1] : null,
    next: index < ENGLISH_TOPICS.length - 1 ? ENGLISH_TOPICS[index + 1] : null,
  };
}
