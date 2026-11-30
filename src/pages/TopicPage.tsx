import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Layers,
} from 'lucide-react';
import {
  TOPICS,
  getAdjacentTopics,
  getSectionById,
  getTopicById,
  getTopicsBySection,
} from '../data/syllabus';
import { useProgress } from '../context/ProgressContext';
import { CodeBlock } from '../components/CodeBlock';

export function TopicPage() {
  const { topicId } = useParams<{ topicId: string }>();
  const topic = topicId ? getTopicById(topicId) : undefined;
  const { isTopicCompleted, toggleTopicCompletion } = useProgress();
  const [openQuestionIds, setOpenQuestionIds] = useState<
    Record<string, boolean>
  >({});

  if (!topic) {
    return (
      <div className="rounded-lg border border-white/10 bg-[#14181C] p-6 text-center">
        <h1 className="text-lg font-semibold text-[#F5F6F7]">
          Topic not found
        </h1>
        <p className="mt-2 text-sm text-[#9BA3AB]">
          The requested syllabus topic could not be located.
        </p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#1B2025] px-4 py-2 text-sm font-medium text-[#F5F6F7] hover:bg-white/10"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    );
  }

  const section = getSectionById(topic.sectionId);
  const sectionTopics = getTopicsBySection(topic.sectionId);
  const { previous, next } = getAdjacentTopics(topic.id);
  const completed = isTopicCompleted(topic.id);

  const toggleQuestion = (qId: string) => {
    setOpenQuestionIds((prev) => ({ ...prev, [qId]: !prev[qId] }));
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
          {section && (
            <>
              <li>
                <Link
                  to={`/section/${section.id}`}
                  className="hover:text-[#F5F6F7]"
                >
                  Section {section.code}: {section.title}
                </Link>
              </li>
              <li>/</li>
            </>
          )}
          <li className="text-[#F5F6F7]">{topic.title}</li>
        </ol>
      </nav>

      {/* Topic Header */}
      <header className="rounded-lg border border-white/10 bg-[#14181C] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9BA3AB]">
          <span className="font-mono text-[#B5F36A]">
            {section ? `SECTION ${section.code}` : ''} · TOPIC{' '}
            {topic.orderInSection} OF {sectionTopics.length}
          </span>
          <span className="font-mono">
            Syllabus {topic.globalOrder} / {TOPICS.length}
          </span>
        </div>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#F5F6F7] sm:text-3xl">
          {topic.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#9BA3AB]">
          {topic.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => toggleTopicCompletion(topic.id)}
            className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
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

      {/* Lesson Content or Phase 1 Pending Notice */}
      {!topic.isContentReady || !topic.content ? (
        <section className="rounded-lg border border-dashed border-white/15 bg-[#14181C]/60 p-6">
          <div className="flex items-start gap-3">
            <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[#B5F36A]" />
            <div>
              <h2 className="text-base font-semibold text-[#F5F6F7]">
                Lesson Structure Ready — Content Scheduled for Phase 2
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#9BA3AB]">
                This topic is registered in its exact syllabus position (
                {section?.code}.{topic.orderInSection}). Full beginner-friendly
                explanations, exam-ready definitions, C syntax, complete
                programs with outputs, Q&amp;A bank, and quick revision notes
                will be populated in Phase 2.
              </p>
            </div>
          </div>
        </section>
      ) : (
        <div className="space-y-8">
          {/* 1. Topic Introduction */}
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#F5F6F7]">
              Introduction
            </h2>
            <p className="text-sm leading-relaxed text-[#9BA3AB] sm:text-base">
              {topic.content.introduction}
            </p>
          </section>

          {/* 2. Simple Explanation */}
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#F5F6F7]">
              Simple Explanation
            </h2>
            <p className="text-sm leading-relaxed text-[#F5F6F7]/90 sm:text-base">
              {topic.content.simpleExplanation}
            </p>
          </section>

          {/* 3. Exam-Ready Definition */}
          <section className="rounded-lg border-l-2 border-[#B5F36A] bg-[#14181C] p-4">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#B5F36A]">
              Exam-Ready Definition
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#F5F6F7] sm:text-base">
              {topic.content.examDefinition}
            </p>
          </section>

          {/* 4. Detailed Explanation & Subtopics */}
          {topic.content.detailedExplanation.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-[#F5F6F7]">
                Detailed Explanation
              </h2>
              <div className="space-y-3 text-sm leading-relaxed text-[#F5F6F7]/90 sm:text-base">
                {topic.content.detailedExplanation.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>
          )}

          {topic.content.subtopics.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-lg font-semibold text-[#F5F6F7]">
                Key Concepts &amp; Subtopics
              </h2>
              <div className="space-y-4">
                {topic.content.subtopics.map((sub, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-white/10 bg-[#14181C] p-4"
                  >
                    <h3 className="text-base font-semibold text-[#F5F6F7]">
                      {sub.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#9BA3AB]">
                      {sub.explanation}
                    </p>
                    {sub.points && sub.points.length > 0 && (
                      <ul className="mt-2.5 list-disc space-y-1 pl-5 text-sm text-[#F5F6F7]/90">
                        {sub.points.map((pt, pIdx) => (
                          <li key={pIdx}>{pt}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 5. Syntax */}
          {topic.content.syntax && topic.content.syntax.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-lg font-semibold text-[#F5F6F7]">Syntax</h2>
              <div className="space-y-4">
                {topic.content.syntax.map((item, idx) => (
                  <div key={idx} className="space-y-2">
                    <h3 className="text-sm font-medium text-[#F5F6F7]">
                      {item.label}
                    </h3>
                    <CodeBlock code={item.syntax} title={item.label} />
                    {item.notes && (
                      <p className="text-xs text-[#9BA3AB]">{item.notes}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Diagrams */}
          {topic.content.diagrams && topic.content.diagrams.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-lg font-semibold text-[#F5F6F7]">
                Diagrams &amp; Visuals
              </h2>
              <div className="space-y-4">
                {topic.content.diagrams.map((diag, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-white/10 bg-[#14181C] p-4"
                  >
                    <h3 className="text-sm font-semibold text-[#F5F6F7]">
                      {diag.title}
                    </h3>
                    <pre className="mt-3 overflow-x-auto rounded bg-[#0B0D0F] p-3 font-mono text-xs leading-relaxed text-[#F5F6F7]">
                      {diag.content}
                    </pre>
                    {diag.caption && (
                      <p className="mt-2 text-xs text-[#9BA3AB]">
                        {diag.caption}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 6. Examples & Complete Programs */}
          {topic.content.examples && topic.content.examples.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-lg font-semibold text-[#F5F6F7]">
                Examples &amp; Programs
              </h2>
              {topic.content.examples.map((ex, idx) => (
                <div
                  key={idx}
                  className="space-y-3 rounded-lg border border-white/10 bg-[#14181C] p-5"
                >
                  <h3 className="text-base font-semibold text-[#F5F6F7]">
                    Example {idx + 1}: {ex.title}
                  </h3>
                  <p className="text-sm text-[#9BA3AB]">{ex.problemStatement}</p>

                  <CodeBlock
                    code={ex.code}
                    title={`example_${idx + 1}.c`}
                    expectedOutput={ex.expectedOutput}
                  />

                  <div className="space-y-2 pt-1 text-sm">
                    <div>
                      <span className="font-semibold text-[#F5F6F7]">
                        Approach:{' '}
                      </span>
                      <span className="text-[#9BA3AB]">{ex.approach}</span>
                    </div>
                    {ex.lineExplanations.length > 0 && (
                      <div>
                        <div className="font-semibold text-[#F5F6F7]">
                          Key Statements:
                        </div>
                        <ul className="mt-1 list-disc space-y-1 pl-5 text-[#9BA3AB]">
                          {ex.lineExplanations.map((line, lIdx) => (
                            <li key={lIdx}>{line}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {ex.edgeCases && ex.edgeCases.length > 0 && (
                      <div>
                        <div className="font-semibold text-[#F5F6F7]">
                          Edge Cases &amp; Common Mistakes:
                        </div>
                        <ul className="mt-1 list-disc space-y-1 pl-5 text-[#9BA3AB]">
                          {ex.edgeCases.map((edge, eIdx) => (
                            <li key={eIdx}>{edge}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* 7. Questions and Answers */}
          {topic.content.questions.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-lg font-semibold text-[#F5F6F7]">
                Exam Questions &amp; Model Answers
              </h2>
              <div className="space-y-2.5">
                {topic.content.questions.map((qa, idx) => {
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
                        <div className="space-y-3 border-t border-white/10 bg-[#0B0D0F]/50 p-4 text-sm leading-relaxed text-[#F5F6F7]/90">
                          <p className="whitespace-pre-line">{qa.answer}</p>
                          {qa.codeSnippet && (
                            <CodeBlock
                              code={qa.codeSnippet}
                              expectedOutput={qa.expectedOutput}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 8. Quick Revision */}
          <section className="space-y-4 rounded-lg border border-white/10 bg-[#14181C] p-5">
            <h2 className="text-lg font-semibold text-[#F5F6F7]">
              Quick Revision Notes
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#9BA3AB]">
              {topic.content.revision.summaryPoints.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>

            {topic.content.revision.importantDistinctions &&
              topic.content.revision.importantDistinctions.length > 0 && (
                <div className="border-t border-white/10 pt-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#B5F36A]">
                    Key Distinctions
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-[#F5F6F7]/90">
                    {topic.content.revision.importantDistinctions.map(
                      (dist, idx) => (
                        <li key={idx}>{dist}</li>
                      )
                    )}
                  </ul>
                </div>
              )}

            {topic.content.revision.examTips &&
              topic.content.revision.examTips.length > 0 && (
                <div className="border-t border-white/10 pt-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#B5F36A]">
                    Exam Tips
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-[#F5F6F7]/90">
                    {topic.content.revision.examTips.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
          </section>
        </div>
      )}

      {/* Sequential Previous / Next Topic Navigation */}
      <nav
        aria-label="Topic navigation"
        className="grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-2"
      >
        {previous ? (
          <Link
            to={`/topic/${previous.id}`}
            className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#14181C] p-4 transition-colors hover:border-[#B5F36A]/40 hover:bg-[#1B2025]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[#9BA3AB]" />
            <div className="min-w-0">
              <div className="text-xs text-[#9BA3AB]">Previous Topic</div>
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
            to={`/topic/${next.id}`}
            className="flex items-center justify-end gap-3 rounded-lg border border-white/10 bg-[#14181C] p-4 text-right transition-colors hover:border-[#B5F36A]/40 hover:bg-[#1B2025]"
          >
            <div className="min-w-0">
              <div className="text-xs text-[#9BA3AB]">Next Topic</div>
              <div className="truncate text-sm font-medium text-[#F5F6F7]">
                {next.title}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#9BA3AB]" />
          </Link>
        ) : (
          <Link
            to="/revision"
            className="flex items-center justify-end gap-3 rounded-lg border border-[#B5F36A]/30 bg-[#B5F36A]/10 p-4 text-right transition-colors hover:bg-[#B5F36A]/15"
          >
            <div className="min-w-0">
              <div className="text-xs text-[#B5F36A]">End of Syllabus</div>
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
