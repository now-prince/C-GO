import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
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
  const [openQuestionIdx, setOpenQuestionIdx] = useState<Record<number, boolean>>(
    {}
  );

  const { isITTopicCompleted, markITTopicCompleted, toggleITTopicCompletion } =
    useProgress();

  useEffect(() => {
    setOpenQuestionIdx({});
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

  const handleNextTopic = () => {
    if (!nextTopic) return;
    markITTopicCompleted(topic.id);
    navigate(`/it/topic/${nextTopic.id}`);
  };

  const toggleQuestion = (idx: number) => {
    setOpenQuestionIdx((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <motion.article
      key={topic.id}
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
      <header className="flex flex-col gap-4 rounded-lg border border-white/10 bg-[#14181C] p-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1.5">
          <div className="font-mono text-xs font-semibold text-[#B5F36A]">
            {section?.label} · Topic {topic.order} of {IT_TOPICS.length}
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7]">
            {topic.title}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => toggleITTopicCompletion(topic.id)}
          className={`inline-flex shrink-0 items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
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

      {/* Definition & Main Explanation */}
      {(topic.definition || topic.explanation) && (
        <section className="space-y-3 rounded-lg border border-white/10 bg-[#14181C] p-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#9BA3AB]">
            Overview &amp; Explanation
          </h2>
          {topic.definition && (
            <p className="text-sm font-medium leading-relaxed text-[#F5F6F7]">
              {topic.definition}
            </p>
          )}
          {topic.explanation && (
            <div className="space-y-3 text-sm leading-relaxed text-[#F5F6F7]">
              {topic.explanation.split('\n\n').map((para, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {para}
                </p>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Working Principle */}
      {topic.workingPrinciple && (
        <section className="space-y-2 rounded-lg border border-white/10 bg-[#14181C] p-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
            Working Principle
          </h2>
          <p className="whitespace-pre-line text-sm leading-relaxed text-[#F5F6F7]">
            {topic.workingPrinciple}
          </p>
        </section>
      )}

      {/* Internal Subtopics */}
      {topic.internalSubtopics && topic.internalSubtopics.length > 0 && (
        <section className="space-y-4 rounded-lg border border-white/10 bg-[#14181C] p-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#B5F36A]">
            Key Subtopics
          </h2>
          <div className="space-y-4">
            {topic.internalSubtopics.map((sub, idx) => (
              <div
                key={idx}
                className="space-y-2 rounded-md border border-white/10 bg-[#1B2025]/60 p-4"
              >
                <h3 className="text-sm font-bold text-[#F5F6F7]">{sub.title}</h3>
                <p className="text-xs leading-relaxed text-[#F5F6F7]">
                  {sub.explanation}
                </p>
                {sub.points && sub.points.length > 0 && (
                  <ul className="space-y-1 pt-1 text-xs leading-relaxed text-[#9BA3AB]">
                    {sub.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex gap-2">
                        <span className="text-[#B5F36A]">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Classifications / Types */}
      {topic.classificationsOrTypes && topic.classificationsOrTypes.length > 0 && (
        <section className="space-y-3 rounded-lg border border-white/10 bg-[#14181C] p-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#9BA3AB]">
            Types &amp; Classifications
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {topic.classificationsOrTypes.map((item, idx) => (
              <div
                key={idx}
                className="rounded-md border border-white/10 bg-[#1B2025]/50 p-3.5"
              >
                <div className="text-xs font-bold text-[#B5F36A]">
                  {item.name}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#F5F6F7]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Characteristics / Functions & Applications */}
      {((topic.characteristicsOrFunctions &&
        topic.characteristicsOrFunctions.length > 0) ||
        (topic.applications && topic.applications.length > 0)) && (
        <section className="grid gap-4 sm:grid-cols-2">
          {topic.characteristicsOrFunctions &&
            topic.characteristicsOrFunctions.length > 0 && (
              <div className="space-y-2.5 rounded-lg border border-white/10 bg-[#14181C] p-5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#9BA3AB]">
                  Key Characteristics &amp; Functions
                </h2>
                <ul className="space-y-1.5 text-xs leading-relaxed text-[#F5F6F7]">
                  {topic.characteristicsOrFunctions.map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-[#B5F36A]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          {topic.applications && topic.applications.length > 0 && (
            <div className="space-y-2.5 rounded-lg border border-white/10 bg-[#14181C] p-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#9BA3AB]">
                Applications
              </h2>
              <ul className="space-y-1.5 text-xs leading-relaxed text-[#F5F6F7]">
                {topic.applications.map((app, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-[#60A5FA]">•</span>
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Formulas */}
      {topic.formulas && topic.formulas.length > 0 && (
        <section className="space-y-3 rounded-lg border border-white/10 bg-[#14181C] p-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
            Key Formulas
          </h2>
          <div className="space-y-2">
            {topic.formulas.map((f, idx) => (
              <div
                key={idx}
                className="rounded-md border border-white/10 bg-[#1B2025]/60 p-3 text-xs"
              >
                <div className="font-semibold text-[#F5F6F7]">{f.label}</div>
                <div className="mt-1 font-mono text-[#B5F36A]">
                  {f.expression}
                </div>
                {f.note && (
                  <div className="mt-1 text-[#9BA3AB]">{f.note}</div>
                )}
              </div>
            ))}
          </div>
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
              className="space-y-3 rounded-lg border border-white/10 bg-[#14181C] p-5"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-[#B5F36A]">
                {table.caption}
              </div>
              <div className="overflow-x-auto rounded-md border border-white/10">
                <table className="w-full min-w-[440px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/15 bg-[#1B2025] text-[#B5F36A]">
                      {table.headers.map((h) => (
                        <th key={h} className="px-3 py-2 font-semibold">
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
                            className={`px-3 py-2 leading-relaxed ${
                              cIdx === 0 ? 'font-medium text-[#F5F6F7]' : 'text-[#9BA3AB]'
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
        <section className="rounded-lg border border-[#B5F36A]/25 bg-[#B5F36A]/5 p-5">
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

      {/* Examples */}
      {topic.examples && topic.examples.length > 0 && (
        <section className="space-y-2.5 rounded-lg border border-white/10 bg-[#14181C] p-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#9BA3AB]">
            Examples
          </h2>
          <ul className="space-y-1.5 text-xs leading-relaxed text-[#F5F6F7]">
            {topic.examples.map((ex, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="text-[#B5F36A]">•</span>
                <span>{ex}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Exam Questions */}
      {topic.examQuestions && topic.examQuestions.length > 0 && (
        <section className="space-y-3 rounded-lg border border-white/10 bg-[#14181C] p-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#FACC15]">
            Examination Questions
          </h2>
          <div className="space-y-2.5">
            {topic.examQuestions.map((q, idx) => {
              const isOpen = !!openQuestionIdx[idx];
              return (
                <div
                  key={idx}
                  className="rounded-md border border-white/10 bg-[#1B2025]/60 p-4"
                >
                  <button
                    type="button"
                    onClick={() => toggleQuestion(idx)}
                    className="flex w-full items-start justify-between gap-3 text-left"
                  >
                    <span className="text-sm font-medium text-[#F5F6F7]">
                      Q{idx + 1}. {q.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="mt-0.5 h-4 w-4 shrink-0 text-[#9BA3AB]" />
                    ) : (
                      <ChevronDown className="mt-0.5 h-4 w-4 shrink-0 text-[#9BA3AB]" />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.18 }}
                        className="mt-3 overflow-hidden border-t border-white/10 pt-3 text-xs leading-relaxed text-[#9BA3AB]"
                      >
                        {q.answer}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Prev / Next Navigation */}
      <footer className="flex items-center justify-between gap-3 border-t border-white/10 pt-5">
        {prevTopic ? (
          <Link
            to={`/it/topic/${prevTopic.id}`}
            className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#14181C] px-3.5 py-2 text-xs font-medium text-[#F5F6F7] hover:bg-[#1B2025]"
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
            className="inline-flex items-center gap-2 rounded-md bg-[#B5F36A] px-3.5 py-2 text-xs font-semibold text-[#0B0D0F] transition-colors hover:bg-[#a5e658]"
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
