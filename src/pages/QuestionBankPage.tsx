import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { ENGLISH_SECTIONS, getTopicsBySection } from '../data/syllabus';
import type { SectionId } from '../types/syllabus';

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
    return ENGLISH_SECTIONS.filter(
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
          sum +
          sec.topics.reduce((tSum, item) => tSum + item.questions.length, 0),
        0
      ),
    [filteredSections]
  );

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7]">
          Communicative English-I Question Bank
        </h1>
        <p className="text-sm text-[#9BA3AB]">
          Exam-focused questions with concise model answers and memorable
          analogies across Sections A–D.
        </p>
      </header>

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
          {ENGLISH_SECTIONS.map((s) => (
            <option key={s.id} value={s.id}>
              Section {s.code}: {s.title}
            </option>
          ))}
        </select>
      </div>

      {totalQuestions === 0 && (
        <div className="rounded-lg border border-dashed border-white/15 bg-[#14181C]/60 p-6 text-sm text-[#9BA3AB]">
          No questions match your search filter.
        </div>
      )}

      <div className="space-y-8">
        {filteredSections.map(({ section, topics }) => (
          <section key={section.id} className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <h2 className="text-lg font-semibold text-[#F5F6F7]">
                Section {section.code}: {section.title}
              </h2>
              <Link
                to={`/english/section/${section.id}`}
                className="text-xs font-medium text-[#B5F36A] hover:underline"
              >
                Open Section
              </Link>
            </div>

            <div className="space-y-4">
              {topics.map(({ topic, questions }) => {
                if (questions.length === 0) return null;
                return (
                  <div
                    key={topic.id}
                    className="rounded-lg border border-white/10 bg-[#14181C] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Link
                        to={`/english/topic/${topic.id}`}
                        className="text-sm font-semibold text-[#F5F6F7] hover:text-[#B5F36A]"
                      >
                        {section.code}.{topic.orderInSection} {topic.title}
                      </Link>
                      <span className="font-mono text-xs text-[#9BA3AB]">
                        {questions.length}{' '}
                        {questions.length === 1 ? 'question' : 'questions'}
                      </span>
                    </div>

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
                              <div className="border-t border-white/10 p-3 text-sm leading-relaxed text-[#F5F6F7]/90">
                                {renderAnswerWithAnalogy(qa.answer)}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
