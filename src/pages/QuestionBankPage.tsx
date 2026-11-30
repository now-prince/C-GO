import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { SECTIONS, getTopicsBySection } from '../data/syllabus';
import type { SectionId } from '../types/syllabus';
import { CodeBlock } from '../components/CodeBlock';

export function QuestionBankPage() {
  const [selectedSection, setSelectedSection] = useState<'all' | SectionId>(
    'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [openQuestionIds, setOpenQuestionIds] = useState<
    Record<string, boolean>
  >({});

  const toggleQuestion = (id: string) => {
    setOpenQuestionIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredSections = useMemo(() => {
    return SECTIONS.filter(
      (section) => selectedSection === 'all' || section.id === selectedSection
    ).map((section) => {
      const topics = getTopicsBySection(section.id).map((topic) => {
        const questions = (topic.content?.questions ?? []).filter((qa) => {
          if (!normalizedQuery) return true;
          return (
            qa.question.toLowerCase().includes(normalizedQuery) ||
            qa.answer.toLowerCase().includes(normalizedQuery) ||
            topic.title.toLowerCase().includes(normalizedQuery)
          );
        });
        return { topic, questions };
      });
      return { section, topics };
    });
  }, [selectedSection, normalizedQuery]);

  const totalQuestions = useMemo(
    () =>
      filteredSections.reduce(
        (sum, sec) =>
          sum + sec.topics.reduce((tSum, item) => tSum + item.questions.length, 0),
        0
      ),
    [filteredSections]
  );

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7]">
          Question Bank
        </h1>
        <p className="text-sm text-[#9BA3AB]">
          Exam-oriented questions and complete model answers organised by
          syllabus section and topic.
        </p>
      </header>

      {/* Filter and Search Controls */}
      <div className="flex flex-col gap-3 rounded-lg border border-white/10 bg-[#14181C] p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#9BA3AB]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions, topics, or keywords..."
            className="w-full rounded-md border border-white/10 bg-[#0B0D0F] py-2 pr-3 pl-9 text-sm text-[#F5F6F7] placeholder-[#9BA3AB]/60 focus:border-[#B5F36A]/50 focus:outline-none"
          />
        </div>

        <select
          value={selectedSection}
          onChange={(e) =>
            setSelectedSection(e.target.value as 'all' | SectionId)
          }
          aria-label="Filter by section"
          className="rounded-md border border-white/10 bg-[#0B0D0F] px-3 py-2 text-sm text-[#F5F6F7] focus:border-[#B5F36A]/50 focus:outline-none"
        >
          <option value="all">All Sections</option>
          {SECTIONS.map((s) => (
            <option key={s.id} value={s.id}>
              Section {s.code}: {s.title}
            </option>
          ))}
        </select>
      </div>

      {totalQuestions === 0 && (
        <div className="rounded-lg border border-dashed border-white/15 bg-[#14181C]/60 p-6 text-sm text-[#9BA3AB]">
          {normalizedQuery
            ? 'No questions match your search filter.'
            : 'Question bank entries will appear here as Phase 2 educational content is populated for each topic.'}
        </div>
      )}

      {/* Sections & Topics */}
      <div className="space-y-8">
        {filteredSections.map(({ section, topics }) => (
          <section key={section.id} className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <h2 className="text-lg font-semibold text-[#F5F6F7]">
                Section {section.code}: {section.title}
              </h2>
              <Link
                to={`/section/${section.id}`}
                className="text-xs font-medium text-[#B5F36A] hover:underline"
              >
                Open Section
              </Link>
            </div>

            <div className="space-y-4">
              {topics.map(({ topic, questions }) => (
                <div
                  key={topic.id}
                  className="rounded-lg border border-white/10 bg-[#14181C] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link
                      to={`/topic/${topic.id}`}
                      className="text-sm font-semibold text-[#F5F6F7] hover:text-[#B5F36A]"
                    >
                      {section.code}.{topic.orderInSection} {topic.title}
                    </Link>
                    <span className="font-mono text-xs text-[#9BA3AB]">
                      {questions.length}{' '}
                      {questions.length === 1 ? 'question' : 'questions'}
                    </span>
                  </div>

                  {questions.length === 0 ? (
                    <p className="mt-2 text-xs text-[#9BA3AB]">
                      {topic.isContentReady
                        ? 'No matching questions in this topic.'
                        : 'Questions scheduled for Phase 2.'}
                    </p>
                  ) : (
                    <div className="mt-3 space-y-2">
                      {questions.map((qa, idx) => {
                        const isOpen = !!openQuestionIds[qa.id];
                        return (
                          <div
                            key={qa.id}
                            className="overflow-hidden rounded-md border border-white/10 bg-[#0B0D0F]/50"
                          >
                            <button
                              type="button"
                              onClick={() => toggleQuestion(qa.id)}
                              className="flex w-full items-start justify-between gap-3 p-3 text-left hover:bg-[#1B2025]"
                              aria-expanded={isOpen}
                            >
                              <div>
                                <span className="font-mono text-[11px] text-[#B5F36A]">
                                  Q{idx + 1} · {qa.category}
                                </span>
                                <div className="mt-0.5 text-sm font-medium text-[#F5F6F7]">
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
                              <div className="space-y-3 border-t border-white/10 p-3 text-sm leading-relaxed text-[#F5F6F7]/90">
                                <p className="whitespace-pre-line">
                                  {qa.answer}
                                </p>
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
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
