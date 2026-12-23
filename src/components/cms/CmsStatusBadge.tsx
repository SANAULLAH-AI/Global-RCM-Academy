import {
  SOURCE_RELIABILITY_LABELS,
  SOURCE_VERIFICATION_LABELS,
  WORKFLOW_STAGE_LABELS,
  type CmsWorkflowStage,
  type SourceReliabilityTier,
  type SourceVerificationStatus,
} from '../../types/cms';

const STAGE_STYLES: Record<CmsWorkflowStage, string> = {
  draft: 'bg-slate-100 text-slate-700 border-slate-300',
  'editorial-review': 'bg-blue-50 text-blue-800 border-blue-200',
  'technical-verification': 'bg-indigo-50 text-indigo-800 border-indigo-200',
  approved: 'bg-teal-50 text-teal-800 border-teal-200',
  published: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'revision-requested': 'bg-amber-50 text-amber-900 border-amber-200',
  rejected: 'bg-rose-50 text-rose-800 border-rose-200',
  archived: 'bg-slate-200 text-slate-600 border-slate-300',
  'scheduled-for-review': 'bg-orange-50 text-orange-800 border-orange-200',
};

export function WorkflowStageBadge({ stage }: { stage: CmsWorkflowStage }) {
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${STAGE_STYLES[stage]}`}
    >
      {WORKFLOW_STAGE_LABELS[stage]}
    </span>
  );
}

const SRC_VER_STYLES: Record<SourceVerificationStatus, string> = {
  unverified: 'bg-slate-100 text-slate-700 border-slate-300',
  'pending-review': 'bg-amber-50 text-amber-900 border-amber-200',
  'verified-by-human': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'needs-reverification': 'bg-orange-50 text-orange-800 border-orange-200',
  'broken-or-inaccessible': 'bg-rose-50 text-rose-800 border-rose-200',
  retired: 'bg-slate-200 text-slate-600 border-slate-300',
};

export function SourceStatusBadge({ status }: { status: SourceVerificationStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${SRC_VER_STYLES[status]}`}
    >
      {SOURCE_VERIFICATION_LABELS[status]}
    </span>
  );
}

export function SourceReliabilityBadge({ tier }: { tier: SourceReliabilityTier }) {
  const cls =
    tier === 'authoritative-primary'
      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
      : tier === 'recognized-standard'
        ? 'bg-teal-50 text-teal-800 border-teal-200'
        : tier === 'educational-secondary'
          ? 'bg-blue-50 text-blue-800 border-blue-200'
          : tier === 'needs-review'
            ? 'bg-rose-50 text-rose-800 border-rose-200'
            : 'bg-slate-100 text-slate-700 border-slate-300';
  return (
    <span className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${cls}`}>
      {SOURCE_RELIABILITY_LABELS[tier]}
    </span>
  );
}
