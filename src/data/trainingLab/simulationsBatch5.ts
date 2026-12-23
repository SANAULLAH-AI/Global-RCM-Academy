import type { SimulationScenario } from '../../types/trainingLab';

/**
 * Curriculum Batch 5 (Prompt 15) — 3 complementary fictional US Training Lab simulations.
 * Complements sim-06-payment-posting, sim-07-denial-management, and sim-08-ar-follow-up
 * without duplicating existing IDs or scenarios. Zero real PHI or fabricated CARC/RARC codes.
 */
export const SIMULATIONS_BATCH_5: SimulationScenario[] = [
  {
    id: 'sim-16-eob-era-reconciliation',
    slug: 'eob-era-unapplied-cash-reconciliation',
    number: '16',
    title: 'EOB vs. ERA Posting, Unapplied Cash & Deposit Reconciliation',
    categoryId: 'cat-eob-era',
    difficulty: 'Intermediate',
    estimatedMinutes: 11,
    summary:
      'Practice matching remittances to fictional claims, reading a simplified educational EOB, comparing EOB vs. ERA, classifying adjustments, parking unapplied cash, and balancing bank deposits.',
    introContext:
      'You are closing the afternoon remittance batch at fictional Oakridge Outpatient Clinic (US). Complements sim-06-payment-posting by focusing on EOB vs. ERA distinction, unapplied cash holds, and variance balancing.',
    instructions: [
      'Inspect the simplified fictional EOB and deposit snapshot.',
      'Confirm whether the EOB is a bill and match adjustments accurately.',
      'Route the unmatched EFT deposit safely.',
      'Calculate the exact reconciliation variance in dollars.',
    ],
    learningObjectives: [
      'Distinguish EOB statements from machine-readable ERA (835) files.',
      'Separate cash payments, contractual adjustments, and verified patient responsibility.',
      'Reconcile expected bank deposits against posted claim totals and unapplied cash.',
    ],
    prerequisites: ['ule-056', 'ule-057', 'ule-058', 'ule-059', 'ule-060'],
    workflowDiagram: 'payment-lifecycle',
    fictionalRecord: {
      title: 'Fictional Deposit & Simplified EOB Summary — Oakridge Clinic (US)',
      disclaimer:
        'Educational simulation ONLY. Fictional amounts and zero real payer remittance documents or official CARC/RARC codes.',
      table: {
        caption: 'Afternoon Batch Reconciliation Snapshot',
        headers: ['Item', 'Description', 'Amount'],
        rows: [
          ['Bank EFT Deposit', 'Cleared payer deposit total (Trace #T-901)', '$3,250.00'],
          ['Posted Claim Payments', '12 matched claims posted accurately', '$2,900.00'],
          ['Unmatched Check/EFT', 'Missing remit notice — claim ID unclear', 'Pending research'],
          ['Sample EOB Line', 'Billed $220 · Allowed $140 · Plan Paid $112 · Pt. Resp. $28', 'Contractual Adj.: $80'],
        ],
      },
    },
    steps: [
      {
        id: 's16-eob',
        title: 'EOB vs. ERA & Patient Notice Check',
        skill: 'operational-concepts',
        points: 25,
        hint: 'An EOB explains adjudication for humans and is NOT itself a bill; an ERA is machine-readable.',
        task: {
          kind: 'single-choice',
          instruction: 'Which statement accurately describes the sample EOB compared with an ERA (835)?',
          options: [
            { id: 'a', label: 'The EOB is an explanatory statement (not itself a bill); an ERA is a standardized machine-readable file supporting automated posting' },
            { id: 'b', label: 'The EOB requires the patient to mail money directly to the insurer immediately' },
            { id: 'c', label: 'ERA files only exist on carbon-copy paper' },
            { id: 'd', label: 'The $80 contractual adjustment should be billed to the patient' },
          ],
          correctOptionId: 'a',
          explanation: 'EOBs explain adjudication to humans (not a bill); ERAs carry structured electronic remittance data for PM auto-posting.',
        },
      },
      {
        id: 's16-unapp',
        title: 'Handle Unmatched Payment Safely',
        skill: 'decision-making',
        points: 25,
        hint: 'Never apply mystery funds onto a random account or hide them in adjustments.',
        task: {
          kind: 'single-choice',
          instruction: 'How should the unmatched payment with missing remit notice be recorded today?',
          options: [
            { id: 'u', label: 'Park it in the Unapplied Cash queue and request/retrieve the missing remittance before matching' },
            { id: 'rand', label: 'Post it to whichever patient has the oldest balance' },
            { id: 'wo', label: 'Record it as a contractual write-off' },
            { id: 'del', label: 'Exclude it from the deposit reconciliation report' },
          ],
          correctOptionId: 'u',
          explanation: 'Unapplied Cash keeps bank totals reconciled while protecting patient/claim ledger accuracy.',
        },
      },
      {
        id: 's16-adj',
        title: 'Verify Posted Adjustments (No Balance Billing)',
        skill: 'accuracy',
        points: 25,
        hint: 'Only verified patient responsibility moves to patient statements.',
        task: {
          kind: 'multi-select',
          instruction: 'Select every TRUE posting action for the sample line (Billed $220, Allowed $140, Plan Paid $112, Contractual Adj. $80, Pt. Resp. $28).',
          options: [
            { id: 'p', label: 'Post $112.00 as payer cash payment' },
            { id: 'c', label: 'Post $80.00 as contractual adjustment (not patient-billable)' },
            { id: 'pt', label: 'Transfer $28.00 to verified patient responsibility' },
            { id: 'err', label: 'Bill the patient $108.00 ($80 + $28)' },
          ],
          correctOptionIds: ['p', 'c', 'pt'],
          explanation: 'In-network contractual write-offs ($80) are never billed to the patient; $112 + $80 + $28 = $220 billed.',
        },
      },
      {
        id: 's16-var',
        title: 'Calculate Unapplied Cash Variance',
        skill: 'decision-making',
        points: 25,
        hint: 'Bank EFT Deposit − Posted Claim Payments = Unexplained / Unapplied Variance.',
        task: {
          kind: 'numeric-calc',
          instruction: 'Compute the dollar amount that must be tracked in Unapplied Cash so the deposit reconciles to $0 variance.',
          prompt: 'Bank EFT deposit: $3,250.00. Matched posted payments: $2,900.00. Enter the unapplied cash amount in dollars.',
          unitPrefix: '$',
          expectedValue: 350,
          tolerance: 0.01,
          formulaHint: '$3,250 − $2,900 = ?',
          explanation: '$3,250 − $2,900 = $350.00 must be tracked in Unapplied Cash and researched.',
        },
      },
    ],
    linkedLessonIds: ['ule-056', 'ule-057', 'ule-058', 'ule-059', 'ule-060'],
    linkedGlossaryIds: ['term-payment-posting', 'term-eob', 'term-era', 'term-unapplied-cash', 'term-payment-reconciliation', 'term-contractual-adjustment'],
    skillsCovered: ['operational-concepts', 'decision-making', 'accuracy'],
    dataNotice: 'Educational simulation using fictional US numbers only; no live bank or payer links.',
  },
  {
    id: 'sim-17-ar-aging-call-doc',
    slug: 'ar-aging-queue-payer-call-documentation',
    number: '17',
    title: 'AR Aging Prioritization, Follow-Up Planning & Payer Call Documentation',
    categoryId: 'cat-payer-comm',
    difficulty: 'Intermediate',
    estimatedMinutes: 10,
    summary:
      'Practice triaging a fictional AR aging queue, choosing pre-call checks, and writing objective HIPAA-aligned payer call notes with full audit identifiers.',
    introContext:
      'You are opening Monday morning’s payer AR workqueue at fictional Lakeside Medical (US). Complements sim-08-ar-follow-up with deeper payer call prep and note quality evaluation.',
    instructions: [
      'Rank which claim requires urgent attention first.',
      'Select proper pre-call HIPAA/status preparation items.',
      'Choose the strongest objective audit-ready AR follow-up note.',
    ],
    learningObjectives: [
      'Prioritize AR workqueues by deadline risk, dollar value, and aging bucket.',
      'Prepare structured claim identifiers before contacting a US payer.',
      'Document objective, complete AR follow-up notes with zero extraneous PHI.',
    ],
    prerequisites: ['ule-061', 'ule-062', 'ule-063', 'ule-064', 'ule-065', 'ule-066'],
    workflowDiagram: 'ar-followup-workflow',
    fictionalRecord: {
      title: 'Fictional Payer AR Queue — Lakeside Medical (US)',
      disclaimer:
        'Educational fictional dataset ONLY — zero real patient data or universal payer filing deadlines.',
      table: {
        caption: 'Three Sample Open Claims',
        headers: ['Claim Ref', 'Aging Bucket', 'Balance', 'Current Note'],
        rows: [
          ['AR-501', '0–30 Days', '$180', 'Submitted electronically 10 days ago; ack accepted'],
          ['AR-502', '91–120+ Days', '$3,100', 'Payer status shows "Pended awaiting referral"; no follow-up since Day 45'],
          ['AR-503', '31–60 Days', '$240', 'ERA arrived yesterday; awaiting normal posting'],
        ],
      },
    },
    steps: [
      {
        id: 's17-prio',
        title: 'Prioritize the Highest-Risk Account',
        skill: 'decision-making',
        points: 35,
        hint: 'High dollar value + oldest overdue bucket + stalled action = urgent top priority.',
        task: {
          kind: 'single-choice',
          instruction: 'Which claim MUST be worked FIRST today?',
          options: [
            { id: '502', label: 'AR-502 ($3,100 · 91–120+ Days · Pended awaiting referral)' },
            { id: '501', label: 'AR-501 ($180 · 0–30 Days · Accepted 10 days ago)' },
            { id: '503', label: 'AR-503 ($240 · 31–60 Days · ERA ready for posting)' },
            { id: 'none', label: 'Wait until next quarter to review any of them' },
          ],
          correctOptionId: '502',
          explanation: 'AR-502 carries the highest dollar value, sits in 91–120+ days, and requires active document action.',
        },
      },
      {
        id: 's17-prep',
        title: 'Select Pre-Call Preparation Checklist Items',
        skill: 'accuracy',
        points: 30,
        hint: 'Check internal systems and prepare claim identifiers while honoring minimum-necessary PHI.',
        task: {
          kind: 'multi-select',
          instruction: 'Select every item appropriate to prepare or check BEFORE calling the payer on AR-502.',
          options: [
            { id: 'int', label: 'Confirm no unposted payment or unapplied cash exists internally' },
            { id: 'id', label: 'Ready Billing NPI, fictional patient name/DOB, member ID, DOS, billed charge, and claim ID' },
            { id: 'portal', label: 'Check the payer portal / 276–277 status first' },
            { id: 'extra', label: 'Gather unrelated lifetime family charts to read aloud on the phone' },
          ],
          correctOptionIds: ['int', 'id', 'portal'],
          explanation: 'Check internal records and portals first, prepare key identifiers, and limit PHI to minimum necessary.',
        },
      },
      {
        id: 's17-note',
        title: 'Choose the Audit-Ready Call Note',
        skill: 'operational-concepts',
        points: 35,
        hint: 'Strong notes include Date, Channel, Rep ID, Claim ID, Status, Ref #, Action, and Next Date.',
        task: {
          kind: 'single-choice',
          instruction: 'Which AR follow-up note BEST meets professional audit-trail standards?',
          options: [
            { id: 'good', label: '"12/23 Call w/ Demo Plan (Rep ID 218, Ref #C-9041). Clm AR-502 pended for referral. Uploaded referral PDF conf #U-778. F/U 01/06."' },
            { id: 'vague', label: '"Called insurance. Still stuck. Will check later."' },
            { id: 'emo', label: '"Rep was unhelpful and slow, super frustrating!"' },
            { id: 'blank', label: '(Leave note blank and clear reminder)' },
          ],
          correctOptionId: 'good',
          explanation: 'Objective notes with reference IDs, confirmation proof, and next review dates preserve clear accountability.',
        },
      },
    ],
    linkedLessonIds: ['ule-061', 'ule-062', 'ule-063', 'ule-064', 'ule-065', 'ule-066'],
    linkedGlossaryIds: ['term-ar', 'term-ar-aging', 'term-aging-bucket', 'term-ar-follow-up', 'term-payer-communication', 'term-claim-status'],
    skillsCovered: ['decision-making', 'accuracy', 'operational-concepts'],
    dataNotice: 'Educational simulation using fictional US accounts; zero real PHI.',
  },
  {
    id: 'sim-18-denial-root-cause-appeals',
    slug: 'denial-root-cause-carc-rarc-appeals',
    number: '18',
    title: 'Denial Root-Cause Analysis, CARC/RARC Context & Appeal Routing',
    categoryId: 'cat-appeals',
    difficulty: 'Advanced',
    estimatedMinutes: 12,
    summary:
      'Practice interpreting fictional remittance adjustment explanations without fabricating official CARC/RARC codes, routing appeals vs. reconsiderations, and flagging recurring denial patterns.',
    introContext:
      'You are reviewing a fictional cluster of adjudicated denials inside an outpatient clinic denial queue (US). Complements sim-07-denial-management with CARC/RARC conceptual lookup discipline and appeal/analytics judgment.',
    instructions: [
      'Avoid guessing actions from a single isolated adjustment code label.',
      'Select the appropriate resolution path (corrected claim vs. reconsideration/appeal vs. coding review).',
      'Spot the recurring upstream root-cause pattern for denial prevention.',
    ],
    learningObjectives: [
      'Apply full Group Code + CARC + RARC + official X12 lookup discipline.',
      'Distinguish corrected claims from reconsiderations and formal appeals.',
      'Identify repeat denial patterns to prevent future rework honestly.',
    ],
    prerequisites: ['ule-067', 'ule-068', 'ule-069', 'ule-070', 'ule-071'],
    workflowDiagram: 'denial-workflow',
    fictionalRecord: {
      title: 'Fictional Denial Cluster Summary (Zero Real CARC/RARC Code Numbers)',
      disclaimer:
        'Educational placeholder remittance descriptions ONLY — NO fabricated official X12 CARC/RARC code numbers, real payer policies, or appeal deadline guarantees.',
      table: {
        caption: 'Recurring Fictional Adjudicated Denials (Last 30 Days)',
        headers: ['Case Ref', 'Placeholder Remit Description', 'Chart Evidence Check', 'Repeat Count'],
        rows: [
          ['DN-201', '"Authorization missing/invalid" (conceptual)', 'Clinic holds valid active auth — auth # omitted on claim', '14 claims (same clinic desk)'],
          ['DN-202', '"Clinical necessity clarification requested" (conceptual)', 'Signed progress note incomplete regarding symptoms', '2 claims'],
          ['DN-203', '"Duplicate service previously paid" (conceptual)', 'Matches paid ERA from prior week exactly', '1 claim'],
        ],
      },
    },
    steps: [
      {
        id: 's18-carc',
        title: 'Remittance Code Lookup Discipline',
        skill: 'operational-concepts',
        points: 25,
        hint: 'Read Group Code + CARC + RARC together and verify current wording from X12.',
        task: {
          kind: 'single-choice',
          instruction: 'What is the safest way to interpret an unfamiliar remittance adjustment code combination?',
          options: [
            { id: 'x12', label: 'Read Group Code + CARC + RARC together, check claim history, and verify current official wording via X12 code lists' },
            { id: 'guess', label: 'Guess from a 5-year-old sticky note on a desk' },
            { id: 'wo', label: 'Write off every unfamiliar code immediately as uncollectible' },
            { id: 'app', label: 'Send a formal legal threat letter on every denial automatically' },
          ],
          correctOptionId: 'x12',
          explanation: 'Full remittance context paired with current official X12 definitions prevents misrouted appeals and improper write-offs.',
        },
      },
      {
        id: 's18-dn201',
        title: 'Spot Root Cause & Prevention for DN-201 Cluster',
        skill: 'decision-making',
        points: 25,
        hint: '14 identical missing-auth omissions from ONE clinic desk signal a repeatable upstream fix.',
        task: {
          kind: 'single-choice',
          instruction: 'What combined action BEST addresses DN-201 (14 claims where valid auth existed but was omitted from the claim)?',
          options: [
            { id: 'fix', label: 'Follow payer instructions to resolve valid claims AND add an upstream pre-bill auth-number check/training at that clinic desk' },
            { id: 'hide', label: 'Reclassify all 14 denials into generic contractual adjustments so metrics look clean' },
            { id: 'del', label: 'Delete the EHR authorization field' },
            { id: 'wait', label: 'Ignore the repeat pattern and fix them individually forever' },
          ],
          correctOptionId: 'fix',
          explanation: 'Resolving existing valid claims while eliminating the upstream omission root cause prevents future repeat denials.',
        },
      },
      {
        id: 's18-order',
        title: 'Order the Appeal / Reconsideration Workflow',
        skill: 'sequence',
        points: 25,
        hint: 'Investigate & confirm payer rules first; retain proof and track determination last.',
        task: {
          kind: 'workflow-order',
          instruction: 'Sequence the compliant dispute workflow for a verified, supported denial.',
          steps: [
            { id: 'track', label: 'Save submission proof, track payer review window, and post/escalate determination' },
            { id: 'inv', label: 'Verify original claim accuracy, documentation support, and payer-specific review rules/deadlines' },
            { id: 'build', label: 'Assemble concise packet with minimum-necessary signed records and clear reference IDs' },
            { id: 'sub', label: 'Submit reconsideration or formal appeal through the payer’s approved channel' },
          ],
          correctOrder: ['inv', 'build', 'sub', 'track'],
          explanation: 'Evidence and payer-rule verification precede packet building, approved submission, and determination tracking.',
        },
      },
      {
        id: 's18-dn203',
        title: 'Handle Confirmed Duplicate Denial (DN-203)',
        skill: 'accuracy',
        points: 25,
        hint: 'Never appeal a genuine duplicate that was already paid properly.',
        task: {
          kind: 'single-choice',
          instruction: 'Investigation confirms DN-203 truly duplicates a claim already paid accurately last week. What is the correct resolution?',
          options: [
            { id: 'close', label: 'Document the matching paid ERA reference and close/adjust the duplicate appropriately—do NOT appeal' },
            { id: 'appeal', label: 'Submit a formal appeal demanding double payment' },
            { id: 'pt', label: 'Bill the patient for the duplicate claim' },
            { id: 'resend', label: 'Resubmit it under a different date of service' },
          ],
          correctOptionId: 'close',
          explanation: 'Confirmed true duplicates should be documented against the paid ERA and adjusted cleanly—never appealed or balance-billed.',
        },
      },
    ],
    linkedLessonIds: ['ule-067', 'ule-068', 'ule-069', 'ule-070', 'ule-071'],
    linkedGlossaryIds: ['term-denial', 'term-carc', 'term-rarc', 'term-reconsideration', 'term-appeal', 'term-denial-prevention'],
    skillsCovered: ['operational-concepts', 'decision-making', 'sequence', 'accuracy'],
    dataNotice: 'Educational simulation using fictional US records; zero real CARC/RARC codes or payer policies.',
  },
];
