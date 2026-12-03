import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { ACADEMIC_READINGS, getReadingsByUnit } from '../data/readings';
import type { ReadingUnitId } from '../types/syllabus';

const STORAGE_KEY = 'sem1_english_readings_progress_v2';

interface ProgressStats {
  completed: number;
  total: number;
  percentage: number;
}

interface ProgressContextValue {
  completedReadingIds: string[];
  isReadingCompleted: (readingId: string) => boolean;
  toggleReadingCompletion: (readingId: string) => void;
  resetProgress: () => void;
  overallProgress: ProgressStats;
  getUnitProgress: (unitId: ReadingUnitId) => ProgressStats;
  nextIncompleteReadingId: string;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

function loadStoredProgress(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(ACADEMIC_READINGS.map((r) => r.id));
    return parsed.filter(
      (id): id is string => typeof id === 'string' && validIds.has(id)
    );
  } catch {
    return [];
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completedReadingIds, setCompletedReadingIds] = useState<string[]>(() =>
    loadStoredProgress()
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(completedReadingIds)
      );
    } catch {
      // Ignore storage errors gracefully
    }
  }, [completedReadingIds]);

  const completedSet = useMemo(
    () => new Set(completedReadingIds),
    [completedReadingIds]
  );

  const isReadingCompleted = useCallback(
    (readingId: string) => completedSet.has(readingId),
    [completedSet]
  );

  const toggleReadingCompletion = useCallback((readingId: string) => {
    setCompletedReadingIds((prev) =>
      prev.includes(readingId)
        ? prev.filter((id) => id !== readingId)
        : [...prev, readingId]
    );
  }, []);

  const resetProgress = useCallback(() => {
    setCompletedReadingIds([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const overallProgress = useMemo<ProgressStats>(() => {
    const total = ACADEMIC_READINGS.length;
    const completed = completedReadingIds.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percentage };
  }, [completedReadingIds]);

  const getUnitProgress = useCallback(
    (unitId: ReadingUnitId): ProgressStats => {
      const unitReadings = getReadingsByUnit(unitId);
      const total = unitReadings.length;
      const completed = unitReadings.filter((r) =>
        completedSet.has(r.id)
      ).length;
      const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
      return { completed, total, percentage };
    },
    [completedSet]
  );

  const nextIncompleteReadingId = useMemo(() => {
    const firstIncomplete = ACADEMIC_READINGS.find(
      (r) => !completedSet.has(r.id)
    );
    return firstIncomplete ? firstIncomplete.id : ACADEMIC_READINGS[0].id;
  }, [completedSet]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      completedReadingIds,
      isReadingCompleted,
      toggleReadingCompletion,
      resetProgress,
      overallProgress,
      getUnitProgress,
      nextIncompleteReadingId,
    }),
    [
      completedReadingIds,
      isReadingCompleted,
      toggleReadingCompletion,
      resetProgress,
      overallProgress,
      getUnitProgress,
      nextIncompleteReadingId,
    ]
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return ctx;
}
