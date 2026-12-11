import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  FileText,
  Monitor,
} from 'lucide-react';
import { IT_EXAM_META, IT_SECTIONS } from '../data/syllabus';
import { getITTopicById } from '../data/it';
import { useProgress } from '../context/ProgressContext';
import { ProgressBar } from '../components/ProgressBar';
import SplitText from '../components/SplitText';
import DotGrid from '../components/DotGrid';
import SpotlightCard from '../components/SpotlightCard';
import CountUp from '../components/CountUp';

export function HomePage() {
  const { itProgress, getITSectionProgress, nextIncompleteITTopicId } =
    useProgress();
  const currentTopic = getITTopicById(nextIncompleteITTopicId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="space-y-8"
    >
      {/* Hero Banner with React Bits DotGrid + SplitText */}
      <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101418] p-6 sm:p-8">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <DotGrid
            dotSize={3}
            gap={22}
            baseColor="#26302B"
            activeColor="#B5F36A"
            opacity={0.5}
            proximity={95}
            clickShock={false}
            intro={false}
            mouseInteraction={true}
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101418] via-[#101418]/75 to-transparent" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B5F36A]/25 bg-[#B5F36A]/10 px-3 py-1 font-mono text-xs font-medium text-[#B5F36A]">
              <Monitor className="h-3.5 w-3.5" />
              {IT_EXAM_META.courseCode} · MCA FYIP Semester-I
            </span>
            <span className="text-xs text-[#9BA3AB]">
              4 Sections · 30 Topics
            </span>
          </div>

          <div className="space-y-2">
            <SplitText
              text="Fundamentals of IT"
              tag="h1"
              effect="rise"
              splitType="words"
              trigger="load"
              duration={0.55}
              delay={50}
              textAlign="left"
              className="text-3xl font-bold tracking-tight text-[#F5F6F7] sm:text-4xl"
            />
            <p className="max-w-xl text-sm leading-relaxed text-[#9BA3AB]">
              Structured digital-textbook notes, separated subtopics, visual
              diagrams, and a central examination question bank tailored for
              Semester-I.
            </p>
          </div>

          {/* Metrics Strip with React Bits CountUp */}
          <div className="grid grid-cols-3 gap-3 border-y border-white/10 py-4">
            <div>
              <div className="font-mono text-xl font-bold text-[#F5F6F7] sm:text-2xl">
                <CountUp to={itProgress.completed} duration={0.7} trigger="load" />
                <span className="text-sm font-normal text-[#9BA3AB]">
                  /{itProgress.total}
                </span>
              </div>
              <div className="text-[11px] text-[#9BA3AB]">Topics Completed</div>
            </div>
            <div>
              <div className="font-mono text-xl font-bold text-[#B5F36A] sm:text-2xl">
                <CountUp
                  to={itProgress.percentage}
                  suffix="%"
                  duration={0.7}
                  trigger="load"
                />
              </div>
              <div className="text-[11px] text-[#9BA3AB]">Syllabus Progress</div>
            </div>
            <div>
              <div className="font-mono text-xl font-bold text-[#F5F6F7] sm:text-2xl">
                <CountUp to={IT_EXAM_META.totalSections} duration={0.6} trigger="load" />
              </div>
              <div className="text-[11px] text-[#9BA3AB]">Exam Sections</div>
            </div>
          </div>

          <ProgressBar
            completed={itProgress.completed}
            total={itProgress.total}
            label="Overall Progress"
          />

          {/* Current / Next Topic Indicator + Primary CTA */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {currentTopic && (
              <div className="min-w-0">
                <div className="text-[11px] font-medium uppercase tracking-wider text-[#9BA3AB]">
                  {itProgress.completed === 0
                    ? 'Start Here'
                    : itProgress.completed === itProgress.total
                      ? 'All Topics Completed'
                      : 'Up Next'}
                </div>
                <div className="truncate text-sm font-semibold text-[#F5F6F7]">
                  {currentTopic.order}. {currentTopic.title}
                </div>
              </div>
            )}

            <Link
              to={`/it/topic/${nextIncompleteITTopicId}`}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#B5F36A] px-5 py-2.5 text-sm font-semibold text-[#0B0D0F] transition-colors hover:bg-[#a5e658]"
            >
              <span>
                {itProgress.completed === 0
                  ? 'Start Learning'
                  : itProgress.completed === itProgress.total
                    ? 'Review Topics'
                    : 'Continue Learning'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Four Syllabus Sections with React Bits SpotlightCard */}
      <section className="space-y-3" aria-label="Syllabus Sections">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#9BA3AB]">
            Course Sections
          </h2>
          <Link
            to="/it"
            className="text-xs font-medium text-[#B5F36A] hover:underline"
          >
            Search all 30 topics →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {IT_SECTIONS.map((section) => {
            const stats = getITSectionProgress(section.id);
            return (
              <Link
                key={section.id}
                to={`/it/section/${section.id}`}
                className="block group"
              >
                <SpotlightCard
                  spotlightColor="rgba(181, 243, 106, 0.14)"
                  intensity={0.75}
                  borderGlow={0.45}
                  theme="dark"
                  className="h-full rounded-xl border border-white/10 bg-[#12161A] p-5 transition-transform duration-200 group-hover:-translate-y-0.5"
                >
                  <div className="flex h-full flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#B5F36A]">
                          {section.label}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-[#9BA3AB]">
                          {stats.completed === stats.total &&
                            stats.total > 0 && (
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#B5F36A]" />
                            )}
                          {stats.completed}/{stats.total}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#F5F6F7] group-hover:text-[#B5F36A]">
                        {section.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#9BA3AB]">
                        {section.description}
                      </p>
                    </div>

                    <ProgressBar
                      completed={stats.completed}
                      total={stats.total}
                      showCount={false}
                    />
                  </div>
                </SpotlightCard>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Study Tools: Central Question Answers + PYQs */}
      <section className="grid gap-4 sm:grid-cols-2" aria-label="Study Tools">
        <Link
          to="/it/questions"
          className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#12161A] p-5 transition-colors hover:border-[#B5F36A]/40 hover:bg-[#171C22]"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#B5F36A]">
              <BookOpenCheck className="h-4 w-4" />
              QUESTION ANSWERS
            </div>
            <div className="text-sm font-bold text-[#F5F6F7] group-hover:text-[#B5F36A]">
              Central Exam Question Bank
            </div>
            <p className="text-xs text-[#9BA3AB]">
              All syllabus-grounded questions &amp; model answers across
              Sections A–D.
            </p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#9BA3AB] group-hover:text-[#B5F36A]" />
        </Link>

        <Link
          to="/it/pyqs"
          className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#12161A] p-5 transition-colors hover:border-white/25 hover:bg-[#171C22]"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#FACC15]">
              <FileText className="h-4 w-4" />
              PREVIOUS-YEAR QUESTIONS
            </div>
            <div className="text-sm font-bold text-[#F5F6F7]">
              University Exam Papers
            </div>
            <p className="text-xs text-[#9BA3AB]">Coming Soon</p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#9BA3AB]" />
        </Link>
      </section>
    </motion.div>
  );
}
