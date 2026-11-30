import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  BookOpen,
  FileText,
  HelpCircle,
  Home,
  Menu,
  RotateCcw,
  X,
} from 'lucide-react';
import { SECTIONS } from '../data/syllabus';
import { useProgress } from '../context/ProgressContext';
import { ProgressBar } from './ProgressBar';
import { ResetProgressDialog } from './ResetProgressDialog';

export function Layout({ children }: { children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const location = useLocation();
  const { overallProgress, getSectionProgress, resetProgress } = useProgress();

  const closeDrawer = () => setDrawerOpen(false);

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

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#B5F36A]/10 text-[#B5F36A]'
        : 'text-[#9BA3AB] hover:bg-[#1B2025] hover:text-[#F5F6F7]'
    }`;

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between">
      <div className="space-y-6">
        <div className="px-3 pt-1">
          <Link
            to="/"
            onClick={closeDrawer}
            className="flex items-center gap-2.5 text-[#F5F6F7]"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#B5F36A]/30 bg-[#B5F36A]/10 font-mono text-sm font-bold text-[#B5F36A]">
              C
            </div>
            <div>
              <div className="text-sm font-semibold tracking-tight">
                C QUEST
              </div>
              <div className="text-[11px] text-[#9BA3AB]">CSL1010 Textbook</div>
            </div>
          </Link>
        </div>

        <div className="px-3">
          <ProgressBar
            completed={overallProgress.completed}
            total={overallProgress.total}
            label="Overall Progress"
          />
        </div>

        <nav className="space-y-1" aria-label="Primary navigation">
          <NavLink to="/" end className={navLinkClass} onClick={closeDrawer}>
            <Home className="h-4 w-4" />
            <span>Home</span>
          </NavLink>
          <NavLink
            to="/questions"
            className={navLinkClass}
            onClick={closeDrawer}
          >
            <HelpCircle className="h-4 w-4" />
            <span>Question Bank</span>
          </NavLink>
          <NavLink
            to="/revision"
            className={navLinkClass}
            onClick={closeDrawer}
          >
            <FileText className="h-4 w-4" />
            <span>Quick Revision</span>
          </NavLink>
        </nav>

        <div>
          <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-[#9BA3AB]">
            Syllabus Sections
          </div>
          <nav className="space-y-1" aria-label="Syllabus sections">
            {SECTIONS.map((section) => {
              const stats = getSectionProgress(section.id);
              const isSectionActive =
                location.pathname === `/section/${section.id}`;
              return (
                <Link
                  key={section.id}
                  to={`/section/${section.id}`}
                  onClick={closeDrawer}
                  className={`flex items-center justify-between rounded-md px-3 py-2 text-sm transition-colors ${
                    isSectionActive
                      ? 'bg-[#B5F36A]/10 text-[#B5F36A]'
                      : 'text-[#9BA3AB] hover:bg-[#1B2025] hover:text-[#F5F6F7]'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <BookOpen className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">
                      {section.code}. {section.title}
                    </span>
                  </span>
                  <span className="ml-2 shrink-0 font-mono text-xs text-[#9BA3AB]">
                    {stats.completed}/{stats.total}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={() => setResetDialogOpen(true)}
          disabled={overallProgress.completed === 0}
          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs font-medium text-[#9BA3AB] transition-colors hover:bg-[#1B2025] hover:text-[#F5F6F7] disabled:cursor-not-allowed disabled:opacity-40"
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
          <span className="flex h-7 w-7 items-center justify-center rounded border border-[#B5F36A]/30 bg-[#B5F36A]/10 font-mono text-xs font-bold text-[#B5F36A]">
            C
          </span>
          <span className="text-sm">C QUEST</span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#9BA3AB]">
            {overallProgress.completed}/{overallProgress.total}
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
      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-black/65"
            onClick={closeDrawer}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-white/10 bg-[#14181C] p-4 shadow-2xl">
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                onClick={closeDrawer}
                className="rounded-md p-1.5 text-[#9BA3AB] hover:bg-[#1B2025] hover:text-[#F5F6F7]"
                aria-label="Close navigation menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{sidebarContent}</div>
          </aside>
        </div>
      )}

      <div className="mx-auto flex max-w-7xl">
        {/* Desktop compact sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#14181C]/60 lg:block">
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
        completedCount={overallProgress.completed}
        onCancel={() => setResetDialogOpen(false)}
        onConfirm={() => {
          resetProgress();
          setResetDialogOpen(false);
        }}
      />
    </div>
  );
}
