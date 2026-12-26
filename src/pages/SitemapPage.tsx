import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { PageContainer } from '../components/ui/PageContainer';
import { PageHeader } from '../components/ui/PageHeader';
import { INITIAL_ASSESSMENTS, INITIAL_QUESTIONS } from '../data/assessments';
import { USER_JOURNEYS } from '../data/hierarchy';
import { TRAINING_SIMULATIONS } from '../data/trainingLab';
import { buildLegalPath, ROUTES } from '../routes/routes';

const SITEMAP_GROUPS = [
  {
    title: 'Public Website Navigation',
    links: [
      { label: 'Home', to: ROUTES.home },
      { label: 'Explore Learning', to: ROUTES.explore },
      { label: 'Learning Paths', to: ROUTES.learningPaths },
      { label: 'Learning Engine (Sample Lessons)', to: ROUTES.learningEngine },
      { label: 'Knowledge Taxonomy (37 Domains)', to: ROUTES.taxonomy },
      { label: 'Knowledge Hierarchy (8 Levels)', to: ROUTES.knowledge },
      { label: 'Medical Glossary', to: ROUTES.glossary },
      { label: 'Knowledge Library', to: ROUTES.library },
      { label: 'Practice Lab', to: ROUTES.practice },
      { label: `Practical Training Lab (${TRAINING_SIMULATIONS.length} Sims)`, to: ROUTES.trainingLab },
      { label: `Assessment Engine (${INITIAL_ASSESSMENTS.length} Assessments / ${INITIAL_QUESTIONS.length} Qs)`, to: ROUTES.assessments },
      { label: 'Verify Educational Certificate', to: ROUTES.certificateVerify },
      { label: 'Career Center', to: ROUTES.careers },
      { label: 'Global Search', to: ROUTES.search },
      { label: 'About', to: ROUTES.about },
      { label: 'Help Center', to: ROUTES.help },
      { label: 'FAQ', to: ROUTES.faq },
      { label: 'Contact', to: ROUTES.contact },
      { label: 'Login (Optional Preview)', to: ROUTES.login },
      { label: 'Get Started (Optional Preview)', to: ROUTES.getStarted },
    ],
  },
  {
    title: 'Learner Application Workspace',
    links: [
      { label: 'Dashboard', to: ROUTES.learnerDashboard },
      { label: 'My Learning', to: ROUTES.learnerMyLearning },
      { label: 'Explore Courses', to: ROUTES.learnerCourses },
      { label: 'Learning Paths', to: ROUTES.learnerLearningPaths },
      { label: 'Glossary', to: ROUTES.learnerGlossary },
      { label: 'Knowledge Library', to: ROUTES.learnerLibrary },
      { label: 'Practice Lab', to: ROUTES.learnerPractice },
      { label: `Training Lab (${TRAINING_SIMULATIONS.length} Sims)`, to: ROUTES.learnerTrainingLab },
      { label: 'Assessments', to: ROUTES.learnerAssessments },
      { label: 'Bookmarks', to: ROUTES.learnerBookmarks },
      { label: 'Notes', to: ROUTES.learnerNotes },
      { label: 'Certificates', to: ROUTES.learnerCertificates },
      { label: 'AI Tutor (Open Access)', to: ROUTES.learnerAiTutor },
      { label: 'Career Center', to: ROUTES.learnerCareers },
      { label: 'Settings', to: ROUTES.learnerSettings },
    ],
  },
  {
    title: 'Legal, System & Protected Portals',
    links: [
      { label: 'Privacy Policy', to: buildLegalPath('privacy') },
      { label: 'Terms of Use', to: buildLegalPath('terms') },
      { label: 'Educational Disclaimer', to: buildLegalPath('disclaimer') },
      { label: 'Accessibility Statement', to: buildLegalPath('accessibility') },
      { label: 'Access Denied Template', to: ROUTES.accessDenied },
      { label: 'Admin Console (Role-Gated)', to: ROUTES.admin },
    ],
  },
];

export function SitemapPage() {
  return (
    <div className="py-10 lg:py-12">
      <PageContainer>
        <PageHeader
          breadcrumbs={[{ label: 'Home', to: ROUTES.home }, { label: 'Sitemap & User Journeys' }]}
          kicker="Information Architecture"
          title="Platform Sitemap & User Journeys"
          description="Complete visual directory of public pages, learner workspace views, protected administration routes, and end-to-end guided journeys."
          showSearchLink
        />

        {/* Sitemap Directory */}
        <div className="grid gap-6 md:grid-cols-3">
          {SITEMAP_GROUPS.map((group) => (
            <Card key={group.title} padding="md">
              <h2 className="text-base font-semibold text-[#0B1F3A]">{group.title}</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[#334155] hover:text-[#0F766E] hover:underline transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* 7 Guided User Journeys */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold text-[#0B1F3A]">Guided User Journeys</h2>
          <p className="mt-1.5 text-sm text-[#475569] max-w-2xl">
            Step-by-step pathways validating navigation flows for visitors, learners, and protected
            administrators.
          </p>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {USER_JOURNEYS.map((journey) => (
              <Card key={journey.id} padding="md">
                <p className="text-xs font-semibold text-[#0F766E]">{journey.persona}</p>
                <h3 className="mt-1 text-lg font-semibold text-[#0B1F3A]">{journey.title}</h3>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">{journey.summary}</p>
                <ol className="mt-4 divide-y divide-[#F1F5F9] border-t border-[#E2E8F0]">
                  {journey.steps.map((s) => (
                    <li key={s.step}>
                      <Link
                        to={s.to}
                        className="flex items-center justify-between gap-3 py-3 text-sm hover:text-[#0F766E] transition-colors"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-xs text-[#64748B] mr-2 tabular-nums">
                            {s.step}
                          </span>
                          <span className="font-medium text-[#0B1F3A]">{s.label}</span>
                          <p className="text-xs text-[#64748B] ml-6 mt-0.5">{s.description}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ol>
              </Card>
            ))}
          </div>
        </section>
      </PageContainer>
    </div>
  );
}
