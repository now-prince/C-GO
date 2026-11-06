import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  ELECTRONICS_TOPICS,
  getElectronicsTopicsBySection,
} from '../data/electronics';
import type { ElectronicsSectionId } from '../types/syllabus';

const ELECTRONICS_STORAGE_KEY = 'sem1_electronics_progress_v1';
const VALID_TOPIC_IDS = new Set(ELECTRONICS_TOPICS.map((t) => t.id));

interface ProgressStats {
  completed: number;
  total: number;
  percentage: number;
}

interface ProgressContextValue {
  completedElectronicsIds: string[];
  isElectronicsTopicCompleted: (topicId: string) => boolean;
  markElectronicsTopicCompleted: (topicId: string) => void;
  toggleElectronicsTopicCompletion: (topicId: string) => void;
  resetProgress: () => void;
  electronicsProgress: ProgressStats;
  getElectronicsSectionProgress: (sectionId: ElectronicsSectionId) => ProgressStats;
  nextIncompleteElectronicsTopicId: string;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

function loadStoredProgress(): string[] {
  try {
    const raw = window.localStorage.getItem(ELECTRONICS_STORAGE_KEY);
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
  const [completedElectronicsIds, setCompletedElectronicsIds] = useState<
    string[]
  >(() => loadStoredProgress());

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

  const completedElectronicsSet = useMemo(
    () => new Set(completedElectronicsIds),
    [completedElectronicsIds]
  );

  const isElectronicsTopicCompleted = useCallback(
    (topicId: string) => completedElectronicsSet.has(topicId),
    [completedElectronicsSet]
  );

  const markElectronicsTopicCompleted = useCallback((topicId: string) => {
    if (!VALID_TOPIC_IDS.has(topicId)) return;
    setCompletedElectronicsIds((prev) =>
      prev.includes(topicId) ? prev : [...prev, topicId]
    );
  }, []);

  const toggleElectronicsTopicCompletion = useCallback((topicId: string) => {
    if (!VALID_TOPIC_IDS.has(topicId)) return;
    setCompletedElectronicsIds((prev) =>
      prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId]
    );
  }, []);

  const resetProgress = useCallback(() => {
    setCompletedElectronicsIds([]);
    try {
      window.localStorage.removeItem(ELECTRONICS_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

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
      completedElectronicsIds,
      isElectronicsTopicCompleted,
      markElectronicsTopicCompleted,
      toggleElectronicsTopicCompletion,
      resetProgress,
      electronicsProgress,
      getElectronicsSectionProgress,
      nextIncompleteElectronicsTopicId,
    }),
    [
      completedElectronicsIds,
      isElectronicsTopicCompleted,
      markElectronicsTopicCompleted,
      toggleElectronicsTopicCompletion,
      resetProgress,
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
