import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Lightbulb,
} from 'lucide-react';
import { IT_SECTIONS } from '../data/syllabus';
import { IT_TOPICS, getITTopicById } from '../data/it';
import { useProgress } from '../context/ProgressContext';
import { ITDiagram } from '../components/ITDiagrams';
import BlurText from '../components/BlurText';

export function ITTopicPage() {
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();
  const topic = topicId ? getITTopicById(topicId) : undefined;

  const { isITTopicCompleted, markITTopicCompleted, toggleITTopicCompletion } =
    useProgress();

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
  const readingPercent = Math.round(
    ((currentIndex + 1) / IT_TOPICS.length) * 100
  );

  const handleNextTopic = () => {
    if (!nextTopic) return;
    markITTopicCompleted(topic.id);
    navigate(`/it/topic/${nextTopic.id}`);
  };

  return (
    <motion.article
      key={topic.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="space-y-6"
    >
      <nav aria-label="Breadcrumb" className="text-xs text-[#A7B3CC]">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link to="/" className="hover:text-[#F3F6FF]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link to="/it" className="hover:text-[#F3F6FF]">
              IT
            </Link>
          </li>
          {section && (
            <>
              <li>/</li>
              <li>
                <Link
                  to={`/it/section/${section.id}`}
                  className="hover:text-[#F3F6FF]"
                >
                  {section.label}
                </Link>
              </li>
            </>
          )}
          <li>/</li>
          <li className="text-[#F3F6FF]">Topic {topic.order}</li>
        </ol>
      </nav>

      {/* Topic Heading, Reading Progress & Completion Toggle */}
      <header className="space-y-4 rounded-2xl border border-[#8B9CFF]/25 bg-[#121A2B] p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#55D6BE]">
              <span>{section?.label}</span>
              <span className="text-[#A7B3CC]">·</span>
              <span>
                Topic {topic.order} of {IT_TOPICS.length}
              </span>
            </div>
            <BlurText
              text={`${topic.order}. ${topic.title}`}
              animateBy="words"
              trigger="load"
              delay={35}
              stepDuration={0.08}
              className="text-xl font-bold tracking-tight text-[#F3F6FF] sm:text-2xl"
            />
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => toggleITTopicCompletion(topic.id)}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
              completed
                ? 'border-[#55D6BE]/40 bg-[#55D6BE]/15 text-[#55D6BE]'
                : 'border-white/15 bg-[#19243A] text-[#F3F6FF] hover:bg-white/10'
            }`}
          >
            {completed ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-[#55D6BE]" />
                <span>Completed</span>
              </>
            ) : (
              <>
                <Circle className="h-4 w-4" />
                <span>Mark Complete</span>
              </>
            )}
          </motion.button>
        </div>

        {/* Reading Position Bar */}
        <div className="space-y-1">
          <div className="flex justify-between font-mono text-[10px] text-[#A7B3CC]">
            <span>Course Position</span>
            <span>{readingPercent}%</span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-[#19243A]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#8B9CFF] to-[#55D6BE]"
              style={{ width: `${readingPercent}%` }}
            />
          </div>
        </div>
      </header>

      {/* Definition & Main Explanation */}
      {(topic.definition || topic.explanation) && (
        <section className="space-y-4">
          {topic.definition && (
            <div className="rounded-xl border-l-2 border-[#55D6BE] bg-[#121A2B] px-4 py-3.5 sm:px-5 sm:py-4">
              <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#55D6BE]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Definition</span>
              </div>
              <p className="text-[15px] leading-relaxed text-[#F3F6FF]">
                {topic.definition}
              </p>
            </div>
          )}

          {topic.explanation && (
            <div className="space-y-3 text-[15px] leading-[1.7] text-[#D7E0F5]">
              {topic.explanation.split('\n\n').map((para, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {para}
                </p>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Inline Internal Subtopics (Continuous Textbook Flow, No Buttons/Accordions) */}
      {subtopics.length > 0 && (
        <section
          className="space-y-5 border-t border-white/10 pt-5"
          aria-label="Detailed Subtopics"
        >
          {subtopics.map((sub) => (
            <div
              key={sub.title}
              className="space-y-2.5 border-b border-white/10 pb-5 last:border-b-0 last:pb-0"
            >
              <h2 className="text-base font-bold tracking-tight text-[#8B9CFF] sm:text-lg">
                {sub.title}
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#F3F6FF]">
                {sub.explanation}
              </p>
              {sub.points && sub.points.length > 0 && (
                <ul className="space-y-2 pt-1 text-sm leading-relaxed text-[#A7B3CC]">
                  {sub.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex gap-2.5">
                      <span className="font-bold text-[#55D6BE]">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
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
              className="space-y-3 rounded-xl border border-[#8B9CFF]/20 bg-[#121A2B] p-4 sm:p-5"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-[#55D6BE]">
                {table.caption}
              </div>
              <div className="overflow-x-auto rounded-lg border border-white/10">
                <table className="w-full min-w-[420px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/15 bg-[#19243A] text-[#8B9CFF]">
                      {table.headers.map((h) => (
                        <th key={h} className="px-3 py-2.5 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-[#F3F6FF]">
                    {table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-white/[0.03]">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-3 py-2.5 leading-relaxed ${
                              cIdx === 0
                                ? 'font-medium text-[#F3F6FF]'
                                : 'text-[#A7B3CC]'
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

      {/* Analogy (Visually Distinct, Always Labeled "Analogy") */}
      {topic.analogy && (
        <section className="rounded-xl border border-[#55D6BE]/30 bg-[#55D6BE]/[0.06] p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#55D6BE]" />
            <div className="space-y-1">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#55D6BE]">
                Analogy
              </h2>
              <p className="text-sm leading-relaxed text-[#F3F6FF]">
                {topic.analogy}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Sticky Bottom Prev / Next Topic Navigation on Mobile, Inline on Desktop */}
      <footer className="fixed inset-x-0 bottom-0 z-30 border-t border-[#8B9CFF]/20 bg-[#121A2B]/95 px-4 py-2.5 backdrop-blur lg:static lg:border-t lg:border-white/10 lg:bg-transparent lg:px-0 lg:py-0 lg:pt-5 lg:backdrop-blur-none">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2.5">
          {prevTopic ? (
            <Link
              to={`/it/topic/${prevTopic.id}`}
              className="inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#19243A] px-3 py-2.5 text-xs font-medium text-[#F3F6FF] transition-colors hover:bg-white/10 sm:flex-initial sm:justify-start"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                Prev: {prevTopic.order}. {prevTopic.title}
              </span>
            </Link>
          ) : (
            <div className="flex-1 sm:flex-initial" />
          )}

          {nextTopic && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={handleNextTopic}
              className="inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#8B9CFF] px-3.5 py-2.5 text-xs font-semibold text-[#0B1020] transition-colors hover:bg-[#9eabff] sm:flex-initial"
            >
              <span className="truncate">
                Next Topic: {nextTopic.order}. {nextTopic.title}
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </motion.button>
          )}
        </div>
      </footer>
    </motion.article>
  );
}
