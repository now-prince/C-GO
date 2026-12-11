import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BookOpenCheck,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { IT_SECTIONS } from '../data/syllabus';
import { IT_QUESTION_ANSWERS } from '../data/it/questionAnswers';
import BlurText from '../components/BlurText';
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
      <nav aria-label="Breadcrumb" className="text-xs text-[#A7B3CC]">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to="/" className="hover:text-[#F3F6FF]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link to="/it" className="hover:text-[#F3F6FF]">
              Fundamentals of IT
            </Link>
          </li>
          <li>/</li>
          <li className="text-[#F3F6FF]">Question Answers</li>
        </ol>
      </nav>

      <header className="space-y-2 rounded-2xl border border-[#8B9CFF]/25 bg-[#121A2B] p-5 sm:p-6">
        <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#55D6BE]">
          <BookOpenCheck className="h-4 w-4" />
          CENTRAL EXAMINATION BANK
        </div>
        <BlurText
          text="Question Answers (Sections A – D)"
          animateBy="words"
          trigger="load"
          stepDuration={0.16}
          className="text-2xl font-bold tracking-tight text-[#F3F6FF]"
        />
        <p className="text-xs leading-relaxed text-[#A7B3CC] sm:text-sm">
          Direct, syllabus-grounded examination questions and model answers
          organised topic by topic.
        </p>
      </header>

      {/* Section Filter & Expand/Collapse Controls */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedSection('all')}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedSection === 'all'
                ? 'border-[#55D6BE]/40 bg-[#55D6BE]/15 text-[#55D6BE]'
                : 'border-white/10 bg-[#121A2B] text-[#A7B3CC] hover:text-[#F3F6FF]'
            }`}
          >
            All
          </button>
          {IT_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => setSelectedSection(sec.id)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedSection === sec.id
                  ? 'border-[#55D6BE]/40 bg-[#55D6BE]/15 text-[#55D6BE]'
                  : 'border-white/10 bg-[#121A2B] text-[#A7B3CC] hover:text-[#F3F6FF]'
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
            className="rounded-lg border border-white/10 bg-[#121A2B] px-3 py-1.5 text-xs font-medium text-[#A7B3CC] hover:bg-[#19243A] hover:text-[#F3F6FF]"
          >
            Expand All
          </button>
          <button
            type="button"
            onClick={collapseAllVisible}
            className="rounded-lg border border-white/10 bg-[#121A2B] px-3 py-1.5 text-xs font-medium text-[#A7B3CC] hover:bg-[#19243A] hover:text-[#F3F6FF]"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Sections & Topics */}
      <div className="space-y-7">
        {visibleSections.map((section) => {
          const sectionTopics = IT_QUESTION_ANSWERS.filter(
            (t) => t.sectionId === section.id
          );

          return (
            <section key={section.id} className="space-y-3.5">
              <div className="border-b border-white/10 pb-2">
                <div className="font-mono text-xs font-semibold text-[#55D6BE]">
                  {section.label.toUpperCase()} — QUESTION ANSWERS
                </div>
                <h2 className="text-base font-bold text-[#F3F6FF] sm:text-lg">
                  {section.title}
                </h2>
              </div>

              <div className="space-y-3.5">
                {sectionTopics.map((topicGroup) => (
                  <div
                    key={topicGroup.topicId}
                    className="space-y-3 rounded-xl border border-[#8B9CFF]/20 bg-[#121A2B] p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                      <h3 className="text-sm font-bold text-[#F3F6FF]">
                        <span className="mr-2 font-mono text-xs text-[#8B9CFF]">
                          {String(topicGroup.topicOrder).padStart(2, '0')}
                        </span>
                        {topicGroup.topicTitle}
                      </h3>
                      <Link
                        to={`/it/topic/${topicGroup.topicId}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#55D6BE] hover:underline"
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
                            className="rounded-lg border border-white/10 bg-[#19243A]/70 p-3.5 sm:p-4"
                          >
                            <button
                              type="button"
                              onClick={() => toggleAnswer(q.id)}
                              aria-expanded={isOpen}
                              className="flex w-full items-start justify-between gap-3 text-left"
                            >
                              <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-mono text-[11px] font-semibold text-[#55D6BE]">
                                    Q{qIdx + 1}
                                  </span>
                                  {q.marks && (
                                    <span className="rounded bg-[#121A2B] px-1.5 py-0.5 font-mono text-[10px] text-[#A7B3CC]">
                                      {q.marks}
                                    </span>
                                  )}
                                </div>
                                <div className="text-sm font-medium text-[#F3F6FF]">
                                  {q.question}
                                </div>
                              </div>
                              {isOpen ? (
                                <ChevronUp className="mt-1 h-4 w-4 shrink-0 text-[#A7B3CC]" />
                              ) : (
                                <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-[#A7B3CC]" />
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
                                  <div className="mt-3 space-y-2 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#F3F6FF]">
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
