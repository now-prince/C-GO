import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { ELECTRONICS_PYQ_PAPERS } from '../data/electronics/pyqs';
import { ElectronicsDiagram } from '../components/ElectronicsDiagrams';

export function ElectronicsPYQPage() {
  const [selectedPaperId, setSelectedPaperId] = useState<string>(
    ELECTRONICS_PYQ_PAPERS[0].id
  );
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>(
    {}
  );

  const activePaper =
    ELECTRONICS_PYQ_PAPERS.find((p) => p.id === selectedPaperId) ??
    ELECTRONICS_PYQ_PAPERS[0];

  const toggleSolution = (key: string) => {
    setOpenSolutions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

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
            <Link to="/electronics" className="hover:text-[#F5F6F7]">
              Fundamentals of Electronics
            </Link>
          </li>
          <li>/</li>
          <li className="text-[#F5F6F7]">Previous-Year Questions</li>
        </ol>
      </nav>

      <header className="space-y-2 rounded-lg border border-white/10 bg-[#14181C] p-6">
        <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#FACC15]">
          <FileText className="h-4 w-4" />
          PREVIOUS-YEAR QUESTIONS (PYQs)
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7]">
          Previous-Year University Question Papers
        </h1>
        <p className="text-sm text-[#9BA3AB]">
          Actual exam questions grouped by paper and section, with complete
          model solutions.
        </p>
      </header>

      {/* Paper Selector */}
      <div className="flex flex-wrap gap-2">
        {ELECTRONICS_PYQ_PAPERS.map((paper) => (
          <button
            key={paper.id}
            type="button"
            onClick={() => setSelectedPaperId(paper.id)}
            className={`rounded-md border px-3.5 py-2 text-left text-xs font-semibold transition-colors ${
              activePaper.id === paper.id
                ? 'border-[#B5F36A]/40 bg-[#B5F36A]/15 text-[#B5F36A]'
                : 'border-white/10 bg-[#14181C] text-[#9BA3AB] hover:text-[#F5F6F7]'
            }`}
          >
            {paper.title}
          </button>
        ))}
      </div>

      {/* Active Paper */}
      <section className="space-y-6 rounded-lg border border-white/10 bg-[#14181C] p-6">
        <div className="space-y-1 border-b border-white/10 pb-4">
          <h2 className="text-lg font-bold text-[#F5F6F7]">
            {activePaper.title}
          </h2>
          <p className="font-mono text-xs text-[#B5F36A]">
            {activePaper.subtitle}
          </p>
          <p className="pt-1 text-xs leading-relaxed text-[#9BA3AB]">
            {activePaper.instructions}
          </p>
        </div>

        <div className="space-y-6">
          {activePaper.sections.map((section, secIdx) => (
            <div key={secIdx} className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                {section.title}
              </h3>

              <div className="space-y-3">
                {section.items.map((item, itemIdx) => {
                  const key = `${activePaper.id}-${secIdx}-${itemIdx}`;
                  const isOpen = !!openSolutions[key];
                  return (
                    <div
                      key={key}
                      className="rounded-md border border-white/10 bg-[#1B2025]/60 p-4"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-bold text-[#B5F36A]">
                              {item.number}
                            </span>
                            {item.marks !== undefined && (
                              <span className="rounded bg-[#14181C] px-2 py-0.5 font-mono text-[10px] text-[#9BA3AB]">
                                {item.marks} Marks
                              </span>
                            )}
                          </div>
                          <p className="text-sm font-medium text-[#F5F6F7]">
                            {item.question}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleSolution(key)}
                          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-white/15 bg-[#14181C] px-3 py-1.5 text-xs font-semibold text-[#F5F6F7] hover:bg-white/10"
                        >
                          <span>{isOpen ? 'Hide Solution' : 'Solution'}</span>
                          {isOpen ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>

                      {isOpen && (
                        <div className="mt-4 space-y-3 border-t border-white/10 pt-3">
                          <div className="space-y-2 text-xs leading-relaxed text-[#F5F6F7]">
                            {item.solution.map((line, lIdx) => (
                              <p key={lIdx}>{line}</p>
                            ))}
                          </div>
                          {item.diagramId && (
                            <ElectronicsDiagram id={item.diagramId} />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
