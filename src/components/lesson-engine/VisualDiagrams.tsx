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
      <p className="mt-4 border-t border-[#F1F5F9] pt-3 text-[11px] text-[#64748B] leading-relaxed">
        {diagram.caption}
      </p>
    </figure>
  );
}
