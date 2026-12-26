import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { INITIAL_ASSESSMENTS, INITIAL_QUESTIONS } from '../../data/assessments';
import { DOMAINS } from '../../data/domains';
import { MASTER_DOMAINS } from '../../data/taxonomy';
import { TRAINING_SIMULATIONS } from '../../data/trainingLab';
import { ROUTES } from '../../routes/routes';
import { ButtonLink } from '../ui/Button';

interface DropdownItem {
  label: string;
  description: string;
  to: string;
}

const EXPLORE_ITEMS: DropdownItem[] = [
  {
    label: 'Explore Learning',
    description: `Browse all ${DOMAINS.length} curriculum domains and courses`,
    to: ROUTES.explore,
  },
  {
    label: 'Learning Paths',
    description: 'Structured tracks from beginner to leadership',
    to: ROUTES.learningPaths,
  },
  {
    label: 'Learning Engine (Free Lessons)',
    description: 'Interactive 5-depth lessons with diagrams & quizzes',
    to: ROUTES.learningEngine,
  },
  {
    label: `Knowledge Taxonomy (${MASTER_DOMAINS.length} Domains)`,
    description: 'Master RCM classification, specialties & global frameworks',
    to: ROUTES.taxonomy,
  },
  {
    label: 'Knowledge Hierarchy',
    description: 'Navigate Domain → Department → Activity tree',
    to: ROUTES.knowledge,
  },
  {
    label: 'Practical Training Lab',
    description: `${TRAINING_SIMULATIONS.length} interactive fictional billing & RCM simulations`,
    to: ROUTES.trainingLab,
  },
  {
    label: 'Assessments & Exams',
    description: `${INITIAL_ASSESSMENTS.length} assessments, ${INITIAL_QUESTIONS.length}-question bank & certificates`,
    to: ROUTES.assessments,
  },
];

const KNOWLEDGE_ITEMS: DropdownItem[] = [
  {
    label: 'Medical Glossary',
    description: 'A–Z definitions, abbreviations, and citations',
    to: ROUTES.glossary,
  },
  {
    label: 'Knowledge Library',
    description: 'Official public standards and regulatory links',
    to: ROUTES.library,
  },
];

const MOBILE_LINKS = [
  { label: 'Home', to: ROUTES.home },
  { label: 'Explore Learning', to: ROUTES.explore },
  { label: 'Learning Paths', to: ROUTES.learningPaths },
  { label: 'Learning Engine', to: ROUTES.learningEngine },
  { label: 'Knowledge Taxonomy', to: ROUTES.taxonomy },
  { label: 'Knowledge Hierarchy', to: ROUTES.knowledge },
  { label: 'Medical Glossary', to: ROUTES.glossary },
  { label: 'Knowledge Library', to: ROUTES.library },
  { label: 'Practice Lab', to: ROUTES.practice },
  { label: 'Training Lab', to: ROUTES.trainingLab },
  { label: 'Assessments', to: ROUTES.assessments },
  { label: 'Verify Certificate', to: ROUTES.certificateVerify },
  { label: 'Career Center', to: ROUTES.careers },
  { label: 'About', to: ROUTES.about },
];

function NavDropdown({
  label,
  items,
  isOpen,
  onToggle,
  onClose,
}: {
  label: string;
  items: DropdownItem[];
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className={`inline-flex items-center gap-1 py-1 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          isOpen
            ? 'border-[#0F766E] text-[#0B1F3A]'
            : 'border-transparent text-[#475569] hover:text-[#0B1F3A]'
        }`}
      >
        <span>{label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute left-0 top-full z-50 mt-2.5 w-72 rounded-lg border border-[#CBD5E1] bg-white p-2 shadow-lg"
        >
          {items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              role="menuitem"
              onClick={onClose}
              className="block rounded-md px-3 py-2.5 hover:bg-[#F3F6FA] transition-colors"
            >
              <p className="text-sm font-semibold text-[#0B1F3A]">{item.label}</p>
              <p className="mt-0.5 text-xs text-[#64748B] leading-snug">{item.description}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

interface SiteHeaderProps {
  onOpenSearch: () => void;
}

export function SiteHeader({ onOpenSearch }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'explore' | 'knowledge' | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          to={ROUTES.home}
          className="font-display text-lg font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap shrink-0"
        >
          Global RCM Academy
        </Link>

        {/* Desktop Public Navigation — clean single-line layout with zero wrapping */}
        <nav
          aria-label="Primary public navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#475569]"
        >
          <NavLink
            to={ROUTES.home}
            end
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                isActive ? 'border-[#0F766E] text-[#0B1F3A]' : 'border-transparent hover:text-[#0B1F3A]'
              }`
            }
          >
            Home
          </NavLink>

          <NavDropdown
            label="Explore"
            items={EXPLORE_ITEMS}
            isOpen={openMenu === 'explore'}
            onToggle={() => setOpenMenu((m) => (m === 'explore' ? null : 'explore'))}
            onClose={() => setOpenMenu(null)}
          />

          <NavDropdown
            label="Knowledge"
            items={KNOWLEDGE_ITEMS}
            isOpen={openMenu === 'knowledge'}
            onToggle={() => setOpenMenu((m) => (m === 'knowledge' ? null : 'knowledge'))}
            onClose={() => setOpenMenu(null)}
          />

          <NavLink
            to={ROUTES.practice}
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                isActive ? 'border-[#0F766E] text-[#0B1F3A]' : 'border-transparent hover:text-[#0B1F3A]'
              }`
            }
          >
            Practice Lab
          </NavLink>

          <NavLink
            to={ROUTES.careers}
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                isActive ? 'border-[#0F766E] text-[#0B1F3A]' : 'border-transparent hover:text-[#0B1F3A]'
              }`
            }
          >
            Career Center
          </NavLink>

          <NavLink
            to={ROUTES.about}
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                isActive ? 'border-[#0F766E] text-[#0B1F3A]' : 'border-transparent hover:text-[#0B1F3A]'
              }`
            }
          >
            About
          </NavLink>
        </nav>

        {/* Right Actions: Search + Workspace + Start Learning — Free on desktop */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open global search"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0B1F3A] transition-colors cursor-pointer"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
          <Link
            to={ROUTES.learnerDashboard}
            className="px-2 py-1.5 text-sm font-medium text-[#334155] hover:text-[#0B1F3A] whitespace-nowrap shrink-0"
          >
            Workspace
          </Link>
          <ButtonLink to={ROUTES.learningEngine} variant="primary" size="sm">
            Start Learning — Free
          </ButtonLink>
        </div>

        {/* Tablet/Mobile Toggle */}
        <div className="flex lg:hidden items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open global search"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#0B1F3A] hover:bg-[#F1F5F9] cursor-pointer"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#0B1F3A] hover:bg-[#F1F5F9] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E2E8F0] bg-white px-4 pb-6 pt-3 max-h-[80vh] overflow-y-auto">
          <nav aria-label="Mobile public navigation" className="space-y-1">
            {MOBILE_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === ROUTES.home}
                className={({ isActive }) =>
                  `block rounded-md px-3 py-2.5 text-sm font-medium min-h-[44px] flex items-center ${
                    isActive ? 'bg-[#F0FDFA] text-[#0F766E]' : 'text-[#0F172A] hover:bg-[#F8FAFC]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-3">
            <ButtonLink to={ROUTES.learnerDashboard} variant="outline" size="md" className="w-full">
              Workspace
            </ButtonLink>
            <ButtonLink to={ROUTES.learningEngine} variant="primary" size="md" className="w-full">
              Start Learning — Free
            </ButtonLink>
          </div>

          <div className="mt-3 text-center">
            <p className="text-[11px] text-[#64748B]">
              No account required · Progress saves locally in this browser
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
