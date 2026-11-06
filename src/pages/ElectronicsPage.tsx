import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Cpu,
  FileText,
  GitCompare,
} from 'lucide-react';
import { ELECTRONICS_EXAM_META, ELECTRONICS_SECTIONS } from '../data/syllabus';
import {
  ELECTRONICS_TOPICS,
  getElectronicsTopicsBySection,
} from '../data/electronics';
import { NUMERICAL_PRACTICE_CATEGORIES } from '../data/electronics/numericalPractice';
import { ELECTRONICS_PYQ_PAPERS } from '../data/electronics/pyqs';
import { ELECTRONICS_DIFFERENCES } from '../data/electronics/differences';
import { useProgress } from '../context/ProgressContext';
import { ProgressBar } from '../components/ProgressBar';

export function ElectronicsPage() {
  const {
    electronicsProgress,
    getElectronicsSectionProgress,
    nextIncompleteElectronicsTopicId,
  } = useProgress();

  const totalNumericalQuestions = NUMERICAL_PRACTICE_CATEGORIES.reduce(
    (sum, cat) => sum + cat.questions.length,
    0
  );
  const totalPYQItems = ELECTRONICS_PYQ_PAPERS.reduce(
    (sum, paper) =>
      sum + paper.sections.reduce((s, sec) => s + sec.items.length, 0),
    0
  );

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
          <li className="text-[#F5F6F7]">{ELECTRONICS_EXAM_META.title}</li>
        </ol>
      </nav>

      <header className="space-y-4 rounded-lg border border-white/10 bg-[#14181C] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#B5F36A]">
            <Cpu className="h-3.5 w-3.5" />
            {ELECTRONICS_EXAM_META.courseCode}
          </span>
          <span className="text-xs text-[#9BA3AB]">
            {ELECTRONICS_SECTIONS.length} Sections · {ELECTRONICS_TOPICS.length}{' '}
            Topics
          </span>
        </div>

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7]">
            {ELECTRONICS_EXAM_META.title}
          </h1>
          <p className="mt-1 text-sm text-[#9BA3AB]">
            {ELECTRONICS_EXAM_META.programme}
          </p>
        </div>

        <ProgressBar
          completed={electronicsProgress.completed}
          total={electronicsProgress.total}
          label="Syllabus Progress"
        />

        <div className="pt-1">
          <Link
            to={`/electronics/topic/${nextIncompleteElectronicsTopicId}`}
            className="inline-flex items-center gap-2 rounded-md bg-[#B5F36A] px-4 py-2 text-sm font-semibold text-[#0B0D0F] transition-colors hover:bg-[#a5e658]"
          >
            <span>
              {electronicsProgress.completed === 0
                ? 'Start Studying'
                : electronicsProgress.completed === electronicsProgress.total
                  ? 'Review Topics'
                  : 'Continue Studying'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <section className="space-y-3" aria-label="Syllabus Sections">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#9BA3AB]">
          Syllabus Sections (A – D)
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {ELECTRONICS_SECTIONS.map((section) => {
            const topics = getElectronicsTopicsBySection(section.id);
            const stats = getElectronicsSectionProgress(section.id);
            return (
              <Link
                key={section.id}
                to={`/electronics/section/${section.id}`}
                className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#14181C] p-5 transition-colors hover:border-[#B5F36A]/40 hover:bg-[#1B2025]/70"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#B5F36A]">
                      {section.label}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#9BA3AB]">
                      {stats.completed === stats.total && stats.total > 0 && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#B5F36A]" />
                      )}
                      {topics.length} Topics
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#F5F6F7] group-hover:text-[#B5F36A]">
                      {section.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#9BA3AB]">
                      {section.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <ProgressBar
                    completed={stats.completed}
                    total={stats.total}
                    showCount={false}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="space-y-3" aria-label="Practice and Exam Papers">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#9BA3AB]">
          Practice &amp; Previous-Year Papers
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Link
            to="/electronics/numerical-practice"
            className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#14181C] p-5 transition-colors hover:border-[#B5F36A]/40 hover:bg-[#1B2025]/70"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#60A5FA]">
                  <Calculator className="h-4 w-4" />
                  NUMERICAL PRACTICE
                </span>
                <span className="text-xs text-[#9BA3AB]">
                  {totalNumericalQuestions} Problems
                </span>
              </div>
              <h3 className="text-base font-bold text-[#F5F6F7] group-hover:text-[#B5F36A]">
                Step-by-Step Numerical Practice
              </h3>
              <p className="text-xs leading-relaxed text-[#9BA3AB]">
                Topic-wise calculation problems with hidden answers and a Hint
                button that reveals complete board-style worked steps.
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#B5F36A]">
              <span>Open Numerical Practice</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>

          <Link
            to="/electronics/differences"
            className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#14181C] p-5 transition-colors hover:border-[#B5F36A]/40 hover:bg-[#1B2025]/70"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#B5F36A]">
                  <GitCompare className="h-4 w-4" />
                  DIFFERENCES
                </span>
                <span className="text-xs text-[#9BA3AB]">
                  {ELECTRONICS_DIFFERENCES.length} Tables
                </span>
              </div>
              <h3 className="text-base font-bold text-[#F5F6F7] group-hover:text-[#B5F36A]">
                Exam-Focused Comparisons
              </h3>
              <p className="text-xs leading-relaxed text-[#9BA3AB]">
                Direct comparison tables covering key syllabus differences and
                supporting diagrams.
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#B5F36A]">
              <span>Open Differences</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>

          <Link
            to="/electronics/pyqs"
            className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#14181C] p-5 transition-colors hover:border-[#B5F36A]/40 hover:bg-[#1B2025]/70"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#FACC15]">
                  <FileText className="h-4 w-4" />
                  PREVIOUS-YEAR QUESTIONS
                </span>
                <span className="text-xs text-[#9BA3AB]">
                  {ELECTRONICS_PYQ_PAPERS.length} Papers · {totalPYQItems} Qs
                </span>
              </div>
              <h3 className="text-base font-bold text-[#F5F6F7] group-hover:text-[#B5F36A]">
                Solved University Exam Papers
              </h3>
              <p className="text-xs leading-relaxed text-[#9BA3AB]">
                Actual questions from the supplied 2024 BCA &amp; Semester-I
                Digital Electronics papers with complete model solutions.
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#B5F36A]">
              <span>Open Previous-Year Questions</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
