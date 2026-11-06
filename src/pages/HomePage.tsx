import { Link } from 'react-router-dom';
import { ArrowRight, Cpu } from 'lucide-react';
import { ELECTRONICS_EXAM_META } from '../data/syllabus';
import { useProgress } from '../context/ProgressContext';
import { ProgressBar } from '../components/ProgressBar';

export function HomePage() {
  const { electronicsProgress, nextIncompleteElectronicsTopicId } =
    useProgress();

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#B5F36A]/25 bg-[#B5F36A]/10 px-3 py-1 text-xs font-medium text-[#B5F36A]">
          MCA FYIP · Semester-I
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7] sm:text-3xl">
          Semester-I Exam Preparation
        </h1>
        <p className="text-sm text-[#9BA3AB]">
          Focused, syllabus-aligned preparation for Fundamentals of Electronics.
        </p>
      </header>

      <section aria-label="Semester-I Examination">
        <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#14181C] p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#B5F36A]">
                <Cpu className="h-3.5 w-3.5" />
                {ELECTRONICS_EXAM_META.courseCode}
              </span>
              <span className="rounded-full border border-[#B5F36A]/30 bg-[#B5F36A]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#B5F36A]">
                Ready
              </span>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#F5F6F7]">
                {ELECTRONICS_EXAM_META.title}
              </h2>
              <p className="mt-1 text-xs text-[#9BA3AB]">
                {ELECTRONICS_EXAM_META.totalSections} Sections ·{' '}
                {ELECTRONICS_EXAM_META.totalTopics} Topics · Numerical Practice ·
                PYQs
              </p>
            </div>

            <ProgressBar
              completed={electronicsProgress.completed}
              total={electronicsProgress.total}
              label="Topics Progress"
            />
          </div>

          <div className="mt-6 space-y-2.5">
            <Link
              to={`/electronics/topic/${nextIncompleteElectronicsTopicId}`}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-[#B5F36A] px-4 py-2.5 text-sm font-semibold text-[#0B0D0F] transition-colors hover:bg-[#a5e658]"
            >
              <span>
                {electronicsProgress.completed === 0
                  ? 'Start Learning'
                  : electronicsProgress.completed === electronicsProgress.total
                    ? 'Review Topics'
                    : 'Continue Learning'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <Link
                to="/electronics"
                className="flex items-center justify-center rounded-md border border-white/10 bg-[#1B2025] px-2 py-2 text-xs font-medium text-[#F5F6F7] hover:bg-white/10"
              >
                Overview
              </Link>
              <Link
                to="/electronics/numerical-practice"
                className="flex items-center justify-center rounded-md border border-white/10 bg-[#1B2025] px-2 py-2 text-xs font-medium text-[#F5F6F7] hover:bg-white/10"
              >
                Numericals
              </Link>
              <Link
                to="/electronics/differences"
                className="flex items-center justify-center rounded-md border border-white/10 bg-[#1B2025] px-2 py-2 text-xs font-medium text-[#F5F6F7] hover:bg-white/10"
              >
                Differences
              </Link>
              <Link
                to="/electronics/pyqs"
                className="flex items-center justify-center rounded-md border border-white/10 bg-[#1B2025] px-2 py-2 text-xs font-medium text-[#F5F6F7] hover:bg-white/10"
              >
                PYQs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
