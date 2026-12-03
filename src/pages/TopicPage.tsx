import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Copy,
} from 'lucide-react';
import {
  ENGLISH_TOPICS,
  getAdjacentTopics,
  getSectionById,
  getTopicById,
  getTopicsBySection,
} from '../data/syllabus';
import { useProgress } from '../context/ProgressContext';

function renderAnswerWithAnalogy(answer: string) {
  const marker = 'Remember with an analogy:';
  const idx = answer.indexOf(marker);
  if (idx === -1) {
    return <p className="whitespace-pre-line">{answer}</p>;
  }
  const mainText = answer.slice(0, idx).trim();
  const analogyText = answer.slice(idx + marker.length).trim();

  return (
    <div className="space-y-3">
      <p className="whitespace-pre-line">{mainText}</p>
      <div className="rounded-md border border-[#B5F36A]/25 bg-[#B5F36A]/5 px-3.5 py-2.5 text-sm">
        <span className="font-semibold text-[#B5F36A]">
          Remember with an analogy:{' '}
        </span>
        <span className="text-[#F5F6F7]/90">{analogyText}</span>
      </div>
    </div>
  );
}

export function TopicPage() {
  const { topicId } = useParams<{ topicId: string }>();
  const topic = topicId ? getTopicById(topicId) : undefined;
  const { isTopicCompleted, toggleTopicCompletion } = useProgress();
  const [openQuestionIds, setOpenQuestionIds] = useState<
    Record<string, boolean>
  >({});
  const [selectedMcqOptions, setSelectedMcqOptions] = useState<
    Record<string, number>
  >({});
  const [openShortIds, setOpenShortIds] = useState<Record<string, boolean>>({});
  const [copiedFormat, setCopiedFormat] = useState(false);

  if (!topic) {
    return (
      <div className="rounded-lg border border-white/10 bg-[#14181C] p-6 text-center">
        <h1 className="text-lg font-semibold text-[#F5F6F7]">
          Lesson not found
        </h1>
        <Link
          to="/english"
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#1B2025] px-4 py-2 text-sm font-medium text-[#F5F6F7] hover:bg-white/10"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Communicative English-I
        </Link>
      </div>
    );
  }

  const section = getSectionById(topic.sectionId);
  const sectionTopics = getTopicsBySection(topic.sectionId);
  const { previous, next } = getAdjacentTopics(topic.id);
  const completed = isTopicCompleted(topic.id);
  const content = topic.content;

  const toggleQuestion = (qId: string) => {
    setOpenQuestionIds((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const handleCopyTemplate = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedFormat(true);
      window.setTimeout(() => setCopiedFormat(false), 1800);
    } catch {
      // Ignore clipboard fallback
    }
  };

  return (
    <article className="space-y-8">
      {/* Breadcrumbs */}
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
              Communicative English-I
            </Link>
          </li>
          <li>/</li>
          {section && (
            <>
              <li>
                <Link
                  to={`/english/section/${section.id}`}
                  className="hover:text-[#F5F6F7]"
                >
                  Section {section.code}
                </Link>
              </li>
              <li>/</li>
            </>
          )}
          <li className="text-[#F5F6F7]">{topic.title}</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="rounded-lg border border-white/10 bg-[#14181C] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9BA3AB]">
          <span className="font-mono text-[#B5F36A]">
            {section ? `SECTION ${section.code}` : ''} · LESSON{' '}
            {topic.orderInSection} OF {sectionTopics.length}
          </span>
          <span className="font-mono">
            {topic.globalOrder} / {ENGLISH_TOPICS.length}
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7] sm:text-3xl">
            {topic.title}
          </h1>
          {topic.isSupplementary && (
            <span className="rounded border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-xs font-medium text-amber-300">
              Supplementary (PYQ-only)
            </span>
          )}
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[#9BA3AB]">
          {topic.shortDescription}
        </p>

        <div className="mt-5">
          <button
            type="button"
            onClick={() => toggleTopicCompletion(topic.id)}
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

      {content && (
        <div className="space-y-8">
          {/* 1. What it means */}
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#F5F6F7]">
              What it means
            </h2>
            <p className="text-sm leading-relaxed text-[#F5F6F7]/90 sm:text-base">
              {content.whatItMeans}
            </p>
          </section>

          {/* 2. Important points */}
          {content.importantPoints.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-[#F5F6F7]">
                Important points
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#9BA3AB] sm:text-base">
                {content.importantPoints.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </section>
          )}

          {/* 3. Exam-ready answer */}
          {content.examReadyAnswer && (
            <section className="rounded-lg border-l-2 border-[#B5F36A] bg-[#14181C] p-4">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#B5F36A]">
                Exam-Ready Answer
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#F5F6F7] sm:text-base">
                {content.examReadyAnswer}
              </p>
            </section>
          )}

          {/* Vocabulary Items (Section A1) */}
          {content.vocabularyItems && content.vocabularyItems.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-[#F5F6F7]">
                High-Frequency Word List
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {content.vocabularyItems.map((item) => (
                  <div
                    key={item.word}
                    className="rounded-lg border border-white/10 bg-[#14181C] p-4"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-base font-semibold text-[#B5F36A]">
                        {item.word}
                      </span>
                      <span className="font-mono text-xs text-[#9BA3AB]">
                        ({item.partOfSpeech})
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#F5F6F7]">
                      {item.meaning}
                    </p>
                    <p className="mt-1 text-xs text-[#9BA3AB]">
                      <span className="font-medium text-[#F5F6F7]/80">
                        Usage:{' '}
                      </span>
                      {item.usage}
                    </p>
                    <p className="mt-1.5 rounded bg-[#0B0D0F]/60 px-2.5 py-1.5 text-xs italic text-[#F5F6F7]/90">
                      "{item.example}"
                    </p>
                    {item.commonMistake && (
                      <p className="mt-1.5 text-xs text-amber-300/90">
                        Note: {item.commonMistake}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Usage Pairs Table (Section A2) */}
          {content.usagePairs && content.usagePairs.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-[#F5F6F7]">
                Use These vs Avoid These (The Written Word)
              </h2>
              <div className="overflow-x-auto rounded-lg border border-white/10 bg-[#14181C]">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-white/10 bg-[#1B2025] text-xs uppercase text-[#9BA3AB]">
                    <tr>
                      <th className="px-4 py-2.5 text-[#B5F36A]">Use These</th>
                      <th className="px-4 py-2.5 text-red-300">Avoid These</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {content.usagePairs.map((pair, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-2 font-medium text-[#F5F6F7]">
                          {pair.useThis}
                        </td>
                        <td className="px-4 py-2 text-[#9BA3AB]">
                          {pair.avoidThis}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Format Template (Section B) */}
          {content.formatTemplate && (
            <section className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-[#F5F6F7]">
                  {content.formatTemplate.title}
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    void handleCopyTemplate(content.formatTemplate!.template)
                  }
                  className="inline-flex items-center gap-1.5 rounded border border-white/10 bg-[#1B2025] px-2.5 py-1 text-xs font-medium text-[#9BA3AB] hover:text-[#F5F6F7]"
                >
                  {copiedFormat ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#B5F36A]" />
                      <span className="text-[#B5F36A]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Format</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-lg border border-white/10 bg-[#14181C] p-4 font-mono text-xs leading-relaxed text-[#F5F6F7] sm:text-sm">
                {content.formatTemplate.template}
              </pre>
              {content.formatTemplate.parts && (
                <ul className="list-disc space-y-1 pl-5 text-sm text-[#9BA3AB]">
                  {content.formatTemplate.parts.map((part, idx) => (
                    <li key={idx}>{part}</li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {/* Examples / Model Letters / Model Reports */}
          {content.examples && content.examples.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-lg font-semibold text-[#F5F6F7]">
                Examples &amp; Model Answers
              </h2>
              {content.examples.map((ex, idx) => (
                <div
                  key={idx}
                  className="space-y-2.5 rounded-lg border border-white/10 bg-[#14181C] p-5"
                >
                  <h3 className="text-base font-semibold text-[#F5F6F7]">
                    {ex.title}
                  </h3>
                  {ex.prompt && (
                    <p className="text-sm font-medium text-[#B5F36A]">
                      Question: {ex.prompt}
                    </p>
                  )}
                  <pre className="overflow-x-auto whitespace-pre-wrap rounded-md border border-white/10 bg-[#0B0D0F]/70 p-4 font-sans text-sm leading-relaxed text-[#F5F6F7]">
                    {ex.content}
                  </pre>
                  {ex.note && (
                    <p className="text-xs text-[#9BA3AB]">{ex.note}</p>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* Reading Comprehension Passages (Sections C & D) */}
          {content.readingPassages && content.readingPassages.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-lg font-semibold text-[#F5F6F7]">
                Reading Comprehension Practice
              </h2>
              {content.readingPassages.map((rp, rIdx) => (
                <div
                  key={rIdx}
                  className="space-y-5 rounded-lg border border-white/10 bg-[#14181C] p-5"
                >
                  <div>
                    <span className="rounded border border-[#B5F36A]/30 bg-[#B5F36A]/10 px-2 py-0.5 text-[11px] font-medium text-[#B5F36A]">
                      {rp.label}
                    </span>
                    <h3 className="mt-2 text-base font-semibold text-[#F5F6F7]">
                      {rp.title}
                    </h3>
                  </div>

                  <div className="space-y-3 rounded-md border border-white/10 bg-[#0B0D0F]/70 p-4 text-sm leading-relaxed text-[#F5F6F7]/90 sm:text-base">
                    {rp.passage.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>

                  {rp.mcqs && rp.mcqs.length > 0 && (
                    <div className="space-y-4">
                      <h4 className="text-sm font-semibold uppercase tracking-wider text-[#9BA3AB]">
                        Multiple-Choice Questions
                      </h4>
                      {rp.mcqs.map((mcq, mIdx) => {
                        const key = `${rIdx}-${mIdx}`;
                        const chosen = selectedMcqOptions[key];
                        const isAnswered = chosen !== undefined;

                        return (
                          <div
                            key={key}
                            className="space-y-2 rounded-md border border-white/10 bg-[#0B0D0F]/40 p-3.5"
                          >
                            <p className="text-sm font-medium text-[#F5F6F7]">
                              {mIdx + 1}. {mcq.question}
                            </p>
                            <div className="space-y-1.5">
                              {mcq.options.map((opt, oIdx) => {
                                const isSelected = chosen === oIdx;
                                const isCorrect = mcq.correctIndex === oIdx;
                                let btnStyle =
                                  'border-white/10 bg-[#1B2025] text-[#F5F6F7]/90 hover:bg-white/10';
                                if (isAnswered) {
                                  if (isCorrect) {
                                    btnStyle =
                                      'border-[#B5F36A]/50 bg-[#B5F36A]/15 text-[#B5F36A]';
                                  } else if (isSelected) {
                                    btnStyle =
                                      'border-red-400/50 bg-red-400/15 text-red-300';
                                  }
                                }
                                return (
                                  <button
                                    key={oIdx}
                                    type="button"
                                    onClick={() =>
                                      setSelectedMcqOptions((prev) => ({
                                        ...prev,
                                        [key]: oIdx,
                                      }))
                                    }
                                    className={`block w-full rounded border px-3 py-2 text-left text-sm transition-colors ${btnStyle}`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                            {isAnswered && (
                              <p className="pt-1 text-xs leading-relaxed text-[#9BA3AB]">
                                <span className="font-semibold text-[#B5F36A]">
                                  Why:{' '}
                                </span>
                                {mcq.explanation}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {rp.shortQuestions && rp.shortQuestions.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-sm font-semibold uppercase tracking-wider text-[#9BA3AB]">
                        Short-Answer Questions
                      </h4>
                      {rp.shortQuestions.map((sq, sIdx) => {
                        const sKey = `${rIdx}-sq-${sIdx}`;
                        const isOpen = !!openShortIds[sKey];
                        return (
                          <div
                            key={sKey}
                            className="overflow-hidden rounded-md border border-white/10 bg-[#0B0D0F]/40"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setOpenShortIds((prev) => ({
                                  ...prev,
                                  [sKey]: !prev[sKey],
                                }))
                              }
                              className="flex w-full items-center justify-between gap-2 p-3 text-left text-sm font-medium text-[#F5F6F7] hover:bg-[#1B2025]"
                            >
                              <span>
                                {sIdx + 1}. {sq.question}
                              </span>
                              {isOpen ? (
                                <ChevronUp className="h-4 w-4 shrink-0 text-[#9BA3AB]" />
                              ) : (
                                <ChevronDown className="h-4 w-4 shrink-0 text-[#9BA3AB]" />
                              )}
                            </button>
                            {isOpen && (
                              <div className="border-t border-white/10 p-3 text-sm text-[#B5F36A]">
                                {sq.answer}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* Important Questions with Analogies */}
          {content.questions.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-lg font-semibold text-[#F5F6F7]">
                Important Questions &amp; Model Answers
              </h2>
              <div className="space-y-2.5">
                {content.questions.map((qa, idx) => {
                  const isOpen = !!openQuestionIds[qa.id];
                  return (
                    <div
                      key={qa.id}
                      className="overflow-hidden rounded-lg border border-white/10 bg-[#14181C]"
                    >
                      <button
                        type="button"
                        onClick={() => toggleQuestion(qa.id)}
                        className="flex w-full items-start justify-between gap-3 p-4 text-left hover:bg-[#1B2025]"
                        aria-expanded={isOpen}
                      >
                        <div>
                          <span className="font-mono text-xs text-[#B5F36A]">
                            Q{idx + 1} · {qa.category}
                          </span>
                          <div className="mt-1 text-sm font-medium text-[#F5F6F7]">
                            {qa.question}
                          </div>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="mt-1 h-4 w-4 shrink-0 text-[#9BA3AB]" />
                        ) : (
                          <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-[#9BA3AB]" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="border-t border-white/10 bg-[#0B0D0F]/50 p-4 text-sm leading-relaxed text-[#F5F6F7]/90">
                          {renderAnswerWithAnalogy(qa.answer)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Quick Revision */}
          <section className="rounded-lg border border-white/10 bg-[#14181C] p-5">
            <h2 className="text-lg font-semibold text-[#F5F6F7]">
              Quick Revision Notes
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[#9BA3AB]">
              {content.revision.summaryPoints.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          </section>
        </div>
      )}

      {/* Sequential Navigation */}
      <nav
        aria-label="Lesson navigation"
        className="grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-2"
      >
        {previous ? (
          <Link
            to={`/english/topic/${previous.id}`}
            className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#14181C] p-4 transition-colors hover:border-[#B5F36A]/40 hover:bg-[#1B2025]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[#9BA3AB]" />
            <div className="min-w-0">
              <div className="text-xs text-[#9BA3AB]">Previous Lesson</div>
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
            to={`/english/topic/${next.id}`}
            className="flex items-center justify-end gap-3 rounded-lg border border-white/10 bg-[#14181C] p-4 text-right transition-colors hover:border-[#B5F36A]/40 hover:bg-[#1B2025]"
          >
            <div className="min-w-0">
              <div className="text-xs text-[#9BA3AB]">Next Lesson</div>
              <div className="truncate text-sm font-medium text-[#F5F6F7]">
                {next.title}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#9BA3AB]" />
          </Link>
        ) : (
          <Link
            to="/english/revision"
            className="flex items-center justify-end gap-3 rounded-lg border border-[#B5F36A]/30 bg-[#B5F36A]/10 p-4 text-right transition-colors hover:bg-[#B5F36A]/15"
          >
            <div className="min-w-0">
              <div className="text-xs text-[#B5F36A]">All Lessons Complete</div>
              <div className="truncate text-sm font-medium text-[#F5F6F7]">
                Go to Quick Revision
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#B5F36A]" />
          </Link>
        )}
      </nav>
    </article>
  );
}
