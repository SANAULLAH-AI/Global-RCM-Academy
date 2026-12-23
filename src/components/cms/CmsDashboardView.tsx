import { ArrowRight, RefreshCw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCmsStore } from '../../hooks/useCmsStore';
import { ROUTES } from '../../routes/routes';
import { CMS_CONTENT_TYPE_LABELS, type CmsContentType } from '../../types/cms';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { WorkflowStageBadge } from './CmsStatusBadge';

export function CmsDashboardView() {
  const { state, stats, validationReport, syncWithAiTutor } = useCmsStore();
  const [syncMsg, setSyncMsg] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);

  const byType = useMemo(() => {
    const map = new Map<CmsContentType, number>();
    for (const r of state.records) {
      map.set(r.contentType, (map.get(r.contentType) ?? 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [state.records]);

  const byJurisdiction = useMemo(() => {
    const map = new Map<string, number>();
    for (const r of state.records) {
      map.set(r.jurisdiction, (map.get(r.jurisdiction) ?? 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [state.records]);

  const recentlyUpdated = useMemo(
    () =>
      [...state.records]
        .sort((a, b) => b.lastModifiedAt.localeCompare(a.lastModifiedAt))
        .slice(0, 6),
    [state.records]
  );

  const recentActivity = useMemo(
    () =>
      state.records
        .flatMap((r) => r.approvalHistory.map((h) => ({ ...h, title: r.title })))
        .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
        .slice(0, 6),
    [state.records]
  );

  const handleSync = async () => {
    setSyncing(true);
    const res = await syncWithAiTutor();
    setSyncMsg(res.message);
    setSyncing(false);
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <p className="text-xs text-[#64748B]">Total CMS Records</p>
          <p className="mt-1.5 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">{stats.total}</p>
          <p className="mt-1 text-[11px] text-[#64748B]">Across 10 integrated content groups</p>
        </Card>
        <Card>
          <p className="text-xs text-[#64748B]">Published</p>
          <p className="mt-1.5 font-display text-3xl font-bold text-emerald-700 tabular-nums">{stats.published}</p>
          <p className="mt-1 text-[11px] text-[#64748B]">{stats.archived} archived · {stats.rejected} rejected</p>
        </Card>
        <Card>
          <p className="text-xs text-[#64748B]">Draft &amp; Pending Review</p>
          <p className="mt-1.5 font-display text-3xl font-bold text-blue-700 tabular-nums">
            {stats.draft + stats.pendingReview}
          </p>
          <p className="mt-1 text-[11px] text-[#64748B]">
            {stats.draft} draft · {stats.pendingReview} in review queue
          </p>
        </Card>
        <Card>
          <p className="text-xs text-[#64748B]">Overdue / Source Checks</p>
          <p className="mt-1.5 font-display text-3xl font-bold text-amber-700 tabular-nums">
            {stats.overdue + stats.sourcesUnverified}
          </p>
          <p className="mt-1 text-[11px] text-[#64748B]">
            {stats.overdue} overdue · {stats.sourcesUnverified} sources unverified
          </p>
        </Card>
      </div>

      {/* Quick Action Bar + AI Tutor Sync Status */}
      <Card padding="lg" className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-[#0B1F3A]">AI Tutor Governance Sync</h2>
          <p className="text-xs text-[#475569]">{state.lastAiSyncStatus}</p>
          {syncMsg && <p className="text-xs font-medium text-[#0F766E]">{syncMsg}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" size="sm" onClick={() => void handleSync()} disabled={syncing}>
            <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>{syncing ? 'Syncing…' : 'Sync Governance → AI Tutor'}</span>
          </Button>
          <Link
            to={ROUTES.adminContent}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:bg-[#F8FAFC]"
          >
            Open Content Manager <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Card>

      {/* Quick Jump Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: 'Content Manager',
            desc: 'Search, edit, transition workflow, preview, and restore versions.',
            to: ROUTES.adminContent,
            badge: `${stats.total} records`,
          },
          {
            title: 'Source Registry',
            desc: 'Verify authority, check URL reachability, and flag broken references.',
            to: ROUTES.adminSources,
            badge: `${state.sources.length} sources`,
          },
          {
            title: 'Review Schedule',
            desc: 'Overdue reviews, upcoming cadence, and local demo alerts.',
            to: ROUTES.adminReviews,
            badge: `${stats.upcoming + stats.overdue} due`,
          },
          {
            title: 'Quality & Validation',
            desc: '6 existing validators plus duplicates, links, and jurisdiction checks.',
            to: ROUTES.adminValidation,
            badge: `${validationReport.errorCount} err / ${validationReport.warningCount} warn`,
          },
        ].map((card) => (
          <Link key={card.title} to={card.to} className="block">
            <Card interactive className="h-full">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#0B1F3A]">{card.title}</h3>
                <span className="rounded bg-[#F1F5F9] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0F766E]">
                  {card.badge}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed">{card.desc}</p>
            </Card>
          </Link>
        ))}
      </div>

      {/* Category & Jurisdiction Breakdown */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card padding="lg">
          <h3 className="text-sm font-semibold text-[#0B1F3A] mb-3">Content by Type</h3>
          <div className="space-y-2 text-xs">
            {byType.map(([type, count]) => (
              <div key={type} className="flex items-center justify-between gap-3">
                <span className="text-[#334155] truncate">{CMS_CONTENT_TYPE_LABELS[type]}</span>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="h-2 w-24 overflow-hidden rounded bg-[#E2E8F0]">
                    <div
                      className="h-full bg-[#0F766E]"
                      style={{ width: `${Math.min(100, Math.round((count / Math.max(1, stats.total)) * 100 * 2.5))}%` }}
                    />
                  </div>
                  <span className="w-8 text-right font-mono font-semibold text-[#0B1F3A] tabular-nums">
                    {count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card padding="lg">
          <h3 className="text-sm font-semibold text-[#0B1F3A] mb-3">Content by Jurisdiction</h3>
          <div className="space-y-2 text-xs">
            {byJurisdiction.map(([jur, count]) => (
              <div key={jur} className="flex items-center justify-between gap-3">
                <span className="text-[#334155] truncate">{jur}</span>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="h-2 w-24 overflow-hidden rounded bg-[#E2E8F0]">
                    <div
                      className="h-full bg-[#0B1F3A]"
                      style={{ width: `${Math.min(100, Math.round((count / Math.max(1, stats.total)) * 100))}%` }}
                    />
                  </div>
                  <span className="w-8 text-right font-mono font-semibold text-[#0B1F3A] tabular-nums">
                    {count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recently Updated & Editorial Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card padding="lg">
          <h3 className="text-sm font-semibold text-[#0B1F3A] mb-3">Recently Updated Records</h3>
          <div className="divide-y divide-[#E2E8F0] text-xs">
            {recentlyUpdated.map((r) => (
              <div key={r.id} className="py-2 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-medium text-[#0B1F3A] truncate">{r.title}</p>
                  <p className="text-[11px] text-[#64748B]">
                    v{r.version} · {r.jurisdiction} · {r.lastModifiedAt}
                  </p>
                </div>
                <WorkflowStageBadge stage={r.stage} />
              </div>
            ))}
          </div>
        </Card>

        <Card padding="lg">
          <h3 className="text-sm font-semibold text-[#0B1F3A] mb-3">Editorial Activity Summary</h3>
          {recentActivity.length === 0 ? (
            <p className="text-xs text-[#64748B]">
              No workflow transitions recorded yet in this session. Open Content Manager to edit, review, approve, or publish records.
            </p>
          ) : (
            <div className="divide-y divide-[#E2E8F0] text-xs">
              {recentActivity.map((ev) => (
                <div key={ev.id} className="py-2">
                  <p className="font-medium text-[#0B1F3A]">{ev.title}</p>
                  <p className="text-[11px] text-[#475569]">
                    {ev.actorName} ({ev.actorRole}): {ev.fromStage} → <strong>{ev.toStage}</strong>
                  </p>
                  <p className="text-[11px] text-[#64748B]">{ev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
