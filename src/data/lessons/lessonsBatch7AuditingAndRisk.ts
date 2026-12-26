import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH7_MD27 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending Billing Auditing, QA & Risk Management Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-24',
  nextReview: '2027-06-24',
  changeNote:
    'Authored in Curriculum Batch 7 (Prompt 17). United States-specific conceptual auditing, QA, internal controls, and risk-management education ONLY. Zero real PHI, official code assignments, or legal advice.',
  reviewChecklistComplete: true,
};

const CIT_ACADEMY_US = {
  id: 'cit-b7a-academy-us',
  title: 'Global RCM Academy Original Educational Synthesis',
  publisher: 'Global RCM Academy',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-24',
  notes: 'Original illustrative auditing/QA workflow synthesis strictly for educational purposes.',
};

const CIT_CMS_PI = {
  id: 'cit-b7a-cms-pi',
  title: 'CMS Program Integrity & Medicare Resources (Pending Verification)',
  publisher: 'Centers for Medicare & Medicaid Services',
  url: 'https://www.cms.gov/medicare/program-integrity',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-24',
  notes: 'Official US CMS program-integrity portal (pending verification). Not legal advice.',
};

const CIT_OIG_FWA = {
  id: 'cit-b7a-oig-fwa',
  title: 'HHS OIG Compliance Resources Portal (Pending Verification)',
  publisher: 'HHS Office of Inspector General',
  url: 'https://oig.hhs.gov/compliance/',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-24',
  notes: 'Official US compliance resources portal (pending verification). Educational reference only.',
};

/**
 * Curriculum Batch 7 — Part B:
 * Domain md-27 — Medical Billing Auditing, Quality Assurance and Risk Management
 * Lessons: ule-096 through ule-103 (8 original US-specific educational lessons).
 */
export const LESSONS_BATCH7_AUDITING_AND_RISK: UniversalLessonRecord[] = [
  {
    lessonId: 'ule-096',
    slug: 'introduction-to-healthcare-billing-audits',
    title: 'Introduction to Healthcare Billing Audits',
    summary:
      'Explains what medical billing audits are, compares internal vs. external and prospective (pre-bill) vs. retrospective (post-bill) reviews, and introduces the closed-loop Audit → QA → Remediation cycle.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-27',
      domainSlug: 'billing-auditing-qa-risk-management',
      domainTitle: 'Medical Billing Auditing, Quality Assurance and Risk Management',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-27-a',
      topicId: 'top-27-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'A healthcare billing audit is an objective, criteria-based review of sample claims, documentation, payments, or billing controls designed to verify accuracy, catch risk early, and strengthen compliance.',
    learningObjectives: [
      'Explain the purpose of healthcare billing audits without viewing them as punitive.',
      'Differentiate internal vs. external audits and prospective vs. retrospective reviews.',
      'Trace the high-level closed-loop cycle from audit scoping to verified remediation.',
    ],
    whatYouShouldStudyFirst: 'Review Compliance Programs, Professional Ethics and Accountability (ule-095).',
    whatComesNext: 'Continue to Medical Billing Quality Assurance and Accuracy (ule-097).',
    prerequisites: ['ule-095'],
    previousLessonId: 'ule-095',
    nextLessonId: 'ule-097',
    explanations: {
      simple: {
        heading: 'A Health Check for Your Billing Process',
        body: 'Just like clinics check equipment to keep patients safe, billing audits check a sample of accounts to make sure claims, notes, and payments are accurate before small errors grow.',
      },
      beginner: {
        heading: 'Core Types of Billing Audits',
        body: 'Audits can happen before a claim is sent (prospective/pre-bill) or after payment/adjudication (retrospective/post-bill). They can be run by the organization itself (internal) or by outside reviewers/payers (external).',
        keyPoints: [
          'Internal prospective audits stop mistakes before claims ever leave the office.',
          'Retrospective audits uncover recurring patterns across already-processed accounts.',
          'Every audit relies on transparent criteria and objective evidence—not personal guesswork.',
        ],
      },
      intermediate: {
        heading: 'Why Scope & Sampling Matter',
        body: 'An effective audit defines clear scope (date window, service type, payer, or workflow), consistent review questions, and structured sampling so findings stay fair, repeatable, and actionable.',
        keyPoints: [
          'Keep findings factual: separate confirmed errors from "missing information pending verification."',
          'Route suspected intentional misconduct directly to compliance leadership.',
        ],
      },
      professional: {
        heading: 'Building a Closed-Loop Audit Calendar',
        body: 'RCM managers pair routine small-sample monthly checks with targeted deep-dives triggered by denial spikes, system migrations, new clinicians, or updated payer rules—feeding every finding into tracked remediation.',
        operationalFocus: [
          'Maintain objective reviewer independence so staff do not audit their own final work.',
          'Archive audit worksheets securely inside approved internal platforms.',
        ],
      },
      expert: {
        heading: 'External Audit Readiness & Program Integrity',
        body: 'Organizations maintain calm external-audit readiness by preserving organized documentation trails, timely response ownership, and transparent self-audit histories verified with qualified compliance counsel.',
        strategicConsiderations: [
          'Avoid inventing universal sampling formulas or statutory recoupment timelines—verify official guidance per program.',
          'Measure audit maturity by repeat-error reduction rather than count of findings alone.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-096-1',
        title: 'Closed-Loop Audit & Quality Cycle',
        blocks: [
          { type: 'diagram', diagramId: 'diag-096-loop' },
          { type: 'comparison-table', tableId: 'tbl-096-types' },
          { type: 'glossary-ref', termIds: ['term-billing-audit', 'term-quality-assurance', 'term-corrective-action', 'term-remediation'] },
          {
            type: 'key-takeaways',
            items: [
              'Audits test real billing accuracy against defined, objective criteria.',
              'Internal prospective reviews catch defects earliest; external reviews test organizational readiness.',
              'An audit only creates value when findings drive root-cause action and follow-up verification.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-096-1',
        title: 'Choosing Pre-Bill vs. Post-Bill Review',
        scenarioLabel: 'Fictional US Specialty Clinic',
        context: 'Harborview Clinic introduces a brand-new EHR charge-entry workflow next Monday.',
        steps: [
          { label: 'Step 1', detail: 'Schedules a small prospective (pre-bill) review during week one to catch template errors before submission.' },
          { label: 'Step 2', detail: 'Follows with a retrospective review once the first batch of remittances arrives to verify posting and payout accuracy.' },
        ],
        outcome: 'Stops template defects early and confirms end-to-end payment accuracy.',
        educationalNote: 'Fictional example only.',
      },
    ],
    tables: [
      {
        id: 'tbl-096-types',
        caption: 'Core Categories of Healthcare Billing Audits',
        headers: ['Dimension', 'Option A', 'Option B', 'Primary Advantage'],
        rows: [
          ['Timing', 'Prospective (Pre-Bill)', 'Retrospective (Post-Bill)', 'Pre-bill prevents errors; post-bill tracks outcomes'],
          ['Source', 'Internal (Self-Audit)', 'External (Payer / Third Party)', 'Internal builds readiness; external gives outside check'],
          ['Focus', 'Targeted (Risk-Based)', 'Routine (Scheduled Sample)', 'Balances deep risk fixes with steady monitoring'],
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-096-loop',
        kind: 'audit-qa-remediation-loop',
        title: 'Closed-Loop Audit → QA → Remediation Cycle',
        description: 'Four-stage iterative loop linking Audit & Scope, QA Findings & Root Cause, Corrective Action Plan (CAP), and Re-Audit & Continuous Improvement.',
        caption: 'Educational RCM quality framework. Not legal or formal certification advice.',
        accessibleSummary: 'Four connected loop nodes: (1) Audit & Scope, (2) QA Findings & Root Cause, (3) Corrective Action Plan, and (4) Re-Audit & Improvement looping back to Audit.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-billing-audit', 'term-quality-assurance', 'term-corrective-action', 'term-remediation'],
    terminologyHighlights: [
      { abbr: 'QA', term: 'Quality Assurance', glossaryId: 'term-quality-assurance', note: 'Ongoing proactive checks preventing errors across daily RCM workflows.' },
    ],
    relatedLessons: ['ule-095', 'ule-097', 'ule-098', 'ule-099'],
    assessmentReferences: ['asmt-11-compliance-audit-risk'],
    flashcards: [
      { id: 'fc-096-1', front: 'What is the difference between a prospective and a retrospective billing audit?', back: 'Prospective reviews happen BEFORE a claim is submitted; retrospective reviews examine accounts AFTER submission or adjudication.', category: 'Auditing' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-096-1',
        prompt: 'A clinic reviews 15 draft claims from a newly onboarded workflow BEFORE sending them to the clearinghouse. This is an example of:',
        options: [
          'An internal prospective (pre-bill) audit.',
          'An external criminal investigation.',
          'A bank deposit reconciliation.',
          'A patient satisfaction survey.',
        ],
        correctIndex: 0,
        explanation: 'Reviewing sample claims internally prior to submission is a prospective pre-bill audit.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_PI, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH7_MD27,
  },
  {
    lessonId: 'ule-097',
    slug: 'medical-billing-quality-assurance-accuracy',
    title: 'Medical Billing Quality Assurance and Accuracy',
    summary:
      'Turns daily front-end, claim-creation, and back-end steps into repeatable Quality Assurance (QA) checklists, error classifications, and supportive coaching loops that stop defects before rework piles up.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-27',
      domainSlug: 'billing-auditing-qa-risk-management',
      domainTitle: 'Medical Billing Auditing, Quality Assurance and Risk Management',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-27-a',
      topicId: 'top-27-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Billing Quality Assurance (QA) embeds proactive checkpoints, standardized checklists, and structured feedback directly into daily workflows so defects are prevented rather than discovered weeks later.',
    learningObjectives: [
      'Differentiate periodic auditing from continuous daily Quality Assurance (QA).',
      'Build a practical fictional claim-quality checklist covering demographics, eligibility, authorization, coding, and modifiers.',
      'Classify billing errors cleanly (data-entry, process, missing info, or training gap) to drive fair coaching.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Healthcare Billing Audits (ule-096).',
    whatComesNext: 'Continue to Coding and Documentation Audit Fundamentals (ule-098).',
    prerequisites: ['ule-096'],
    previousLessonId: 'ule-096',
    nextLessonId: 'ule-098',
    explanations: {
      simple: {
        heading: 'Checking Your Work Before Pressing Send',
        body: 'Quality Assurance is like a pilot’s pre-flight checklist—it helps busy billing teams catch simple missing items quickly before they turn into rejected or denied claims.',
      },
      beginner: {
        heading: 'Audit vs. Quality Assurance',
        body: 'Audits act like periodic snapshots checking accuracy after sampling. QA runs continuously inside daily tasks—standardized intake prompts, clean-claim checklists, and peer reviews.',
        keyPoints: [
          'Always verify patient identity, exact plan/payer ID, service date, provider NPI, and required authorization details.',
          'Track WHY an error happened—not just who typed it.',
        ],
      },
      intermediate: {
        heading: 'Structured Error Classification',
        body: 'Grouping defects clearly helps teams pick the right fix: (1) Clerical/keying error, (2) Missing upstream documentation, (3) Outdated system rule/edit, or (4) Unclear SOP/training need.',
        keyPoints: [
          'A software mapping bug cannot be fixed by lecturing front-desk staff.',
          'Celebrate clean-claim accuracy gains alongside speed.',
        ],
      },
      professional: {
        heading: 'Designing High-Impact QA Checklists',
        body: 'Keep pre-submission checklists short, visual, and focused on top historical rejection/denial drivers. Update checklist items quarterly based on real rework trends instead of accumulating stale rules.',
        operationalFocus: [
          'Pair new-hire onboarding with structured 100% QA checks before graduating to sampled QA.',
          'Avoid punitive blame culture that tempts staff to hide mistakes.',
        ],
      },
      expert: {
        heading: 'Balancing Accuracy & Throughput',
        body: 'High-performing revenue cycles optimize "first-pass yield" rather than raw clicks per hour, recognizing that preventing one avoidable denial typically saves far more staff effort than rushing an unverified claim.',
        strategicConsiderations: [
          'Measure illustrative QA defect trends with consistent denominators before claiming improvement.',
          'Retire obsolete checklist rules after automated edits reliably catch the condition.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-097-1',
        title: 'Sample Pre-Submission Claim-Quality Checklist',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-097-checklist' },
          { type: 'glossary-ref', termIds: ['term-quality-assurance', 'term-billing-audit', 'term-internal-control'] },
          {
            type: 'key-takeaways',
            items: [
              'QA prevents errors continuously inside daily work; audits verify performance periodically.',
              'Classifying root error types (keying, missing info, system, training) produces fairer and faster fixes.',
              'Focused checklists stop top avoidable rejections without slowing down clean encounters.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-097-1',
        title: 'Using a QA Checklist to Catch Three Defects Pre-Bill',
        scenarioLabel: 'Fictional US Outpatient Claim Draft',
        context: 'During pre-submission QA, a specialist reviews a fictional draft outpatient claim before clearinghouse upload.',
        steps: [
          { label: 'Step 1', detail: 'Checks demographics & active plan: spots last year’s expired commercial plan still attached.' },
          { label: 'Step 2', detail: 'Checks authorization field: confirms pending tracking ID was placed in Approved field.' },
          { label: 'Step 3', detail: 'Holds the claim, updates the verified plan, and flags the pending PA before transmission.' },
        ],
        outcome: 'Prevents both a wrong-payer denial and a PA-mismatch rejection in two minutes.',
        educationalNote: 'Fictional claim-quality scenario only.',
      },
    ],
    tables: [
      {
        id: 'tbl-097-checklist',
        caption: 'Illustrative Fictional Claim-Quality QA Checklist (Educational)',
        headers: ['Check Area', 'What QA Verifies', 'If Incomplete'],
        rows: [
          ['Demographics & Identity', 'Name, DOB, and member ID match active card', 'Hold & verify via intake record'],
          ['Coverage & Payer Routing', 'Exact current plan/payer ID selected', 'Update payer & confirm effective dates'],
          ['Prior Auth / Referral', 'Approved auth reference (not pending ID) & valid dates', 'Route to auth team before billing'],
          ['Provider & Location', 'Correct rendering/billing provider & POS match note', 'Confirm with encounter record'],
          ['Supporting Documentation', 'Encounter note signed & aligned with billed line', 'Query coder/clinician—never guess'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-quality-assurance', 'term-billing-audit', 'term-internal-control'],
    terminologyHighlights: [
      { abbr: 'First-Pass', term: 'First-Pass Accuracy', note: 'Submitting a complete, accurate claim that avoids avoidable rejections and rework on first try.' },
    ],
    relatedLessons: ['ule-096', 'ule-098', 'ule-103'],
    assessmentReferences: ['asmt-11-compliance-audit-risk'],
    flashcards: [
      { id: 'fc-097-1', front: 'Why should QA teams classify whether an error was caused by keying, missing upstream info, software, or unclear SOP?', back: 'Because different root causes require different fixes—training cannot fix a software mapping bug.', category: 'QA' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-097-1',
        prompt: 'Which item belongs on a sound pre-submission claim-quality checklist?',
        options: [
          'Confirming the payer ID matches the patient’s current active plan and that any listed auth number is Approved (not Pending).',
          'Adding extra unsupported services to boost reimbursement.',
          'Guessing missing clinician signatures to clear the queue quickly.',
          'Skipping eligibility checks on returning patients permanently.',
        ],
        correctIndex: 0,
        explanation: 'Verifying current payer routing and approved authorization status stops two of the most common avoidable denials.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH7_MD27,
  },
  {
    lessonId: 'ule-098',
    slug: 'coding-and-documentation-audit-fundamentals',
    title: 'Coding and Documentation Audit Fundamentals',
    summary:
      'Introduces how objective documentation and coding audits verify that clinical notes substantiate billed services, respecting strict role boundaries between billing staff, qualified coders, and clinicians.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-27',
      domainSlug: 'billing-auditing-qa-risk-management',
      domainTitle: 'Medical Billing Auditing, Quality Assurance and Risk Management',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-27-a',
      topicId: 'top-27-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Coding and documentation audits objectively compare finalized clinical records against selected codes and official guidelines—without inventing code assignments or crossing clinician/coder role boundaries.',
    learningObjectives: [
      'Explain the core principle: "If it is not documented accurately in the clinical record, it cannot be supported on a claim."',
      'Identify common documentation gaps (missing signatures, unclear medical necessity, incomplete specifics) conceptually.',
      'Respect boundaries separating billing specialists from credentialed coders and treating clinicians.',
    ],
    whatYouShouldStudyFirst: 'Review Medical Billing Quality Assurance and Accuracy (ule-097).',
    whatComesNext: 'Continue to Claims Auditing, Payment Review and Reconciliation Controls (ule-099).',
    prerequisites: ['ule-097'],
    previousLessonId: 'ule-097',
    nextLessonId: 'ule-099',
    explanations: {
      simple: {
        heading: 'Does the Story Match the Bill?',
        body: 'A coding and documentation audit checks one honest question: does the doctor’s completed visit note clearly support what was billed—nothing missing and nothing extra?',
      },
      beginner: {
        heading: 'Role Boundaries Keep Audits Safe',
        body: 'Clinicians document the care provided. Credentialed coders interpret official coding rules against the note. Billing specialists verify claim completeness and escalate questions—they never change a diagnosis or invent documentation.',
        keyPoints: [
          'Always use current official code manuals and guidelines—never rely on outdated memory.',
          'Flag unsigned notes, missing dates, or mismatched laterality neutrally for authorized review.',
        ],
      },
      intermediate: {
        heading: 'Common Conceptual Audit Finding Areas',
        body: 'Auditors commonly evaluate note completeness (date, patient, authenticated signature), specificity (laterality/anatomical detail), medical-necessity linkage conceptually, and consistency between billed units/modifiers and documented facts.',
        keyPoints: [
          'Under-coding (missed documented care) AND over-coding (unsupported higher level) are both accuracy findings.',
          'Queries to clinicians must stay neutral and non-leading.',
        ],
      },
      professional: {
        heading: 'Structuring Objective Coding Audit Feedback',
        body: 'Deliver findings with cited official guidance category (not personal opinion), concrete fictionalized or secured evidence, clear distinction between documentation opportunities vs. coding errors, and respectful clinician/coder feedback sessions.',
        operationalFocus: [
          'Use licensed official coding references when confirming specific code rules—never copy proprietary CPT text improperly.',
          'Escalate systemic unsupported-billing patterns to compliance leadership.',
        ],
      },
      expert: {
        heading: 'Aligning CDI, Coding Audit & Compliance',
        body: 'High-integrity organizations link Clinical Documentation Integrity (CDI) education directly to coding audit trends so ambiguity is clarified upstream through compliant, non-leading queries before claims submit.',
        strategicConsiderations: [
          'Keep audit findings focused on documented criteria and objective accuracy rather than revenue-increase quotas.',
          'Re-audit after education to confirm lasting improvement.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-098-1',
        title: 'Documentation Support & Role Boundaries',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-098-roles' },
          { type: 'glossary-ref', termIds: ['term-billing-audit', 'term-documentation-integrity', 'term-cdi', 'term-upcoding'] },
          {
            type: 'key-takeaways',
            items: [
              'Clinical documentation must objectively substantiate every billed service.',
              'Both unsupported up-coding and missed documented care represent accuracy gaps.',
              'Billing staff escalate unclear documentation via compliant queries—they never alter notes or guess codes.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-098-1',
        title: 'Spotting an Unsigned Encounter Note',
        scenarioLabel: 'Fictional US Audit Sample',
        context: 'During a sample review, the auditor sees a fictional encounter billed as complete while the attached visit note still shows "Draft — Unsigned."',
        steps: [
          { label: 'Step 1', detail: 'Marks the item as Documentation Incomplete (pending clinician authentication).' },
          { label: 'Step 2', detail: 'Routes to the authorized clinician/CDI contact—never enters a signature on someone else’s behalf.' },
        ],
        outcome: 'Preserves documentation integrity and prevents premature unsupported billing.',
        educationalNote: 'Fictional scenario; zero real codes or PHI.',
      },
    ],
    tables: [
      {
        id: 'tbl-098-roles',
        caption: 'Ethical Role Boundaries in Coding & Documentation Audits',
        headers: ['Role', 'Authorized Responsibility', 'Boundary Never Crossed'],
        rows: [
          ['Treating Clinician', 'Deliver care & author/authenticate clinical notes', 'Pressure to document care not performed'],
          ['Credentialed Coder / Auditor', 'Apply official coding guidelines & issue neutral queries', 'Writing diagnoses unsupported by the record'],
          ['Billing Specialist', 'Verify claim completeness & route gaps to coder/CDI', 'Changing clinical codes or editing visit notes'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-billing-audit', 'term-documentation-integrity', 'term-cdi', 'term-upcoding'],
    terminologyHighlights: [
      { abbr: 'CDI', term: 'Clinical Documentation Integrity', glossaryId: 'term-cdi', note: 'Ethical collaboration ensuring clinical records accurately reflect patient care.' },
    ],
    relatedLessons: ['ule-094', 'ule-096', 'ule-097'],
    assessmentReferences: ['asmt-11-compliance-audit-risk'],
    flashcards: [
      { id: 'fc-098-1', front: 'Can a billing specialist edit a clinician’s note so a claim matches the billed level?', back: 'Never. Only the authorized clinician may amend or authenticate their own clinical documentation.', category: 'Auditing' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-098-1',
        prompt: 'Which finding is an objective documentation-completeness issue during a sample audit?',
        options: [
          'A billed encounter linked to an unsigned draft note lacking required authentication.',
          'A clinician choosing a calm bedside manner.',
          'A patient requesting a billing receipt.',
          'Using a dark-theme monitor in the billing office.',
        ],
        correctIndex: 0,
        explanation: 'Unauthenticated clinical notes fail completeness verification and require clinician follow-up prior to final support.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_PI, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH7_MD27,
  },
  {
    lessonId: 'ule-099',
    slug: 'claims-auditing-payment-review-reconciliation-controls',
    title: 'Claims Auditing, Payment Review and Reconciliation Controls',
    summary:
      'Connects pre-bill claim auditing with post-payment controls—verifying deposit totals match posted remittances, separating contractual adjustments from write-offs, spotting unapplied cash, and checking segregation of duties.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-27',
      domainSlug: 'billing-auditing-qa-risk-management',
      domainTitle: 'Medical Billing Auditing, Quality Assurance and Risk Management',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-27-a',
      topicId: 'top-27-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Payment review and reconciliation controls verify that every dollar deposited matches posted remittances, contractual adjustments align with agreements, and no single individual controls receipt, adjustment, and verification alone.',
    learningObjectives: [
      'Perform a simple fictional payment-to-deposit reconciliation check to spot variances.',
      'Explain why contractual adjustments, bad-debt write-offs, and patient refunds require distinct controls.',
      'Apply segregation-of-duties concepts to protect financial integrity.',
    ],
    whatYouShouldStudyFirst: 'Review Coding and Documentation Audit Fundamentals (ule-098).',
    whatComesNext: 'Continue to Denial Auditing, Root-Cause Analysis and Corrective Action (ule-100).',
    prerequisites: ['ule-098'],
    previousLessonId: 'ule-098',
    nextLessonId: 'ule-100',
    explanations: {
      simple: {
        heading: 'Making Sure Every Dollar Lines Up',
        body: 'Reconciliation means comparing three things every day: what actually landed in the bank, what the insurer’s payment summary said, and what got posted to patient accounts.',
      },
      beginner: {
        heading: 'Three-Way Posting Check',
        body: 'When bank deposits equal ERA/EOB totals AND posted ledger batches, payments balance cleanly. Any leftover difference needs calm investigation—never a rushed "mystery write-off."',
        keyPoints: [
          'Unapplied cash sits temporarily while teams trace the right account—do not ignore aging unapplied balances.',
          'Large non-contractual adjustments or refunds require documented supervisor approval.',
        ],
      },
      intermediate: {
        heading: 'Segregation of Duties (SoD)',
        body: 'Strong internal controls split sensitive steps across different people: one team member posts receipts, another approves manual write-offs/refunds, and an independent role reconciles bank deposits.',
        keyPoints: [
          'Segregation of duties protects honest staff from false suspicion AND deters errors or misuse.',
          'Review duplicate-payment credit balances carefully so overpayments are addressed through compliant channels.',
        ],
      },
      professional: {
        heading: 'Targeted Post-Payment Audit Samples',
        body: 'Auditors sample paid claims for underpayments (payer paid below expected contract term), overpayments (duplicate payouts or credit balances), and adjustment-code accuracy to verify financial statements remain trustworthy.',
        operationalFocus: [
          'Require daily zero-variance closeout logs between deposit batches and PM posting totals.',
          'Track aging credit balances monthly for timely review and resolution.',
        ],
      },
      expert: {
        heading: 'End-to-End Revenue Integrity Controls',
        body: 'Linking claims auditing (front/mid-cycle) to payment reconciliation (back-end) closes blind spots—catching both silent under-posting errors and unauthorized adjustment patterns across multi-entity systems.',
        strategicConsiderations: [
          'Review refund/overpayment obligations directly with compliance counsel and current payer/federal rules.',
          'Document compensating controls when tiny clinics lack enough staff for full three-person segregation.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-099-1',
        title: 'Reconciliation Check & Segregation of Duties',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-099-recon' },
          { type: 'glossary-ref', termIds: ['term-payment-reconciliation', 'term-internal-control', 'term-billing-audit'] },
          {
            type: 'key-takeaways',
            items: [
              'Bank deposits, remittance totals, and posted ledger batches must reconcile cleanly.',
              'Investigate variances and aging unapplied cash—never force balances with unexplained write-offs.',
              'Separate posting, adjustment/refund approval, and bank reconciliation across different roles whenever possible.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-099-1',
        title: 'Catching a $150 Posting Variance (Fictional Math)',
        scenarioLabel: 'Fictional US Clinic Daily Close',
        context: 'Bank EFT deposit = $4,850. Posted claim payments in the ledger = $4,700. Variance = $150.',
        steps: [
          { label: 'Step 1', detail: 'Flags the $150 variance immediately rather than closing the batch as balanced.' },
          { label: 'Step 2', detail: 'Checks the ERA line items and discovers one fictional $150 line held in unapplied suspense awaiting account match.' },
          { label: 'Step 3', detail: 'Resolves the account match so posted total ($4,700 + $150 = $4,850) equals the bank deposit ($4,850).' },
        ],
        outcome: 'Closes daily reconciliation accurately with zero hidden balance errors.',
        educationalNote: 'Illustrative fictional math ONLY.',
      },
    ],
    tables: [
      {
        id: 'tbl-099-recon',
        caption: 'Key Financial Internal Controls in Claims & Payment Operations',
        headers: ['Control Area', 'Control Action', 'Risk Prevented'],
        rows: [
          ['Daily Deposit Match', 'Compare bank EFT/lockbox vs. ERA vs. posted batch', 'Lost, duplicated, or misposted funds'],
          ['Adjustment Approval', 'Tiered supervisor sign-off on non-contractual write-offs', 'Unauthorized balance hiding'],
          ['Credit Balance Log', 'Monthly review of overpayments & unapplied cash', 'Unresolved duplicate payouts or patient credits'],
          ['Segregation of Duties', 'Separate posting, refund approval, and bank reconciliation', 'Single-person error or misuse risk'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-payment-reconciliation', 'term-internal-control', 'term-billing-audit'],
    terminologyHighlights: [
      { abbr: 'SoD', term: 'Segregation of Duties', note: 'Splitting sensitive tasks so no single person creates, approves, and reconciles alone.' },
    ],
    relatedLessons: ['ule-096', 'ule-098', 'ule-101'],
    assessmentReferences: ['asmt-11-compliance-audit-risk'],
    flashcards: [
      { id: 'fc-099-1', front: 'If bank deposit = $2,000 and posted payments = $1,850, what is the reconciliation variance?', back: '$150 variance that must be investigated and traced—never ignored.', category: 'Controls' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-099-1',
        prompt: 'Why should one single employee NOT simultaneously receive payments, approve large refunds, AND reconcile the bank statement alone?',
        options: [
          'Lack of segregation of duties increases the risk of undetected errors or misuse.',
          'It uses twice as much paper.',
          'Insurer portals prohibit having more than one employee.',
          'Bank statements cannot be read by billing staff.',
        ],
        correctIndex: 0,
        explanation: 'Segregation of duties builds independent verification into sensitive financial workflows.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH7_MD27,
  },
  {
    lessonId: 'ule-100',
    slug: 'denial-auditing-root-cause-corrective-action',
    title: 'Denial Auditing, Root-Cause Analysis and Corrective Action',
    summary:
      'Moves teams past fixing one denied claim at a time—auditing denial trends, asking "Five Whys" to uncover true upstream root causes, and turning discoveries into lasting corrective actions.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-27',
      domainSlug: 'billing-auditing-qa-risk-management',
      domainTitle: 'Medical Billing Auditing, Quality Assurance and Risk Management',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-27-a',
      topicId: 'top-27-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Denial auditing paired with root-cause analysis uncovers WHY recurring denials happen upstream—replacing repetitive symptom fixes with targeted SOP updates, edits, and staff training.',
    learningObjectives: [
      'Separate isolated one-off denials from systemic recurring denial patterns.',
      'Apply a simple structured root-cause analysis (e.g., asking "Why?" iteratively) to fictional denial trends.',
      'Link verified root causes directly to upstream preventive fixes.',
    ],
    whatYouShouldStudyFirst: 'Review Claims Auditing, Payment Review and Reconciliation Controls (ule-099).',
    whatComesNext: 'Continue to RCM Risk Management and Internal Controls (ule-101).',
    prerequisites: ['ule-099'],
    previousLessonId: 'ule-099',
    nextLessonId: 'ule-101',
    explanations: {
      simple: {
        heading: 'Fix the Leak—Not Just the Puddle',
        body: 'Resubmitting one denied claim wipes up a puddle. Root-cause analysis looks upward to fix the dripping pipe—like an outdated checklist or missing front-desk step—so denials stop repeating.',
      },
      beginner: {
        heading: 'Grouping Denials by Root Cause',
        body: 'Instead of listing 40 unrelated accounts, denial auditors group issues by upstream stage: Registration/Eligibility, Authorization, Credentialing, Coding/Documentation, Claim Edit, or Payer Error.',
        keyPoints: [
          'Always separate front-end rejections from adjudicated denials before analyzing trends.',
          'Never invent specific CARC/RARC numbers when explaining conceptual categories.',
        ],
      },
      intermediate: {
        heading: 'Practical "Five Whys" Analysis',
        body: 'Asking "Why?" sequentially peels back surface symptoms (e.g., missing PA denial) to expose actionable system gaps (e.g., scheduler template lacked a PA flag for a newly added plan).',
        keyPoints: [
          'Stop digging only when you reach a process, tool, or training gap the team can actually fix.',
          'Confirm fixes with real data rather than assuming one reminder email solved it.',
        ],
      },
      professional: {
        heading: 'Closing the Prevention Loop Across Teams',
        body: 'Back-end denial teams share crisp, non-blaming trend briefs with front-desk, authorization, coding, and credentialing leads—pairing each top trend with an owner, target fix, and 30-day check.',
        operationalFocus: [
          'Prioritize high-volume, preventable denial categories over rare edge cases first.',
          'Check payer policy updates directly before appealing legitimate denials.',
        ],
      },
      expert: {
        heading: 'Cost-of-Rework Prioritization',
        body: 'Mature analytics teams combine denial frequency, rework labor, revenue-at-risk, and patient-experience friction to rank root-cause investments objectively—validating impact via pre/post cohorts with consistent denominators.',
        strategicConsiderations: [
          'Document clearly whether denial reductions stem from workflow fixes vs. changes in payer mix or volume.',
          'Escalate unexplained payer systematic underpayments/denials to contracting teams with factual claim packets.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-100-1',
        title: 'From Denial Symptom to Upstream Fix',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-100-rca' },
          { type: 'glossary-ref', termIds: ['term-root-cause-analysis', 'term-corrective-action', 'term-denial-prevention', 'term-billing-audit'] },
          {
            type: 'key-takeaways',
            items: [
              'Group recurring denials by upstream workflow stage to spot systemic patterns.',
              'Use structured questioning ("Five Whys") to pinpoint fixable process or system causes.',
              'Pair every root cause with a concrete owner and follow-up re-audit check.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-100-1',
        title: 'Five Whys on Recurring Outpatient Imaging Denials',
        scenarioLabel: 'Fictional US Clinic Denial Audit',
        context: 'Ten fictional commercial HMO imaging claims denied for missing prior authorization this month.',
        steps: [
          { label: 'Why 1?', detail: 'Claims went out without an approved PA number.' },
          { label: 'Why 2?', detail: 'Imaging was scheduled without running a PA check.' },
          { label: 'Why 3?', detail: 'The new commercial HMO plan was missing from the scheduler’s PA prompt list.' },
          { label: 'Fix', detail: 'Update the PA prompt table, review pending upcoming scans, and re-audit next month.' },
        ],
        outcome: 'Addresses the system configuration gap permanently instead of blaming front-desk staff.',
        educationalNote: 'Fictional RCA walkthrough; zero invented CARC codes.',
      },
    ],
    tables: [
      {
        id: 'tbl-100-rca',
        caption: 'Common Denial Categories Mapped to Upstream Root-Cause Owners',
        headers: ['Denial Stage Pattern', 'Typical Root Cause', 'Preventive Fix Example'],
        rows: [
          ['Inactive / Wrong Plan', 'Missed re-verification at check-in', 'Mandatory active card check & PM routing prompt'],
          ['Missing Prior Auth', 'Outdated PA list or unflagged order', 'Pre-service PA prompt & pending-status hold'],
          ['Provider Enrollment Gap', 'New clinician scheduled before effective date', 'Credentialing go-live gate in scheduling'],
          ['Missing Documentation', 'Unsigned or incomplete encounter note', 'Pre-bill hold & neutral CDI query workflow'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-root-cause-analysis', 'term-corrective-action', 'term-denial-prevention', 'term-billing-audit'],
    terminologyHighlights: [
      { abbr: 'RCA', term: 'Root-Cause Analysis', glossaryId: 'term-root-cause-analysis', note: 'Structured investigation identifying the underlying cause of recurring defects.' },
    ],
    relatedLessons: ['ule-097', 'ule-101', 'ule-102'],
    assessmentReferences: ['asmt-11-compliance-audit-risk'],
    flashcards: [
      { id: 'fc-100-1', front: 'What is the main goal of denial root-cause analysis?', back: 'To uncover and fix the upstream process, tool, or training gap causing recurring denials—not just rework single claims.', category: 'RCA' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-100-1',
        prompt: 'Ten fictional claims denied because a new payer was missing from the scheduling authorization checklist. Which action addresses the ROOT cause?',
        options: [
          'Update the scheduling authorization checklist, verify upcoming appointments, and re-audit next month.',
          'Send ten angry emails telling staff to "try harder."',
          'Write off all ten claims without reviewing why.',
          'Hide the denials from the monthly report.',
        ],
        correctIndex: 0,
        explanation: 'Updating the checklist fixes the underlying system gap so future encounters stop repeating the same denial.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH7_MD27,
  },
  {
    lessonId: 'ule-101',
    slug: 'rcm-risk-management-and-internal-controls',
    title: 'RCM Risk Management and Internal Controls',
    summary:
      'Teaches how revenue cycle teams identify, prioritize, and mitigate operational, financial, compliance, and security risks using simple risk registers paired with preventive and detective internal controls.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-27',
      domainSlug: 'billing-auditing-qa-risk-management',
      domainTitle: 'Medical Billing Auditing, Quality Assurance and Risk Management',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-27-a',
      topicId: 'top-27-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'RCM risk management systematically identifies what could harm accuracy, privacy, or revenue—prioritizing likelihood and impact so preventive and detective internal controls focus where they matter most.',
    learningObjectives: [
      'Categorize common RCM risks across Operational, Financial, Compliance, and Privacy/Security areas.',
      'Differentiate preventive controls (stop defects early) from detective controls (spot variances promptly).',
      'Read and maintain a simple educational risk register entry.',
    ],
    whatYouShouldStudyFirst: 'Review Denial Auditing, Root-Cause Analysis and Corrective Action (ule-100).',
    whatComesNext: 'Continue to Audit Reporting, Performance Monitoring and Remediation (ule-102).',
    prerequisites: ['ule-100'],
    previousLessonId: 'ule-100',
    nextLessonId: 'ule-102',
    explanations: {
      simple: {
        heading: 'Spot Trouble Before It Happens',
        body: 'Risk management asks four simple questions: What could go wrong? How likely is it? How big would the harm be? And what safety check keeps us protected?',
      },
      beginner: {
        heading: 'Preventive vs. Detective Controls',
        body: 'Preventive controls block problems upfront (like mandatory login passwords or pre-bill checklists). Detective controls catch problems that slip through (like daily deposit reconciliations or monthly audit samples).',
        keyPoints: [
          'Using BOTH preventive and detective checks creates layered defense.',
          'Never ignore small recurring "low-noise" warnings—they often point to bigger vulnerabilities.',
        ],
      },
      intermediate: {
        heading: 'Inside a Practical RCM Risk Register',
        body: 'A risk register lists each risk clearly—category, description, likelihood/impact rating (High/Medium/Low), existing controls, accountable owner, mitigation action, and next review date.',
        keyPoints: [
          'Risks change when clinics add new clinics, payers, vendors, or EHR updates.',
          'Prioritize high-likelihood, high-impact risks first instead of spreading energy thinly.',
        ],
      },
      professional: {
        heading: 'Integrating Risk Reviews into Operations',
        body: 'Operational directors review top open risks quarterly with Compliance, IT, Coding, and Finance—testing whether listed controls actually work in practice (control testing) rather than only existing on paper.',
        operationalFocus: [
          'Maintain clear contingency/downtime plans for clearinghouse or EHR outages.',
          'Escalate emerging regulatory or vendor-security risks promptly.',
        ],
      },
      expert: {
        heading: 'Risk Appetite & Layered Governance',
        body: 'Enterprise healthcare systems align RCM risk registers with organizational risk tolerance, pairing frontline ownership, compliance/QA oversight, and independent internal audit review ("three lines" concept).',
        strategicConsiderations: [
          'Avoid false precision—simple High/Medium/Low qualitative ratings are often more honest than invented scores.',
          'Verify statutory compliance obligations directly with qualified legal counsel.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-101-1',
        title: 'Sample Educational RCM Risk Register',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-101-risk' },
          { type: 'glossary-ref', termIds: ['term-risk-assessment', 'term-internal-control', 'term-quality-assurance'] },
          {
            type: 'key-takeaways',
            items: [
              'Effective risk management spans operational, financial, compliance, and privacy/security domains.',
              'Preventive controls reduce defects upfront; detective controls surface missed issues fast.',
              'A living risk register assigns real owners and periodic review dates.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-101-1',
        title: 'Pairing Preventive & Detective Controls for Offboarding',
        scenarioLabel: 'Fictional US Clinic Risk Entry',
        context: 'Risk: Former staff retaining active access to billing portals after leaving.',
        steps: [
          { label: 'Preventive', detail: 'Automated HR-to-IT termination checklist disables portal accounts on last day.' },
          { label: 'Detective', detail: 'Quarterly active-user audit catches any missed or orphaned account.' },
        ],
        outcome: 'Layered defense protects confidentiality and audit integrity.',
        educationalNote: 'Fictional educational risk-control example.',
      },
    ],
    tables: [
      {
        id: 'tbl-101-risk',
        caption: 'Illustrative RCM Risk Register Snapshot (Fictional Educational Example)',
        headers: ['Risk Category', 'Risk Description', 'Level (Qualitative)', 'Preventive / Detective Control', 'Owner'],
        rows: [
          ['Compliance', 'New clinician billed before enrollment effective date', 'High', 'Scheduling go-live gate / monthly denial sample', 'Credentialing Lead'],
          ['Privacy / Security', 'Phishing credential theft targeting billing inbox', 'High', 'MFA + training / IT alert monitoring', 'InfoSec / IT'],
          ['Financial', 'Unreconciled EFT deposit variance left unposted', 'Medium', 'Posting SOP / daily deposit reconciliation', 'AR / Posting Lead'],
          ['Operational', 'Recurring missing-PA denials on new plan', 'Medium', 'PA checklist update / monthly trend review', 'Pre-Service Manager'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-risk-assessment', 'term-internal-control', 'term-quality-assurance'],
    terminologyHighlights: [
      { abbr: 'Preventive', term: 'Preventive Control', note: 'Safeguard designed to stop an error or unauthorized action before it happens.' },
      { abbr: 'Detective', term: 'Detective Control', note: 'Safeguard designed to uncover errors, variances, or incidents quickly after they occur.' },
    ],
    relatedLessons: ['ule-091', 'ule-099', 'ule-100', 'ule-102'],
    assessmentReferences: ['asmt-11-compliance-audit-risk'],
    flashcards: [
      { id: 'fc-101-1', front: 'Is daily bank-deposit reconciliation a preventive control or a detective control?', back: 'Detective control—it spots variances promptly after deposits and postings occur.', category: 'Risk' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-101-1',
        prompt: 'Which combination best illustrates a preventive control paired with a detective control?',
        options: [
          'A pre-bill checklist (preventive) paired with a monthly sample billing audit (detective).',
          'Skipping both checklists and audits forever.',
          'Two identical unreviewed spreadsheets with no owner.',
          'Guessing passwords and hiding error logs.',
        ],
        correctIndex: 0,
        explanation: 'Preventive controls catch defects upfront while detective audits verify ongoing effectiveness.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH7_MD27,
  },
  {
    lessonId: 'ule-102',
    slug: 'audit-reporting-performance-monitoring-remediation',
    title: 'Audit Reporting, Performance Monitoring and Remediation',
    summary:
      'Shows how to write clear, objective audit reports, structure realistic Corrective Action Plans (CAPs) with named owners and milestones, monitor KPI trends honestly, and close the loop with re-audits.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-27',
      domainSlug: 'billing-auditing-qa-risk-management',
      domainTitle: 'Medical Billing Auditing, Quality Assurance and Risk Management',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-27-a',
      topicId: 'top-27-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Clear audit reporting translates objective findings into prioritized Corrective Action Plans (CAPs) with named owners, milestones, fair metrics, and scheduled re-audits to verify real remediation.',
    learningObjectives: [
      'Structure a concise, neutral audit summary separating scope, facts, risk level, and recommendations.',
      'Build a complete Corrective Action Plan (CAP) containing action, owner, milestone, and verification method.',
      'Explain why an audit finding should NOT be marked "closed" until follow-up verification confirms improvement.',
    ],
    whatYouShouldStudyFirst: 'Review RCM Risk Management and Internal Controls (ule-101).',
    whatComesNext: 'Continue to Continuous Improvement and Healthcare Quality Culture (ule-103).',
    prerequisites: ['ule-101'],
    previousLessonId: 'ule-101',
    nextLessonId: 'ule-103',
    explanations: {
      simple: {
        heading: 'Turn Findings into Finished Fixes',
        body: 'Finding an error is only halfway done. A good report explains clearly what was found, assigns someone to fix it by a clear date, and checks again later to prove the fix actually worked.',
      },
      beginner: {
        heading: 'Anatomy of an Audit Report & CAP',
        body: 'Every clear audit report answers: What did we review (scope)? What objective criteria did we use? What did we find (facts, no blame)? And what Corrective Action Plan fixes it?',
        keyPoints: [
          'Every CAP item needs: (1) Specific fix, (2) Named owner, (3) Target date, and (4) Verification check.',
          'Keep language objective and professional—describe the gap, never attack individuals.',
        ],
      },
      intermediate: {
        heading: 'Tracking Remediation Without Closing Too Early',
        body: 'Writing a new SOP or holding a 10-minute huddle does NOT equal remediation. Track status honestly: Open → Action In Progress → Pending Re-Audit → Verified Closed.',
        keyPoints: [
          'Use consistent denominators when tracking monthly error-rate indicators.',
          'Escalate overdue CAP milestones transparently instead of quietly shifting dates.',
        ],
      },
      professional: {
        heading: 'Executive-Ready Monitoring Snapshots',
        body: 'Leadership appreciates crisp 1-page dashboards summarizing open high-risk items, aging CAP milestones, verified closures, and repeat-finding alerts—backed by reproducible source worksheets.',
        operationalFocus: [
          'Re-audit using a fresh sample (not the old repaired claims) to test true prevention.',
          'Link systemic compliance findings directly to compliance-committee minutes.',
        ],
      },
      expert: {
        heading: 'Sustained Assurance & Honest Metrics',
        body: 'Avoid vanity dashboards that inflate "100% resolved" by closing findings prematurely. Transparent reporting of partial progress, dependencies, and control-retest outcomes builds durable executive and external credibility.',
        strategicConsiderations: [
          'Clearly label illustrative benchmarks as educational examples—never invent universal industry pass scores.',
          'Preserve versioned audit trails of CAP approvals and closure evidence.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-102-1',
        title: 'Closed-Loop Remediation & CAP Structure',
        blocks: [
          { type: 'diagram', diagramId: 'diag-102-loop' },
          { type: 'comparison-table', tableId: 'tbl-102-cap' },
          { type: 'glossary-ref', termIds: ['term-corrective-action', 'term-remediation', 'term-billing-audit', 'term-risk-assessment'] },
          {
            type: 'key-takeaways',
            items: [
              'Strong audit reports separate objective scope, criteria, factual findings, and prioritized recommendations.',
              'Every CAP action requires a named owner, target milestone, and objective verification method.',
              'Findings remain Pending Re-Audit until a fresh check confirms the fix worked.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-102-1',
        title: 'Closing a Finding with Re-Audit Evidence',
        scenarioLabel: 'Fictional US Clinic CAP Example',
        context: 'Audit finding: 4 of 15 fictional registration packets lacked verified active plan IDs.',
        steps: [
          { label: 'Immediate Fix', detail: 'Verify and update the 4 affected records safely prior to billing.' },
          { label: 'Preventive CAP', detail: 'Add required PM field check + brief intake refresher (Owner: Access Lead; Milestone: 2 weeks).' },
          { label: 'Verification', detail: 'Fresh re-audit of 15 new visits next month confirms gap reduced; marks Verified Closed.' },
        ],
        outcome: 'Proves lasting correction rather than merely fixing four isolated accounts.',
        educationalNote: 'Fictional CAP walkthrough only.',
      },
    ],
    tables: [
      {
        id: 'tbl-102-cap',
        caption: 'Essential Columns of a Corrective Action Plan (CAP)',
        headers: ['CAP Field', 'Purpose', 'Example (Fictional)'],
        rows: [
          ['Finding ID & Root Cause', 'Links action directly to verified gap', 'CAP-04: Outdated payer routing dropdown'],
          ['Corrective Action', 'Immediate fix + upstream prevention', 'Retire legacy payer IDs & add check prompt'],
          ['Accountable Owner', 'One clear person driving completion', 'Revenue Systems Lead'],
          ['Target Milestone', 'Realistic completion checkpoint', '2 weeks from approval'],
          ['Verification Method', 'Objective proof required before closing', 'Fresh 15-claim sample re-audit shows fix'],
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-102-loop',
        kind: 'audit-qa-remediation-loop',
        title: 'Audit Reporting & Verified Remediation Loop',
        description: 'Reinforces that Corrective Action Plans close only after fresh re-audit verification confirms improvement.',
        caption: 'Educational US quality-improvement cycle. Not legal advice.',
        accessibleSummary: 'Four-stage loop connecting Audit & Scope, QA Findings & Root Cause, Corrective Action Plan, and Re-Audit & Continuous Improvement.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-corrective-action', 'term-remediation', 'term-billing-audit', 'term-risk-assessment'],
    terminologyHighlights: [
      { abbr: 'CAP', term: 'Corrective Action Plan', glossaryId: 'term-corrective-action', note: 'Tracked plan assigning owners, milestones, and verification checks to resolve findings.' },
    ],
    relatedLessons: ['ule-096', 'ule-100', 'ule-101', 'ule-103'],
    assessmentReferences: ['asmt-11-compliance-audit-risk'],
    flashcards: [
      { id: 'fc-102-1', front: 'When should an audit finding honestly be marked "Verified Closed"?', back: 'Only AFTER a follow-up re-audit or objective verification test confirms the corrective action actually resolved the gap.', category: 'Remediation' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-102-1',
        prompt: 'Which CAP is genuinely complete?',
        options: [
          'Includes root cause, specific preventive fix, single accountable owner, target date, and fresh re-audit verification step.',
          'Says "Team will be more careful" with no owner or date.',
          'Marks the item closed immediately after writing an email.',
          'Blames an individual without updating any workflow control.',
        ],
        correctIndex: 0,
        explanation: 'Accountability, specificity, timelines, and independent verification turn intentions into verified remediation.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_PI, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH7_MD27,
  },
  {
    lessonId: 'ule-103',
    slug: 'continuous-improvement-healthcare-quality-culture',
    title: 'Continuous Improvement and Healthcare Quality Culture',
    summary:
      'Brings compliance, privacy, security, auditing, QA, and risk management together into a sustainable quality culture—where speaking up is safe, learning is ongoing, and every team improves systems together.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-27',
      domainSlug: 'billing-auditing-qa-risk-management',
      domainTitle: 'Medical Billing Auditing, Quality Assurance and Risk Management',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-27-a',
      topicId: 'top-27-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 15,
    oneLineDefinition:
      'A healthcare quality culture empowers every RCM team member to spot friction safely, test small improvements objectively, share lessons across departments, and sustain ethical accuracy over time.',
    learningObjectives: [
      'Explain how psychological safety and non-punitive reporting fuel faster error detection.',
      'Connect Plan-Do-Study-Act (PDSA) style iterative learning to everyday billing improvements.',
      'Summarize how ethics, privacy, compliance, QA, and auditing reinforce each other across the full revenue cycle.',
    ],
    whatYouShouldStudyFirst: 'Review Audit Reporting, Performance Monitoring and Remediation (ule-102).',
    whatComesNext: 'Apply your skills in the Batch 7 Training Lab simulations and Compliance, Auditing & Risk assessment (asmt-11).',
    prerequisites: ['ule-102'],
    previousLessonId: 'ule-102',
    nextLessonId: 'ule-104',
    explanations: {
      simple: {
        heading: 'Getting Better a Little Bit Every Week',
        body: 'In a healthy billing team, people do not hide mistakes—they share what went wrong, test a better checklist or step together, and keep improving for patients and coworkers alike.',
      },
      beginner: {
        heading: 'Why Culture Matters as Much as Rules',
        body: 'Even the best policies fail if employees feel scared to ask questions. Teams that reward curiosity, accuracy, and respectful handoffs catch issues much earlier than blame-driven teams.',
        keyPoints: [
          'Fix broken systems first—not just blaming people working inside broken systems.',
          'Small, tested workflow improvements stick longer than sudden chaotic overhauls.',
        ],
      },
      intermediate: {
        heading: 'Iterative Improvement Cycles (PDSA Concept)',
        body: 'Plan a small targeted fix (e.g., cleaner eligibility script), Do a short trial, Study the actual outcomes honestly, and Act—standardize what worked or adjust what did not.',
        keyPoints: [
          'Cross-team huddles connect front-desk, auth, coding, billing, posting, and AR insights.',
          'Document winning changes cleanly inside version-controlled SOPs.',
        ],
      },
      professional: {
        heading: 'Sustaining Momentum Across Annual Cycles',
        body: 'Quality leaders pair quarterly training refreshers, clear career-growth recognition for QA champions, and open feedback loops with IT/vendors so improvements survive staff turnover and payer changes.',
        operationalFocus: [
          'Celebrate verified denial reductions and clean-audit milestones publicly with teams.',
          'Keep SOP libraries pruned so outdated instructions do not linger.',
        ],
      },
      expert: {
        heading: 'Integrating Compliance, Quality & Revenue Integrity',
        body: 'At organizational scale, compliance (doing what is right), security (protecting data), auditing/QA (verifying accuracy), and risk management (anticipating harm) operate as one cohesive revenue-integrity ecosystem—never competing silos.',
        strategicConsiderations: [
          'Revisit quality metrics periodically to prevent unintended incentives (e.g., speed over accuracy).',
          'Remember: continuous improvement education supports learner readiness—it never replaces formal legal, privacy, or clinical oversight.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-103-1',
        title: 'From Blame Culture to Quality Culture',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-103-culture' },
          { type: 'glossary-ref', termIds: ['term-quality-assurance', 'term-remediation', 'term-corrective-action', 'term-healthcare-compliance'] },
          {
            type: 'key-takeaways',
            items: [
              'Safe speaking-up surfaces privacy, security, and billing issues early when fixes are simplest.',
              'Small, measured improvements (Plan-Do-Study-Act) sustain higher accuracy than one-time memos.',
              'Compliance, privacy, security, QA, auditing, and risk management reinforce one another continuously.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-103-1',
        title: 'Cross-Team Huddle Cutting Repeat Rejections',
        scenarioLabel: 'Fictional US Clinic Quality Circle',
        context: 'Front-desk, coding, and AR leads run a 20-minute monthly huddle reviewing the top two repeating rework themes.',
        steps: [
          { label: 'Plan & Do', detail: 'Pilot one clearer check-in card-scan step at two desks for two weeks.' },
          { label: 'Study & Act', detail: 'Confirm fewer demographic rejections in the pilot, update the clinic SOP, and share with all desks.' },
        ],
        outcome: 'Improves first-pass accuracy collaboratively with zero blame.',
        educationalNote: 'Fictional quality-improvement example.',
      },
    ],
    tables: [
      {
        id: 'tbl-103-culture',
        caption: 'Blame-Driven Habits vs. Healthcare Quality Culture',
        headers: ['Situation', 'Blame-Driven Habit', 'Quality-Culture Habit'],
        rows: [
          ['Honest Mistake', 'Hidden out of fear of punishment', 'Reported early so systems & training improve'],
          ['Recurring Denials', 'Single claims reworked quietly forever', 'Root-cause huddle fixes upstream process'],
          ['Audit Finding', 'Treated as personal attack', 'Viewed as objective roadmap to safer controls'],
          ['Policy Updates', 'Static binder ignored on a shelf', 'Brief role-based refreshers & living SOPs'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-quality-assurance', 'term-remediation', 'term-corrective-action', 'term-healthcare-compliance'],
    terminologyHighlights: [
      { abbr: 'PDSA', term: 'Plan–Do–Study–Act', note: 'Simple iterative cycle for testing and scaling small quality improvements.' },
    ],
    relatedLessons: ['ule-095', 'ule-097', 'ule-102'],
    assessmentReferences: ['asmt-11-compliance-audit-risk'],
    flashcards: [
      { id: 'fc-103-1', front: 'Why does a blame-free reporting culture reduce long-term billing and privacy risk?', back: 'Because staff surface defects, near-misses, and workflow friction early—before minor gaps compound into serious harm.', category: 'Quality Culture' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-103-1',
        prompt: 'Which practice best exemplifies a continuous-improvement quality culture in RCM?',
        options: [
          'Testing a small SOP update collaboratively, checking real results objectively, and scaling what works.',
          'Penalizing staff who report phishing emails or billing glitches.',
          'Ignoring audit trends until an external review arrives.',
          'Keeping outdated instructions posted to avoid edits.',
        ],
        correctIndex: 0,
        explanation: 'Collaborative testing, objective measurement, and safe reporting sustain lasting accuracy and compliance.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_OIG_FWA, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH7_MD27,
  },
];
