import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { IT_SECTIONS } from '../data/syllabus';
import { getITTopicsBySection } from '../data/it';
import { useProgress } from '../context/ProgressContext';
import { ProgressBar } from '../components/ProgressBar';
import CountUp from '../components/CountUp';
import BlurText from '../components/BlurText';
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
      className="space-y-5"
    >
      <nav aria-label="Breadcrumb" className="text-xs text-[#A7B3CC]">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to="/" className="hover:text-[#F3F6FF]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link to="/it" className="hover:text-[#F3F6FF]">
              Fundamentals of IT
            </Link>
          </li>
          <li>/</li>
          <li className="text-[#F3F6FF]">{section.label}</li>
        </ol>
      </nav>

      <header className="space-y-3.5 rounded-2xl border border-[#8B9CFF]/25 bg-[#121A2B] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold text-[#55D6BE]">
            {section.label}
          </span>
          <span className="font-mono text-xs text-[#A7B3CC]">
            <CountUp to={stats.completed} duration={0.5} trigger="load" />/
            {stats.total} Topics
          </span>
        </div>
        <div>
          <BlurText
            text={section.title}
            animateBy="words"
            trigger="load"
            stepDuration={0.18}
            className="text-xl font-bold tracking-tight text-[#F3F6FF] sm:text-2xl"
          />
          <p className="mt-1.5 text-xs leading-relaxed text-[#A7B3CC] sm:text-sm">
            {section.description}
          </p>
        </div>
        <ProgressBar
          completed={stats.completed}
          total={stats.total}
          label="Section Progress"
        />
      </header>

      <div className="divide-y divide-white/10 overflow-hidden rounded-xl border border-[#8B9CFF]/20 bg-[#121A2B]">
        {topics.map((topic) => {
          const completed = isITTopicCompleted(topic.id);
          const subtopicCount = topic.internalSubtopics?.length ?? 0;

          return (
            <Link
              key={topic.id}
              to={`/it/topic/${topic.id}`}
              className="group flex items-center justify-between gap-3 px-4 py-4 transition-colors hover:bg-[#19243A]/60 sm:px-5"
            >
              <div className="flex min-w-0 items-center gap-3">
                {completed ? (
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#55D6BE]" />
                ) : (
                  <Circle className="h-4.5 w-4.5 shrink-0 text-[#A7B3CC]/50" />
                )}
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-[#8B9CFF]">
                      {String(topic.order).padStart(2, '0')}
                    </span>
                    <h2 className="truncate text-sm font-semibold text-[#F3F6FF] group-hover:text-[#55D6BE]">
                      {topic.title}
                    </h2>
                  </div>
                  {subtopicCount > 0 && (
                    <div className="mt-0.5 pl-6 text-[11px] text-[#A7B3CC]">
                      {subtopicCount} subtopics
                    </div>
                  )}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#A7B3CC] transition-transform group-hover:translate-x-0.5 group-hover:text-[#55D6BE]" />
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
}
