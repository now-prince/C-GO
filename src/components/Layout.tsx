import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Download,
  FileText,
  GraduationCap,
  Home,
  LayoutGrid,
  Menu,
  Monitor,
  RotateCcw,
  X,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { useInstallPrompt } from '../hooks/useInstallPrompt';
import { IT_SECTIONS } from '../data/syllabus';
import { getITTopicById, getITTopicsBySection } from '../data/it';
import { ProgressBar } from './ProgressBar';
import { ResetProgressDialog } from './ResetProgressDialog';
import type { ITSectionId } from '../types/syllabus';

export function Layout({ children }: { children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >({});

  const { pathname } = useLocation();
  const { itProgress, isITTopicCompleted, resetProgress } = useProgress();
  const { canInstall, promptInstall, dismissInstall } = useInstallPrompt();

  const closeDrawer = () => setDrawerOpen(false);
  const isTopicRoute = pathname.startsWith('/it/topic/');

  // Determine current section label for mobile top app bar
  let activeContextLabel = 'CSL1014';
  const sectionMatch = pathname.match(/^\/it\/section\/([^/]+)/);
  const topicMatch = pathname.match(/^\/it\/topic\/([^/]+)/);
  if (sectionMatch) {
    const sec = IT_SECTIONS.find((s) => s.id === sectionMatch[1]);
    if (sec) activeContextLabel = sec.label;
  } else if (topicMatch) {
    const topic = getITTopicById(topicMatch[1]);
    if (topic) {
      const sec = IT_SECTIONS.find((s) => s.id === topic.sectionId);
      activeContextLabel = sec
        ? `${sec.label} · #${topic.order}`
        : `Topic ${topic.order}`;
    }
  } else if (pathname === '/it/questions') {
    activeContextLabel = 'Q & A';
  } else if (pathname === '/it/pyqs') {
    activeContextLabel = 'PYQs';
  }

  // Automatically expand the section of the currently viewed topic or section page
  useEffect(() => {
    if (sectionMatch) {
      setExpandedSections((prev) => ({ ...prev, [sectionMatch[1]]: true }));
      return;
    }
    if (topicMatch) {
      const topic = getITTopicById(topicMatch[1]);
      if (topic) {
        setExpandedSections((prev) => ({ ...prev, [topic.sectionId]: true }));
      }
    }
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const toggleSectionExpand = (sectionId: ITSectionId) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors ${
      isActive
        ? 'bg-[#8B9CFF]/15 text-[#F3F6FF] ring-1 ring-[#8B9CFF]/35'
        : 'text-[#A7B3CC] hover:bg-[#19243A]/60 hover:text-[#F3F6FF]'
    }`;

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between">
      <div className="space-y-5">
        <div className="px-2 pt-1">
          <Link
            to="/"
            onClick={closeDrawer}
            className="flex items-center gap-3 text-[#F3F6FF]"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#8B9CFF]/35 bg-[#8B9CFF]/15 text-[#8B9CFF]">
              <GraduationCap className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight">C QUEST</div>
              <div className="text-[11px] text-[#A7B3CC]">
                MCA FYIP · Semester-I
              </div>
            </div>
          </Link>
        </div>

        <nav className="space-y-1" aria-label="Primary navigation">
          <NavLink to="/" end className={navLinkClass} onClick={closeDrawer}>
            <Home className="h-4 w-4" />
            <span>Home</span>
          </NavLink>
        </nav>

        <div className="space-y-3">
          <div className="rounded-xl border border-[#8B9CFF]/20 bg-[#0B1020]/70 p-3">
            <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#A7B3CC]">
              <span>Fundamentals of IT</span>
              <span className="font-mono text-[#55D6BE]">
                {itProgress.completed}/{itProgress.total}
              </span>
            </div>
            <ProgressBar
              completed={itProgress.completed}
              total={itProgress.total}
              showCount={false}
            />
          </div>

          <nav
            className="space-y-1"
            aria-label="Fundamentals of IT sections"
          >
            <NavLink
              to="/it"
              end
              className={navLinkClass}
              onClick={closeDrawer}
            >
              <Monitor className="h-4 w-4 shrink-0" />
              <span>Subject Overview</span>
            </NavLink>

            {IT_SECTIONS.map((sec) => {
              const isExpanded = !!expandedSections[sec.id];
              const sectionTopics = getITTopicsBySection(sec.id);

              return (
                <div key={sec.id} className="space-y-0.5">
                  <div className="flex items-center gap-1">
                    <NavLink
                      to={`/it/section/${sec.id}`}
                      className={({ isActive }) =>
                        `flex min-w-0 flex-1 items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                          isActive
                            ? 'bg-[#8B9CFF]/15 text-[#F3F6FF] ring-1 ring-[#8B9CFF]/35'
                            : 'text-[#A7B3CC] hover:bg-[#19243A]/60 hover:text-[#F3F6FF]'
                        }`
                      }
                      onClick={closeDrawer}
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#8B9CFF]/25 bg-[#19243A] font-mono text-[10px] font-bold text-[#8B9CFF]">
                        {sec.label.replace('Section ', '')}
                      </span>
                      <span className="truncate">{sec.title}</span>
                    </NavLink>
                    <button
                      type="button"
                      onClick={() => toggleSectionExpand(sec.id)}
                      aria-label={`Toggle ${sec.label} topics`}
                      aria-expanded={isExpanded}
                      className="rounded-md p-2 text-[#A7B3CC] hover:bg-[#19243A] hover:text-[#F3F6FF]"
                    >
                      {isExpanded ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.16 }}
                        className="ml-4 space-y-0.5 overflow-hidden border-l border-[#8B9CFF]/20 pl-2"
                      >
                        {sectionTopics.map((topic) => {
                          const completed = isITTopicCompleted(topic.id);
                          return (
                            <NavLink
                              key={topic.id}
                              to={`/it/topic/${topic.id}`}
                              onClick={closeDrawer}
                              className={({ isActive }) =>
                                `flex items-center gap-2 rounded-md px-2.5 py-2 text-xs transition-colors ${
                                  isActive
                                    ? 'bg-[#8B9CFF]/15 font-semibold text-[#F3F6FF]'
                                    : 'text-[#A7B3CC] hover:bg-[#19243A]/60 hover:text-[#F3F6FF]'
                                }`
                              }
                            >
                              {completed ? (
                                <CheckCircle2
                                  className="h-3.5 w-3.5 shrink-0 text-[#55D6BE]"
                                  aria-label="Completed"
                                />
                              ) : (
                                <Circle
                                  className="h-3.5 w-3.5 shrink-0 text-[#A7B3CC]/45"
                                  aria-label="Incomplete"
                                />
                              )}
                              <span className="truncate">
                                {topic.order}. {topic.title}
                              </span>
                            </NavLink>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            <div className="space-y-1 pt-2">
              <NavLink
                to="/it/questions"
                className={navLinkClass}
                onClick={closeDrawer}
              >
                <BookOpenCheck className="h-4 w-4 shrink-0 text-[#55D6BE]" />
                <span>Question Answers</span>
              </NavLink>
              <NavLink
                to="/it/pyqs"
                className={navLinkClass}
                onClick={closeDrawer}
              >
                <FileText className="h-4 w-4 shrink-0 text-[#F4C95D]" />
                <span>Previous-Year Qs</span>
                <span className="ml-auto rounded border border-white/10 bg-[#19243A] px-1.5 py-0.5 text-[10px] text-[#A7B3CC]">
                  Soon
                </span>
              </NavLink>
            </div>
          </nav>
        </div>
      </div>

      <div className="space-y-2 border-t border-white/10 pt-4">
        {canInstall && (
          <div className="flex items-center gap-1 rounded-lg border border-[#55D6BE]/30 bg-[#55D6BE]/10 px-2.5 py-2">
            <button
              type="button"
              onClick={() => void promptInstall()}
              className="flex flex-1 items-center gap-2 text-left text-xs font-medium text-[#55D6BE] hover:underline"
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              <span>Install App</span>
            </button>
            <button
              type="button"
              onClick={dismissInstall}
              aria-label="Dismiss install prompt"
              className="rounded p-1 text-[#A7B3CC] hover:bg-white/10 hover:text-[#F3F6FF]"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setResetDialogOpen(true)}
          disabled={itProgress.completed === 0}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-medium text-[#A7B3CC] transition-colors hover:bg-[#19243A]/60 hover:text-[#F3F6FF] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Progress</span>
        </button>
      </div>
    </div>
  );

  const bottomNavClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[11px] font-medium transition-colors ${
      isActive ? 'text-[#55D6BE]' : 'text-[#A7B3CC]'
    }`;

  return (
    <div className="min-h-screen bg-[#0B1020] text-[#F3F6FF]">
      {/* Mobile Top App Bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#8B9CFF]/15 bg-[#0B1020]/95 px-4 backdrop-blur lg:hidden">
        <Link
          to="/"
          className="flex items-center gap-2 font-semibold tracking-tight text-[#F3F6FF]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#8B9CFF]/35 bg-[#8B9CFF]/15 text-[#8B9CFF]">
            <GraduationCap className="h-4 w-4" />
          </span>
          <span className="text-sm font-bold">C QUEST</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="rounded-full border border-[#8B9CFF]/25 bg-[#121A2B] px-2.5 py-0.5 font-mono text-[11px] text-[#A7B3CC]">
            {activeContextLabel}
          </span>
          <span className="rounded-full border border-[#55D6BE]/25 bg-[#55D6BE]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#55D6BE]">
            {itProgress.completed}/{itProgress.total}
          </span>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#121A2B] text-[#F3F6FF] hover:bg-[#19243A]"
            aria-label="Open navigation menu"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-xs"
              onClick={closeDrawer}
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="fixed inset-y-0 left-0 flex w-76 max-w-[85vw] flex-col border-r border-[#8B9CFF]/20 bg-[#121A2B] p-4 shadow-2xl"
            >
              <div className="mb-3 flex justify-end">
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="rounded-lg p-2 text-[#A7B3CC] hover:bg-[#19243A] hover:text-[#F3F6FF]"
                  aria-label="Close navigation menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">{sidebarContent}</div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <div className="mx-auto flex max-w-7xl">
        {/* Desktop compact sidebar */}
        <aside className="hidden w-72 shrink-0 border-r border-[#8B9CFF]/15 bg-[#121A2B]/80 lg:block">
          <div className="sticky top-0 h-screen overflow-y-auto p-4">
            {sidebarContent}
          </div>
        </aside>

        {/* Main reading area */}
        <main
          className={`min-w-0 flex-1 px-4 pt-5 sm:px-6 lg:px-10 lg:py-8 ${
            isTopicRoute ? 'pb-24 lg:pb-8' : 'pb-20 lg:pb-8'
          }`}
        >
          <div className="mx-auto max-w-3xl">{children}</div>
        </main>
      </div>

      {/* Mobile Bottom Navigation (hidden on Topic pages where sticky Prev/Next bar takes bottom slot) */}
      {!isTopicRoute && (
        <nav
          aria-label="Mobile quick navigation"
          className="fixed inset-x-0 bottom-0 z-30 flex h-15 items-center border-t border-[#8B9CFF]/20 bg-[#121A2B]/95 backdrop-blur lg:hidden"
        >
          <NavLink to="/" end className={bottomNavClass}>
            <Home className="h-4 w-4" />
            <span>Home</span>
          </NavLink>
          <NavLink to="/it" end className={bottomNavClass}>
            <LayoutGrid className="h-4 w-4" />
            <span>Sections</span>
          </NavLink>
          <NavLink to="/it/questions" className={bottomNavClass}>
            <BookOpenCheck className="h-4 w-4" />
            <span>Q &amp; A</span>
          </NavLink>
          <NavLink to="/it/pyqs" className={bottomNavClass}>
            <FileText className="h-4 w-4" />
            <span>PYQs</span>
          </NavLink>
        </nav>
      )}

      <ResetProgressDialog
        isOpen={resetDialogOpen}
        completedCount={itProgress.completed}
        onCancel={() => setResetDialogOpen(false)}
        onConfirm={() => {
          resetProgress();
          setResetDialogOpen(false);
        }}
      />
    </div>
  );
}
