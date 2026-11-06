import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator } from 'lucide-react';
import { NUMERICAL_PRACTICE_CATEGORIES } from '../data/electronics/numericalPractice';

export function ElectronicsNumericalPage() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const toggleHint = (questionId: string) => {
    setRevealedIds((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  const visibleCategories =
    selectedCategoryId === 'all'
      ? NUMERICAL_PRACTICE_CATEGORIES
      : NUMERICAL_PRACTICE_CATEGORIES.filter(
          (c) => c.id === selectedCategoryId
        );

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
          <li className="text-[#F5F6F7]">Numerical Practice</li>
        </ol>
      </nav>

      <header className="space-y-2 rounded-lg border border-white/10 bg-[#14181C] p-6">
        <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#60A5FA]">
          <Calculator className="h-4 w-4" />
          NUMERICAL PRACTICE
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7]">
          Numerical &amp; Calculation Practice
        </h1>
        <p className="text-sm text-[#9BA3AB]">
          Solve each problem on paper first. Click <strong>Hint</strong> to
          reveal the complete step-by-step worked solution and final answer.
        </p>
      </header>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategoryId('all')}
          className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
            selectedCategoryId === 'all'
              ? 'border-[#B5F36A]/40 bg-[#B5F36A]/15 text-[#B5F36A]'
              : 'border-white/10 bg-[#14181C] text-[#9BA3AB] hover:text-[#F5F6F7]'
          }`}
        >
          All Categories
        </button>
        {NUMERICAL_PRACTICE_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setSelectedCategoryId(category.id)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedCategoryId === category.id
                ? 'border-[#B5F36A]/40 bg-[#B5F36A]/15 text-[#B5F36A]'
                : 'border-white/10 bg-[#14181C] text-[#9BA3AB] hover:text-[#F5F6F7]'
            }`}
          >
            {category.title}
          </button>
        ))}
      </div>

      {/* Questions grouped by category */}
      <div className="space-y-6">
        {visibleCategories.map((category) => (
          <section
            key={category.id}
            className="space-y-3 rounded-lg border border-white/10 bg-[#14181C] p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#B5F36A]">
                  {category.sectionLabel}
                </div>
                <h2 className="text-base font-bold text-[#F5F6F7]">
                  {category.title}
                </h2>
              </div>
              <Link
                to={`/electronics/topic/${category.topicId}`}
                className="text-xs text-[#60A5FA] hover:underline"
              >
                Review Topic →
              </Link>
            </div>

            <div className="space-y-3">
              {category.questions.map((q, index) => {
                const isOpen = !!revealedIds[q.id];
                return (
                  <div
                    key={q.id}
                    className="rounded-md border border-white/10 bg-[#1B2025]/60 p-4"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="text-sm font-medium text-[#F5F6F7]">
                        <span className="mr-2 font-mono text-xs text-[#9BA3AB]">
                          Q{index + 1}.
                        </span>
                        {q.question}
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleHint(q.id)}
                        aria-expanded={isOpen}
                        className={`shrink-0 self-start rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          isOpen
                            ? 'border-[#B5F36A]/40 bg-[#B5F36A]/15 text-[#B5F36A]'
                            : 'border-white/15 bg-[#14181C] text-[#F5F6F7] hover:bg-white/10'
                        }`}
                      >
                        Hint
                      </button>
                    </div>

                    {isOpen && (
                      <div className="mt-4 space-y-2.5 border-t border-white/10 pt-3">
                        {q.formula && (
                          <div className="font-mono text-xs text-[#60A5FA]">
                            Rule / Formula: {q.formula}
                          </div>
                        )}
                        <ol className="list-decimal space-y-1 pl-4 text-xs leading-relaxed text-[#9BA3AB]">
                          {q.steps.map((step, sIdx) => (
                            <li key={sIdx}>{step}</li>
                          ))}
                        </ol>
                        <div className="font-mono text-xs font-semibold text-[#B5F36A]">
                          Final Answer: {q.answer}
                        </div>
                      </div>
                    )}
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
