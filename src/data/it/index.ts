import type { ITSectionId, ITTopic } from '../../types/syllabus';
import { IT_SECTION_A_TOPICS } from './sectionA';
import { IT_SECTION_B_TOPICS } from './sectionB';
import { IT_SECTION_C_TOPICS } from './sectionC';
import { IT_SECTION_D_TOPICS } from './sectionD';

export const IT_TOPICS: ITTopic[] = [
  ...IT_SECTION_A_TOPICS,
  ...IT_SECTION_B_TOPICS,
  ...IT_SECTION_C_TOPICS,
  ...IT_SECTION_D_TOPICS,
];

export function getITTopicsBySection(sectionId: ITSectionId): ITTopic[] {
  return IT_TOPICS.filter((t) => t.sectionId === sectionId);
}

export function getITTopicById(topicId: string): ITTopic | undefined {
  return IT_TOPICS.find((t) => t.id === topicId);
}
