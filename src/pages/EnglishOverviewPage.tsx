import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  FileSpreadsheet,
  Layers,
  Mail,
} from 'lucide-react';
import { ENGLISH_EXAM_META } from '../data/syllabus';
import { ACADEMIC_READINGS } from '../data/readings';
import { VOCABULARY_WORDS } from '../data/vocabulary';
import { useProgress } from '../context/ProgressContext';
import { ProgressBar } from '../components/ProgressBar';

export function EnglishOverviewPage() {
  const { overallProgress } = useProgress();

  const sections = [
    {
      num: '01',
      title: 'Academic Readings',
      description: `All ${ACADEMIC_READINGS.length} prescribed readings from Making Connections (Unit 1 & Unit 2) with complete text/excerpts, textbook Q&As, exam questions, and summaries.`,
      to: '/english/readings',
      icon: BookOpen,
    },
    {
      num: '02',
      title: 'Vocabulary',
      description: `${VOCABULARY_WORDS.length} prescribed words from The Written Word and Making Connections, High-Frequency list, and interactive Flashcards.`,
      to: '/english/vocabulary',
      icon: Layers,
    },
    {
      num: '03',
      title: 'Report Writing',
      description:
        'Standard report format, 3 complete model reports, and previous-year paper status.',
      to: '/english/report-writing',
      icon: FileSpreadsheet,
    },
    {
      num: '04',
      title: 'Letter Writing',
      description:
        'Standard formal letter format, 3 model letters, and solved 2018 & 2024 previous-year questions.',
      to: '/english/letter-writing',
      icon: Mail,
    },
  ];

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
          <li className="text-[#F5F6F7]">{ENGLISH_EXAM_META.title}</li>
        </ol>
      </nav>

      <section className="rounded-lg border border-white/10 bg-[#14181C] p-6">
        <div className="font-mono text-xs font-medium text-[#B5F36A]">
          {ENGLISH_EXAM_META.courseCode} · {ENGLISH_EXAM_META.totalMarks} Marks
          · {ENGLISH_EXAM_META.duration}
        </div>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#F5F6F7]">
          {ENGLISH_EXAM_META.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#9BA3AB]">
          {ENGLISH_EXAM_META.paperPattern}
        </p>

        <div className="mt-5">
          <ProgressBar
            completed={overallProgress.completed}
            total={overallProgress.total}
            label="Academic Readings Completed"
          />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-[#F5F6F7]">
          Study Sections
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {sections.map((sec) => {
            const Icon = sec.icon;
            return (
              <Link
                key={sec.to}
                to={sec.to}
                className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#14181C] p-5 transition-colors hover:border-[#B5F36A]/40 hover:bg-[#1B2025]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#B5F36A]">
                      <Icon className="h-3.5 w-3.5" />
                      SECTION {sec.num}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#9BA3AB] group-hover:text-[#B5F36A]" />
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-[#F5F6F7] group-hover:text-[#B5F36A]">
                    {sec.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#9BA3AB]">
                    {sec.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
