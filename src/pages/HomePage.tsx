import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Cpu,
  FileText,
  HelpCircle,
} from 'lucide-react';
import {
  ELECTRONICS_EXAM_META,
  ENGLISH_EXAM_META,
  ENGLISH_SECTIONS,
  ENGLISH_TOPICS,
  getTopicById,
} from '../data/syllabus';
import { useProgress } from '../context/ProgressContext';
import { ProgressBar } from '../components/ProgressBar';

export function HomePage() {
  const { overallProgress, nextIncompleteTopicId } = useProgress();
  const nextTopic = getTopicById(nextIncompleteTopicId);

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
          Concise, syllabus-aligned study companion for your upcoming
          Semester-I examinations.
        </p>
      </header>

      {/* Two Clearly Separated Examination Cards */}
      <section
        className="grid gap-5 md:grid-cols-2"
        aria-label="Semester-I Examinations"
      >
        {/* 1. COMMUNICATIVE ENGLISH-I */}
        <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#14181C] p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#B5F36A]">
                <BookOpen className="h-3.5 w-3.5" />
                {ENGLISH_EXAM_META.courseCode}
              </span>
              <span className="rounded-full border border-[#B5F36A]/30 bg-[#B5F36A]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#B5F36A]">
                Ready
              </span>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#F5F6F7]">
                {ENGLISH_EXAM_META.title}
              </h2>
              <p className="mt-1 text-xs text-[#9BA3AB]">
                {ENGLISH_SECTIONS.length} Sections · {ENGLISH_TOPICS.length}{' '}
                Lessons · {ENGLISH_EXAM_META.totalMarks} Marks (
                {ENGLISH_EXAM_META.duration})
              </p>
            </div>

            <ProgressBar
              completed={overallProgress.completed}
              total={overallProgress.total}
              label="Study Progress"
            />
          </div>

          <div className="mt-6 space-y-2.5">
            {nextTopic && (
              <Link
                to={`/english/topic/${nextTopic.id}`}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#B5F36A] px-4 py-2.5 text-sm font-semibold text-[#0B0D0F] transition-colors hover:bg-[#a5e658]"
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

            <div className="grid grid-cols-3 gap-2">
              <Link
                to="/english"
                className="flex items-center justify-center rounded-md border border-white/10 bg-[#1B2025] px-2.5 py-2 text-xs font-medium text-[#F5F6F7] hover:bg-white/10"
              >
                Overview
              </Link>
              <Link
                to="/english/questions"
                className="flex items-center justify-center gap-1 rounded-md border border-white/10 bg-[#1B2025] px-2.5 py-2 text-xs font-medium text-[#F5F6F7] hover:bg-white/10"
              >
                <HelpCircle className="h-3.5 w-3.5 text-[#9BA3AB]" />
                <span>Q&amp;A</span>
              </Link>
              <Link
                to="/english/revision"
                className="flex items-center justify-center gap-1 rounded-md border border-white/10 bg-[#1B2025] px-2.5 py-2 text-xs font-medium text-[#F5F6F7] hover:bg-white/10"
              >
                <FileText className="h-3.5 w-3.5 text-[#9BA3AB]" />
                <span>Revision</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 2. FUNDAMENTALS OF ELECTRONICS (Empty Section) */}
        <div className="flex flex-col justify-between rounded-lg border border-dashed border-white/15 bg-[#14181C]/60 p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#9BA3AB]">
                <Cpu className="h-3.5 w-3.5" />
                EXAM 2
              </span>
              <span className="rounded-full border border-white/10 bg-[#1B2025] px-2.5 py-0.5 text-[11px] font-medium text-[#9BA3AB]">
                Empty
              </span>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#F5F6F7]">
                {ELECTRONICS_EXAM_META.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#9BA3AB]">
                Syllabus and study material coming soon.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <Link
              to="/electronics"
              className="flex w-full items-center justify-center gap-2 rounded-md border border-white/10 bg-[#1B2025] px-4 py-2.5 text-sm font-medium text-[#F5F6F7] transition-colors hover:bg-white/10"
            >
              <span>Open Section</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
