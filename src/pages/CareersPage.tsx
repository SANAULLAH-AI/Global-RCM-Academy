import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Compass,
  Globe2,
  Map,
  Search,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ARCallingPracticePanel } from '../components/career/ARCallingPracticePanel';
import { InterviewPracticePanel } from '../components/career/InterviewPracticePanel';
import { JobReadinessPanel } from '../components/career/JobReadinessPanel';
import { ResumeGuidancePanel } from '../components/career/ResumeGuidancePanel';
import { SkillsModulePanel } from '../components/career/SkillsModulePanel';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button, ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MetaRow } from '../components/ui/MetaText';
import { PageContainer, SectionHeader } from '../components/ui/PageContainer';
import {
  AR_CALLING_SCENARIOS,
  DETAILED_CAREER_PATHWAYS,
  GLOBAL_MARKET_PERSPECTIVES,
  PROFESSIONAL_SKILL_MODULES,
  RESUME_GUIDE_TEMPLATES,
} from '../data/career';
import { INITIAL_ASSESSMENTS } from '../data/assessments';
import { LEARNING_ENGINE_LESSONS } from '../data/lessons';
import { TRAINING_SIMULATIONS } from '../data/trainingLab';
import { useCareerStore } from '../hooks/useCareerStore';
import { ROUTES } from '../routes/routes';
import type { CareerLevelBand, CareerMarketScope } from '../types/career';

type CareerTab =
  | 'overview'
  | 'roles'
  | 'pathways'
  | 'skills'
  | 'interviews'
  | 'ar-calling'
  | 'resumes'
  | 'readiness';

const LEVEL_BANDS: CareerLevelBand[] = [
  'Beginner',
  'Entry-Level',
  'Intermediate',
  'Senior',
  'Leadership',
];

const MARKET_SCOPES: ('All' | CareerMarketScope)[] = [
  'All',
  'US RCM',
  'International',
  'Remote / Outsourcing',
  'Global / Comparative',
];

export function CareersPage() {
  const { roles, questions, state, toggleSavedRole, setSelectedPathway } = useCareerStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const { pathname } = useLocation();
  const isLearnerContext = pathname.startsWith('/learner');
  const baseCareerPath = isLearnerContext ? ROUTES.learnerCareers : ROUTES.careers;

  const activeTab = (searchParams.get('tab') as CareerTab) || 'overview';
  const focusRoleId = searchParams.get('role') || undefined;

  const [roleQuery, setRoleQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<'All' | CareerLevelBand>('All');
  const [marketFilter, setMarketFilter] = useState<'All' | CareerMarketScope>('All');

  const setTab = (tab: CareerTab, roleId?: string) => {
    const next = new URLSearchParams();
    next.set('tab', tab);
    if (roleId) next.set('role', roleId);
    setSearchParams(next);
  };

  const filteredRoles = useMemo(() => {
    const q = roleQuery.trim().toLowerCase();
    return roles.filter((r) => {
      if (levelFilter !== 'All' && r.levelBand !== levelFilter) return false;
      if (marketFilter !== 'All' && !r.marketScopes.includes(marketFilter)) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.track.toLowerCase().includes(q) ||
        r.overview.toLowerCase().includes(q) ||
        r.technicalSkills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [roles, roleQuery, levelFilter, marketFilter]);

  const TABS: { id: CareerTab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'roles', label: `Role Library (${roles.length})` },
    { id: 'pathways', label: `Pathways (${DETAILED_CAREER_PATHWAYS.length})` },
    { id: 'skills', label: `Professional Skills (${PROFESSIONAL_SKILL_MODULES.length})` },
    { id: 'interviews', label: `Interview Prep (${questions.length})` },
    { id: 'ar-calling', label: `AR Calling (${AR_CALLING_SCENARIOS.length})` },
    { id: 'resumes', label: `Resumes (${RESUME_GUIDE_TEMPLATES.length})` },
    { id: 'readiness', label: 'Job Readiness' },
  ];

  return (
    <div className="py-10 lg:py-12">
      <PageContainer>
        <Breadcrumbs
          items={[
            { label: isLearnerContext ? 'Workspace' : 'Home', to: isLearnerContext ? ROUTES.learnerDashboard : ROUTES.home },
            { label: 'Career Center' },
          ]}
        />

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0F766E]">
              Career Development &amp; Job Readiness Center
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              Career Center
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
              Explore healthcare revenue cycle roles from Beginner to Leadership, follow illustrative pathways, practice communication and interviews, prepare honest resumes, and measure your educational job readiness.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Button variant="primary" size="sm" onClick={() => setTab('readiness')}>
              Check Job Readiness
            </Button>
            <Button variant="outline" size="sm" onClick={() => setTab('roles')}>
              Browse All {roles.length} Roles
            </Button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Career Center sections"
          className="mt-8 flex overflow-x-auto gap-1.5 border-b border-[#E2E8F0] pb-2"
        >
          {TABS.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap rounded-md transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0B1F3A]'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8">
          {/* 1. OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-12">
              {/* Summary Metrics */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <p className="text-xs text-[#64748B]">Career Role Profiles</p>
                  <p className="mt-1 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
                    {roles.length}
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {state.savedRoleIds.length} saved in workspace
                  </p>
                </Card>
                <Card>
                  <p className="text-xs text-[#64748B]">Illustrative Pathways</p>
                  <p className="mt-1 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
                    {DETAILED_CAREER_PATHWAYS.length}
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {state.selectedPathwayId ? '1 active pathway selected' : 'Beginner to Leadership'}
                  </p>
                </Card>
                <Card>
                  <p className="text-xs text-[#64748B]">Professional Skills</p>
                  <p className="mt-1 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
                    {state.completedSkillModuleIds.length}/{PROFESSIONAL_SKILL_MODULES.length}
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Modules completed locally
                  </p>
                </Card>
                <Card>
                  <p className="text-xs text-[#64748B]">Practice Activity</p>
                  <p className="mt-1 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
                    {state.interviewHistory.length + state.arCallLogs.length}
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {state.interviewHistory.length} interview · {state.arCallLogs.length} call logs
                  </p>
                </Card>
              </div>

              {/* Browse by Experience Level Band */}
              <section>
                <SectionHeader
                  title="Career pathways by experience level"
                  description="Explore roles grouped cleanly from foundational entry points through executive leadership."
                />
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {LEVEL_BANDS.map((band) => {
                    const count = roles.filter((r) => r.levelBand === band).length;
                    return (
                      <button
                        key={band}
                        type="button"
                        onClick={() => {
                          setLevelFilter(band);
                          setTab('roles');
                        }}
                        className="text-left rounded-lg border border-[#E2E8F0] bg-white p-4 hover:border-[#0F766E] transition-colors cursor-pointer"
                      >
                        <p className="text-xs font-semibold text-[#0F766E]">{count} roles</p>
                        <p className="mt-1 text-base font-semibold text-[#0B1F3A]">{band}</p>
                        <p className="mt-2 inline-flex items-center gap-1 text-xs text-[#475569]">
                          <span>View roles</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </p>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Quick Launch Pillars */}
              <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    tab: 'skills' as CareerTab,
                    title: 'Professional Skills Academy',
                    desc: '15 practical modules covering business emails, telephone etiquette, active listening, critical thinking, ethics, privacy, and remote professionalism.',
                  },
                  {
                    tab: 'interviews' as CareerTab,
                    title: 'Interview Preparation Center',
                    desc: `${questions.length} structured questions across 12 topics plus an interactive role-filtered practice mode with concept feedback.`,
                  },
                  {
                    tab: 'ar-calling' as CareerTab,
                    title: 'AR Calling & Payer Scripts',
                    desc: '7 fictional educational call scenarios with opening statements, conversation scripts, documentation templates, and outcome recording.',
                  },
                  {
                    tab: 'resumes' as CareerTab,
                    title: 'Resume & Portfolio Builder',
                    desc: '5 role-specific resume structures, fictional samples, editable blank drafts (no fabricated history), and an interview checklist.',
                  },
                  {
                    tab: 'readiness' as CareerTab,
                    title: 'Job Readiness Self-Assessment',
                    desc: 'Connects your real completed lessons, Training Lab scores, Assessment Engine results, and skill practice into 6 readiness dimensions.',
                  },
                  {
                    tab: 'pathways' as CareerTab,
                    title: 'Structured Career Roadmaps',
                    desc: '5 illustrative progression tracks showing skills, courses, simulations, assessments, and milestones at each stage.',
                  },
                ].map((item) => (
                  <Card key={item.tab} className="flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="text-base font-semibold text-[#0B1F3A]">{item.title}</h3>
                      <p className="mt-2 text-sm text-[#475569] leading-relaxed">{item.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTab(item.tab)}
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#0F766E] hover:underline cursor-pointer w-fit"
                    >
                      <span>Open section</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </Card>
                ))}
              </section>

              {/* Global & Jurisdiction Awareness */}
              <section className="border-t border-[#E2E8F0] pt-10">
                <SectionHeader
                  title="Global career & jurisdiction awareness"
                  description="Clear separation between US revenue cycle workflows, international health systems, and remote/outsourcing markets (including Pakistan)."
                />
                <div className="mt-6 grid gap-5 lg:grid-cols-3">
                  {GLOBAL_MARKET_PERSPECTIVES.map((mkt) => (
                    <Card key={mkt.id} tone="subtle" className="space-y-2.5">
                      <p className="text-xs font-semibold text-[#0F766E] inline-flex items-center gap-1.5">
                        <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{mkt.scopeLabel}</span>
                      </p>
                      <h3 className="text-base font-semibold text-[#0B1F3A]">{mkt.region}</h3>
                      <p className="text-sm text-[#334155] leading-relaxed">{mkt.summary}</p>
                      <p className="text-xs text-[#475569]">{mkt.workflowNote}</p>
                      <p className="text-[11px] text-[#64748B] border-t border-[#CBD5E1] pt-2">
                        {mkt.disclaimer}
                      </p>
                    </Card>
                  ))}
                </div>
              </section>

              {/* Recommended Cross-Platform Links */}
              <Card tone="navy" padding="lg">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                  <div>
                    <p className="text-xs font-medium text-[#5EEAD4]">Integrated Curriculum</p>
                    <h2 className="mt-1 text-xl font-semibold text-white">
                      Build readiness across lessons, labs, and assessments
                    </h2>
                    <p className="mt-1.5 text-sm text-[#CBD5E1]">
                      Your Career Center readiness score updates automatically as you complete existing Academy activities.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5 shrink-0">
                    <ButtonLink to={isLearnerContext ? ROUTES.learnerTrainingLab : ROUTES.trainingLab} variant="outline" size="sm" className="!border-white/30 !text-white hover:!bg-white/10">
                      Training Lab
                    </ButtonLink>
                    <ButtonLink to={isLearnerContext ? ROUTES.learnerAssessments : ROUTES.assessments} variant="teal" size="sm">
                      Assessments
                    </ButtonLink>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* 2. ROLE LIBRARY TAB */}
          {activeTab === 'roles' && (
            <div className="space-y-6">
              <div className="grid gap-3 md:grid-cols-4">
                <div className="md:col-span-2 relative">
                  <Search className="h-4 w-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                  <input
                    type="text"
                    value={roleQuery}
                    onChange={(e) => setRoleQuery(e.target.value)}
                    placeholder="Search 20 roles by title, track, or skill..."
                    className="w-full rounded-md border border-[#CBD5E1] bg-white pl-9 pr-3 py-2 text-sm text-[#0F172A]"
                  />
                </div>
                <select
                  value={levelFilter}
                  onChange={(e) => setLevelFilter(e.target.value as 'All' | CareerLevelBand)}
                  className="rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
                >
                  <option value="All">All Experience Levels</option>
                  {LEVEL_BANDS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
                <select
                  value={marketFilter}
                  onChange={(e) => setMarketFilter(e.target.value as 'All' | CareerMarketScope)}
                  className="rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
                >
                  {MARKET_SCOPES.map((m) => (
                    <option key={m} value={m}>
                      {m === 'All' ? 'All Markets' : m}
                    </option>
                  ))}
                </select>
              </div>

              <p className="text-xs text-[#64748B]">
                Showing {filteredRoles.length} of {roles.length} role profiles. Entry requirements and KPI benchmarks are market-dependent.
              </p>

              <div className="grid gap-5 md:grid-cols-2">
                {filteredRoles.map((role) => {
                  const saved = state.savedRoleIds.includes(role.id);
                  return (
                    <Card key={role.id} id={role.id} className="flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <MetaRow items={[`#${String(role.number).padStart(2, '0')}`, role.levelBand, role.track]} />
                          <button
                            type="button"
                            onClick={() => toggleSavedRole(role.id)}
                            aria-label={saved ? `Remove ${role.title} from saved roles` : `Save ${role.title}`}
                            className="p-1.5 rounded-md border border-[#E2E8F0] hover:bg-[#F8FAFC] cursor-pointer shrink-0"
                          >
                            {saved ? (
                              <BookmarkCheck className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                            ) : (
                              <Bookmark className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                        <h3 className="mt-2 text-lg font-semibold text-[#0B1F3A]">
                          <Link to={`${baseCareerPath}/roles/${role.slug}`} className="hover:text-[#0F766E] hover:underline">
                            {role.title}
                          </Link>
                        </h3>
                        <p className="mt-2 text-sm text-[#475569] leading-relaxed">{role.overview}</p>
                        <p className="mt-3 text-xs text-[#64748B]">
                          <span className="font-semibold text-[#334155]">Markets:</span>{' '}
                          {role.marketScopes.join(' · ')}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5F9] pt-3 text-xs">
                        <button
                          type="button"
                          onClick={() => setTab('readiness', role.id)}
                          className="font-medium text-[#334155] hover:text-[#0B1F3A] hover:underline cursor-pointer"
                        >
                          Check readiness
                        </button>
                        <Link
                          to={`${baseCareerPath}/roles/${role.slug}`}
                          className="inline-flex items-center gap-1 font-semibold text-[#0F766E] hover:underline"
                        >
                          <span>Full role profile</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. CAREER PATHWAYS TAB */}
          {activeTab === 'pathways' && (
            <div className="space-y-8">
              <div className="border-b border-[#E2E8F0] pb-4">
                <h2 className="text-xl font-semibold text-[#0B1F3A] flex items-center gap-2">
                  <Map className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                  <span>Illustrative Career Pathways</span>
                </h2>
                <p className="mt-1 text-sm text-[#475569]">
                  Visual roadmaps showing how skills, lessons, labs, and assessments compound over time. Pathways are illustrative—not guaranteed promotions.
                </p>
              </div>

              <div className="space-y-6">
                {DETAILED_CAREER_PATHWAYS.map((pw) => {
                  const isSelected = state.selectedPathwayId === pw.id;
                  return (
                    <Card key={pw.id} padding="lg" className="space-y-5">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold text-[#0F766E]">
                            {pw.stages.length} Stages · {pw.marketNote}
                          </p>
                          <h3 className="mt-1 text-xl font-semibold text-[#0B1F3A]">{pw.title}</h3>
                          <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">{pw.summary}</p>
                        </div>
                        <Button
                          variant={isSelected ? 'teal' : 'outline'}
                          size="sm"
                          onClick={() => setSelectedPathway(isSelected ? null : pw.id)}
                          className="shrink-0"
                        >
                          <Compass className="h-4 w-4" aria-hidden="true" />
                          <span>{isSelected ? 'Selected Pathway' : 'Select as My Pathway'}</span>
                        </Button>
                      </div>

                      <div className="grid gap-4 lg:grid-cols-4">
                        {pw.stages.map((st) => {
                          const linkedRole = st.roleId ? roles.find((r) => r.id === st.roleId) : undefined;
                          return (
                            <div
                              key={st.stageNumber}
                              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 flex flex-col justify-between gap-3"
                            >
                              <div className="space-y-2">
                                <p className="font-mono text-xs font-semibold text-[#0F766E]">
                                  {st.stageLabel} · {st.levelBand}
                                </p>
                                <h4 className="text-sm font-semibold text-[#0B1F3A]">
                                  {linkedRole ? (
                                    <Link to={`${baseCareerPath}/roles/${linkedRole.slug}`} className="hover:underline">
                                      {st.roleTitle}
                                    </Link>
                                  ) : (
                                    st.roleTitle
                                  )}
                                </h4>
                                <p className="text-xs text-[#475569]">{st.focusSummary}</p>
                                <ul className="list-disc pl-4 text-xs text-[#334155] space-y-0.5">
                                  {st.requiredSkills.slice(0, 3).map((sk) => (
                                    <li key={sk}>{sk}</li>
                                  ))}
                                </ul>
                              </div>

                              <div className="border-t border-[#E2E8F0] pt-2 text-[11px] text-[#64748B] space-y-1">
                                <p className="font-semibold text-[#334155]">Recommended:</p>
                                {st.recommendedLessonIds.slice(0, 1).map((lid) => {
                                  const l = LEARNING_ENGINE_LESSONS.find((x) => x.lessonId === lid);
                                  return l ? (
                                    <Link key={lid} to={`/lessons/${l.slug}`} className="block text-[#0F766E] hover:underline truncate">
                                      Lesson: {l.title}
                                    </Link>
                                  ) : null;
                                })}
                                {st.recommendedSimulationIds.slice(0, 1).map((sid) => {
                                  const s = TRAINING_SIMULATIONS.find((x) => x.id === sid);
                                  return s ? (
                                    <Link key={sid} to={`/training-lab/${s.slug}`} className="block text-[#0F766E] hover:underline truncate">
                                      Lab: {s.title}
                                    </Link>
                                  ) : null;
                                })}
                                {st.recommendedAssessmentIds.slice(0, 1).map((aid) => {
                                  const a = INITIAL_ASSESSMENTS.find((x) => x.id === aid);
                                  return a ? (
                                    <Link key={aid} to={`/assessments/${a.slug}`} className="block text-[#0F766E] hover:underline truncate">
                                      Assessment: {a.title}
                                    </Link>
                                  ) : null;
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <p className="text-[11px] text-[#64748B]">{pw.disclaimer}</p>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. PROFESSIONAL SKILLS TAB */}
          {activeTab === 'skills' && <SkillsModulePanel />}

          {/* 5. INTERVIEW PREP TAB */}
          {activeTab === 'interviews' && <InterviewPracticePanel defaultRoleId={focusRoleId} />}

          {/* 6. AR CALLING PRACTICE TAB */}
          {activeTab === 'ar-calling' && <ARCallingPracticePanel />}

          {/* 7. RESUME & PORTFOLIO TAB */}
          {activeTab === 'resumes' && <ResumeGuidancePanel />}

          {/* 8. JOB READINESS TAB */}
          {activeTab === 'readiness' && <JobReadinessPanel initialRoleId={focusRoleId} />}
        </div>
      </PageContainer>
    </div>
  );
}
