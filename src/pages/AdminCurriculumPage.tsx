import { Edit3, RefreshCw, RotateCcw, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CmsPermissionsBar } from '../components/cms/CmsPermissionsBar';
import { SearchInput } from '../components/search/SearchInput';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PageContainer } from '../components/ui/PageContainer';
import { PageHeader } from '../components/ui/PageHeader';
import { CURRICULUM_STAGES } from '../data/curriculum';
import { LEARNING_ENGINE_LESSONS } from '../data/lessons';
import { useCmsStore } from '../hooks/useCmsStore';
import { useCurriculumStore } from '../hooks/useCurriculumStore';
import { ROUTES } from '../routes/routes';
import { hasCmsPermission } from '../types/cms';
import {
  CURRICULUM_STATUS_LABELS,
  type ComputedDomainCoverage,
  type CurriculumStatus,
} from '../types/curriculum';

const STATUS_BADGE_STYLES: Record<CurriculumStatus, string> = {
  'not-started': 'bg-slate-100 text-slate-600 border-slate-200',
  planned: 'bg-blue-50 text-blue-700 border-blue-200',
  'in-progress': 'bg-teal-50 text-teal-800 border-teal-200',
  draft: 'bg-slate-100 text-slate-700 border-slate-300',
  'editorial-review': 'bg-indigo-50 text-indigo-800 border-indigo-200',
  'technical-verification': 'bg-purple-50 text-purple-800 border-purple-200',
  approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  published: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  'needs-revision': 'bg-amber-50 text-amber-900 border-amber-300',
};

const ALL_STATUSES = Object.keys(CURRICULUM_STATUS_LABELS) as CurriculumStatus[];

export function AdminCurriculumPage() {
  const { coverage, totals, validationReport, updateDomainPlan, resetDomainPlan } =
    useCurriculumStore();
  const { state: cmsState, syncWithAiTutor } = useCmsStore();

  const [query, setQuery] = useState('');
  const [stageFilter, setStageFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | CurriculumStatus>('all');
  const [editing, setEditing] = useState<ComputedDomainCoverage | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);

  const canEdit = hasCmsPermission(cmsState.activeStaffRole, 'content:edit');
  const canSync = hasCmsPermission(cmsState.activeStaffRole, 'ai:sync');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return coverage.filter((c) => {
      if (stageFilter !== 'all' && c.plan.stageId !== stageFilter) return false;
      if (statusFilter !== 'all' && c.derivedStatus !== statusFilter) return false;
      if (!q) return true;
      return (
        c.domainTitle.toLowerCase().includes(q) ||
        c.plan.domainId.toLowerCase().includes(q) ||
        c.plan.jurisdiction.toLowerCase().includes(q)
      );
    });
  }, [coverage, query, stageFilter, statusFilter]);

  const byJurisdiction = useMemo(() => {
    const map = new Map<string, { domains: number; publishedLessons: number }>();
    for (const c of coverage) {
      const prev = map.get(c.plan.jurisdiction) ?? { domains: 0, publishedLessons: 0 };
      map.set(c.plan.jurisdiction, {
        domains: prev.domains + 1,
        publishedLessons: prev.publishedLessons + c.publishedLessonCount,
      });
    }
    return Array.from(map.entries());
  }, [coverage]);

  const awaitingReviewCount = coverage.reduce((s, c) => s + c.awaitingReviewLessonCount, 0);
  const missingPrereqsCount = coverage.filter((c) => c.missingPrerequisites.length > 0).length;

  return (
    <div className="py-8 lg:py-10">
      <PageContainer width="wide">
        <PageHeader
          breadcrumbs={[
            { label: 'Admin Console', to: ROUTES.admin },
            { label: 'Curriculum Coverage Matrix' },
          ]}
          kicker="Curriculum Expansion Engine · 37 Master Domains"
          title="Curriculum Coverage & Development Dashboard"
          description="Monitor real published lesson coverage versus planned curriculum scope across all 37 existing taxonomy domains, organized into the 7-stage learning sequence."
          actions={
            <Button
              size="sm"
              variant="primary"
              disabled={!canSync || syncing}
              onClick={async () => {
                setSyncing(true);
                const res = await syncWithAiTutor();
                setNotice(res.message);
                setSyncing(false);
              }}
            >
              <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>{syncing ? 'Syncing…' : 'Sync Published → AI Tutor'}</span>
            </Button>
          }
        />

        <CmsPermissionsBar />

        {notice && (
          <div className="mb-5 flex items-center justify-between gap-3 rounded-md border border-teal-200 bg-teal-50 px-4 py-2.5 text-xs text-teal-900">
            <span>{notice}</span>
            <button type="button" onClick={() => setNotice(null)} className="font-semibold underline cursor-pointer">
              Dismiss
            </button>
          </div>
        )}

        {/* KPI Cards */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <p className="text-xs text-[#64748B]">Domains Represented</p>
            <p className="mt-1.5 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
              {totals.totalDomains}
            </p>
            <p className="mt-1 text-[11px] text-[#64748B]">
              {totals.domainsWithPublished} with published lessons · {totals.domainsPlannedOrNotStarted} planned/not started
            </p>
          </Card>
          <Card>
            <p className="text-xs text-[#64748B]">Published vs. Planned Lessons</p>
            <p className="mt-1.5 font-display text-3xl font-bold text-[#0F766E] tabular-nums">
              {totals.totalPublishedLessons} / {totals.totalPlannedLessons}
            </p>
            <p className="mt-1 text-[11px] text-[#64748B]">
              {totals.overallCompletionPercent}% published coverage ({totals.totalDraftOrReview} draft/in-review)
            </p>
          </Card>
          <Card>
            <p className="text-xs text-[#64748B]">Awaiting Review / Missing Prereqs</p>
            <p className="mt-1.5 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
              {awaitingReviewCount} / {missingPrereqsCount}
            </p>
            <p className="mt-1 text-[11px] text-[#64748B]">
              Validator status: {validationReport.valid ? '0 errors' : `${validationReport.errorCount} errors`}
            </p>
          </Card>
          <Card>
            <p className="text-xs text-[#64748B]">Source Verification Gaps</p>
            <p className="mt-1.5 font-display text-3xl font-bold text-amber-700 tabular-nums">
              {totals.sourceGapDomains}
            </p>
            <p className="mt-1 text-[11px] text-[#64748B]">
              Domains with pending human source verification
            </p>
          </Card>
        </div>

        {/* Jurisdiction Coverage */}
        <Card padding="lg" className="mb-6">
          <h2 className="text-sm font-semibold text-[#0B1F3A] mb-3">Jurisdiction Coverage</h2>
          <div className="grid gap-3 sm:grid-cols-3 text-xs">
            {byJurisdiction.map(([jur, data]) => (
              <div key={jur} className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                <p className="font-semibold text-[#0B1F3A]">{jur}</p>
                <p className="mt-1 text-[#475569]">
                  {data.domains} domains · <strong>{data.publishedLessons}</strong> published lesson(s)
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Inline Plan Editor */}
        {editing && (
          <Card padding="lg" className="mb-6 border-2 border-[#0F766E]/30 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] text-[#0F766E]">{editing.plan.domainId} · Seq #{editing.plan.sequenceOrder}</p>
                <h3 className="text-base font-bold text-[#0B1F3A]">Edit Learning Plan: {editing.domainTitle}</h3>
              </div>
              <button type="button" onClick={() => setEditing(null)} className="p-1 text-[#64748B] hover:bg-[#F1F5F9] rounded cursor-pointer">
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="grid gap-3 md:grid-cols-3 text-xs">
              <div>
                <label className="block font-medium text-[#334155] mb-1">Planned Lesson Count</label>
                <input
                  id="cur-edit-count"
                  type="number"
                  min={1}
                  max={25}
                  defaultValue={editing.plan.plannedLessonCount}
                  className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block font-medium text-[#334155] mb-1">Development Status Override</label>
                <select
                  id="cur-edit-status"
                  defaultValue={editing.plan.statusOverride ?? editing.derivedStatus}
                  className="w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs"
                >
                  {ALL_STATUSES.map((s) => (
                    <option key={s} value={s}>{CURRICULUM_STATUS_LABELS[s]}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-medium text-[#334155] mb-1">Author Owner</label>
                <input
                  id="cur-edit-author"
                  defaultValue={editing.plan.authorOwner}
                  className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-xs"
                />
              </div>
            </div>
            <div className="text-xs">
              <label className="block font-medium text-[#334155] mb-1">Planned Learning Outcomes (one per line)</label>
              <textarea
                id="cur-edit-outcomes"
                rows={3}
                defaultValue={editing.plan.plannedLearningOutcomes.join('\n')}
                className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-xs"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                variant="primary"
                disabled={!canEdit}
                onClick={() => {
                  const cnt = Number((document.getElementById('cur-edit-count') as HTMLInputElement).value) || editing.plan.plannedLessonCount;
                  const st = (document.getElementById('cur-edit-status') as HTMLSelectElement).value as CurriculumStatus;
                  const author = (document.getElementById('cur-edit-author') as HTMLInputElement).value;
                  const outcomes = (document.getElementById('cur-edit-outcomes') as HTMLTextAreaElement).value
                    .split('\n')
                    .map((s) => s.trim())
                    .filter(Boolean);
                  updateDomainPlan(editing.plan.domainId, {
                    plannedLessonCount: Math.max(1, cnt),
                    statusOverride: st,
                    authorOwner: author,
                    plannedLearningOutcomes: outcomes.length > 0 ? outcomes : editing.plan.plannedLearningOutcomes,
                  });
                  setNotice(`Saved local learning plan updates for ${editing.plan.domainId} (global-rcm-academy-curriculum-v1).`);
                  setEditing(null);
                }}
              >
                Save Plan Updates
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  resetDomainPlan(editing.plan.domainId);
                  setNotice(`Reset ${editing.plan.domainId} to baseline curriculum matrix.`);
                  setEditing(null);
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset to Baseline</span>
              </Button>
            </div>
          </Card>
        )}

        {/* Filters */}
        <Card className="mb-5">
          <div className="grid gap-3 md:grid-cols-3">
            <SearchInput value={query} onChange={setQuery} placeholder="Filter domain title, ID, or jurisdiction…" />
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs"
            >
              <option value="all">All 7 Curriculum Stages</option>
              {CURRICULUM_STAGES.map((st) => (
                <option key={st.id} value={st.id}>{st.title}</option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | CurriculumStatus)}
              className="rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs"
            >
              <option value="all">All Statuses</option>
              {ALL_STATUSES.map((s) => (
                <option key={s} value={s}>{CURRICULUM_STATUS_LABELS[s]}</option>
              ))}
            </select>
          </div>
        </Card>

        {/* Matrix Table */}
        <Card padding="none" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]">
                <tr>
                  <th className="px-4 py-3 font-semibold"># / Domain</th>
                  <th className="px-3 py-3 font-semibold">Stage &amp; Priority</th>
                  <th className="px-3 py-3 font-semibold">Status</th>
                  <th className="px-3 py-3 font-semibold">Published / Planned</th>
                  <th className="px-3 py-3 font-semibold">Jurisdiction &amp; Sources</th>
                  <th className="px-4 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filtered.map((c) => {
                  const stage = CURRICULUM_STAGES.find((s) => s.id === c.plan.stageId);
                  const liveTitles = c.plan.mappedLessonIds
                    .map((id) => LEARNING_ENGINE_LESSONS.find((l) => l.lessonId === id)?.title)
                    .filter(Boolean);
                  return (
                    <tr key={c.plan.domainId} className="hover:bg-[#F8FAFC] align-top">
                      <td className="px-4 py-3 max-w-sm">
                        <p className="font-mono text-[10px] text-[#64748B]">
                          #{String(c.plan.sequenceOrder).padStart(2, '0')} · {c.plan.domainId}
                        </p>
                        <p className="font-semibold text-[#0B1F3A]">{c.domainTitle}</p>
                        {liveTitles.length > 0 && (
                          <p className="mt-1 text-[11px] text-[#0F766E]">
                            Live: {liveTitles.slice(0, 2).join(' · ')}
                            {liveTitles.length > 2 ? ` +${liveTitles.length - 2} more` : ''}
                          </p>
                        )}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        <p className="text-[#334155] font-medium">Stage {stage?.order ?? '—'}</p>
                        <p className="text-[10px] text-[#64748B]">{c.plan.priority}</p>
                      </td>
                      <td className="px-3 py-3">
                        <span className={`inline-flex rounded border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${STATUS_BADGE_STYLES[c.derivedStatus]}`}>
                          {CURRICULUM_STATUS_LABELS[c.derivedStatus]}
                        </span>
                      </td>
                      <td className="px-3 py-3 min-w-[140px]">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span>{c.publishedLessonCount} / {c.plan.plannedLessonCount}</span>
                          <span>{c.completionPercent}%</span>
                        </div>
                        <div className="mt-1 h-1.5 w-full rounded bg-[#E2E8F0] overflow-hidden">
                          <div className="h-full bg-[#0F766E]" style={{ width: `${c.completionPercent}%` }} />
                        </div>
                      </td>
                      <td className="px-3 py-3 text-[11px] text-[#475569]">
                        <p>{c.plan.jurisdiction}</p>
                        <p className={c.hasSourceGap ? 'text-amber-700 font-medium' : 'text-emerald-700'}>
                          {c.hasSourceGap ? 'Sources pending verification' : 'Sources assigned'}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap space-x-1.5">
                        <button
                          type="button"
                          disabled={!canEdit}
                          onClick={() => setEditing(c)}
                          className="inline-flex items-center gap-1 rounded border border-[#CBD5E1] bg-white px-2 py-1 text-[11px] font-medium text-[#0B1F3A] hover:bg-[#F1F5F9] cursor-pointer disabled:opacity-50"
                        >
                          <Edit3 className="h-3 w-3" aria-hidden="true" /> Plan
                        </button>
                        <Link
                          to={`/taxonomy/${c.domainSlug}`}
                          className="inline-flex items-center rounded border border-[#CBD5E1] bg-white px-2 py-1 text-[11px] font-medium text-[#0F766E] hover:bg-[#F1F5F9]"
                        >
                          Taxonomy
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </PageContainer>
    </div>
  );
}
