import { ArrowRight, BookOpen, Clock, Globe2, Lock } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SearchInput } from '../components/search/SearchInput';
import { Card } from '../components/ui/Card';
import { PageContainer } from '../components/ui/PageContainer';
import { PageHeader } from '../components/ui/PageHeader';
import { CURRICULUM_STAGES } from '../data/curriculum';
import { LEARNING_ENGINE_LESSONS } from '../data/lessons';
import { useCmsStore } from '../hooks/useCmsStore';
import { useCurriculumStore } from '../hooks/useCurriculumStore';
import {
  CURRICULUM_STATUS_LABELS,
  type CurriculumStatus,
} from '../types/curriculum';
import { isRecordPubliclyVisible } from '../utils/cmsWorkflow';

export function CurriculumPage() {
  const { coverage, totals } = useCurriculumStore();
  const { state: cmsState } = useCmsStore();
  const [query, setQuery] = useState('');
  const [stageFilter, setStageFilter] = useState('all');
  const [availability, setAvailability] = useState<'all' | 'published-only' | 'planned'>('all');

  const filteredStages = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CURRICULUM_STAGES.filter((st) => stageFilter === 'all' || st.id === stageFilter)
      .map((stage) => {
        const items = coverage
          .filter((c) => c.plan.stageId === stage.id)
          .filter((c) => {
            if (availability === 'published-only' && c.publishedLessonCount === 0) return false;
            if (availability === 'planned' && c.publishedLessonCount > 0) return false;
            if (!q) return true;
            return (
              c.domainTitle.toLowerCase().includes(q) ||
              c.plan.description.toLowerCase().includes(q) ||
              c.plan.jurisdiction.toLowerCase().includes(q)
            );
          });
        return { stage, items };
      })
      .filter((entry) => entry.items.length > 0);
  }, [coverage, query, stageFilter, availability]);

  const badgeTone = (status: CurriculumStatus) => {
    if (status === 'published') return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    if (status === 'in-progress') return 'bg-teal-50 text-teal-800 border-teal-200';
    return 'bg-slate-100 text-slate-600 border-slate-200';
  };

  return (
    <div className="py-10 lg:py-12">
      <PageContainer width="wide">
        <PageHeader
          kicker="Global RCM Academy · 7-Stage Learning Sequence"
          title="37-Domain Curriculum Roadmap"
          description="Explore our structured progression from Medical Billing Foundations through Leadership & Global Healthcare Comparisons. Published lessons are clearly distinguished from upcoming planned domains."
        />

        {/* Overview KPIs */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <p className="text-xs text-[#64748B]">Structured Domains</p>
            <p className="mt-1 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
              {totals.totalDomains}
            </p>
          </Card>
          <Card>
            <p className="text-xs text-[#64748B]">Published Sample Lessons</p>
            <p className="mt-1 font-display text-3xl font-bold text-[#0F766E] tabular-nums">
              {totals.totalPublishedLessons}
            </p>
          </Card>
          <Card>
            <p className="text-xs text-[#64748B]">Domains With Live Lessons</p>
            <p className="mt-1 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
              {totals.domainsWithPublished} / {totals.totalDomains}
            </p>
          </Card>
          <Card>
            <p className="text-xs text-[#64748B]">Planned / Upcoming Domains</p>
            <p className="mt-1 font-display text-3xl font-bold text-slate-600 tabular-nums">
              {totals.domainsPlannedOrNotStarted}
            </p>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <div className="grid gap-3 md:grid-cols-3">
            <SearchInput value={query} onChange={setQuery} placeholder="Search domains, topics, or regions…" />
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
            >
              <option value="all">All 7 Stages</option>
              {CURRICULUM_STAGES.map((s) => (
                <option key={s.id} value={s.id}>{s.title}</option>
              ))}
            </select>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value as 'all' | 'published-only' | 'planned')}
              className="rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
            >
              <option value="all">All Domains (Live &amp; Planned)</option>
              <option value="published-only">With Published Lessons Only</option>
              <option value="planned">Upcoming / Planned Only</option>
            </select>
          </div>
        </Card>

        {/* Stage Sections */}
        <div className="space-y-10">
          {filteredStages.map(({ stage, items }) => (
            <section key={stage.id} className="space-y-4">
              <div className="border-b border-[#E2E8F0] pb-3">
                <h2 className="font-display text-xl font-bold text-[#0B1F3A]">{stage.title}</h2>
                <p className="mt-1 text-sm text-[#475569]">{stage.description}</p>
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                {items.map((c) => {
                  const liveLessons = c.plan.mappedLessonIds
                    .map((id) => LEARNING_ENGINE_LESSONS.find((l) => l.lessonId === id))
                    .filter(
                      (l): l is NonNullable<typeof l> =>
                        l !== undefined &&
                        l.governance.contentStatus === 'published' &&
                        isRecordPubliclyVisible(l.lessonId, cmsState.records)
                    );
                  return (
                    <Card key={c.plan.domainId} padding="lg" className="flex flex-col justify-between gap-4">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[#64748B]">
                            #{String(c.plan.sequenceOrder).padStart(2, '0')} · {c.plan.domainId}
                          </span>
                          <span className={`inline-flex rounded border px-2 py-0.5 text-[11px] font-semibold ${badgeTone(c.derivedStatus)}`}>
                            {CURRICULUM_STATUS_LABELS[c.derivedStatus]}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-[#0B1F3A]">{c.domainTitle}</h3>
                          <p className="mt-1 text-xs text-[#475569] leading-relaxed">{c.plan.description}</p>
                        </div>
                        <div className="flex flex-wrap gap-3 text-[11px] text-[#64748B]">
                          <span className="inline-flex items-center gap-1">
                            <Globe2 className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                            {c.plan.jurisdiction}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            {c.publishedLessonCount} published / {c.plan.plannedLessonCount} planned
                          </span>
                          {c.plan.prerequisiteDomainIds.length > 0 && (
                            <span className="inline-flex items-center gap-1">
                              <Lock className="h-3 w-3" aria-hidden="true" />
                              Prereq: {c.plan.prerequisiteDomainIds.join(', ')}
                            </span>
                          )}
                        </div>

                        {liveLessons.length > 0 ? (
                          <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3 space-y-2">
                            <p className="text-[11px] font-semibold text-[#0B1F3A]">Available Lessons</p>
                            {liveLessons.map((les) => (
                              <Link
                                key={les.lessonId}
                                to={`/lessons/${les.slug}`}
                                className="flex items-center justify-between gap-2 rounded bg-white border border-[#E2E8F0] px-2.5 py-2 text-xs hover:border-[#0F766E] transition-colors"
                              >
                                <span className="font-medium text-[#0B1F3A]">{les.title}</span>
                                <span className="inline-flex items-center gap-1 text-[10px] text-[#64748B] shrink-0">
                                  <Clock className="h-3 w-3" aria-hidden="true" />
                                  {les.estimatedDurationMinutes}m
                                </span>
                              </Link>
                            ))}
                          </div>
                        ) : (
                          <p className="rounded-md border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-[11px] text-[#64748B]">
                            Curriculum planned ({c.plan.plannedLessonCount} lessons scheduled). No draft or placeholder articles are presented as completed lessons.
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#E2E8F0] text-xs">
                        <Link
                          to={`/taxonomy/${c.domainSlug}`}
                          className="font-semibold text-[#0F766E] hover:underline inline-flex items-center gap-1"
                        >
                          Explore Taxonomy <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <span className="text-[11px] text-[#64748B]">{c.completionPercent}% live</span>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </PageContainer>
    </div>
  );
}
