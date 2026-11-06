import type { ElectronicsSectionId, ElectronicsTopic } from '../../types/syllabus';
import { SECTION_A_TOPICS } from './sectionA';
import { SECTION_B_TOPICS } from './sectionB';
import { SECTION_C_TOPICS } from './sectionC';
import { SECTION_D_TOPICS } from './sectionD';

export const ELECTRONICS_TOPICS: ElectronicsTopic[] = [
  ...SECTION_A_TOPICS,
  ...SECTION_B_TOPICS,
  ...SECTION_C_TOPICS,
  ...SECTION_D_TOPICS,
];

export function getElectronicsTopicsBySection(
  sectionId: ElectronicsSectionId
): ElectronicsTopic[] {
  return ELECTRONICS_TOPICS.filter((t) => t.sectionId === sectionId);
}

export function getElectronicsTopicById(
  topicId: string
): ElectronicsTopic | undefined {
  return ELECTRONICS_TOPICS.find((t) => t.id === topicId);
}
