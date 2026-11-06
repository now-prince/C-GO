import { Link } from 'react-router-dom';
import { GitCompare } from 'lucide-react';
import { ELECTRONICS_DIFFERENCES } from '../data/electronics/differences';
import { ElectronicsDiagram } from '../components/ElectronicsDiagrams';

export function ElectronicsDifferencesPage() {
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
          <li className="text-[#F5F6F7]">Differences</li>
        </ol>
      </nav>

      <header className="space-y-2 rounded-lg border border-white/10 bg-[#14181C] p-6">
        <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#B5F36A]">
          <GitCompare className="h-4 w-4" />
          EXAM-FOCUSED COMPARISONS
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7]">
          Key Differences
        </h1>
        <p className="text-sm text-[#9BA3AB]">
          Direct comparison tables for Semester-I exam questions ({ELECTRONICS_DIFFERENCES.length}{' '}
          topics).
        </p>
      </header>

      {/* Quick jump navigation */}
      <nav
        aria-label="Comparison jump links"
        className="rounded-lg border border-white/10 bg-[#14181C] p-4"
      >
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#9BA3AB]">
          Jump to Comparison
        </div>
        <div className="grid gap-1.5 sm:grid-cols-2">
          {ELECTRONICS_DIFFERENCES.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="truncate rounded px-2 py-1 text-xs text-[#9BA3AB] transition-colors hover:bg-[#1B2025] hover:text-[#B5F36A]"
            >
              {idx + 1}. {item.title}
            </a>
          ))}
        </div>
      </nav>

      {/* Comparison Tables */}
      <div className="space-y-6">
        {ELECTRONICS_DIFFERENCES.map((item, idx) => (
          <section
            key={item.id}
            id={item.id}
            className="scroll-mt-20 space-y-4 rounded-lg border border-white/10 bg-[#14181C] p-5"
          >
            <h2 className="text-base font-bold text-[#F5F6F7]">
              <span className="mr-2 font-mono text-xs text-[#B5F36A]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              {item.title}
            </h2>

            <div className="overflow-x-auto rounded-md border border-white/10">
              <table className="w-full min-w-[460px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-white/15 bg-[#1B2025] text-[#B5F36A]">
                    {item.columns.map((col) => (
                      <th key={col} className="px-3.5 py-2.5 font-semibold">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-[#F5F6F7]">
                  {item.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-white/5">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-3.5 py-2.5 leading-relaxed ${
                            cIdx === 0
                              ? 'font-medium text-[#9BA3AB]'
                              : 'text-[#F5F6F7]'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {item.diagramId && <ElectronicsDiagram id={item.diagramId} />}
          </section>
        ))}
      </div>
    </div>
  );
}
