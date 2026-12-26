import type { SimulationScenario } from '../../types/trainingLab';

/**
 * Day 7–8 Training Lab Expansion — Completes the final 3 empty categories:
 * cat-cms1500, cat-ub04, and cat-submission.
 * Strictly fictional patient/provider records; zero real PHI or live clearinghouse connections.
 * Each simulation scores exactly 100 points.
 */
export const SIMULATIONS_BATCH_12_CLAIMS: SimulationScenario[] = [
  {
    id: 'sim-37-cms1500-claim-form-workflow',
    slug: 'cms-1500-professional-claim-form-workflow',
    number: '37',
    title: 'CMS-1500 Professional Claim Form QA & Box-Mapping Review',
    categoryId: 'cat-cms1500',
    difficulty: 'Beginner',
    estimatedMinutes: 12,
    summary:
      'Audit a fictional outpatient physician CMS-1500 draft claim before release—catching missing rendering provider identifiers, mismatched place-of-service details, and unlinked diagnosis pointers.',
    introContext:
      'You are reviewing a fictional CMS-1500 (837P) draft claim for Meadowbrook Family Clinic before clearinghouse submission. No real patient data or live payer connection is used.',
    instructions: [
      'Flag every data defect inside the fictional CMS-1500 draft summary.',
      'Order the professional claim pre-release verification sequence.',
      'Confirm the correct identifier pairing for rendering vs. billing provider fields.',
    ],
    learningObjectives: [
      'Spot high-frequency CMS-1500 field errors before submission.',
      'Link diagnosis pointers accurately to each professional service line.',
      'Distinguish billing organization NPI from individual rendering clinician NPI.',
    ],
    prerequisites: ['ule-046', 'ule-207'],
    workflowDiagram: 'claim-lifecycle',
    fictionalRecord: {
      title: 'Fictional CMS-1500 Draft — Meadowbrook Family Clinic (Training Record)',
      disclaimer:
        'Educational simulation ONLY. Fictional patient, clinic, and payer details; NOT a real claim or live payer transmission.',
      table: {
        caption: 'CMS-1500 Draft Field Snapshot (4 Items Under QA Review)',
        headers: ['Section', 'Field Concept', 'Draft Entry', 'QA Check'],
        rows: [
          ['Patient / Payer', 'Insured ID & Legal Name', 'Fictional Member #DEMO-7741 — exact card match', 'Verify'],
          ['Service Line', 'Diagnosis Pointer (Box 24E)', 'Blank — no diagnosis linked to service line', 'Verify'],
          ['Location', 'Place of Service (Box 24B)', 'Set to Inpatient Hospital for an outpatient clinic visit', 'Verify'],
          ['Provider', 'Rendering NPI (Box 24J)', 'Blank — only billing clinic group NPI populated', 'Verify'],
        ],
      },
    },
    steps: [
      {
        id: 's37-defects',
        title: 'Flag Every CMS-1500 Defect Requiring Correction',
        skill: 'missing-info',
        points: 40,
        hint: 'Check diagnosis pointers, place-of-service alignment, and individual rendering provider NPI.',
        task: {
          kind: 'multi-select',
          instruction: 'Select EVERY draft field that MUST be corrected before submitting this professional claim.',
          options: [
            { id: 'c1', label: 'Diagnosis pointer left blank on service line' },
            { id: 'c2', label: 'Place of service lists Inpatient Hospital instead of the true outpatient clinic setting' },
            { id: 'c3', label: 'Rendering clinician NPI left blank when required for individual attribution' },
            { id: 'c4', label: 'Insured ID matches the verified fictional member card' },
          ],
          correctOptionIds: ['c1', 'c2', 'c3'],
          explanation: 'Missing diagnosis pointers, wrong place-of-service, and missing rendering NPI all cause immediate rejections or improper adjudication.',
        },
      },
      {
        id: 's37-sequence',
        title: 'Sequence the Professional Claim QA Workflow',
        skill: 'sequence',
        points: 30,
        hint: 'Start with identity/eligibility and finish with clearinghouse release.',
        task: {
          kind: 'workflow-order',
          instruction: 'Arrange these four CMS-1500 pre-submission steps in proper order.',
          steps: [
            { id: 'o1', label: 'Confirm fictional patient demographics, legal spelling, and active primary coverage' },
            { id: 'o2', label: 'Verify signed clinical documentation supports procedure, date, and place of service' },
            { id: 'o3', label: 'Link diagnosis pointers and confirm billing + rendering NPIs and Tax ID' },
            { id: 'o4', label: 'Run pre-submission scrubber checks before simulated electronic release' },
          ],
          correctOrder: ['o1', 'o2', 'o3', 'o4'],
          explanation: 'Verifying demographics, clinical support, pointers/identifiers, and scrubber checks yields clean professional claims.',
        },
      },
      {
        id: 's37-npi',
        title: 'Identify the Billing vs. Rendering NPI Role',
        skill: 'decision-making',
        points: 30,
        hint: 'One identifies the legal group receiving payment; the other identifies the clinician who delivered the service.',
        task: {
          kind: 'single-choice',
          instruction: 'Why does a group clinic claim commonly populate BOTH an organizational NPI and a rendering clinician NPI?',
          options: [
            { id: 'a1', label: 'The group NPI identifies the billing entity/payee while the rendering NPI identifies the individual clinician who performed the care' },
            { id: 'a2', label: 'So the payer pays the full claim twice automatically' },
            { id: 'a3', label: 'To replace the patient’s insurance member ID' },
            { id: 'a4', label: 'Because CMS-1500 prohibits reporting clinic names' },
          ],
          correctOptionId: 'a1',
          explanation: 'Accurate billing vs. rendering attribution supports payer credentialing validation and transparent auditing.',
        },
      },
    ],
    linkedLessonIds: ['ule-046', 'ule-207'],
    linkedGlossaryIds: ['term-professional-claim', 'term-clean-claim'],
    skillsCovered: ['missing-info', 'sequence', 'decision-making'],
    dataNotice: 'Fictional educational simulation ONLY. Contains zero real patient PHI and makes no live payer or clearinghouse connection.',
  },
  {
    id: 'sim-38-ub04-institutional-claim-workflow',
    slug: 'ub-04-institutional-claim-form-workflow',
    number: '38',
    title: 'UB-04 Institutional Claim Form QA & Facility Data Review',
    categoryId: 'cat-ub04',
    difficulty: 'Intermediate',
    estimatedMinutes: 13,
    summary:
      'Inspect a fictional hospital outpatient UB-04 (837I) draft—catching missing revenue-code structure, mismatched statement dates, and wrong claim-type context.',
    introContext:
      'You are reviewing a fictional institutional claim draft for Harbor Regional Hospital (training scenario). Remember: UB-04 / 837I covers facility charges, separate from independent physician CMS-1500 billing.',
    instructions: [
      'Identify the defects preventing clean institutional claim acceptance.',
      'Order the UB-04 discharge-to-release workflow.',
      'Distinguish institutional facility billing from professional physician billing.',
    ],
    learningObjectives: [
      'Recognize core UB-04 concepts: type of bill, revenue code category, statement covers period, and facility NPI.',
      'Keep hospital facility billing cleanly separated from professional claims.',
      'Prevent statement-date and admission/discharge sequence errors.',
    ],
    prerequisites: ['ule-046', 'ule-207'],
    workflowDiagram: 'claim-lifecycle',
    fictionalRecord: {
      title: 'Fictional UB-04 Draft — Harbor Regional Hospital (Training Record)',
      disclaimer:
        'Educational simulation ONLY. Zero real patient PHI, zero live revenue-code fee schedules, and no real payer transmission.',
      table: {
        caption: 'UB-04 Institutional Draft Snapshot',
        headers: ['UB-04 Concept', 'Draft Entry', 'Review Needed'],
        rows: [
          ['Statement Covers Period', 'From: 2026-12-10 | Through: 2026-12-08 (reversed dates)', 'QA Check'],
          ['Revenue Code Line', 'Blank — missing facility department classification', 'QA Check'],
          ['Type of Bill Concept', 'Missing frequency digit indicating initial vs. corrected claim', 'QA Check'],
          ['Facility NPI', 'Active fictional Harbor Regional Hospital organizational NPI', 'QA Check'],
        ],
      },
    },
    steps: [
      {
        id: 's38-defects',
        title: 'Flag Every UB-04 Institutional Claim Error',
        skill: 'missing-info',
        points: 40,
        hint: 'Look closely at reversed dates, blank revenue classification, and missing bill-type frequency.',
        task: {
          kind: 'multi-select',
          instruction: 'Select EVERY defect that MUST be fixed before releasing this fictional UB-04 claim.',
          options: [
            { id: 'u1', label: 'Statement "Through" date is earlier than the "From" date' },
            { id: 'u2', label: 'Missing revenue code classification for the facility charge line' },
            { id: 'u3', label: 'Missing bill-type frequency indicator (initial vs. replacement/void)' },
            { id: 'u4', label: 'Active organizational facility NPI populated' },
          ],
          correctOptionIds: ['u1', 'u2', 'u3'],
          explanation: 'Reversed statement periods, missing revenue classifications, and incomplete bill-type codes trigger immediate front-end rejections.',
        },
      },
      {
        id: 's38-order',
        title: 'Order the Institutional Claim Preparation Workflow',
        skill: 'sequence',
        points: 30,
        hint: 'Start after encounter completion/discharge and finish with clean 837I scrubber release.',
        task: {
          kind: 'workflow-order',
          instruction: 'Arrange these four UB-04 workflow steps chronologically.',
          steps: [
            { id: 'q1', label: 'Confirm encounter discharge/completion and verify statement "From/Through" dates' },
            { id: 'q2', label: 'Reconcile hospital department charges and assign appropriate revenue code categories' },
            { id: 'q3', label: 'Verify bill-type concept, admission/status indicators, and facility organizational NPI' },
            { id: 'q4', label: 'Run institutional scrubber edits prior to simulated 837I batch release' },
          ],
          correctOrder: ['q1', 'q2', 'q3', 'q4'],
          explanation: 'Clean date validation, department charge reconciliation, bill-type accuracy, and scrubbing prevent institutional rejections.',
        },
      },
      {
        id: 's38-scope',
        title: 'Distinguish Institutional vs. Professional Claim Scope',
        skill: 'decision-making',
        points: 30,
        hint: 'Hospital rooms, nursing staff, and equipment belong on UB-04; independent doctor services belong on CMS-1500.',
        task: {
          kind: 'single-choice',
          instruction: 'Which statement accurately describes the UB-04 / 837I claim format?',
          options: [
            { id: 'b1', label: 'It bills institutional facility charges (such as hospital departments, room, nursing, and equipment)' },
            { id: 'b2', label: 'It is used exclusively in the United Kingdom NHS' },
            { id: 'b3', label: 'It replaces the patient’s informed-consent form' },
            { id: 'b4', label: 'It allows skipping all diagnosis reporting' },
          ],
          correctOptionId: 'b1',
          explanation: 'UB-04 / 837I reports institutional facility resources, separate from professional physician claims.',
        },
      },
    ],
    linkedLessonIds: ['ule-046', 'ule-207'],
    linkedGlossaryIds: ['term-clean-claim', 'term-professional-claim'],
    skillsCovered: ['missing-info', 'sequence', 'decision-making'],
    dataNotice: 'Fictional educational simulation ONLY. Contains zero real patient PHI and makes no live payer or clearinghouse connection.',
  },
  {
    id: 'sim-39-claim-submission-clearinghouse-workflow',
    slug: 'claim-submission-and-clearinghouse-workflow',
    number: '39',
    title: 'Claim Submission, Clearinghouse Edit & Acknowledgement Workflow',
    categoryId: 'cat-submission',
    difficulty: 'Intermediate',
    estimatedMinutes: 14,
    summary:
      'Practice guiding a fictional EDI claim batch through pre-submission scrubbing, clearinghouse acknowledgement triage (999/277CA concepts), and root-cause correction—clearly separated from real payer networks.',
    introContext:
      'You are coordinating an educational claim-submission desk processing a fictional daily batch. This simulation demonstrates clearinghouse routing and acknowledgement handling ONLY—no real claims are transmitted.',
    instructions: [
      'Sort the end-to-end electronic submission and acknowledgement lifecycle.',
      'Flag every batch item requiring immediate rejection correction vs. normal pending monitoring.',
      'Choose the compliant remediation path for a clearinghouse rejection.',
    ],
    learningObjectives: [
      'Distinguish clearinghouse structural rejections from payer clinical denials.',
      'Interpret the conceptual role of 999 and 277CA acknowledgements.',
      'Prevent rejected claims from aging unnoticed into overdue AR.',
    ],
    prerequisites: ['ule-046', 'ule-207', 'ule-208'],
    workflowDiagram: 'claim-lifecycle',
    fictionalRecord: {
      title: 'Fictional Clearinghouse Batch Acknowledgement Summary',
      disclaimer:
        'Educational simulation ONLY. Fictional batch IDs and acknowledgements; NOT connected to any live payer or clearinghouse.',
      table: {
        caption: 'Simulated Batch #TRN-902 (4 Fictional Claims)',
        headers: ['Claim Ref', 'Acknowledgement Stage', 'Status Detail', 'Action Needed'],
        rows: [
          ['CLM-01', '999 Batch Check', 'Rejected — invalid structural formatting in header loop', 'Triage'],
          ['CLM-02', '277CA Payer Receipt', 'Rejected — subscriber member ID not found', 'Triage'],
          ['CLM-03', '277CA Payer Receipt', 'Accepted — pending payer adjudication', 'Triage'],
          ['CLM-04', 'Internal Scrubber', 'Held — missing prior-authorization tracking number', 'Triage'],
        ],
      },
    },
    steps: [
      {
        id: 's39-triage',
        title: 'Identify Every Claim Requiring Correction Before Adjudication',
        skill: 'missing-info',
        points: 40,
        hint: 'Only a claim accepted at the payer level is genuinely pending adjudication; held or rejected claims need action now.',
        task: {
          kind: 'multi-select',
          instruction: 'Select EVERY claim in fictional Batch #TRN-902 that MUST be corrected or completed immediately because it is NOT pending payer adjudication.',
          options: [
            { id: 't1', label: 'CLM-01 (999 batch format rejection)' },
            { id: 't2', label: 'CLM-02 (277CA subscriber ID rejection)' },
            { id: 't3', label: 'CLM-03 (277CA accepted and pending adjudication)' },
            { id: 't4', label: 'CLM-04 (held in internal scrubber awaiting auth reference)' },
          ],
          correctOptionIds: ['t1', 't2', 't4'],
          explanation: 'CLM-01, CLM-02, and CLM-04 have not entered payer adjudication and require immediate action to protect timely filing.',
        },
      },
      {
        id: 's39-order',
        title: 'Order the Electronic Claim Submission Lifecycle',
        skill: 'sequence',
        points: 30,
        hint: 'Begin with internal scrubbing and end with tracking payer acceptance.',
        task: {
          kind: 'workflow-order',
          instruction: 'Arrange these four electronic submission steps in logical order.',
          steps: [
            { id: 'e1', label: 'Run internal PM/EHR claim-scrubber edits and clear held exceptions' },
            { id: 'e2', label: 'Transmit clean simulated 837 batch to the clearinghouse' },
            { id: 'e3', label: 'Review 999 structural acknowledgement and fix any batch-level errors immediately' },
            { id: 'e4', label: 'Confirm 277CA payer-level acceptance to prove receipt and monitor adjudication' },
          ],
          correctOrder: ['e1', 'e2', 'e3', 'e4'],
          explanation: 'Internal scrubbing, clean transmission, 999 verification, and 277CA receipt confirmation protect cash flow and filing proof.',
        },
      },
      {
        id: 's39-remedy',
        title: 'Choose the Right Rejection Remediation Action',
        skill: 'decision-making',
        points: 30,
        hint: 'Never treat a front-end rejection like an adjudicated denial or leave it in 90+ aging.',
        task: {
          kind: 'single-choice',
          instruction: 'What is the proper next step after CLM-02 returns a 277CA rejection for invalid subscriber member ID?',
          options: [
            { id: 'r1', label: 'Verify the exact active member ID with registration/eligibility, correct the record, and resubmit promptly' },
            { id: 'r2', label: 'File a formal clinical medical-necessity appeal right away' },
            { id: 'r3', label: 'Write off the entire balance immediately without checking' },
            { id: 'r4', label: 'Bill the patient the full undiscounted charge immediately' },
          ],
          correctOptionId: 'r1',
          explanation: 'Member-ID rejections are corrected at the source and resubmitted promptly—never ignored or treated as clinical denials.',
        },
      },
    ],
    linkedLessonIds: ['ule-046', 'ule-207', 'ule-208'],
    linkedGlossaryIds: ['term-clearinghouse', 'term-edi', 'term-clean-claim'],
    skillsCovered: ['missing-info', 'sequence', 'decision-making'],
    dataNotice: 'Fictional educational simulation ONLY. Contains zero real patient PHI and makes no live payer or clearinghouse connection.',
  },
];
