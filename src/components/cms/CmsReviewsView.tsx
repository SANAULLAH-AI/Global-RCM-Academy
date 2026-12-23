import { Bell, CalendarClock } from 'lucide-react';
import { useCmsStore } from '../../hooks/useCmsStore';
import { isDateOverdue, isDateUpcoming } from '../../utils/cmsWorkflow';
import { CMS_CONTENT_TYPE_LABELS, hasCmsPermission } from '../../types/cms';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { WorkflowStageBadge } from './CmsStatusBadge';

export function CmsReviewsView() {
  const { state, updateReviewInterval, dismissNotification } = useCmsStore();

  const awaiting = state.records.filter(
    (r) => r.stage === 'editorial-review' || r.stage === 'technical-verification' || r.stage === 'approved'
  );
  const overdue = state.records.filter((r) => r.stage === 'published' && isDateOverdue(r.nextReviewDate));
  const upcoming = state.records.filter((r) => r.stage === 'published' && isDateUpcoming(r.nextReviewDate, 60));
  const brokenSources = state.sources.filter((s) => s.verificationStatus === 'broken-or-inaccessible');
  const activeNotifs = state.notifications.filter((n) => !n.dismissed);

  return (
    <div className="space-y-6">
      {/* Local Demo Notifications */}
      <Card padding="lg" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#0B1F3A]">
            <Bell className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
            <span>Local Demo Review Notifications ({activeNotifs.length})</span>
          </h2>
          <span className="text-[11px] text-[#64748B]">
            No email delivery or background cron scheduler is configured in dev mode.
          </span>
        </div>
        {activeNotifs.length === 0 ? (
          <p className="text-xs text-[#64748B]">All local notifications dismissed.</p>
        ) : (
          <div className="divide-y divide-[#E2E8F0] text-xs">
            {activeNotifs.map((n) => (
              <div key={n.id} className="py-2 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-[#0B1F3A]">{n.title}</p>
                  <p className="text-[#475569]">{n.message}</p>
                </div>
                <Button size="sm" variant="outline" onClick={() => dismissNotification(n.id)}>
                  Dismiss
                </Button>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Queues */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card padding="lg">
          <h3 className="text-sm font-semibold text-[#0B1F3A] mb-3">
            Awaiting Approval / Verification ({awaiting.length})
          </h3>
          {awaiting.length === 0 ? (
            <p className="text-xs text-[#64748B]">No records currently waiting in review queues.</p>
          ) : (
            <div className="divide-y divide-[#E2E8F0] text-xs max-h-64 overflow-y-auto">
              {awaiting.map((r) => (
                <div key={r.id} className="py-2 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-medium text-[#0B1F3A] truncate">{r.title}</p>
                    <p className="text-[11px] text-[#64748B]">{r.jurisdiction} · Next: {r.nextReviewDate}</p>
                  </div>
                  <WorkflowStageBadge stage={r.stage} />
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card padding="lg">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] mb-3">
            <CalendarClock className="h-4 w-4 text-amber-600" aria-hidden="true" />
            <span>Overdue ({overdue.length}) &amp; Upcoming 60d ({upcoming.length})</span>
          </h3>
          {overdue.length === 0 && upcoming.length === 0 ? (
            <p className="text-xs text-[#64748B]">All published records are current within the next 60 days.</p>
          ) : (
            <div className="divide-y divide-[#E2E8F0] text-xs max-h-64 overflow-y-auto">
              {[...overdue, ...upcoming].slice(0, 20).map((r) => (
                <div key={r.id} className="py-2 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-medium text-[#0B1F3A] truncate">{r.title}</p>
                    <p className="text-[11px] text-[#64748B]">
                      {isDateOverdue(r.nextReviewDate) ? 'OVERDUE' : 'Upcoming'} · {r.nextReviewDate}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-[#475569]">{r.sensitivity}</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Broken References */}
      {brokenSources.length > 0 && (
        <Card padding="lg" className="border border-rose-200 bg-rose-50/40">
          <h3 className="text-sm font-semibold text-rose-900 mb-2">
            Broken / Inaccessible References ({brokenSources.length})
          </h3>
          <ul className="space-y-1 text-xs text-rose-800">
            {brokenSources.map((s) => (
              <li key={s.id}>
                <strong>{s.title}</strong> — {s.officialUrl}
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* Configurable Review Intervals */}
      <Card padding="lg">
        <h3 className="text-sm font-semibold text-[#0B1F3A] mb-3">
          Configurable Review Intervals (Days by Sensitivity)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]">
              <tr>
                <th className="px-3 py-2 font-semibold">Content Type</th>
                <th className="px-2 py-2 font-semibold">Standard</th>
                <th className="px-2 py-2 font-semibold">Time-Sensitive</th>
                <th className="px-2 py-2 font-semibold">Regulatory</th>
                <th className="px-2 py-2 font-semibold">Payer-Specific</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {state.reviewIntervals.map((cfg) => (
                <tr key={cfg.contentType}>
                  <td className="px-3 py-2 font-medium text-[#0B1F3A]">
                    {CMS_CONTENT_TYPE_LABELS[cfg.contentType]}
                  </td>
                  {(['standardDays', 'timeSensitiveDays', 'regulatoryDays', 'payerSpecificDays'] as const).map(
                    (field) => (
                      <td key={field} className="px-2 py-2">
                        <input
                          type="number"
                          min={14}
                          max={730}
                          disabled={!hasCmsPermission(state.activeStaffRole, 'settings:manage')}
                          value={cfg[field]}
                          onChange={(e) =>
                            updateReviewInterval({
                              ...cfg,
                              [field]: Math.max(14, Math.min(730, Number(e.target.value) || cfg[field])),
                            })
                          }
                          className="w-16 rounded border border-[#CBD5E1] px-2 py-1 font-mono text-xs"
                        />
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
