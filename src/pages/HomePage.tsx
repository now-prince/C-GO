import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Monitor } from 'lucide-react';
import { IT_EXAM_META, IT_SECTIONS } from '../data/syllabus';
import { useProgress } from '../context/ProgressContext';
import { ProgressBar } from '../components/ProgressBar';

export function HomePage() {
  const { itProgress, getITSectionProgress, nextIncompleteITTopicId } =
    useProgress();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.26, ease: 'easeOut' }}
      className="space-y-8"
    >
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#B5F36A]/25 bg-[#B5F36A]/10 px-3 py-1 text-xs font-medium text-[#B5F36A]">
          MCA FYIP · Semester-I
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7] sm:text-3xl">
          Semester-I Exam Preparation
        </h1>
        <p className="text-sm text-[#9BA3AB]">
          Focused, syllabus-aligned preparation for Fundamentals of IT.
        </p>
      </header>

      <section aria-label="Semester-I Examination">
        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#14181C] p-6 shadow-lg shadow-black/20">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#B5F36A]">
                <Monitor className="h-3.5 w-3.5" />
                {IT_EXAM_META.courseCode}
              </span>
              <span className="rounded-full border border-[#B5F36A]/30 bg-[#B5F36A]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#B5F36A]">
                30 Topics Ready
              </span>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#F5F6F7]">
                {IT_EXAM_META.title}
              </h2>
              <p className="mt-1 text-xs text-[#9BA3AB]">
                {IT_EXAM_META.totalSections} Sections ·{' '}
                {IT_EXAM_META.totalTopics} Topics · PYQs (Coming Soon)
              </p>
            </div>

            <ProgressBar
              completed={itProgress.completed}
              total={itProgress.total}
              label="Topics Progress"
            />
          </div>

          <div className="mt-6 space-y-3">
            <Link
              to={`/it/topic/${nextIncompleteITTopicId}`}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-[#B5F36A] px-4 py-2.5 text-sm font-semibold text-[#0B0D0F] transition-colors hover:bg-[#a5e658]"
            >
              <span>
                {itProgress.completed === 0
                  ? 'Start Learning'
                  : itProgress.completed === itProgress.total
                    ? 'Review Topics'
                    : 'Continue Learning'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/it"
                className="flex items-center justify-center rounded-md border border-white/10 bg-[#1B2025] px-2 py-2 text-xs font-medium text-[#F5F6F7] transition-colors hover:bg-white/10"
              >
                Overview &amp; Search
              </Link>
              <Link
                to="/it/pyqs"
                className="flex items-center justify-center rounded-md border border-white/10 bg-[#1B2025] px-2 py-2 text-xs font-medium text-[#F5F6F7] transition-colors hover:bg-white/10"
              >
                PYQs (Coming Soon)
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-3" aria-label="Quick Section Access">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#9BA3AB]">
          Jump to Section
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {IT_SECTIONS.map((section) => {
            const stats = getITSectionProgress(section.id);
            return (
              <Link
                key={section.id}
                to={`/it/section/${section.id}`}
                className="group rounded-lg border border-white/10 bg-[#14181C] p-4 transition-colors hover:border-[#B5F36A]/40 hover:bg-[#1B2025]/70"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#B5F36A]">
                    {section.label}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#9BA3AB]">
                    {stats.completed === stats.total && stats.total > 0 && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#B5F36A]" />
                    )}
                    {stats.completed}/{stats.total}
                  </span>
                </div>
                <div className="mt-1 text-sm font-semibold text-[#F5F6F7] group-hover:text-[#B5F36A]">
                  {section.title}
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
