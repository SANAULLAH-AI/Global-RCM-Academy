import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck } from 'lucide-react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button, ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MetaRow } from '../components/ui/MetaText';
import { PageContainer } from '../components/ui/PageContainer';
import { INITIAL_ASSESSMENTS } from '../data/assessments';
import { DETAILED_CAREER_PATHWAYS, PROFESSIONAL_SKILL_MODULES } from '../data/career';
import { GLOSSARY_RECORDS } from '../data/glossary';
import { LEARNING_ENGINE_LESSONS } from '../data/lessons';
import { MASTER_DOMAINS } from '../data/taxonomy';
import { TRAINING_SIMULATIONS } from '../data/trainingLab';
import { useCareerStore } from '../hooks/useCareerStore';
import { ROUTES } from '../routes/routes';

export function CareerRoleDetailPage() {
  const { roleSlug } = useParams<{ roleSlug: string }>();
  const { pathname } = useLocation();
  const isLearnerContext = pathname.startsWith('/learner');
  const baseCareerPath = isLearnerContext ? ROUTES.learnerCareers : ROUTES.careers;

  const { roles, state, toggleSavedRole } = useCareerStore();
  const role = roles.find((r) => r.slug === roleSlug);

  if (!role) {
    return (
      <div className="py-16">
        <PageContainer width="narrow">
          <Card padding="lg" className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-[#0B1F3A]">Career role not found</h1>
            <p className="text-sm text-[#475569]">
              This role slug could not be located in the Career Center library.
            </p>
            <ButtonLink to={`${baseCareerPath}?tab=roles`} variant="primary" size="sm">
              Return to Role Library
            </ButtonLink>
          </Card>
        </PageContainer>
      </div>
    );
  }

  const saved = state.savedRoleIds.includes(role.id);

  return (
    <div className="py-10 lg:py-12">
      <PageContainer>
        <Breadcrumbs
          items={[
            { label: 'Career Center', to: baseCareerPath },
            { label: 'Role Library', to: `${baseCareerPath}?tab=roles` },
            { label: role.title },
          ]}
        />

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 border-b border-[#E2E8F0] pb-6">
          <div className="max-w-3xl space-y-2">
            <MetaRow items={[`Role #${String(role.number).padStart(2, '0')}`, role.track, role.levelBand, role.marketScopes.join(' / ')]} />
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              {role.title}
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">{role.overview}</p>
            <p className="text-xs text-[#64748B]">{role.jurisdictionNote}</p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Button
              variant={saved ? 'teal' : 'outline'}
              size="sm"
              onClick={() => toggleSavedRole(role.id)}
            >
              {saved ? (
                <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Bookmark className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{saved ? 'Saved' : 'Save Role'}</span>
            </Button>
            <ButtonLink to={`${baseCareerPath}?tab=readiness&role=${role.id}`} variant="primary" size="sm">
              Check Job Readiness
            </ButtonLink>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Main Column */}
          <div className="lg:col-span-8 space-y-6">
            <Card padding="lg">
              <h2 className="text-lg font-semibold text-[#0B1F3A]">Typical Responsibilities</h2>
              <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-[#334155]">
                {role.typicalResponsibilities.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </Card>

            <Card padding="lg">
              <h2 className="text-lg font-semibold text-[#0B1F3A]">Representative Daily Workflow</h2>
              <ol className="mt-4 space-y-3">
                {role.dailyWorkflow.map((w) => (
                  <li key={w.step} className="flex gap-3">
                    <span className="font-mono text-xs font-semibold text-[#0F766E] w-7 shrink-0 pt-0.5 tabular-nums">
                      0{w.step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#0B1F3A]">{w.title}</p>
                      <p className="text-sm text-[#475569]">{w.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Card>

            <div className="grid gap-5 md:grid-cols-2">
              <Card>
                <h2 className="text-base font-semibold text-[#0B1F3A]">Required Technical Skills</h2>
                <ul className="mt-3 list-disc pl-4 space-y-1.5 text-sm text-[#334155]">
                  {role.technicalSkills.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </Card>
              <Card>
                <h2 className="text-base font-semibold text-[#0B1F3A]">Required Soft Skills</h2>
                <ul className="mt-3 list-disc pl-4 space-y-1.5 text-sm text-[#334155]">
                  {role.softSkills.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </Card>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Card>
                <h2 className="text-base font-semibold text-[#0B1F3A]">Foundational Knowledge</h2>
                <ul className="mt-3 list-disc pl-4 space-y-1.5 text-sm text-[#334155]">
                  {role.foundationalKnowledge.map((k, i) => (
                    <li key={i}>{k}</li>
                  ))}
                </ul>
              </Card>
              <Card>
                <h2 className="text-base font-semibold text-[#0B1F3A]">Common Software &amp; Systems</h2>
                <ul className="mt-3 list-disc pl-4 space-y-1.5 text-sm text-[#334155]">
                  {role.commonSoftwareSystems.map((sys, i) => (
                    <li key={i}>{sys}</li>
                  ))}
                </ul>
              </Card>
            </div>

            <Card padding="lg">
              <h2 className="text-lg font-semibold text-[#0B1F3A]">Performance Metrics &amp; KPIs</h2>
              <div className="mt-4 divide-y divide-[#E2E8F0]">
                {role.kpis.map((kpi) => (
                  <div key={kpi.name} className="py-3 first:pt-0 last:pb-0">
                    <p className="text-sm font-semibold text-[#0B1F3A]">{kpi.name}</p>
                    <p className="text-sm text-[#334155] mt-0.5">{kpi.purpose}</p>
                    <p className="text-xs text-[#64748B] mt-0.5">{kpi.marketNote}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card tone="subtle" padding="lg">
              <h2 className="text-base font-semibold text-[#0B1F3A]">
                Entry Requirements (Market-Dependent)
              </h2>
              <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                {role.entryRequirementsNote}
              </p>
              <div className="mt-4 grid gap-4 md:grid-cols-2 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#0F766E]">
                    Illustrative Entry Paths
                  </p>
                  <ul className="mt-1.5 list-disc pl-4 space-y-1 text-[#334155]">
                    {role.typicalEntryPaths.map((ep, i) => (
                      <li key={i}>{ep}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#0F766E]">
                    Possible Progression (Non-Guaranteed)
                  </p>
                  <ol className="mt-1.5 list-decimal pl-4 space-y-1 text-[#334155]">
                    {role.experienceProgression.map((prog, i) => (
                      <li key={i}>{prog}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar Column */}
          <aside className="lg:col-span-4 space-y-5">
            <Card>
              <h3 className="text-sm font-semibold text-[#0B1F3A]">Recommended Lessons</h3>
              <ul className="mt-2.5 space-y-2 text-sm">
                {role.relatedLessonIds.map((lid) => {
                  const l = LEARNING_ENGINE_LESSONS.find((x) => x.lessonId === lid);
                  return l ? (
                    <li key={lid}>
                      <Link to={`/lessons/${l.slug}`} className="inline-flex items-center gap-1 text-[#0F766E] hover:underline">
                        <span>{l.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </Card>

            <Card>
              <h3 className="text-sm font-semibold text-[#0B1F3A]">Training Lab Simulations</h3>
              <ul className="mt-2.5 space-y-2 text-sm">
                {role.relatedSimulationIds.map((sid) => {
                  const s = TRAINING_SIMULATIONS.find((x) => x.id === sid);
                  return s ? (
                    <li key={sid}>
                      <Link to={`/training-lab/${s.slug}`} className="inline-flex items-center gap-1 text-[#0F766E] hover:underline">
                        <span>{s.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </Card>

            <Card>
              <h3 className="text-sm font-semibold text-[#0B1F3A]">Assessments</h3>
              <ul className="mt-2.5 space-y-2 text-sm">
                {role.relatedAssessmentIds.map((aid) => {
                  const a = INITIAL_ASSESSMENTS.find((x) => x.id === aid);
                  return a ? (
                    <li key={aid}>
                      <Link to={`/assessments/${a.slug}`} className="inline-flex items-center gap-1 text-[#0F766E] hover:underline">
                        <span>{a.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </Card>

            <Card>
              <h3 className="text-sm font-semibold text-[#0B1F3A]">Interview Preparation Topics</h3>
              <ul className="mt-2.5 list-disc pl-4 space-y-1 text-sm text-[#334155]">
                {role.interviewTopics.map((topic, idx) => (
                  <li key={idx}>{topic}</li>
                ))}
              </ul>
              <ButtonLink
                to={`${baseCareerPath}?tab=interviews&role=${role.id}`}
                variant="outline"
                size="sm"
                className="mt-4 w-full"
              >
                Practice Role Questions
              </ButtonLink>
            </Card>

            <Card>
              <h3 className="text-sm font-semibold text-[#0B1F3A]">Related Skills, Pathways &amp; Domains</h3>
              <div className="mt-2.5 space-y-2 text-xs text-[#475569]">
                <div>
                  <span className="font-semibold text-[#0B1F3A]">Pathways: </span>
                  {role.relatedPathwayIds
                    .map((pid) => DETAILED_CAREER_PATHWAYS.find((p) => p.id === pid)?.title)
                    .filter(Boolean)
                    .join(', ')}
                </div>
                <div>
                  <span className="font-semibold text-[#0B1F3A]">Skills Modules: </span>
                  {role.recommendedSkillModuleIds
                    .map((mid) => PROFESSIONAL_SKILL_MODULES.find((m) => m.id === mid)?.title)
                    .filter(Boolean)
                    .join(', ')}
                </div>
                <div>
                  <span className="font-semibold text-[#0B1F3A]">Taxonomy Domains: </span>
                  {role.relatedDomainIds
                    .map((did) => MASTER_DOMAINS.find((d) => d.id === did)?.title)
                    .filter(Boolean)
                    .join('; ')}
                </div>
                <div className="flex flex-wrap gap-x-2 gap-y-1 pt-1">
                  {role.relatedGlossaryIds.map((gid) => {
                    const g = GLOSSARY_RECORDS.find((x) => x.id === gid);
                    return g ? (
                      <Link key={gid} to={`/glossary/${g.slug}`} className="text-[#0F766E] hover:underline">
                        {g.term}
                      </Link>
                    ) : null;
                  })}
                </div>
              </div>
            </Card>
          </aside>
        </div>

        <div className="mt-8">
          <Link
            to={`${baseCareerPath}?tab=roles`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F766E] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all {roles.length} career roles</span>
          </Link>
        </div>
      </PageContainer>
    </div>
  );
}
