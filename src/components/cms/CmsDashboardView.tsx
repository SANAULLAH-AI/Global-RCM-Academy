import { ArrowRight, Download, RefreshCw, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { INITIAL_ASSESSMENTS, INITIAL_QUESTIONS } from '../../data/assessments';
import { GLOSSARY_RECORDS } from '../../data/glossary';
import { LEARNING_ENGINE_LESSONS } from '../../data/lessons';
import { MASTER_DOMAINS } from '../../data/taxonomy';
import { TRAINING_SIMULATIONS } from '../../data/trainingLab';
import { useAuthRole } from '../../hooks/useAuthRole';
import { useCmsStore } from '../../hooks/useCmsStore';
import { authorizedAdminFetch } from '../../lib/firebase';
import { ROUTES } from '../../routes/routes';
import { CMS_CONTENT_TYPE_LABELS, type CmsContentType } from '../../types/cms';
import { getSearchIndexStats } from '../../utils/search';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { WorkflowStageBadge } from './CmsStatusBadge';

interface ServerAuditPreview {
  id: string;
  timestamp: string;
  action: string;
  resource: string;
  outcome: string;
  httpStatus: number;
  summary: string;
}

export function CmsDashboardView() {
  const { state, stats, validationReport, syncWithAiTutor } = useCmsStore();
  const { staff, firestoreConnected } = useAuthRole();
  const [syncMsg, setSyncMsg] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [auditLogs, setAuditLogs] = useState<ServerAuditPreview[]>([]);
  const [backupMsg, setBackupMsg] = useState<string | null>(null);
  const [tutorHealthLabel, setTutorHealthLabel] = useState<string>('Checking…');
  const [secControls, setSecControls] = useState<{
    legacyHeaderAuthDisabled: boolean;
    firebaseIdTokenVerification: boolean;
    ssrfGuardActive: boolean;
    redirectHopValidation: boolean;
    adminSdkFirestoreWritesAvailable: boolean;
    allowlistConfigured: boolean;
  } | null>(null);

  const searchStats = useMemo(() => getSearchIndexStats(), []);
  const lessonStatusCounts = useMemo(() => {
    const published = LEARNING_ENGINE_LESSONS.filter((l) => l.governance.contentStatus === 'published').length;
    const draft = LEARNING_ENGINE_LESSONS.filter((l) => l.governance.contentStatus === 'draft').length;
    const inReview = LEARNING_ENGINE_LESSONS.length - published - draft;
    return { published, draft, inReview };
  }, []);
  const totalRevisions = useMemo(
    () => state.records.reduce((sum, r) => sum + r.versions.length, 0),
    [state.records]
  );
  const verifiedQuestions = useMemo(
    () => INITIAL_QUESTIONS.filter((q) => q.reviewStatus === 'verified').length,
    []
  );
  const inReviewQuestions = INITIAL_QUESTIONS.length - verifiedQuestions;

  useEffect(() => {
    void fetch('/api/cms/status')
      .then((r) => r.json())
      .then((d: { tutorHealth?: { effectiveMode?: string } }) => {
        setTutorHealthLabel(d.tutorHealth?.effectiveMode ?? 'unavailable');
      })
      .catch(() => setTutorHealthLabel('unreachable'));

    if (!staff) return;
    void authorizedAdminFetch('/api/admin/audit-logs?limit=8')
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { logs?: ServerAuditPreview[] } | null) => {
        if (d?.logs) setAuditLogs(d.logs);
      })
      .catch(() => {});

    void authorizedAdminFetch('/api/admin/security-status')
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { controls?: typeof secControls; allowlistConfigured?: boolean } | null) => {
        if (d?.controls) {
          setSecControls({ ...d.controls, allowlistConfigured: Boolean(d.allowlistConfigured) });
        }
      })
      .catch(() => {});
  }, [staff]);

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

  const handleBackupExport = async () => {
    setBackupMsg('Exporting backup snapshot…');
    try {
      const resp = await authorizedAdminFetch('/api/admin/backup');
      if (!resp.ok) {
        setBackupMsg(`Backup export rejected (HTTP ${resp.status}).`);
        return;
      }
      const data = await resp.json();
      const validateResp = await authorizedAdminFetch('/api/admin/backup/validate', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      const v = (await validateResp.json()) as { valid?: boolean; message?: string };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `global-rcm-academy-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setBackupMsg(
        v.valid
          ? 'Backup downloaded and validated cleanly (0 duplicates, non-destructive).'
          : v.message ?? 'Backup downloaded with validation warnings.'
      );
    } catch {
      setBackupMsg('Backup export failed.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Live Academy Inventory Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <p className="text-xs text-[#64748B]">Curriculum &amp; Domains</p>
          <p className="mt-1.5 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
            {LEARNING_ENGINE_LESSONS.length}
          </p>
          <p className="mt-1 text-[11px] text-[#64748B]">
            {lessonStatusCounts.published} published · {lessonStatusCounts.inReview} in review · {lessonStatusCounts.draft} draft · {MASTER_DOMAINS.length}/37 domains · {GLOSSARY_RECORDS.length} glossary
          </p>
        </Card>
        <Card>
          <p className="text-xs text-[#64748B]">Labs &amp; Assessments</p>
          <p className="mt-1.5 font-display text-3xl font-bold text-emerald-700 tabular-nums">
            {INITIAL_QUESTIONS.length}
          </p>
          <p className="mt-1 text-[11px] text-[#64748B]">
            questions ({verifiedQuestions} verified / {inReviewQuestions} in-review) · {INITIAL_ASSESSMENTS.length} asmts · {TRAINING_SIMULATIONS.length} sims
          </p>
        </Card>
        <Card>
          <p className="text-xs text-[#64748B]">CMS &amp; Source Reviews</p>
          <p className="mt-1.5 font-display text-3xl font-bold text-amber-700 tabular-nums">
            {stats.sourcesUnverified}
          </p>
          <p className="mt-1 text-[11px] text-[#64748B]">
            pending sources · {stats.total} CMS records · {totalRevisions} revisions · {stats.overdue} overdue
          </p>
        </Card>
        <Card>
          <p className="text-xs text-[#64748B]">Infrastructure Health</p>
          <p className="mt-1.5 font-display text-lg font-bold text-[#0F766E]">
            {firestoreConnected ? 'Firestore Online' : firestoreConnected === false ? 'Firestore Offline' : 'Checking…'}
          </p>
          <p className="mt-1 text-[11px] text-[#64748B]">
            Tutor: {tutorHealthLabel} · Search: {searchStats.totalEntries} entries
          </p>
        </Card>
      </div>

      {/* Quick Action Bar + AI Tutor Sync & Backup */}
      <Card padding="lg" className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-[#0B1F3A]">AI Tutor Sync &amp; Non-Destructive Backup</h2>
          <p className="text-xs text-[#475569]">{state.lastAiSyncStatus}</p>
          {syncMsg && <p className="text-xs font-medium text-[#0F766E]">{syncMsg}</p>}
          {backupMsg && <p className="text-xs font-medium text-[#0B1F3A]">{backupMsg}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" size="sm" onClick={() => void handleSync()} disabled={syncing}>
            <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>{syncing ? 'Syncing…' : 'Sync Governance → AI Tutor'}</span>
          </Button>
          <Button variant="outline" size="sm" onClick={() => void handleBackupExport()}>
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Export &amp; Validate Backup</span>
          </Button>
          <Link
            to={ROUTES.adminContent}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:bg-[#F8FAFC]"
          >
            Open Content Manager <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Card>

      {/* Server Audit Log Preview */}
      {auditLogs.length > 0 && (
        <Card padding="lg">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-[#0B1F3A]">Recent Server Security &amp; Audit Events</h2>
          </div>
          <div className="mt-3 divide-y divide-[#E2E8F0]">
            {auditLogs.map((log) => (
              <div key={log.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-xs">
                <div className="min-w-0">
                  <span className="font-mono font-semibold text-[#0B1F3A]">{log.action}</span>{' '}
                  <span className="text-[#475569]">{log.summary}</span>
                </div>
                <span className={`shrink-0 font-mono text-[11px] ${log.outcome === 'denied' ? 'text-red-700' : 'text-emerald-700'}`}>
                  HTTP {log.httpStatus}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}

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
          {
            title: 'Question SME Review',
            desc: 'Inspect and adjudicate in-review assessment questions with audit history.',
            to: ROUTES.adminQuestionBank,
            badge: `${inReviewQuestions} in review`,
          },
          {
            title: 'Staff Access & Roles',
            desc: 'Firebase Auth session, allowlist schema summary, and RBAC matrix.',
            to: ROUTES.adminUsers,
            badge: secControls?.allowlistConfigured ? 'Allowlist set' : 'Bootstrap only',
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
