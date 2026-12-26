import {
  Award,
  Bookmark,
  BookOpen,
  Briefcase,
  ClipboardCheck,
  Compass,
  FlaskConical,
  GraduationCap,
  LayoutDashboard,
  Library,
  Menu,
  MessageSquare,
  NotebookPen,
  PanelLeftClose,
  PanelLeftOpen,
  Route as RouteIcon,
  Search,
  Settings,
  X,
} from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ROUTES } from '../../routes/routes';

const LEARNER_NAV = [
  { label: 'Dashboard', to: ROUTES.learnerDashboard, icon: LayoutDashboard },
  { label: 'My Learning', to: ROUTES.learnerMyLearning, icon: BookOpen },
  { label: 'Explore Courses', to: ROUTES.learnerCourses, icon: Compass },
  { label: 'Learning Paths', to: ROUTES.learnerLearningPaths, icon: RouteIcon },
  { label: 'Curriculum', to: ROUTES.learnerCurriculum, icon: GraduationCap },
  { label: 'Glossary', to: ROUTES.learnerGlossary, icon: BookOpen },
  { label: 'Knowledge Library', to: ROUTES.learnerLibrary, icon: Library },
  { label: 'Practice Lab', to: ROUTES.learnerPractice, icon: FlaskConical },
  { label: 'Training Lab', to: ROUTES.learnerTrainingLab, icon: ClipboardCheck },
  { label: 'Assessments', to: ROUTES.learnerAssessments, icon: ClipboardCheck },
  { label: 'Bookmarks', to: ROUTES.learnerBookmarks, icon: Bookmark },
  { label: 'Notes', to: ROUTES.learnerNotes, icon: NotebookPen },
  { label: 'Certificates', to: ROUTES.learnerCertificates, icon: Award },
  { label: 'AI Tutor', to: ROUTES.learnerAiTutor, icon: MessageSquare },
  { label: 'Career Center', to: ROUTES.learnerCareers, icon: Briefcase },
  { label: 'Settings', to: ROUTES.learnerSettings, icon: Settings },
];

interface LearnerLayoutProps {
  children: ReactNode;
  onOpenSearch: () => void;
}

export function LearnerLayout({ children, onOpenSearch }: LearnerLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Desktop Collapsible Sidebar */}
      <aside
        aria-label="Learner navigation"
        className={`hidden lg:flex flex-col shrink-0 border-r border-[#E2E8F0] bg-white transition-[width] duration-200 ${
          collapsed ? 'w-[68px]' : 'w-[248px]'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[#E2E8F0] px-4">
          {!collapsed && (
            <Link
              to={ROUTES.home}
              className="font-display text-sm font-bold tracking-tight text-[#0B1F3A] truncate"
            >
              Global RCM Academy
            </Link>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand learner sidebar' : 'Collapse learner sidebar'}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0B1F3A] cursor-pointer"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            ) : (
              <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2.5 py-4 space-y-0.5">
          {LEARNER_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F0FDFA] text-[#0F766E]'
                      : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0B1F3A]'
                  } ${collapsed ? 'justify-center px-2' : ''}`
                }
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-[#E2E8F0] p-3">
          <Link
            to={ROUTES.home}
            className={`block rounded-md px-3 py-2 text-xs font-medium text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0B1F3A] transition-colors ${
              collapsed ? 'text-center px-1' : ''
            }`}
          >
            {collapsed ? '←' : '← Back to Public Site'}
          </Link>
        </div>
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-[#071527]/50 backdrop-blur-[1px]"
          onClick={() => setMobileOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Learner navigation menu"
            className="flex w-72 max-w-[85vw] flex-col bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-16 items-center justify-between border-b border-[#E2E8F0] px-4">
              <span className="font-display text-sm font-bold text-[#0B1F3A]">Learner Workspace</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close learner menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#64748B] hover:bg-[#F1F5F9]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
              {LEARNER_NAV.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium min-h-[42px] ${
                        isActive ? 'bg-[#F0FDFA] text-[#0F766E]' : 'text-[#334155] hover:bg-[#F8FAFC]'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>
            <div className="border-t border-[#E2E8F0] p-3">
              <Link
                to={ROUTES.home}
                className="block rounded-md px-3 py-2 text-xs font-medium text-[#64748B] hover:bg-[#F8FAFC]"
              >
                ← Back to Public Site
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white/95 px-4 sm:px-6 backdrop-blur-sm">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open learner menu"
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-md text-[#0B1F3A] hover:bg-[#F1F5F9] cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="text-sm font-semibold text-[#0B1F3A] truncate">Learner Workspace</span>
            <span className="hidden sm:inline text-xs text-[#64748B] truncate">· Open Access (Saved Locally)</span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex h-9 items-center gap-2 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 text-xs text-[#475569] hover:border-[#0F766E] hover:text-[#0B1F3A] transition-colors cursor-pointer"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Search knowledge...</span>
              <kbd className="hidden md:inline font-mono text-[10px] text-[#94A3B8]">Ctrl+K</kbd>
            </button>
            <Link
              to={ROUTES.knowledge}
              className="hidden sm:inline-flex h-9 items-center rounded-md px-3 text-xs font-medium text-[#334155] hover:bg-[#F1F5F9] whitespace-nowrap shrink-0"
            >
              Hierarchy
            </Link>
          </div>
        </header>

        <main id="main-content" className="flex-1 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
