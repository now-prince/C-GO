import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Lightbulb,
} from 'lucide-react';
import { ELECTRONICS_SECTIONS } from '../data/syllabus';
import {
  ELECTRONICS_TOPICS,
  getElectronicsTopicById,
} from '../data/electronics';
import { useProgress } from '../context/ProgressContext';
import { ElectronicsDiagram } from '../components/ElectronicsDiagrams';

export function ElectronicsTopicPage() {
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();
  const topic = topicId ? getElectronicsTopicById(topicId) : undefined;

  const {
    isElectronicsTopicCompleted,
    markElectronicsTopicCompleted,
    toggleElectronicsTopicCompletion,
  } = useProgress();

  if (!topic) {
    return <Navigate to="/electronics" replace />;
  }

  const section = ELECTRONICS_SECTIONS.find((s) => s.id === topic.sectionId);
  const currentIndex = ELECTRONICS_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic =
    currentIndex > 0 ? ELECTRONICS_TOPICS[currentIndex - 1] : undefined;
  const nextTopic =
    currentIndex >= 0 && currentIndex < ELECTRONICS_TOPICS.length - 1
      ? ELECTRONICS_TOPICS[currentIndex + 1]
      : undefined;

  const completed = isElectronicsTopicCompleted(topic.id);

  const handleNextTopic = () => {
    if (!nextTopic) return;
    markElectronicsTopicCompleted(topic.id);
    navigate(`/electronics/topic/${nextTopic.id}`);
  };

  return (
    <article className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-xs text-[#9BA3AB]">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to="/" className="hover:text-[#F5F6F7]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link to="/electronics" className="hover:text-[#F5F6F7]">
              Electronics
            </Link>
          </li>
          {section && (
            <>
              <li>/</li>
              <li>
                <Link
                  to={`/electronics/section/${section.id}`}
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
            {section?.label} · Topic {topic.order} of{' '}
            {ELECTRONICS_TOPICS.length}
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7]">
            {topic.title}
            {topic.isImportant && (
              <span
                className="ml-2 inline-block align-middle text-base leading-none text-red-500"
                aria-label="Important topic"
                title="Teacher-recommended topic"
              >
                ★
              </span>
            )}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => toggleElectronicsTopicCompletion(topic.id)}
          className={`inline-flex shrink-0 items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
            completed
              ? 'border-[#B5F36A]/40 bg-[#B5F36A]/15 text-[#B5F6F7]'
              : 'border-white/15 bg-[#1B2025] text-[#F5F6F7] hover:bg-white/10'
          }`}
        >
          {completed ? (
            <>
              <CheckCircle2 className="h-4 w-4 text-[#B5F36A]" />
              <span className="text-[#B5F36A]">Completed</span>
            </>
          ) : (
            <>
              <Circle className="h-4 w-4" />
              <span>Mark Complete</span>
            </>
          )}
        </button>
      </header>

      {/* 1. Explanation */}
      <section className="space-y-4 rounded-lg border border-white/10 bg-[#14181C] p-6">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#9BA3AB]">
          Explanation
        </h2>
        <div className="space-y-3 text-sm leading-relaxed text-[#F5F6F7]">
          {topic.explanation.split('\n\n').map((para, idx) => (
            <p key={idx} className="whitespace-pre-line">
              {para}
            </p>
          ))}
        </div>

        {topic.keyPoints && topic.keyPoints.length > 0 && (
          <ul className="space-y-1.5 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#9BA3AB]">
            {topic.keyPoints.map((point, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="text-[#B5F36A]">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* 2. Analogy */}
      <section className="rounded-lg border border-[#B5F36A]/25 bg-[#B5F36A]/5 p-5">
        <div className="flex items-start gap-3">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#B5F36A]" />
          <div className="space-y-1">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#B5F36A]">
              Analogy
            </h2>
            <p className="text-sm leading-relaxed text-[#F5F6F7]">
              {topic.analogy}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Diagrams / Truth Tables */}
      {topic.diagramIds && topic.diagramIds.length > 0 && (
        <section className="space-y-4" aria-label="Diagrams and Truth Tables">
          {topic.diagramIds.map((diagramId) => (
            <ElectronicsDiagram key={diagramId} id={diagramId} />
          ))}
        </section>
      )}

      {/* 4. Numerical Examples */}
      {topic.numericalExamples && topic.numericalExamples.length > 0 && (
        <section className="space-y-4 rounded-lg border border-white/10 bg-[#14181C] p-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
            Numerical Examples
          </h2>
          <div className="space-y-4">
            {topic.numericalExamples.map((ex, idx) => (
              <div
                key={idx}
                className="space-y-2.5 rounded-md border border-white/10 bg-[#1B2025]/60 p-4"
              >
                <div className="text-sm font-medium text-[#F5F6F7]">
                  <span className="mr-2 font-mono text-xs text-[#60A5FA]">
                    Example {idx + 1}:
                  </span>
                  {ex.question}
                </div>
                {ex.formula && (
                  <div className="font-mono text-xs text-[#9BA3AB]">
                    Formula: <span className="text-[#F5F6F7]">{ex.formula}</span>
                  </div>
                )}
                <ol className="list-decimal space-y-1 pl-4 text-xs text-[#9BA3AB]">
                  {ex.steps.map((step, sIdx) => (
                    <li key={sIdx}>{step}</li>
                  ))}
                </ol>
                <div className="font-mono text-xs font-semibold text-[#B5F36A]">
                  Answer: {ex.answer}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Extra Topic Questions (only when genuinely useful) */}
      {topic.extraQuestions && topic.extraQuestions.length > 0 && (
        <section className="space-y-4 rounded-lg border border-white/10 bg-[#14181C] p-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#9BA3AB]">
            Exam-Focus Questions
          </h2>
          <div className="space-y-3">
            {topic.extraQuestions.map((q, idx) => (
              <div
                key={idx}
                className="space-y-1.5 rounded-md border border-white/10 bg-[#1B2025]/50 p-4"
              >
                <div className="text-sm font-medium text-[#F5F6F7]">
                  {q.question}
                </div>
                <p className="text-xs leading-relaxed text-[#9BA3AB]">
                  {q.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Prev / Next Navigation */}
      <footer className="flex items-center justify-between gap-3 border-t border-white/10 pt-5">
        {prevTopic ? (
          <Link
            to={`/electronics/topic/${prevTopic.id}`}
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
    </article>
  );
}
