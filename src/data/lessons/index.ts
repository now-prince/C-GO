import type { TopicLessonContent } from '../../types/syllabus';
import { SECTION_A_LESSONS } from './sectionA';
import { SECTION_B_LESSONS } from './sectionB';
import { SECTION_C_LESSONS } from './sectionC';
import { SECTION_D_LESSONS } from './sectionD';

export const LESSONS: Record<string, TopicLessonContent> = {
  ...SECTION_A_LESSONS,
  ...SECTION_B_LESSONS,
  ...SECTION_C_LESSONS,
  ...SECTION_D_LESSONS,
};
