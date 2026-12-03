import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { ENGLISH_TOPICS, getTopicsBySection } from '../data/syllabus';
import type { SectionId } from '../types/syllabus';

const STORAGE_KEY = 'sem1_exam_prep_progress_v1';

interface ProgressStats {
  completed: number;
  total: number;
  percentage: number;
}

interface ProgressContextValue {
  completedTopicIds: string[];
  isTopicCompleted: (topicId: string) => boolean;
  toggleTopicCompletion: (topicId: string) => void;
  setTopicCompletion: (topicId: string, completed: boolean) => void;
  resetProgress: () => void;
  overallProgress: ProgressStats;
  getSectionProgress: (sectionId: SectionId) => ProgressStats;
  nextIncompleteTopicId: string;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

function loadStoredProgress(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validTopicIds = new Set(ENGLISH_TOPICS.map((t) => t.id));
    return parsed.filter(
      (id): id is string => typeof id === 'string' && validTopicIds.has(id)
    );
  } catch {
    return [];
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>(() =>
    loadStoredProgress()
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(completedTopicIds)
      );
    } catch {
      // Ignore storage errors gracefully
    }
  }, [completedTopicIds]);

  const completedSet = useMemo(
    () => new Set(completedTopicIds),
    [completedTopicIds]
  );

  const isTopicCompleted = useCallback(
    (topicId: string) => completedSet.has(topicId),
    [completedSet]
  );

  const setTopicCompletion = useCallback(
    (topicId: string, completed: boolean) => {
      setCompletedTopicIds((prev) => {
        const exists = prev.includes(topicId);
        if (completed && !exists) return [...prev, topicId];
        if (!completed && exists) return prev.filter((id) => id !== topicId);
        return prev;
      });
    },
    []
  );

  const toggleTopicCompletion = useCallback((topicId: string) => {
    setCompletedTopicIds((prev) =>
      prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId]
    );
  }, []);

  const resetProgress = useCallback(() => {
    setCompletedTopicIds([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const overallProgress = useMemo<ProgressStats>(() => {
    const total = ENGLISH_TOPICS.length;
    const completed = completedTopicIds.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percentage };
  }, [completedTopicIds]);

  const getSectionProgress = useCallback(
    (sectionId: SectionId): ProgressStats => {
      const sectionTopics = getTopicsBySection(sectionId);
      const total = sectionTopics.length;
      const completed = sectionTopics.filter((t) =>
        completedSet.has(t.id)
      ).length;
      const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
      return { completed, total, percentage };
    },
    [completedSet]
  );

  const nextIncompleteTopicId = useMemo(() => {
    const firstIncomplete = ENGLISH_TOPICS.find((t) => !completedSet.has(t.id));
    return firstIncomplete ? firstIncomplete.id : ENGLISH_TOPICS[0].id;
  }, [completedSet]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      completedTopicIds,
      isTopicCompleted,
      toggleTopicCompletion,
      setTopicCompletion,
      resetProgress,
      overallProgress,
      getSectionProgress,
      nextIncompleteTopicId,
    }),
    [
      completedTopicIds,
      isTopicCompleted,
      toggleTopicCompletion,
      setTopicCompletion,
      resetProgress,
      overallProgress,
      getSectionProgress,
      nextIncompleteTopicId,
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
