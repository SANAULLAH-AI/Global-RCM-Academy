import type { SimulationScenario } from '../../types/trainingLab';

/**
 * Curriculum Batch 4 (Prompt 14) — 3 complementary fictional US Training Lab simulations.
 * Complements existing sim-04-charge-entry and sim-05-claim-preparation without duplication.
 * Zero real PHI, zero real payer fee schedules, zero copyrighted form artwork.
 */
export const SIMULATIONS_BATCH_4: SimulationScenario[] = [
  {
    id: 'sim-13-charge-capture-fee-schedule',
    slug: 'charge-capture-validation-fee-schedule',
    number: '13',
    title: 'Charge Capture Completeness & Fee Schedule vs. Allowed Amount',
    categoryId: 'cat-charge-entry',
    difficulty: 'Beginner',
    estimatedMinutes: 10,
    summary:
      'Practice daily schedule-to-charge completeness reconciliation, catch charge-entry validation defects, and calculate an illustrative contractual adjustment separating billed charges from allowed amounts.',
    introContext:
      'You are closing the daily charge-capture log at a fictional US outpatient clinic (Cedar Valley Care). Complements Charge Entry Encounter Review (sim-04) by focusing on missing-charge audits and illustrative fee-schedule math.',
    instructions: [
      'Inspect the fictional daily clinic reconciliation snapshot.',
      'Flag every completeness or charge-entry validation defect.',
      'Confirm which pricing source defines the maximum plan-recognized amount.',
      'Compute the illustrative contractual adjustment using fictional numbers.',
    ],
    learningObjectives: [
      'Reconcile completed appointments against captured charges to catch missing or duplicate entries.',
      'Identify charge-entry validation errors before claims leave billing.',
      'Distinguish provider fee-schedule billed charges from payer allowed amounts.',
    ],
    prerequisites: ['ule-040', 'ule-041', 'ule-042'],
    workflowDiagram: 'claim-lifecycle',
    fictionalRecord: {
      title: 'Fictional Daily Charge-Capture Log — Cedar Valley Clinic (US)',
      disclaimer:
        'Illustrative educational exercise ONLY. Contains zero real patient identifiers and zero real payer fee schedules or reimbursement rates.',
      table: {
        caption: 'End-of-Day Encounter Reconciliation Snapshot',
        headers: ['Encounter Ref', 'Appointment Status', 'Captured Charge Status', 'Entry Note'],
        rows: [
          ['ENC-8101', 'Completed — Signed Note', '1 charge queued', 'POS, DOS, units match note'],
          ['ENC-8102', 'Completed — Signed Note', '0 charges captured', 'Missing charge — not reconciled'],
          ['ENC-8103', 'No-Show (not seen)', '1 office visit queued', 'Service not delivered!'],
          ['ENC-8104', 'Completed — Signed Note', '2 identical visits queued', 'Duplicate interface trigger'],
        ],
      },
    },
    steps: [
      {
        id: 's13-defects',
        title: 'Flag Charge-Capture & Entry Defects',
        skill: 'accuracy',
        points: 35,
        hint: 'Check which encounters violate completeness, delivery, or duplicate-billing controls.',
        task: {
          kind: 'checklist-defects',
          instruction: 'Select EVERY item below that represents a defect requiring hold/correction before releasing charges.',
          options: [
            { id: 'ok1', label: 'ENC-8101: Signed note matches 1 queued charge, POS, DOS, and units', isDefect: false, detail: 'Complete and accurately captured.' },
            { id: 'miss', label: 'ENC-8102: Completed visit with signed note has 0 charges captured', isDefect: true, detail: 'Missing charge — schedule-to-charge gap requires review.' },
            { id: 'noshow', label: 'ENC-8103: Patient no-show has an office visit charge queued', isDefect: true, detail: 'Never bill a service that was not actually furnished.' },
            { id: 'dup', label: 'ENC-8104: Two identical visit charges posted by interface', isDefect: true, detail: 'Duplicate charge must be resolved before claim generation.' },
          ],
        },
      },
      {
        id: 's13-pricing',
        title: 'Fee Schedule vs. Allowed Amount Concept',
        skill: 'operational-concepts',
        points: 30,
        hint: 'A contracted payer pays based on its own allowed amount—not automatically the provider’s gross billed charge.',
        task: {
          kind: 'single-choice',
          instruction: 'Which statement accurately describes billed charges versus allowed amounts in a contracted US plan?',
          options: [
            { id: 'a', label: 'Billed charges come from the provider fee schedule/CDM; allowed amounts represent the maximum the health plan recognizes under contract' },
            { id: 'b', label: 'Billed charges always equal the final insurance payment check' },
            { id: 'c', label: 'Hospitals are prohibited from maintaining a Charge Description Master' },
            { id: 'd', label: 'Allowed amounts are chosen randomly by front-desk receptionists' },
          ],
          correctOptionId: 'a',
          explanation: 'Providers submit standard billed charges; participating plans adjudicate against their contracted or published allowed amounts.',
        },
      },
      {
        id: 's13-calc',
        title: 'Illustrative Contractual Adjustment Math',
        skill: 'decision-making',
        points: 35,
        hint: 'Contractual adjustment = Billed Charge − Allowed Amount (fictional classroom example only).',
        task: {
          kind: 'numeric-calc',
          instruction: 'Compute the illustrative contractual write-off for a participating (in-network) claim.',
          prompt: 'Fictional billed charge: $190. Illustrative payer allowed amount: $115. Enter the contractual adjustment in dollars.',
          unitPrefix: '$',
          expectedValue: 75,
          tolerance: 0.01,
          formulaHint: '$190 − $115 = ?',
          explanation: '$190 − $115 = $75 contractual adjustment (strictly fictional educational math; not a real reimbursement rate).',
        },
      },
    ],
    linkedLessonIds: ['ule-040', 'ule-041', 'ule-042'],
    linkedGlossaryIds: ['term-charge-capture', 'term-charge-entry', 'term-fee-schedule', 'term-charge-master', 'term-allowed-amount'],
    skillsCovered: ['accuracy', 'operational-concepts', 'decision-making'],
    dataNotice: 'Educational simulation using fictional US records and illustrative numbers only.',
  },
  {
    id: 'sim-14-claim-selection-clearinghouse-edi',
    slug: 'claim-selection-clearinghouse-edi-acks',
    number: '14',
    title: 'Claim Format Selection, Clearinghouse Routing & EDI Acknowledgements',
    categoryId: 'cat-clearinghouse',
    difficulty: 'Intermediate',
    estimatedMinutes: 11,
    summary:
      'Practice choosing Professional vs. Institutional claim formats (CMS-1500 vs. UB-04 concepts), routing batches through a clearinghouse, and interpreting layered EDI acknowledgements.',
    introContext:
      'You are coordinating outbound electronic claims for a multi-entity health system (Northwind Health) with both an independent physician clinic and a hospital outpatient department. Complements sim-05-claim-preparation.',
    instructions: [
      'Select the appropriate conceptual claim format for each entity.',
      'Identify core clearinghouse hub responsibilities.',
      'Match layered EDI acknowledgement findings to the right follow-up action.',
    ],
    learningObjectives: [
      'Differentiate US professional (CMS-1500 / 837P concept) from institutional (UB-04 / 837I concept) billing.',
      'Explain clearinghouse validation, translation, and payer ID routing.',
      'Monitor interchange, syntax, and claim-level acknowledgements without assuming silence means acceptance.',
    ],
    prerequisites: ['ule-044', 'ule-045', 'ule-046', 'ule-050', 'ule-051'],
    workflowDiagram: 'claim-lifecycle',
    fictionalRecord: {
      title: 'Fictional Outbound Claim Batch Status — Northwind Health (US)',
      disclaimer:
        'Conceptual educational scenario ONLY. No official form artwork or unverified X12 implementation specs are used.',
      table: {
        caption: 'Daily Batch Acknowledgement Summary',
        headers: ['Batch ID', 'Entity Type', 'Claim Count', 'Receipt Status'],
        rows: [
          ['B-401', 'Clinic Physicians (visit fees)', '28 claims', 'Outer envelope OK; 27 accepted, 1 rejected at claim receipt'],
          ['B-402', 'Hospital Facility (imaging room)', '14 claims', 'NO acknowledgement returned after 3 business days'],
          ['B-403', 'Clinic Physicians (follow-ups)', '19 claims', 'All 19 accepted on claim-level receipt (awaiting adjudication)'],
        ],
      },
    },
    steps: [
      {
        id: 's14-format',
        title: 'Select Claim Format Concept for Hospital Facility Charges',
        skill: 'operational-concepts',
        points: 25,
        hint: 'Facility rooms, nursing staff, and equipment resources use the institutional layout.',
        task: {
          kind: 'single-choice',
          instruction: 'Which conceptual US claim format is used by Batch B-402 (hospital outpatient imaging room & technician resources)?',
          options: [
            { id: 'inst', label: 'Institutional claim (UB-04 / CMS-1450; electronic 837I concept)' },
            { id: 'prof', label: 'Professional claim (CMS-1500; electronic 837P concept)' },
            { id: 'era', label: 'Electronic Remittance Advice (835 concept)' },
            { id: 'elig', label: 'Eligibility response (271 concept)' },
          ],
          correctOptionId: 'inst',
          explanation: 'Hospitals bill facility department resources using institutional claims (UB-04 / CMS-1450; electronic 837I concept).',
        },
      },
      {
        id: 's14-clearinghouse',
        title: 'Select All True Clearinghouse Responsibilities',
        skill: 'operational-concepts',
        points: 25,
        hint: 'Clearinghouses are administrative hubs—they do not adjudicate benefits or deliver clinical care.',
        task: {
          kind: 'multi-select',
          instruction: 'Select every responsibility performed by a US healthcare clearinghouse.',
          options: [
            { id: 'val', label: 'Running front-end syntax and formatting checks before forwarding' },
            { id: 'route', label: 'Routing outbound claims to the correct payer ID' },
            { id: 'ret', label: 'Returning layered acknowledgements and electronic remittances' },
            { id: 'pay', label: 'Deciding medical necessity coverage and issuing insurer checks' },
          ],
          correctOptionIds: ['val', 'route', 'ret'],
          explanation: 'Clearinghouses validate, translate, route transactions, and return receipts/ERAs; health plans adjudicate coverage and pay claims.',
        },
      },
      {
        id: 's14-b402',
        title: 'Handle Missing Acknowledgement on Batch B-402',
        skill: 'decision-making',
        points: 25,
        hint: 'Silence after 3 business days is a red flag—never assume accepted or blindly resend duplicates.',
        task: {
          kind: 'single-choice',
          instruction: 'What is the safest next step for Batch B-402 (no acknowledgement after 3 business days)?',
          options: [
            { id: 'inv', label: 'Investigate the transmission log and contact clearinghouse support to verify receipt status BEFORE considering resubmission' },
            { id: 'assume', label: 'Assume all 14 claims were accepted and wait 90 days' },
            { id: 'resend3', label: 'Immediately resend the entire batch twice with new batch numbers' },
            { id: 'close', label: 'Close the accounts as paid in full' },
          ],
          correctOptionId: 'inv',
          explanation: 'Missing acknowledgements must be investigated immediately—neither ignored nor blindly duplicated.',
        },
      },
      {
        id: 's14-b403',
        title: 'Interpret Claim-Level Acceptance on Batch B-403',
        skill: 'accuracy',
        points: 25,
        hint: 'Accepted on a claim-level receipt means intake passed—not paid yet.',
        task: {
          kind: 'single-choice',
          instruction: 'Batch B-403 shows all 19 claims "accepted on claim-level receipt." What does this mean?',
          options: [
            { id: 'intake', label: 'The claims passed front-end intake and entered the payer adjudication queue; payment is NOT guaranteed yet' },
            { id: 'paid', label: 'All 19 claims are guaranteed to be paid at 100% of billed charges' },
            { id: 'denied', label: 'All 19 claims were formally denied' },
            { id: 'dup', label: 'All 19 claims must be resubmitted tomorrow' },
          ],
          correctOptionId: 'intake',
          explanation: 'Claim-level acceptance only confirms receipt into adjudication—never guaranteed approval or payment.',
        },
      },
    ],
    linkedLessonIds: ['ule-044', 'ule-045', 'ule-046', 'ule-048', 'ule-050', 'ule-051'],
    linkedGlossaryIds: ['term-professional-claim', 'term-institutional-claim', 'term-clearinghouse', 'term-acknowledgement', 'term-claim-batching'],
    skillsCovered: ['operational-concepts', 'decision-making', 'accuracy'],
    dataNotice: 'Educational simulation using fictional US batches; no real EDI connections or payer systems.',
  },
  {
    id: 'sim-15-scrubbing-rejections-resubmission',
    slug: 'claim-scrubbing-rejections-duplicate-prevention',
    number: '15',
    title: 'Claim Scrubbing Defects, Rejection Correction & Duplicate Prevention',
    categoryId: 'cat-rejections',
    difficulty: 'Intermediate',
    estimatedMinutes: 10,
    summary:
      'Practice catching front-end scrubber defects, sequencing the safe rejection correction lifecycle, and preventing duplicate submissions.',
    introContext:
      'You are working the morning front-end rejection queue at a fictional US outpatient clinic. Your goal is to fix real errors ethically, escalate clinical coding items, and protect timely filing without creating duplicate claims.',
    instructions: [
      'Spot every valid pre-submission scrubber defect on the fictional draft claim.',
      'Arrange the safe rejection correction workflow in exact operational order.',
      'Decide how to resolve a coding-related scrubber flag without bypassing edits.',
    ],
    learningObjectives: [
      'Identify common front-end scrubber defects accurately.',
      'Sequence read message → verify source → correct & document → rescrub → resubmit.',
      'Prevent duplicate claims and uphold ethical edit-resolution rules.',
    ],
    prerequisites: ['ule-052', 'ule-053', 'ule-054', 'ule-055'],
    workflowDiagram: 'claim-lifecycle',
    fictionalRecord: {
      title: 'Fictional Scrubber Hold Record — Claim CLM-9042 (US)',
      disclaimer:
        'Educational simulation only. Zero real patient data or real payer submissions.',
      fields: [
        { label: 'Patient Name', value: 'Jordan Sample (Fictional)' },
        { label: 'Subscriber Member ID', value: '(BLANK)', highlight: 'warning' },
        { label: 'Date of Service', value: '2026-12-18 (matches signed note)' },
        { label: 'Payer Routing ID', value: '9999X — Invalid / not in directory', highlight: 'warning' },
        { label: 'Billing Provider NPI', value: 'Verified active organizational ID' },
        { label: 'Service Line 2 Diagnosis Pointer', value: '(NONE LINKED)', highlight: 'warning' },
      ],
    },
    steps: [
      {
        id: 's15-scrub',
        title: 'Identify All Pre-Submission Scrubber Defects',
        skill: 'missing-info',
        points: 35,
        hint: 'Look carefully at the missing or invalid fields flagged above.',
        task: {
          kind: 'checklist-defects',
          instruction: 'Select EVERY defect that must be resolved before Claim CLM-9042 can transmit cleanly.',
          options: [
            { id: 'mid', label: 'Subscriber Member ID is blank', isDefect: true, detail: 'Missing subscriber ID triggers immediate front-end rejection.' },
            { id: 'dos', label: 'Date of Service matches the signed encounter note', isDefect: false, detail: 'Consistent and valid.' },
            { id: 'pid', label: 'Payer Routing ID is invalid / not in directory', isDefect: true, detail: 'Invalid routing ID misroutes or rejects the claim.' },
            { id: 'ptr', label: 'Service Line 2 has no linked diagnosis pointer', isDefect: true, detail: 'Every service line requires a documented diagnosis link.' },
            { id: 'npi', label: 'Billing Provider NPI is verified active', isDefect: false, detail: 'Valid organizational identifier.' },
          ],
        },
      },
      {
        id: 's15-order',
        title: 'Order the Rejection Correction Workflow',
        skill: 'sequence',
        points: 35,
        hint: 'Start by inspecting the rejection and confirming status; finish with monitoring the new acknowledgement.',
        task: {
          kind: 'workflow-order',
          instruction: 'Place these steps into the safe front-end rejection correction sequence.',
          steps: [
            { id: 'resub', label: 'Rescrub, resubmit cleanly, and monitor the new acknowledgement' },
            { id: 'read', label: 'Read the exact rejection message and confirm original claim did not enter adjudication' },
            { id: 'fix', label: 'Correct the verified root cause and document the edit clearly in account notes' },
            { id: 'verify', label: 'Verify accurate source information (card scan, payer directory, or coding review)' },
          ],
          correctOrder: ['read', 'verify', 'fix', 'resub'],
          explanation: 'Confirming status first prevents duplicates; verifying source data prevents guessing; rescrubbing and tracking acks closes the loop.',
        },
      },
      {
        id: 's15-ethics',
        title: 'Resolve an Uncertain Coding Edit Safely',
        skill: 'decision-making',
        points: 30,
        hint: 'Never guess modifiers or overwrite coding just to force a claim through the scrubber.',
        task: {
          kind: 'single-choice',
          instruction: 'A scrubber edit flags a potential modifier conflict on a clinic procedure line, and the biller is unsure whether documentation supports a modifier. What is the correct action?',
          options: [
            { id: 'esc', label: 'Hold the claim and escalate to coding/CDI review to verify signed documentation' },
            { id: 'add', label: 'Add a modifier automatically just so the scrubber turns green' },
            { id: 'del', label: 'Delete the service line without notifying anyone' },
            { id: 'dup', label: 'Split the line and submit it twice to two different payers' },
          ],
          correctOptionId: 'esc',
          explanation: 'Ethical billing teams never bypass edits blindly or invent modifiers without signed documentation support.',
        },
      },
    ],
    linkedLessonIds: ['ule-052', 'ule-053', 'ule-054', 'ule-055'],
    linkedGlossaryIds: ['term-claim-scrubbing', 'term-rejection', 'term-claim-correction', 'term-resubmission', 'term-first-pass-claim-quality'],
    skillsCovered: ['missing-info', 'sequence', 'decision-making'],
    dataNotice: 'Educational simulation using fictional US records only; zero live claim transmission.',
  },
];
