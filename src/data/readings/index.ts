import type { AcademicReading, ReadingUnitId } from '../../types/syllabus';
import { UNIT_1_READINGS } from './unit1';
import { UNIT_2_READINGS } from './unit2';

export const ACADEMIC_READINGS: AcademicReading[] = [
  ...UNIT_1_READINGS,
  ...UNIT_2_READINGS,
];

export function getReadingById(id: string): AcademicReading | undefined {
  return ACADEMIC_READINGS.find((r) => r.id === id);
}

export function getReadingsByUnit(unitId: ReadingUnitId): AcademicReading[] {
  return ACADEMIC_READINGS.filter((r) => r.unitId === unitId).sort(
    (a, b) => a.orderInUnit - b.orderInUnit
  );
}

export function getAdjacentReadings(id: string): {
  previous: AcademicReading | null;
  next: AcademicReading | null;
} {
  const index = ACADEMIC_READINGS.findIndex((r) => r.id === id);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? ACADEMIC_READINGS[index - 1] : null,
    next: index < ACADEMIC_READINGS.length - 1 ? ACADEMIC_READINGS[index + 1] : null,
  };
}

