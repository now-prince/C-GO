import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import { IT_EXAM_META } from '../data/syllabus';

export function ITPYQPage() {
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
            <Link to="/it" className="hover:text-[#F5F6F7]">
              {IT_EXAM_META.title}
            </Link>
          </li>
          <li>/</li>
          <li className="text-[#F5F6F7]">Previous-Year Questions</li>
        </ol>
      </nav>

      <section className="rounded-lg border border-dashed border-white/15 bg-[#14181C]/70 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-[#1B2025] text-[#FACC15]">
          <FileText className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#F5F6F7]">
          Previous-Year Questions
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#9BA3AB]">
          Coming Soon
        </p>

        <div className="mt-6">
          <Link
            to="/it"
            className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#1B2025] px-4 py-2 text-sm font-medium text-[#F5F6F7] hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to {IT_EXAM_META.title}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
