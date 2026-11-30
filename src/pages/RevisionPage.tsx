import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { SECTIONS, getTopicsBySection } from '../data/syllabus';
import type { SectionId } from '../types/syllabus';
import { useProgress } from '../context/ProgressContext';

export function RevisionPage() {
  const { isTopicCompleted } = useProgress();
  const [selectedSection, setSelectedSection] = useState<'all' | SectionId>(
    'all'
  );

  const visibleSections = SECTIONS.filter(
    (s) => selectedSection === 'all' || s.id === selectedSection
  );

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7]">
          Quick Revision
        </h1>
        <p className="text-sm text-[#9BA3AB]">
          Concise exam revision notes, key definitions, and syntax reminders
          across all 24 syllabus topics.
        </p>
      </header>

      {/* Section Filter Pills */}
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter revision notes by section"
      >
        <button
          type="button"
          onClick={() => setSelectedSection('all')}
          className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
            selectedSection === 'all'
              ? 'bg-[#B5F36A] text-[#0B0D0F]'
              : 'border border-white/10 bg-[#14181C] text-[#9BA3AB] hover:bg-[#1B2025] hover:text-[#F5F6F7]'
          }`}
        >
          All Sections
        </button>
        {SECTIONS.map((sec) => (
          <button
            key={sec.id}
            type="button"
            onClick={() => setSelectedSection(sec.id)}
            className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedSection === sec.id
                ? 'bg-[#B5F36A] text-[#0B0D0F]'
                : 'border border-white/10 bg-[#14181C] text-[#9BA3AB] hover:bg-[#1B2025] hover:text-[#F5F6F7]'
            }`}
          >
            Section {sec.code}
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {visibleSections.map((section) => {
          const topics = getTopicsBySection(section.id);

          return (
            <section key={section.id} className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <h2 className="text-lg font-semibold text-[#F5F6F7]">
                  Section {section.code}: {section.title}
                </h2>
                <Link
                  to={`/section/${section.id}`}
                  className="text-xs font-medium text-[#B5F36A] hover:underline"
                >
                  View Section
                </Link>
              </div>

              <div className="space-y-3">
                {topics.map((topic) => {
                  const completed = isTopicCompleted(topic.id);
                  const revision = topic.content?.revision;

                  return (
                    <div
                      key={topic.id}
                      className="rounded-lg border border-white/10 bg-[#14181C] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          {completed ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B5F36A]" />
                          ) : (
                            <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[#9BA3AB]/50" />
                          )}
                          <h3 className="text-sm font-semibold text-[#F5F6F7] sm:text-base">
                            {section.code}.{topic.orderInSection} {topic.title}
                          </h3>
                        </div>

                        <Link
                          to={`/topic/${topic.id}`}
                          className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#B5F36A] hover:underline"
                        >
                          <span>Lesson</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>

                      {revision ? (
                        <div className="mt-3 space-y-2.5 pl-6.5 text-sm">
                          <ul className="list-disc space-y-1 pl-4 text-[#9BA3AB]">
                            {revision.summaryPoints.map((pt, idx) => (
                              <li key={idx}>{pt}</li>
                            ))}
                          </ul>
                          {revision.importantDistinctions &&
                            revision.importantDistinctions.length > 0 && (
                              <div className="text-xs text-[#F5F6F7]/90">
                                <span className="font-semibold text-[#B5F36A]">
                                  Distinction:{' '}
                                </span>
                                {revision.importantDistinctions.join(' · ')}
                              </div>
                            )}
                          {revision.keySyntax &&
                            revision.keySyntax.length > 0 && (
                              <div className="pt-1">
                                <div className="text-xs font-semibold text-[#F5F6F7]">
                                  Key Syntax:
                                </div>
                                <pre className="mt-1 overflow-x-auto rounded bg-[#0B0D0F] p-2.5 font-mono text-xs text-[#F5F6F7]">
                                  {revision.keySyntax.join('\n')}
                                </pre>
                              </div>
                            )}
                        </div>
                      ) : (
                        <p className="mt-2 pl-6.5 text-xs text-[#9BA3AB]">
                          Revision notes scheduled for Phase 2.
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
