import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { IT_SECTIONS } from '../data/syllabus';
import { getITTopicsBySection } from '../data/it';
import { useProgress } from '../context/ProgressContext';
import { ProgressBar } from '../components/ProgressBar';
import CountUp from '../components/CountUp';
import type { ITSectionId } from '../types/syllabus';

export function ITSectionPage() {
  const { sectionId } = useParams<{ sectionId: string }>();
  const section = IT_SECTIONS.find((s) => s.id === sectionId);

  const { isITTopicCompleted, getITSectionProgress } = useProgress();

  if (!section) {
    return <Navigate to="/it" replace />;
  }

  const topics = getITTopicsBySection(section.id as ITSectionId);
  const stats = getITSectionProgress(section.id as ITSectionId);

  return (
    <motion.div
      key={section.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="space-y-6"
    >
      <nav aria-label="Breadcrumb" className="text-xs text-[#9BA3AB]">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to="/" className="hover:text-[#F5F6F7]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link to="/it" className="hover:text-[#F5F6F7]">
              Fundamentals of IT
            </Link>
          </li>
          <li>/</li>
          <li className="text-[#F5F6F7]">{section.label}</li>
        </ol>
      </nav>

      <header className="space-y-4 rounded-2xl border border-white/10 bg-[#12161A] p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold text-[#B5F36A]">
            {section.label}
          </span>
          <span className="font-mono text-xs text-[#9BA3AB]">
            <CountUp to={stats.completed} duration={0.5} trigger="load" />/
            {stats.total} Topics
          </span>
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7]">
            {section.title}
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-[#9BA3AB]">
            {section.description}
          </p>
        </div>
        <ProgressBar
          completed={stats.completed}
          total={stats.total}
          label="Section Progress"
        />
      </header>

      <div className="divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10 bg-[#12161A]">
        {topics.map((topic) => {
          const completed = isITTopicCompleted(topic.id);
          const subtopicCount = topic.internalSubtopics?.length ?? 0;

          return (
            <Link
              key={topic.id}
              to={`/it/topic/${topic.id}`}
              className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-white/[0.03]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                {completed ? (
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#B5F36A]" />
                ) : (
                  <Circle className="h-4.5 w-4.5 shrink-0 text-[#9BA3AB]/60" />
                )}
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-[#9BA3AB]">
                      {String(topic.order).padStart(2, '0')}
                    </span>
                    <h2 className="truncate text-sm font-semibold text-[#F5F6F7] group-hover:text-[#B5F36A]">
                      {topic.title}
                    </h2>
                  </div>
                  {subtopicCount > 0 && (
                    <div className="mt-0.5 pl-6 text-[11px] text-[#9BA3AB]">
                      {subtopicCount} internal subtopics
                    </div>
                  )}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#9BA3AB] transition-transform group-hover:translate-x-0.5 group-hover:text-[#B5F36A]" />
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
}
