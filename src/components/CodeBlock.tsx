import { useMemo, useState, type ReactNode } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  expectedOutput?: string;
}

const C_KEYWORDS = new Set([
  'auto',
  'break',
  'case',
  'char',
  'const',
  'continue',
  'default',
  'do',
  'double',
  'else',
  'enum',
  'extern',
  'float',
  'for',
  'goto',
  'if',
  'int',
  'long',
  'register',
  'return',
  'short',
  'signed',
  'sizeof',
  'static',
  'struct',
  'switch',
  'typedef',
  'union',
  'unsigned',
  'void',
  'volatile',
  'while',
  'NULL',
  'EOF',
  'FILE',
  'size_t',
]);

const TOKEN_REGEX =
  /(\/\*[\s\S]*?\*\/|\/\/.*$|^\s*#.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?[fFlLuU]*\b|\b[A-Za-z_]\w*\b)/gm;

function highlightC(code: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;

  for (const match of code.matchAll(TOKEN_REGEX)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      nodes.push(code.slice(lastIndex, index));
    }

    const token = match[0];
    let className: string | undefined;

    if (token.startsWith('/*') || token.startsWith('//')) {
      className = 'text-[#9BA3AB] italic';
    } else if (token.trimStart().startsWith('#')) {
      className = 'text-[#C792EA]';
    } else if (token.startsWith('"') || token.startsWith("'")) {
      className = 'text-[#B5F36A]';
    } else if (/^\d/.test(token)) {
      className = 'text-[#F78C6C]';
    } else if (C_KEYWORDS.has(token)) {
      className = 'text-[#82AAFF] font-medium';
    }

    if (className) {
      nodes.push(
        <span key={key++} className={className}>
          {token}
        </span>
      );
    } else {
      nodes.push(token);
    }

    lastIndex = index + token.length;
  }

  if (lastIndex < code.length) {
    nodes.push(code.slice(lastIndex));
  }

  return nodes;
}

export function CodeBlock({
  code,
  language = 'c',
  title,
  expectedOutput,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const highlighted = useMemo(
    () => (language === 'c' ? highlightC(code) : code),
    [code, language]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-white/10 bg-[#14181C]">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#1B2025] px-3.5 py-2">
        <span className="truncate font-mono text-xs text-[#9BA3AB]">
          {title ? `${title} · ${language}` : language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[32px] shrink-0 items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium text-[#9BA3AB] transition-colors hover:bg-white/5 hover:text-[#F5F6F7] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#B5F36A] motion-reduce:transition-none"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#B5F36A]" />
              <span className="text-[#B5F36A]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto p-3.5">
        <pre className="font-mono text-[13px] leading-relaxed text-[#F5F6F7] sm:text-sm">
          <code>{highlighted}</code>
        </pre>
      </div>

      {expectedOutput && (
        <div className="border-t border-white/10 bg-[#0B0D0F]/85 p-3.5">
          <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9BA3AB]">
            <Terminal className="h-3.5 w-3.5 text-[#B5F36A]" />
            <span>Expected Output</span>
          </div>
          <pre className="overflow-x-auto font-mono text-[13px] leading-relaxed text-[#F5F6F7]">
            {expectedOutput}
          </pre>
        </div>
      )}
    </div>
  );
}
