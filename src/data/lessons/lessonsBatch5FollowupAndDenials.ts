import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH5 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending AR Follow-up & Denials Subject-Matter Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-23',
  nextReview: '2027-06-23',
  changeNote:
    'Authored in Curriculum Batch 5 (Prompt 15). United States-specific conceptual overview; zero fabricated CARC/RARC codes, invented appeal deadlines, or real PHI.',
  reviewChecklistComplete: true,
};

const CIT_ACADEMY_US = {
  id: 'cit-b5-academy-denials',
  title: 'Global RCM Academy Original Educational Synthesis',
  publisher: 'Global RCM Academy',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-23',
  notes: 'Original educational workflow guidance; not legal advice or payer policy.',
};

const CIT_X12_CODES = {
  id: 'cit-b5-x12-codes',
  title: 'X12 Official Code Lists (CARC / RARC Reference)',
  publisher: 'X12 Standards Committee',
  url: 'https://x12.org/codes',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-23',
  notes: 'Official external lookup portal. Do not fabricate or memorize outdated CARC/RARC code numbers.',
};

/**
 * Curriculum Batch 5 — Part B:
 * - md-20: AR Follow-up & Payer Communication (ule-064..ule-066)
 * - md-21: Denials, CARC/RARC & Appeals (ule-067..ule-071)
 * All lessons are United States-specific educational overviews.
 */
export const LESSONS_BATCH5_FOLLOWUP_AND_DENIALS: UniversalLessonRecord[] = [
  // =========================================================================
  // DOMAIN md-20: AR FOLLOW-UP & PAYER COMMUNICATION (ule-064..ule-066)
  // =========================================================================
  {
    lessonId: 'ule-064',
    slug: 'introduction-to-ar-follow-up',
    title: 'Introduction to AR Follow-up',
    summary:
      'Explains the purpose of AR follow-up, researching claim status before calling, interpreting payer responses, planning next actions, documenting notes, and escalating stalled balances.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-20',
      domainSlug: 'ar-calling-payer-communication',
      domainTitle: 'AR Calling, Payer Communication and Correspondence',
      departmentGroup: 'Payments, AR & Denials',
      categoryId: 'cat-20-a',
      topicId: 'top-20-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 15,
    oneLineDefinition:
      'AR follow-up is the systematic research and outreach performed on unpaid open claims to determine true adjudication status, clear obstacles, document answers, and drive resolution.',
    learningObjectives: [
      'Describe the end-to-end AR follow-up loop from queue selection to documented next action.',
      'Check internal account history, clearinghouse receipts, and payer portals before calling.',
      'Differentiate normal pending processing from stalled, missing, or denied claims.',
    ],
    whatYouShouldStudyFirst: 'Review AR Prioritization and Work Queue Management (ule-063).',
    whatComesNext: 'Continue to Professional Payer Communication and Calling Workflow (ule-065).',
    prerequisites: ['ule-063'],
    previousLessonId: 'ule-063',
    nextLessonId: 'ule-065',
    explanations: {
      simple: {
        heading: 'Finding Out Why a Claim Has Not Been Paid Yet',
        body: 'AR follow-up is detective work: check the computer logs first, see where the claim is stuck at the insurer, ask clear questions if needed, and write down the exact plan to finish it.',
      },
      beginner: {
        heading: 'Start Internally Before Calling',
        body: 'Many "unpaid" claims are actually waiting on a posted check, sitting in Unapplied Cash, or rejected at the clearinghouse—checks you can finish in seconds without a phone call.',
        keyPoints: [
          'Verify payment history and Unapplied Cash before assuming non-payment.',
          'Check clearinghouse acknowledgements and payer portals (or 276/277 status).',
          'Set a concrete next-action date whenever a claim remains open.',
        ],
      },
      intermediate: {
        heading: 'Interpreting Common Claim Statuses',
        body: 'Learn what each status means operationally: "not on file" points to routing/receipt investigation; "pended for records" requires timely attachment; "processed/paid" sends you to remittance/deposit search.',
        keyPoints: [
          'Never leave a claim open with "will check later" and no owner or date.',
          'Escalate recurring payer delays showing multiple identical stalled claims.',
        ],
      },
      professional: {
        heading: 'Closing the Follow-Up Loop',
        body: 'Effective follow-up finishes every interaction knowing: exact claim status, date processed or expected, required provider action, reference ID, and next scheduled review date.',
        operationalFocus: [
          'Confirm payer fax/portal upload receipts whenever responding to record requests.',
        ],
      },
      expert: {
        heading: 'Digital-First AR Operations',
        body: 'High-efficiency RCM teams automate 276/277 status checks and payer portal scraping first—reserving human calling hours for nuanced denials, missing claims, and escalated disputes.',
        strategicConsiderations: [
          'Measure average days from first status check to final claim closure by payer.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-64-steps',
        title: 'Standard AR Follow-Up Loop',
        blocks: [
          {
            type: 'numbered-workflow',
            title: 'Before, During, and After Follow-Up',
            steps: [
              { stepNumber: '01', title: 'Check Internal Records', owner: 'AR Specialist', description: 'Confirm no unposted payment, credit balance, or front-end rejection already exists.' },
              { stepNumber: '02', title: 'Check Electronic Status', owner: 'AR Specialist', description: 'Use payer portal or 276/277 status inquiry before calling live support.' },
              { stepNumber: '03', title: 'Contact Payer If Needed', owner: 'AR Specialist', description: 'Resolve missing info, pended holds, or unclear denials with prepared identifiers.' },
              { stepNumber: '04', title: 'Document & Schedule', owner: 'AR Specialist', description: 'Log ref ID, exact status, action owner, and next follow-up date.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-ar-follow-up', 'term-claim-status', 'term-ar-aging'] },
          {
            type: 'key-takeaways',
            items: [
              'Check internal ledgers, clearinghouse receipts, and portals before calling payers.',
              'Every status check ends with a clear next action and scheduled review date.',
              'Escalate systemic payer stalls promptly instead of repeating solo calls.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-ar-follow-up', 'term-claim-status', 'term-ar-aging'],
    terminologyHighlights: [],
    relatedLessons: ['ule-063', 'ule-065', 'ule-066'],
    assessmentReferences: ['asmt-09-backend-rcm'],
    flashcards: [
      { id: 'fc-064-1', front: 'What should you ALWAYS check before calling an insurer about an unpaid claim?', back: 'Internal payment/unapplied cash history, clearinghouse acknowledgements, and payer portal / 276/277 status.', category: 'AR Follow-up' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-064-1',
        prompt: 'A payer portal reports a claim is "Not on file" 45 days after billing. What is the BEST first check?',
        options: [
          'Review clearinghouse acknowledgements and payer routing ID to confirm transmission receipt',
          'Write off the balance immediately',
          'Close the patient’s chart',
          'Assume payment arrives automatically next week',
        ],
        correctIndex: 0,
        explanation: 'A "not on file" status requires verifying transmission logs and routing IDs before taking next steps.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH5,
  },
  {
    lessonId: 'ule-065',
    slug: 'professional-payer-communication-calling-workflow',
    title: 'Professional Payer Communication and Calling Workflow',
    summary:
      'Covers pre-call checklists, identity verification, secure minimum-necessary PHI handling, respectful communication, structured questions, and an original fictional payer call conversation.',
    lessonType: 'professional-skill',
    taxonomy: {
      domainId: 'md-20',
      domainSlug: 'ar-calling-payer-communication',
      domainTitle: 'AR Calling, Payer Communication and Correspondence',
      departmentGroup: 'Payments, AR & Denials',
      categoryId: 'cat-20-a',
      topicId: 'top-20-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Professional payer communication gathers complete, verifiable claim status facts respectfully and securely—sharing only minimum-necessary PHI and leaving clear call documentation.',
    learningObjectives: [
      'Assemble a complete pre-call checklist before dialing a US payer representative.',
      'Apply HIPAA minimum-necessary PHI safeguards during verbal verification.',
      'Ask targeted, courteous follow-up questions that produce actionable next steps.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to AR Follow-up (ule-064).',
    whatComesNext: 'Continue to AR Follow-up Documentation and Resolution Tracking (ule-066).',
    prerequisites: ['ule-064'],
    previousLessonId: 'ule-064',
    nextLessonId: 'ule-066',
    explanations: {
      simple: {
        heading: 'Be Prepared, Polite, Private, and Thorough',
        body: 'Before calling an insurer, pull up the exact claim details so you do not scramble on the line. Speak calmly, share only the patient details needed to verify the claim, and write down the rep’s name and reference number.',
      },
      beginner: {
        heading: 'Pre-Call Checklist Essentials',
        body: 'Keep these items ready on screen: Billing NPI/Tax ID, Patient full name & DOB, Subscriber Member ID, Date of Service, Total billed charge, Claim control ID (if assigned), and your exact question.',
        keyPoints: [
          'Verify caller identity cleanly according to payer security protocols.',
          'Never discuss patient information in unsecure open areas or share extra unrelated clinical notes.',
          'Always ask for the representative’s name (or ID) and call reference number.',
        ],
      },
      intermediate: {
        heading: 'Asking Better Questions',
        body: 'Instead of stopping at "it’s pending," ask: "Is anything missing from our clinic? What is the expected processing timeframe? Can you share the tracking ID and confirm where documentation should go if needed?"',
        keyPoints: [
          'If told a claim paid, verify check/EFT number, payment date, amount, and mailing/EFT destination.',
          'If told a claim denied, confirm denial date, reason, and whether reconsideration or formal appeal applies.',
        ],
      },
      professional: {
        heading: 'De-Escalation & Supervisor Requests',
        body: 'When a representative cannot resolve a complex issue or gives conflicting answers, remain calm and ask politely for escalation or written clarification—documenting every step objectively.',
        operationalFocus: [
          'Read back key numbers (claim ID, check number, reference ID) phonetically to prevent note typos.',
        ],
      },
      expert: {
        heading: 'Standardized Call QA Coaching',
        body: 'Leading RCM teams calibrate call quality around completeness, accuracy of recorded status, HIPAA awareness, professionalism, and zero unnecessary repeat calls.',
        strategicConsiderations: [
          'Track top call reasons monthly to shift routine questions onto automated portals or 276/277.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-65-dialogue',
        title: 'Fictional Payer Call Example (Zero Real PHI)',
        blocks: [
          { type: 'worked-example', exampleId: 'ex-ule065-call' },
          { type: 'glossary-ref', termIds: ['term-payer-communication', 'term-ar-follow-up', 'term-claim-status', 'term-hipaa'] },
          {
            type: 'key-takeaways',
            items: [
              'Preparation cuts call time and prevents unnecessary repeat callbacks.',
              'Share only minimum-necessary PHI required to verify the specific claim.',
              'Always confirm representative ID, call reference number, and exact next step.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-ule065-call',
        title: 'Sample Fictional Claim Status Call',
        scenarioLabel: 'Educational Fictional Script — Zero Real Patient Data',
        context: 'AR Specialist Alex calls fictional Horizon Demo Plan regarding a 50-day open outpatient claim ($240 billed).',
        steps: [
          { label: 'Verification', detail: 'Alex provides practice NPI, callback number, fictional patient name/DOB, subscriber ID, DOS, and billed amount—nothing extraneous.' },
          { label: 'Status Question', detail: 'Alex asks: "Can you confirm receipt date, current processing status, and whether any additional documentation is needed?"' },
          { label: 'Payer Response', detail: 'Rep notes the claim pended 10 days ago awaiting a routine referral confirmation submitted through the payer portal.' },
          { label: 'Read-Back & Close', detail: 'Alex reads back the portal path, claim control ID, rep ID, and call reference number—confirming next review in 10 business days.' },
        ],
        outcome: 'Exact hold reason identified on one respectful, HIPAA-aligned call with complete documentation.',
        educationalNote: '100% fictional dialogue illustrating structured communication—never reuse real patient info in training scripts.',
      },
    ],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-payer-communication', 'term-ar-follow-up', 'term-claim-status', 'term-hipaa'],
    terminologyHighlights: [],
    relatedLessons: ['ule-064', 'ule-066', 'ule-067'],
    assessmentReferences: ['asmt-09-backend-rcm'],
    flashcards: [
      { id: 'fc-065-1', front: 'What two identifiers should you ALWAYS collect before ending a payer status call?', back: 'The representative’s name/ID and the unique call reference number.', category: 'Communication' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-065-1',
        prompt: 'During a claim status call, a payer rep says the claim "paid last week." Which details should you verify before closing the call?',
        options: [
          'Check/EFT number, payment date, paid amount, and payment destination',
          'Hang up immediately with no notes',
          'Ask for the rep’s personal home phone number',
          'Write off the entire claim automatically',
        ],
        correctIndex: 0,
        explanation: 'Confirming EFT/check trace details allows payment posting to locate the cash and reconcile cleanly.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH5,
  },
  {
    lessonId: 'ule-066',
    slug: 'ar-follow-up-documentation-resolution-tracking',
    title: 'AR Follow-up Documentation and Resolution Tracking',
    summary:
      'Establishes rigorous account-note standards: reference IDs, dates, contact channels, objective statuses, promised-action tracking, scheduled follow-ups, escalations, and audit trails.',
    lessonType: 'professional-skill',
    taxonomy: {
      domainId: 'md-20',
      domainSlug: 'ar-calling-payer-communication',
      domainTitle: 'AR Calling, Payer Communication and Correspondence',
      departmentGroup: 'Payments, AR & Denials',
      categoryId: 'cat-20-a',
      topicId: 'top-20-2',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 14,
    oneLineDefinition:
      'Strong AR follow-up documentation creates an objective, timestamped audit trail so any teammate or auditor can understand what happened, what is promised next, and when to follow up.',
    learningObjectives: [
      'Write concise, objective AR notes containing all core audit elements.',
      'Track promised payer actions, pending uploads, and scheduled review dates cleanly.',
      'Avoid vague, opinion-based, or incomplete notes that force repeat calls.',
    ],
    whatYouShouldStudyFirst: 'Review Professional Payer Communication and Calling Workflow (ule-065).',
    whatComesNext: 'Continue to Introduction to Healthcare Claim Denials (ule-067).',
    prerequisites: ['ule-065'],
    previousLessonId: 'ule-065',
    nextLessonId: 'ule-067',
    explanations: {
      simple: {
        heading: 'Write Notes Your Future Teammate Will Thank You For',
        body: 'If you leave out the reference number or next step, the next person working that claim has to start over from zero. Clear, factual notes turn every call into lasting progress.',
      },
      beginner: {
        heading: 'Core Fields in Every Good AR Note',
        body: 'Use a simple repeatable formula: Date + Channel + Contact/Rep + Claim Control ID + Objective Status + Reference # + Action Taken + Next Follow-Up Date.',
        keyPoints: [
          'Keep language factual and professional—never record personal opinions or frustrations.',
          'Always attach or cross-reference confirmation receipts for faxed/uploaded records.',
          'Set a concrete calendar/workqueue tickler date.',
        ],
      },
      intermediate: {
        heading: 'Why Vague Notes Destroy Efficiency',
        body: 'Notes like "called payer, still pending" waste everyone’s time. Specific notes ("Claim #1234 pending routine review, rec’d 12/01, rep Jordan ID 884, Ref #R992, F/U 12/28") prove progress and support dispute timelines.',
        keyPoints: [
          'Note promised-action deadlines when payers commit to reprocess a claim.',
          'Escalate if a promised action fails twice consecutively.',
        ],
      },
      professional: {
        heading: 'Audit Trail & Timely-Filing Proof',
        body: 'Complete follow-up logs paired with correspondence receipts help substantiate timely action during escalated payer reviews and compliance audits.',
        operationalFocus: [
          'Use standardized organizational note templates or abbreviations defined in policy.',
        ],
      },
      expert: {
        heading: 'Structured Note Taxonomy for Analytics',
        body: 'Tagging standardized outcome codes alongside free-text notes lets leadership report pending-payer trends, broken promises, and rework cycles accurately.',
        strategicConsiderations: [
          'Audit random AR notes monthly for completeness and objective professionalism.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-66-compare',
        title: 'Weak vs. Strong AR Note Examples',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule066-notes' },
          { type: 'glossary-ref', termIds: ['term-ar-follow-up', 'term-payer-communication', 'term-claim-status'] },
          {
            type: 'key-takeaways',
            items: [
              'Strong AR notes include date, channel, contact ID, status, reference #, action, and next date.',
              'Keep every entry strictly objective, factual, and free of emotional commentary.',
              'Complete notes eliminate redundant calls and strengthen audit trails.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule066-notes',
        caption: 'Illustrative AR Follow-Up Note Comparison (Fictional)',
        headers: ['Type', 'Example Note Text', 'Why It Works or Fails'],
        rows: [
          ['Weak', '"Called ins, they were slow, still waiting."', 'Missing claim ID, rep, status reason, ref #, and next date'],
          ['Strong', '"12/23 Portal+Call w/ Demo Plan (Rep ID 402, Ref #P-8812). Clm #C104 pended awaiting referral. Uploaded PDF conf #U-219. F/U 01/06."', 'Objective, auditable, actionable with clear next date'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-ar-follow-up', 'term-payer-communication', 'term-claim-status'],
    terminologyHighlights: [],
    relatedLessons: ['ule-064', 'ule-065', 'ule-067'],
    assessmentReferences: ['asmt-09-backend-rcm'],
    flashcards: [
      { id: 'fc-066-1', front: 'Why should AR follow-up notes remain strictly objective and factual?', back: 'They are permanent operational/audit records potentially reviewed by supervisors, auditors, or compliance teams.', category: 'Documentation' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-066-1',
        prompt: 'Which AR follow-up note BEST meets professional audit-trail standards?',
        options: [
          'Date, channel, rep ID, claim ID, factual status, ref #, action taken, and next follow-up date',
          '"Rep was rude, will try next month maybe"',
          '"Left voicemail — done"',
          'Blank note field with account marked closed',
        ],
        correctIndex: 0,
        explanation: 'Structured factual notes let any teammate pick up the claim cleanly without guessing or duplicating calls.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH5,
  },

  // =========================================================================
  // DOMAIN md-21: DENIALS, CARC/RARC & APPEALS (ule-067..ule-071)
  // =========================================================================
  {
    lessonId: 'ule-067',
    slug: 'introduction-to-healthcare-claim-denials',
    title: 'Introduction to Healthcare Claim Denials',
    summary:
      'Defines claim denials, contrasts rejections vs. denials, classifies administrative vs. clinical/coverage denials, and outlines denial work queues and upstream prevention.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-21',
      domainSlug: 'denial-management-carc-rarc-appeals',
      domainTitle: 'Denial Management, CARC, RARC and Appeals',
      departmentGroup: 'Payments, AR & Denials',
      categoryId: 'cat-21-a',
      topicId: 'top-21-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'A healthcare claim denial is a payer’s formal adjudicated determination declining to pay all or part of a billed service, communicated on an EOB/ERA with explanation codes.',
    learningObjectives: [
      'Differentiate front-end rejections (pre-adjudication) from adjudicated denials.',
      'Group common US denial categories (eligibility, auth, coding/docs, coverage, timely filing).',
      'Recognize why denial management pairs resolution with upstream prevention.',
    ],
    whatYouShouldStudyFirst: 'Review AR Follow-up Documentation and Resolution Tracking (ule-066).',
    whatComesNext: 'Continue to Understanding CARC and RARC Concepts (ule-068).',
    prerequisites: ['ule-066', 'ule-054'],
    previousLessonId: 'ule-066',
    nextLessonId: 'ule-068',
    explanations: {
      simple: {
        heading: 'Reviewed and Turned Down — With an Explanation',
        body: 'Unlike a rejection that bounced back at the front door, a denial means the insurance company actually opened and reviewed your claim—and decided not to pay part or all of it for a stated reason.',
      },
      beginner: {
        heading: 'Common Families of Claim Denials',
        body: 'Most denials fall into clear operational buckets: registration/eligibility, missing prior authorization, coding/modifier issues, documentation/medical necessity, benefit exclusions, duplicates, or late filing.',
        keyPoints: [
          'Always verify whether a denial is correctable ("soft" denial) or policy-driven/non-recoverable ("hard" denial).',
          'Route denials automatically into categorized work queues by owner.',
          'Fixing one root cause upstream prevents dozens of repeat denials next month.',
        ],
      },
      intermediate: {
        heading: 'Administrative vs. Clinical Denials',
        body: 'Administrative denials often involve missing IDs, auth numbers, or filing proof; clinical denials question medical necessity, level of care, or documentation completeness and require coder/clinician review.',
        keyPoints: [
          'Never write off a denial blindly without confirming whether it is valid or fixable.',
          'Conversely, never appeal a genuinely non-covered service improperly.',
        ],
      },
      professional: {
        heading: 'Denial Work Queue Ownership',
        body: 'Routing coding denials to HIM/coders, authorization denials to patient access, and policy disputes to appeals specialists resolves issues faster than dumping every denial onto one desk.',
        operationalFocus: [
          'Track initial denial volume separately from net final unrecoverable write-offs.',
        ],
      },
      expert: {
        heading: 'Systemic Denial Governance',
        body: 'Executive denial committees meet regularly across front-end access, clinical documentation, coding, contracting, and IT to shrink preventable denial inflow continuously.',
        strategicConsiderations: [
          'Separate payer policy changes from internal process defects in executive dashboards.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-67-cats',
        title: 'Common US Denial Categories',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule067-cats' },
          { type: 'glossary-ref', termIds: ['term-denial', 'term-rejection', 'term-denial-prevention'] },
          {
            type: 'key-takeaways',
            items: [
              'Denials happen after payer adjudication and appear on EOB/ERA notices.',
              'Classifying denials by root cause routes them to the right owning team.',
              'Strong denial management emphasizes prevention as much as recovery.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule067-cats',
        caption: 'Conceptual US Claim Denial Categories',
        headers: ['Category', 'Example Issue', 'Primary Owning Team'],
        rows: [
          ['Eligibility / Coverage', 'Inactive coverage on DOS or wrong primary plan', 'Patient Access / Billing'],
          ['Prior Authorization', 'Required pre-approval missing or expired', 'Access / Clinical Auth Team'],
          ['Coding / Documentation', 'Mismatch between service, diagnosis, or note', 'Coding / CDI / Provider'],
          ['Duplicate / Timely Filing', 'Repeat bill or missed plan deadline', 'Billing / AR Follow-up'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-denial', 'term-rejection', 'term-denial-prevention'],
    terminologyHighlights: [],
    relatedLessons: ['ule-068', 'ule-069', 'ule-070'],
    assessmentReferences: ['asmt-09-backend-rcm'],
    flashcards: [
      { id: 'fc-067-1', front: 'How does a denial differ from a rejection?', back: 'A rejection stops before adjudication; a denial is a formal adjudicated decision communicated on an EOB/ERA.', category: 'Denials' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-067-1',
        prompt: 'Which denial category is MOST appropriately routed to coding/CDI review rather than fixed arbitrarily by a biller?',
        options: ['Medical necessity or clinical documentation discrepancy', 'Typo in the clinic fax number', 'Unposted EFT deposit', 'Paper envelope tear'],
        correctIndex: 0,
        explanation: 'Clinical and documentation-related denials require qualified coding/CDI/clinician review.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US, CIT_X12_CODES],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH5,
  },
  {
    lessonId: 'ule-068',
    slug: 'understanding-carc-and-rarc-concepts',
    title: 'Understanding CARC and RARC Concepts',
    summary:
      'Explains the conceptual purpose of Claim Adjustment Reason Codes (CARC), Remittance Advice Remark Codes (RARC), and Group Codes—strictly without fabricating official code numbers or descriptions.',
    lessonType: 'coding-system',
    taxonomy: {
      domainId: 'md-21',
      domainSlug: 'denial-management-carc-rarc-appeals',
      domainTitle: 'Denial Management, CARC, RARC and Appeals',
      departmentGroup: 'Payments, AR & Denials',
      categoryId: 'cat-21-a',
      topicId: 'top-21-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'CARCs explain WHY a claim payment differed from the billed charge, RARCs provide supplemental remittance context, and Group Codes clarify financial responsibility categories.',
    learningObjectives: [
      'Distinguish the roles of Group Codes, CARCs, and RARCs on US remittances.',
      'Explain why remittance adjustment codes must NEVER be read in isolation without full context.',
      'Verify official current CARC/RARC definitions directly from the X12 official code-list repository.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Healthcare Claim Denials (ule-067).',
    whatComesNext: 'Continue to Denial Investigation and Root-Cause Analysis (ule-069).',
    prerequisites: ['ule-067'],
    previousLessonId: 'ule-067',
    nextLessonId: 'ule-069',
    explanations: {
      simple: {
        heading: 'Three Clues That Work Together on a Payment Notice',
        body: 'When an insurer changes a billed amount, three labels explain it together: WHO owns the difference (Group Code), WHY the amount changed (CARC), and any EXTRA detail or note (RARC).',
      },
      beginner: {
        heading: 'Purpose of Each Code Family',
        body: 'Rather than memorizing old cheat-sheets, understand how these three layers combine inside standardized US electronic remittances (835 concept).',
        keyPoints: [
          'Group Codes: indicate financial responsibility category (e.g., contractual vs. patient responsibility).',
          'CARC (Claim Adjustment Reason Code): states the core reason a payment was adjusted or denied.',
          'RARC (Remittance Advice Remark Code): adds supplemental explanation or alerts.',
        ],
      },
      intermediate: {
        heading: 'Avoid Guessing From One Code Alone',
        body: 'A single CARC can point to different practical fixes depending on its paired Group Code, RARC remark, and the underlying claim history—always read the full combination.',
        keyPoints: [
          'Official code lists update periodically through X12—never rely on outdated screenshots.',
          'Never fabricate code numbers or assume a shorthand software nickname matches official wording.',
        ],
      },
      professional: {
        heading: 'Official Lookup Discipline',
        body: 'When onboarding a new denial trend or configuring auto-posting rules, validate exact code descriptions straight from X12 official code lists before changing workflows.',
        operationalFocus: [
          'Map CARC/RARC combinations to clear owning workqueues rather than broad catch-all labels.',
        ],
      },
      expert: {
        heading: 'Automated Denial Taxonomy Maintenance',
        body: 'Enterprise RCM teams schedule regular synchronization with official X12 code updates so retired or revised codes do not silently misroute denials inside analytics dashboards.',
        strategicConsiderations: [
          'Verify external references directly via x12.org/codes (pending human CMS verification in Academy registry).',
        ],
      },
    },
    sections: [
      {
        id: 'sec-68-layers',
        title: 'Group Code + CARC + RARC Conceptual Layers',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule068-codes' },
          {
            type: 'warning-compliance',
            title: 'Zero Fabricated CARC/RARC Code Values',
            body: 'This lesson teaches code STRUCTURE and PURPOSE only. It intentionally does NOT invent CARC/RARC code numbers or reproduce proprietary/unverified official descriptions. Always look up current codes directly via X12 official lists (https://x12.org/codes).',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-carc', 'term-rarc', 'term-adjustment', 'term-remittance'] },
          {
            type: 'key-takeaways',
            items: [
              'Group Codes classify responsibility; CARCs give the adjustment reason; RARCs add remark context.',
              'Read Group + CARC + RARC together—never assume action from one code alone.',
              'Always verify current official wording via X12 official code lists.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule068-codes',
        caption: 'Conceptual Relationship of Remittance Adjustment Elements (United States)',
        headers: ['Element', 'Question It Answers', 'Where to Verify Official List'],
        rows: [
          ['Group Code', 'Who generally bears financial responsibility for the adjustment?', 'Official X12 Standards'],
          ['CARC', 'Why was the billed amount adjusted or denied?', 'x12.org/codes (CARC List)'],
          ['RARC', 'What extra context or specific instruction explains the decision?', 'x12.org/codes (RARC List)'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-carc', 'term-rarc', 'term-adjustment', 'term-remittance'],
    terminologyHighlights: [
      { abbr: 'CARC', term: 'Claim Adjustment Reason Code', note: 'Standardized code explaining why a claim payment differed from billed charges.' },
      { abbr: 'RARC', term: 'Remittance Advice Remark Code', note: 'Supplemental code providing additional remittance context or instructions.' },
    ],
    relatedLessons: ['ule-067', 'ule-069', 'ule-070'],
    assessmentReferences: ['asmt-09-backend-rcm'],
    flashcards: [
      { id: 'fc-068-1', front: 'Which code adds supplemental context alongside a CARC?', back: 'RARC (Remittance Advice Remark Code).', category: 'CARC/RARC' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-068-1',
        prompt: 'Why should billing staff NEVER decide an appeal or write-off based solely on a single memorized CARC label?',
        options: [
          'Because accurate interpretation requires full Group Code + CARC + RARC context, claim history, and current official X12 definitions',
          'Because CARCs are decorative only',
          'Because RARCs only apply to paper mail',
          'Because official code lists never update',
        ],
        correctIndex: 0,
        explanation: 'Accurate action depends on the complete remittance context and current official definitions.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_X12_CODES, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH5,
  },
  {
    lessonId: 'ule-069',
    slug: 'denial-investigation-root-cause-analysis',
    title: 'Denial Investigation and Root-Cause Analysis',
    summary:
      'Teaches disciplined denial investigation across claim history, remittance details, clinical documentation, eligibility/auth records, coding review, payer checks, corrective actions, and prevention.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-21',
      domainSlug: 'denial-management-carc-rarc-appeals',
      domainTitle: 'Denial Management, CARC, RARC and Appeals',
      departmentGroup: 'Payments, AR & Denials',
      categoryId: 'cat-21-a',
      topicId: 'top-21-2',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Denial investigation gathers full evidence from the claim, remittance, clinical record, and payer history to uncover the true root cause before selecting a compliant resolution path.',
    learningObjectives: [
      'Execute the five-stage denial investigation and resolution lifecycle.',
      'Separate surface symptoms from true upstream root causes.',
      'Choose accurately between corrected claim, reconsideration/appeal, payer follow-up, or justified closure.',
    ],
    whatYouShouldStudyFirst: 'Review Understanding CARC and RARC Concepts (ule-068).',
    whatComesNext: 'Continue to Appeals, Reconsiderations and Claim Dispute Workflows (ule-070).',
    prerequisites: ['ule-068'],
    previousLessonId: 'ule-068',
    nextLessonId: 'ule-070',
    explanations: {
      simple: {
        heading: 'Diagnose the Real Problem Before Trying a Fix',
        body: 'Just like a mechanic checks the engine before replacing a part, denial investigation reviews the chart, coverage, and claim history first so you pick the right fix—not a wild guess.',
      },
      beginner: {
        heading: 'Evidence Checklist for Every Denial',
        body: 'Pull together five pieces before acting: original submitted claim, full EOB/ERA remarks, eligibility/auth proof, signed clinical documentation, and account communication notes.',
        keyPoints: [
          'Check whether an internal typo caused it vs. a payer processing error.',
          'Escalate clinical/coding discrepancies to certified coders or clinicians.',
          'Log the true root cause category so trends show up in monthly reviews.',
        ],
      },
      intermediate: {
        heading: 'Distinguishing Surface Symptom From Root Cause',
        body: 'A claim denying for "missing authorization" might actually stem from a scheduling desk forgetting to flag an imaging order, OR a payer mismatching a valid auth number—two completely different upstream fixes!',
        keyPoints: [
          'Verify whether identical denials affect multiple patients at once.',
          'Document exact evidence supporting any next-step dispute.',
        ],
      },
      professional: {
        heading: 'Action Path Discipline',
        body: 'Send corrected claims ONLY for actual errors in submitted data; send appeals/reconsiderations when the original claim was accurate and supported by evidence.',
        operationalFocus: [
          'Verify prior submission history so corrected claims do not duplicate.',
        ],
      },
      expert: {
        heading: 'Closing the Prevention Loop',
        body: 'Pairing root-cause categorization with departmental ownership closes the loop—shrinking future denial volume while keeping compliance intact.',
        strategicConsiderations: [
          'Review repeat denials by root cause monthly and audit fix effectiveness after 30–60 days.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-69-life',
        title: 'Denial Investigation & Resolution Lifecycle',
        blocks: [
          { type: 'diagram', diagramId: 'diag-ule069-denial' },
          { type: 'glossary-ref', termIds: ['term-denial', 'term-denial-prevention', 'term-carc', 'term-rarc'] },
          {
            type: 'key-takeaways',
            items: [
              'Review full claim, remittance, documentation, and auth evidence before choosing a fix.',
              'True root-cause classification separates internal defects from payer errors.',
              'Every resolved denial feeds upstream learning to prevent repeats.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [
      {
        id: 'diag-ule069-denial',
        kind: 'denial-investigation-lifecycle',
        title: 'Denial Investigation & Root-Cause Resolution Lifecycle',
        description: 'Structured five-stage flow from reading remittance codes through upstream denial prevention.',
        caption: 'Conceptual United States denial resolution workflow.',
        accessibleSummary: 'Stage 01 Identify Denial, Stage 02 Investigate, Stage 03 Classify Root Cause, Stage 04 Resolve Path (correct, appeal, or close), Stage 05 Prevent Repeat.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-denial', 'term-denial-prevention', 'term-carc', 'term-rarc'],
    terminologyHighlights: [],
    relatedLessons: ['ule-068', 'ule-070', 'ule-071'],
    assessmentReferences: ['asmt-09-backend-rcm'],
    flashcards: [
      { id: 'fc-069-1', front: 'When do you submit a corrected claim vs. an appeal?', back: 'Corrected claim fixes an error in the submitted data; appeal disputes a payer decision when the original claim was accurate and supported.', category: 'Denials' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-069-1',
        prompt: 'A claim is denied for missing prior authorization, yet the clinic DOES hold a valid active authorization matching the date and service. What is the best root-cause finding?',
        options: [
          'Verify whether the auth number was omitted on the claim (corrected submission) or overlooked by the payer (reconsideration/appeal with proof)',
          'Write off the balance instantly',
          'Alter the date of service',
          'Ignore the authorization proof',
        ],
        correctIndex: 0,
        explanation: 'Investigating whether the number was missing vs. payer-overlooked determines the exact compliant resolution path.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US, CIT_X12_CODES],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH5,
  },
  {
    lessonId: 'ule-070',
    slug: 'appeals-reconsiderations-claim-dispute-workflows',
    title: 'Appeals, Reconsiderations and Claim Dispute Workflows',
    summary:
      'Contrasts reconsiderations vs. formal appeals, outlines supporting evidence packets, payer-specific submission rules, tracking, and escalation—never inventing deadlines or guaranteeing outcomes.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-21',
      domainSlug: 'denial-management-carc-rarc-appeals',
      domainTitle: 'Denial Management, CARC, RARC and Appeals',
      departmentGroup: 'Payments, AR & Denials',
      categoryId: 'cat-21-b',
      topicId: 'top-21-3',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Reconsiderations request an initial/informal second look, while formal appeals present structured, evidence-backed disputes following payer-specific rules and deadlines.',
    learningObjectives: [
      'Distinguish reconsideration from formal appeal concepts clearly.',
      'Assemble a complete, factual, minimum-necessary supporting documentation packet.',
      'Verify exact payer-specific appeal channels and deadlines directly—never guessing or guaranteeing outcomes.',
    ],
    whatYouShouldStudyFirst: 'Review Denial Investigation and Root-Cause Analysis (ule-069).',
    whatComesNext: 'Continue to Denial Analytics, Prevention and Recovery Performance (ule-071).',
    prerequisites: ['ule-069'],
    previousLessonId: 'ule-069',
    nextLessonId: 'ule-071',
    explanations: {
      simple: {
        heading: 'Asking Respectfully for a Fair Second Review',
        body: 'When a valid, documented claim is denied, a reconsideration asks the insurer for an initial quick check, while a formal appeal builds a written evidence package following the plan’s official rules.',
      },
      beginner: {
        heading: 'What Goes Into a Strong Dispute Packet',
        body: 'Keep packets concise, organized, and factual: cover letter referencing claim ID/DOS/member ID, copy of denial notice, exact issue explanation, and relevant signed supporting records.',
        keyPoints: [
          'Always verify payer-specific forms, mailing/portal addresses, and deadlines directly.',
          'Never invent appeal deadlines or promise a patient an appeal will succeed.',
          'Save submission proof (portal confirmation, certified mail/fax receipt) immediately.',
        ],
      },
      intermediate: {
        heading: 'Reconsideration vs. Formal Appeal',
        body: 'Reconsideration works for simpler informal reviews when allowed by the payer; formal appeals follow structured multi-level determination processes governed by plan contract or federal/state program rules.',
        keyPoints: [
          'Check whether sending an informal reconsideration pauses or does NOT pause formal appeal deadlines!',
          'Share only minimum-necessary PHI relevant to the disputed service.',
        ],
      },
      professional: {
        heading: 'Escalation & Tracking Governance',
        body: 'Track every open appeal on a dedicated workqueue with submission date, channel, proof ID, expected payer response window, and determination outcome.',
        operationalFocus: [
          'Escalate high-dollar clinical disputes to clinician peer-to-peer review or leadership when warranted.',
        ],
      },
      expert: {
        heading: 'Compliance & Non-Legal-Advice Boundary',
        body: 'Billing teams prepare factual administrative and documentation-backed disputes; complex legal/regulatory challenges escalate to qualified healthcare compliance or legal counsel.',
        strategicConsiderations: [
          'Review overturn vs. upheld determinations quarterly to refine packet quality and stop futile appeals.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-70-flow',
        title: 'Appeal & Reconsideration Workflow',
        blocks: [
          { type: 'diagram', diagramId: 'diag-ule070-appeal' },
          {
            type: 'warning-compliance',
            title: 'No Invented Deadlines, No Guaranteed Outcomes, Not Legal Advice',
            body: 'Appeal tiers, forms, and filing deadlines vary across US Medicare, Medicaid, and commercial plans. Verify exact requirements directly with the payer. Submitting an appeal never guarantees payment, and educational guidance here is NOT legal advice.',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-appeal', 'term-reconsideration', 'term-denial'] },
          {
            type: 'key-takeaways',
            items: [
              'Reconsideration is typically an initial/informal review; appeals are formal structured disputes.',
              'Attach only relevant signed records and save verified submission proof.',
              'Always verify payer-specific rules and deadlines directly—outcomes are never guaranteed.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [
      {
        id: 'diag-ule070-appeal',
        kind: 'appeal-reconsideration-workflow',
        title: 'Appeal & Reconsideration Workflow',
        description: 'Conceptual US routing from verified denial through reconsideration or formal appeal tracking.',
        caption: 'Conceptual educational workflow only — exact rules and deadlines vary by payer.',
        accessibleSummary: 'Verified Denial routes to either Reconsideration (informal initial review) or Formal Appeal (evidence-backed dispute), then Submit and Track with proof, leading to Determination (post or escalate).',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-appeal', 'term-reconsideration', 'term-denial'],
    terminologyHighlights: [],
    relatedLessons: ['ule-069', 'ule-071'],
    assessmentReferences: ['asmt-09-backend-rcm'],
    flashcards: [
      { id: 'fc-070-1', front: 'Does submitting a formal appeal guarantee claim payment?', back: 'No—appeals request fair re-review under payer/program rules; outcomes are never guaranteed.', category: 'Appeals' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-070-1',
        prompt: 'Which practice is essential when submitting a claim appeal packet?',
        options: [
          'Verify payer-specific instructions/deadlines, attach minimum-necessary supporting evidence, and retain submission proof',
          'Email the patient’s entire unrelated lifetime chart unencrypted',
          'Assume every US insurer uses one identical universal deadline',
          'Promise the patient in writing that the appeal is guaranteed to win',
        ],
        correctIndex: 0,
        explanation: 'Compliant appeals follow exact payer instructions, protect PHI, and preserve proof of timely filing.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers', 'Commercial', 'Medicare', 'Medicaid'],
    governance: GOV_BATCH5,
  },
  {
    lessonId: 'ule-071',
    slug: 'denial-analytics-prevention-recovery-performance',
    title: 'Denial Analytics, Prevention and Recovery Performance',
    summary:
      'Introduces illustrative denial rate, first-pass resolution, recovery rate, repeat denial analysis, root-cause dashboards, and ethical reporting using fictional math only.',
    lessonType: 'calculation',
    taxonomy: {
      domainId: 'md-21',
      domainSlug: 'denial-management-carc-rarc-appeals',
      domainTitle: 'Denial Management, CARC, RARC and Appeals',
      departmentGroup: 'Payments, AR & Denials',
      categoryId: 'cat-21-a',
      topicId: 'top-21-2',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Denial analytics transforms denial counts and outcomes into honest, clearly defined metrics that prioritize prevention over endless rework.',
    learningObjectives: [
      'Compute illustrative initial denial rate and worked-denial recovery rate accurately.',
      'Explain why metric labels MUST state exact numerators, denominators, and timeframes.',
      'Use repeat-denial trends to guide ethical upstream prevention rather than hiding denials.',
    ],
    whatYouShouldStudyFirst: 'Review Appeals, Reconsiderations and Claim Dispute Workflows (ule-070).',
    whatComesNext: 'Continue to Compliance, Quality Assurance, and RCM Analytics domains as they expand.',
    prerequisites: ['ule-070'],
    previousLessonId: 'ule-070',
    nextLessonId: 'ule-072',
    explanations: {
      simple: {
        heading: 'Measuring What Happened So You Can Improve Honestly',
        body: 'Good tracking answers two plain questions: "How many claims got turned down?" and "How many did we successfully fix?"—while focusing on preventing the problem next month.',
      },
      beginner: {
        heading: 'Two Core Illustrative Metrics',
        body: 'Always label formulas clearly because teams measure rates differently (by claim count vs. dollar amount).',
        keyPoints: [
          'Illustrative Denial Rate = Denied Claims ÷ Total Adjudicated Claims × 100.',
          'Illustrative Recovery Rate = Overturned Denials ÷ Worked Denials × 100.',
          'Repeat denials highlight broken workflows that need upstream redesign.',
        ],
      },
      intermediate: {
        heading: 'Ethical Performance Reporting',
        body: 'Never bury denials by reclassifying unworked denials as generic "contractual adjustments" just to make a dashboard look prettier—honest visibility drives real improvement.',
        keyPoints: [
          'Separate initial denials from final unrecoverable write-offs.',
          'Pair recovery rate with total denial volume and labor effort.',
        ],
      },
      professional: {
        heading: 'Root-Cause Dashboard Design',
        body: 'Slice metrics by payer, location, service line, and root-cause category (Access, Auth, Coding, Billing, Payer) so leaders know exactly where one targeted fix unlocks big impact.',
        operationalFocus: [
          'Document numerator, denominator, and date anchor on every monthly KPI report.',
        ],
      },
      expert: {
        heading: 'Balanced Revenue Integrity Scorecards',
        body: 'Mature health systems reward sustained reduction in preventable initial denials alongside fair, evidence-backed recovery—never encouraging aggressive or unsupported appeals.',
        strategicConsiderations: [
          'Benchmark only against clearly matched definitions; avoid claiming universal industry targets.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-71-math',
        title: 'Illustrative Denial & Recovery Formulas',
        blocks: [
          { type: 'formula', formulaId: 'frm-ule071-denial' },
          { type: 'glossary-ref', termIds: ['term-denial-rate', 'term-recovery-rate', 'term-denial-prevention'] },
          {
            type: 'key-takeaways',
            items: [
              'Always label exact numerators, denominators, and timeframes on denial KPIs.',
              'High recovery rates should never excuse ignoring preventable initial denials.',
              'Ethical reporting never disguises denials as generic write-offs.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [],
    formulas: [
      {
        id: 'frm-ule071-denial',
        title: 'Illustrative Initial Claim Denial Rate',
        expression: 'Initial Denial Rate (%) = (Denied Claims ÷ Total Adjudicated Claims) × 100',
        variables: [
          { symbol: 'Denied Claims', label: 'Count of Denied Claims', description: 'Claims receiving an initial adjudicated denial within the selected period.' },
          { symbol: 'Total Adjudicated', label: 'Adjudicated Claim Count', description: 'Total claims processed (paid + denied) in the same period.' },
        ],
        workedExample: {
          label: 'Fictional Monthly Clinic Snapshot',
          inputs: [
            { label: 'Denied Claims', value: '18' },
            { label: 'Total Adjudicated Claims', value: '200' },
          ],
          calculationSteps: ['18 ÷ 200 = 0.09', '0.09 × 100 = 9%'],
          result: '9%',
          interpretation: '9% of adjudicated claims received an initial denial in this fictional period—use category breakdown to investigate root causes.',
        },
        disclaimer: 'Illustrative formula with fictional classroom values only — not a universal industry benchmark.',
      },
    ],
    glossaryReferences: ['term-denial-rate', 'term-recovery-rate', 'term-denial-prevention'],
    terminologyHighlights: [],
    relatedLessons: ['ule-067', 'ule-069', 'ule-070'],
    assessmentReferences: ['asmt-09-backend-rcm'],
    flashcards: [
      { id: 'fc-071-1', front: 'Why should an organization NEVER hide denials inside contractual adjustments?', back: 'It falsifies metrics, blocks root-cause prevention, and risks losing collectible revenue or misrepresenting finances.', category: 'Analytics' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-071-1',
        prompt: 'Illustrative math: Out of 50 worked denials, 30 were overturned and recovered. What is the recovery rate?',
        options: ['60%', '40%', '30%', '80%'],
        correctIndex: 0,
        explanation: '30 ÷ 50 = 0.60 = 60% recovery rate (fictional learning example only).',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH5,
  },
];
