import type { LabWorkflowDiagramKind } from '../../types/trainingLab';

interface LabWorkflowDiagramProps {
  kind: LabWorkflowDiagramKind;
  activeStepLabel?: string;
}

const DIAGRAM_META: Record<
  LabWorkflowDiagramKind,
  { title: string; subtitle: string; nodes: { num: string; label: string }[]; columns: number }
> = {
  'end-to-end-rcm': {
    title: 'End-to-End 10-Step Healthcare RCM Workflow',
    subtitle: 'Illustrative operational sequence from patient scheduling through final reconciliation and reporting.',
    columns: 5,
    nodes: [
      { num: '01', label: 'Scheduling' },
      { num: '02', label: 'Registration' },
      { num: '03', label: 'Eligibility' },
      { num: '04', label: 'Prior Auth' },
      { num: '05', label: 'Encounter & Doc' },
      { num: '06', label: 'Coding & Charge' },
      { num: '07', label: 'Claim Scrubbing' },
      { num: '08', label: 'Submission' },
      { num: '09', label: 'Payment Posting' },
      { num: '10', label: 'AR & Denials' },
    ],
  },
  'claim-lifecycle': {
    title: 'Claim Lifecycle Workflow',
    subtitle: 'How a completed clinical encounter becomes a validated, submitted, and tracked insurance claim.',
    columns: 5,
    nodes: [
      { num: '01', label: 'Signed Note' },
      { num: '02', label: 'Charge Entry' },
      { num: '03', label: 'Claim Build' },
      { num: '04', label: 'Scrub & Edits' },
      { num: '05', label: 'Transmit & Ack' },
    ],
  },
  'payment-lifecycle': {
    title: 'Payment & Remittance Lifecycle',
    subtitle: 'How payer adjudication translates into cash received, contractual write-offs, and patient balance.',
    columns: 5,
    nodes: [
      { num: '01', label: 'Adjudication' },
      { num: '02', label: 'EOB / ERA' },
      { num: '03', label: 'Payment Post' },
      { num: '04', label: 'Contract Adj.' },
      { num: '05', label: 'Reconciliation' },
    ],
  },
  'denial-workflow': {
    title: 'Denial Management Workflow',
    subtitle: 'Structured triage path separating front-end rejections from adjudicated denials requiring rework or appeal.',
    columns: 5,
    nodes: [
      { num: '01', label: 'Identify Reason' },
      { num: '02', label: 'Audit Records' },
      { num: '03', label: 'Root Cause' },
      { num: '04', label: 'Correct / Appeal' },
      { num: '05', label: 'Prevent Repeat' },
    ],
  },
  'ar-followup-workflow': {
    title: 'Accounts Receivable Follow-up Workflow',
    subtitle: 'Risk-based prioritization cycle for aging unpaid claims approaching payer filing deadlines.',
    columns: 5,
    nodes: [
      { num: '01', label: 'Aging Report' },
      { num: '02', label: 'Prioritize Risk' },
      { num: '03', label: 'Verify Status' },
      { num: '04', label: 'Log Call Ref.' },
      { num: '05', label: 'Track & Close' },
    ],
  },
};

export function LabWorkflowDiagram({ kind, activeStepLabel }: LabWorkflowDiagramProps) {
  const meta = DIAGRAM_META[kind];
  const rows = Math.ceil(meta.nodes.length / meta.columns);
  const boxW = 148;
  const boxH = 54;
  const gapX = 28;
  const gapY = 38;
  const padX = 16;
  const padY = 16;
  const svgW = padX * 2 + meta.columns * boxW + (meta.columns - 1) * gapX;
  const svgH = padY * 2 + rows * boxH + (rows - 1) * gapY;
  const titleId = `lab-diag-title-${kind}`;
  const descId = `lab-diag-desc-${kind}`;

  return (
    <figure className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <figcaption className="text-sm font-semibold text-navy-900">{meta.title}</figcaption>
        <span className="text-xs text-slate-500">Educational workflow overview</span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          role="img"
          aria-labelledby={`${titleId} ${descId}`}
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full min-w-[680px] h-auto"
        >
          <title id={titleId}>{meta.title}</title>
          <desc id={descId}>{meta.subtitle}</desc>

          <defs>
            <marker
              id={`arrow-${kind}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#94A3B8" />
            </marker>
          </defs>

          {meta.nodes.map((node, index) => {
            const row = Math.floor(index / meta.columns);
            const col = index % meta.columns;
            const x = padX + col * (boxW + gapX);
            const y = padY + row * (boxH + gapY);
            const isHighlighted = activeStepLabel
              ? node.label.toLowerCase().includes(activeStepLabel.toLowerCase())
              : false;

            const isLastInRow = col === meta.columns - 1;
            const hasNext = index < meta.nodes.length - 1;

            return (
              <g key={node.num}>
                <rect
                  x={x}
                  y={y}
                  width={boxW}
                  height={boxH}
                  rx={10}
                  fill={isHighlighted ? '#F0FDFA' : '#F8FAFC'}
                  stroke={isHighlighted ? '#0F766E' : '#CBD5E1'}
                  strokeWidth={isHighlighted ? 2 : 1.2}
                />
                <text
                  x={x + 14}
                  y={y + 21}
                  fontSize="10"
                  fontWeight="700"
                  fill={isHighlighted ? '#0F766E' : '#64748B'}
                  fontFamily="IBM Plex Mono, monospace"
                >
                  STEP {node.num}
                </text>
                <text
                  x={x + 14}
                  y={y + 39}
                  fontSize="12.5"
                  fontWeight="600"
                  fill="#0B1F3A"
                  fontFamily="Public Sans, system-ui, sans-serif"
                >
                  {node.label}
                </text>

                {hasNext && !isLastInRow && (
                  <line
                    x1={x + boxW + 2}
                    y1={y + boxH / 2}
                    x2={x + boxW + gapX - 4}
                    y2={y + boxH / 2}
                    stroke="#94A3B8"
                    strokeWidth="1.5"
                    markerEnd={`url(#arrow-${kind})`}
                  />
                )}

                {hasNext && isLastInRow && (
                  <path
                    d={`M ${x + boxW / 2} ${y + boxH + 2} L ${x + boxW / 2} ${y + boxH + 18} L ${padX + boxW / 2} ${y + boxH + 18} L ${padX + boxW / 2} ${y + boxH + gapY - 4}`}
                    fill="none"
                    stroke="#94A3B8"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                    markerEnd={`url(#arrow-${kind})`}
                  />
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <p className="mt-2 text-xs text-slate-600">{meta.subtitle}</p>
    </figure>
  );
}
