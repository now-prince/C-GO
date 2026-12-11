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
import ShinyText from '../components/ShinyText';

export function HomePage() {
  const { itProgress, getITSectionProgress, nextIncompleteITTopicId } =
    useProgress();
  const currentTopic = getITTopicById(nextIncompleteITTopicId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.26, ease: 'easeOut' }}
      className="space-y-6"
    >
      {/* Compact Mobile-First Hero with Visible DotGrid + ShinyText + SplitText + CountUp */}
      <section className="relative overflow-hidden rounded-2xl border border-[#8B9CFF]/25 bg-[#121A2B] p-5 sm:p-7">
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <DotGrid
            dotSize={3}
            gap={20}
            baseColor="#233154"
            activeColor="#55D6BE"
            opacity={0.7}
            proximity={85}
            clickShock={false}
            intro={false}
            mouseInteraction={true}
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121A2B] via-[#121A2B]/65 to-transparent" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B9CFF]/30 bg-[#0B1020]/70 px-3 py-1 font-mono text-[11px] font-semibold">
              <Monitor className="h-3.5 w-3.5 text-[#55D6BE]" />
              <ShinyText
                text={`${IT_EXAM_META.courseCode} · MCA SEMESTER-I`}
                color="#8B9CFF"
                shineColor="#55D6BE"
                speed={3.2}
              />
            </span>
            <span className="font-mono text-xs text-[#A7B3CC]">
              4 Sections · 30 Topics
            </span>
          </div>

          <div className="space-y-1.5">
            <SplitText
              text="Fundamentals of IT"
              tag="h1"
              effect="rise"
              splitType="words"
              trigger="load"
              duration={0.5}
              delay={45}
              textAlign="left"
              className="text-2xl font-bold tracking-tight text-[#F3F6FF] sm:text-3xl"
            />
            <p className="max-w-xl text-xs leading-relaxed text-[#A7B3CC] sm:text-sm">
              Complete exam-focused notes, structured subtopics, diagrams, and a
              central Question Answers bank.
            </p>
          </div>

          {/* Compact Metrics Strip with React Bits CountUp */}
          <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-[#0B1020]/65 px-3 py-3">
            <div>
              <div className="font-mono text-lg font-bold text-[#F3F6FF] sm:text-xl">
                <CountUp
                  to={itProgress.completed}
                  duration={0.6}
                  trigger="load"
                />
                <span className="text-xs font-normal text-[#A7B3CC]">
                  /{itProgress.total}
                </span>
              </div>
              <div className="text-[11px] text-[#A7B3CC]">Completed</div>
            </div>
            <div>
              <div className="font-mono text-lg font-bold text-[#55D6BE] sm:text-xl">
                <CountUp
                  to={itProgress.percentage}
                  suffix="%"
                  duration={0.6}
                  trigger="load"
                />
              </div>
              <div className="text-[11px] text-[#A7B3CC]">Progress</div>
            </div>
            <div>
              <div className="font-mono text-lg font-bold text-[#8B9CFF] sm:text-xl">
                <CountUp
                  to={IT_EXAM_META.totalSections}
                  duration={0.5}
                  trigger="load"
                />
              </div>
              <div className="text-[11px] text-[#A7B3CC]">Sections</div>
            </div>
          </div>

          <ProgressBar
            completed={itProgress.completed}
            total={itProgress.total}
            label="Syllabus Progress"
          />

          {/* Prominent Continue Learning Action */}
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            {currentTopic && (
              <div className="min-w-0">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#55D6BE]">
                  {itProgress.completed === 0
                    ? 'Start Here'
                    : itProgress.completed === itProgress.total
                      ? 'All Topics Completed'
                      : 'Up Next'}
                </div>
                <div className="truncate text-sm font-semibold text-[#F3F6FF]">
                  {currentTopic.order}. {currentTopic.title}
                </div>
              </div>
            )}

            <motion.div whileTap={{ scale: 0.98 }}>
              <Link
                to={`/it/topic/${nextIncompleteITTopicId}`}
                className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#8B9CFF] px-5 py-3 text-sm font-semibold text-[#0B1020] transition-colors hover:bg-[#9eabff] sm:w-auto"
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* Four Syllabus Sections with React Bits SpotlightCard */}
      <section className="space-y-3" aria-label="Syllabus Sections">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#A7B3CC]">
            Course Sections
          </h2>
          <Link
            to="/it"
            className="text-xs font-medium text-[#55D6BE] hover:underline"
          >
            Search all 30 topics →
          </Link>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          {IT_SECTIONS.map((section) => {
            const stats = getITSectionProgress(section.id);
            return (
              <Link
                key={section.id}
                to={`/it/section/${section.id}`}
                className="group block"
              >
                <SpotlightCard
                  spotlightColor="rgba(139, 156, 255, 0.18)"
                  intensity={0.75}
                  borderGlow={0.5}
                  ambient={true}
                  theme="dark"
                  className="h-full rounded-xl border border-[#8B9CFF]/20 bg-[#121A2B] p-4 transition-transform duration-200 group-hover:-translate-y-0.5 sm:p-5"
                >
                  <div className="flex h-full flex-col justify-between space-y-3.5">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#55D6BE]">
                          {section.label}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-[#A7B3CC]">
                          {stats.completed === stats.total &&
                            stats.total > 0 && (
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#55D6BE]" />
                            )}
                          {stats.completed}/{stats.total}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#F3F6FF] group-hover:text-[#8B9CFF]">
                        {section.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#A7B3CC]">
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

      {/* Study Tools */}
      <section className="grid gap-3.5 sm:grid-cols-2" aria-label="Study Tools">
        <Link
          to="/it/questions"
          className="group flex items-center justify-between gap-4 rounded-xl border border-[#55D6BE]/25 bg-[#121A2B] p-4 transition-colors hover:bg-[#19243A]"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#55D6BE]">
              <BookOpenCheck className="h-4 w-4" />
              QUESTION ANSWERS
            </div>
            <div className="text-sm font-bold text-[#F3F6FF] group-hover:text-[#55D6BE]">
              Central Exam Question Bank
            </div>
            <p className="text-xs text-[#A7B3CC]">
              Syllabus-grounded exam questions &amp; answers across Sections A–D.
            </p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#A7B3CC] group-hover:text-[#55D6BE]" />
        </Link>

        <Link
          to="/it/pyqs"
          className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#121A2B] p-4 transition-colors hover:bg-[#19243A]"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#F4C95D]">
              <FileText className="h-4 w-4" />
              PREVIOUS-YEAR QUESTIONS
            </div>
            <div className="text-sm font-bold text-[#F3F6FF]">
              University Exam Papers
            </div>
            <p className="text-xs text-[#A7B3CC]">Coming Soon</p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#A7B3CC]" />
        </Link>
      </section>
    </motion.div>
  );
}
