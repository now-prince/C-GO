import { Link } from 'react-router-dom';
import { ArrowLeft, Cpu } from 'lucide-react';
import { ELECTRONICS_EXAM_META } from '../data/syllabus';

export function ElectronicsPage() {
  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-xs text-[#9BA3AB]">
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="hover:text-[#F5F6F7]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li className="text-[#F5F6F7]">{ELECTRONICS_EXAM_META.title}</li>
        </ol>
      </nav>

      <section className="rounded-lg border border-dashed border-white/15 bg-[#14181C]/70 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-[#1B2025] text-[#9BA3AB]">
          <Cpu className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#F5F6F7]">
          {ELECTRONICS_EXAM_META.title}
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#9BA3AB]">
          Syllabus and study material coming soon. Add your syllabus and
          reference files to{' '}
          <code className="rounded bg-[#1B2025] px-1.5 py-0.5 text-xs text-[#F5F6F7]">
            resources/Fundamentals-of-Electronics/
          </code>{' '}
          when ready.
        </p>

        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#1B2025] px-4 py-2 text-sm font-medium text-[#F5F6F7] hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Examinations</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
