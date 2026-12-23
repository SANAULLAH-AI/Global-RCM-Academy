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
      <p className="mt-4 border-t border-[#F1F5F9] pt-3 text-[11px] text-[#64748B] leading-relaxed">
        {diagram.caption}
      </p>
    </figure>
  );
}
