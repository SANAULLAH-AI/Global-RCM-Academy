import { Link } from 'react-router-dom';
import { useAccessibility } from '../../hooks/useAccessibility';
import { TRAINING_SIMULATIONS } from '../../data/trainingLab';
import { buildLegalPath, ROUTES } from '../../routes/routes';

interface SiteFooterProps {
  onOpenSearch: () => void;
}

export function SiteFooter({ onOpenSearch }: SiteFooterProps) {
  const { settings, toggleLargeText, toggleHighContrast, toggleReduceMotion, resetAccessibility } =
    useAccessibility();

  const hasA11yOverride = settings.largeText || settings.highContrast || settings.reduceMotion;

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#0B1F3A] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link to={ROUTES.home} className="font-display text-lg font-bold tracking-tight text-white">
              Global RCM Academy
            </Link>
            <p className="mt-3 max-w-sm text-sm text-[#CBD5E1] leading-relaxed">
              International learning architecture for Medical Billing, Medical Coding, Healthcare
              Administration, and Revenue Cycle Management—clearly distinguishing global principles
              from US-specific regulations.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex items-center gap-2 rounded-md border border-[#1E3A5F] bg-[#132D52] px-3.5 py-2 text-xs font-medium text-[#E2E8F0] hover:bg-[#1D3F6E] transition-colors cursor-pointer"
              >
                <span>Search platform</span>
                <kbd className="font-mono text-[10px] text-[#94A3B8]">Ctrl+K</kbd>
              </button>
              <Link
                to={ROUTES.sitemap}
                className="inline-flex items-center rounded-md border border-[#1E3A5F] px-3.5 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white hover:border-[#3B6496] transition-colors"
              >
                Full Sitemap &amp; Journeys
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wide text-[#94A3B8]">Curriculum</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E2E8F0]">
              <li><Link to={ROUTES.explore} className="hover:text-[#5EEAD4] transition-colors">Explore Learning</Link></li>
              <li><Link to={ROUTES.learningPaths} className="hover:text-[#5EEAD4] transition-colors">Learning Paths</Link></li>
              <li><Link to={ROUTES.learningEngine} className="hover:text-[#5EEAD4] transition-colors">Learning Engine</Link></li>
              <li><Link to={ROUTES.taxonomy} className="hover:text-[#5EEAD4] transition-colors">Master Taxonomy (37)</Link></li>
              <li><Link to={ROUTES.knowledge} className="hover:text-[#5EEAD4] transition-colors">Knowledge Hierarchy</Link></li>
              <li><Link to={ROUTES.practice} className="hover:text-[#5EEAD4] transition-colors">Practice Lab</Link></li>
              <li><Link to={ROUTES.trainingLab} className="hover:text-[#5EEAD4] transition-colors">Training Lab ({TRAINING_SIMULATIONS.length} Sims)</Link></li>
              <li><Link to={ROUTES.assessments} className="hover:text-[#5EEAD4] transition-colors">Assessments &amp; Bank</Link></li>
              <li><Link to={ROUTES.certificateVerify} className="hover:text-[#5EEAD4] transition-colors">Verify Certificate</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wide text-[#94A3B8]">Knowledge</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E2E8F0]">
              <li><Link to={ROUTES.glossary} className="hover:text-[#5EEAD4] transition-colors">Medical Glossary</Link></li>
              <li><Link to={ROUTES.library} className="hover:text-[#5EEAD4] transition-colors">Knowledge Library</Link></li>
              <li><Link to={ROUTES.careers} className="hover:text-[#5EEAD4] transition-colors">Career Center</Link></li>
              <li><Link to={ROUTES.learnerDashboard} className="hover:text-[#5EEAD4] transition-colors">Learner Workspace</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wide text-[#94A3B8]">Support</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E2E8F0]">
              <li><Link to={ROUTES.about} className="hover:text-[#5EEAD4] transition-colors">About</Link></li>
              <li><Link to={ROUTES.help} className="hover:text-[#5EEAD4] transition-colors">Help Center</Link></li>
              <li><Link to={ROUTES.faq} className="hover:text-[#5EEAD4] transition-colors">FAQ</Link></li>
              <li><Link to={ROUTES.contact} className="hover:text-[#5EEAD4] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wide text-[#94A3B8]">Legal</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E2E8F0]">
              <li><Link to={buildLegalPath('privacy')} className="hover:text-[#5EEAD4] transition-colors">Privacy Policy</Link></li>
              <li><Link to={buildLegalPath('terms')} className="hover:text-[#5EEAD4] transition-colors">Terms of Use</Link></li>
              <li><Link to={buildLegalPath('disclaimer')} className="hover:text-[#5EEAD4] transition-colors">Educational Disclaimer</Link></li>
              <li><Link to={buildLegalPath('accessibility')} className="hover:text-[#5EEAD4] transition-colors">Accessibility</Link></li>
            </ul>
          </div>
        </div>

        {/* Accessibility Controls Strip */}
        <div className="mt-10 rounded-lg border border-[#1E3A5F] bg-[#0F2746] px-4 py-3.5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-medium text-[#CBD5E1]">Accessibility Controls</p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={toggleLargeText}
              aria-pressed={settings.largeText}
              className={`rounded px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                settings.largeText
                  ? 'bg-[#0F766E] text-white'
                  : 'bg-[#132D52] text-[#E2E8F0] hover:bg-[#1D3F6E]'
              }`}
            >
              Larger Text: {settings.largeText ? 'On' : 'Off'}
            </button>
            <button
              type="button"
              onClick={toggleHighContrast}
              aria-pressed={settings.highContrast}
              className={`rounded px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                settings.highContrast
                  ? 'bg-[#0F766E] text-white'
                  : 'bg-[#132D52] text-[#E2E8F0] hover:bg-[#1D3F6E]'
              }`}
            >
              High Contrast: {settings.highContrast ? 'On' : 'Off'}
            </button>
            <button
              type="button"
              onClick={toggleReduceMotion}
              aria-pressed={settings.reduceMotion}
              className={`rounded px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                settings.reduceMotion
                  ? 'bg-[#0F766E] text-white'
                  : 'bg-[#132D52] text-[#E2E8F0] hover:bg-[#1D3F6E]'
              }`}
            >
              Reduce Motion: {settings.reduceMotion ? 'On' : 'Off'}
            </button>
            {hasA11yOverride && (
              <button
                type="button"
                onClick={resetAccessibility}
                className="px-2 py-1.5 text-xs text-[#94A3B8] hover:text-white underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-[#1E3A5F] pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#94A3B8]">
          <p>© 2026 Global RCM Academy. Architecture &amp; Navigation Foundation.</p>
          <p className="max-w-xl sm:text-right leading-relaxed">
            Educational orientation only—not medical, legal, compliance, or payer-specific professional advice.
            Contact placeholders: <span className="font-mono text-[#CBD5E1]">support@globalrcmacademy.example</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
