import type { SimulationScenario } from '../../types/trainingLab';

/**
 * Curriculum Batch 9 (Prompt 19) — 3 original fictional US Training Lab simulations
 * covering EHR-to-Billing Workflow, RCM Automation Review, and AI-Assisted Denial Analysis
 * across existing categories (keeps LAB_CATEGORIES === 21).
 */
export const SIMULATIONS_BATCH_9: SimulationScenario[] = [
  {
    id: 'sim-28-ehr-to-billing-workflow',
    slug: 'ehr-to-billing-workflow-review',
    number: '28',
    title: 'EHR-to-Billing Workflow & Encounter Handoff Review',
    categoryId: 'cat-billing-workflow',
    difficulty: 'Intermediate',
    estimatedMinutes: 12,
    summary:
      'Review fictional patient and encounter records moving from EHR to PM/billing, catch missing or inconsistent administrative data, trace workflow dependencies, and decide why a draft claim must be held for review.',
    introContext:
      'You are reviewing morning charge-bridge holds at fictional Meadowbrook Specialty Clinic (US). An encounter appears in the EHR-to-PM queue with three discrepancies across scheduling, clinical documentation, and interface mapping.',
    instructions: [
      'Spot every missing or inconsistent administrative/clinical field blocking clean claim creation.',
      'Order the encounter-to-claim workflow dependencies correctly.',
      'Choose the compliant hold rationale and owner handoff action.',
    ],
    learningObjectives: [
      'Trace realistic scheduling, registration, clinical-note, charge-capture, and claim-scrubbing dependencies.',
      'Recognize unsigned notes, stale insurance IDs, and unmapped location records as valid hold triggers.',
      'Explain clearly why a claim must pause in review rather than bypass controls.',
    ],
    prerequisites: ['ule-123', 'ule-124', 'ule-125', 'ule-126'],
    workflowDiagram: 'claim-lifecycle',
    fictionalRecord: {
      title: 'Fictional Encounter-to-PM Handoff Snapshot — Meadowbrook Clinic (US)',
      disclaimer:
        'Educational simulation ONLY. Fictional patient, encounter, and system records — zero real PHI or vendor screens.',
      table: {
        caption: 'Draft Encounter Record #ENC-9042 (Fictional)',
        headers: ['System Field', 'Recorded Value', 'Status / Flag'],
        rows: [
          ['Patient Match', 'Alex Rivera (DOB 04/12/1984) — 2 active MRNs found', 'Duplicate risk'],
          ['Insurance Policy', 'Last verified 14 months ago (portal card photo unread)', 'Stale coverage'],
          ['EHR Encounter Note', 'Progress note status: DRAFT (unsigned)', 'Missing signature'],
          ['Charge-Bridge Site ID', 'CLIN-NORTH → PM Table: Unmapped', 'Interface hold'],
          ['Scheduled Visit Type', 'Outpatient follow-up (DOS 06/10/2026)', 'Complete'],
        ],
      },
    },
    steps: [
      {
        id: 's28-missing',
        title: 'Identify Administrative & Handoff Problems',
        skill: 'missing-info',
        points: 35,
        hint: 'Check every field that creates identity, coverage, documentation, or mapping risk.',
        task: {
          kind: 'multi-select',
          instruction: 'Select EVERY issue inside Encounter #ENC-9042 that prevents clean claim release right now.',
          options: [
            { id: 'd1', label: 'Two active MRNs exist — duplicate patient identity risk must be reviewed by HIM' },
            { id: 'd2', label: 'Insurance was last verified 14 months ago with an unread updated portal card photo' },
            { id: 'd3', label: 'EHR encounter note is still in DRAFT (unsigned) status' },
            { id: 'd4', label: 'Charge-bridge site ID "CLIN-NORTH" is unmapped inside the PM master table' },
            { id: 'd5', label: 'Scheduled visit type lists Outpatient follow-up with valid DOS' },
          ],
          correctOptionIds: ['d1', 'd2', 'd3', 'd4'],
          explanation: 'Duplicate MRNs, stale coverage, unsigned clinical notes, and unmapped master-table IDs are all legitimate upstream blockers.',
        },
      },
      {
        id: 's28-order',
        title: 'Sequence Encounter-to-Claim Dependencies',
        skill: 'sequence',
        points: 35,
        hint: 'Follow the logical dependency chain from patient identity through submission.',
        task: {
          kind: 'workflow-order',
          instruction: 'Arrange the five EHR-to-billing steps in the correct dependency order.',
          steps: [
            { id: 'o1', label: 'Verify patient identity (single MRN), demographics, and active insurance coverage' },
            { id: 'o2', label: 'Complete and sign the clinical encounter note inside the EHR' },
            { id: 'o3', label: 'Pass validated encounter data across the mapped charge bridge into PM' },
            { id: 'o4', label: 'Run pre-submission claim scrubbing and resolve any edit holds' },
            { id: 'o5', label: 'Transmit claim batch to clearinghouse and monitor acknowledgements' },
          ],
          correctOrder: ['o1', 'o2', 'o3', 'o4', 'o5'],
          explanation: 'Each downstream step depends on verified identity, signed documentation, clean mapping, scrubbing, and tracked transmission.',
        },
      },
      {
        id: 's28-hold',
        title: 'Select the Compliant Hold Rationale',
        skill: 'decision-making',
        points: 30,
        hint: 'Never push incomplete or unmapped encounters past hold controls.',
        task: {
          kind: 'single-choice',
          instruction: 'Why should Encounter #ENC-9042 remain in a tracked HOLD queue instead of being transmitted immediately?',
          options: [
            { id: 'h', label: 'Submitting with unresolved identity, coverage, signature, and site-mapping defects risks patient-record errors, rejections, and compliance failures — route each defect to its authorized owner' },
            { id: 's', label: 'Submit now and fix the unsigned note later only if the payer notices' },
            { id: 'm', label: 'Merge both MRNs casually yourself without HIM policy review' },
            { id: 'd', label: 'Delete the charge-bridge error log to clear the queue' },
          ],
          correctOptionId: 'h',
          explanation: 'Hold queues protect data integrity, compliance, and first-pass claim quality while owners clear upstream blockers cleanly.',
        },
      },
    ],
    linkedLessonIds: ['ule-122', 'ule-123', 'ule-124', 'ule-125', 'ule-126'],
    linkedGlossaryIds: ['term-ehr', 'term-practice-management-system', 'term-data-mapping', 'term-patient-portal', 'term-audit-trail'],
    skillsCovered: ['missing-info', 'sequence', 'decision-making'],
    dataNotice:
      'Educational simulation using 100% fictional records. Zero real PHI, vendor screens, or payer identifiers.',
  },
  {
    id: 'sim-29-rcm-automation-review',
    slug: 'rcm-automation-exception-and-oversight-review',
    number: '29',
    title: 'RCM Automation Output Review, Exceptions & Escalation',
    categoryId: 'cat-rcm-analysis',
    difficulty: 'Intermediate',
    estimatedMinutes: 12,
    summary:
      'Evaluate fictional outputs from RPA bots, eligibility orchestration, and IDP extraction; distinguish safe low-risk automation from tasks requiring human-in-the-loop review; and select proper escalation actions.',
    introContext:
      'You are performing the morning automation-governance check at fictional Harborlight Health Group (US). Four automated jobs finished overnight with mixed results.',
    instructions: [
      'Spot every exception, low-confidence extraction, or processing failure in the job log.',
      'Separate safe automated actions from high-impact decisions requiring human review.',
      'Select the safest escalation response for a broken payer-status bot.',
    ],
    learningObjectives: [
      'Review automated job outputs critically rather than assuming green batch runs mean clean data.',
      'Route timeouts, low-confidence OCR/IDP reads, and bot UI errors to manual fallback queues.',
      'Apply human-in-the-loop guardrails to high-impact billing and coding decisions.',
    ],
    prerequisites: ['ule-128', 'ule-129', 'ule-131', 'ule-132', 'ule-134'],
    workflowDiagram: 'payment-lifecycle',
    fictionalRecord: {
      title: 'Fictional Overnight Automation Run Summary — Harborlight Group (US)',
      disclaimer:
        'Educational simulation ONLY. Fictional automated logs — zero real vendor tools, PHI, or payer portals.',
      table: {
        caption: 'Overnight Job Log (4 Automated Tasks)',
        headers: ['Job ID', 'Task Type', 'Reported Output', 'Control Flag'],
        rows: [
          ['AUTO-01', 'Eligibility Batch (EDI)', '18 verified active; 4 returned "Response Timed Out"', 'Partial failure'],
          ['AUTO-02', 'IDP Fax Extraction', 'Member ID "A8B40?19" extracted at 52% confidence (blurry scan)', 'Low confidence'],
          ['AUTO-03', 'RPA Claim-Status Bot', '92% returned "Unknown Page Element" after payer redesign', 'System breakage'],
          ['AUTO-04', 'GenAI Coding Draft Bot', 'Proposed auto-submitting high-complexity modifier changes with zero coder review', 'Policy violation'],
        ],
      },
    },
    steps: [
      {
        id: 's29-flags',
        title: 'Identify Every Automation Exception & Risk',
        skill: 'missing-info',
        points: 35,
        hint: 'Check timeouts, low-confidence scans, broken bots, and missing human oversight.',
        task: {
          kind: 'multi-select',
          instruction: 'Which items in the overnight log MUST pause for human intervention or remediation?',
          options: [
            { id: 'e1', label: 'AUTO-01: The 4 "Response Timed Out" eligibility inquiries (do NOT assume active)' },
            { id: 'e2', label: 'AUTO-02: Low-confidence (52%) blurry member ID extraction before touching any chart' },
            { id: 'e3', label: 'AUTO-03: RPA bot returning 92% "Unknown Page Element" after portal redesign' },
            { id: 'e4', label: 'AUTO-04: Proposed autonomous modifier submission bypassing certified coder review' },
          ],
          correctOptionIds: ['e1', 'e2', 'e3', 'e4'],
          explanation: 'All four items represent unsafe states: incomplete verification, doubtful OCR extraction, broken UI automation, and missing HITL oversight.',
        },
      },
      {
        id: 's29-safe',
        title: 'Separate Safe Automation from Human-Required Decisions',
        skill: 'operational-concepts',
        points: 35,
        hint: 'Low-risk routing differs sharply from autonomous coding or coverage assumptions.',
        task: {
          kind: 'single-choice',
          instruction: 'Which workflow below is APPROPRIATE to run automatically with audit logging and exception alerts?',
          options: [
            { id: 's', label: 'Routing incoming fax PDFs into provisional review queues while holding low-confidence or mismatched files for human QA' },
            { id: 'a', label: 'Auto-marking timed-out eligibility checks as Active Coverage' },
            { id: 'c', label: 'Autonomously finalizing medical-necessity coding changes with zero human review' },
            { id: 'w', label: 'Auto-writing off unexplained short payments above $500' },
          ],
          correctOptionId: 's',
          explanation: 'Provisional routing with confidence-based human QA accelerates work without automating high-impact judgment calls.',
        },
      },
      {
        id: 's29-escalate',
        title: 'Escalate the Broken RPA Bot Safely',
        skill: 'decision-making',
        points: 30,
        hint: 'Stop corrupted updates immediately, switch to manual fallback, and notify the owner.',
        task: {
          kind: 'single-choice',
          instruction: 'How should you respond to AUTO-03 (RPA bot failing 92% of lookups after a portal layout update)?',
          options: [
            { id: 'p', label: 'Pause the bot immediately, activate the manual status-check fallback queue, log an IT/vendor ticket, and re-test before restarting' },
            { id: 'i', label: 'Leave it running overnight hoping it fixes itself' },
            { id: 'd', label: 'Disable error alerts so morning reports look green' },
            { id: 'u', label: 'Bypass portal login security prompts with a shared personal password' },
          ],
          correctOptionId: 'p',
          explanation: 'Pausing faulty bots protects account histories while manual fallback and controlled re-testing maintain safe operations.',
        },
      },
    ],
    linkedLessonIds: ['ule-128', 'ule-129', 'ule-131', 'ule-132', 'ule-134'],
    linkedGlossaryIds: ['term-rpa', 'term-idp', 'term-automation-exception-handling', 'term-human-in-the-loop', 'term-ai-governance'],
    skillsCovered: ['missing-info', 'operational-concepts', 'decision-making'],
    dataNotice:
      'Educational simulation using strictly fictional run logs. No real bots, PHI, or vendor endorsements.',
  },
  {
    id: 'sim-30-ai-assisted-denial-analysis',
    slug: 'ai-assisted-denial-analysis-and-validation',
    number: '30',
    title: 'AI-Assisted Denial Analysis & Evidence Validation',
    categoryId: 'cat-denials',
    difficulty: 'Advanced',
    estimatedMinutes: 12,
    summary:
      'Review fictional denial patterns alongside an AI-generated summary, catch unsupported or hallucinated AI conclusions, verify findings against actual evidence, and choose compliant human corrective actions.',
    introContext:
      'At fictional Riverbend Outpatient Partners (US), a pilot AI tool summarized a batch of 20 commercial denials and proposed an immediate corrective plan. Your job is to fact-check the AI before any action is taken.',
    instructions: [
      'Compare the AI’s drafted summary against the actual fictional evidence table.',
      'Spot every unsupported conclusion, unverified citation, or unsafe recommendation.',
      'Choose the evidence-backed human review and corrective action.',
    ],
    learningObjectives: [
      'Identify hallucinations, correlation-as-causation errors, and missing policy context in AI summaries.',
      'Validate denial root causes using primary EOB/ERA records and interface/attachment checks.',
      'Select accountable human-in-the-loop remediation and feedback logging.',
    ],
    prerequisites: ['ule-130', 'ule-133', 'ule-134', 'ule-135'],
    workflowDiagram: 'denial-workflow',
    fictionalRecord: {
      title: 'Fictional AI Denial Brief vs. Source Audit Evidence — Riverbend (US)',
      disclaimer:
        'Educational simulation ONLY. Fictional claims, AI text, and outcomes — zero real PHI, payer policies, or CARC codes.',
      table: {
        caption: 'Side-by-Side Comparison (20 Flagged Denials)',
        headers: ['Source', 'Statement / Observed Fact'],
        rows: [
          ['AI Pilot Summary', '"100% caused by poor physician notes. Auto-write off all 20 balances immediately."'],
          ['AI Policy Citation', 'References "Commercial Payer Bulletin #999-XYZ" (not found in official portal)'],
          ['Actual ERA/Packet Audit (18/20)', 'Claims transmitted without a newly required payer attachment routing flag after a PM table update'],
          ['Actual ERA/Packet Audit (2/20)', 'Prior authorization expired 2 days before rescheduled visit date'],
        ],
      },
    },
    steps: [
      {
        id: 's30-errors',
        title: 'Spot Unsupported AI Conclusions',
        skill: 'missing-info',
        points: 35,
        hint: 'Check the AI claim against the actual 20-claim audit evidence.',
        task: {
          kind: 'multi-select',
          instruction: 'Which elements of the AI Pilot Summary are UNSUPPORTED, hallucinated, or unsafe?',
          options: [
            { id: 'u1', label: 'Claiming "100% caused by poor physician notes" when 18/20 were a PM attachment-routing gap and 2/20 were expired PAs' },
            { id: 'u2', label: 'Citing "Commercial Payer Bulletin #999-XYZ" that cannot be found in official payer records' },
            { id: 'u3', label: 'Recommending automatic write-off of all 20 balances without human investigation' },
            { id: 'u4', label: 'Validating root cause against actual ERA/packet evidence before acting' },
          ],
          correctOptionIds: ['u1', 'u2', 'u3'],
          explanation: 'The AI misattributed root cause, hallucinated a citation, and proposed unsafe blanket write-offs.',
        },
      },
      {
        id: 's30-root',
        title: 'Confirm Verified Primary Root Cause',
        skill: 'accuracy',
        points: 35,
        hint: 'Base your conclusion on the 20 audited claims—not the AI narrative.',
        task: {
          kind: 'single-choice',
          instruction: 'Based strictly on the audited source evidence, what drove MOST (18 of 20) of these denials?',
          options: [
            { id: 'r', label: 'A PM table update dropped a required payer attachment routing flag — an administrative/system setup issue' },
            { id: 'c', label: 'Clinician narrative quality failures across all 20 visits' },
            { id: 'p', label: 'Bulletin #999-XYZ eliminating outpatient coverage' },
            { id: 'z', label: 'No identifiable cause exists' },
          ],
          correctOptionId: 'r',
          explanation: 'Actual source evidence shows 18 of 20 denials stemmed from a missing routing flag after a PM update, plus 2 expired PAs.',
        },
      },
      {
        id: 's30-action',
        title: 'Choose Compliant Human Remediation & Governance',
        skill: 'decision-making',
        points: 30,
        hint: 'Fix the verified root causes, handle the 2 PA cases separately, and log the AI error for governance.',
        task: {
          kind: 'single-choice',
          instruction: 'What is the best human-in-the-loop corrective plan?',
          options: [
            { id: 'a', label: 'Fix and test the PM attachment routing flag, review recoverable claims per actual payer rules, review the 2 expired PAs with Access, and log the AI’s false summary & hallucinated citation for pilot governance' },
            { id: 'b', label: 'Paste the patient records into a public chatbot for a second opinion' },
            { id: 'c', label: 'Follow the AI’s write-off command and reprimand clinicians' },
            { id: 'd', label: 'Approve future AI summaries automatically with zero human verification' },
          ],
          correctOptionId: 'a',
          explanation: 'Evidence-backed remediation fixes real system/PA gaps while recording AI failures to guide safe governance.',
        },
      },
    ],
    linkedLessonIds: ['ule-130', 'ule-133', 'ule-134', 'ule-135'],
    linkedGlossaryIds: ['term-generative-ai', 'term-predictive-analytics', 'term-human-in-the-loop', 'term-ai-governance', 'term-audit-trail'],
    skillsCovered: ['missing-info', 'accuracy', 'decision-making'],
    dataNotice:
      'Educational simulation using 100% fictional audit data and synthetic AI output. Zero real PHI or payer bulletins.',
  },
];
