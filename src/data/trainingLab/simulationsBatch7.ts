import type { SimulationScenario } from '../../types/trainingLab';

/**
 * Curriculum Batch 7 (Prompt 17) — 3 comprehensive fictional US Training Lab simulations
 * covering all 10 requested Batch 7 practice scenarios across existing categories (keeps LAB_CATEGORIES === 21).
 *
 * SAFETY: Strictly fictional data ONLY. Zero real PHI, credentials, offensive cyber instructions,
 * evasion techniques, fabricated deadlines, or legal advice. Academy is NOT HIPAA-compliant or certified.
 */
export const SIMULATIONS_BATCH_7: SimulationScenario[] = [
  {
    id: 'sim-22-phi-privacy-cyber-awareness',
    slug: 'phi-privacy-incident-cyber-awareness',
    number: '22',
    title: 'PHI Privacy, Safe Handling, Incident Classification & Phishing Awareness',
    categoryId: 'cat-registration',
    difficulty: 'Intermediate',
    estimatedMinutes: 12,
    summary:
      'Practice identifying unnecessary PHI disclosure, spotting unsafe information-handling habits, classifying a fictional privacy incident versus a formal breach determination, and reacting safely to a suspicious phishing message.',
    introContext:
      'You are covering the billing and intake desk at fictional Cedar Valley Outpatient Center (US). Four everyday situations test privacy restraint, security hygiene, and calm escalation.',
    instructions: [
      'Identify unnecessary PHI exposure inside a payer communication scenario.',
      'Spot unsafe information-handling habits in a shared workspace.',
      'Classify a fictional misdirected fax properly without inventing legal deadlines.',
      'Choose the safe defensive response to a suspicious email message.',
    ],
    learningObjectives: [
      'Apply minimum-necessary restraint when communicating or transmitting claim details.',
      'Recognize unsafe physical and digital handling habits affecting ePHI.',
      'Distinguish privacy incidents from formally determined reportable breaches.',
      'Recognize phishing warning signs and report immediately without clicking.',
    ],
    prerequisites: ['ule-089', 'ule-090', 'ule-091', 'ule-092', 'ule-093'],
    workflowDiagram: 'end-to-end-rcm',
    fictionalRecord: {
      title: 'Fictional Privacy & Defensive Security Inbox — Cedar Valley Outpatient (US)',
      disclaimer:
        'Educational simulation ONLY. Fictional placeholder records (.test domain). Not legal advice; Global RCM Academy is NOT HIPAA-compliant or certified.',
      table: {
        caption: 'Four Daily Events Requiring Review',
        headers: ['Case', 'Situation Summary', 'Channel'],
        rows: [
          ['Case A', 'Payer asks only for DOS May 12 note to review a claim', 'Secure Portal'],
          ['Case B', 'Printed fictional EOB left face-up on breakroom table; coworker shares one login', 'Office Desk'],
          ['Case C', 'Fictional claim cover sheet faxed to wrong nearby office by one digit', 'Clinic Fax'],
          ['Case D', 'Email from "urgent-reset@example-invalid.test" demands password in 15 min', 'Inbox'],
        ],
      },
    },
    steps: [
      {
        id: 's22-min-nec',
        title: 'Identify Unnecessary PHI Disclosure',
        skill: 'accuracy',
        points: 25,
        hint: 'Send only the exact date of service requested—nothing extra.',
        task: {
          kind: 'single-choice',
          instruction: 'For Case A (payer asks only for the DOS May 12 note), which action applies minimum-necessary restraint?',
          options: [
            { id: 'a', label: 'Attach ONLY the verified May 12 note through the approved secure payer portal' },
            { id: 'b', label: 'Export and upload five unrelated years of complete visit history just in case' },
            { id: 'c', label: 'Email the patient chart from a personal webmail account' },
            { id: 'd', label: 'Post a screenshot in a casual group chat asking for advice' },
          ],
          correctOptionId: 'a',
          explanation: 'Minimum necessary means limiting disclosures strictly to what the authorized task requires using approved secure channels.',
        },
      },
      {
        id: 's22-unsafe',
        title: 'Spot Unsafe Information-Handling Practices',
        skill: 'missing-info',
        points: 25,
        hint: 'Select every habit that weakens confidentiality, integrity, or physical safeguards.',
        task: {
          kind: 'multi-select',
          instruction: 'In Case B, select EVERY unsafe information-handling habit that should be corrected.',
          options: [
            { id: 'u1', label: 'Leaving printed remittances face-up in a shared breakroom' },
            { id: 'u2', label: 'Sharing one billing portal login across multiple staff members' },
            { id: 'u3', label: 'Leaving an unlocked workstation unattended near a public hallway' },
            { id: 'u4', label: 'Locking screens when stepping away and placing discarded sheets in locked shred bins' },
          ],
          correctOptionIds: ['u1', 'u2', 'u3'],
          explanation: 'Clean desks, unique logins, and automatic/manual screen locking protect both Confidentiality and Integrity.',
        },
      },
      {
        id: 's22-incident',
        title: 'Classify a Fictional Privacy Incident',
        skill: 'decision-making',
        points: 25,
        hint: 'Front-line staff report facts immediately; qualified privacy officers make formal breach determinations.',
        task: {
          kind: 'single-choice',
          instruction: 'How should Case C (one-digit wrong fax of fictional claim sheet) be classified and handled?',
          options: [
            { id: 'i', label: 'Report immediately as a Privacy Incident with objective facts so the Privacy Officer can contain and formally evaluate whether it is a breach' },
            { id: 'b', label: 'Decide silently on your own that it is harmless and wait 30 days' },
            { id: 'd', label: 'Delete the fax transmission log so nobody notices' },
            { id: 'l', label: 'Send your own personal legal advice letter citing invented deadlines' },
          ],
          correctOptionId: 'i',
          explanation: 'Not every incident is automatically a breach, and front-line staff never hide events or invent legal notification deadlines.',
        },
      },
      {
        id: 's22-phish',
        title: 'Respond to Suspicious Phishing Communication',
        skill: 'operational-concepts',
        points: 25,
        hint: 'Artificial urgency + external credential link = major phishing red flag.',
        task: {
          kind: 'single-choice',
          instruction: 'What is the safest defensive action for Case D ("urgent-reset@example-invalid.test" demanding your password)?',
          options: [
            { id: 'r', label: 'Do NOT click the link or reply; report the message immediately using the approved IT/security channel' },
            { id: 'c', label: 'Click the link quickly to see if it looks convincing' },
            { id: 'p', label: 'Enter an old password just to test the page' },
            { id: 'f', label: 'Forward the suspicious link to your whole team asking them to try it' },
          ],
          correctOptionId: 'r',
          explanation: 'Never test suspicious links or share credentials—immediate IT reporting protects everyone.',
        },
      },
    ],
    linkedLessonIds: ['ule-089', 'ule-090', 'ule-091', 'ule-092', 'ule-093'],
    linkedGlossaryIds: [
      'term-phi',
      'term-minimum-necessary',
      'term-privacy-incident',
      'term-security-incident',
      'term-breach-notification-rule',
      'term-confidentiality',
    ],
    skillsCovered: ['accuracy', 'missing-info', 'decision-making', 'operational-concepts'],
    dataNotice:
      'Educational simulation using 100% fictional data (.test placeholder domain). Zero real PHI, credentials, or legal advice; Academy is NOT HIPAA-compliant or certified.',
  },
  {
    id: 'sim-23-fwa-claim-quality-review',
    slug: 'fwa-red-flags-duplicate-and-claim-qa',
    number: '23',
    title: 'FWA Red Flags, Duplicate Billing & Fictional Claim-Quality Checklist',
    categoryId: 'cat-scrubbing',
    difficulty: 'Intermediate',
    estimatedMinutes: 11,
    summary:
      'Evaluate a fictional pre-submission claim batch to spot unsupported billing activity, flag a duplicate billing scenario accurately, and run a structured claim-quality checklist prior to release.',
    introContext:
      'You are performing pre-bill QA review on three fictional draft claims at Harborview Medical Group (US). Your objective is factual review and safe escalation—never judging legal intent or altering notes.',
    instructions: [
      'Recognize an unsupported billing red flag and choose compliant escalation.',
      'Spot a duplicate billing scenario before clearinghouse release.',
      'Apply every valid item from a fictional claim-quality checklist.',
    ],
    learningObjectives: [
      'Spot unsupported service-level or missing-documentation red flags factually.',
      'Prevent duplicate billing before claim transmission.',
      'Execute a repeatable pre-submission claim-quality checklist.',
    ],
    prerequisites: ['ule-094', 'ule-095', 'ule-097', 'ule-098'],
    workflowDiagram: 'claim-lifecycle',
    fictionalRecord: {
      title: 'Fictional Pre-Bill QA Queue — Harborview Medical Group (US)',
      disclaimer:
        'Educational simulation ONLY. Fictional encounter placeholders; zero real CPT/ICD codes, legal rulings, or PHI.',
      table: {
        caption: 'Draft Claim Batch Snapshot',
        headers: ['Draft ID', 'Observation', 'Current Status'],
        rows: [
          ['DRF-701', 'Billed higher visit level, but attached brief note lacks supporting detail', 'Draft — Hold Review'],
          ['DRF-702 / DRF-703', 'Same fictional patient, same DOS, same single service entered twice after template lag', 'Draft — Duplicate Flag'],
          ['DRF-704', 'Pending PA tracking ID entered in Approved field; unsigned encounter note', 'Draft — QA Check'],
        ],
      },
    },
    steps: [
      {
        id: 's23-unsup',
        title: 'Identify Unsupported Billing Activity',
        skill: 'decision-making',
        points: 35,
        hint: 'Focus strictly on objective facts—never alter clinical records or predict legal guilt.',
        task: {
          kind: 'single-choice',
          instruction: 'How should you handle DRF-701 (higher level billed without supporting detail in the attached note)?',
          options: [
            { id: 'h', label: 'Hold submission, record objective mismatch facts, and escalate to credentialed coding/compliance review' },
            { id: 'a', label: 'Add extra made-up exam sentences to the note so the claim passes review' },
            { id: 's', label: 'Submit as-is because nobody might check a small batch' },
            { id: 'j', label: 'Post an accusation declaring criminal fraud in a public channel' },
          ],
          correctOptionId: 'h',
          explanation: 'Billing teams hold questionable claims and escalate objective mismatches to coding and compliance without altering notes or adjudicating intent.',
        },
      },
      {
        id: 's23-dup',
        title: 'Review a Duplicate Billing Scenario',
        skill: 'accuracy',
        points: 35,
        hint: 'Two identical charge lines for one single rendered service must be stopped pre-submission.',
        task: {
          kind: 'single-choice',
          instruction: 'What is the proper action for DRF-702 / DRF-703 (one single service accidentally generated twice by template lag)?',
          options: [
            { id: 'd', label: 'Prevent the duplicate draft from submitting, reconcile to the single documented service, and report the template bug to IT/QA' },
            { id: 'b', label: 'Submit both claims and see if the insurer pays twice' },
            { id: 'o', label: 'Bypass the duplicate-claim warning silently with no note' },
            { id: 'w', label: 'Change the second claim’s date of service so it looks like a new visit' },
          ],
          correctOptionId: 'd',
          explanation: 'Stopping duplicates pre-bill and fixing the underlying template bug prevents improper billing and avoidable rework.',
        },
      },
      {
        id: 's23-chk',
        title: 'Complete a Fictional Claim-Quality Checklist',
        skill: 'missing-info',
        points: 30,
        hint: 'Verify every genuine completeness defect before releasing DRF-704.',
        task: {
          kind: 'multi-select',
          instruction: 'Which checks MUST pass before DRF-704 can clear pre-submission QA?',
          options: [
            { id: 'c1', label: 'Active plan/payer routing verified against current coverage' },
            { id: 'c2', label: 'Final Approved PA reference confirmed (not a pending tracking ID)' },
            { id: 'c3', label: 'Authenticated/signed encounter note linked to the service' },
            { id: 'c4', label: 'Add an unperformed service just to make the total charge higher' },
          ],
          correctOptionIds: ['c1', 'c2', 'c3'],
          explanation: 'A valid claim-quality checklist confirms current payer routing, approved authorization, and authenticated clinical documentation.',
        },
      },
    ],
    linkedLessonIds: ['ule-094', 'ule-095', 'ule-097', 'ule-098'],
    linkedGlossaryIds: ['term-fraud', 'term-waste', 'term-abuse', 'term-quality-assurance', 'term-billing-audit'],
    skillsCovered: ['decision-making', 'accuracy', 'missing-info'],
    dataNotice:
      'Educational simulation using fictional draft records only. Zero real codes, payer evasion tactics, legal verdicts, or PHI.',
  },
  {
    id: 'sim-24-reconciliation-rca-cap',
    slug: 'reconciliation-denial-rca-corrective-action',
    number: '24',
    title: 'Payment Reconciliation, Denial Root-Cause Analysis & Corrective Action Plan',
    categoryId: 'cat-rcm-analysis',
    difficulty: 'Intermediate',
    estimatedMinutes: 12,
    summary:
      'Close the back-end audit loop: balance a fictional daily deposit reconciliation variance, uncover the true upstream root cause of recurring denials, and build a complete Corrective Action Plan (CAP) verified by re-audit.',
    introContext:
      'You are supporting Quality & Revenue Integrity at fictional Pinecrest Clinic (US). Three end-of-month audit tasks require careful math, root-cause thinking, and disciplined remediation planning.',
    instructions: [
      'Spot and investigate a fictional deposit-to-ledger reconciliation variance.',
      'Select the true upstream root cause for a recurring denial pattern.',
      'Sequence a closed-loop Corrective Action Plan (CAP) properly.',
    ],
    learningObjectives: [
      'Reconcile bank deposit totals against posted ledger batches accurately.',
      'Separate denial symptoms from fixable upstream root causes.',
      'Structure and close Corrective Action Plans only after re-audit verification.',
    ],
    prerequisites: ['ule-099', 'ule-100', 'ule-101', 'ule-102', 'ule-103'],
    workflowDiagram: 'payment-lifecycle',
    fictionalRecord: {
      title: 'Fictional Audit & Reconciliation Packet — Pinecrest Clinic (US)',
      disclaimer:
        'Educational simulation ONLY. Simple illustrative fictional math; zero real bank accounts, CARC codes, or PHI.',
      table: {
        caption: 'Monthly Quality Close Snapshot',
        headers: ['Audit Item', 'Observed Facts'],
        rows: [
          ['Task 1 — Daily Deposit Close', 'Bank EFT Deposit: $3,600 | Posted Ledger Batch: $3,350 | Variance: $250'],
          ['Task 2 — Denial Trend', '12 fictional imaging denials for missing PA; new HMO plan absent from scheduler prompt list'],
          ['Task 3 — Remediation Plan', 'Update prompt list, verify upcoming scans, re-audit fresh sample in 30 days'],
        ],
      },
    },
    steps: [
      {
        id: 's24-recon',
        title: 'Basic Payment Reconciliation Check',
        skill: 'accuracy',
        points: 35,
        hint: 'Do not force a balanced batch by hiding an unexplained variance.',
        task: {
          kind: 'single-choice',
          instruction: 'Bank EFT = $3,600 and Posted Ledger Batch = $3,350. What is the variance and right next step?',
          options: [
            { id: 'r', label: '$250 variance — hold batch close, inspect the remittance lines/unapplied suspense, and trace the missing $250 before balancing' },
            { id: 'w', label: '$0 variance — round off the numbers to save time' },
            { id: 'f', label: 'Write off $250 silently as miscellaneous loss without review' },
            { id: 'd', label: 'Delete one bank deposit entry so totals match' },
          ],
          correctOptionId: 'r',
          explanation: '$3,600 − $3,350 = $250 variance. Every variance must be traced cleanly rather than hidden or rounded off.',
        },
      },
      {
        id: 's24-rca',
        title: 'Identify Denial Root Cause',
        skill: 'decision-making',
        points: 35,
        hint: 'Look for the fixable upstream system/process gap rather than blaming individuals.',
        task: {
          kind: 'single-choice',
          instruction: 'Twelve fictional imaging denials occurred because a new HMO plan was missing from the scheduler’s PA prompt list. What is the true root cause?',
          options: [
            { id: 'u', label: 'Outdated scheduling PA prompt configuration failing to flag the new HMO plan pre-service' },
            { id: 'p', label: 'Front-desk staff not caring about their jobs' },
            { id: 'm', label: 'The color theme on the scheduling monitor' },
            { id: 'i', label: 'An unpredictable weather event' },
          ],
          correctOptionId: 'u',
          explanation: 'Targeting the missing PA prompt configuration eliminates recurring denials permanently.',
        },
      },
      {
        id: 's24-cap',
        title: 'Sequence a Complete Corrective Action Plan (CAP)',
        skill: 'sequence',
        points: 30,
        hint: 'Findings only close AFTER a fresh re-audit verifies the fix worked.',
        task: {
          kind: 'workflow-order',
          instruction: 'Arrange the closed-loop remediation steps in the proper order.',
          steps: [
            { id: 'c1', label: 'Document factual audit finding and verified upstream root cause' },
            { id: 'c2', label: 'Assign named owner, preventive SOP/prompt update, and target milestone' },
            { id: 'c3', label: 'Implement the fix and brief affected team members' },
            { id: 'c4', label: 'Run a fresh sample re-audit to verify improvement before marking Verified Closed' },
          ],
          correctOrder: ['c1', 'c2', 'c3', 'c4'],
          explanation: 'A disciplined CAP documents root cause, assigns ownership/milestones, executes the fix, and verifies with fresh evidence before closing.',
        },
      },
    ],
    linkedLessonIds: ['ule-099', 'ule-100', 'ule-101', 'ule-102', 'ule-103'],
    linkedGlossaryIds: [
      'term-payment-reconciliation',
      'term-internal-control',
      'term-root-cause-analysis',
      'term-corrective-action',
      'term-remediation',
    ],
    skillsCovered: ['accuracy', 'decision-making', 'sequence'],
    dataNotice:
      'Educational simulation using fictional numbers and workflows only. Zero real financial data, CARC codes, or PHI.',
  },
];
