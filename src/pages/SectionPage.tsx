import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { getSectionById, getTopicsBySection } from '../data/syllabus';
import { useProgress } from '../context/ProgressContext';
import { ProgressBar } from '../components/ProgressBar';

export function SectionPage() {
  const { sectionId } = useParams<{ sectionId: string }>();
  const section = sectionId ? getSectionById(sectionId) : undefined;
  const { isTopicCompleted, getSectionProgress } = useProgress();

  if (!section) {
    return (
      <div className="rounded-lg border border-white/10 bg-[#14181C] p-6 text-center">
        <h1 className="text-lg font-semibold text-[#F5F6F7]">
          Section not found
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

  const topics = getTopicsBySection(section.id);
  const stats = getSectionProgress(section.id);

  return (
    <div className="space-y-6">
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
          <li className="text-[#F5F6F7]">Section {section.code}</li>
        </ol>
      </nav>

      <header className="rounded-lg border border-white/10 bg-[#14181C] p-6">
        <div className="font-mono text-xs font-medium text-[#B5F36A]">
          SECTION {section.code} · {section.referenceText}
        </div>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#F5F6F7]">
          {section.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#9BA3AB]">
          {section.description}
        </p>

        <div className="mt-5">
          <ProgressBar
            completed={stats.completed}
            total={stats.total}
            label="Section Progress"
          />
        </div>
      </header>

      <section className="space-y-3" aria-label="Section lessons">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#9BA3AB]">
          Lessons ({topics.length})
        </h2>

        <div className="divide-y divide-white/10 overflow-hidden rounded-lg border border-white/10 bg-[#14181C]">
          {topics.map((topic) => {
            const completed = isTopicCompleted(topic.id);

            return (
              <Link
                key={topic.id}
                to={`/english/topic/${topic.id}`}
                className="group flex items-start justify-between gap-4 p-4 transition-colors hover:bg-[#1B2025]"
              >
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 shrink-0">
                    {completed ? (
                      <CheckCircle2
                        className="h-5 w-5 text-[#B5F36A]"
                        aria-label="Completed"
                      />
                    ) : (
                      <Circle
                        className="h-5 w-5 text-[#9BA3AB]/50"
                        aria-label="Incomplete"
                      />
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-[#9BA3AB]">
                        {section.code}.{topic.orderInSection}
                      </span>
                      <h3 className="text-sm font-semibold text-[#F5F6F7] group-hover:text-[#B5F36A] sm:text-base">
                        {topic.title}
                      </h3>
                      {topic.isSupplementary && (
                        <span className="rounded border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[10px] font-medium text-amber-300">
                          Supplementary (PYQ)
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-[#9BA3AB]">
                      {topic.shortDescription}
                    </p>
                  </div>
                </div>

                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#9BA3AB] transition-transform group-hover:translate-x-0.5 group-hover:text-[#B5F36A]" />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
