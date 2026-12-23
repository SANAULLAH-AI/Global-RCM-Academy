import type { SimulationScenario } from '../../types/trainingLab';

export const SIMULATIONS_PART_2: SimulationScenario[] = [
  {
    id: 'sim-05-claim-preparation',
    slug: 'claim-preparation-cms1500-vs-ub04',
    number: '05',
    title: 'Claim Preparation & Format Check',
    categoryId: 'cat-claim-prep',
    difficulty: 'Intermediate',
    estimatedMinutes: 10,
    summary:
      'Audit a fictional professional claim draft prior to submission, distinguish CMS-1500 from UB-04 operational purposes, and sequence core claim preparation steps.',
    introContext:
      'Before releasing a batch of outpatient physician charges at Cedar Grove Medical (fictional), you run a manual pre-submission claim review. Catch missing or inconsistent items so the claim has the best chance of passing clearinghouse scrubbing on the first pass.',
    instructions: [
      'Review every line of the Fictional Professional Claim Draft for formatting gaps or mismatched fields.',
      'Flag only real inconsistencies—avoid flagging complete, valid fields.',
      'Confirm the appropriate claim form concept (CMS-1500 vs. UB-04) and sequence the claim preparation workflow.',
    ],
    learningObjectives: [
      'Spot missing and inconsistent claim-header and service-line fields before submission.',
      'Explain the high-level purpose difference between CMS-1500 and UB-04 claim formats.',
      'Sequence end-to-end claim preparation steps from charge review to submission.',
    ],
    prerequisites: ['Charge Entry basics'],
    workflowDiagram: 'claim-lifecycle',
    fictionalRecord: {
      title: 'Fictional Professional Claim Draft — Pre-Submission Audit',
      disclaimer:
        'Educational placeholder claim draft. Does not submit claims or replicate proprietary payer edits.',
      table: {
        caption: 'Draft Claim Header & Service Line Summary',
        headers: ['Claim Section', 'Draft Value'],
        rows: [
          ['Claim Format Selected', 'Professional Outpatient Format (CMS-1500 Concept)'],
          ['Subscriber Name / ID', 'Riley Demo-Nguyen / HZN-772109-A'],
          ['Patient Date of Birth', '2028-05-12 (Future date relative to 2026 visit!)'],
          ['Billing Provider NPI', 'Missing (Blank)'],
          ['Date of Service', '2026-02-04'],
          ['Service Line Label', '[Placeholder Service B — Outpatient Follow-Up]'],
          ['Diagnosis Pointer', 'Line references pointer missing from header'],
          ['Total Billed Charge', '$215.00'],
          ['Payer Routing Address', 'Horizon Demo Health — EDI Payer ID: DEMO991'],
        ],
      },
    },
    steps: [
      {
        id: 's5-defects',
        title: 'Detect Pre-Submission Claim Defects',
        skill: 'missing-info',
        points: 40,
        hint: 'Check date logic (patient born after the visit?), missing billing NPI, and broken diagnosis pointers.',
        task: {
          kind: 'checklist-defects',
          instruction: 'Flag every field in the Fictional Professional Claim Draft that is invalid, missing, or inconsistent.',
          options: [
            {
              id: 'future-dob',
              label: 'Patient Date of Birth (2028-05-12 is after the 2026 visit)',
              isDefect: true,
              detail: 'A birth date occurring after the date of service triggers an immediate edit failure.',
            },
            {
              id: 'billing-npi',
              label: 'Billing Provider NPI (Blank)',
              isDefect: true,
              detail: 'Electronic claims require valid billing provider identification before routing.',
            },
            {
              id: 'dx-pointer',
              label: 'Diagnosis Pointer (References missing header entry)',
              isDefect: true,
              detail: 'Every service line must point to a valid diagnosis listed on the claim header.',
            },
            {
              id: 'dos',
              label: 'Date of Service (2026-02-04)',
              isDefect: false,
              detail: 'The visit date itself is present and valid.',
            },
            {
              id: 'billed',
              label: 'Total Billed Charge ($215.00)',
              isDefect: false,
              detail: 'The charge amount is populated and matches the single demo line.',
            },
          ],
        },
      },
      {
        id: 's5-form-type',
        title: 'Distinguish CMS-1500 vs. UB-04 Purpose',
        skill: 'operational-concepts',
        points: 30,
        hint: 'Professional outpatient physician services vs. institutional hospital/facility claims.',
        task: {
          kind: 'single-choice',
          instruction: 'Which statement accurately summarizes the general difference between CMS-1500 and UB-04 claim formats?',
          options: [
            {
              id: 'a',
              label: 'CMS-1500 is used primarily for professional provider services (such as physician offices), while UB-04 is used for institutional facility billing (such as hospitals).',
            },
            {
              id: 'b',
              label: 'CMS-1500 is strictly for patient copay receipts, while UB-04 is only for pharmacy prescriptions.',
            },
            {
              id: 'c',
              label: 'UB-04 replaces all electronic claims and is only accepted by fax.',
            },
            {
              id: 'd',
              label: 'Both forms have identical purposes and are randomly swapped by clearinghouses.',
            },
          ],
          correctOptionId: 'a',
          explanation:
            'In U.S. healthcare billing fundamentals, CMS-1500 represents professional claims (physicians, therapists, clinics), whereas UB-04 represents institutional/facility claims (hospitals, skilled nursing facilities, outpatient hospital departments).',
        },
      },
      {
        id: 's5-order',
        title: 'Sequence Claim Preparation Workflow',
        skill: 'sequence',
        points: 30,
        hint: 'Charges come first, then assembly, then scrubbing, then clearinghouse submission.',
        task: {
          kind: 'workflow-order',
          instruction: 'Order the four claim preparation steps from earliest to latest.',
          steps: [
            { id: 'scrub', label: 'Run automated and manual claim scrubbing to catch defects.' },
            { id: 'submit', label: 'Transmit the clean claim batch to the clearinghouse and confirm receipt.' },
            { id: 'receive', label: 'Receive finalized, signed encounter charges from coding/charge entry.' },
            { id: 'assemble', label: 'Assemble patient, subscriber, provider, diagnosis, and service fields into the claim format.' },
          ],
          correctOrder: ['receive', 'assemble', 'scrub', 'submit'],
          explanation:
            'Clean claims follow a disciplined sequence: receive validated charges, assemble structured claim fields, scrub for errors before transmission, and finally submit with acknowledgment tracking.',
        },
      },
    ],
    linkedLessonIds: ['ule-001', 'ule-004'],
    linkedGlossaryIds: ['term-claim', 'term-clean-claim', 'term-cms-1500', 'term-ub-04', 'term-clearinghouse'],
    skillsCovered: ['missing-info', 'operational-concepts', 'sequence'],
    dataNotice:
      'Simplified educational claim draft only. Official claim completion rules must be verified against current authoritative standards.',
  },
  {
    id: 'sim-06-payment-posting',
    slug: 'payment-posting-eob-era-reconciliation',
    number: '06',
    title: 'Payment Posting & EOB/ERA Reconciliation',
    categoryId: 'cat-payment-posting',
    difficulty: 'Intermediate',
    estimatedMinutes: 10,
    summary:
      'Interpret a simulated Explanation of Benefits (EOB/ERA) summary line, calculate contractual adjustment and patient responsibility accurately, and select the right ledger reconciliation step.',
    introContext:
      'A fictional remittance summary arrived from Crestline Demo Health for a completed outpatient claim. Post the payment accurately so the patient ledger reflects a $0.00 unallocated difference.',
    instructions: [
      'Remember: Contractual Adjustment = Billed Charge − Payer Allowed Amount.',
      'Remember: Patient Responsibility = Payer Allowed Amount − Payer Paid Amount (when no other adjustments apply).',
      'Always verify that Payer Paid + Contractual Adjustment + Patient Responsibility = Original Billed Charge.',
    ],
    learningObjectives: [
      'Compute contractual adjustments accurately from billed and allowed amounts.',
      'Distinguish contractual write-offs from patient-owed balances.',
      'Select proper reconciliation steps when posting payments from an EOB/ERA.',
    ],
    prerequisites: ['Benefits Verification basics', 'Claim Preparation basics'],
    workflowDiagram: 'payment-lifecycle',
    fictionalRecord: {
      title: 'Simulated EOB / ERA Remittance Line (Fictional Amounts)',
      disclaimer:
        'Illustrative dollar figures strictly for arithmetic practice. Not real contracted fee schedules or remittance advice.',
      table: {
        caption: 'Remittance Breakdown — Fictional Claim #CLM-DEMO-904',
        headers: ['Remittance Field', 'Illustrative Value'],
        rows: [
          ['Fictional Payer', 'Crestline Demo Health'],
          ['Original Billed Charge', '$400.00'],
          ['Payer Allowed Amount', '$260.00'],
          ['Payer Paid Amount', '$208.00'],
          ['Contractual Adjustment', 'Calculate in Step 1'],
          ['Patient Responsibility (Coinsurance)', 'Calculate in Step 2'],
          ['Other Denials / Non-Covered', '$0.00'],
        ],
      },
    },
    steps: [
      {
        id: 's6-adj',
        title: 'Calculate Contractual Adjustment',
        skill: 'accuracy',
        points: 35,
        hint: 'Subtract the Payer Allowed Amount from the Original Billed Charge.',
        task: {
          kind: 'numeric-calc',
          instruction: 'Calculate the contractual adjustment (write-off) for this simulated in-network remittance line.',
          prompt: 'Contractual adjustment (USD):',
          unitPrefix: '$',
          expectedValue: 140,
          tolerance: 0.01,
          formulaHint: '$400.00 billed − $260.00 allowed',
          explanation:
            'Because an in-network demo agreement sets the allowed amount at $260.00, the $140.00 difference ($400 − $260) is posted as a contractual adjustment and is NOT billed to the patient.',
        },
      },
      {
        id: 's6-pt',
        title: 'Calculate Patient Responsibility',
        skill: 'accuracy',
        points: 35,
        hint: 'Subtract the Payer Paid Amount from the Payer Allowed Amount.',
        task: {
          kind: 'numeric-calc',
          instruction: 'Calculate the remaining patient responsibility to transfer to the patient balance ledger.',
          prompt: 'Patient responsibility (USD):',
          unitPrefix: '$',
          expectedValue: 52,
          tolerance: 0.01,
          formulaHint: '$260.00 allowed − $208.00 payer paid',
          explanation:
            'Out of the $260.00 allowed amount, the payer paid $208.00, leaving $52.00 as patient responsibility. Check balance: $208 + $140 + $52 = $400.00 original billed charge!',
        },
      },
      {
        id: 's6-reconcile',
        title: 'Select Proper Reconciliation Action',
        skill: 'decision-making',
        points: 30,
        hint: 'Never balance-bill a contractual adjustment to an in-network patient, and always confirm deposit totals match.',
        task: {
          kind: 'single-choice',
          instruction: 'Once all three amounts ($208 paid, $140 contractual adjustment, $52 patient responsibility) are calculated, what is the accurate posting and reconciliation step?',
          options: [
            {
              id: 'correct',
              label: 'Post $208 payer payment, adjust off $140 as contractual write-off, transfer $52 to patient responsibility, and verify the batch matches the deposit total.',
            },
            {
              id: 'bill-all',
              label: 'Leave $140 plus $52 ($192 total) on the patient’s bill to recoup the original billed charge.',
            },
            {
              id: 'writeoff-pt',
              label: 'Automatically write off the entire $400 claim so no statement is ever generated.',
            },
            {
              id: 'skip-check',
              label: 'Post only the payer check without comparing against the bank deposit or remittance total.',
            },
          ],
          correctOptionId: 'correct',
          explanation:
            'Accurate posting allocates each dollar to its proper bucket—cash received, contractual adjustment, and patient responsibility—and reconciles batch totals directly against the ERA/EOB deposit.',
        },
      },
    ],
    linkedLessonIds: ['ule-001', 'ule-004'],
    linkedGlossaryIds: ['term-payment-posting', 'term-eob', 'term-era', 'term-allowed-amount'],
    skillsCovered: ['accuracy', 'decision-making'],
    dataNotice:
      'Simulated remittance calculations are strictly educational placeholders with zero real payer fee schedules.',
  },
  {
    id: 'sim-07-denial-management',
    slug: 'denial-management-root-cause',
    number: '07',
    title: 'Denial Management & Root-Cause Review',
    categoryId: 'cat-denials',
    difficulty: 'Advanced',
    estimatedMinutes: 11,
    summary:
      'Review a fictional denied claim, identify the stated reason without inventing hidden codes, select investigation items, decide the next action, and distinguish denials from rejections.',
    introContext:
      'A fictional claim submitted to Northstar Health Plan (Demo) came back adjudicated with $0 paid. Your task is to triage the denial methodically, plan what to verify internally, and distinguish an adjudicated denial from a front-end clearinghouse rejection.',
    instructions: [
      'Stick strictly to the stated fictional reason on the remittance note—do not invent external policies.',
      'Select every internal record you should inspect before submitting a corrected claim or appeal.',
      'Distinguish clearly between a pre-adjudication rejection and a post-adjudication denial.',
    ],
    learningObjectives: [
      'Interpret a fictional stated denial reason accurately without assuming unverified facts.',
      'Plan a disciplined root-cause investigation checklist before reworking a claim.',
      'Contrast front-end clearinghouse rejections with payer-adjudicated denials.',
    ],
    prerequisites: ['Claim Preparation basics', 'Payment Posting fundamentals'],
    workflowDiagram: 'denial-workflow',
    fictionalRecord: {
      title: 'Fictional Denied Claim Record — Remittance Triage',
      disclaimer:
        'Educational placeholder notice only. Uses descriptive text rather than asserting proprietary payer policy rules.',
      fields: [
        { label: 'Fictional Claim ID', value: 'CLM-DEMO-5521' },
        { label: 'Fictional Payer', value: 'Northstar Health Plan (Demo)' },
        { label: 'Date of Service', value: '2026-01-22' },
        { label: 'Processing Stage', value: 'Adjudicated by Payer (Received & Processed)' },
        { label: 'Billed / Paid Amount', value: '$320.00 billed / $0.00 paid' },
        {
          label: 'Stated Demo Denial Notice',
          value: 'Missing required prior authorization reference on submitted claim.',
          highlight: 'warning',
        },
        { label: 'Internal Note Clues', value: 'Scheduling team noted a verbal call occurred on 2026-01-15.' },
        { label: 'Appeal / Filing Window Note', value: 'Check fictional payer timely filing deadline immediately.' },
      ],
    },
    steps: [
      {
        id: 's7-reason',
        title: 'Identify Stated Denial Reason',
        skill: 'accuracy',
        points: 20,
        hint: 'Read the exact warning row in the Fictional Denied Claim Record.',
        task: {
          kind: 'single-choice',
          instruction: 'What is the stated reason this fictional claim paid $0.00?',
          options: [
            { id: 'auth', label: 'Missing required prior authorization reference on the submitted claim.' },
            { id: 'dup', label: 'Duplicate claim submitted twice on the same date.' },
            { id: 'term', label: 'Patient coverage was terminated two years before the visit.' },
            { id: 'syntax', label: 'Clearinghouse rejected the file due to a broken ZIP code format.' },
          ],
          correctOptionId: 'auth',
          explanation:
            'The remittance notice explicitly states a missing prior authorization reference. Always ground denial triage in the actual stated reason before investigating.',
        },
      },
      {
        id: 's7-investigate',
        title: 'Plan Root-Cause Investigation',
        skill: 'missing-info',
        points: 30,
        hint: 'Check internal logs, whether an authorization was actually obtained on 2026-01-15, and filing deadlines.',
        task: {
          kind: 'multi-select',
          instruction: 'Select every internal item you should inspect before reworking or escalating this claim.',
          options: [
            { id: 'auth-log', label: 'Search scheduling and EHR logs for an authorization number from the 2026-01-15 call.' },
            { id: 'payer-verify', label: 'Verify whether the authorization was active for date of service 2026-01-22.' },
            { id: 'deadline', label: 'Confirm the remaining corrected-claim or appeal deadline window.' },
            { id: 'patient-social', label: 'Ask the patient to post a screenshot of their ID card on social media.' },
          ],
          correctOptionIds: ['auth-log', 'payer-verify', 'deadline'],
          explanation:
            'Effective investigation verifies whether authorization already exists internally (an omission error) or was never obtained, while protecting timely filing deadlines.',
        },
      },
      {
        id: 's7-next',
        title: 'Select Appropriate Next Operational Step',
        skill: 'decision-making',
        points: 25,
        hint: 'Choose the step that attaches verified proof rather than blindly resubmitting the exact same claim.',
        task: {
          kind: 'single-choice',
          instruction: 'Suppose your log check confirms a valid authorization number existed prior to 2026-01-22, but was omitted during claim entry. What is the best next action?',
          options: [
            {
              id: 'resubmit',
              label: 'Document the omission, follow the payer’s corrected-claim or appeal process with the verified authorization reference, and flag front-end staff to prevent recurrence.',
            },
            {
              id: 'blind',
              label: 'Re-send the exact same unchanged claim hoping the payer overlooks it.',
            },
            {
              id: 'bill-pt',
              label: 'Immediately bill the patient $320.00 without pursuing payer reconsideration.',
            },
            {
              id: 'ignore',
              label: 'Close the claim because denied claims can never be reconsidered.',
            },
          ],
          correctOptionId: 'resubmit',
          explanation:
            'When a valid authorization existed but was omitted, submit a documented corrected claim or timely appeal with proof—and feed the root cause back to front-end operations to prevent repeat denials.',
        },
      },
      {
        id: 's7-denial-vs-rejection',
        title: 'Distinguish Denial vs. Rejection',
        skill: 'operational-concepts',
        points: 25,
        hint: 'Focus on whether the claim was accepted and processed (adjudicated) by the payer.',
        task: {
          kind: 'single-choice',
          instruction: 'How does this adjudicated claim DENIAL differ fundamentally from a front-end clearinghouse REJECTION?',
          options: [
            {
              id: 'a',
              label: 'A denial occurs AFTER the payer accepts and adjudicates the claim; a rejection occurs BEFORE adjudication (usually due to formatting or missing required data) and never enters payer processing.',
            },
            {
              id: 'b',
              label: 'A denial only happens on paper claims; rejections only happen on electronic claims.',
            },
            {
              id: 'c',
              label: 'Rejections always require formal legal appeals; denials can never be appealed.',
            },
            {
              id: 'd',
              label: 'There is no operational difference—the terms are completely interchangeable.',
            },
          ],
          correctOptionId: 'a',
          explanation:
            'Tracking rejections separately from denials is essential RCM hygiene. Rejections are fixed quickly and resubmitted pre-adjudication; denials require formal remittance review, corrected claims, or appeals.',
        },
      },
    ],
    linkedLessonIds: ['ule-001', 'ule-004'],
    linkedGlossaryIds: ['term-denial', 'term-rejection', 'term-prior-auth', 'term-appeal', 'term-carc', 'term-rarc'],
    skillsCovered: ['accuracy', 'missing-info', 'decision-making', 'operational-concepts'],
    dataNotice:
      'Simulated denial scenario uses fictional claims and plain-language descriptions—no fabricated official denial rules.',
  },
  {
    id: 'sim-08-ar-follow-up',
    slug: 'accounts-receivable-aging-followup',
    number: '08',
    title: 'AR Aging Triage & Follow-up Log',
    categoryId: 'cat-ar-followup',
    difficulty: 'Advanced',
    estimatedMinutes: 12,
    summary:
      'Analyze a fictional AR aging report, prioritize the highest-urgency claim, choose the proper follow-up action, record a structured fictional call note, and order the AR workflow.',
    introContext:
      'You are starting a Monday morning Accounts Receivable workqueue at Summit Health Group (fictional). Three unpaid demo claims appear in the aging report. Review age, balance, and status clues carefully to decide which account deserves immediate payer follow-up.',
    instructions: [
      'Consider BOTH claim age (timely filing risk) AND dollar balance when prioritizing.',
      'Record exact fictional follow-up details in the call log task.',
      'Sequence the end-to-end AR follow-up cycle from workqueue review to resolution.',
    ],
    learningObjectives: [
      'Prioritize unpaid claims strategically using aging buckets and balance exposure.',
      'Select appropriate follow-up actions based on claim submission status.',
      'Document structured, auditable payer communication call notes.',
    ],
    prerequisites: ['Claim Preparation basics', 'Denial Management fundamentals'],
    workflowDiagram: 'ar-followup-workflow',
    fictionalRecord: {
      title: 'Fictional Accounts Receivable Aging Report (Demo Balances)',
      disclaimer:
        'Illustrative aging table with fictional account IDs and amounts. Zero real PHI or live accounts.',
      table: {
        caption: 'Unpaid Demo Claims Requiring Workqueue Review',
        headers: ['Demo Claim ID', 'Aging Bucket', 'Days Unpaid', 'Balance', 'Current Status Note'],
        rows: [
          ['AR-DEMO-101', '0–30 Days', '14 days', '$190.00', 'Accepted electronically; normal processing window'],
          ['AR-DEMO-102', '31–60 Days', '43 days', '$420.00', 'No remittance received yet; portal status unclear'],
          ['AR-DEMO-103', '91–120 Days', '104 days', '$1,250.00', 'Stalled since submission; no payment/denial on file — approaching demo 120-day review limit'],
        ],
      },
    },
    steps: [
      {
        id: 's8-priority',
        title: 'Prioritize Highest-Risk Account',
        skill: 'decision-making',
        points: 25,
        hint: 'Compare both days unpaid (filing risk) and total dollar exposure across the three rows.',
        task: {
          kind: 'single-choice',
          instruction: 'Which demo claim should be prioritized FIRST for immediate AR follow-up?',
          options: [
            { id: '101', label: 'AR-DEMO-101 (14 days, $190 — within normal processing window)' },
            { id: '102', label: 'AR-DEMO-102 (43 days, $420 — moderate age)' },
            { id: '103', label: 'AR-DEMO-103 (104 days, $1,250 — oldest high-dollar account nearing review limit)' },
          ],
          correctOptionId: '103',
          explanation:
            'AR-DEMO-103 combines the highest dollar exposure ($1,250) with the greatest timely-filing urgency (104 days unpaid). High-dollar aged claims require immediate attention before payer deadlines expire.',
        },
      },
      {
        id: 's8-action',
        title: 'Choose Follow-Up Action',
        skill: 'operational-concepts',
        points: 25,
        hint: 'Never send a duplicate claim before confirming whether the payer has the original on file.',
        task: {
          kind: 'single-choice',
          instruction: 'What is the most effective first follow-up action for AR-DEMO-103?',
          options: [
            {
              id: 'check-status',
              label: 'Check the clearinghouse acknowledgment and payer portal/representative to confirm claim receipt, current status, and obtain a call reference number.',
            },
            {
              id: 'dup-submit',
              label: 'Immediately transmit three duplicate copies of the claim to speed up payment.',
            },
            {
              id: 'writeoff',
              label: 'Write off the $1,250 balance automatically because it passed 90 days.',
            },
            {
              id: 'wait',
              label: 'Wait another 30 days to see if a paper check arrives.',
            },
          ],
          correctOptionId: 'check-status',
          explanation:
            'Confirming whether the original claim is on file avoids creating duplicate-claim denials while uncovering exact reprocessing or missing-information requests quickly.',
        },
      },
      {
        id: 's8-log',
        title: 'Document Fictional Call Outcome Log',
        skill: 'accuracy',
        points: 25,
        hint: 'Use the exact fictional values stated inside the instruction prompt below.',
        task: {
          kind: 'form-fields',
          instruction:
            'Simulated Call Transcript: You spoke with payer rep "Alex Demo". The fictional claim status is "Pending Review". The payer provided reference number "REF-2026-884". Enter those exact structured log entries below.',
          fields: [
            { id: 'claimId', label: 'Claim ID Worked', placeholder: 'AR-DEMO-000', expectedValue: 'AR-DEMO-103' },
            { id: 'repName', label: 'Payer Representative', placeholder: 'First Last', expectedValue: 'Alex Demo' },
            { id: 'status', label: 'Claim Status Reported', placeholder: 'e.g., Pending Review', expectedValue: 'Pending Review' },
            { id: 'refNumber', label: 'Call Reference Number', placeholder: 'REF-0000-000', expectedValue: 'REF-2026-884' },
          ],
        },
      },
      {
        id: 's8-workflow',
        title: 'Sequence the AR Follow-up Workflow',
        skill: 'sequence',
        points: 25,
        hint: 'Review aging report → investigate status → take action & log reference → monitor until paid/closed.',
        task: {
          kind: 'workflow-order',
          instruction: 'Place the four core AR follow-up workflow steps in logical order.',
          steps: [
            { id: 'log-tickler', label: 'Document payer response, reference number, and set a next follow-up date.' },
            { id: 'triage', label: 'Sort the aging report by risk (age, timely filing window, and balance).' },
            { id: 'investigate', label: 'Verify clearinghouse receipt and check claim status with the payer.' },
            { id: 'verify-close', label: 'Confirm payment/remittance posts accurately and close the AR work item.' },
          ],
          correctOrder: ['triage', 'investigate', 'log-tickler', 'verify-close'],
          explanation:
            'Disciplined AR follow-up prioritizes high-risk claims first, investigates status thoroughly, documents every touchpoint with a follow-up reminder, and tracks the claim through final posting.',
        },
      },
    ],
    linkedLessonIds: ['ule-002', 'ule-004'],
    linkedGlossaryIds: ['term-ar', 'term-rcm', 'term-clearinghouse', 'term-denial', 'term-appeal'],
    skillsCovered: ['decision-making', 'operational-concepts', 'accuracy', 'sequence'],
    dataNotice:
      'Aging report balances, timely filing limit note, and call transcript values are entirely fictional training data.',
  },
];
