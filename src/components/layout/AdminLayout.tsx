import {
  BarChart3,
  BookOpen,
  Briefcase,
  ClipboardCheck,
  FileCheck2,
  FileStack,
  FolderTree,
  GraduationCap,
  HelpCircle,
  Layers,
  LayoutDashboard,
  Library,
  Link2,
  Lock,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Route as RouteIcon,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuthRole } from '../../hooks/useAuthRole';
import { ROUTES } from '../../routes/routes';
import { Button, ButtonLink } from '../ui/Button';
import { Card } from '../ui/Card';
import { PageContainer } from '../ui/PageContainer';

const ADMIN_NAV = [
  { label: 'Overview', to: ROUTES.admin, icon: LayoutDashboard, end: true },
  { label: 'Content Management', to: ROUTES.adminContent, icon: FileStack },
  { label: 'Courses', to: ROUTES.adminCourses, icon: BookOpen },
  { label: 'Learning Paths', to: ROUTES.adminLearningPaths, icon: RouteIcon },
  { label: 'Curriculum Matrix', to: ROUTES.adminCurriculum, icon: GraduationCap },
  { label: 'Departments', to: ROUTES.adminDepartments, icon: FolderTree },
  { label: 'Modules', to: ROUTES.adminModules, icon: Layers },
  { label: 'Lessons', to: ROUTES.adminLessons, icon: FileStack },
  { label: 'Glossary', to: ROUTES.adminGlossary, icon: BookOpen },
  { label: 'Resources', to: ROUTES.adminResources, icon: Library },
  { label: 'Assessments', to: ROUTES.adminAssessments, icon: ClipboardCheck },
  { label: 'Question Bank', to: ROUTES.adminQuestionBank, icon: HelpCircle },
  { label: 'Career Center', to: ROUTES.adminCareers, icon: Briefcase },
  { label: 'AI Tutor', to: ROUTES.adminAiTutor, icon: Sparkles },
  { label: 'Users', to: ROUTES.adminUsers, icon: Users },
  { label: 'Reports', to: ROUTES.adminReports, icon: BarChart3 },
  { label: 'Content Reviews', to: ROUTES.adminReviews, icon: FileCheck2 },
  { label: 'Quality & Validation', to: ROUTES.adminValidation, icon: ShieldCheck },
  { label: 'Source Management', to: ROUTES.adminSources, icon: Link2 },
  { label: 'Settings', to: ROUTES.adminSettings, icon: Settings },
];

export function AdminLayout({ children }: { children: ReactNode }) {
  const { role, authReady, firebaseUser, staff, authError, signInStaff, signOutAdmin } = useAuthRole();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Keep admin workspace strictly isolated behind verified Firebase staff authentication
  if (!authReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4 py-16">
        <p className="text-sm text-[#475569]">Verifying staff session...</p>
      </div>
    );
  }

  if (role !== 'staff' || !staff) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-16">
        <PageContainer width="narrow">
          <Card padding="lg" className="text-center">
            <Lock className="mx-auto h-7 w-7 text-[#0B1F3A]" aria-hidden="true" />
            <h1 className="mt-4 text-2xl font-bold text-[#0B1F3A]">
              Staff &amp; Administrator Sign-In Required
            </h1>
            <p className="mx-auto mt-2.5 max-w-lg text-sm text-[#475569] leading-relaxed">
              This administrative console is completely separated from public and learner pages.
              Learners never need to sign in to study the full Academy. Staff must authenticate
              with an authorized Google account verified by Firebase Authentication and the server.
            </p>
            {authError && (
              <div className="mx-auto mt-4 max-w-md rounded-md border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-xs text-[#991B1B]">
                {authError}
              </div>
            )}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {!firebaseUser ? (
                <Button variant="primary" onClick={() => void signInStaff()}>
                  Sign In with Google (Staff)
                </Button>
              ) : (
                <Button variant="outline" onClick={() => void signOutAdmin()}>
                  Sign Out ({firebaseUser.email})
                </Button>
              )}
              <ButtonLink to={ROUTES.home} variant="outline">
                Return to Public Academy
              </ButtonLink>
            </div>
            <p className="mt-4 text-xs text-[#64748B]">
              Protected by server-verified Firebase ID tokens and Firestore security rules.
            </p>
          </Card>
        </PageContainer>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Desktop Admin Sidebar */}
      <aside
        aria-label="Administrator navigation"
        className={`hidden lg:flex flex-col shrink-0 border-r border-[#1E3A5F] bg-[#0B1F3A] text-white transition-[width] duration-200 ${
          collapsed ? 'w-[68px]' : 'w-[256px]'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[#1E3A5F] px-4">
          {!collapsed && (
            <span className="font-display text-sm font-bold tracking-tight text-white truncate">
              RCM Staff Console
            </span>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand admin sidebar' : 'Collapse admin sidebar'}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#94A3B8] hover:bg-[#132D52] hover:text-white cursor-pointer"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            ) : (
              <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2.5 py-4 space-y-0.5">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-md px-3 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0F766E] text-white'
                      : 'text-[#CBD5E1] hover:bg-[#132D52] hover:text-white'
                  } ${collapsed ? 'justify-center px-2' : ''}`
                }
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-[#1E3A5F] p-3">
          <button
            type="button"
            onClick={() => void signOutAdmin()}
            className="w-full rounded-md px-3 py-2 text-xs font-medium text-[#CBD5E1] hover:bg-[#132D52] hover:text-white transition-colors cursor-pointer"
          >
            {collapsed ? 'Out' : 'Sign Out Staff'}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-[#071527]/60"
          onClick={() => setMobileOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Administrator navigation menu"
            className="flex w-72 max-w-[85vw] flex-col bg-[#0B1F3A] text-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-16 items-center justify-between border-b border-[#1E3A5F] px-4">
              <span className="font-display text-sm font-bold">RCM Staff Console</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close admin menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#CBD5E1] hover:bg-[#132D52]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium min-h-[40px] ${
                        isActive ? 'bg-[#0F766E] text-white' : 'text-[#CBD5E1] hover:bg-[#132D52]'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>
            <div className="border-t border-[#1E3A5F] p-3">
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                className="w-full rounded-md px-3 py-2 text-xs font-medium text-[#CBD5E1] hover:bg-[#132D52]"
              >
                Sign Out Staff
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open admin menu"
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-md text-[#0B1F3A] hover:bg-[#F1F5F9] cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="text-sm font-semibold text-[#0B1F3A] truncate">
              Editorial &amp; Platform Administration
            </span>
            <span className="hidden sm:inline text-xs font-medium text-[#0F766E]">
              · {staff.email} ({staff.role})
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <ButtonLink to={ROUTES.home} variant="outline" size="sm">
              Public Site
            </ButtonLink>
          </div>
        </header>

        <main id="main-content" className="flex-1 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
