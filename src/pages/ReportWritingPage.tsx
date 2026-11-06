import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy } from 'lucide-react';
import {
  MODEL_REPORTS,
  REPORT_FORMAT_NOTES,
  REPORT_FORMAT_TEMPLATE,
  REPORT_PYQS,
} from '../data/reportWriting';

export function ReportWritingPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(REPORT_FORMAT_TEMPLATE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard fallback
    }
  };

  return (
    <div className="space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs text-[#9BA3AB]">
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="hover:text-[#F5F6F7]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link to="/english" className="hover:text-[#F5F6F7]">
              Communicative English
            </Link>
          </li>
          <li>/</li>
          <li className="text-[#F5F6F7]">Report Writing</li>
        </ol>
      </nav>

      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7]">
          Report Writing
        </h1>
        <p className="text-sm text-[#9BA3AB]">
          Standard format, model reports, and previous-year paper status.
        </p>
      </header>

      {/* A. Standard Report Format */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-[#F5F6F7]">
            A. Standard Report Format
          </h2>
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center gap-1.5 rounded border border-white/10 bg-[#1B2025] px-2.5 py-1 text-xs font-medium text-[#9BA3AB] hover:text-[#F5F6F7]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#B5F36A]" />
                <span className="text-[#B5F36A]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Format</span>
              </>
            )}
          </button>
        </div>

        <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-white/10 bg-[#14181C] p-5 font-mono text-xs leading-relaxed text-[#F5F6F7] sm:text-sm">
          {REPORT_FORMAT_TEMPLATE}
        </pre>

        <ul className="list-disc space-y-1 pl-5 text-sm text-[#9BA3AB]">
          {REPORT_FORMAT_NOTES.map((note, idx) => (
            <li key={idx}>{note}</li>
          ))}
        </ul>
      </section>

      {/* B. Model Reports */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-[#F5F6F7]">
          B. Model Reports
        </h2>
        <div className="space-y-4">
          {MODEL_REPORTS.map((rep, idx) => (
            <div
              key={idx}
              className="space-y-2.5 rounded-lg border border-white/10 bg-[#14181C] p-5"
            >
              <h3 className="text-base font-semibold text-[#F5F6F7]">
                {rep.title}
              </h3>
              {rep.prompt && (
                <p className="text-sm font-medium text-[#B5F36A]">
                  {rep.prompt}
                </p>
              )}
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-md border border-white/10 bg-[#0B0D0F]/70 p-4 font-sans text-sm leading-relaxed text-[#F5F6F7]">
                {rep.content}
              </pre>
            </div>
          ))}
        </div>
      </section>

      {/* C. Previous-Year Questions — Solved */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#F5F6F7]">
          C. Previous-Year Questions — Solved
        </h2>
        {REPORT_PYQS.length === 0 ? (
          <div className="rounded-lg border border-dashed border-white/15 bg-[#14181C]/60 p-5 text-sm text-[#9BA3AB]">
            No standalone Report Writing question appeared in the two supplied
            BCA previous-year papers (2018 &amp; 2024). Report Writing remains a
            core prescribed topic in ENL1001 Section B—use the standard format
            and model reports above for preparation.
          </div>
        ) : (
          <div className="space-y-4">
            {REPORT_PYQS.map((pyq, idx) => (
              <div
                key={idx}
                className="space-y-2.5 rounded-lg border border-white/10 bg-[#14181C] p-5"
              >
                <div className="font-mono text-xs text-[#B5F36A]">
                  {pyq.year}
                </div>
                <p className="text-sm font-semibold text-[#F5F6F7]">
                  {pyq.question}
                </p>
                <pre className="overflow-x-auto whitespace-pre-wrap rounded-md border border-white/10 bg-[#0B0D0F]/70 p-4 font-sans text-sm leading-relaxed text-[#F5F6F7]">
                  {pyq.answer}
                </pre>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

