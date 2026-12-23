import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';
import { useCmsStore } from '../../hooks/useCmsStore';
import { Card } from '../ui/Card';

export function CmsValidationView() {
  const { validationReport } = useCmsStore();
  const [severityFilter, setSeverityFilter] = useState<'all' | 'error' | 'warning'>('all');

  const filteredIssues = validationReport.issues.filter((i) =>
    severityFilter === 'all' ? true : i.severity === severityFilter
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-xs text-[#64748B]">Overall Status</p>
          <p
            className={`mt-1.5 flex items-center gap-2 text-lg font-bold ${
              validationReport.valid ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {validationReport.valid ? (
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            ) : (
              <XCircle className="h-5 w-5" aria-hidden="true" />
            )}
            <span>{validationReport.valid ? 'Ready (0 Errors)' : 'Action Needed'}</span>
          </p>
        </Card>
        <Card>
          <p className="text-xs text-[#64748B]">Blocking Errors</p>
          <p className="mt-1.5 font-display text-3xl font-bold text-rose-700 tabular-nums">
            {validationReport.errorCount}
          </p>
        </Card>
        <Card>
          <p className="text-xs text-[#64748B]">Governance Warnings</p>
          <p className="mt-1.5 font-display text-3xl font-bold text-amber-700 tabular-nums">
            {validationReport.warningCount}
          </p>
        </Card>
      </div>

      {/* Existing 6 Module Validators */}
      <Card padding="lg">
        <h2 className="text-sm font-semibold text-[#0B1F3A] mb-3">
          Integrated Module Validators ({validationReport.validatorSummary.length})
        </h2>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {validationReport.validatorSummary.map((v) => (
            <div
              key={v.name}
              className={`rounded-md border p-3 text-xs ${
                v.valid ? 'border-emerald-200 bg-emerald-50' : 'border-rose-200 bg-rose-50'
              }`}
            >
              <p className="font-semibold text-[#0B1F3A]">{v.name}</p>
              <p className="mt-1 text-[#334155]">{v.details}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Actionable Issues List */}
      <Card padding="lg" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-[#0B1F3A]">
            Actionable Governance Findings ({filteredIssues.length})
          </h2>
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value as 'all' | 'error' | 'warning')}
            className="rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs"
          >
            <option value="all">All Severities</option>
            <option value="error">Errors Only</option>
            <option value="warning">Warnings Only</option>
          </select>
        </div>

        {filteredIssues.length === 0 ? (
          <p className="text-xs text-[#64748B]">No validation findings match this filter.</p>
        ) : (
          <div className="divide-y divide-[#E2E8F0] text-xs max-h-[420px] overflow-y-auto">
            {filteredIssues.map((issue) => (
              <div key={issue.id} className="py-3 flex items-start gap-2.5">
                {issue.severity === 'error' ? (
                  <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div className="space-y-0.5">
                  <p className="font-semibold text-[#0B1F3A]">
                    <span className="font-mono text-[10px] text-[#64748B] mr-2">[{issue.code}]</span>
                    {issue.message}
                  </p>
                  <p className="text-[#475569]">
                    Fix: {issue.fixAction}{' '}
                    <span className="text-[#64748B]">({issue.source})</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
