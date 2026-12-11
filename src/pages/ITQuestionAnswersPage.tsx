import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpenCheck,
  ChevronDown,
  ChevronUp,
  ArrowRight,
} from 'lucide-react';
import { IT_SECTIONS } from '../data/syllabus';
import { IT_QUESTION_ANSWERS } from '../data/it/questionAnswers';
import type { ITSectionId } from '../types/syllabus';

export function ITQuestionAnswersPage() {
  const [selectedSection, setSelectedSection] = useState<'all' | ITSectionId>(
    'all'
  );
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});

  const toggleAnswer = (id: string) => {
    setOpenAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visibleSections =
    selectedSection === 'all'
      ? IT_SECTIONS
      : IT_SECTIONS.filter((s) => s.id === selectedSection);

  const expandAllVisible = () => {
    const next: Record<string, boolean> = { ...openAnswers };
    for (const sec of visibleSections) {
      for (const topicQ of IT_QUESTION_ANSWERS.filter(
        (t) => t.sectionId === sec.id
      )) {
        for (const q of topicQ.questions) {
          next[q.id] = true;
        }
      }
    }
    setOpenAnswers(next);
  };

  const collapseAllVisible = () => {
    const next: Record<string, boolean> = { ...openAnswers };
    for (const sec of visibleSections) {
      for (const topicQ of IT_QUESTION_ANSWERS.filter(
        (t) => t.sectionId === sec.id
      )) {
        for (const q of topicQ.questions) {
          next[q.id] = false;
        }
      }
    }
    setOpenAnswers(next);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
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
          <li>/</li>
          <li className="text-[#F5F6F7]">Question Answers</li>
        </ol>
      </nav>

      <header className="space-y-2 rounded-xl border border-white/10 bg-[#14181C] p-6">
        <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#B5F36A]">
          <BookOpenCheck className="h-4 w-4" />
          CENTRAL EXAMINATION BANK
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7]">
          Question Answers (Sections A – D)
        </h1>
        <p className="text-sm text-[#9BA3AB]">
          Direct, syllabus-grounded examination questions and model answers
          organised topic by topic across all four sections.
        </p>
      </header>

      {/* Section Filter & Expand/Collapse Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedSection('all')}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedSection === 'all'
                ? 'border-[#B5F36A]/40 bg-[#B5F36A]/15 text-[#B5F36A]'
                : 'border-white/10 bg-[#14181C] text-[#9BA3AB] hover:text-[#F5F6F7]'
            }`}
          >
            All Sections
          </button>
          {IT_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => setSelectedSection(sec.id)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedSection === sec.id
                  ? 'border-[#B5F36A]/40 bg-[#B5F36A]/15 text-[#B5F36A]'
                  : 'border-white/10 bg-[#14181C] text-[#9BA3AB] hover:text-[#F5F6F7]'
              }`}
            >
              {sec.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={expandAllVisible}
            className="rounded-md border border-white/10 bg-[#14181C] px-2.5 py-1.5 text-xs font-medium text-[#9BA3AB] hover:bg-[#1B2025] hover:text-[#F5F6F7]"
          >
            Expand All
          </button>
          <button
            type="button"
            onClick={collapseAllVisible}
            className="rounded-md border border-white/10 bg-[#14181C] px-2.5 py-1.5 text-xs font-medium text-[#9BA3AB] hover:bg-[#1B2025] hover:text-[#F5F6F7]"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Sections & Topics */}
      <div className="space-y-8">
        {visibleSections.map((section) => {
          const sectionTopics = IT_QUESTION_ANSWERS.filter(
            (t) => t.sectionId === section.id
          );

          return (
            <section key={section.id} className="space-y-4">
              <div className="border-b border-white/10 pb-2">
                <div className="font-mono text-xs font-semibold text-[#B5F36A]">
                  {section.label.toUpperCase()} — QUESTION ANSWERS
                </div>
                <h2 className="text-lg font-bold text-[#F5F6F7]">
                  {section.title}
                </h2>
              </div>

              <div className="space-y-4">
                {sectionTopics.map((topicGroup) => (
                  <div
                    key={topicGroup.topicId}
                    className="space-y-3 rounded-xl border border-white/10 bg-[#14181C] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                      <h3 className="text-sm font-bold text-[#F5F6F7]">
                        <span className="mr-2 font-mono text-xs text-[#B5F36A]">
                          {String(topicGroup.topicOrder).padStart(2, '0')}
                        </span>
                        {topicGroup.topicTitle}
                      </h3>
                      <Link
                        to={`/it/topic/${topicGroup.topicId}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#60A5FA] hover:underline"
                      >
                        <span>Study Topic</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>

                    <div className="space-y-2.5">
                      {topicGroup.questions.map((q, qIdx) => {
                        const isOpen = !!openAnswers[q.id];
                        return (
                          <div
                            key={q.id}
                            className="rounded-lg border border-white/10 bg-[#1B2025]/60 p-4"
                          >
                            <button
                              type="button"
                              onClick={() => toggleAnswer(q.id)}
                              aria-expanded={isOpen}
                              className="flex w-full items-start justify-between gap-3 text-left"
                            >
                              <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-mono text-[11px] font-semibold text-[#B5F36A]">
                                    Q{qIdx + 1}
                                  </span>
                                  {q.marks && (
                                    <span className="rounded bg-[#14181C] px-1.5 py-0.5 font-mono text-[10px] text-[#9BA3AB]">
                                      {q.marks}
                                    </span>
                                  )}
                                </div>
                                <div className="text-sm font-medium text-[#F5F6F7]">
                                  {q.question}
                                </div>
                              </div>
                              {isOpen ? (
                                <ChevronUp className="mt-1 h-4 w-4 shrink-0 text-[#9BA3AB]" />
                              ) : (
                                <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-[#9BA3AB]" />
                              )}
                            </button>

                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.18 }}
                                  className="overflow-hidden"
                                >
                                  <div className="mt-3 space-y-2 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#F5F6F7]">
                                    {q.answer.map((para, pIdx) => (
                                      <p key={pIdx}>{para}</p>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </motion.div>
  );
}
