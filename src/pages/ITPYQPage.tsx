import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import { IT_EXAM_META } from '../data/syllabus';
import BlurText from '../components/BlurText';

export function ITPYQPage() {
  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-xs text-[#A7B3CC]">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to="/" className="hover:text-[#F3F6FF]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link to="/it" className="hover:text-[#F3F6FF]">
              {IT_EXAM_META.title}
            </Link>
          </li>
          <li>/</li>
          <li className="text-[#F3F6FF]">Previous-Year Questions</li>
        </ol>
      </nav>

      <section className="rounded-2xl border border-dashed border-[#8B9CFF]/30 bg-[#121A2B]/80 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#F4C95D]/30 bg-[#19243A] text-[#F4C95D]">
          <FileText className="h-6 w-6" />
        </div>
        <BlurText
          text="Previous-Year Questions"
          animateBy="words"
          trigger="load"
          stepDuration={0.16}
          className="mt-4 justify-center text-2xl font-bold tracking-tight text-[#F3F6FF]"
        />
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#A7B3CC]">
          Coming Soon
        </p>

        <div className="mt-6">
          <Link
            to="/it"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#19243A] px-4 py-2.5 text-sm font-medium text-[#F3F6FF] hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to {IT_EXAM_META.title}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
