import { useState } from 'react';
import type { DiagramData } from '../../types/lessonEngine';

function ClaimFlowSvg({ diagram }: { diagram: DiagramData }) {
  const [active, setActive] = useState<number>(0);
  const steps = [
    { label: '01. Provider Clinic', sub: 'Builds & scrubs claim', detail: 'Combines verified demographics, active plan data, and documented codes before sending.' },
    { label: '02. Clearinghouse', sub: 'Format & syntax check', detail: 'Validates transaction structure and returns front-end acknowledgments or rejections.' },
    { label: '03. Health Plan Payer', sub: 'Adjudicates benefits', detail: 'Checks coverage, network terms, prior auth, and calculates allowed amount and liability.' },
    { label: '04. Remittance & Ledger', sub: 'Posting & reconciliation', detail: 'Returns ERA/EOB notice so provider posts payment, write-offs, and verified patient balance.' },
  ];

  return (
    <div className="space-y-4">
      <div className="w-full overflow-x-auto pb-1">
        <svg
          viewBox="0 0 820 185"
          role="img"
          aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`}
          className="w-full min-w-[560px] h-auto block"
        >
          <title id={`${diagram.id}-title`}>{diagram.title}</title>
          <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
          <defs>
            <marker id={`${diagram.id}-arrow`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
            </marker>
          </defs>

          {steps.map((s, idx) => {
            const x = 14 + idx * 204;
            const isSelected = active === idx;
            return (
              <g
                key={s.label}
                transform={`translate(${x}, 22)`}
                onClick={() => setActive(idx)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActive(idx);
                  }
                }}
              >
                <rect
                  width="172"
                  height="96"
                  rx="8"
                  fill={isSelected ? '#0B1F3A' : '#FFFFFF'}
                  stroke={isSelected ? '#0F766E' : '#CBD5E1'}
                  strokeWidth={isSelected ? '2' : '1.25'}
                />
                <text
                  x="14"
                  y="34"
                  fill={isSelected ? '#5EEAD4' : '#0F766E'}
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  Stage {idx + 1}
                </text>
                <text
                  x="14"
                  y="58"
                  fill={isSelected ? '#FFFFFF' : '#0B1F3A'}
                  fontSize="13.5"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {s.label.replace(/^\d+\.\s*/, '')}
                </text>
                <text
                  x="14"
                  y="78"
                  fill={isSelected ? '#CBD5E1' : '#64748B'}
                  fontSize="11.5"
                  fontFamily="Public Sans, sans-serif"
                >
                  {s.sub}
                </text>
                {idx < 3 && (
                  <line
                    x1="176"
                    y1="48"
                    x2="200"
                    y2="48"
                    stroke="#0F766E"
                    strokeWidth="2"
                    markerEnd={`url(#${diagram.id}-arrow)`}
                  />
                )}
              </g>
            );
          })}

          {/* Return feedback loop */}
          <path
            d="M 712 124 L 712 154 L 100 154 L 100 124"
            fill="none"
            stroke="#64748B"
            strokeWidth="1.5"
            strokeDasharray="5 4"
            markerEnd={`url(#${diagram.id}-arrow)`}
          />
          <rect x="296" y="141" width="228" height="24" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          <text
            x="410"
            y="157"
            textAnchor="middle"
            fill="#334155"
            fontSize="11"
            fontWeight="500"
            fontFamily="Public Sans, sans-serif"
          >
            ERA/EOB remittance &amp; follow-up loop
          </text>
        </svg>
      </div>
      <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-xs text-[#334155]">
        <span className="font-semibold text-[#0B1F3A]">{steps[active].label}: </span>
        {steps[active].detail}
      </div>
    </div>
  );
}

function BillingVsCodingSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg
        viewBox="0 0 820 205"
        role="img"
        aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`}
        className="w-full min-w-[580px] h-auto block"
      >
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>

        {/* Top zone brackets */}
        <rect x="210" y="12" width="184" height="22" rx="4" fill="#F0FDFA" stroke="#99F6E4" />
        <text x="302" y="27" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="600" fontFamily="Public Sans, sans-serif">
          Medical Coding Domain
        </text>
        <rect x="424" y="12" width="184" height="22" rx="4" fill="#F3F6FA" stroke="#CBD5E1" />
        <text x="516" y="27" textAnchor="middle" fill="#0B1F3A" fontSize="10.5" fontWeight="600" fontFamily="Public Sans, sans-serif">
          Medical Billing Domain
        </text>

        {/* Box 1 */}
        <rect x="14" y="50" width="168" height="106" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.25" />
        <text x="28" y="78" fill="#64748B" fontSize="10.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">Input</text>
        <text x="28" y="102" fill="#0B1F3A" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Clinical Record</text>
        <text x="28" y="124" fill="#475569" fontSize="11.5" fontFamily="Public Sans, sans-serif">Provider notes, orders</text>
        <text x="28" y="140" fill="#475569" fontSize="11.5" fontFamily="Public Sans, sans-serif">&amp; diagnostic reports</text>

        <line x1="186" y1="103" x2="206" y2="103" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />

        {/* Box 2 */}
        <rect x="210" y="50" width="184" height="106" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="224" y="78" fill="#0F766E" fontSize="10.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">Translate</text>
        <text x="224" y="102" fill="#0B1F3A" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Standardized Codes</text>
        <text x="224" y="124" fill="#334155" fontSize="11.5" fontFamily="Public Sans, sans-serif">Diagnosis = "Why care?"</text>
        <text x="224" y="140" fill="#334155" fontSize="11.5" fontFamily="Public Sans, sans-serif">Procedure = "What service?"</text>

        <line x1="398" y1="103" x2="420" y2="103" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />

        {/* Box 3 */}
        <rect x="424" y="50" width="184" height="106" rx="8" fill="#0B1F3A" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="438" y="78" fill="#5EEAD4" fontSize="10.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">Submit &amp; Reconcile</text>
        <text x="438" y="102" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Claim &amp; Balance</text>
        <text x="438" y="124" fill="#CBD5E1" fontSize="11.5" fontFamily="Public Sans, sans-serif">Scrub, transmit, post</text>
        <text x="438" y="140" fill="#CBD5E1" fontSize="11.5" fontFamily="Public Sans, sans-serif">ERA/EOB &amp; follow up AR</text>

        <line x1="612" y1="103" x2="634" y2="103" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />

        {/* Box 4 */}
        <rect x="638" y="50" width="168" height="106" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.25" />
        <text x="652" y="78" fill="#64748B" fontSize="10.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">Outcome</text>
        <text x="652" y="102" fill="#0B1F3A" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Adjudication</text>
        <text x="652" y="124" fill="#475569" fontSize="11.5" fontFamily="Public Sans, sans-serif">Payer decision, payment</text>
        <text x="652" y="140" fill="#475569" fontSize="11.5" fontFamily="Public Sans, sans-serif">&amp; patient notice</text>

        {/* Bottom compliance note bar */}
        <text x="410" y="185" textAnchor="middle" fill="#64748B" fontSize="11.5" fontFamily="Public Sans, sans-serif">
          Compliance boundary: coding decisions reflect signed documentation — never billing payment pressure.
        </text>
      </svg>
    </div>
  );
}

function RcmLifecycleSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg
        viewBox="0 0 840 270"
        role="img"
        aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`}
        className="w-full min-w-[620px] h-auto block"
      >
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>

        {/* Phase 1: Front-End */}
        <rect x="14" y="16" width="248" height="196" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.25" />
        <text x="30" y="42" fill="#0F766E" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Phase 1 · Front-End Access
        </text>
        {[
          '01. Scheduling & Pre-Registration',
          '02. Eligibility & Prior Auth',
          '03. Check-In & Cost Estimates',
        ].map((item, i) => (
          <g key={item} transform={`translate(30, ${58 + i * 46})`}>
            <rect width="216" height="36" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="12" y="22" fill="#0B1F3A" fontSize="11.5" fontWeight="600" fontFamily="Public Sans, sans-serif">
              {item}
            </text>
          </g>
        ))}

        <line x1="266" y1="114" x2="290" y2="114" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />

        {/* Phase 2: Mid-Cycle */}
        <rect x="296" y="16" width="248" height="196" rx="10" fill="#F0FDFA" stroke="#99F6E4" strokeWidth="1.25" />
        <text x="312" y="42" fill="#0F766E" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Phase 2 · Mid-Cycle Clinical
        </text>
        {[
          '04. Clinical Documentation',
          '05. Charge Capture & Coding',
        ].map((item, i) => (
          <g key={item} transform={`translate(312, ${78 + i * 54})`}>
            <rect width="216" height="42" rx="6" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1" />
            <text x="12" y="25" fill="#0B1F3A" fontSize="11.5" fontWeight="600" fontFamily="Public Sans, sans-serif">
              {item}
            </text>
          </g>
        ))}

        <line x1="548" y1="114" x2="572" y2="114" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />

        {/* Phase 3: Back-End */}
        <rect x="578" y="16" width="248" height="196" rx="10" fill="#0B1F3A" stroke="#132D52" strokeWidth="1.25" />
        <text x="594" y="42" fill="#5EEAD4" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Phase 3 · Back-End Financial
        </text>
        {[
          '06. Claim Scrubbing & Submission',
          '07. Remittance & Payment Posting',
          '08. AR Follow-Up & Denials',
          '09. KPI Reporting & Prevention',
        ].map((item, i) => (
          <g key={item} transform={`translate(594, ${56 + i * 36})`}>
            <rect width="216" height="28" rx="5" fill="#132D52" stroke="#1E3A5F" />
            <text x="10" y="18" fill="#FFFFFF" fontSize="11" fontWeight="500" fontFamily="Public Sans, sans-serif">
              {item}
            </text>
          </g>
        ))}

        {/* Continuous Improvement Loop */}
        <path
          d="M 702 216 L 702 246 L 138 246 L 138 218"
          fill="none"
          stroke="#0F766E"
          strokeWidth="2"
          strokeDasharray="6 4"
          markerEnd={`url(#${diagram.id}-arr)`}
        />
        <rect x="292" y="233" width="256" height="24" rx="4" fill="#FFFFFF" stroke="#0F766E" />
        <text x="420" y="249" textAnchor="middle" fill="#0B1F3A" fontSize="11" fontWeight="600" fontFamily="Public Sans, sans-serif">
          Root-cause feedback loop (Stage 9 → Stage 1)
        </text>
      </svg>
    </div>
  );
}

function PayerDecisionTreeSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg
        viewBox="0 0 820 265"
        role="img"
        aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`}
        className="w-full min-w-[600px] h-auto block"
      >
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
          <marker id={`${diagram.id}-no`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#B45309" />
          </marker>
        </defs>

        {/* Gate 1 */}
        <rect x="16" y="34" width="166" height="72" rx="8" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="99" y="64" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">1. Active Coverage</text>
        <text x="99" y="84" textAnchor="middle" fill="#475569" fontSize="11" fontFamily="Public Sans, sans-serif">on Date of Service?</text>

        <line x1="99" y1="106" x2="99" y2="168" stroke="#B45309" strokeWidth="1.5" markerEnd={`url(#${diagram.id}-no)`} />
        <text x="108" y="142" fill="#B45309" fontSize="10.5" fontWeight="600">No</text>
        <rect x="26" y="174" width="146" height="58" rx="6" fill="#FFFBEB" stroke="#F59E0B" />
        <text x="99" y="199" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="600">Eligibility Denial</text>
        <text x="99" y="216" textAnchor="middle" fill="#92400E" fontSize="10.5">Verify other coverage</text>

        <line x1="184" y1="70" x2="218" y2="70" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
        <text x="193" y="62" fill="#0F766E" fontSize="10.5" fontWeight="600">Yes</text>

        {/* Gate 2 */}
        <rect x="224" y="34" width="166" height="72" rx="8" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="307" y="64" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">2. In-Network</text>
        <text x="307" y="84" textAnchor="middle" fill="#475569" fontSize="11" fontFamily="Public Sans, sans-serif">Participating Provider?</text>

        <line x1="307" y1="106" x2="307" y2="168" stroke="#B45309" strokeWidth="1.5" markerEnd={`url(#${diagram.id}-no)`} />
        <text x="316" y="142" fill="#B45309" fontSize="10.5" fontWeight="600">No</text>
        <rect x="234" y="174" width="146" height="58" rx="6" fill="#FFFBEB" stroke="#F59E0B" />
        <text x="307" y="199" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="600">Out-of-Network Rules</text>
        <text x="307" y="216" textAnchor="middle" fill="#92400E" fontSize="10.5">Reduced/excluded benefit</text>

        <line x1="392" y1="70" x2="426" y2="70" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
        <text x="401" y="62" fill="#0F766E" fontSize="10.5" fontWeight="600">Yes</text>

        {/* Gate 3 */}
        <rect x="432" y="34" width="166" height="72" rx="8" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="515" y="64" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">3. Prior Auth &amp;</text>
        <text x="515" y="84" textAnchor="middle" fill="#475569" fontSize="11" fontFamily="Public Sans, sans-serif">Medical Rules Met?</text>

        <line x1="515" y1="106" x2="515" y2="168" stroke="#B45309" strokeWidth="1.5" markerEnd={`url(#${diagram.id}-no)`} />
        <text x="524" y="142" fill="#B45309" fontSize="10.5" fontWeight="600">No</text>
        <rect x="442" y="174" width="146" height="58" rx="6" fill="#FFFBEB" stroke="#F59E0B" />
        <text x="515" y="199" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="600">Policy / Auth Denial</text>
        <text x="515" y="216" textAnchor="middle" fill="#92400E" fontSize="10.5">Review or formal appeal</text>

        <line x1="600" y1="70" x2="634" y2="70" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
        <text x="609" y="62" fill="#0F766E" fontSize="10.5" fontWeight="600">Yes</text>

        {/* Outcome */}
        <rect x="640" y="26" width="164" height="88" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.5" />
        <text x="722" y="54" textAnchor="middle" fill="#5EEAD4" fontSize="10.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">Approved Split</text>
        <text x="722" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Allowed Amount</text>
        <text x="722" y="96" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="Public Sans, sans-serif">Payer share + Patient share</text>
      </svg>
    </div>
  );
}

function CostShareComparisonSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="space-y-4">
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 760 155"
          role="img"
          aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`}
          className="w-full min-w-[480px] h-auto block"
        >
          <title id={`${diagram.id}-title`}>{diagram.title}</title>
          <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>

          {/* Row 1: Billed Charge */}
          <text x="12" y="24" fill="#0B1F3A" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Fictional Billed Charge: $200 (100%)
          </text>
          <rect x="12" y="34" width="432" height="34" rx="4" fill="#0B1F3A" />
          <text x="228" y="55" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            Allowed Amount · $120 (60%)
          </text>
          <rect x="448" y="34" width="288" height="34" rx="4" fill="#E2E8F0" stroke="#CBD5E1" />
          <text x="592" y="55" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            Contractual Adj. · $80 (40%)
          </text>

          {/* Row 2: Allowed Amount Split */}
          <text x="12" y="100" fill="#0B1F3A" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Illustrative Split of $120 Allowed Amount (Deductible Already Met · 80/20 Coinsurance)
          </text>
          <rect x="12" y="110" width="346" height="34" rx="4" fill="#0F766E" />
          <text x="185" y="131" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            Payer Share · $96 (80%)
          </text>
          <rect x="362" y="110" width="82" height="34" rx="4" fill="#FDE68A" stroke="#D97706" />
          <text x="403" y="131" textAnchor="middle" fill="#78350F" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            $24
          </text>
          <text x="456" y="131" fill="#475569" fontSize="11.5" fontFamily="Public Sans, sans-serif">
            Patient Coinsurance (20% of $120)
          </text>
        </svg>
      </div>
    </div>
  );
}

function BodyOrganizationLevelsSvg({ diagram }: { diagram: DiagramData }) {
  const levels = [
    { step: '01', title: 'Cells', note: 'Basic living unit', fill: '#EFF6FF', stroke: '#93C5FD' },
    { step: '02', title: 'Tissues', note: 'Similar cells working together', fill: '#F0FDFA', stroke: '#5EEAD4' },
    { step: '03', title: 'Organs', note: 'Distinct functional structures', fill: '#FEFCE8', stroke: '#FCD34D' },
    { step: '04', title: 'Organ Systems', note: 'Coordinated organ groups', fill: '#F8FAFC', stroke: '#0B1F3A' },
  ];
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[620px]">
        <svg viewBox="0 0 680 150" className="w-full h-auto" role="img" aria-label={diagram.accessibleSummary}>
          {levels.map((lvl, idx) => {
            const x = 14 + idx * 166;
            return (
              <g key={lvl.step}>
                <rect x={x} y={24} width={144} height={96} rx="8" fill={lvl.fill} stroke={lvl.stroke} strokeWidth="1.5" />
                <text x={x + 14} y={48} fill="#0F766E" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                  LEVEL {lvl.step}
                </text>
                <text x={x + 14} y={76} fill="#0B1F3A" fontSize="15" fontWeight="700" fontFamily="Public Sans, sans-serif">
                  {lvl.title}
                </text>
                <text x={x + 14} y={98} fill="#475569" fontSize="11" fontFamily="Public Sans, sans-serif">
                  {lvl.note}
                </text>
                {idx < levels.length - 1 && (
                  <g>
                    <line x1={x + 146} y1={72} x2={x + 162} y2={72} stroke="#64748B" strokeWidth="2" />
                    <polygon points={`${x + 162},67 ${x + 168},72 ${x + 162},77`} fill="#64748B" />
                  </g>
                )}
              </g>
            );
          })}
          <text x="340" y="139" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="Public Sans, sans-serif">
            Combined Organ Systems Form the Complete Human Organism
          </text>
        </svg>
      </div>
    </div>
  );
}

function AnatomicalPlanesDirectionsSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[640px]">
        <svg viewBox="0 0 680 280" className="w-full h-auto" role="img" aria-label={diagram.accessibleSummary}>
          {/* Left panel: stylized front-facing anatomical silhouette with directional labels */}
          <rect x="14" y="14" width="320" height="252" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="174" y="34" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Public Sans, sans-serif">
            Anatomical Position &amp; Directions
          </text>
          {/* Midline / Sagittal */}
          <line x1="174" y1="44" x2="174" y2="246" stroke="#0F766E" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Transverse */}
          <line x1="88" y1="142" x2="260" y2="142" stroke="#0369A1" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Simple geometric human figure */}
          <circle cx="174" cy="70" r="14" fill="#DBEAFE" stroke="#0B1F3A" strokeWidth="1.5" />
          <rect x="152" y="88" width="44" height="66" rx="10" fill="#DBEAFE" stroke="#0B1F3A" strokeWidth="1.5" />
          {/* Arms */}
          <line x1="152" y1="98" x2="124" y2="154" stroke="#0B1F3A" strokeWidth="7" strokeLinecap="round" />
          <line x1="196" y1="98" x2="224" y2="154" stroke="#0B1F3A" strokeWidth="7" strokeLinecap="round" />
          {/* Legs */}
          <line x1="164" y1="154" x2="158" y2="224" stroke="#0B1F3A" strokeWidth="8" strokeLinecap="round" />
          <line x1="184" y1="154" x2="190" y2="224" stroke="#0B1F3A" strokeWidth="8" strokeLinecap="round" />
          {/* Direction labels */}
          <text x="174" y="52" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">SUPERIOR</text>
          <text x="174" y="256" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">INFERIOR</text>
          <text x="64" y="102" textAnchor="middle" fill="#0369A1" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">LATERAL</text>
          <text x="284" y="102" textAnchor="middle" fill="#0369A1" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">LATERAL</text>
          <text x="116" y="176" textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">DISTAL</text>
          <text x="135" y="114" textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">PROX.</text>
          <text x="242" y="136" textAnchor="start" fill="#0369A1" fontSize="9" fontFamily="Public Sans, sans-serif">Transverse</text>
          <text x="180" y="236" textAnchor="start" fill="#0F766E" fontSize="9" fontFamily="Public Sans, sans-serif">Midline</text>

          {/* Right panel: Anatomical Planes Reference Card */}
          <rect x="350" y="14" width="316" height="252" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="368" y="38" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Public Sans, sans-serif">
            Three Primary Anatomical Planes
          </text>
          <rect x="368" y="54" width="280" height="54" rx="6" fill="#F0FDFA" stroke="#99F6E4" />
          <text x="380" y="75" fill="#0F766E" fontSize="11.5" fontWeight="700" fontFamily="Public Sans, sans-serif">Sagittal Plane (Vertical)</text>
          <text x="380" y="94" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Divides body into left and right sections.</text>

          <rect x="368" y="120" width="280" height="54" rx="6" fill="#EFF6FF" stroke="#BFDBFE" />
          <text x="380" y="141" fill="#1D4ED8" fontSize="11.5" fontWeight="700" fontFamily="Public Sans, sans-serif">Frontal / Coronal Plane (Vertical)</text>
          <text x="380" y="160" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Divides body into anterior (front) and posterior (back).</text>

          <rect x="368" y="186" width="280" height="54" rx="6" fill="#FEFCE8" stroke="#FDE68A" />
          <text x="380" y="207" fill="#92400E" fontSize="11.5" fontWeight="700" fontFamily="Public Sans, sans-serif">Transverse / Axial Plane (Horizontal)</text>
          <text x="380" y="226" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Divides body into superior (upper) and inferior (lower).</text>
        </svg>
      </div>
    </div>
  );
}

function ChargeCaptureToEntrySvg({ diagram }: { diagram: DiagramData }) {
  const nodes = [
    { step: '01', title: 'Service Delivered', sub: 'Patient encounter completed', fill: '#F8FAFC', stroke: '#CBD5E1' },
    { step: '02', title: 'Clinical Note', sub: 'Signed provider record', fill: '#EFF6FF', stroke: '#93C5FD' },
    { step: '03', title: 'Charge Capture', sub: 'All billable items logged', fill: '#F0FDFA', stroke: '#5EEAD4' },
    { step: '04', title: 'Coding & Review', sub: 'Units, POS & codes checked', fill: '#FEFCE8', stroke: '#FCD34D' },
    { step: '05', title: 'Charge Entry', sub: 'Entered into PM/EHR queue', fill: '#0B1F3A', stroke: '#0F766E', dark: true },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg
        viewBox="0 0 840 165"
        role="img"
        aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`}
        className="w-full min-w-[640px] h-auto block"
      >
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {nodes.map((n, idx) => {
          const x = 12 + idx * 165;
          return (
            <g key={n.step}>
              <rect x={x} y={24} width={144} height={96} rx="8" fill={n.fill} stroke={n.stroke} strokeWidth="1.5" />
              <text x={x + 12} y={48} fill={n.dark ? '#5EEAD4' : '#0F766E'} fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                STEP {n.step}
              </text>
              <text x={x + 12} y={73} fill={n.dark ? '#FFFFFF' : '#0B1F3A'} fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                {n.title}
              </text>
              <text x={x + 12} y={96} fill={n.dark ? '#CBD5E1' : '#475569'} fontSize="10.5" fontFamily="Public Sans, sans-serif">
                {n.sub}
              </text>
              {idx < nodes.length - 1 && (
                <line x1={x + 146} y1={72} x2={x + 162} y2={72} stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <text x="420" y="146" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="Public Sans, sans-serif">
          Reconciliation checkpoint: compare schedule volume against posted charges daily to prevent missed or duplicate entries.
        </text>
      </svg>
    </div>
  );
}

function DocumentationToClaimSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg
        viewBox="0 0 820 220"
        role="img"
        aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`}
        className="w-full min-w-[600px] h-auto block"
      >
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {/* Three convergent input cards */}
        <rect x="14" y="14" width="210" height="54" rx="7" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="1.25" />
        <text x="28" y="37" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Clinical Documentation</text>
        <text x="28" y="54" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Signed notes, orders &amp; reports</text>

        <rect x="14" y="83" width="210" height="54" rx="7" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.25" />
        <text x="28" y="106" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Patient &amp; Coverage Data</text>
        <text x="28" y="123" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Verified demographics &amp; plan ID</text>

        <rect x="14" y="152" width="210" height="54" rx="7" fill="#FEFCE8" stroke="#FCD34D" strokeWidth="1.25" />
        <text x="28" y="175" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Provider &amp; Charge Config</text>
        <text x="28" y="192" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">NPIs, location, units &amp; fee table</text>

        {/* Converging connectors */}
        <path d="M224 41 L272 41 L272 110 L300 110" fill="none" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />
        <line x1="224" y1="110" x2="300" y2="110" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />
        <path d="M224 179 L272 179 L272 110 L300 110" fill="none" stroke="#0F766E" strokeWidth="1.75" />

        {/* Assembly box */}
        <rect x="306" y="60" width="210" height="100" rx="8" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="322" y="88" fill="#0F766E" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">CLAIM ASSEMBLY</text>
        <text x="322" y="112" fill="#0B1F3A" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Code + Link + Validate</text>
        <text x="322" y="132" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Diagnosis pointers, modifiers,</text>
        <text x="322" y="147" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">dates &amp; billing entity alignment</text>

        <line x1="516" y1="110" x2="554" y2="110" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />

        {/* Output box */}
        <rect x="560" y="60" width="244" height="100" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.5" />
        <text x="576" y="88" fill="#5EEAD4" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">READY FOR SCRUBBING</text>
        <text x="576" y="112" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Draft Healthcare Claim</text>
        <text x="576" y="132" fill="#CBD5E1" fontSize="10.5" fontFamily="Public Sans, sans-serif">Routed as Professional (CMS-1500)</text>
        <text x="576" y="147" fill="#CBD5E1" fontSize="10.5" fontFamily="Public Sans, sans-serif">or Institutional (UB-04 / CMS-1450)</text>
      </svg>
    </div>
  );
}

function ProfessionalVsInstitutionalSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg
        viewBox="0 0 820 245"
        role="img"
        aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`}
        className="w-full min-w-[600px] h-auto block"
      >
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        {/* Left: Professional */}
        <rect x="14" y="16" width="378" height="190" rx="9" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <rect x="14" y="16" width="378" height="40" rx="9" fill="#0F766E" />
        <text x="32" y="41" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Professional Claim · CMS-1500 (Concept)
        </text>
        {[
          'Typical Sender: Physicians, clinics, therapists & suppliers',
          'Primary Focus: Individual clinician services & visits',
          'Key Data Groups: Patient/insured, diagnosis pointers, POS',
          'Code Orientation: CPT / HCPCS Level II + ICD-10-CM',
          'US Electronic Equivalent: 837P (Professional concept)',
        ].map((line, i) => (
          <text key={line} x="32" y={82 + i * 26} fill="#0B1F3A" fontSize="11.5" fontFamily="Public Sans, sans-serif">
            • {line}
          </text>
        ))}

        {/* Right: Institutional */}
        <rect x="428" y="16" width="378" height="190" rx="9" fill="#F8FAFC" stroke="#0B1F3A" strokeWidth="1.5" />
        <rect x="428" y="16" width="378" height="40" rx="9" fill="#0B1F3A" />
        <text x="446" y="41" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Institutional Claim · UB-04 / CMS-1450 (Concept)
        </text>
        {[
          'Typical Sender: Hospitals, SNFs & facility departments',
          'Primary Focus: Facility resources, rooms, labs & nursing',
          'Key Data Groups: Type of Bill, dates, revenue/value codes',
          'Code Orientation: Revenue codes + ICD-10-CM / PCS / HCPCS',
          'US Electronic Equivalent: 837I (Institutional concept)',
        ].map((line, i) => (
          <text key={line} x="446" y={82 + i * 26} fill="#0B1F3A" fontSize="11.5" fontFamily="Public Sans, sans-serif">
            • {line}
          </text>
        ))}

        <text x="410" y="230" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="Public Sans, sans-serif">
          United States conceptual overview only — does not reproduce official paper form artwork or field-by-field instructions.
        </text>
      </svg>
    </div>
  );
}

function ClearinghouseRoutingSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg
        viewBox="0 0 820 215"
        role="img"
        aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`}
        className="w-full min-w-[600px] h-auto block"
      >
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
          <marker id={`${diagram.id}-ret`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#64748B" />
          </marker>
        </defs>
        {/* Provider */}
        <rect x="16" y="42" width="188" height="92" rx="8" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="32" y="68" fill="#0F766E" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">ORIGIN</text>
        <text x="32" y="92" fill="#0B1F3A" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Provider PM / EHR</text>
        <text x="32" y="114" fill="#475569" fontSize="11" fontFamily="Public Sans, sans-serif">Exports claim batch</text>

        <line x1="204" y1="88" x2="294" y2="88" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
        <text x="249" y="79" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="600" fontFamily="Public Sans, sans-serif">Outbound Batch</text>

        {/* Clearinghouse hub */}
        <rect x="300" y="24" width="220" height="128" rx="9" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.75" />
        <text x="318" y="52" fill="#5EEAD4" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">INTERMEDIARY HUB</text>
        <text x="318" y="76" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Clearinghouse</text>
        <text x="318" y="98" fill="#CBD5E1" fontSize="11" fontFamily="Public Sans, sans-serif">• Format translation</text>
        <text x="318" y="115" fill="#CBD5E1" fontSize="11" fontFamily="Public Sans, sans-serif">• Syntax &amp; edit scrubbing</text>
        <text x="318" y="132" fill="#CBD5E1" fontSize="11" fontFamily="Public Sans, sans-serif">• Payer ID routing</text>

        {/* Multiple payer targets */}
        {[
          { y: 20, label: 'Medicare / Medicaid' },
          { y: 72, label: 'Commercial Plan A' },
          { y: 124, label: 'Commercial Plan B' },
        ].map((p) => (
          <g key={p.label}>
            <line x1="520" y1="88" x2="612" y2={p.y + 20} stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />
            <rect x="618" y={p.y} width="186" height="40" rx="6" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="1.25" />
            <text x="711" y={p.y + 24} textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="600" fontFamily="Public Sans, sans-serif">
              {p.label}
            </text>
          </g>
        ))}

        {/* Return path */}
        <path d="M 711 168 L 711 190 L 110 190 L 110 138" fill="none" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" markerEnd={`url(#${diagram.id}-ret)`} />
        <rect x="285" y="177" width="250" height="24" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="410" y="193" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="600" fontFamily="Public Sans, sans-serif">
          Acknowledgements, rejections &amp; ERA returns
        </text>
      </svg>
    </div>
  );
}

function ClaimScrubbingCorrectionSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg
        viewBox="0 0 820 225"
        role="img"
        aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`}
        className="w-full min-w-[600px] h-auto block"
      >
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
          <marker id={`${diagram.id}-warn`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#B45309" />
          </marker>
        </defs>
        <rect x="14" y="28" width="160" height="72" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="94" y="59" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">1. Draft Claim</text>
        <text x="94" y="79" textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Charge &amp; code data</text>

        <line x1="174" y1="64" x2="212" y2="64" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="218" y="28" width="176" height="72" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="306" y="59" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">2. Claim Scrubber</text>
        <text x="306" y="79" textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Format &amp; edit rules</text>

        {/* Pass path */}
        <line x1="394" y1="64" x2="444" y2="64" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
        <text x="419" y="55" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="700">Pass</text>

        <rect x="450" y="28" width="164" height="72" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.5" />
        <text x="532" y="59" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">3. Transmit</text>
        <text x="532" y="79" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontFamily="Public Sans, sans-serif">Clearinghouse &amp; payer</text>

        <line x1="614" y1="64" x2="652" y2="64" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="658" y="28" width="148" height="72" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="732" y="59" textAnchor="middle" fill="#0F766E" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">4. Accepted</text>
        <text x="732" y="79" textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Enters adjudication</text>

        {/* Fail / Reject loop */}
        <line x1="306" y1="100" x2="306" y2="142" stroke="#B45309" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-warn)`} />
        <text x="320" y="126" fill="#B45309" fontSize="10" fontWeight="700">Edit Flag / Reject</text>

        <rect x="200" y="148" width="212" height="58" rx="7" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.25" />
        <text x="306" y="172" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Correction Workqueue</text>
        <text x="306" y="191" textAnchor="middle" fill="#92400E" fontSize="10.5" fontFamily="Public Sans, sans-serif">Fix root cause &amp; verify docs</text>

        {/* Return arrow back to draft */}
        <path d="M 200 177 L 94 177 L 94 104" fill="none" stroke="#B45309" strokeWidth="1.75" strokeDasharray="4 3" markerEnd={`url(#${diagram.id}-warn)`} />
        <text x="147" y="169" textAnchor="middle" fill="#92400E" fontSize="10" fontWeight="600">Rescrub &amp; resubmit</text>

        {/* Duplicate warning */}
        <text x="630" y="180" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Hold &amp; reconcile before resubmitting to avoid duplicates.
        </text>
      </svg>
    </div>
  );
}

function EdiAcknowledgementSvg({ diagram }: { diagram: DiagramData }) {
  const layers = [
    { code: 'OUTBOUND', title: 'Batch Submitted', desc: 'Provider sends electronic claim file to trading partner.', bg: '#0B1F3A', fg: '#FFFFFF', sub: '#CBD5E1', border: '#0F766E' },
    { code: 'LAYER 1', title: 'Interchange Receipt', desc: 'Confirms envelope arrived and basic file framing passed.', bg: '#F8FAFC', fg: '#0B1F3A', sub: '#475569', border: '#CBD5E1' },
    { code: 'LAYER 2', title: 'Syntax / Structure Check', desc: 'Reports whether formatting rules passed or failed (concept).', bg: '#EFF6FF', fg: '#0B1F3A', sub: '#475569', border: '#93C5FD' },
    { code: 'LAYER 3', title: 'Claim-Level Receipt', desc: 'Shows which individual claims were accepted or rejected.', bg: '#F0FDFA', fg: '#0B1F3A', sub: '#475569', border: '#5EEAD4' },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg
        viewBox="0 0 820 175"
        role="img"
        aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`}
        className="w-full min-w-[620px] h-auto block"
      >
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {layers.map((l, idx) => {
          const x = 14 + idx * 202;
          return (
            <g key={l.code}>
              <rect x={x} y={24} width={182} height={104} rx="8" fill={l.bg} stroke={l.border} strokeWidth="1.5" />
              <text x={x + 12} y={48} fill={idx === 0 ? '#5EEAD4' : '#0F766E'} fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                {l.code}
              </text>
              <text x={x + 12} y={71} fill={l.fg} fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                {l.title}
              </text>
              <foreignObject x={x + 12} y={80} width={158} height={44}>
                <p style={{ margin: 0, fontSize: '10.5px', lineHeight: 1.35, color: l.sub, fontFamily: 'Public Sans, sans-serif' }}>
                  {l.desc}
                </p>
              </foreignObject>
              {idx < layers.length - 1 && (
                <line x1={x + 184} y1={76} x2={x + 200} y2={76} stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <text x="410" y="156" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="Public Sans, sans-serif">
          A missing acknowledgement is never assumed accepted — monitor every batch until claim-level receipt is verified.
        </text>
      </svg>
    </div>
  );
}

function PaymentPostingLifecycleSvg({ diagram }: { diagram: DiagramData }) {
  const nodes = [
    { step: '01', title: 'Receive Remit', sub: 'EFT / check + ERA or EOB', fill: '#F8FAFC', stroke: '#CBD5E1' },
    { step: '02', title: 'Match to Claim', sub: 'Verify ID, DOS & patient', fill: '#EFF6FF', stroke: '#93C5FD' },
    { step: '03', title: 'Post Payment', sub: 'Payer or patient dollar line', fill: '#F0FDFA', stroke: '#5EEAD4' },
    { step: '04', title: 'Classify Adjust.', sub: 'Contractual vs. patient bal.', fill: '#FEFCE8', stroke: '#FCD34D' },
    { step: '05', title: 'Balance & Close', sub: 'Match bank deposit total', fill: '#0B1F3A', stroke: '#0F766E', dark: true },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 840 162" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[640px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {nodes.map((n, idx) => {
          const x = 12 + idx * 165;
          return (
            <g key={n.step}>
              <rect x={x} y={22} width={144} height={96} rx="8" fill={n.fill} stroke={n.stroke} strokeWidth="1.5" />
              <text x={x + 12} y={46} fill={n.dark ? '#5EEAD4' : '#0F766E'} fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">STEP {n.step}</text>
              <text x={x + 12} y={71} fill={n.dark ? '#FFFFFF' : '#0B1F3A'} fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{n.title}</text>
              <text x={x + 12} y={94} fill={n.dark ? '#CBD5E1' : '#475569'} fontSize="10.5" fontFamily="Public Sans, sans-serif">{n.sub}</text>
              {idx < nodes.length - 1 && (
                <line x1={x + 146} y1={70} x2={x + 162} y2={70} stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <text x="420" y="144" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="Public Sans, sans-serif">
          Unmatched payments route to Unapplied Cash queues until verified — never posted to an arbitrary account.
        </text>
      </svg>
    </div>
  );
}

function EobVsEraComparisonSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 240" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        {/* Left: EOB */}
        <rect x="14" y="14" width="378" height="190" rx="9" fill="#F8FAFC" stroke="#0B1F3A" strokeWidth="1.5" />
        <rect x="14" y="14" width="378" height="40" rx="9" fill="#0B1F3A" />
        <text x="32" y="39" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          EOB · Explanation of Benefits (Concept)
        </text>
        {[
          'Audience: Patient-facing (and provider paper notice)',
          'Format: Human-readable paper or portal PDF statement',
          'Posting Method: Manual entry if used by billing staff',
          'Key Note: Explanatory statement — NOT itself a bill',
          'Core Details: Billed, allowed, paid, adjustments, pt. share',
        ].map((line, i) => (
          <text key={line} x="32" y={80 + i * 26} fill="#0B1F3A" fontSize="11.5" fontFamily="Public Sans, sans-serif">• {line}</text>
        ))}

        {/* Right: ERA */}
        <rect x="428" y="14" width="378" height="190" rx="9" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <rect x="428" y="14" width="378" height="40" rx="9" fill="#0F766E" />
        <text x="446" y="39" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          ERA · Electronic Remittance Advice (835)
        </text>
        {[
          'Audience: Provider billing systems (PM / clearinghouse)',
          'Format: Standardized machine-readable EDI file',
          'Posting Method: Auto-posting with exception review',
          'Key Note: Carries adjustment reason/remark structures',
          'Core Details: Claim/line payments linked to EFT trace ID',
        ].map((line, i) => (
          <text key={line} x="446" y={80 + i * 26} fill="#0B1F3A" fontSize="11.5" fontFamily="Public Sans, sans-serif">• {line}</text>
        ))}

        <text x="410" y="226" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="Public Sans, sans-serif">
          Conceptual US educational comparison only — does not copy proprietary payer forms or statements.
        </text>
      </svg>
    </div>
  );
}

function PaymentReconciliationSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 218" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
          <marker id={`${diagram.id}-warn`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#B45309" />
          </marker>
        </defs>
        <rect x="14" y="22" width="210" height="62" rx="7" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.25" />
        <text x="28" y="47" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Bank Deposit / EFT Total</text>
        <text x="28" y="66" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Actual cleared cash received</text>

        <rect x="14" y="106" width="210" height="62" rx="7" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="1.25" />
        <text x="28" y="131" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">ERA / Posted Ledger Total</text>
        <text x="28" y="150" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Sum of posted claim payments</text>

        <path d="M224 53 L268 53 L268 95 L298 95" fill="none" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />
        <path d="M224 137 L268 137 L268 95 L298 95" fill="none" stroke="#0F766E" strokeWidth="1.75" />

        <rect x="304" y="54" width="204" height="82" rx="8" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="406" y="84" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">DAILY BALANCE CHECK</text>
        <text x="406" y="106" textAnchor="middle" fill="#0B1F3A" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Variance = $0.00?</text>

        {/* Match */}
        <line x1="508" y1="80" x2="564" y2="54" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
        <text x="530" y="58" fill="#0F766E" fontSize="10" fontWeight="700">Yes</text>
        <rect x="570" y="20" width="234" height="62" rx="7" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.5" />
        <text x="687" y="47" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Close Posting Batch</text>
        <text x="687" y="66" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontFamily="Public Sans, sans-serif">Save trace &amp; sign-off log</text>

        {/* Exception */}
        <line x1="508" y1="112" x2="564" y2="142" stroke="#B45309" strokeWidth="2" markerEnd={`url(#${diagram.id}-warn)`} />
        <text x="526" y="138" fill="#B45309" fontSize="10" fontWeight="700">No</text>
        <rect x="570" y="114" width="234" height="72" rx="7" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.25" />
        <text x="687" y="138" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Investigate Variance</text>
        <text x="687" y="156" textAnchor="middle" fill="#92400E" fontSize="10.5" fontFamily="Public Sans, sans-serif">Unapplied cash, short/overpay,</text>
        <text x="687" y="172" textAnchor="middle" fill="#92400E" fontSize="10.5" fontFamily="Public Sans, sans-serif">or duplicate posting check</text>

        <text x="410" y="206" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="Public Sans, sans-serif">
          Unexplained variances remain escalated until resolved — never forced to zero with arbitrary write-offs.
        </text>
      </svg>
    </div>
  );
}

function ArAgingFollowupSvg({ diagram }: { diagram: DiagramData }) {
  const buckets = [
    { label: '0–30 Days', note: 'Current / adjudication', fill: '#F0FDFA', stroke: '#5EEAD4' },
    { label: '31–60 Days', note: 'Early status check', fill: '#EFF6FF', stroke: '#93C5FD' },
    { label: '61–90 Days', note: 'Active follow-up', fill: '#FEFCE8', stroke: '#FCD34D' },
    { label: '91–120+ Days', note: 'High-risk escalation', fill: '#FEF2F2', stroke: '#FCA5A5' },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 190" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {buckets.map((b, idx) => {
          const x = 14 + idx * 202;
          return (
            <g key={b.label}>
              <rect x={x} y={18} width={180} height={82} rx="8" fill={b.fill} stroke={b.stroke} strokeWidth="1.5" />
              <text x={x + 90} y={50} textAnchor="middle" fill="#0B1F3A" fontSize="14" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{b.label}</text>
              <text x={x + 90} y={74} textAnchor="middle" fill="#475569" fontSize="11" fontFamily="Public Sans, sans-serif">{b.note}</text>
              {idx < buckets.length - 1 && (
                <line x1={x + 182} y1={59} x2={x + 198} y2={59} stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <rect x="14" y="122" width="786" height="44" rx="7" fill="#0B1F3A" />
        <text x="407" y="149" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="Public Sans, sans-serif">
          Workqueue Action Loop: Prioritize by Risk &amp; Value → Check Portal/Status → Document Call Ref → Schedule Next Follow-Up → Escalate Stalled Balances
        </text>
      </svg>
    </div>
  );
}

function DenialInvestigationSvg({ diagram }: { diagram: DiagramData }) {
  const steps = [
    { step: '01', title: 'Identify Denial', sub: 'Read EOB/ERA + codes' },
    { step: '02', title: 'Investigate', sub: 'Docs, auth, elig, history' },
    { step: '03', title: 'Classify Root', sub: 'Admin vs. coding/policy' },
    { step: '04', title: 'Resolve Path', sub: 'Correct, appeal, or close' },
    { step: '05', title: 'Prevent Repeat', sub: 'Feedback to upstream' },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 840 162" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[640px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {steps.map((s, idx) => {
          const x = 12 + idx * 165;
          const dark = idx === 4;
          return (
            <g key={s.step}>
              <rect x={x} y={24} width={144} height={92} rx="8" fill={dark ? '#0B1F3A' : idx === 2 ? '#FEFCE8' : '#F0FDFA'} stroke={dark ? '#0F766E' : idx === 2 ? '#F59E0B' : '#5EEAD4'} strokeWidth="1.5" />
              <text x={x + 12} y={48} fill={dark ? '#5EEAD4' : '#0F766E'} fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">STAGE {s.step}</text>
              <text x={x + 12} y={72} fill={dark ? '#FFFFFF' : '#0B1F3A'} fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{s.title}</text>
              <text x={x + 12} y={94} fill={dark ? '#CBD5E1' : '#475569'} fontSize="10.5" fontFamily="Public Sans, sans-serif">{s.sub}</text>
              {idx < steps.length - 1 && (
                <line x1={x + 146} y1={70} x2={x + 162} y2={70} stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <text x="420" y="144" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="Public Sans, sans-serif">
          Never interpret a remittance reason code in isolation — always review full remark context and official X12 definitions.
        </text>
      </svg>
    </div>
  );
}

function AppealReconsiderationSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 205" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        <rect x="14" y="54" width="166" height="84" rx="8" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.5" />
        <text x="97" y="88" textAnchor="middle" fill="#991B1B" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Verified Denial</text>
        <text x="97" y="108" textAnchor="middle" fill="#7F1D1D" fontSize="10.5" fontFamily="Public Sans, sans-serif">Not a simple typo fix</text>

        <line x1="180" y1="82" x2="226" y2="54" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />
        <line x1="180" y1="110" x2="226" y2="138" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="232" y="16" width="196" height="72" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
        <text x="330" y="46" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Reconsideration</text>
        <text x="330" y="66" textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Informal / initial review</text>

        <rect x="232" y="108" width="196" height="72" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="330" y="138" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Formal Appeal</text>
        <text x="330" y="158" textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Evidence-backed dispute</text>

        <line x1="428" y1="52" x2="474" y2="86" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />
        <line x1="428" y1="144" x2="474" y2="108" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="480" y="54" width="154" height="84" rx="8" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="557" y="88" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Submit &amp; Track</text>
        <text x="557" y="108" textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Proof &amp; payer timeline</text>

        <line x1="634" y1="96" x2="668" y2="96" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="674" y="54" width="132" height="84" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.5" />
        <text x="740" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Determination</text>
        <text x="740" y="108" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontFamily="Public Sans, sans-serif">Post or escalate</text>

        <text x="410" y="196" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="Public Sans, sans-serif">
          Exact review levels, deadlines, and instructions vary by US payer — outcomes are never guaranteed.
        </text>
      </svg>
    </div>
  );
}

function PriorAuthWorkflowSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 205" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        <rect x="12" y="42" width="142" height="86" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
        <text x="83" y="74" textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">1. Check Need</text>
        <text x="83" y="94" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Eligibility, referral</text>
        <text x="83" y="108" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">or PA requirement?</text>

        <line x1="154" y1="85" x2="178" y2="85" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="184" y="42" width="142" height="86" rx="8" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="255" y="74" textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">2. Gather Packet</text>
        <text x="255" y="94" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Member/provider IDs</text>
        <text x="255" y="108" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">&amp; clinical notes</text>

        <line x1="326" y1="85" x2="350" y2="85" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="356" y="42" width="142" height="86" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="427" y="74" textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">3. Submit &amp; Log</text>
        <text x="427" y="94" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Portal/fax/EDI +</text>
        <text x="427" y="108" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">reference number</text>

        <line x1="498" y1="85" x2="522" y2="85" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="528" y="42" width="132" height="86" rx="8" fill="#FEFCE8" stroke="#EAB308" strokeWidth="1.5" />
        <text x="594" y="74" textAnchor="middle" fill="#854D0E" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">4. Track Status</text>
        <text x="594" y="94" textAnchor="middle" fill="#713F12" fontSize="10" fontFamily="Public Sans, sans-serif">Pending, incomplete,</text>
        <text x="594" y="108" textAnchor="middle" fill="#713F12" fontSize="10" fontFamily="Public Sans, sans-serif">approved or denied</text>

        <line x1="660" y1="85" x2="684" y2="85" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="690" y="42" width="118" height="86" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.5" />
        <text x="749" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">5. Confirm</text>
        <text x="749" y="94" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Public Sans, sans-serif">Dates, units, code</text>
        <text x="749" y="108" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Public Sans, sans-serif">or escalate</text>

        <text x="410" y="168" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600" fontFamily="Public Sans, sans-serif">
          Prior Authorization ≠ Referral ≠ Eligibility Check — always confirm all applicable payer rules before service.
        </text>
        <text x="410" y="188" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Requirements and turnaround timelines vary by US payer and plan. Illustrative educational workflow only.
        </text>
      </svg>
    </div>
  );
}

function CredentialingEnrollmentSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 205" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        <rect x="14" y="42" width="176" height="86" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
        <text x="102" y="72" textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">1. Credentialing (PSV)</text>
        <text x="102" y="92" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Licenses, training, history</text>
        <text x="102" y="106" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">&amp; practice qualifications</text>

        <line x1="190" y1="85" x2="218" y2="85" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="224" y="42" width="176" height="86" rx="8" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="312" y="72" textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">2. NPI &amp; Identifiers</text>
        <text x="312" y="92" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Type 1 (ind.) / Type 2 (org.)</text>
        <text x="312" y="106" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">+ taxonomy &amp; demographics</text>

        <line x1="400" y1="85" x2="428" y2="85" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="434" y="42" width="176" height="86" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="522" y="72" textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">3. Payer Enrollment</text>
        <text x="522" y="92" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">PECOS (Medicare) / payer</text>
        <text x="522" y="106" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">applications &amp; contracts</text>

        <line x1="610" y1="85" x2="638" y2="85" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="644" y="42" width="162" height="86" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.5" />
        <text x="725" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">4. Maintenance</text>
        <text x="725" y="92" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Public Sans, sans-serif">Updates, expirations,</text>
        <text x="725" y="106" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Public Sans, sans-serif">revalidation &amp; audits</text>

        <text x="410" y="168" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600" fontFamily="Public Sans, sans-serif">
          An NPI alone does NOT enroll a provider or establish network participation with any payer.
        </text>
        <text x="410" y="188" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Credentialing verifies qualifications; Enrollment activates billing relationships. US-specific conceptual overview.
        </text>
      </svg>
    </div>
  );
}

function UsPayerLandscapeSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 220" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>

        <rect x="14" y="20" width="184" height="148" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
        <text x="106" y="48" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Original Medicare</text>
        <text x="106" y="68" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Federal Program (US)</text>
        <line x1="30" y1="80" x2="182" y2="80" stroke="#BFDBFE" />
        <text x="106" y="102" textAnchor="middle" fill="#0B1F3A" fontSize="10.5" fontFamily="Public Sans, sans-serif">Part A: Inpatient / Hosp.</text>
        <text x="106" y="122" textAnchor="middle" fill="#0B1F3A" fontSize="10.5" fontFamily="Public Sans, sans-serif">Part B: Outpatient / Prof.</text>
        <text x="106" y="142" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="Public Sans, sans-serif">(Part D: Rx drugs)</text>

        <rect x="216" y="20" width="184" height="148" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="308" y="48" textAnchor="middle" fill="#0F766E" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Medicare Advantage</text>
        <text x="308" y="68" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Part C (Private Plans)</text>
        <line x1="232" y1="80" x2="384" y2="80" stroke="#99F6E4" />
        <text x="308" y="102" textAnchor="middle" fill="#0B1F3A" fontSize="10.5" fontFamily="Public Sans, sans-serif">Administered by private</text>
        <text x="308" y="122" textAnchor="middle" fill="#0B1F3A" fontSize="10.5" fontFamily="Public Sans, sans-serif">Medicare-approved plans</text>
        <text x="308" y="142" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="Public Sans, sans-serif">Plan-specific rules &amp; PA</text>

        <rect x="418" y="20" width="184" height="148" rx="8" fill="#FEFCE8" stroke="#EAB308" strokeWidth="1.5" />
        <text x="510" y="48" textAnchor="middle" fill="#854D0E" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Medicaid</text>
        <text x="510" y="68" textAnchor="middle" fill="#713F12" fontSize="10" fontFamily="Public Sans, sans-serif">Federal–State Joint</text>
        <line x1="434" y1="80" x2="586" y2="80" stroke="#FEF08A" />
        <text x="510" y="102" textAnchor="middle" fill="#0B1F3A" fontSize="10.5" fontFamily="Public Sans, sans-serif">State-specific rules &amp;</text>
        <text x="510" y="122" textAnchor="middle" fill="#0B1F3A" fontSize="10.5" fontFamily="Public Sans, sans-serif">managed care options</text>
        <text x="510" y="142" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="Public Sans, sans-serif">Do not generalize states</text>

        <rect x="620" y="20" width="186" height="148" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.5" />
        <text x="713" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Commercial Plans</text>
        <text x="713" y="68" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Public Sans, sans-serif">Employer &amp; Individual</text>
        <line x1="636" y1="80" x2="790" y2="80" stroke="#334155" />
        <text x="713" y="102" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontFamily="Public Sans, sans-serif">HMO · PPO · EPO · POS</text>
        <text x="713" y="122" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontFamily="Public Sans, sans-serif">Network &amp; contract driven</text>
        <text x="713" y="142" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Public Sans, sans-serif">Verify plan-level terms</text>

        <text x="410" y="196" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="Public Sans, sans-serif">
          Conceptual US payer overview only — always verify active coverage, network status, and current payer requirements.
        </text>
      </svg>
    </div>
  );
}

function SpecialtyPayerPathwaySvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 210" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        <rect x="14" y="62" width="176" height="82" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
        <text x="102" y="94" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Intake Screening</text>
        <text x="102" y="114" textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Work-related, auto,</text>
        <text x="102" y="128" textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">or injury event?</text>

        <line x1="190" y1="84" x2="246" y2="48" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />
        <line x1="190" y1="103" x2="246" y2="103" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />
        <line x1="190" y1="122" x2="246" y2="156" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="252" y="16" width="234" height="50" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="369" y="38" textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Workers&apos; Compensation</text>
        <text x="369" y="54" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Employer, case/claim #, state rules</text>

        <rect x="252" y="78" width="234" height="50" rx="8" fill="#FEFCE8" stroke="#EAB308" strokeWidth="1.5" />
        <text x="369" y="100" textAnchor="middle" fill="#854D0E" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Auto / Liability Coverage</text>
        <text x="369" y="116" textAnchor="middle" fill="#713F12" fontSize="10" fontFamily="Public Sans, sans-serif">Crash details, insurer, claim ref.</text>

        <rect x="252" y="140" width="234" height="50" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
        <text x="369" y="162" textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Standard Health Coverage</text>
        <text x="369" y="178" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Commercial / Medicare / Medicaid</text>

        <line x1="486" y1="41" x2="546" y2="90" stroke="#0F766E" strokeWidth="1.5" markerEnd={`url(#${diagram.id}-arr)`} />
        <line x1="486" y1="103" x2="546" y2="103" stroke="#0F766E" strokeWidth="1.5" markerEnd={`url(#${diagram.id}-arr)`} />
        <line x1="486" y1="165" x2="546" y2="116" stroke="#0F766E" strokeWidth="1.5" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="552" y="56" width="254" height="94" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.5" />
        <text x="679" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Verify, Document &amp; Escalate</text>
        <text x="679" y="109" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontFamily="Public Sans, sans-serif">Confirm payer order &amp; jurisdiction</text>
        <text x="679" y="126" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontFamily="Public Sans, sans-serif">Do not make legal determinations</text>

        <text x="410" y="203" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Educational US administrative overview — billing staff verify facts and escalate complex liability questions appropriately.
        </text>
      </svg>
    </div>
  );
}

function HipaaCiaSafeguardsSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 215" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>

        <rect x="14" y="16" width="248" height="72" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
        <text x="138" y="45" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Confidentiality</text>
        <text x="138" y="65" textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Only authorized access to ePHI</text>

        <rect x="286" y="16" width="248" height="72" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="410" y="45" textAnchor="middle" fill="#0F766E" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Integrity</text>
        <text x="410" y="65" textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Accurate, unaltered, trustworthy records</text>

        <rect x="558" y="16" width="248" height="72" rx="8" fill="#FEFCE8" stroke="#EAB308" strokeWidth="1.5" />
        <text x="682" y="45" textAnchor="middle" fill="#854D0E" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Availability</text>
        <text x="682" y="65" textAnchor="middle" fill="#713F12" fontSize="10.5" fontFamily="Public Sans, sans-serif">Accessible when needed for care &amp; ops</text>

        <rect x="14" y="106" width="248" height="72" rx="8" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="138" y="135" textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Administrative Safeguards</text>
        <text x="138" y="155" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Policies, training, risk analysis, roles</text>

        <rect x="286" y="106" width="248" height="72" rx="8" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="410" y="135" textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Physical Safeguards</text>
        <text x="410" y="155" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Facility entry, screens, locked storage</text>

        <rect x="558" y="106" width="248" height="72" rx="8" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="682" y="135" textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Technical Safeguards</text>
        <text x="682" y="155" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Access controls, audit logs, authentication</text>

        <text x="410" y="202" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Educational US HIPAA Security Rule overview — not legal advice and not a certification claim.
        </text>
      </svg>
    </div>
  );
}

function PrivacyIncidentVsBreachSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 200" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        <rect x="14" y="46" width="168" height="84" rx="8" fill="#FEFCE8" stroke="#EAB308" strokeWidth="1.5" />
        <text x="98" y="78" textAnchor="middle" fill="#854D0E" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">1. Suspected Event</text>
        <text x="98" y="98" textAnchor="middle" fill="#713F12" fontSize="10" fontFamily="Public Sans, sans-serif">Misrouted fax, lost device,</text>
        <text x="98" y="112" textAnchor="middle" fill="#713F12" fontSize="10" fontFamily="Public Sans, sans-serif">or unintended access</text>

        <line x1="182" y1="88" x2="214" y2="88" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="220" y="46" width="176" height="84" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
        <text x="308" y="78" textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">2. Contain &amp; Report</text>
        <text x="308" y="98" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Document facts neutrally;</text>
        <text x="308" y="112" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">notify Privacy/Security Officer</text>

        <line x1="396" y1="88" x2="428" y2="88" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="434" y="46" width="176" height="84" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="522" y="78" textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">3. Formal Assessment</text>
        <text x="522" y="98" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Qualified officers evaluate</text>
        <text x="522" y="112" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">circumstances &amp; applicable law</text>

        <line x1="610" y1="88" x2="642" y2="88" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="648" y="46" width="158" height="84" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.5" />
        <text x="727" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">4. Determination</text>
        <text x="727" y="98" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Public Sans, sans-serif">Incident remediation OR</text>
        <text x="727" y="112" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Public Sans, sans-serif">confirmed breach actions</text>

        <text x="410" y="172" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Not every privacy incident is a confirmed breach. Applicable notification duties depend on law, facts, and responsible organization.
        </text>
      </svg>
    </div>
  );
}

function FwaIntentSpectrumSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 200" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>

        <rect x="14" y="34" width="186" height="106" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="107" y="64" textAnchor="middle" fill="#0F766E" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Unintentional Error</text>
        <text x="107" y="88" textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Honest mistake</text>
        <text x="107" y="106" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Correct, coach &amp; fix</text>
        <text x="107" y="122" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">upstream workflow</text>

        <rect x="216" y="34" width="186" height="106" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
        <text x="309" y="64" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Waste</text>
        <text x="309" y="88" textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Avoidable inefficiency</text>
        <text x="309" y="106" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Overutilization or misuse</text>
        <text x="309" y="122" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">of resources</text>

        <rect x="418" y="34" width="186" height="106" rx="8" fill="#FEFCE8" stroke="#EAB308" strokeWidth="1.5" />
        <text x="511" y="64" textAnchor="middle" fill="#854D0E" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Abuse</text>
        <text x="511" y="88" textAnchor="middle" fill="#713F12" fontSize="10.5" fontFamily="Public Sans, sans-serif">Improper practices</text>
        <text x="511" y="106" textAnchor="middle" fill="#713F12" fontSize="10" fontFamily="Public Sans, sans-serif">Inconsistent with sound</text>
        <text x="511" y="122" textAnchor="middle" fill="#713F12" fontSize="10" fontFamily="Public Sans, sans-serif">fiscal/clinical norms</text>

        <rect x="620" y="34" width="186" height="106" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
        <text x="713" y="64" textAnchor="middle" fill="#991B1B" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Fraud</text>
        <text x="713" y="88" textAnchor="middle" fill="#7F1D1D" fontSize="10.5" fontFamily="Public Sans, sans-serif">Intentional deception</text>
        <text x="713" y="106" textAnchor="middle" fill="#7F1D1D" fontSize="10" fontFamily="Public Sans, sans-serif">Knowing misrepresentation</text>
        <text x="713" y="122" textAnchor="middle" fill="#7F1D1D" fontSize="10" fontFamily="Public Sans, sans-serif">for improper benefit</text>

        <text x="410" y="172" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600" fontFamily="Public Sans, sans-serif">
          Staff do NOT adjudicate legal intent — document factual concerns and escalate via internal compliance channels.
        </text>
      </svg>
    </div>
  );
}

function AuditQaRemediationSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 205" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        <rect x="14" y="42" width="176" height="86" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
        <text x="102" y="74" textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">1. Scope &amp; Sample</text>
        <text x="102" y="94" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Define criteria, risk focus,</text>
        <text x="102" y="108" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">&amp; sample records</text>

        <line x1="190" y1="85" x2="218" y2="85" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="224" y="42" width="176" height="86" rx="8" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="312" y="74" textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">2. Objective Review</text>
        <text x="312" y="94" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Compare claims, docs,</text>
        <text x="312" y="108" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">controls &amp; posting</text>

        <line x1="400" y1="85" x2="428" y2="85" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="434" y="42" width="176" height="86" rx="8" fill="#FEFCE8" stroke="#EAB308" strokeWidth="1.5" />
        <text x="522" y="74" textAnchor="middle" fill="#854D0E" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">3. Findings &amp; CAP</text>
        <text x="522" y="94" textAnchor="middle" fill="#713F12" fontSize="10" fontFamily="Public Sans, sans-serif">Classify severity, root cause,</text>
        <text x="522" y="108" textAnchor="middle" fill="#713F12" fontSize="10" fontFamily="Public Sans, sans-serif">owners &amp; actions</text>

        <line x1="610" y1="85" x2="638" y2="85" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="644" y="42" width="162" height="86" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.5" />
        <text x="725" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">4. Re-Audit Loop</text>
        <text x="725" y="94" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Public Sans, sans-serif">Verify remediation &amp;</text>
        <text x="725" y="108" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Public Sans, sans-serif">sustain quality culture</text>

        <path d="M725,128 L725,156 L102,156 L102,130" fill="none" stroke="#0F766E" strokeWidth="1.4" strokeDasharray="5,4" markerEnd={`url(#${diagram.id}-arr)`} />
        <text x="410" y="180" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Continuous improvement cycle — educational framework using strictly fictional audit examples.
        </text>
      </svg>
    </div>
  );
}

function RcmOpsWorkflowMapSvg({ diagram }: { diagram: DiagramData }) {
  const lanes = [
    { label: 'Front-End', sub: 'Access, Reg, Elig, PA', fill: '#EFF6FF', stroke: '#93C5FD', dark: false },
    { label: 'Mid-Cycle', sub: 'Charge, Docs, Coding', fill: '#F0FDFA', stroke: '#5EEAD4', dark: false },
    { label: 'Claims Engine', sub: 'Scrub, EDI, Clearinghouse', fill: '#FEFCE8', stroke: '#FCD34D', dark: false },
    { label: 'Back-End', sub: 'Post, AR, Denials, Cash', fill: '#0B1F3A', stroke: '#0F766E', dark: true },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 206" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {lanes.map((lane, i) => {
          const x = 14 + i * 202;
          return (
            <g key={lane.label}>
              <rect x={x} y={24} width={180} height={92} rx="8" fill={lane.fill} stroke={lane.stroke} strokeWidth="1.5" />
              <text x={x + 90} y={56} textAnchor="middle" fill={lane.dark ? '#FFFFFF' : '#0B1F3A'} fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{lane.label}</text>
              <text x={x + 90} y={80} textAnchor="middle" fill={lane.dark ? '#CBD5E1' : '#475569'} fontSize="10.5" fontFamily="Public Sans, sans-serif">{lane.sub}</text>
              <text x={x + 90} y={98} textAnchor="middle" fill={lane.dark ? '#5EEAD4' : '#0F766E'} fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">STAGE {i + 1}</text>
              {i < lanes.length - 1 && (
                <line x1={x + 182} y1={70} x2={x + 198} y2={70} stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <path d="M710,116 L710,148 L104,148 L104,119" fill="none" stroke="#0F766E" strokeWidth="1.5" strokeDasharray="5,4" markerEnd={`url(#${diagram.id}-arr)`} />
        <rect x="235" y="135" width="350" height="24" rx="6" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1" />
        <text x="410" y="151" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="700" fontFamily="Public Sans, sans-serif">Denial &amp; QA Feedback Loop Drives Upstream Prevention</text>
        <text x="410" y="186" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Conceptual US operational workflow — team boundaries vary by clinic, hospital, specialty, and vendor model.
        </text>
      </svg>
    </div>
  );
}

function HandoffWorkqueueLifecycleSvg({ diagram }: { diagram: DiagramData }) {
  const nodes = [
    { step: '1. Entry', desc: 'Event triggers queue item', fill: '#EFF6FF', stroke: '#93C5FD' },
    { step: '2. Prioritize', desc: 'Age, value, deadline, block', fill: '#F0FDFA', stroke: '#5EEAD4' },
    { step: '3. Execute / Block', desc: 'Owner acts or flags hold', fill: '#FEFCE8', stroke: '#FCD34D' },
    { step: '4. Handoff / Close', desc: 'Documented outcome & SLA', fill: '#0B1F3A', stroke: '#0F766E', dark: true },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 198" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {nodes.map((n, i) => {
          const x = 14 + i * 202;
          return (
            <g key={n.step}>
              <rect x={x} y={24} width={180} height={84} rx="8" fill={n.fill} stroke={n.stroke} strokeWidth="1.5" />
              <text x={x + 90} y={56} textAnchor="middle" fill={n.dark ? '#FFFFFF' : '#0B1F3A'} fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{n.step}</text>
              <text x={x + 90} y={78} textAnchor="middle" fill={n.dark ? '#CBD5E1' : '#475569'} fontSize="10.5" fontFamily="Public Sans, sans-serif">{n.desc}</text>
              {i < nodes.length - 1 && (
                <line x1={x + 182} y1={66} x2={x + 198} y2={66} stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <rect x="14" y="128" width="786" height="40" rx="7" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
        <text x="407" y="152" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600" fontFamily="Public Sans, sans-serif">
          Clean Handoff Rule: Every transferred item carries Reason + Owner + Required Next Action + Follow-Up Date
        </text>
      </svg>
    </div>
  );
}

function KpiDataSourceMapSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 220" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {[
          { y: 18, title: 'PM / EHR & Clearinghouse', sub: 'Encounters, 837, 277CA, Holds' },
          { y: 84, title: 'ERA / EOB & Bank Feeds', sub: '835 Payments, Adjustments, EFT' },
          { y: 150, title: 'Finance / GL & Workqueues', sub: 'Operating Costs, Staff Activity' },
        ].map((src) => (
          <g key={src.title}>
            <rect x="14" y={src.y} width="224" height="52" rx="7" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.25" />
            <text x="126" y={src.y + 23} textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{src.title}</text>
            <text x="126" y={src.y + 40} textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">{src.sub}</text>
            <line x1="238" y1={src.y + 26} x2="294" y2="110" stroke="#0F766E" strokeWidth="1.5" markerEnd={`url(#${diagram.id}-arr)`} />
          </g>
        ))}

        <rect x="300" y="64" width="222" height="92" rx="8" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="411" y="92" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">KPI GOVERNANCE LAYER</text>
        <text x="411" y="114" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Definitions &amp; Data QA</text>
        <text x="411" y="134" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Num / Denom / Period / Exclusions</text>

        <line x1="522" y1="110" x2="564" y2="110" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="570" y="42" width="234" height="136" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.5" />
        <text x="687" y="70" textAnchor="middle" fill="#5EEAD4" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">REPORTED KPI FAMILIES</text>
        {[
          'Claim: Clean Claim & First-Pass',
          'Cash: NCR, GCR & Posting Lag',
          'AR: Days in AR & Aging Mix',
          'Risk: Denials, Rejections & Appeals',
        ].map((line, i) => (
          <text key={line} x="588" y={98 + i * 20} fill="#FFFFFF" fontSize="10.5" fontFamily="Public Sans, sans-serif">• {line}</text>
        ))}
      </svg>
    </div>
  );
}

function ArAgingDistributionSvg({ diagram }: { diagram: DiagramData }) {
  // Strictly fictional illustrative sample totaling $200,000
  const bars = [
    { label: '0–30 Days', amount: '$100,000', pct: '50%', h: 112, fill: '#0F766E' },
    { label: '31–60 Days', amount: '$48,000', pct: '24%', h: 54, fill: '#2563EB' },
    { label: '61–90 Days', amount: '$28,000', pct: '14%', h: 32, fill: '#D97706' },
    { label: '91–120+ Days', amount: '$24,000', pct: '12%', h: 27, fill: '#DC2626' },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 225" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <text x="410" y="22" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Illustrative Fictional Outpatient Clinic AR Aging Sample (Total = $200,000 — NOT an Industry Benchmark)
        </text>
        <line x1="60" y1="162" x2="760" y2="162" stroke="#94A3B8" strokeWidth="1.5" />
        {bars.map((b, i) => {
          const x = 100 + i * 165;
          const y = 162 - b.h;
          return (
            <g key={b.label}>
              <rect x={x} y={y} width="108" height={b.h} rx="5" fill={b.fill} />
              <text x={x + 54} y={y - 8} textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">{b.pct}</text>
              <text x={x + 54} y={182} textAnchor="middle" fill="#0B1F3A" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{b.label}</text>
              <text x={x + 54} y={198} textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">{b.amount}</text>
            </g>
          );
        })}
        <text x="410" y="218" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="Public Sans, sans-serif">
          Fictional sample illustrating share-of-AR aging buckets. Real aging distributions depend on payer mix, specialty, and billing basis (DOS vs. billed date).
        </text>
      </svg>
    </div>
  );
}

function DenialTrendRcaLoopSvg({ diagram }: { diagram: DiagramData }) {
  const nodes = [
    { step: '1. Segment Trend', sub: 'Payer, reason, clinic', fill: '#EFF6FF', stroke: '#93C5FD' },
    { step: '2. Validate Data', sub: 'Rejections ≠ denials', fill: '#F0FDFA', stroke: '#5EEAD4' },
    { step: '3. Root Cause', sub: 'Trace upstream gap', fill: '#FEFCE8', stroke: '#EAB308' },
    { step: '4. Measure Fix', sub: 'Re-track cohort KPI', fill: '#0B1F3A', stroke: '#0F766E', dark: true },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 202" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {nodes.map((n, i) => {
          const x = 14 + i * 202;
          return (
            <g key={n.step}>
              <rect x={x} y={28} width={180} height={86} rx="8" fill={n.fill} stroke={n.stroke} strokeWidth="1.5" />
              <text x={x + 90} y={62} textAnchor="middle" fill={n.dark ? '#FFFFFF' : '#0B1F3A'} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{n.step}</text>
              <text x={x + 90} y={84} textAnchor="middle" fill={n.dark ? '#CBD5E1' : '#475569'} fontSize="10.5" fontFamily="Public Sans, sans-serif">{n.sub}</text>
              {i < nodes.length - 1 && (
                <line x1={x + 182} y1={71} x2={x + 198} y2={71} stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <path d="M710,114 L710,148 L104,148 L104,117" fill="none" stroke="#0F766E" strokeWidth="1.4" strokeDasharray="5,4" markerEnd={`url(#${diagram.id}-arr)`} />
        <text x="410" y="176" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Analytics turns denial volume into prioritized upstream process fixes — correlation never automatically proves causation.
        </text>
      </svg>
    </div>
  );
}

function ManagementDashboardCycleSvg({ diagram }: { diagram: DiagramData }) {
  const nodes = [
    { step: 'Collect & QA', desc: 'Verify clean denominators', fill: '#EFF6FF', stroke: '#93C5FD' },
    { step: 'Monitor Trends', desc: 'Compare periods & cohorts', fill: '#F0FDFA', stroke: '#5EEAD4' },
    { step: 'Diagnose Variance', desc: 'Separate noise vs. signal', fill: '#FEFCE8', stroke: '#EAB308' },
    { step: 'Act & Re-Measure', desc: 'Owner, milestone, check', fill: '#0B1F3A', stroke: '#0F766E', dark: true },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 202" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[600px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {nodes.map((n, i) => {
          const x = 14 + i * 202;
          return (
            <g key={n.step}>
              <rect x={x} y={28} width={180} height={86} rx="8" fill={n.fill} stroke={n.stroke} strokeWidth="1.5" />
              <text x={x + 90} y={62} textAnchor="middle" fill={n.dark ? '#FFFFFF' : '#0B1F3A'} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{n.step}</text>
              <text x={x + 90} y={84} textAnchor="middle" fill={n.dark ? '#CBD5E1' : '#475569'} fontSize="10.5" fontFamily="Public Sans, sans-serif">{n.desc}</text>
              {i < nodes.length - 1 && (
                <line x1={x + 182} y1={71} x2={x + 198} y2={71} stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <path d="M710,114 L710,148 L104,148 L104,117" fill="none" stroke="#0F766E" strokeWidth="1.4" strokeDasharray="5,4" markerEnd={`url(#${diagram.id}-arr)`} />
        <text x="410" y="176" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Management dashboards guide calm, evidence-backed decisions — never replace operational investigation or judgment.
        </text>
      </svg>
    </div>
  );
}

function EhrPmBillingEcosystemSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 265" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[620px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        <rect x="14" y="20" width="182" height="72" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
        <text x="105" y="48" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Patient Portal</text>
        <text x="105" y="68" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Intake, messages, statements</text>

        <rect x="224" y="20" width="190" height="72" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="319" y="48" textAnchor="middle" fill="#0F766E" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">EHR / Clinical System</text>
        <text x="319" y="68" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Notes, orders, problem list</text>

        <rect x="442" y="20" width="190" height="72" rx="8" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="537" y="48" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Practice Mgmt (PM)</text>
        <text x="537" y="68" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Scheduling, reg, insurance</text>

        <rect x="660" y="20" width="146" height="72" rx="8" fill="#FEFCE8" stroke="#EAB308" strokeWidth="1.5" />
        <text x="733" y="48" textAnchor="middle" fill="#854D0E" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Eligibility Tool</text>
        <text x="733" y="68" textAnchor="middle" fill="#713F12" fontSize="10" fontFamily="Public Sans, sans-serif">Active coverage checks</text>

        <line x1="196" y1="56" x2="222" y2="56" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />
        <line x1="414" y1="56" x2="440" y2="56" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />
        <line x1="632" y1="56" x2="658" y2="56" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="118" y="132" width="268" height="78" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.5" />
        <text x="252" y="160" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Interoperability Layer</text>
        <text x="252" y="180" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontFamily="Public Sans, sans-serif">APIs · HL7 / FHIR · Data Mapping</text>
        <text x="252" y="196" textAnchor="middle" fill="#5EEAD4" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">STANDARDS-BASED EXCHANGE</text>

        <rect x="434" y="132" width="372" height="78" rx="8" fill="#F8FAFC" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="620" y="160" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Billing Engine → Clearinghouse → Payers</text>
        <text x="620" y="180" textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Charge entry, scrubbing, EDI claims, remittance (ERA) &amp; reports</text>

        <line x1="319" y1="92" x2="275" y2="130" stroke="#0F766E" strokeWidth="1.6" markerEnd={`url(#${diagram.id}-arr)`} />
        <line x1="537" y1="92" x2="537" y2="130" stroke="#0F766E" strokeWidth="1.6" markerEnd={`url(#${diagram.id}-arr)`} />
        <line x1="386" y1="171" x2="432" y2="171" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />

        <text x="410" y="242" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Conceptual US ecosystem — vendors may bundle EHR, PM, and billing inside one platform or connect separate products via interfaces.
        </text>
      </svg>
    </div>
  );
}

function EncounterToClaimDataFlowSvg({ diagram }: { diagram: DiagramData }) {
  const stages = [
    { step: '01', title: 'Schedule & Reg', sub: 'Demographics, plan IDs' },
    { step: '02', title: 'Clinical Note', sub: 'Encounter & orders (EHR)' },
    { step: '03', title: 'Charge Capture', sub: 'Bridge + coding review' },
    { step: '04', title: 'Scrub & Format', sub: 'Edits & claim build' },
    { step: '05', title: 'Transmit & Track', sub: 'EDI, acks & hold queue' },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 840 185" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[640px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {stages.map((s, idx) => {
          const x = 12 + idx * 165;
          const dark = idx === 4;
          const warn = idx === 2;
          return (
            <g key={s.step}>
              <rect x={x} y={24} width={144} height={96} rx="8" fill={dark ? '#0B1F3A' : warn ? '#FEFCE8' : '#F0FDFA'} stroke={dark ? '#0F766E' : warn ? '#EAB308' : '#5EEAD4'} strokeWidth="1.5" />
              <text x={x + 12} y={48} fill={dark ? '#5EEAD4' : warn ? '#854D0E' : '#0F766E'} fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">STEP {s.step}</text>
              <text x={x + 12} y={73} fill={dark ? '#FFFFFF' : '#0B1F3A'} fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{s.title}</text>
              <text x={x + 12} y={96} fill={dark ? '#CBD5E1' : '#475569'} fontSize="10.5" fontFamily="Public Sans, sans-serif">{s.sub}</text>
              {idx < stages.length - 1 && (
                <line x1={x + 146} y1={72} x2={x + 162} y2={72} stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <text x="420" y="148" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600" fontFamily="Public Sans, sans-serif">
          Missing signatures, stale insurance data, or unmapped codes pause flow in a hold queue — never bypass validation.
        </text>
        <text x="420" y="168" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="Public Sans, sans-serif">
          Illustrative US encounter-to-claim dependency chain; exact fields and interface names vary by vendor.
        </text>
      </svg>
    </div>
  );
}

function ClearinghousePayerConnectivitySvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 218" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[620px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
          <marker id={`${diagram.id}-rev`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#3B82F6" />
          </marker>
        </defs>
        <rect x="14" y="42" width="178" height="106" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
        <text x="103" y="76" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">PM / Billing System</text>
        <text x="103" y="98" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Eligibility inquiry, draft</text>
        <text x="103" y="114" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">claims &amp; posting ledger</text>

        <rect x="292" y="28" width="236" height="134" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.75" />
        <text x="410" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Clearinghouse Hub</text>
        <text x="410" y="84" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">TRANSLATE · EDIT · ROUTE</text>
        <text x="410" y="108" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontFamily="Public Sans, sans-serif">Outbound: Eligibility &amp; Claims</text>
        <text x="410" y="128" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontFamily="Public Sans, sans-serif">Inbound: Acks, Status &amp; ERA</text>
        <text x="410" y="148" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="Public Sans, sans-serif">Payer enrollment / EDI setup</text>

        <rect x="628" y="42" width="178" height="106" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="717" y="76" textAnchor="middle" fill="#0F766E" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Payer Gateways</text>
        <text x="717" y="98" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Medicare, Medicaid,</text>
        <text x="717" y="114" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Commercial &amp; MA plans</text>

        <line x1="194" y1="74" x2="290" y2="74" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
        <text x="242" y="66" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="700">Outbound EDI</text>
        <line x1="530" y1="74" x2="626" y2="74" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
        <text x="578" y="66" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="700">Route by ID</text>

        <line x1="626" y1="118" x2="530" y2="118" stroke="#3B82F6" strokeWidth="2" markerEnd={`url(#${diagram.id}-rev)`} />
        <text x="578" y="136" textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontWeight="700">Acks &amp; ERA</text>
        <line x1="290" y1="118" x2="194" y2="118" stroke="#3B82F6" strokeWidth="2" markerEnd={`url(#${diagram.id}-rev)`} />
        <text x="242" y="136" textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontWeight="700">Responses</text>

        <text x="410" y="196" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Direct payer connections and portals also exist. Supported transactions depend on payer capability, enrollment, and vendor setup.
        </text>
      </svg>
    </div>
  );
}

function AutomationRpaAiSpectrumSvg({ diagram }: { diagram: DiagramData }) {
  const tiers = [
    { label: 'Rule-Based', sub: 'Explicit if / then logic', ex: 'Deterministic claim edits', fill: '#EFF6FF', stroke: '#93C5FD', dark: false },
    { label: 'RPA / Bots', sub: 'Repeatable UI / file steps', ex: 'Portal status lookup*', fill: '#F0FDFA', stroke: '#5EEAD4', dark: false },
    { label: 'ML / NLP', sub: 'Statistical patterns', ex: 'Denial grouping & scoring', fill: '#FEFCE8', stroke: '#EAB308', dark: false },
    { label: 'Generative AI', sub: 'Synthesized drafts', ex: 'Draft summary for review', fill: '#0B1F3A', stroke: '#0F766E', dark: true },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 206" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[620px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {tiers.map((t, i) => {
          const x = 14 + i * 202;
          return (
            <g key={t.label}>
              <rect x={x} y={24} width={180} height={112} rx="8" fill={t.fill} stroke={t.stroke} strokeWidth="1.5" />
              <text x={x + 90} y={54} textAnchor="middle" fill={t.dark ? '#FFFFFF' : '#0B1F3A'} fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{t.label}</text>
              <text x={x + 90} y={76} textAnchor="middle" fill={t.dark ? '#CBD5E1' : '#475569'} fontSize="10.5" fontFamily="Public Sans, sans-serif">{t.sub}</text>
              <line x1={x + 22} y1={90} x2={x + 158} y2={90} stroke={t.dark ? '#334155' : '#CBD5E1'} />
              <text x={x + 90} y={114} textAnchor="middle" fill={t.dark ? '#5EEAD4' : '#0F766E'} fontSize="10" fontWeight="600" fontFamily="Public Sans, sans-serif">{t.ex}</text>
              {i < tiers.length - 1 && (
                <line x1={x + 182} y1={80} x2={x + 198} y2={80} stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <text x="410" y="164" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600" fontFamily="Public Sans, sans-serif">
          Increasing ambiguity → Increasing need for confidence checks, audit trails, and human review.
        </text>
        <text x="410" y="186" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="Public Sans, sans-serif">
          *Always follow payer terms of use, privacy rules, and API preference where available. AI never guarantees accuracy or approval.
        </text>
      </svg>
    </div>
  );
}

function IdpDocumentLifecycleSvg({ diagram }: { diagram: DiagramData }) {
  const steps = [
    { step: '1. Ingest', sub: 'Fax, scan, PDF, packet' },
    { step: '2. OCR / Parse', sub: 'Text & layout extraction' },
    { step: '3. Classify', sub: 'EOB, auth, referral, card' },
    { step: '4. Validate', sub: 'Confidence + business rules' },
    { step: '5. Route / Store', sub: 'Clean post or human QA' },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 840 190" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[640px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {steps.map((s, idx) => {
          const x = 12 + idx * 165;
          const qa = idx === 3;
          const end = idx === 4;
          return (
            <g key={s.step}>
              <rect x={x} y={24} width={144} height={92} rx="8" fill={end ? '#0B1F3A' : qa ? '#FEFCE8' : '#F0FDFA'} stroke={end ? '#0F766E' : qa ? '#EAB308' : '#5EEAD4'} strokeWidth="1.5" />
              <text x={x + 72} y={58} textAnchor="middle" fill={end ? '#FFFFFF' : '#0B1F3A'} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{s.step}</text>
              <text x={x + 72} y={82} textAnchor="middle" fill={end ? '#CBD5E1' : '#475569'} fontSize="10.5" fontFamily="Public Sans, sans-serif">{s.sub}</text>
              {idx < steps.length - 1 && (
                <line x1={x + 146} y1={70} x2={x + 162} y2={70} stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <rect x="220" y="132" width="400" height="32" rx="6" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.2" />
        <text x="420" y="152" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="600" fontFamily="Public Sans, sans-serif">
          Low confidence, poor scan quality, or mismatched IDs → Human Exception Queue
        </text>
      </svg>
    </div>
  );
}

function HitlAiDecisionWorkflowSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 220" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[620px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
          <marker id={`${diagram.id}-warn`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#B45309" />
          </marker>
        </defs>
        <rect x="14" y="64" width="160" height="80" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
        <text x="94" y="96" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Input Evidence</text>
        <text x="94" y="116" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Validated internal record</text>

        <line x1="174" y1="104" x2="206" y2="104" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="212" y="64" width="176" height="80" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="300" y="96" textAnchor="middle" fill="#0F766E" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">AI Suggestion</text>
        <text x="300" y="116" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Label, draft, or risk flag</text>

        <line x1="388" y1="104" x2="420" y2="104" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="426" y="54" width="168" height="100" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.75" />
        <text x="510" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Human Reviewer</text>
        <text x="510" y="109" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Public Sans, sans-serif">Checks source evidence,</text>
        <text x="510" y="125" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Public Sans, sans-serif">policy &amp; clinical context</text>

        <line x1="594" y1="84" x2="634" y2="56" stroke="#0F766E" strokeWidth="1.8" markerEnd={`url(#${diagram.id}-arr)`} />
        <rect x="640" y="22" width="166" height="64" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="723" y="49" textAnchor="middle" fill="#0F766E" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Approve &amp; Audit</text>
        <text x="723" y="68" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Log reviewer ID + action</text>

        <line x1="594" y1="124" x2="634" y2="152" stroke="#B45309" strokeWidth="1.8" markerEnd={`url(#${diagram.id}-warn)`} />
        <rect x="640" y="120" width="166" height="64" rx="8" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.5" />
        <text x="723" y="147" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Override / Escalate</text>
        <text x="723" y="166" textAnchor="middle" fill="#92400E" fontSize="10" fontFamily="Public Sans, sans-serif">Correct &amp; record feedback</text>

        <text x="410" y="206" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          High-impact coding, medical necessity, appeal, and submission decisions require qualified human oversight and documented accountability.
        </text>
      </svg>
    </div>
  );
}

function RcmAutomationGovernanceCycleSvg({ diagram }: { diagram: DiagramData }) {
  const nodes = [
    { step: '1. Assess Risk', desc: 'Use case, PHI & vendor QA', fill: '#EFF6FF', stroke: '#93C5FD', dark: false },
    { step: '2. Control & Test', desc: 'Rules, fallback & pilot QA', fill: '#F0FDFA', stroke: '#5EEAD4', dark: false },
    { step: '3. Monitor Drift', desc: 'Exceptions, overrides, bias', fill: '#FEFCE8', stroke: '#EAB308', dark: false },
    { step: '4. Audit & Adjust', desc: 'Retire, retrain or tighten', fill: '#0B1F3A', stroke: '#0F766E', dark: true },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 202" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[620px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {nodes.map((n, i) => {
          const x = 14 + i * 202;
          return (
            <g key={n.step}>
              <rect x={x} y={28} width={180} height={86} rx="8" fill={n.fill} stroke={n.stroke} strokeWidth="1.5" />
              <text x={x + 90} y={62} textAnchor="middle" fill={n.dark ? '#FFFFFF' : '#0B1F3A'} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{n.step}</text>
              <text x={x + 90} y={84} textAnchor="middle" fill={n.dark ? '#CBD5E1' : '#475569'} fontSize="10.5" fontFamily="Public Sans, sans-serif">{n.desc}</text>
              {i < nodes.length - 1 && (
                <line x1={x + 182} y1={71} x2={x + 198} y2={71} stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <path d="M710,114 L710,148 L104,148 L104,117" fill="none" stroke="#0F766E" strokeWidth="1.4" strokeDasharray="5,4" markerEnd={`url(#${diagram.id}-arr)`} />
        <text x="410" y="176" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Ongoing AI &amp; automation governance — maintain manual fallback plans and never treat initial pilot results as permanent.
        </text>
      </svg>
    </div>
  );
}

function SpecialtyWorkflowComparisonSvg({ diagram }: { diagram: DiagramData }) {
  const lanes = [
    { label: 'Primary Care', sub: 'High-vol visits · Preventive', note: 'Chronic care & referrals', fill: '#EFF6FF', stroke: '#93C5FD', dark: false },
    { label: 'Cardio / Ortho', sub: 'Imaging · Procedures · PA', note: 'Laterality & implants', fill: '#F0FDFA', stroke: '#5EEAD4', dark: false },
    { label: 'Behavioral Health', sub: 'Time-based · Privacy', note: 'Session & plan limits', fill: '#FEFCE8', stroke: '#EAB308', dark: false },
    { label: 'Oncology / Complex', sub: 'Multi-step · Infusions', note: 'Drugs, auth & protocols', fill: '#0B1F3A', stroke: '#0F766E', dark: true },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 206" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[620px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        {lanes.map((l, i) => {
          const x = 14 + i * 202;
          return (
            <g key={l.label}>
              <rect x={x} y={24} width={180} height={116} rx="8" fill={l.fill} stroke={l.stroke} strokeWidth="1.5" />
              <text x={x + 90} y={56} textAnchor="middle" fill={l.dark ? '#FFFFFF' : '#0B1F3A'} fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{l.label}</text>
              <text x={x + 90} y={80} textAnchor="middle" fill={l.dark ? '#CBD5E1' : '#475569'} fontSize="10.5" fontFamily="Public Sans, sans-serif">{l.sub}</text>
              <line x1={x + 22} y1={96} x2={x + 158} y2={96} stroke={l.dark ? '#334155' : '#CBD5E1'} />
              <text x={x + 90} y={118} textAnchor="middle" fill={l.dark ? '#5EEAD4' : '#0F766E'} fontSize="10" fontWeight="600" fontFamily="Public Sans, sans-serif">{l.note}</text>
            </g>
          );
        })}
        <text x="410" y="168" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600" fontFamily="Public Sans, sans-serif">
          Same core RCM stages — different documentation, authorization, charge capture, and denial-risk pressure points.
        </text>
        <text x="410" y="188" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="Public Sans, sans-serif">
          Educational US workflow comparison — verify current coding rules and payer requirements directly via official sources.
        </text>
      </svg>
    </div>
  );
}

function ProfessionalVsFacilityRelationshipSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 232" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[620px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        <rect x="290" y="18" width="240" height="60" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.5" />
        <text x="410" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Shared Patient Encounter</text>
        <text x="410" y="62" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontFamily="Public Sans, sans-serif">One hospital visit — two distinct components</text>

        <line x1="350" y1="78" x2="210" y2="108" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
        <line x1="470" y1="78" x2="610" y2="108" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="20" y="110" width="350" height="78" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
        <text x="195" y="138" textAnchor="middle" fill="#1E3A8A" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Professional Component (Physician / Clinician)</text>
        <text x="195" y="158" textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Clinical evaluation, procedure &amp; interpretation work</text>
        <text x="195" y="176" textAnchor="middle" fill="#1D4ED8" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">CMS-1500 CONCEPTUAL PATH</text>

        <rect x="450" y="110" width="350" height="78" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="625" y="138" textAnchor="middle" fill="#0F766E" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Facility Component (Hospital / Institutional)</text>
        <text x="625" y="158" textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="Public Sans, sans-serif">Room, nursing, equipment, supplies &amp; technical resources</text>
        <text x="625" y="176" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">UB-04 (CMS-1450) CONCEPTUAL PATH</text>

        <text x="410" y="214" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Both claims must reconcile on patient, dates, and service facts without duplicating services — exact billing structures vary by payer and setting.
        </text>
      </svg>
    </div>
  );
}

function Cms1500VsUb04ConceptualSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 218" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[620px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <rect x="18" y="22" width="372" height="154" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
        <text x="204" y="52" textAnchor="middle" fill="#1E3A8A" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">CMS-1500 (Professional Claim)</text>
        <line x1="42" y1="64" x2="366" y2="64" stroke="#BFDBFE" />
        <text x="42" y="88" fill="#0B1F3A" fontSize="11" fontFamily="Public Sans, sans-serif">• Used by physicians, NP/PA, therapists, suppliers</text>
        <text x="42" y="110" fill="#0B1F3A" fontSize="11" fontFamily="Public Sans, sans-serif">• Individual line-item services &amp; rendering clinician</text>
        <text x="42" y="132" fill="#0B1F3A" fontSize="11" fontFamily="Public Sans, sans-serif">• Place of service &amp; diagnosis linkage context</text>
        <text x="42" y="156" fill="#475569" fontSize="10" fontFamily="IBM Plex Mono, monospace">Maintained conceptually by NUCC (link-only)</text>

        <rect x="430" y="22" width="372" height="154" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="616" y="52" textAnchor="middle" fill="#0F766E" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">UB-04 / CMS-1450 (Institutional Claim)</text>
        <line x1="454" y1="64" x2="778" y2="64" stroke="#99F6E4" />
        <text x="454" y="88" fill="#0B1F3A" fontSize="11" fontFamily="Public Sans, sans-serif">• Used by hospitals, SNFs, ASCs (where required)</text>
        <text x="454" y="110" fill="#0B1F3A" fontSize="11" fontFamily="Public Sans, sans-serif">• Organized by revenue-center categories &amp; episode</text>
        <text x="454" y="132" fill="#0B1F3A" fontSize="11" fontFamily="Public Sans, sans-serif">• Inpatient/outpatient facility type &amp; stay dates</text>
        <text x="454" y="156" fill="#475569" fontSize="10" fontFamily="IBM Plex Mono, monospace">Maintained conceptually by NUBC (link-only)</text>

        <text x="410" y="200" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Conceptual US overview only — no copyrighted form artwork or proprietary field manuals reproduced.
        </text>
      </svg>
    </div>
  );
}

function InpatientVsOutpatientRcmSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 220" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[620px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        <text x="18" y="34" fill="#1E3A8A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">INPATIENT STAY (Admission-Based)</text>
        <rect x="18" y="44" width="174" height="54" rx="7" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.4" />
        <text x="105" y="75" textAnchor="middle" fill="#0B1F3A" fontSize="10.5" fontWeight="600">Admit Order &amp; Auth</text>
        <line x1="192" y1="71" x2="218" y2="71" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />
        <rect x="224" y="44" width="174" height="54" rx="7" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.4" />
        <text x="311" y="75" textAnchor="middle" fill="#0B1F3A" fontSize="10.5" fontWeight="600">Multi-Day Care &amp; CDI</text>
        <line x1="398" y1="71" x2="424" y2="71" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />
        <rect x="430" y="44" width="174" height="54" rx="7" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.4" />
        <text x="517" y="75" textAnchor="middle" fill="#0B1F3A" fontSize="10.5" fontWeight="600">Discharge &amp; Summary</text>
        <line x1="604" y1="71" x2="630" y2="71" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />
        <rect x="636" y="44" width="168" height="54" rx="7" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.4" />
        <text x="720" y="75" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">Grouped / Stay Claim</text>

        <text x="18" y="130" fill="#0F766E" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">OUTPATIENT VISIT (Same-Day / Ambulatory)</text>
        <rect x="18" y="140" width="174" height="54" rx="7" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.4" />
        <text x="105" y="171" textAnchor="middle" fill="#0B1F3A" fontSize="10.5" fontWeight="600">Schedule / ED Intake</text>
        <line x1="192" y1="167" x2="218" y2="167" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />
        <rect x="224" y="140" width="174" height="54" rx="7" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.4" />
        <text x="311" y="171" textAnchor="middle" fill="#0B1F3A" fontSize="10.5" fontWeight="600">Same-Day Encounter</text>
        <line x1="398" y1="167" x2="424" y2="167" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />
        <rect x="430" y="140" width="174" height="54" rx="7" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.4" />
        <text x="517" y="171" textAnchor="middle" fill="#0B1F3A" fontSize="10.5" fontWeight="600">Dept Charge Capture</text>
        <line x1="604" y1="167" x2="630" y2="167" stroke="#0F766E" strokeWidth="1.75" markerEnd={`url(#${diagram.id}-arr)`} />
        <rect x="636" y="140" width="168" height="54" rx="7" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.4" />
        <text x="720" y="171" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">Encounter-Level Claim</text>

        <text x="410" y="212" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="Public Sans, sans-serif">
          Conceptual US hospital flow — status determinations (inpatient vs. observation/outpatient) depend on clinical orders and verified payer rules.
        </text>
      </svg>
    </div>
  );
}

function TelehealthServiceToClaimSvg({ diagram }: { diagram: DiagramData }) {
  const steps = [
    { step: '01', title: 'Check Policy', sub: 'Effective date & plan' },
    { step: '02', title: 'Consent & Tech', sub: 'Modality & privacy' },
    { step: '03', title: 'Document Visit', sub: 'Locations, time/facts' },
    { step: '04', title: 'Verify Rules', sub: 'Current payer guidance' },
    { step: '05', title: 'Submit & Track', sub: 'Monitor edits/denials' },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 840 182" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[640px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {steps.map((s, idx) => {
          const x = 12 + idx * 165;
          const warn = idx === 0 || idx === 3;
          const dark = idx === 4;
          return (
            <g key={s.step}>
              <rect x={x} y={24} width={144} height={92} rx="8" fill={dark ? '#0B1F3A' : warn ? '#FEFCE8' : '#F0FDFA'} stroke={dark ? '#0F766E' : warn ? '#EAB308' : '#5EEAD4'} strokeWidth="1.5" />
              <text x={x + 12} y={48} fill={dark ? '#5EEAD4' : warn ? '#854D0E' : '#0F766E'} fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">STAGE {s.step}</text>
              <text x={x + 12} y={72} fill={dark ? '#FFFFFF' : '#0B1F3A'} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{s.title}</text>
              <text x={x + 12} y={94} fill={dark ? '#CBD5E1' : '#475569'} fontSize="10.5" fontFamily="Public Sans, sans-serif">{s.sub}</text>
              {idx < steps.length - 1 && (
                <line x1={x + 146} y1={70} x2={x + 162} y2={70} stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <text x="420" y="148" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="600" fontFamily="Public Sans, sans-serif">
          TIME-SENSITIVE POLICY AREA: Telehealth coverage, eligible modalities, and licensure rules vary by date, payer, and jurisdiction.
        </text>
      </svg>
    </div>
  );
}

function LabOrderResultBillingFlowSvg({ diagram }: { diagram: DiagramData }) {
  const steps = [
    { step: '1. Valid Order', sub: 'Clinician intent & dx' },
    { step: '2. Specimen', sub: 'Collection & chain' },
    { step: '3. Lab Testing', sub: 'In-house vs. ref lab' },
    { step: '4. Final Result', sub: 'Verified & posted' },
    { step: '5. Bill & Match', sub: 'Who performed test?' },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 840 182" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[640px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {steps.map((s, idx) => {
          const x = 12 + idx * 165;
          const dark = idx === 4;
          return (
            <g key={s.step}>
              <rect x={x} y={24} width={144} height={92} rx="8" fill={dark ? '#0B1F3A' : '#EFF6FF'} stroke={dark ? '#0F766E' : '#93C5FD'} strokeWidth="1.5" />
              <text x={x + 72} y={58} textAnchor="middle" fill={dark ? '#FFFFFF' : '#0B1F3A'} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{s.step}</text>
              <text x={x + 72} y={82} textAnchor="middle" fill={dark ? '#CBD5E1' : '#475569'} fontSize="10.5" fontFamily="Public Sans, sans-serif">{s.sub}</text>
              {idx < steps.length - 1 && (
                <line x1={x + 146} y1={70} x2={x + 162} y2="70" stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <text x="420" y="148" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="600" fontFamily="Public Sans, sans-serif">
          Reconcile completed lab tests against orders and performing lab entity — avoid billing unperformed or duplicate reference tests.
        </text>
      </svg>
    </div>
  );
}

function RadiologySurgicalRcmFlowSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 220" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[620px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <rect x="18" y="20" width="376" height="150" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
        <text x="206" y="48" textAnchor="middle" fill="#1E3A8A" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Radiology / Diagnostic Imaging</text>
        <line x1="40" y1="60" x2="372" y2="60" stroke="#BFDBFE" />
        <text x="40" y="84" fill="#0B1F3A" fontSize="10.5" fontFamily="Public Sans, sans-serif">1. Order + medical-necessity indication + PA check</text>
        <text x="40" y="106" fill="#0B1F3A" fontSize="10.5" fontFamily="Public Sans, sans-serif">2. Image acquisition (technical / equipment resource)</text>
        <text x="40" y="128" fill="#0B1F3A" fontSize="10.5" fontFamily="Public Sans, sans-serif">3. Radiologist signed report (interpretation work)</text>
        <text x="40" y="150" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">4. Match technical vs. professional owner cleanly</text>

        <rect x="426" y="20" width="376" height="150" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="614" y="48" textAnchor="middle" fill="#0F766E" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Surgical / Perioperative Pathway</text>
        <line x1="448" y1="60" x2="780" y2="60" stroke="#99F6E4" />
        <text x="448" y="84" fill="#0B1F3A" fontSize="10.5" fontFamily="Public Sans, sans-serif">1. Pre-op clearance, PA, surgeon &amp; facility booking</text>
        <text x="448" y="106" fill="#0B1F3A" fontSize="10.5" fontFamily="Public Sans, sans-serif">2. Intra-op OR log, implants, anesthesia, pathology</text>
        <text x="448" y="128" fill="#0B1F3A" fontSize="10.5" fontFamily="Public Sans, sans-serif">3. Signed operative report + post-op follow-up</text>
        <text x="448" y="150" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">4. Coordinate surgeon, anesthesia &amp; facility billing</text>

        <text x="410" y="198" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Conceptual US workflows — exact component splits, bundled rules, and payer policies must be verified against current official manuals.
        </text>
      </svg>
    </div>
  );
}

function AncillaryServiceIntegrationMapSvg({ diagram }: { diagram: DiagramData }) {
  const spokes = [
    { label: 'Telehealth', x: 20, y: 20 },
    { label: 'Laboratory', x: 20, y: 112 },
    { label: 'Imaging', x: 630, y: 20 },
    { label: 'Therapy & Rehab', x: 630, y: 112 },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 218" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[620px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <line x1="190" y1="54" x2="290" y2="95" stroke="#0F766E" strokeWidth="1.6" />
        <line x1="190" y1="146" x2="290" y2="112" stroke="#0F766E" strokeWidth="1.6" />
        <line x1="630" y1="54" x2="530" y2="95" stroke="#0F766E" strokeWidth="1.6" />
        <line x1="630" y1="146" x2="530" y2="112" stroke="#0F766E" strokeWidth="1.6" />

        {spokes.map((s) => (
          <g key={s.label}>
            <rect x={s.x} y={s.y} width={170} height="68" rx="8" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="1.5" />
            <text x={s.x + 85} y={s.y + 39} textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{s.label}</text>
          </g>
        ))}

        <rect x="290" y="52" width="240" height="104" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.75" />
        <text x="410" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Core RCM Quality Hub</text>
        <text x="410" y="110" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontFamily="Public Sans, sans-serif">Valid Orders · Active Auth ·</text>
        <text x="410" y="128" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Public Sans, sans-serif">Signed Reports · Reconciliation</text>

        <text x="410" y="200" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Consistent handoffs across clinical, ancillary, and billing teams prevent orphaned orders, missing results, and duplicate charges.
        </text>
      </svg>
    </div>
  );
}

function IntlHealthcareFinancingComparisonSvg({ diagram }: { diagram: DiagramData }) {
  const models = [
    { title: 'Tax-Funded (Public)', sub: 'General taxation pools', ex: 'e.g., UK NHS, Canada', fill: '#EFF6FF', stroke: '#93C5FD', dark: false },
    { title: 'Social Health Insurance', sub: 'Payroll/mandated funds', ex: 'e.g., multi-fund Europe', fill: '#F0FDFA', stroke: '#5EEAD4', dark: false },
    { title: 'Mixed Public & Private', sub: 'Public core + private', ex: 'e.g., Australia, UAE', fill: '#FEFCE8', stroke: '#FCD34D', dark: false },
    { title: 'Direct / Multi-Payer', sub: 'Private plans + OOP', ex: 'e.g., US / mixed LMIC', fill: '#0B1F3A', stroke: '#0F766E', dark: true },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 205" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[620px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        {models.map((m, i) => {
          const x = 14 + i * 202;
          return (
            <g key={m.title}>
              <rect x={x} y={24} width={184} height={114} rx="8" fill={m.fill} stroke={m.stroke} strokeWidth="1.5" />
              <text x={x + 92} y={58} textAnchor="middle" fill={m.dark ? '#FFFFFF' : '#0B1F3A'} fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{m.title}</text>
              <text x={x + 92} y={82} textAnchor="middle" fill={m.dark ? '#CBD5E1' : '#475569'} fontSize="10.2" fontFamily="Public Sans, sans-serif">{m.sub}</text>
              <text x={x + 92} y={108} textAnchor="middle" fill={m.dark ? '#5EEAD4' : '#0F766E'} fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">{m.ex}</text>
            </g>
          );
        })}
        <text x="410" y="170" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Conceptual financing overview — real national systems combine elements and differ in rules, benefits, and administration.
        </text>
      </svg>
    </div>
  );
}

function PublicVsPrivateFinancingSvg({ diagram }: { diagram: DiagramData }) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 210" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[620px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        <rect x="16" y="20" width="210" height="72" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
        <text x="121" y="48" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Public Funding Sources</text>
        <text x="121" y="68" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Taxes · Social contributions</text>

        <rect x="16" y="114" width="210" height="72" rx="8" fill="#FEFCE8" stroke="#FCD34D" strokeWidth="1.5" />
        <text x="121" y="142" textAnchor="middle" fill="#854D0E" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Private &amp; Direct Sources</text>
        <text x="121" y="162" textAnchor="middle" fill="#713F12" fontSize="10" fontFamily="Public Sans, sans-serif">Commercial plans · Patient OOP</text>

        <line x1="226" y1="56" x2="294" y2="90" stroke="#0F766E" strokeWidth="1.6" markerEnd={`url(#${diagram.id}-arr)`} />
        <line x1="226" y1="150" x2="294" y2="116" stroke="#0F766E" strokeWidth="1.6" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="300" y="54" width="220" height="98" rx="8" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.5" />
        <text x="410" y="88" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">POOLING &amp; PURCHASING</text>
        <text x="410" y="110" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Health Authority / Payer</text>
        <text x="410" y="130" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">Budgets, contracts, or claims</text>

        <line x1="520" y1="103" x2="582" y2="103" stroke="#0F766E" strokeWidth="1.8" markerEnd={`url(#${diagram.id}-arr)`} />

        <rect x="588" y="42" width="216" height="122" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.5" />
        <text x="696" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Care Providers</text>
        <text x="696" y="98" textAnchor="middle" fill="#CBD5E1" fontSize="10.2" fontFamily="Public Sans, sans-serif">Hospitals, clinics, labs</text>
        <text x="696" y="118" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontFamily="Public Sans, sans-serif">Global budget · Capitation</text>
        <text x="696" y="136" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontFamily="Public Sans, sans-serif">Case payment · Fee-for-service</text>
      </svg>
    </div>
  );
}

function IntlHealthcareAdminComparisonSvg({ diagram }: { diagram: DiagramData }) {
  const cols = [
    { name: 'UK (NHS)', line1: 'Tax-funded public', line2: 'Trusts & commissioning', line3: 'Not US CMS-1500' },
    { name: 'Canada', line1: 'Provincial/Territorial', line2: 'Public core + supp.', line3: 'Region-specific plans' },
    { name: 'Australia', line1: 'Medicare + private', line2: 'Dual public/private', line3: 'Verify MBS/local rules' },
    { name: 'Pakistan', line1: 'Public + private mix', line2: 'High OOP + programs', line3: 'Province/facility varies' },
    { name: 'GCC / UAE', line1: 'Emirate/national rules', line2: 'Insurer + regulator', line3: 'Verify local portal' },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 205" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[660px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        {cols.map((c, i) => {
          const x = 12 + i * 160;
          return (
            <g key={c.name}>
              <rect x={x} y={20} width={150} height={118} rx="8" fill={i % 2 === 0 ? '#F0FDFA' : '#EFF6FF'} stroke={i % 2 === 0 ? '#5EEAD4' : '#93C5FD'} strokeWidth="1.4" />
              <text x={x + 75} y={48} textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{c.name}</text>
              <line x1={x + 16} y1={58} x2={x + 134} y2={58} stroke="#CBD5E1" strokeWidth="1" />
              <text x={x + 75} y={78} textAnchor="middle" fill="#334155" fontSize="9.8" fontFamily="Public Sans, sans-serif">{c.line1}</text>
              <text x={x + 75} y={96} textAnchor="middle" fill="#475569" fontSize="9.6" fontFamily="Public Sans, sans-serif">{c.line2}</text>
              <text x={x + 75} y={118} textAnchor="middle" fill="#0F766E" fontSize="9.2" fontWeight="700" fontFamily="IBM Plex Mono, monospace">{c.line3}</text>
            </g>
          );
        })}
        <rect x="12" y="154" width="790" height="32" rx="6" fill="#0B1F3A" />
        <text x="407" y="174" textAnchor="middle" fill="#5EEAD4" fontSize="10.5" fontWeight="600" fontFamily="Public Sans, sans-serif">
          Educational overview only — do NOT apply US CPT, ICD-10-CM, HCPCS, CMS, or HIPAA rules outside their jurisdiction.
        </text>
      </svg>
    </div>
  );
}

function GlobalRcmCareerPathwaySvg({ diagram }: { diagram: DiagramData }) {
  const tiers = [
    { tier: 'Stage 1', role: 'Entry-Level', items: 'Patient Access · Posting', fill: '#EFF6FF', stroke: '#93C5FD', dark: false },
    { tier: 'Stage 2', role: 'Operations Specialist', items: 'Claims · AR · Denials', fill: '#F0FDFA', stroke: '#5EEAD4', dark: false },
    { tier: 'Stage 3', role: 'QA, Coding & Analyst', items: 'Audits · KPIs · Coding', fill: '#FEFCE8', stroke: '#FCD34D', dark: false },
    { tier: 'Stage 4', role: 'Leadership & Advisory', items: 'Manager · Director · Consult', fill: '#0B1F3A', stroke: '#0F766E', dark: true },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 198" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[620px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {tiers.map((t, i) => {
          const x = 14 + i * 202;
          return (
            <g key={t.tier}>
              <rect x={x} y={24} width={182} height={104} rx="8" fill={t.fill} stroke={t.stroke} strokeWidth="1.5" />
              <text x={x + 91} y={48} textAnchor="middle" fill={t.dark ? '#5EEAD4' : '#0F766E'} fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">{t.tier}</text>
              <text x={x + 91} y={74} textAnchor="middle" fill={t.dark ? '#FFFFFF' : '#0B1F3A'} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{t.role}</text>
              <text x={x + 91} y={98} textAnchor="middle" fill={t.dark ? '#CBD5E1' : '#475569'} fontSize="10" fontFamily="Public Sans, sans-serif">{t.items}</text>
              {i < tiers.length - 1 && (
                <line x1={x + 182} y1={76} x2={x + 198} y2={76} stroke="#0F766E" strokeWidth="2" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <text x="410" y="164" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="Public Sans, sans-serif">
          Illustrative progression — actual career paths vary by country, employer, training, ethics, and verified credentials. No salary or hiring guarantees.
        </text>
      </svg>
    </div>
  );
}

function RcmDepartmentOrgStructureSvg({ diagram }: { diagram: DiagramData }) {
  const pillars = [
    { name: 'Front-End Access', sub: 'Scheduling · Reg · Auth' },
    { name: 'Mid-Cycle Integrity', sub: 'CDI · Coding · Charge QA' },
    { name: 'Back-End Revenue', sub: 'Posting · AR · Denials' },
    { name: 'Analytics & IT/Gov', sub: 'KPIs · Systems · Audit' },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 220" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[620px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <rect x="260" y="16" width="300" height="54" rx="8" fill="#0B1F3A" stroke="#0F766E" strokeWidth="1.6" />
        <text x="410" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">VP / Director of Revenue Cycle</text>
        <text x="410" y="57" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontFamily="Public Sans, sans-serif">Strategy · Governance · Cross-Functional Alignment</text>

        <line x1="410" y1="70" x2="410" y2="96" stroke="#0F766E" strokeWidth="1.6" />
        <line x1="106" y1="96" x2="714" y2="96" stroke="#0F766E" strokeWidth="1.6" />

        {pillars.map((p, i) => {
          const x = 16 + i * 202;
          return (
            <g key={p.name}>
              <line x1={x + 90} y1={96} x2={x + 90} y2={116} stroke="#0F766E" strokeWidth="1.6" />
              <rect x={x} y={116} width={180} height={68} rx="8" fill={i % 2 === 0 ? '#F0FDFA' : '#EFF6FF'} stroke={i % 2 === 0 ? '#5EEAD4' : '#93C5FD'} strokeWidth="1.4" />
              <text x={x + 90} y={145} textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{p.name}</text>
              <text x={x + 90} y={165} textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">{p.sub}</text>
            </g>
          );
        })}
        <text x="410" y="206" textAnchor="middle" fill="#64748B" fontSize="10.2" fontFamily="Public Sans, sans-serif">
          Conceptual operating model — centralized, decentralized, or hybrid structures depend on organization size and payer mix.
        </text>
      </svg>
    </div>
  );
}

function RcmLeadershipDashboardConceptSvg({ diagram }: { diagram: DiagramData }) {
  const tiles = [
    { label: 'Claim Quality', desc: 'Clean claim & reject rate', note: 'Illustrative Metric' },
    { label: 'Receivables Trend', desc: 'Aging buckets & follow-up', note: 'Illustrative Metric' },
    { label: 'Denial Drivers', desc: 'Root causes & preventability', note: 'Illustrative Metric' },
    { label: 'Cash & Posting', desc: 'Reconciliation & lag days', note: 'Illustrative Metric' },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 210" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[620px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <rect x="14" y="14" width="792" height="162" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="14" y="14" width="792" height="32" rx="10" fill="#0B1F3A" />
        <text x="34" y="34" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Executive RCM Performance View — Conceptual Layout (No Industry Benchmarks Shown)</text>

        {tiles.map((t, i) => {
          const x = 30 + i * 194;
          return (
            <g key={t.label}>
              <rect x={x} y="62" width="178" height="96" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.25" />
              <text x={x + 14} y="86" fill="#0F766E" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">{t.note}</text>
              <text x={x + 14} y="112" fill="#0B1F3A" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{t.label}</text>
              <text x={x + 14} y="134" fill="#475569" fontSize="10" fontFamily="Public Sans, sans-serif">{t.desc}</text>
            </g>
          );
        })}
        <text x="410" y="196" textAnchor="middle" fill="#64748B" fontSize="10.2" fontFamily="Public Sans, sans-serif">
          Leaders pair every metric with explicit definitions, data sources, time period, exclusions, and owner actions—never naked numbers.
        </text>
      </svg>
    </div>
  );
}

function RcmTransformationLifecycleSvg({ diagram }: { diagram: DiagramData }) {
  const phases = [
    { step: '1. Assess', desc: 'Baseline data & risks' },
    { step: '2. Design', desc: 'Future-state & SOPs' },
    { step: '3. Pilot', desc: 'Controlled test & QA' },
    { step: '4. Adopt', desc: 'Training & change mgmt' },
    { step: '5. Sustain', desc: 'Governance & audits' },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 202" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[650px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>
        {phases.map((p, i) => {
          const x = 14 + i * 160;
          const dark = i === 4;
          return (
            <g key={p.step}>
              <rect x={x} y={32} width={144} height={86} rx="8" fill={dark ? '#0B1F3A' : i % 2 === 0 ? '#F0FDFA' : '#EFF6FF'} stroke={dark ? '#0F766E' : i % 2 === 0 ? '#5EEAD4' : '#93C5FD'} strokeWidth="1.5" />
              <text x={x + 72} y={66} textAnchor="middle" fill={dark ? '#FFFFFF' : '#0B1F3A'} fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{p.step}</text>
              <text x={x + 72} y={88} textAnchor="middle" fill={dark ? '#CBD5E1' : '#475569'} fontSize="9.8" fontFamily="Public Sans, sans-serif">{p.desc}</text>
              {i < phases.length - 1 && (
                <line x1={x + 144} y1={75} x2={x + 157} y2={75} stroke="#0F766E" strokeWidth="1.8" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <path d="M726,118 L726,148 L86,148 L86,120" fill="none" stroke="#0F766E" strokeWidth="1.4" strokeDasharray="5,4" markerEnd={`url(#${diagram.id}-arr)`} />
        <text x="410" y="176" textAnchor="middle" fill="#64748B" fontSize="10.2" fontFamily="Public Sans, sans-serif">
          Continuous transformation loop — monitor adoption, staff workload, quality, and compliance after every milestone.
        </text>
      </svg>
    </div>
  );
}

function RcmConsultingWorkflowSvg({ diagram }: { diagram: DiagramData }) {
  const steps = [
    { num: '01', name: 'Discovery', sub: 'Scope & interviews' },
    { num: '02', name: 'Process Map', sub: 'Current-state flow' },
    { num: '03', name: 'Gap Analysis', sub: 'Controls & bottlenecks' },
    { num: '04', name: 'Recommend', sub: 'Options & business case' },
    { num: '05', name: 'Implement', sub: 'Phased execution' },
    { num: '06', name: 'Evaluate', sub: 'Verify & hand over' },
  ];
  return (
    <div className="w-full overflow-x-auto pb-1">
      <svg viewBox="0 0 820 198" role="img" aria-labelledby={`${diagram.id}-title ${diagram.id}-desc`} className="w-full min-w-[660px] h-auto block">
        <title id={`${diagram.id}-title`}>{diagram.title}</title>
        <desc id={`${diagram.id}-desc`}>{diagram.accessibleSummary}</desc>
        <defs>
          <marker id={`${diagram.id}-arr`} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#0F766E" />
          </marker>
        </defs>
        {steps.map((s, i) => {
          const x = 12 + i * 134;
          const dark = i === 5;
          return (
            <g key={s.num}>
              <rect x={x} y={30} width={120} height={92} rx="8" fill={dark ? '#0B1F3A' : i % 2 === 0 ? '#EFF6FF' : '#F0FDFA'} stroke={dark ? '#0F766E' : i % 2 === 0 ? '#93C5FD' : '#5EEAD4'} strokeWidth="1.4" />
              <text x={x + 60} y={54} textAnchor="middle" fill={dark ? '#5EEAD4' : '#0F766E'} fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">{s.num}</text>
              <text x={x + 60} y={78} textAnchor="middle" fill={dark ? '#FFFFFF' : '#0B1F3A'} fontSize="11.2" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{s.name}</text>
              <text x={x + 60} y={99} textAnchor="middle" fill={dark ? '#CBD5E1' : '#475569'} fontSize="9.2" fontFamily="Public Sans, sans-serif">{s.sub}</text>
              {i < steps.length - 1 && (
                <line x1={x + 120} y1={76} x2={x + 131} y2={76} stroke="#0F766E" strokeWidth="1.6" markerEnd={`url(#${diagram.id}-arr)`} />
              )}
            </g>
          );
        })}
        <text x="410" y="160" textAnchor="middle" fill="#64748B" fontSize="10.2" fontFamily="Public Sans, sans-serif">
          Educational advisory framework — not legal, accounting, tax, or formal professional consulting advice. No guaranteed ROI claims.
        </text>
      </svg>
    </div>
  );
}

export function LessonDiagram({ diagram }: { diagram: DiagramData }) {
  return (
    <figure className="my-6 rounded-lg border border-[#E2E8F0] bg-white p-4 sm:p-6">
      <figcaption className="mb-4">
        <p className="text-sm font-semibold text-[#0B1F3A]">{diagram.title}</p>
        <p className="mt-1 text-xs text-[#64748B]">{diagram.description}</p>
      </figcaption>
      {diagram.kind === 'claim-flow' && <ClaimFlowSvg diagram={diagram} />}
      {diagram.kind === 'billing-vs-coding' && <BillingVsCodingSvg diagram={diagram} />}
      {diagram.kind === 'rcm-lifecycle' && <RcmLifecycleSvg diagram={diagram} />}
      {diagram.kind === 'payer-decision-tree' && <PayerDecisionTreeSvg diagram={diagram} />}
      {diagram.kind === 'cost-share-comparison' && <CostShareComparisonSvg diagram={diagram} />}
      {diagram.kind === 'body-organization-levels' && <BodyOrganizationLevelsSvg diagram={diagram} />}
      {diagram.kind === 'anatomical-planes-directions' && <AnatomicalPlanesDirectionsSvg diagram={diagram} />}
      {diagram.kind === 'charge-capture-to-entry' && <ChargeCaptureToEntrySvg diagram={diagram} />}
      {diagram.kind === 'documentation-to-claim' && <DocumentationToClaimSvg diagram={diagram} />}
      {diagram.kind === 'professional-vs-institutional-claim' && <ProfessionalVsInstitutionalSvg diagram={diagram} />}
      {diagram.kind === 'clearinghouse-routing-flow' && <ClearinghouseRoutingSvg diagram={diagram} />}
      {diagram.kind === 'claim-scrubbing-correction-lifecycle' && <ClaimScrubbingCorrectionSvg diagram={diagram} />}
      {diagram.kind === 'edi-acknowledgement-lifecycle' && <EdiAcknowledgementSvg diagram={diagram} />}
      {diagram.kind === 'payment-posting-lifecycle' && <PaymentPostingLifecycleSvg diagram={diagram} />}
      {diagram.kind === 'eob-vs-era-comparison' && <EobVsEraComparisonSvg diagram={diagram} />}
      {diagram.kind === 'payment-reconciliation-workflow' && <PaymentReconciliationSvg diagram={diagram} />}
      {diagram.kind === 'ar-aging-followup-workflow' && <ArAgingFollowupSvg diagram={diagram} />}
      {diagram.kind === 'denial-investigation-lifecycle' && <DenialInvestigationSvg diagram={diagram} />}
      {diagram.kind === 'appeal-reconsideration-workflow' && <AppealReconsiderationSvg diagram={diagram} />}
      {diagram.kind === 'prior-auth-workflow' && <PriorAuthWorkflowSvg diagram={diagram} />}
      {diagram.kind === 'credentialing-enrollment-lifecycle' && <CredentialingEnrollmentSvg diagram={diagram} />}
      {diagram.kind === 'us-payer-landscape-comparison' && <UsPayerLandscapeSvg diagram={diagram} />}
      {diagram.kind === 'specialty-payer-pathway' && <SpecialtyPayerPathwaySvg diagram={diagram} />}
      {diagram.kind === 'hipaa-cia-safeguards' && <HipaaCiaSafeguardsSvg diagram={diagram} />}
      {diagram.kind === 'privacy-incident-vs-breach' && <PrivacyIncidentVsBreachSvg diagram={diagram} />}
      {diagram.kind === 'fwa-intent-spectrum' && <FwaIntentSpectrumSvg diagram={diagram} />}
      {diagram.kind === 'audit-qa-remediation-loop' && <AuditQaRemediationSvg diagram={diagram} />}
      {diagram.kind === 'rcm-ops-workflow-map' && <RcmOpsWorkflowMapSvg diagram={diagram} />}
      {diagram.kind === 'handoff-workqueue-lifecycle' && <HandoffWorkqueueLifecycleSvg diagram={diagram} />}
      {diagram.kind === 'kpi-data-source-map' && <KpiDataSourceMapSvg diagram={diagram} />}
      {diagram.kind === 'ar-aging-distribution-chart' && <ArAgingDistributionSvg diagram={diagram} />}
      {diagram.kind === 'denial-trend-rca-loop' && <DenialTrendRcaLoopSvg diagram={diagram} />}
      {diagram.kind === 'management-dashboard-decision-cycle' && <ManagementDashboardCycleSvg diagram={diagram} />}
      {diagram.kind === 'ehr-pm-billing-ecosystem' && <EhrPmBillingEcosystemSvg diagram={diagram} />}
      {diagram.kind === 'encounter-to-claim-data-flow' && <EncounterToClaimDataFlowSvg diagram={diagram} />}
      {diagram.kind === 'clearinghouse-payer-connectivity' && <ClearinghousePayerConnectivitySvg diagram={diagram} />}
      {diagram.kind === 'automation-rpa-ai-spectrum' && <AutomationRpaAiSpectrumSvg diagram={diagram} />}
      {diagram.kind === 'idp-document-lifecycle' && <IdpDocumentLifecycleSvg diagram={diagram} />}
      {diagram.kind === 'hitl-ai-decision-workflow' && <HitlAiDecisionWorkflowSvg diagram={diagram} />}
      {diagram.kind === 'rcm-automation-governance-cycle' && <RcmAutomationGovernanceCycleSvg diagram={diagram} />}
      {diagram.kind === 'specialty-workflow-comparison' && <SpecialtyWorkflowComparisonSvg diagram={diagram} />}
      {diagram.kind === 'professional-vs-facility-relationship' && <ProfessionalVsFacilityRelationshipSvg diagram={diagram} />}
      {diagram.kind === 'cms1500-vs-ub04-conceptual' && <Cms1500VsUb04ConceptualSvg diagram={diagram} />}
      {diagram.kind === 'inpatient-vs-outpatient-rcm' && <InpatientVsOutpatientRcmSvg diagram={diagram} />}
      {diagram.kind === 'telehealth-service-to-claim' && <TelehealthServiceToClaimSvg diagram={diagram} />}
      {diagram.kind === 'lab-order-result-billing-flow' && <LabOrderResultBillingFlowSvg diagram={diagram} />}
      {diagram.kind === 'radiology-surgical-rcm-flow' && <RadiologySurgicalRcmFlowSvg diagram={diagram} />}
      {diagram.kind === 'ancillary-service-integration-map' && <AncillaryServiceIntegrationMapSvg diagram={diagram} />}
      {diagram.kind === 'intl-healthcare-financing-comparison' && <IntlHealthcareFinancingComparisonSvg diagram={diagram} />}
      {diagram.kind === 'public-vs-private-financing' && <PublicVsPrivateFinancingSvg diagram={diagram} />}
      {diagram.kind === 'intl-healthcare-admin-comparison' && <IntlHealthcareAdminComparisonSvg diagram={diagram} />}
      {diagram.kind === 'global-rcm-career-pathway' && <GlobalRcmCareerPathwaySvg diagram={diagram} />}
      {diagram.kind === 'rcm-department-org-structure' && <RcmDepartmentOrgStructureSvg diagram={diagram} />}
      {diagram.kind === 'rcm-leadership-dashboard-concept' && <RcmLeadershipDashboardConceptSvg diagram={diagram} />}
      {diagram.kind === 'rcm-transformation-lifecycle' && <RcmTransformationLifecycleSvg diagram={diagram} />}
      {diagram.kind === 'rcm-consulting-workflow' && <RcmConsultingWorkflowSvg diagram={diagram} />}
      <p className="mt-4 border-t border-[#F1F5F9] pt-3 text-[11px] text-[#64748B] leading-relaxed">
        {diagram.caption}
      </p>
    </figure>
  );
}
