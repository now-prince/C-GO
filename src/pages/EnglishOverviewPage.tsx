import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileText,
  HelpCircle,
} from 'lucide-react';
import {
  ENGLISH_EXAM_META,
  ENGLISH_SECTIONS,
  getTopicById,
} from '../data/syllabus';
import { useProgress } from '../context/ProgressContext';
import { ProgressBar } from '../components/ProgressBar';

export function EnglishOverviewPage() {
  const { overallProgress, getSectionProgress, nextIncompleteTopicId } =
    useProgress();
  const nextTopic = getTopicById(nextIncompleteTopicId);

  return (
    <div className="space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs text-[#9BA3AB]">
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="hover:text-[#F5F6F7]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li className="text-[#F5F6F7]">{ENGLISH_EXAM_META.title}</li>
        </ol>
      </nav>

      <section className="rounded-lg border border-white/10 bg-[#14181C] p-6">
        <div className="font-mono text-xs font-medium text-[#B5F36A]">
          {ENGLISH_EXAM_META.courseCode} · {ENGLISH_EXAM_META.totalMarks} Marks
          · {ENGLISH_EXAM_META.duration}
        </div>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#F5F6F7]">
          {ENGLISH_EXAM_META.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#9BA3AB]">
          {ENGLISH_EXAM_META.paperPattern}
        </p>

        <div className="mt-5 space-y-4">
          <ProgressBar
            completed={overallProgress.completed}
            total={overallProgress.total}
            label="Overall Progress"
          />

          <div className="flex flex-wrap items-center gap-3">
            {nextTopic && (
              <Link
                to={`/english/topic/${nextTopic.id}`}
                className="inline-flex items-center gap-2 rounded-md bg-[#B5F36A] px-4 py-2.5 text-sm font-semibold text-[#0B0D0F] hover:bg-[#a5e658]"
              >
                <span>
                  {overallProgress.completed === 0
                    ? 'Start Learning'
                    : 'Continue Learning'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            <Link
              to="/english/questions"
              className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#1B2025] px-4 py-2.5 text-sm font-medium text-[#F5F6F7] hover:bg-white/10"
            >
              <HelpCircle className="h-4 w-4 text-[#9BA3AB]" />
              <span>Question Bank</span>
            </Link>
            <Link
              to="/english/revision"
              className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#1B2025] px-4 py-2.5 text-sm font-medium text-[#F5F6F7] hover:bg-white/10"
            >
              <FileText className="h-4 w-4 text-[#9BA3AB]" />
              <span>Quick Revision</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-[#F5F6F7]">
          Syllabus Sections (A–D)
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {ENGLISH_SECTIONS.map((section) => {
            const stats = getSectionProgress(section.id);
            const isDone = stats.total > 0 && stats.completed === stats.total;

            return (
              <Link
                key={section.id}
                to={`/english/section/${section.id}`}
                className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#14181C] p-5 transition-colors hover:border-[#B5F36A]/40 hover:bg-[#1B2025]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#B5F36A]">
                      <BookOpen className="h-3.5 w-3.5" />
                      SECTION {section.code}
                    </span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B5F36A]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Done
                      </span>
                    ) : (
                      <span className="font-mono text-xs text-[#9BA3AB]">
                        {stats.completed}/{stats.total} lessons
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-base font-semibold text-[#F5F6F7] group-hover:text-[#B5F36A]">
                    {section.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#B5F36A]/80">
                    Ref: {section.referenceText}
                  </p>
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
