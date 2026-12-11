import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { IT_SECTIONS } from '../data/syllabus';
import { getITTopicsBySection } from '../data/it';
import { useProgress } from '../context/ProgressContext';
import { ProgressBar } from '../components/ProgressBar';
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
    <div className="space-y-6">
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

      <header className="space-y-3 rounded-lg border border-white/10 bg-[#14181C] p-6">
        <div className="font-mono text-xs font-semibold text-[#B5F36A]">
          {section.label}
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7]">
          {section.title}
        </h1>
        <p className="text-sm text-[#9BA3AB]">{section.description}</p>
        <ProgressBar
          completed={stats.completed}
          total={stats.total}
          label="Section Progress"
        />
      </header>

      <div className="space-y-2.5">
        {topics.map((topic) => {
          const completed = isITTopicCompleted(topic.id);
          return (
            <Link
              key={topic.id}
              to={`/it/topic/${topic.id}`}
              className="group flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-[#14181C] px-4 py-3.5 transition-colors hover:border-[#B5F36A]/40 hover:bg-[#1B2025]/70"
            >
              <div className="flex min-w-0 items-center gap-3">
                {completed ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B5F36A]" />
                ) : (
                  <Circle className="h-4 w-4 shrink-0 text-[#9BA3AB]" />
                )}
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#9BA3AB]">
                      {String(topic.order).padStart(2, '0')}
                    </span>
                    <h2 className="truncate text-sm font-semibold text-[#F5F6F7] group-hover:text-[#B5F36A]">
                      {topic.title}
                    </h2>
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#9BA3AB] group-hover:text-[#B5F36A]" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
