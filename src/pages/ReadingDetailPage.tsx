import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
} from 'lucide-react';
import {
  ACADEMIC_READINGS,
  getAdjacentReadings,
  getReadingById,
} from '../data/readings';
import { useProgress } from '../context/ProgressContext';

export function ReadingDetailPage() {
  const { readingId } = useParams<{ readingId: string }>();
  const reading = readingId ? getReadingById(readingId) : undefined;
  const { isReadingCompleted, toggleReadingCompletion } = useProgress();
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});

  if (!reading) {
    return (
      <div className="rounded-lg border border-white/10 bg-[#14181C] p-6 text-center">
        <h1 className="text-lg font-semibold text-[#F5F6F7]">
          Reading not found
        </h1>
        <Link
          to="/english/readings"
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#1B2025] px-4 py-2 text-sm font-medium text-[#F5F6F7] hover:bg-white/10"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Academic Readings
        </Link>
      </div>
    );
  }

  const { previous, next } = getAdjacentReadings(reading.id);
  const completed = isReadingCompleted(reading.id);

  const toggleAnswer = (key: string) => {
    setOpenAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <article className="space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs text-[#9BA3AB]">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to="/" className="hover:text-[#F5F6F7]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link to="/english" className="hover:text-[#F5F6F7]">
              Communicative English
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link to="/english/readings" className="hover:text-[#F5F6F7]">
              Academic Readings
            </Link>
          </li>
          <li>/</li>
          <li className="text-[#F5F6F7]">{reading.title}</li>
        </ol>
      </nav>

      <header className="rounded-lg border border-white/10 bg-[#14181C] p-6">
        <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#9BA3AB]">
          <span className="text-[#B5F36A]">{reading.label}</span>
          <span>
            Reading {reading.globalOrder} / {ACADEMIC_READINGS.length}
          </span>
        </div>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#F5F6F7] sm:text-3xl">
          {reading.title}
        </h1>

        <div className="mt-5">
          <button
            type="button"
            onClick={() => toggleReadingCompletion(reading.id)}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              completed
                ? 'border border-[#B5F36A]/40 bg-[#B5F36A]/15 text-[#B5F36A]'
                : 'border border-white/10 bg-[#1B2025] text-[#F5F6F7] hover:bg-white/10'
            }`}
          >
            {completed ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                <span>Completed</span>
              </>
            ) : (
              <>
                <Circle className="h-4 w-4 text-[#9BA3AB]" />
                <span>Mark as Completed</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* PART A: Complete Original Reading */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#F5F6F7]">
          A. {reading.isFullOriginalText ? 'Complete Original Reading' : 'Reading Text & Study Excerpt'}
        </h2>
        {reading.sourceNote && (
          <p className="text-xs text-[#9BA3AB]">{reading.sourceNote}</p>
        )}
        <div className="space-y-4 rounded-lg border border-white/10 bg-[#14181C] p-5 text-sm leading-relaxed text-[#F5F6F7]/90 sm:text-base">
          {reading.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </section>

      {/* PART B: Questions Given in the Textbook */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#F5F6F7]">
          B. Questions Given in the Textbook
        </h2>
        <div className="space-y-3">
          {reading.textbookQuestions.map((tq, idx) => {
            const key = `tb-${idx}`;
            const isOpen = openAnswers[key] ?? true;
            return (
              <div
                key={key}
                className="overflow-hidden rounded-lg border border-white/10 bg-[#14181C]"
              >
                <button
                  type="button"
                  onClick={() => toggleAnswer(key)}
                  className="flex w-full items-start justify-between gap-3 p-4 text-left hover:bg-[#1B2025]"
                  aria-expanded={isOpen}
                >
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-[#F5F6F7] sm:text-base">
                      {tq.question}
                    </div>
                    {tq.options && (
                      <ul className="space-y-1 pl-2 text-sm text-[#9BA3AB]">
                        {tq.options.map((opt, oIdx) => (
                          <li key={oIdx}>{opt}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {isOpen ? (
                    <ChevronUp className="mt-1 h-4 w-4 shrink-0 text-[#9BA3AB]" />
                  ) : (
                    <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-[#9BA3AB]" />
                  )}
                </button>
                {isOpen && (
                  <div className="border-t border-white/10 bg-[#0B0D0F]/50 p-4 text-sm leading-relaxed text-[#B5F36A]">
                    <span className="font-semibold">Answer: </span>
                    <span className="whitespace-pre-line text-[#F5F6F7]">
                      {tq.answer}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* PART C: Additional Exam-Relevant Questions */}
      {reading.additionalQuestions.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#F5F6F7]">
            C. Additional Exam-Relevant Questions
          </h2>
          <div className="space-y-3">
            {reading.additionalQuestions.map((aq, idx) => {
              const key = `add-${idx}`;
              const isOpen = !!openAnswers[key];
              return (
                <div
                  key={key}
                  className="overflow-hidden rounded-lg border border-white/10 bg-[#14181C]"
                >
                  <button
                    type="button"
                    onClick={() => toggleAnswer(key)}
                    className="flex w-full items-start justify-between gap-3 p-4 text-left hover:bg-[#1B2025]"
                    aria-expanded={isOpen}
                  >
                    <div className="text-sm font-medium text-[#F5F6F7] sm:text-base">
                      {idx + 1}. {aq.question}
                    </div>
                    {isOpen ? (
                      <ChevronUp className="mt-1 h-4 w-4 shrink-0 text-[#9BA3AB]" />
                    ) : (
                      <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-[#9BA3AB]" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/10 bg-[#0B0D0F]/50 p-4 text-sm leading-relaxed text-[#F5F6F7]">
                      <span className="font-semibold text-[#B5F36A]">
                        Answer:{' '}
                      </span>
                      {aq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* PART D: Reading Summary */}
      <section className="rounded-lg border-l-2 border-[#B5F36A] bg-[#14181C] p-5">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#B5F36A]">
          D. Reading Summary
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#F5F6F7] sm:text-base">
          {reading.summary}
        </p>
      </section>

      {/* Sequential Navigation */}
      <nav
        aria-label="Reading navigation"
        className="grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-2"
      >
        {previous ? (
          <Link
            to={`/english/readings/${previous.id}`}
            className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#14181C] p-4 transition-colors hover:border-[#B5F36A]/40 hover:bg-[#1B2025]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[#9BA3AB]" />
            <div className="min-w-0">
              <div className="text-xs text-[#9BA3AB]">Previous Reading</div>
              <div className="truncate text-sm font-medium text-[#F5F6F7]">
                {previous.title}
              </div>
            </div>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {next ? (
          <Link
            to={`/english/readings/${next.id}`}
            className="flex items-center justify-end gap-3 rounded-lg border border-white/10 bg-[#14181C] p-4 text-right transition-colors hover:border-[#B5F36A]/40 hover:bg-[#1B2025]"
          >
            <div className="min-w-0">
              <div className="text-xs text-[#9BA3AB]">Next Reading</div>
              <div className="truncate text-sm font-medium text-[#F5F6F7]">
                {next.title}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#9BA3AB]" />
          </Link>
        ) : (
          <Link
            to="/english/vocabulary"
            className="flex items-center justify-end gap-3 rounded-lg border border-[#B5F36A]/30 bg-[#B5F36A]/10 p-4 text-right transition-colors hover:bg-[#B5F36A]/15"
          >
            <div className="min-w-0">
              <div className="text-xs text-[#B5F36A]">Next Section</div>
              <div className="truncate text-sm font-medium text-[#F5F6F7]">
                Go to Vocabulary
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#B5F36A]" />
          </Link>
        )}
      </nav>
    </article>
  );
}

