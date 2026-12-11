import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpenCheck,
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
import SpotlightCard from '../components/SpotlightCard';
import CountUp from '../components/CountUp';
import BlurText from '../components/BlurText';
import ShinyText from '../components/ShinyText';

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
      className="space-y-6"
    >
      <nav aria-label="Breadcrumb" className="text-xs text-[#A7B3CC]">
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="hover:text-[#F3F6FF]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li className="text-[#F3F6FF]">{IT_EXAM_META.title}</li>
        </ol>
      </nav>

      <header className="space-y-4 rounded-2xl border border-[#8B9CFF]/25 bg-[#121A2B] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold">
            <Monitor className="h-3.5 w-3.5 text-[#55D6BE]" />
            <ShinyText
              text={IT_EXAM_META.courseCode}
              color="#8B9CFF"
              shineColor="#55D6BE"
              speed={3}
            />
          </span>
          <span className="font-mono text-xs text-[#55D6BE]">
            <CountUp to={itProgress.completed} duration={0.6} trigger="load" />
            /{IT_TOPICS.length} Completed
          </span>
        </div>

        <div>
          <BlurText
            text={IT_EXAM_META.title}
            animateBy="words"
            trigger="load"
            stepDuration={0.18}
            className="text-2xl font-bold tracking-tight text-[#F3F6FF]"
          />
          <p className="mt-1 text-xs text-[#A7B3CC] sm:text-sm">
            {IT_EXAM_META.programme}
          </p>
        </div>

        <ProgressBar
          completed={itProgress.completed}
          total={itProgress.total}
          label="Syllabus Progress"
        />

        <div className="flex flex-wrap gap-2.5 pt-1">
          <Link
            to={`/it/topic/${nextIncompleteITTopicId}`}
            className="inline-flex items-center gap-2 rounded-lg bg-[#8B9CFF] px-4 py-2.5 text-sm font-semibold text-[#0B1020] transition-colors hover:bg-[#9eabff]"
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
          <Link
            to="/it/questions"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#19243A] px-4 py-2.5 text-sm font-medium text-[#F3F6FF] transition-colors hover:bg-white/10"
          >
            <BookOpenCheck className="h-4 w-4 text-[#55D6BE]" />
            <span>Question Answers</span>
          </Link>
        </div>
      </header>

      {/* Instant Topic Search */}
      <section aria-label="Search syllabus topics" className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A7B3CC]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all 30 topics & subtopics..."
            aria-label="Search Fundamentals of IT topics"
            className="w-full rounded-xl border border-[#8B9CFF]/25 bg-[#121A2B] py-2.5 pl-10 pr-10 text-sm text-[#F3F6FF] placeholder:text-[#A7B3CC]/70 focus:border-[#55D6BE] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[#A7B3CC] hover:bg-white/10 hover:text-[#F3F6FF]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {trimmedQuery && (
          <div className="space-y-2 rounded-xl border border-white/10 bg-[#121A2B] p-4">
            <div className="text-xs font-medium text-[#A7B3CC]">
              {matchingTopics.length} matching topic
              {matchingTopics.length === 1 ? '' : 's'}
            </div>
            {matchingTopics.length === 0 ? (
              <p className="text-xs text-[#A7B3CC]">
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
                      className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#19243A]/70 px-3 py-2.5 text-xs transition-colors hover:border-[#55D6BE]/40"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        {completed ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#55D6BE]" />
                        ) : (
                          <Circle className="h-4 w-4 shrink-0 text-[#A7B3CC]" />
                        )}
                        <span className="truncate font-medium text-[#F3F6FF]">
                          {topic.order}. {topic.title}
                        </span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#A7B3CC]" />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>

      <section className="space-y-3" aria-label="Syllabus Sections">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#A7B3CC]">
          Syllabus Sections (A – D)
        </h2>
        <div className="grid gap-3.5 sm:grid-cols-2">
          {IT_SECTIONS.map((section) => {
            const topics = getITTopicsBySection(section.id);
            const stats = getITSectionProgress(section.id);
            return (
              <Link
                key={section.id}
                to={`/it/section/${section.id}`}
                className="group block"
              >
                <SpotlightCard
                  spotlightColor="rgba(139, 156, 255, 0.16)"
                  intensity={0.7}
                  borderGlow={0.45}
                  ambient={true}
                  theme="dark"
                  className="h-full rounded-xl border border-[#8B9CFF]/20 bg-[#121A2B] p-4 transition-transform duration-200 group-hover:-translate-y-0.5 sm:p-5"
                >
                  <div className="flex h-full flex-col justify-between space-y-3.5">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#55D6BE]">
                          {section.label}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-[#A7B3CC]">
                          {stats.completed === stats.total &&
                            stats.total > 0 && (
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#55D6BE]" />
                            )}
                          {topics.length} Topics
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#F3F6FF] group-hover:text-[#8B9CFF]">
                        {section.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#A7B3CC]">
                        {section.description}
                      </p>
                    </div>

                    <ProgressBar
                      completed={stats.completed}
                      total={stats.total}
                      showCount={false}
                    />
                  </div>
                </SpotlightCard>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid gap-3.5 sm:grid-cols-2" aria-label="Exam Practice">
        <Link
          to="/it/questions"
          className="group flex items-center justify-between gap-4 rounded-xl border border-[#55D6BE]/25 bg-[#121A2B] p-4 transition-colors hover:bg-[#19243A]"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#55D6BE]">
              <BookOpenCheck className="h-4 w-4" />
              QUESTION ANSWERS
            </div>
            <h3 className="text-base font-bold text-[#F3F6FF] group-hover:text-[#55D6BE]">
              Central Question Bank
            </h3>
            <p className="text-xs text-[#A7B3CC]">
              Direct exam questions &amp; answers grouped by section &amp; topic.
            </p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#A7B3CC] group-hover:text-[#55D6BE]" />
        </Link>

        <Link
          to="/it/pyqs"
          className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#121A2B] p-4 transition-colors hover:bg-[#19243A]"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#F4C95D]">
              <FileText className="h-4 w-4" />
              PREVIOUS-YEAR QUESTIONS
            </div>
            <h3 className="text-base font-bold text-[#F3F6FF]">
              University Exam Papers
            </h3>
            <p className="text-xs text-[#A7B3CC]">Coming Soon</p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#A7B3CC]" />
        </Link>
      </section>
    </motion.div>
  );
}
