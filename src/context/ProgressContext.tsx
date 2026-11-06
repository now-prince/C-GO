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
import {
  ELECTRONICS_TOPICS,
  getElectronicsTopicsBySection,
} from '../data/electronics';
import type { ElectronicsSectionId, ReadingUnitId } from '../types/syllabus';

const STORAGE_KEY = 'sem1_english_readings_progress_v2';
const ELECTRONICS_STORAGE_KEY = 'sem1_electronics_progress_v1';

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
  completedElectronicsIds: string[];
  isElectronicsTopicCompleted: (topicId: string) => boolean;
  toggleElectronicsTopicCompletion: (topicId: string) => void;
  electronicsProgress: ProgressStats;
  getElectronicsSectionProgress: (sectionId: ElectronicsSectionId) => ProgressStats;
  nextIncompleteElectronicsTopicId: string;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

function loadStoredProgress(key: string, validIds: Set<string>): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (id): id is string => typeof id === 'string' && validIds.has(id)
    );
  } catch {
    return [];
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completedReadingIds, setCompletedReadingIds] = useState<string[]>(() =>
    loadStoredProgress(STORAGE_KEY, new Set(ACADEMIC_READINGS.map((r) => r.id)))
  );
  const [completedElectronicsIds, setCompletedElectronicsIds] = useState<
    string[]
  >(() =>
    loadStoredProgress(
      ELECTRONICS_STORAGE_KEY,
      new Set(ELECTRONICS_TOPICS.map((t) => t.id))
    )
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

  useEffect(() => {
    try {
      window.localStorage.setItem(
        ELECTRONICS_STORAGE_KEY,
        JSON.stringify(completedElectronicsIds)
      );
    } catch {
      // Ignore storage errors gracefully
    }
  }, [completedElectronicsIds]);

  const completedSet = useMemo(
    () => new Set(completedReadingIds),
    [completedReadingIds]
  );

  const completedElectronicsSet = useMemo(
    () => new Set(completedElectronicsIds),
    [completedElectronicsIds]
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

  const isElectronicsTopicCompleted = useCallback(
    (topicId: string) => completedElectronicsSet.has(topicId),
    [completedElectronicsSet]
  );

  const toggleElectronicsTopicCompletion = useCallback((topicId: string) => {
    setCompletedElectronicsIds((prev) =>
      prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId]
    );
  }, []);

  const resetProgress = useCallback(() => {
    setCompletedReadingIds([]);
    setCompletedElectronicsIds([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(ELECTRONICS_STORAGE_KEY);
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

  const electronicsProgress = useMemo<ProgressStats>(() => {
    const total = ELECTRONICS_TOPICS.length;
    const completed = completedElectronicsIds.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percentage };
  }, [completedElectronicsIds]);

  const getElectronicsSectionProgress = useCallback(
    (sectionId: ElectronicsSectionId): ProgressStats => {
      const sectionTopics = getElectronicsTopicsBySection(sectionId);
      const total = sectionTopics.length;
      const completed = sectionTopics.filter((t) =>
        completedElectronicsSet.has(t.id)
      ).length;
      const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
      return { completed, total, percentage };
    },
    [completedElectronicsSet]
  );

  const nextIncompleteElectronicsTopicId = useMemo(() => {
    const firstIncomplete = ELECTRONICS_TOPICS.find(
      (t) => !completedElectronicsSet.has(t.id)
    );
    return firstIncomplete ? firstIncomplete.id : ELECTRONICS_TOPICS[0].id;
  }, [completedElectronicsSet]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      completedReadingIds,
      isReadingCompleted,
      toggleReadingCompletion,
      resetProgress,
      overallProgress,
      getUnitProgress,
      nextIncompleteReadingId,
      completedElectronicsIds,
      isElectronicsTopicCompleted,
      toggleElectronicsTopicCompletion,
      electronicsProgress,
      getElectronicsSectionProgress,
      nextIncompleteElectronicsTopicId,
    }),
    [
      completedReadingIds,
      isReadingCompleted,
      toggleReadingCompletion,
      resetProgress,
      overallProgress,
      getUnitProgress,
      nextIncompleteReadingId,
      completedElectronicsIds,
      isElectronicsTopicCompleted,
      toggleElectronicsTopicCompletion,
      electronicsProgress,
      getElectronicsSectionProgress,
      nextIncompleteElectronicsTopicId,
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
