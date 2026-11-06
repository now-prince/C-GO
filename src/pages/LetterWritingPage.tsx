import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy } from 'lucide-react';
import {
  FORMAL_LETTER_TEMPLATE,
  LETTER_FORMAT_NOTES,
  LETTER_PYQS,
  MODEL_LETTERS,
} from '../data/letterWriting';

export function LetterWritingPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(FORMAL_LETTER_TEMPLATE);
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
          <li className="text-[#F5F6F7]">Letter Writing</li>
        </ol>
      </nav>

      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7]">
          Letter Writing
        </h1>
        <p className="text-sm text-[#9BA3AB]">
          Standard format, model letters, and solved previous-year questions.
        </p>
      </header>

      {/* A. Standard Letter Format */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-[#F5F6F7]">
            A. Standard Letter Format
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
          {FORMAL_LETTER_TEMPLATE}
        </pre>

        <ul className="list-disc space-y-1 pl-5 text-sm text-[#9BA3AB]">
          {LETTER_FORMAT_NOTES.map((note, idx) => (
            <li key={idx}>{note}</li>
          ))}
        </ul>
      </section>

      {/* B. Model Letters */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-[#F5F6F7]">
          B. Model Letters
        </h2>
        <div className="space-y-4">
          {MODEL_LETTERS.map((letter, idx) => (
            <div
              key={idx}
              className="space-y-2.5 rounded-lg border border-white/10 bg-[#14181C] p-5"
            >
              <h3 className="text-base font-semibold text-[#F5F6F7]">
                {letter.title}
              </h3>
              {letter.prompt && (
                <p className="text-sm font-medium text-[#B5F36A]">
                  {letter.prompt}
                </p>
              )}
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-md border border-white/10 bg-[#0B0D0F]/70 p-4 font-sans text-sm leading-relaxed text-[#F5F6F7]">
                {letter.content}
              </pre>
            </div>
          ))}
        </div>
      </section>

      {/* C. Previous-Year Questions — Solved */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-[#F5F6F7]">
          C. Previous-Year Questions — Solved
        </h2>
        <div className="space-y-4">
          {LETTER_PYQS.map((pyq, idx) => (
            <div
              key={idx}
              className="space-y-2.5 rounded-lg border border-white/10 bg-[#14181C] p-5"
            >
              <div className="font-mono text-xs text-[#B5F36A]">{pyq.year}</div>
              <p className="text-sm font-semibold text-[#F5F6F7]">
                {pyq.question}
              </p>
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-md border border-white/10 bg-[#0B0D0F]/70 p-4 font-sans text-sm leading-relaxed text-[#F5F6F7]">
                {pyq.answer}
              </pre>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

