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

  // Automatically expand the section of the currently viewed topic or section page
  useEffect(() => {
    const sectionMatch = pathname.match(/^\/it\/section\/([^/]+)/);
    if (sectionMatch) {
      setExpandedSections((prev) => ({ ...prev, [sectionMatch[1]]: true }));
      return;
    }
    const topicMatch = pathname.match(/^\/it\/topic\/([^/]+)/);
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
    `flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
      isActive
        ? 'bg-[#B5F36A]/12 text-[#B5F36A] ring-1 ring-[#B5F36A]/25'
        : 'text-[#9BA3AB] hover:bg-white/[0.04] hover:text-[#F5F6F7]'
    }`;

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between">
      <div className="space-y-6">
        <div className="px-2 pt-1">
          <Link
            to="/"
            onClick={closeDrawer}
            className="flex items-center gap-3 text-[#F5F6F7]"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#B5F36A]/30 bg-[#B5F36A]/10 text-[#B5F36A]">
              <GraduationCap className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="text-sm font-semibold tracking-tight">
                C QUEST
              </div>
              <div className="text-[11px] text-[#9BA3AB]">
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
          <div className="rounded-lg border border-white/10 bg-[#0B0D0F]/60 p-3">
            <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#9BA3AB]">
              <span>Fundamentals of IT</span>
              <span className="font-mono text-[#B5F36A]">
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
                            ? 'bg-[#B5F36A]/12 text-[#B5F36A] ring-1 ring-[#B5F36A]/25'
                            : 'text-[#9BA3AB] hover:bg-white/[0.04] hover:text-[#F5F6F7]'
                        }`
                      }
                      onClick={closeDrawer}
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded border border-white/10 bg-white/[0.03] font-mono text-[10px] font-bold">
                        {sec.label.replace('Section ', '')}
                      </span>
                      <span className="truncate">{sec.title}</span>
                    </NavLink>
                    <button
                      type="button"
                      onClick={() => toggleSectionExpand(sec.id)}
                      aria-label={`Toggle ${sec.label} topics`}
                      aria-expanded={isExpanded}
                      className="rounded-md p-1.5 text-[#9BA3AB] hover:bg-white/[0.06] hover:text-[#F5F6F7]"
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
                        className="ml-4 space-y-0.5 overflow-hidden border-l border-white/10 pl-2"
                      >
                        {sectionTopics.map((topic) => {
                          const completed = isITTopicCompleted(topic.id);
                          return (
                            <NavLink
                              key={topic.id}
                              to={`/it/topic/${topic.id}`}
                              onClick={closeDrawer}
                              className={({ isActive }) =>
                                `flex items-center gap-2 rounded-md px-2 py-1.5 text-xs transition-colors ${
                                  isActive
                                    ? 'bg-[#B5F36A]/12 font-medium text-[#B5F36A]'
                                    : 'text-[#9BA3AB] hover:bg-white/[0.04] hover:text-[#F5F6F7]'
                                }`
                              }
                            >
                              {completed ? (
                                <CheckCircle2
                                  className="h-3.5 w-3.5 shrink-0 text-[#B5F36A]"
                                  aria-label="Completed"
                                />
                              ) : (
                                <Circle
                                  className="h-3.5 w-3.5 shrink-0 text-[#9BA3AB]/50"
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

            <div className="pt-2">
              <NavLink
                to="/it/questions"
                className={navLinkClass}
                onClick={closeDrawer}
              >
                <BookOpenCheck className="h-4 w-4 shrink-0" />
                <span>Question Answers</span>
              </NavLink>
              <NavLink
                to="/it/pyqs"
                className={navLinkClass}
                onClick={closeDrawer}
              >
                <FileText className="h-4 w-4 shrink-0" />
                <span>Previous-Year Qs</span>
                <span className="ml-auto rounded border border-white/10 bg-[#1B2025] px-1.5 py-0.5 text-[10px] text-[#9BA3AB]">
                  Soon
                </span>
              </NavLink>
            </div>
          </nav>
        </div>
      </div>

      <div className="space-y-2 border-t border-white/10 pt-4">
        {canInstall && (
          <div className="flex items-center gap-1 rounded-lg border border-[#B5F36A]/25 bg-[#B5F36A]/10 px-2.5 py-1.5">
            <button
              type="button"
              onClick={() => void promptInstall()}
              className="flex flex-1 items-center gap-2 text-left text-xs font-medium text-[#B5F36A] hover:underline"
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              <span>Install App</span>
            </button>
            <button
              type="button"
              onClick={dismissInstall}
              aria-label="Dismiss install prompt"
              className="rounded p-1 text-[#9BA3AB] hover:bg-white/10 hover:text-[#F5F6F7]"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setResetDialogOpen(true)}
          disabled={itProgress.completed === 0}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-[#9BA3AB] transition-colors hover:bg-white/[0.04] hover:text-[#F5F6F7] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Progress</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0B0D0F] text-[#F5F6F7]">
      {/* Mobile compact header */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-white/10 bg-[#0B0D0F]/95 px-4 backdrop-blur lg:hidden">
        <Link
          to="/"
          className="flex items-center gap-2 font-semibold tracking-tight text-[#F5F6F7]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#B5F36A]/30 bg-[#B5F36A]/10 text-[#B5F36A]">
            <GraduationCap className="h-4 w-4" />
          </span>
          <span className="text-sm">C QUEST</span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#B5F36A]">
            {itProgress.completed}/{itProgress.total}
          </span>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="rounded-md border border-white/10 bg-[#14181C] p-2 text-[#F5F6F7] hover:bg-[#1B2025]"
            aria-label="Open navigation menu"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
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
              className="fixed inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-white/10 bg-[#12161A] p-4 shadow-2xl"
            >
              <div className="mb-3 flex justify-end">
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="rounded-md p-1.5 text-[#9BA3AB] hover:bg-white/[0.06] hover:text-[#F5F6F7]"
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
        <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-[#101418] lg:block">
          <div className="sticky top-0 h-screen overflow-y-auto p-4">
            {sidebarContent}
          </div>
        </aside>

        {/* Main reading area */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <div className="mx-auto max-w-3xl">{children}</div>
        </main>
      </div>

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
