import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Layers,
  Lightbulb,
} from 'lucide-react';
import { IT_SECTIONS } from '../data/syllabus';
import { IT_TOPICS, getITTopicById } from '../data/it';
import { useProgress } from '../context/ProgressContext';
import { ITDiagram } from '../components/ITDiagrams';

export function ITTopicPage() {
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();
  const topic = topicId ? getITTopicById(topicId) : undefined;
  // 'all' shows every subtopic in textbook sequence; a number focuses on one subtopic independently
  const [activeSubtopic, setActiveSubtopic] = useState<'all' | number>('all');

  const { isITTopicCompleted, markITTopicCompleted, toggleITTopicCompletion } =
    useProgress();

  useEffect(() => {
    setActiveSubtopic('all');
  }, [topicId]);

  if (!topic) {
    return <Navigate to="/it" replace />;
  }

  const section = IT_SECTIONS.find((s) => s.id === topic.sectionId);
  const currentIndex = IT_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic =
    currentIndex > 0 ? IT_TOPICS[currentIndex - 1] : undefined;
  const nextTopic =
    currentIndex >= 0 && currentIndex < IT_TOPICS.length - 1
      ? IT_TOPICS[currentIndex + 1]
      : undefined;

  const completed = isITTopicCompleted(topic.id);
  const subtopics = topic.internalSubtopics ?? [];

  const handleNextTopic = () => {
    if (!nextTopic) return;
    markITTopicCompleted(topic.id);
    navigate(`/it/topic/${nextTopic.id}`);
  };

  const visibleSubtopics =
    activeSubtopic === 'all'
      ? subtopics
      : subtopics.slice(activeSubtopic, activeSubtopic + 1);

  return (
    <motion.article
      key={topic.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="space-y-7"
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
          {section && (
            <>
              <li>/</li>
              <li>
                <Link
                  to={`/it/section/${section.id}`}
                  className="hover:text-[#F5F6F7]"
                >
                  {section.label}
                </Link>
              </li>
            </>
          )}
          <li>/</li>
          <li className="text-[#F5F6F7]">Topic {topic.order}</li>
        </ol>
      </nav>

      {/* Topic Heading & Completion Toggle */}
      <header className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#12161A] p-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#B5F36A]">
            <span>{section?.label}</span>
            <span className="text-[#9BA3AB]">·</span>
            <span>
              Topic {topic.order} of {IT_TOPICS.length}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7] sm:text-[26px]">
            {topic.title}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => toggleITTopicCompletion(topic.id)}
          className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
            completed
              ? 'border-[#B5F36A]/40 bg-[#B5F36A]/15 text-[#B5F36A]'
              : 'border-white/15 bg-[#1B2025] text-[#F5F6F7] hover:bg-white/10'
          }`}
        >
          {completed ? (
            <>
              <CheckCircle2 className="h-4 w-4 text-[#B5F36A]" />
              <span>Completed</span>
            </>
          ) : (
            <>
              <Circle className="h-4 w-4" />
              <span>Mark Complete</span>
            </>
          )}
        </button>
      </header>

      {/* Definition & Main Explanation (Editorial Textbook Layout) */}
      {(topic.definition || topic.explanation) && (
        <section className="space-y-4">
          {topic.definition && (
            <div className="rounded-xl border-l-2 border-[#B5F36A] bg-[#12161A] px-5 py-4">
              <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#B5F36A]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Definition</span>
              </div>
              <p className="text-[15px] leading-relaxed text-[#F5F6F7]">
                {topic.definition}
              </p>
            </div>
          )}

          {topic.explanation && (
            <div className="space-y-3 px-1 text-[15px] leading-relaxed text-[#D8DDE2]">
              {topic.explanation.split('\n\n').map((para, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {para}
                </p>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Separated, Independently Navigable Internal Subtopics */}
      {subtopics.length > 0 && (
        <section className="space-y-4" aria-label="Internal Subtopics">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#B5F36A]">
              <Layers className="h-4 w-4" />
              <span>Internal Subtopics ({subtopics.length})</span>
            </div>
            {activeSubtopic !== 'all' && (
              <button
                type="button"
                onClick={() => setActiveSubtopic('all')}
                className="text-xs font-medium text-[#60A5FA] hover:underline"
              >
                Show All Subtopics
              </button>
            )}
          </div>

          {/* Subtopic Navigation Pills */}
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Select subtopic">
            <button
              type="button"
              role="tab"
              aria-selected={activeSubtopic === 'all'}
              onClick={() => setActiveSubtopic('all')}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                activeSubtopic === 'all'
                  ? 'border-[#B5F36A]/40 bg-[#B5F36A]/15 text-[#B5F36A]'
                  : 'border-white/10 bg-[#12161A] text-[#9BA3AB] hover:text-[#F5F6F7]'
              }`}
            >
              All ({subtopics.length})
            </button>
            {subtopics.map((sub, idx) => (
              <button
                key={sub.title}
                type="button"
                role="tab"
                aria-selected={activeSubtopic === idx}
                onClick={() => setActiveSubtopic(idx)}
                className={`max-w-full truncate rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  activeSubtopic === idx
                    ? 'border-[#B5F36A]/40 bg-[#B5F36A]/15 text-[#B5F36A]'
                    : 'border-white/10 bg-[#12161A] text-[#9BA3AB] hover:text-[#F5F6F7]'
                }`}
              >
                {sub.title}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={String(activeSubtopic)}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="space-y-4"
            >
              {visibleSubtopics.map((sub) => (
                <div
                  key={sub.title}
                  className="space-y-2.5 rounded-xl border border-white/10 bg-[#12161A] p-5"
                >
                  <h2 className="text-base font-bold text-[#F5F6F7]">
                    {sub.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#D8DDE2]">
                    {sub.explanation}
                  </p>
                  {sub.points && sub.points.length > 0 && (
                    <ul className="space-y-1.5 border-t border-white/10 pt-3 text-sm leading-relaxed text-[#9BA3AB]">
                      {sub.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex gap-2.5">
                          <span className="text-[#B5F36A]">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {typeof activeSubtopic === 'number' &&
                activeSubtopic < subtopics.length - 1 && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setActiveSubtopic(activeSubtopic + 1)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#12161A] px-3 py-1.5 text-xs font-medium text-[#B5F36A] hover:bg-white/[0.04]"
                    >
                      <span>Next Subtopic</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
            </motion.div>
          </AnimatePresence>
        </section>
      )}

      {/* Diagrams */}
      {topic.diagramIds && topic.diagramIds.length > 0 && (
        <section className="space-y-4" aria-label="Diagrams">
          {topic.diagramIds.map((diagramId) => (
            <ITDiagram key={diagramId} id={diagramId} />
          ))}
        </section>
      )}

      {/* Tables */}
      {topic.tables && topic.tables.length > 0 && (
        <section className="space-y-4">
          {topic.tables.map((table, tIdx) => (
            <div
              key={tIdx}
              className="space-y-3 rounded-xl border border-white/10 bg-[#12161A] p-5"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-[#B5F36A]">
                {table.caption}
              </div>
              <div className="overflow-x-auto rounded-lg border border-white/10">
                <table className="w-full min-w-[440px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/15 bg-[#1B2025] text-[#B5F36A]">
                      {table.headers.map((h) => (
                        <th key={h} className="px-3.5 py-2.5 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-[#F5F6F7]">
                    {table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-white/5">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-3.5 py-2.5 leading-relaxed ${
                              cIdx === 0
                                ? 'font-medium text-[#F5F6F7]'
                                : 'text-[#9BA3AB]'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Analogy */}
      {topic.analogy && (
        <section className="rounded-xl border border-[#B5F36A]/25 bg-[#B5F36A]/[0.04] p-5">
          <div className="flex items-start gap-3">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#B5F36A]" />
            <div className="space-y-1">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#B5F36A]">
                Remember with an Analogy
              </h2>
              <p className="text-sm leading-relaxed text-[#F5F6F7]">
                {topic.analogy}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Prev / Next Topic Navigation */}
      <footer className="flex items-center justify-between gap-3 border-t border-white/10 pt-5">
        {prevTopic ? (
          <Link
            to={`/it/topic/${prevTopic.id}`}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#12161A] px-3.5 py-2.5 text-xs font-medium text-[#F5F6F7] transition-colors hover:bg-[#1B2025]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="max-w-[180px] truncate sm:max-w-xs">
              Previous Topic: {prevTopic.order}. {prevTopic.title}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {nextTopic && (
          <button
            type="button"
            onClick={handleNextTopic}
            className="inline-flex items-center gap-2 rounded-lg bg-[#B5F36A] px-4 py-2.5 text-xs font-semibold text-[#0B0D0F] transition-colors hover:bg-[#a5e658]"
          >
            <span className="max-w-[180px] truncate sm:max-w-xs">
              Next Topic: {nextTopic.order}. {nextTopic.title}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </footer>
    </motion.article>
  );
}
