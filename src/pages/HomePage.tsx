import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileText,
  HelpCircle,
} from 'lucide-react';
import { SECTIONS, getTopicById } from '../data/syllabus';
import { useProgress } from '../context/ProgressContext';
import { ProgressBar } from '../components/ProgressBar';

export function HomePage() {
  const { overallProgress, getSectionProgress, nextIncompleteTopicId } =
    useProgress();
  const nextTopic = getTopicById(nextIncompleteTopicId);

  return (
    <div className="space-y-8">
      {/* Hero / Header */}
      <section className="rounded-lg border border-white/10 bg-[#14181C] p-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#B5F36A]/25 bg-[#B5F36A]/10 px-3 py-1 text-xs font-medium text-[#B5F36A]">
          MCA FYIP Semester-I · CSL1010
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#F5F6F7] sm:text-3xl">
          C QUEST
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9BA3AB] sm:text-base">
          A structured, exam-oriented digital textbook covering all 4 sections
          and 24 topics of the C Programming syllabus in sequential order.
        </p>

        <div className="mt-6 space-y-4">
          <ProgressBar
            completed={overallProgress.completed}
            total={overallProgress.total}
            label="Syllabus Completion"
          />

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {nextTopic && (
              <Link
                to={`/topic/${nextTopic.id}`}
                className="inline-flex items-center gap-2 rounded-md bg-[#B5F36A] px-4 py-2.5 text-sm font-semibold text-[#0B0D0F] transition-colors hover:bg-[#a5e658]"
              >
                <span>
                  {overallProgress.completed === 0
                    ? 'Start Learning'
                    : overallProgress.completed === overallProgress.total
                      ? 'Review from Start'
                      : 'Continue Learning'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}

            <Link
              to="/questions"
              className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#1B2025] px-4 py-2.5 text-sm font-medium text-[#F5F6F7] transition-colors hover:bg-white/10"
            >
              <HelpCircle className="h-4 w-4 text-[#9BA3AB]" />
              <span>Question Bank</span>
            </Link>

            <Link
              to="/revision"
              className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#1B2025] px-4 py-2.5 text-sm font-medium text-[#F5F6F7] transition-colors hover:bg-white/10"
            >
              <FileText className="h-4 w-4 text-[#9BA3AB]" />
              <span>Quick Revision</span>
            </Link>
          </div>

          {nextTopic && (
            <p className="text-xs text-[#9BA3AB]">
              Next up:{' '}
              <span className="font-medium text-[#F5F6F7]">
                {nextTopic.title}
              </span>
            </p>
          )}
        </div>
      </section>

      {/* Syllabus Sections */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#F5F6F7]">
            Syllabus Sections
          </h2>
          <span className="font-mono text-xs text-[#9BA3AB]">
            4 Sections · 24 Topics
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {SECTIONS.map((section) => {
            const stats = getSectionProgress(section.id);
            const isSectionDone =
              stats.total > 0 && stats.completed === stats.total;

            return (
              <Link
                key={section.id}
                to={`/section/${section.id}`}
                className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#14181C] p-5 transition-colors hover:border-[#B5F36A]/40 hover:bg-[#1B2025]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#B5F36A]">
                      <BookOpen className="h-3.5 w-3.5" />
                      SECTION {section.code}
                    </span>
                    {isSectionDone ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B5F36A]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Done
                      </span>
                    ) : (
                      <span className="font-mono text-xs text-[#9BA3AB]">
                        {stats.completed}/{stats.total} topics
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-base font-semibold text-[#F5F6F7] group-hover:text-[#B5F36A]">
                    {section.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#9BA3AB]">
                    {section.description}
                  </p>
                </div>

                <div className="mt-4 pt-2">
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
    </div>
  );
}
