import type { SimulationScenario } from '../../types/trainingLab';

/**
 * Curriculum Batch 8 (Prompt 18) — 3 original fictional US Training Lab simulations
 * covering RCM Work Queue Prioritization, KPI Calculation & Interpretation,
 * and Denial & AR Performance Investigation across existing categories (keeps LAB_CATEGORIES === 21).
 */
export const SIMULATIONS_BATCH_8: SimulationScenario[] = [
  {
    id: 'sim-25-work-queue-prioritization',
    slug: 'rcm-work-queue-prioritization-triage',
    number: '25',
    title: 'RCM Work Queue Prioritization, Blocked Holds & Handoff Review',
    categoryId: 'cat-ar-mgmt',
    difficulty: 'Intermediate',
    estimatedMinutes: 12,
    summary:
      'Review fictional work queue records, prioritize urgent and systemic items using documented business rules, separate overdue/blocked holds cleanly, and construct a structured handoff.',
    introContext:
      'You are leading morning queue triage at fictional Harborview Outpatient Group (US). Four queued items compete for limited morning analyst hours.',
    instructions: [
      'Rank queued tasks using documented deadline, systemic-impact, age, and value rules.',
      'Spot blocked accounts waiting on external prerequisites.',
      'Choose the clean handoff note containing all four required context elements.',
    ],
    learningObjectives: [
      'Prioritize RCM work queues systematically instead of working alphabetically or randomly.',
      'Separate actionable work from blocked external holds with re-check dates.',
      'Document complete cross-team handoffs with owner, reason, prior checks, and follow-up date.',
    ],
    prerequisites: ['ule-105', 'ule-106', 'ule-107', 'ule-108'],
    workflowDiagram: 'ar-followup-workflow',
    fictionalRecord: {
      title: 'Fictional Morning Work Queue Snapshot — Harborview Group (US)',
      disclaimer:
        'Educational simulation ONLY. Fictional records and balances; zero real payer deadlines or PHI.',
      table: {
        caption: 'Active Queue Backlog (4 Items)',
        headers: ['ID', 'Description', 'Balance / Scope', 'Status / Blocker'],
        rows: [
          ['WQ-101', 'Systemic scrubber bug blocking batch release', '25 draft claims ($11,200)', 'Ready — Fixable in PM table'],
          ['WQ-102', 'Claim nearing verified payer appeal window', '$2,100', 'Ready — Docs already complete'],
          ['WQ-103', 'Draft visit awaiting clinician signature', '$680', 'Blocked — Pending clinic note'],
          ['WQ-104', 'Routine claim submitted 12 days ago', '$110', 'Current — Within normal turn'],
        ],
      },
    },
    steps: [
      {
        id: 's25-rank',
        title: 'Prioritize Work Queue Records',
        skill: 'sequence',
        points: 35,
        hint: 'Address systemic multi-claim blockers and imminent verified deadline risks before routine current items.',
        task: {
          kind: 'workflow-order',
          instruction: 'Arrange the four fictional work queue records in logical operational priority order (highest urgency first).',
          steps: [
            { id: 'w1', label: 'WQ-101 / WQ-102: Systemic 25-claim edit blocker ($11,200) — fix once to unblock whole batch' },
            { id: 'w2', label: 'WQ-102: $2,100 claim nearing verified payer deadline (docs already ready)' },
            { id: 'w3', label: 'WQ-103: $680 draft blocked on unsigned note — route to Pending Clinician with SLA date' },
            { id: 'w4', label: 'WQ-104: $110 routine current claim aged 12 days — keep on standard monitoring' },
          ],
          correctOrder: ['w1', 'w2', 'w3', 'w4'],
          explanation: 'High-leverage systemic fixes and verified deadline risks come first; blocked holds are tracked cleanly in pending status; routine current claims wait for standard cadence.',
        },
      },
      {
        id: 's25-blocked',
        title: 'Identify Overdue & Blocked Work Handling',
        skill: 'decision-making',
        points: 35,
        hint: 'Do not keep unworkable blocked claims clogging the active billing queue with zero owner.',
        task: {
          kind: 'single-choice',
          instruction: 'How should WQ-103 ($680 draft blocked awaiting clinician signature) be handled during triage?',
          options: [
            { id: 'b', label: 'Place in a dedicated Pending Clinician Hold queue with clear reason, clinic owner, and scheduled re-check date' },
            { id: 'f', label: 'Submit the claim immediately without the required signed note' },
            { id: 'd', label: 'Write off $680 immediately so the queue looks cleaner' },
            { id: 'x', label: 'Ignore it with no owner until next quarter' },
          ],
          correctOptionId: 'b',
          explanation: 'Dedicated hold tracking keeps actionable queues clear without losing visibility or compliance integrity.',
        },
      },
      {
        id: 's25-handoff',
        title: 'Select a Clean Departmental Handoff',
        skill: 'accuracy',
        points: 30,
        hint: 'Include Reason + Completed Checks + Next Action/Owner + Follow-Up Date.',
        task: {
          kind: 'single-choice',
          instruction: 'Which handoff note best transfers WQ-103 cleanly to the clinic documentation contact?',
          options: [
            { id: 'c', label: '"Hold: unsigned visit note DOS 05/03. Eligibility & PA verified active. Assigned: Clinic Lead for signature. Re-check: 3 business days."' },
            { id: 'w', label: '"Fix please."' },
            { id: 'e', label: 'Forwarding an unlabeled screenshot in personal chat.' },
            { id: 'u', label: '"Sent somewhere — maybe coding will check."' },
          ],
          correctOptionId: 'c',
          explanation: 'Structured four-part handoffs eliminate ping-pong delays and duplicate checks.',
        },
      },
    ],
    linkedLessonIds: ['ule-105', 'ule-106', 'ule-107', 'ule-108'],
    linkedGlossaryIds: ['term-work-queue', 'term-task-prioritization', 'term-departmental-handoff', 'term-sla-target'],
    skillsCovered: ['sequence', 'decision-making', 'accuracy'],
    dataNotice:
      'Educational simulation using 100% fictional queue records. Zero real patient data or universal SLA guarantees.',
  },
  {
    id: 'sim-26-kpi-calculation-interpretation',
    slug: 'rcm-kpi-calculation-and-interpretation',
    number: '26',
    title: 'RCM KPI Calculation, Basis Check & Misleading-Metric Detection',
    categoryId: 'cat-rcm-analysis',
    difficulty: 'Intermediate',
    estimatedMinutes: 13,
    summary:
      'Calculate Net Collection Rate and Days in AR from a fictional dataset, spot mismatched Gross vs. Net denominators, and identify data-quality caveats before presenting results.',
    introContext:
      'You are reviewing a fictional monthly financial packet for Cedar Ridge Outpatient Clinic (US). Leadership asks you to verify two KPI calculations and catch any misleading interpretations.',
    instructions: [
      'Calculate Net Collection Rate (%) using the exact matched denominator.',
      'Calculate Days in AR using consistent Gross/Gross figures.',
      'Identify every misleading analytical mistake in the draft commentary.',
    ],
    learningObjectives: [
      'Compute Net Collection Rate and Days in AR accurately from fictional numbers.',
      'Verify matching Gross/Gross or Net/Net numerator and denominator bases.',
      'Recognize small-sample noise, credit-balance distortion, and non-benchmark caveats.',
    ],
    prerequisites: ['ule-112', 'ule-113', 'ule-114', 'ule-115'],
    workflowDiagram: 'payment-lifecycle',
    fictionalRecord: {
      title: 'Fictional Monthly Financial Dataset — Cedar Ridge Clinic (US)',
      disclaimer:
        'Educational simulation ONLY. Simple fictional math — NOT industry benchmarks or real clinic financials.',
      table: {
        caption: 'Input Values (90-Day Lookback for Daily Charges)',
        headers: ['Metric Input', 'Fictional Value'],
        rows: [
          ['Gross Charges (Cohort)', '$150,000'],
          ['Contractual Adjustments (Cohort)', '$50,000'],
          ['Payments Collected (Cohort)', '$95,000'],
          ['Total Ending Gross AR', '$180,000'],
          ['Total 90-Day Gross Charges (for DAR)', '$450,000 ($5,000/day)'],
        ],
      },
    },
    steps: [
      {
        id: 's26-ncr',
        title: 'Calculate Fictional Net Collection Rate (%)',
        skill: 'accuracy',
        points: 35,
        hint: 'Expected collectible = Gross Charges ($150,000) − Contractual Adjustments ($50,000).',
        task: {
          kind: 'numeric-calc',
          instruction: 'Compute the fictional Net Collection Rate (%) as a whole number.',
          prompt: '$95,000 collected ÷ ($150,000 gross − $50,000 contractuals) × 100 = ?',
          expectedValue: 95,
          tolerance: 0.1,
          formulaHint: 'NCR (%) = Payments Collected ÷ (Gross Charges − Contractual Adjustments) × 100',
          explanation: '$95,000 ÷ $100,000 × 100 = 95.0% (fictional educational calculation—NOT a universal benchmark).',
        },
      },
      {
        id: 's26-dar',
        title: 'Calculate Fictional Days in AR (Gross/Gross)',
        skill: 'accuracy',
        points: 35,
        hint: 'Divide Ending Gross AR ($180,000) by Average Daily Gross Charges ($5,000/day).',
        task: {
          kind: 'numeric-calc',
          instruction: 'Compute Days in AR using the consistent Gross/Gross dataset.',
          prompt: '$180,000 Gross AR ÷ ($450,000 ÷ 90 days) = ?',
          expectedValue: 36,
          tolerance: 0.1,
          formulaHint: 'Days in AR = Total AR ÷ (Period Charges ÷ Days in Period)',
          explanation: '$450,000 ÷ 90 = $5,000/day; $180,000 ÷ $5,000 = 36.0 Days in AR (fictional only).',
        },
      },
      {
        id: 's26-caveats',
        title: 'Detect Misleading KPI Interpretations',
        skill: 'missing-info',
        points: 30,
        hint: 'Select EVERY flawed claim that violates analytical hygiene.',
        task: {
          kind: 'multi-select',
          instruction: 'Which statements in the draft analyst commentary are MISLEADING or analytically invalid?',
          options: [
            { id: 'm1', label: '"Putting Gross AR over Net Daily Charges gives an even cleaner Days in AR ratio."' },
            { id: 'm2', label: '"1 denial out of 1 claim for Payer Z proves a catastrophic 100% systemic crisis."' },
            { id: 'm3', label: '"Raising list prices dropped GCR, proving our billing staff stopped collecting."' },
            { id: 'm4', label: '"Always disclose numerator, denominator, basis, exclusions, and period on every KPI card."' },
          ],
          correctOptionIds: ['m1', 'm2', 'm3'],
          explanation: 'Mixing Gross/Net bases, reacting to n=1 denominators, and misreading GCR pricing effects all distort conclusions.',
        },
      },
    ],
    linkedLessonIds: ['ule-112', 'ule-113', 'ule-114', 'ule-115'],
    linkedGlossaryIds: [
      'term-net-collection-rate',
      'term-gross-collection-rate',
      'term-days-in-ar',
      'term-clean-claim-rate',
      'term-kpi-dashboard',
    ],
    skillsCovered: ['accuracy', 'missing-info'],
    dataNotice:
      'Educational simulation using strictly fictional math. ZERO invented industry benchmarks or guaranteed financial outcomes.',
  },
  {
    id: 'sim-27-denial-ar-performance-investigation',
    slug: 'denial-and-ar-performance-investigation',
    number: '27',
    title: 'Denial Trend, AR Variance & Data-Driven Action Investigation',
    categoryId: 'cat-denials',
    difficulty: 'Advanced',
    estimatedMinutes: 12,
    summary:
      'Investigate a fictional spike in commercial denials and aged AR, separate verified evidence from tempting assumptions, avoid false underpayment alerts, and choose measurable corrective actions.',
    introContext:
      'You are supporting Revenue Integrity at fictional Pinecrest Multi-Site Group (US). Leadership noticed group denial rate stayed flat at 6.5% while overall AR 91+ day dollars crept up.',
    instructions: [
      'Segment the flat group average to isolate the true source clinic.',
      'Check a suspected contract underpayment using total allowed math.',
      'Distinguish verified facts from assumptions and recommend measurable action.',
    ],
    learningObjectives: [
      'Use segmentation to uncover site-level anomalies hidden inside blended averages.',
      'Avoid misclassifying patient deductible cost-share as payer underpayment.',
      'Separate correlation from causation and tie corrective actions to re-measured metrics.',
    ],
    prerequisites: ['ule-116', 'ule-117', 'ule-118', 'ule-119'],
    workflowDiagram: 'denial-workflow',
    fictionalRecord: {
      title: 'Fictional Multi-Site Performance Brief — Pinecrest Group (US)',
      disclaimer:
        'Educational simulation ONLY. Fictional sites, figures, and trends — zero real provider data or CARC codes.',
      table: {
        caption: 'Segmented Clinic Summary',
        headers: ['Clinic / Check', 'Observed Data'],
        rows: [
          ['Clinics A, B & C', 'Average denial rate = 4.0% (stable 3-month trend)'],
          ['Clinic D (New Site)', 'Denial rate = 14.0% (spiked right after site opened)'],
          ['Sample Payer Claim Check', 'Contract allowed = $120 | Payer paid = $90 | Patient deductible = $30'],
          ['Open Hypothesis', '"Two new clinicians must have caused all Clinic D denials" (unverified!)'],
        ],
      },
    },
    steps: [
      {
        id: 's27-seg',
        title: 'Diagnose Blended-Average Blind Spot',
        skill: 'operational-concepts',
        points: 35,
        hint: 'Check which site is pulling the 91+ day AR and denial load upward.',
        task: {
          kind: 'single-choice',
          instruction: 'Why did the overall group denial rate look stable even though Clinic D spiked to 14.0%?',
          options: [
            { id: 's', label: 'A blended group average can mask severe localized problems at one smaller or newer site until segmented' },
            { id: 'i', label: 'Clinic D denials do not count mathematically' },
            { id: 'p', label: 'Stable averages guarantee every clinic has zero problems' },
            { id: 'h', label: 'Denials disappear when averaged across four sites' },
          ],
          correctOptionId: 's',
          explanation: 'Always segment KPIs by clinic, payer, provider, and reason before declaring performance healthy.',
        },
      },
      {
        id: 's27-underpay',
        title: 'Verify Suspected Underpayment',
        skill: 'accuracy',
        points: 35,
        hint: 'Add payer payment + verified patient deductible before comparing to contracted allowed.',
        task: {
          kind: 'single-choice',
          instruction: 'Contract allowed = $120, Payer paid = $90, ERA assigns $30 to patient deductible. Is this an underpayment?',
          options: [
            { id: 'n', label: 'No — total allowed ($90 + $30 = $120) matches the contract accurately' },
            { id: 'y', label: 'Yes — dispute $30 with the insurer immediately as a short payment' },
            { id: 'w', label: 'Write off $30 silently as bad debt' },
            { id: 'c', label: 'Ignore deductibles when reviewing remittances' },
          ],
          correctOptionId: 'n',
          explanation: 'Accurate deductible cost-share shifts responsibility to the patient—it is NOT an insurer underpayment.',
        },
      },
      {
        id: 's27-action',
        title: 'Separate Evidence from Assumption & Act',
        skill: 'decision-making',
        points: 30,
        hint: 'Never punish or retrain clinicians solely on correlation before checking actual claim records.',
        task: {
          kind: 'single-choice',
          instruction: 'What is the safest next step regarding the hypothesis that "two new clinicians caused all Clinic D denials"?',
          options: [
            { id: 'e', label: 'Audit Clinic D’s actual denied claims by reason, payer, and enrollment status first—then assign owner-tracked fixes and re-measure next cohort' },
            { id: 'b', label: 'Reprimand both new clinicians immediately based on timing alone' },
            { id: 'f', label: 'Promise leadership guaranteed 99% recovery next week' },
            { id: 'd', label: 'Remove Clinic D from future monthly dashboards' },
          ],
          correctOptionId: 'e',
          explanation: 'Correlation does not prove causation. Record-level evidence reveals whether enrollment, intake, or payer setup drove the spike.',
        },
      },
    ],
    linkedLessonIds: ['ule-116', 'ule-117', 'ule-118', 'ule-119'],
    linkedGlossaryIds: [
      'term-denial-rate',
      'term-underpayment-rate',
      'term-variance-analysis',
      'term-kpi-dashboard',
      'term-root-cause-analysis',
    ],
    skillsCovered: ['operational-concepts', 'accuracy', 'decision-making'],
    dataNotice:
      'Educational simulation using 100% fictional multi-site figures. Zero real financial metrics, CARC codes, or PHI.',
  },
];
