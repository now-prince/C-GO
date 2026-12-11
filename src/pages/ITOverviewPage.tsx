import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  FileText,
  Monitor,
  Search,
  X,
} from 'lucide-react';
import { IT_EXAM_META, IT_SECTIONS } from '../data/syllabus';
import { IT_TOPICS, getITTopicsBySection } from '../data/it';
import { useProgress } from '../context/ProgressContext';
import { ProgressBar } from '../components/ProgressBar';

export function ITOverviewPage() {
  const [query, setQuery] = useState('');
  const {
    itProgress,
    getITSectionProgress,
    isITTopicCompleted,
    nextIncompleteITTopicId,
  } = useProgress();

  const trimmedQuery = query.trim().toLowerCase();
  const matchingTopics = useMemo(() => {
    if (!trimmedQuery) return [];
    return IT_TOPICS.filter((t) => {
      if (t.title.toLowerCase().includes(trimmedQuery)) return true;
      if (
        t.internalSubtopics?.some((s) =>
          s.title.toLowerCase().includes(trimmedQuery)
        )
      ) {
        return true;
      }
      return false;
    });
  }, [trimmedQuery]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      className="space-y-8"
    >
      <nav aria-label="Breadcrumb" className="text-xs text-[#9BA3AB]">
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="hover:text-[#F5F6F7]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li className="text-[#F5F6F7]">{IT_EXAM_META.title}</li>
        </ol>
      </nav>

      <header className="space-y-4 rounded-xl border border-white/10 bg-[#14181C] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#B5F36A]">
            <Monitor className="h-3.5 w-3.5" />
            {IT_EXAM_META.courseCode}
          </span>
          <span className="text-xs text-[#9BA3AB]">
            {IT_SECTIONS.length} Sections · {IT_TOPICS.length} Topics
          </span>
        </div>

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7]">
            {IT_EXAM_META.title}
          </h1>
          <p className="mt-1 text-sm text-[#9BA3AB]">
            {IT_EXAM_META.programme}
          </p>
        </div>

        <ProgressBar
          completed={itProgress.completed}
          total={itProgress.total}
          label="Syllabus Progress"
        />

        <div className="pt-1">
          <Link
            to={`/it/topic/${nextIncompleteITTopicId}`}
            className="inline-flex items-center gap-2 rounded-md bg-[#B5F36A] px-4 py-2 text-sm font-semibold text-[#0B0D0F] transition-colors hover:bg-[#a5e658]"
          >
            <span>
              {itProgress.completed === 0
                ? 'Start Studying'
                : itProgress.completed === itProgress.total
                  ? 'Review Topics'
                  : 'Continue Studying'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      {/* Instant Topic Search */}
      <section aria-label="Search syllabus topics" className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9BA3AB]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all 30 topics (e.g. Booting, CPU, TCP, Blockchain, Cloud)..."
            aria-label="Search Fundamentals of IT topics"
            className="w-full rounded-lg border border-white/10 bg-[#14181C] py-2.5 pl-10 pr-10 text-sm text-[#F5F6F7] placeholder:text-[#9BA3AB]/70 focus:border-[#B5F36A]/50 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[#9BA3AB] hover:bg-white/10 hover:text-[#F5F6F7]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {trimmedQuery && (
          <div className="space-y-2 rounded-lg border border-white/10 bg-[#14181C] p-4">
            <div className="text-xs font-medium text-[#9BA3AB]">
              {matchingTopics.length} matching topic
              {matchingTopics.length === 1 ? '' : 's'}
            </div>
            {matchingTopics.length === 0 ? (
              <p className="text-xs text-[#9BA3AB]">
                No topics matched &ldquo;{query.trim()}&rdquo;.
              </p>
            ) : (
              <div className="space-y-1.5">
                {matchingTopics.map((topic) => {
                  const completed = isITTopicCompleted(topic.id);
                  return (
                    <Link
                      key={topic.id}
                      to={`/it/topic/${topic.id}`}
                      className="flex items-center justify-between gap-3 rounded-md border border-white/10 bg-[#1B2025]/60 px-3 py-2.5 text-xs transition-colors hover:border-[#B5F36A]/40"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        {completed ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B5F36A]" />
                        ) : (
                          <Circle className="h-4 w-4 shrink-0 text-[#9BA3AB]" />
                        )}
                        <span className="truncate font-medium text-[#F5F6F7]">
                          {topic.order}. {topic.title}
                        </span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#9BA3AB]" />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>

      <section className="space-y-3" aria-label="Syllabus Sections">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#9BA3AB]">
          Syllabus Sections (A – D)
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {IT_SECTIONS.map((section) => {
            const topics = getITTopicsBySection(section.id);
            const stats = getITSectionProgress(section.id);
            return (
              <Link
                key={section.id}
                to={`/it/section/${section.id}`}
                className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#14181C] p-5 transition-colors hover:border-[#B5F36A]/40 hover:bg-[#1B2025]/70"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#B5F36A]">
                      {section.label}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#9BA3AB]">
                      {stats.completed === stats.total && stats.total > 0 && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#B5F36A]" />
                      )}
                      {topics.length} Topics
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#F5F6F7] group-hover:text-[#B5F36A]">
                      {section.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#9BA3AB]">
                      {section.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <ProgressBar
                    completed={stats.completed}
                    total={stats.total}
                    showCount={false}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="space-y-3" aria-label="Previous-Year Questions">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#9BA3AB]">
          Previous-Year Papers
        </h2>
        <Link
          to="/it/pyqs"
          className="group flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-[#14181C] p-5 transition-colors hover:border-[#B5F36A]/40 hover:bg-[#1B2025]/70"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#FACC15]">
              <FileText className="h-4 w-4" />
              PREVIOUS-YEAR QUESTIONS
            </div>
            <h3 className="text-base font-bold text-[#F5F6F7] group-hover:text-[#B5F36A]">
              University Exam Papers
            </h3>
            <p className="text-xs text-[#9BA3AB]">Coming Soon</p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#9BA3AB] group-hover:text-[#B5F36A]" />
        </Link>
      </section>
    </motion.div>
  );
}
