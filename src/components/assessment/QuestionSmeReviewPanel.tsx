import { CheckCircle2, ChevronDown, ChevronUp, ClipboardCheck, RotateCcw, ShieldAlert, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useAuthRole } from '../../hooks/useAuthRole';
import { hasCmsPermission, type StaffRole } from '../../types/cms';
import {
  QUESTION_TYPE_LABELS,
  type Assessment,
  type Question,
  type QuestionCategory,
  type ReviewStatus,
} from '../../types/assessment';
import { SearchInput } from '../search/SearchInput';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface ReviewAuditItem {
  id: string;
  questionId: string;
  decision: ReviewStatus;
  comment: string;
  reviewerEmail: string;
  reviewerRole: StaffRole;
  timestamp: string;
}

const AUDIT_STORAGE_KEY = 'global-rcm-academy-sme-review-audit-v1';

function loadAudit(): ReviewAuditItem[] {
  try {
    const raw = window.localStorage.getItem(AUDIT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as ReviewAuditItem[]) : [];
  } catch {
    return [];
  }
}

export function QuestionSmeReviewPanel({
  questions,
  assessments,
  categoriesById,
  onUpdateStatus,
}: {
  questions: Question[];
  assessments: Assessment[];
  categoriesById: Map<string, QuestionCategory>;
  onUpdateStatus: (questionId: string, status: ReviewStatus) => void;
}) {
  const { staff } = useAuthRole();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ReviewStatus>('in-review');
  const [assessmentFilter, setAssessmentFilter] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [commentById, setCommentById] = useState<Record<string, string>>({});
  const [audit, setAudit] = useState<ReviewAuditItem[]>(() => loadAudit());
  const [notice, setNotice] = useState<string | null>(null);

  const canReview = Boolean(
    staff &&
      (hasCmsPermission(staff.role, 'content:technical-verify') ||
        hasCmsPermission(staff.role, 'content:editorial-review') ||
        hasCmsPermission(staff.role, 'content:approve'))
  );

  const assessmentQuestionSet = useMemo(() => {
    if (assessmentFilter === 'all') return null;
    const target = assessments.find((a) => a.id === assessmentFilter);
    return target ? new Set(target.selectionRules.questionIds) : null;
  }, [assessmentFilter, assessments]);

  const counts = useMemo(() => {
    return questions.reduce(
      (acc, q) => {
        acc[q.reviewStatus] = (acc[q.reviewStatus] ?? 0) + 1;
        return acc;
      },
      { draft: 0, 'in-review': 0, verified: 0, published: 0 } as Record<ReviewStatus, number>
    );
  }, [questions]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return questions.filter((item) => {
      if (statusFilter !== 'all' && item.reviewStatus !== statusFilter) return false;
      if (assessmentQuestionSet && !assessmentQuestionSet.has(item.id)) return false;
      if (!q) return true;
      return (
        item.prompt.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.taxonomyDomainId.toLowerCase().includes(q)
      );
    });
  }, [questions, query, statusFilter, assessmentQuestionSet]);

  const handleDecision = (questionId: string, decision: ReviewStatus) => {
    if (!canReview || !staff) {
      setNotice('Review decisions require a verified reviewer or administrator session.');
      return;
    }
    const comment = (commentById[questionId] ?? '').trim();
    if ((decision === 'draft' || decision === 'in-review') && !comment) {
      setNotice('Add a brief accuracy comment or revision reason before returning a question.');
      return;
    }
    onUpdateStatus(questionId, decision);
    const entry: ReviewAuditItem = {
      id: `qrev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      questionId,
      decision,
      comment: comment || `Marked ${decision} by human reviewer.`,
      reviewerEmail: staff.email,
      reviewerRole: staff.role,
      timestamp: new Date().toISOString(),
    };
    const next = [entry, ...audit].slice(0, 150);
    setAudit(next);
    try {
      window.localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
    setCommentById((prev) => ({ ...prev, [questionId]: '' }));
    setNotice(`Recorded human review decision "${decision}" for ${questionId}.`);
  };

  return (
    <div className="space-y-5">
      {/* Queue Counts */}
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        {(
          [
            { key: 'in-review', label: 'In Review Queue', tone: 'text-amber-700' },
            { key: 'verified', label: 'SME Verified', tone: 'text-emerald-700' },
            { key: 'draft', label: 'Draft / Needs Revision', tone: 'text-slate-700' },
            { key: 'published', label: 'Published', tone: 'text-[#0F766E]' },
          ] as { key: ReviewStatus; label: string; tone: string }[]
        ).map((card) => (
          <button
            key={card.key}
            type="button"
            onClick={() => setStatusFilter(card.key)}
            className={`rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
              statusFilter === card.key
                ? 'border-[#0F766E] bg-[#F0FDFA]'
                : 'border-[#E2E8F0] bg-white hover:border-[#94A3B8]'
            }`}
          >
            <p className="text-xs text-[#64748B]">{card.label}</p>
            <p className={`mt-1 font-display text-2xl font-bold tabular-nums ${card.tone}`}>
              {counts[card.key]}
            </p>
          </button>
        ))}
      </div>

      {!canReview && (
        <div className="flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Read-only preview. Sign in with a verified reviewer or administrator account to approve, reject, or request revisions.
            Questions are <strong>never</strong> auto-approved by AI.
          </p>
        </div>
      )}

      {notice && (
        <div className="flex items-center justify-between gap-3 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-900">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)} className="font-semibold underline cursor-pointer">
            Dismiss
          </button>
        </div>
      )}

      {/* Filters */}
      <div className="grid gap-3 md:grid-cols-3">
        <SearchInput value={query} onChange={setQuery} placeholder="Search prompt, ID, topic, or domain..." />
        <select
          aria-label="Filter by assessment"
          value={assessmentFilter}
          onChange={(e) => setAssessmentFilter(e.target.value)}
          className="rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#0B1F3A]"
        >
          <option value="all">All Assessments ({assessments.length})</option>
          {assessments.map((a) => (
            <option key={a.id} value={a.id}>
              {a.title} ({a.selectionRules.questionIds.length})
            </option>
          ))}
        </select>
        <select
          aria-label="Filter by review status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | ReviewStatus)}
          className="rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#0B1F3A]"
        >
          <option value="all">All Review Statuses ({questions.length})</option>
          <option value="in-review">In Review ({counts['in-review']})</option>
          <option value="draft">Draft / Revision Requested ({counts.draft})</option>
          <option value="verified">Verified ({counts.verified})</option>
          <option value="published">Published ({counts.published})</option>
        </select>
      </div>

      <p className="text-xs text-[#64748B]">
        Showing <strong>{filtered.length}</strong> question(s). Browser audit log entries recorded: <strong>{audit.length}</strong>.
      </p>

      {/* Expandable SME Review Queue */}
      <div className="space-y-3">
        {filtered.slice(0, 40).map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <Card key={item.id} padding="md" className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="font-mono text-[#64748B]">{item.id}</span>
                    <span className="rounded bg-[#F1F5F9] px-1.5 py-0.5 font-mono text-[#0B1F3A]">
                      {item.taxonomyDomainId}
                    </span>
                    <span className="rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[#334155]">
                      {item.difficulty}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-semibold ${
                        item.reviewStatus === 'verified'
                          ? 'bg-emerald-50 text-emerald-800'
                          : item.reviewStatus === 'in-review'
                            ? 'bg-amber-50 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {item.reviewStatus}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#0B1F3A]">{item.prompt}</p>
                  <p className="text-[11px] text-[#64748B]">
                    {categoriesById.get(item.categoryId)?.name ?? item.categoryId} · {QUESTION_TYPE_LABELS[item.type]} · {item.marks} mark(s)
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                >
                  {isOpen ? <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" /> : <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{isOpen ? 'Hide' : 'Inspect'}</span>
                </Button>
              </div>

              {isOpen && (
                <div className="space-y-3 border-t border-[#E2E8F0] pt-3 text-xs text-[#334155]">
                  {item.scenarioContext && (
                    <div className="rounded bg-[#F8FAFC] p-2.5">
                      <strong className="text-[#0B1F3A]">Scenario:</strong> {item.scenarioContext}
                    </div>
                  )}
                  <div className="grid gap-3 md:grid-cols-2">
                    <div>
                      <p className="font-semibold text-[#0B1F3A]">Learning Objective</p>
                      <p className="mt-0.5 text-[#475569]">{item.learningObjective}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#0B1F3A]">Source Evidence</p>
                      <p className="mt-0.5 text-[#475569]">
                        {item.sourceType} — {item.sourceNote}
                      </p>
                    </div>
                  </div>
                  {item.options && item.options.length > 0 && (
                    <div>
                      <p className="font-semibold text-[#0B1F3A] mb-1">Answer Options</p>
                      <ul className="space-y-1">
                        {item.options.map((opt) => {
                          const isCorrect =
                            item.answerKey.correctOptionId === opt.id ||
                            (item.answerKey.correctOptionIds?.includes(opt.id) ?? false);
                          return (
                            <li
                              key={opt.id}
                              className={`rounded border px-2.5 py-1 ${
                                isCorrect
                                  ? 'border-emerald-300 bg-emerald-50 font-medium text-emerald-900'
                                  : 'border-[#E2E8F0]'
                              }`}
                            >
                              {opt.id}: {opt.label} {isCorrect ? ' (Correct Key)' : ''}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">Explanation</p>
                    <p className="mt-0.5 text-[#475569]">{item.explanation}</p>
                  </div>
                  <div className="space-y-2 border-t border-[#E2E8F0] pt-3">
                    <label className="block font-semibold text-[#0B1F3A]">
                      Reviewer Accuracy Comment / Revision Request
                    </label>
                    <textarea
                      rows={2}
                      value={commentById[item.id] ?? ''}
                      onChange={(e) =>
                        setCommentById((prev) => ({ ...prev, [item.id]: e.target.value }))
                      }
                      placeholder="Document source alignment, jurisdiction check, or required wording edits..."
                      className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-xs"
                    />
                    <div className="flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        variant="teal"
                        disabled={!canReview}
                        onClick={() => handleDecision(item.id, 'verified')}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Approve (Verified)</span>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={!canReview}
                        onClick={() => handleDecision(item.id, 'draft')}
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Request Revision</span>
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        disabled={!canReview}
                        onClick={() => handleDecision(item.id, 'in-review')}
                      >
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Keep In Review</span>
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
        {filtered.length > 40 && (
          <p className="text-xs text-[#64748B]">
            Showing first 40 of {filtered.length} matching questions. Narrow filters or search to inspect remaining items.
          </p>
        )}
      </div>

      {audit.length > 0 && (
        <Card padding="lg" className="space-y-2">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-[#0B1F3A]">Recent SME Review Decisions</h3>
          </div>
          <div className="divide-y divide-[#E2E8F0] text-xs">
            {audit.slice(0, 8).map((ev) => (
              <div key={ev.id} className="py-2 flex flex-wrap items-center justify-between gap-2">
                <span>
                  <strong className="font-mono text-[#0B1F3A]">{ev.questionId}</strong> →{' '}
                  <strong>{ev.decision}</strong> by {ev.reviewerEmail} ({ev.reviewerRole}) — {ev.comment}
                </span>
                <span className="font-mono text-[11px] text-[#64748B]">{ev.timestamp.slice(0, 16).replace('T', ' ')}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
