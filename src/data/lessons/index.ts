import type { TopicLessonContent } from '../../types/syllabus';
import { SECTION_A_LESSONS } from './sectionA';
import { SECTION_B1_LESSONS } from './sectionB1';
import { SECTION_B2_LESSONS } from './sectionB2';
import { SECTION_C_LESSONS } from './sectionC';
import { SECTION_D_LESSONS } from './sectionD';

export const LESSONS: Record<string, TopicLessonContent> = {
  ...SECTION_A_LESSONS,
  ...SECTION_B1_LESSONS,
  ...SECTION_B2_LESSONS,
  ...SECTION_C_LESSONS,
  ...SECTION_D_LESSONS,
};
