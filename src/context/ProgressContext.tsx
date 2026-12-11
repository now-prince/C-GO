import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { IT_TOPICS, getITTopicsBySection } from '../data/it';
import type { ITSectionId } from '../types/syllabus';

const IT_STORAGE_KEY = 'sem1_it_progress_v1';
const LEGACY_ELECTRONICS_KEY = 'sem1_electronics_progress_v1';
const VALID_TOPIC_IDS = new Set(IT_TOPICS.map((t) => t.id));

interface ProgressStats {
  completed: number;
  total: number;
  percentage: number;
}

interface ProgressContextValue {
  completedITIds: string[];
  isITTopicCompleted: (topicId: string) => boolean;
  markITTopicCompleted: (topicId: string) => void;
  toggleITTopicCompletion: (topicId: string) => void;
  resetProgress: () => void;
  itProgress: ProgressStats;
  getITSectionProgress: (sectionId: ITSectionId) => ProgressStats;
  nextIncompleteITTopicId: string;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

function loadStoredProgress(): string[] {
  try {
    // Safely clear retired Electronics progress without touching unrelated storage
    window.localStorage.removeItem(LEGACY_ELECTRONICS_KEY);
    const raw = window.localStorage.getItem(IT_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const uniqueValid = new Set<string>();
    for (const id of parsed) {
      if (typeof id === 'string' && VALID_TOPIC_IDS.has(id)) {
        uniqueValid.add(id);
      }
    }
    return Array.from(uniqueValid);
  } catch {
    return [];
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completedITIds, setCompletedITIds] = useState<string[]>(() =>
    loadStoredProgress()
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        IT_STORAGE_KEY,
        JSON.stringify(completedITIds)
      );
    } catch {
      // Ignore storage errors gracefully
    }
  }, [completedITIds]);

  const completedITSet = useMemo(
    () => new Set(completedITIds),
    [completedITIds]
  );

  const isITTopicCompleted = useCallback(
    (topicId: string) => completedITSet.has(topicId),
    [completedITSet]
  );

  const markITTopicCompleted = useCallback((topicId: string) => {
    if (!VALID_TOPIC_IDS.has(topicId)) return;
    setCompletedITIds((prev) =>
      prev.includes(topicId) ? prev : [...prev, topicId]
    );
  }, []);

  const toggleITTopicCompletion = useCallback((topicId: string) => {
    if (!VALID_TOPIC_IDS.has(topicId)) return;
    setCompletedITIds((prev) =>
      prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId]
    );
  }, []);

  const resetProgress = useCallback(() => {
    setCompletedITIds([]);
    try {
      window.localStorage.removeItem(IT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const itProgress = useMemo<ProgressStats>(() => {
    const total = IT_TOPICS.length;
    const completed = completedITIds.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percentage };
  }, [completedITIds]);

  const getITSectionProgress = useCallback(
    (sectionId: ITSectionId): ProgressStats => {
      const sectionTopics = getITTopicsBySection(sectionId);
      const total = sectionTopics.length;
      const completed = sectionTopics.filter((t) =>
        completedITSet.has(t.id)
      ).length;
      const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
      return { completed, total, percentage };
    },
    [completedITSet]
  );

  const nextIncompleteITTopicId = useMemo(() => {
    const firstIncomplete = IT_TOPICS.find((t) => !completedITSet.has(t.id));
    return firstIncomplete ? firstIncomplete.id : IT_TOPICS[0].id;
  }, [completedITSet]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      completedITIds,
      isITTopicCompleted,
      markITTopicCompleted,
      toggleITTopicCompletion,
      resetProgress,
      itProgress,
      getITSectionProgress,
      nextIncompleteITTopicId,
    }),
    [
      completedITIds,
      isITTopicCompleted,
      markITTopicCompleted,
      toggleITTopicCompletion,
      resetProgress,
      itProgress,
      getITSectionProgress,
      nextIncompleteITTopicId,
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
