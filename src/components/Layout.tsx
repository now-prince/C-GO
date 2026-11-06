import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  BookOpen,
  Calculator,
  Cpu,
  Download,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  Home,
  Layers,
  LayoutGrid,
  Mail,
  Menu,
  RotateCcw,
  X,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { ELECTRONICS_SECTIONS } from '../data/syllabus';
import { useInstallPrompt } from '../hooks/useInstallPrompt';
import { ProgressBar } from './ProgressBar';
import { ResetProgressDialog } from './ResetProgressDialog';

export function Layout({ children }: { children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const { overallProgress, electronicsProgress, resetProgress } = useProgress();
  const { canInstall, promptInstall, dismissInstall } = useInstallPrompt();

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
    `flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${isActive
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
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#B5F36A]/30 bg-[#B5F36A]/10 text-[#B5F36A]">
              <GraduationCap className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-semibold tracking-tight">
                EXAM PREP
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
          <NavLink
            to="/english"
            end
            className={navLinkClass}
            onClick={closeDrawer}
          >
            <LayoutGrid className="h-4 w-4" />
            <span>English Overview</span>
          </NavLink>
        </nav>

        <div>
          <div className="mb-2 flex items-center justify-between px-3 text-[11px] font-semibold uppercase tracking-wider text-[#9BA3AB]">
            <span>Communicative English</span>
            <span className="font-mono">
              {overallProgress.completed}/{overallProgress.total}
            </span>
          </div>
          <div className="mb-3 px-3">
            <ProgressBar
              completed={overallProgress.completed}
              total={overallProgress.total}
              showCount={false}
            />
          </div>
          <nav className="space-y-1" aria-label="Communicative English sections">
            <NavLink
              to="/english/readings"
              className={navLinkClass}
              onClick={closeDrawer}
            >
              <BookOpen className="h-4 w-4 shrink-0" />
              <span>1. Academic Readings</span>
            </NavLink>
            <NavLink
              to="/english/vocabulary"
              className={navLinkClass}
              onClick={closeDrawer}
            >
              <Layers className="h-4 w-4 shrink-0" />
              <span>2. Vocabulary</span>
            </NavLink>
            <NavLink
              to="/english/report-writing"
              className={navLinkClass}
              onClick={closeDrawer}
            >
              <FileSpreadsheet className="h-4 w-4 shrink-0" />
              <span>3. Report Writing</span>
            </NavLink>
            <NavLink
              to="/english/letter-writing"
              className={navLinkClass}
              onClick={closeDrawer}
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span>4. Letter Writing</span>
            </NavLink>
          </nav>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between px-3 text-[11px] font-semibold uppercase tracking-wider text-[#9BA3AB]">
            <span>Electronics (ELE1091)</span>
            <span className="font-mono">
              {electronicsProgress.completed}/{electronicsProgress.total}
            </span>
          </div>
          <div className="mb-3 px-3">
            <ProgressBar
              completed={electronicsProgress.completed}
              total={electronicsProgress.total}
              showCount={false}
            />
          </div>
          <nav className="space-y-1" aria-label="Fundamentals of Electronics sections">
            <NavLink
              to="/electronics"
              end
              className={navLinkClass}
              onClick={closeDrawer}
            >
              <Cpu className="h-4 w-4 shrink-0" />
              <span>Overview</span>
            </NavLink>
            {ELECTRONICS_SECTIONS.map((sec) => (
              <NavLink
                key={sec.id}
                to={`/electronics/section/${sec.id}`}
                className={navLinkClass}
                onClick={closeDrawer}
              >
                <span className="w-4 shrink-0 text-center font-mono text-[11px] font-bold">
                  {sec.label.replace('Section ', '')}
                </span>
                <span className="truncate">{sec.title}</span>
              </NavLink>
            ))}
            <NavLink
              to="/electronics/numerical-practice"
              className={navLinkClass}
              onClick={closeDrawer}
            >
              <Calculator className="h-4 w-4 shrink-0" />
              <span>Numerical Practice</span>
            </NavLink>
            <NavLink
              to="/electronics/pyqs"
              className={navLinkClass}
              onClick={closeDrawer}
            >
              <FileText className="h-4 w-4 shrink-0" />
              <span>Previous-Year Qs</span>
            </NavLink>
          </nav>
        </div>
      </div>

      <div className="space-y-2 border-t border-white/10 pt-4">
        {canInstall && (
          <div className="flex items-center gap-1 rounded-md border border-[#B5F36A]/25 bg-[#B5F36A]/10 px-2.5 py-1.5">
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
          disabled={
            overallProgress.completed === 0 &&
            electronicsProgress.completed === 0
          }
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
          <span className="flex h-7 w-7 items-center justify-center rounded border border-[#B5F36A]/30 bg-[#B5F36A]/10 text-[#B5F36A]">
            <GraduationCap className="h-4 w-4" />
          </span>
          <span className="text-sm">SEMESTER-I EXAM PREP</span>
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
        completedCount={
          overallProgress.completed + electronicsProgress.completed
        }
        onCancel={() => setResetDialogOpen(false)}
        onConfirm={() => {
          resetProgress();
          setResetDialogOpen(false);
        }}
      />
    </div>
  );
}
