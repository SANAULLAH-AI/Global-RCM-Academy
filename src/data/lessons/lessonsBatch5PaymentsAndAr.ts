import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH5 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending Payments & AR Subject-Matter Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-23',
  nextReview: '2027-06-23',
  changeNote:
    'Authored in Curriculum Batch 5 (Prompt 15). United States-specific conceptual overview; zero real PHI, invented filing deadlines, or real payer rates.',
  reviewChecklistComplete: true,
};

const CIT_ACADEMY_US = {
  id: 'cit-b5-academy-us',
  title: 'Global RCM Academy Original Educational Synthesis',
  publisher: 'Global RCM Academy',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-23',
  notes: 'Original illustrative workflow synthesis strictly for educational purposes.',
};

const CIT_CMS_REMIT = {
  id: 'cit-b5-cms-remit',
  title: 'CMS Coding, Billing & Remittance Resources',
  publisher: 'Centers for Medicare & Medicaid Services',
  url: 'https://www.cms.gov/medicare/coding-billing',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-23',
  notes: 'Official CMS entry point. Verify current payer/program guidance directly.',
};

/**
 * Curriculum Batch 5 — Part A:
 * - md-18: Payment Posting, EOB, ERA & Reconciliation (ule-056..ule-060)
 * - md-19: Accounts Receivable & Aging (ule-061..ule-063)
 * All lessons are United States-specific educational overviews.
 */
export const LESSONS_BATCH5_PAYMENTS_AND_AR: UniversalLessonRecord[] = [
  // =========================================================================
  // DOMAIN md-18: PAYMENT POSTING, EOB, ERA & RECONCILIATION (ule-056..060)
  // =========================================================================
  {
    lessonId: 'ule-056',
    slug: 'introduction-to-healthcare-payment-posting',
    title: 'Introduction to Healthcare Payment Posting',
    summary:
      'Explains the purpose of payment posting, payer and patient payment sources, how payments tie back to claim lines, adjustment classification, and why accurate posting anchors downstream AR and billing.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-18',
      domainSlug: 'payment-posting-eob-era-reconciliation',
      domainTitle: 'Payment Posting, EOB, ERA and Reconciliation',
      departmentGroup: 'Payments, AR & Denials',
      categoryId: 'cat-18-a',
      topicId: 'top-18-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Payment posting is the process of recording payer and patient payments, adjustments, denials, and patient responsibility accurately against the specific claim lines in the billing ledger.',
    learningObjectives: [
      'Define payment posting and explain how it links claims to cash collected.',
      'Differentiate payer payments from patient payments and cash from non-cash adjustments.',
      'Recognize why inaccurate posting distorts AR balances, patient statements, and denial tracking.',
    ],
    whatYouShouldStudyFirst: 'Review Claim Quality Assurance and First-Pass Processing (ule-055).',
    whatComesNext: 'Continue to Understanding Explanation of Benefits (EOB) (ule-057).',
    prerequisites: ['ule-055'],
    previousLessonId: 'ule-055',
    nextLessonId: 'ule-057',
    explanations: {
      simple: {
        heading: 'Updating the Account Book After Money Arrives',
        body: 'When a payment and explanation arrive from an insurer or patient, payment posting updates each visit’s receipt so everyone knows what was paid, what was discounted by contract, and what—if anything—is still owed.',
      },
      beginner: {
        heading: 'Core Sources and Entries in Payment Posting',
        body: 'Posting brings together actual money received (checks, EFTs, cards, cash) and explanatory statements (EOB/ERA) so open claim balances reflect reality.',
        keyPoints: [
          'Sources include health plans (EFT/paper checks) and patients (copays, coinsurance, balances).',
          'Always separate cash payments from non-cash contractual adjustments.',
          'Denied zero-pay lines still get posted so they trigger denial workqueues immediately.',
        ],
      },
      intermediate: {
        heading: 'Downstream Impact on AR and Patient Trust',
        body: 'One misposted line creates ripples: a patient might receive an incorrect bill for a contractual discount, or an already-paid claim might stay open on AR aging reports.',
        keyPoints: [
          'Post at the service-line level whenever remittance detail provides it.',
          'Transfer only verified patient responsibility (deductible/copay/coinsurance) to patient statements.',
        ],
      },
      professional: {
        heading: 'Accuracy, Auditability & Timely Posting SLAs',
        body: 'Most RCM teams post ERA/EFT batches within 1–2 business days of deposit so AR aging, secondary claim triggers, and denial clocks remain accurate.',
        operationalFocus: [
          'Reconcile posted totals to actual cleared bank deposits daily.',
          'Preserve EFT trace numbers and check references on every posted batch.',
        ],
      },
      expert: {
        heading: 'Automated Posting Governance',
        body: 'High-volume systems automate clean ERA auto-posting while routing zero-pays, unusual remark combinations, and recoupments directly to trained exception posters for verification.',
        strategicConsiderations: [
          'Audit auto-posting rules quarterly to prevent systematic misassignment of write-offs.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-56-lifecycle',
        title: 'Claim Payment Posting Lifecycle',
        blocks: [
          { type: 'diagram', diagramId: 'diag-ule056-posting' },
          {
            type: 'warning-compliance',
            title: 'United States Operational Context',
            body: 'Payment posting workflows described here reflect US healthcare billing standards. Never bill a participating plan’s contractual adjustment to a patient.',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-payment-posting', 'term-remittance', 'term-contractual-adjustment', 'term-adjustment'] },
          {
            type: 'key-takeaways',
            items: [
              'Payment posting records payments, adjustments, denials, and patient shares at the claim/line level.',
              'Zero-pay denials must be posted—not skipped—so follow-up queues pick them up.',
              'Accurate posting keeps patient statements, AR aging, and cash books reliable.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [
      {
        id: 'diag-ule056-posting',
        kind: 'payment-posting-lifecycle',
        title: 'Claim Payment Posting Lifecycle',
        description: 'End-to-end conceptual workflow from receiving remittances to balancing bank deposits.',
        caption: 'Conceptual United States payment posting lifecycle.',
        accessibleSummary: 'Five-step flow: Receive Remit, Match to Claim, Post Payment, Classify Adjustment, and Balance and Close against bank deposit total.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-payment-posting', 'term-remittance', 'term-contractual-adjustment', 'term-adjustment'],
    terminologyHighlights: [
      { abbr: 'EFT', term: 'Electronic Funds Transfer', note: 'Electronic deposit moving payer reimbursement funds into a provider bank account.' },
    ],
    relatedLessons: ['ule-057', 'ule-058', 'ule-059'],
    assessmentReferences: ['asmt-09-backend-rcm'],
    flashcards: [
      { id: 'fc-056-1', front: 'Should a $0-paid denied claim line still be posted?', back: 'Yes—posting zero-pay denials removes guesswork and routes the claim into the denial resolution queue.', category: 'Payment Posting' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-056-1',
        prompt: 'Why is separating cash payments from non-cash contractual adjustments essential during posting?',
        options: [
          'So net collections, open AR balances, and patient statements stay accurate',
          'Because insurers prohibit recording discounts',
          'So patients get billed the full gross charge',
          'To skip daily bank deposit reconciliation',
        ],
        correctIndex: 0,
        explanation: 'Payments record actual cash received; adjustments explain non-cash balance changes under contract or policy.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US, CIT_CMS_REMIT],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH5,
  },
  {
    lessonId: 'ule-057',
    slug: 'understanding-explanation-of-benefits-eob',
    title: 'Understanding Explanation of Benefits (EOB)',
    summary:
      'Teaches how to read simplified educational Explanation of Benefits statements—claim vs. service-line sections, allowed amounts, adjustments, patient responsibility, denials—and emphasizes an EOB is NOT itself a bill.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-18',
      domainSlug: 'payment-posting-eob-era-reconciliation',
      domainTitle: 'Payment Posting, EOB, ERA and Reconciliation',
      departmentGroup: 'Payments, AR & Denials',
      categoryId: 'cat-18-a',
      topicId: 'top-18-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'An Explanation of Benefits (EOB) is a human-readable statement from a health plan explaining how a claim was processed—and is generally NOT itself a bill or payment guarantee.',
    learningObjectives: [
      'Distinguish claim-level summary fields from service-line adjudication details.',
      'Explain clearly why an EOB is an explanatory notice—not a bill asking the patient to pay the insurer.',
      'Differentiate allowed amount, contractual adjustment, payer payment, and patient responsibility.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Healthcare Payment Posting (ule-056).',
    whatComesNext: 'Continue to Understanding Electronic Remittance Advice (ERA) (ule-058).',
    prerequisites: ['ule-056'],
    previousLessonId: 'ule-056',
    nextLessonId: 'ule-058',
    explanations: {
      simple: {
        heading: 'A Report Card on Your Claim — Not a Bill',
        body: 'An EOB is a letter from the insurance company saying: "Here is what the clinic charged, here is our plan-allowed price, here is what we paid, and here is what you may owe the clinic." It is NOT a bill to pay the insurer.',
      },
      beginner: {
        heading: 'Reading an EOB Line by Line',
        body: 'Most US EOBs display a claim header (patient, provider, date, claim ID) followed by service lines showing billed charge, allowed amount, plan paid, adjustments, and patient cost-sharing.',
        keyPoints: [
          'Always verify the statement says "This is not a bill."',
          'Patients receive their actual bill from the healthcare provider—only after adjudication finishes.',
          'Denied/non-covered lines include brief reason explanations to guide next steps.',
        ],
      },
      intermediate: {
        heading: 'EOB vs. Actual Bank Payment',
        body: 'An EOB explains adjudication; actual money arrives via check or EFT. Posting staff must confirm the check/EFT accompanies or matches the EOB before recording cash.',
        keyPoints: [
          'Check for coordination-of-benefits notes when a patient carries secondary insurance.',
          'Compare EOB patient responsibility against any upfront copay already collected.',
        ],
      },
      professional: {
        heading: 'Supporting Patient Billing Questions',
        body: 'Patient financial counselors frequently walk confused callers through EOB columns—clearly distinguishing in-network contractual discounts from deductible, copay, or coinsurance.',
        operationalFocus: [
          'Use plain, respectful language when explaining why a provider statement follows an EOB.',
        ],
      },
      expert: {
        heading: 'Paper EOB Reduction & Portal Governance',
        body: 'Reducing manual paper EOB posting in favor of electronic ERA (835) cuts keying errors, speeds reconciliation, and improves denial turnaround while retaining accessible PDF archives for audits.',
        strategicConsiderations: [
          'Ensure scanned paper EOBs remain linked securely to batch control references.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-57-sample',
        title: 'Simplified Educational EOB Walkthrough (Fictional)',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule057-eob' },
          {
            type: 'warning-compliance',
            title: 'An EOB Is NOT Itself a Bill',
            body: 'In the United States, an EOB explains how a health plan processed a claim. Patients generally should NOT pay money simply upon seeing an EOB—they should compare it against the provider’s finalized statement. Figures below are strictly fictional classroom illustrations.',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-eob', 'term-allowed-amount', 'term-contractual-adjustment', 'term-patient-responsibility'] },
          {
            type: 'key-takeaways',
            items: [
              'An EOB explains claim adjudication—it is not a bill and not itself cash.',
              'Review billed, allowed, adjustment, payer paid, and patient responsibility columns separately.',
              'Check upfront payments collected at check-in before billing remaining patient balances.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule057-eob',
        caption: 'Fictional Simplified EOB Line Illustration (Educational Only)',
        headers: ['Service Line', 'Billed', 'Allowed', 'Contract. Adj.', 'Plan Paid', 'Patient Resp.'],
        rows: [
          ['Outpatient Visit (Demo)', '$200.00', '$120.00', '$80.00', '$96.00', '$24.00 (Coinsurance)'],
          ['Lab Panel (Demo)', '$60.00', '$35.00', '$25.00', '$35.00', '$0.00'],
          ['Illustrative Totals', '$260.00', '$155.00', '$105.00', '$131.00', '$24.00'],
        ],
        footnote: 'Strictly fictional numbers for learning arithmetic — NOT real payer rates or official EOB layout.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-eob', 'term-allowed-amount', 'term-contractual-adjustment', 'term-patient-responsibility'],
    terminologyHighlights: [
      { abbr: 'EOB', term: 'Explanation of Benefits', note: 'Explanatory payer statement showing how a claim was adjudicated (not a bill).' },
    ],
    relatedLessons: ['ule-056', 'ule-058', 'ule-059'],
    assessmentReferences: ['asmt-09-backend-rcm'],
    flashcards: [
      { id: 'fc-057-1', front: 'Is an EOB a bill asking the patient to pay the insurer?', back: 'No—it is an explanatory statement showing how the insurer processed the claim.', category: 'EOB' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-057-1',
        prompt: 'In the fictional EOB table ($200 billed, $120 allowed, $80 contractual adj., $96 plan paid, $24 coinsurance), what may the in-network provider bill the patient?',
        options: ['$24.00 (minus any applicable prior payments)', '$80.00 contractual adjustment', '$200.00 full billed charge', '$104.00'],
        correctIndex: 0,
        explanation: 'Participating providers may only bill verified patient responsibility ($24.00)—never the $80.00 contractual write-off.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US, CIT_CMS_REMIT],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH5,
  },
  {
    lessonId: 'ule-058',
    slug: 'understanding-electronic-remittance-advice-era',
    title: 'Understanding Electronic Remittance Advice (ERA)',
    summary:
      'Explains Electronic Remittance Advice (835 concept), how ERA relates to EOB, claim- and line-level payment/adjustment structures, auto-posting workflows, and exception handling.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-18',
      domainSlug: 'payment-posting-eob-era-reconciliation',
      domainTitle: 'Payment Posting, EOB, ERA and Reconciliation',
      departmentGroup: 'Payments, AR & Denials',
      categoryId: 'cat-18-a',
      topicId: 'top-18-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Electronic Remittance Advice (ERA; US 835 transaction concept) is the standardized machine-readable electronic file carrying claim payment, adjustment, denial, and EFT trace details for billing systems.',
    learningObjectives: [
      'Compare ERA (machine-readable provider file) with EOB (human-readable statement).',
      'Explain how auto-posting imports ERA files while flagging exceptions for human review.',
      'Describe how EFT trace references link bank deposits to ERA remittance files.',
    ],
    whatYouShouldStudyFirst: 'Review Understanding Explanation of Benefits (EOB) (ule-057).',
    whatComesNext: 'Continue to Payment Posting Workflow and Adjustment Handling (ule-059).',
    prerequisites: ['ule-057', 'ule-048'],
    previousLessonId: 'ule-057',
    nextLessonId: 'ule-059',
    explanations: {
      simple: {
        heading: 'The Digital Cousin of an EOB That Software Can Read',
        body: 'An EOB is written for human eyes; an ERA is written in computer format so billing software can automatically post dozens of claim payments in seconds—and hand tricky exceptions to a human.',
      },
      beginner: {
        heading: 'How ERA Powers Faster, Cleaner Posting',
        body: 'Because ERA follows a standardized US format (835 concept), Practice Management software reads billed amounts, allowed amounts, adjustments, and patient responsibility without manual re-typing.',
        keyPoints: [
          'Delivered electronically via clearinghouse or payer connection.',
          'Includes EFT trace identifier linking the file to the bank deposit.',
          'Auto-posting saves time yet still requires daily human balance checks.',
        ],
      },
      intermediate: {
        heading: 'Exceptions That Always Need Human Eyes',
        body: 'Auto-posting software pauses unusual items in exception queues: unmatched claim IDs, prior-period recoupments, secondary crossovers, zero-pay denials, or unrecognized adjustment combinations.',
        keyPoints: [
          'Never blindly override unmapped adjustment reasons just to clear an ERA batch.',
          'Keep ERA enrollment synchronized with EFT enrollment when onboarding payers.',
        ],
      },
      professional: {
        heading: 'Preventing Silent ERA Gaps',
        body: 'If an EFT deposit lands at the bank without an accompanying ERA file, cash sits unapplied until the missing remittance is retrieved from the clearinghouse or payer portal.',
        operationalFocus: [
          'Match EFT deposit dates and trace numbers against imported ERA batches daily.',
        ],
      },
      expert: {
        heading: 'Auto-Posting Exception Design & Analytics',
        body: 'RCM operations track touchless auto-posting percentage alongside post-posting audit accuracy—ensuring speed never masks misclassified contractual vs. denial adjustments.',
        strategicConsiderations: [
          'Consult licensed X12 835 guides for technical implementation details; never invent file schemas.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-58-compare',
        title: 'EOB vs. ERA Conceptual Comparison',
        blocks: [
          { type: 'diagram', diagramId: 'diag-ule058-eob-era' },
          { type: 'glossary-ref', termIds: ['term-era', 'term-eob', 'term-remittance', 'term-x12'] },
          {
            type: 'key-takeaways',
            items: [
              'EOB is human-readable; ERA (835 concept) is machine-readable for PM auto-posting.',
              'EFT moves actual funds; ERA explains what those funds pay and adjust.',
              'Auto-posting still relies on daily exception review and bank deposit reconciliation.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [
      {
        id: 'diag-ule058-eob-era',
        kind: 'eob-vs-era-comparison',
        title: 'EOB vs. ERA Conceptual Comparison',
        description: 'Side-by-side US conceptual contrast between human-readable EOBs and machine-readable ERA (835) files.',
        caption: 'Conceptual United States comparison only. No proprietary payer statements reproduced.',
        accessibleSummary: 'Left panel summarizes EOB (patient-facing human-readable statement, not a bill); right panel summarizes ERA (standardized 835 machine-readable file supporting auto-posting linked to EFT trace ID).',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-era', 'term-eob', 'term-remittance', 'term-x12'],
    terminologyHighlights: [
      { abbr: 'ERA', term: 'Electronic Remittance Advice', note: 'Standardized digital payer remittance file (US 835 concept).' },
    ],
    relatedLessons: ['ule-057', 'ule-059', 'ule-060'],
    assessmentReferences: ['asmt-09-backend-rcm'],
    flashcards: [
      { id: 'fc-058-1', front: 'Which US transaction concept corresponds to Electronic Remittance Advice?', back: 'The 835 electronic remittance transaction concept.', category: 'ERA' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-058-1',
        prompt: 'What is the primary operational difference between an EOB and an ERA?',
        options: [
          'EOB is human-readable (often patient-facing); ERA is a machine-readable EDI file enabling automated posting',
          'EOB guarantees payment while ERA rejects claims',
          'ERA is only used for hospital cafeteria meals',
          'They have completely unrelated purposes',
        ],
        correctIndex: 0,
        explanation: 'Both communicate adjudication results, while ERA formats them for automated software posting.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US, CIT_CMS_REMIT],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH5,
  },
  {
    lessonId: 'ule-059',
    slug: 'payment-posting-workflow-adjustment-handling',
    title: 'Payment Posting Workflow and Adjustment Handling',
    summary:
      'Step-by-step posting workflow covering matching payments to claims, payer vs. patient posting, adjustment classification, unapplied payments, error reversals, and QA controls.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-18',
      domainSlug: 'payment-posting-eob-era-reconciliation',
      domainTitle: 'Payment Posting, EOB, ERA and Reconciliation',
      departmentGroup: 'Payments, AR & Denials',
      categoryId: 'cat-18-a',
      topicId: 'top-18-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'Accurate payment posting matches incoming remittances to exact claim lines, classifies adjustments by true reason, parks unidentified cash in unapplied queues, and corrects posting mistakes via auditable reversals.',
    learningObjectives: [
      'Sequence payer and patient payment posting accurately.',
      'Distinguish contractual write-offs, patient responsibility transfers, and denial adjustments.',
      'Apply safe reversal/repost controls instead of deleting posted financial history.',
    ],
    whatYouShouldStudyFirst: 'Review Understanding Electronic Remittance Advice (ERA) (ule-058).',
    whatComesNext: 'Continue to Payment Reconciliation and Unapplied Cash (ule-060).',
    prerequisites: ['ule-058'],
    previousLessonId: 'ule-058',
    nextLessonId: 'ule-060',
    explanations: {
      simple: {
        heading: 'Every Dollar Has a Home — Never Guess',
        body: 'Posting payments cleanly means putting each dollar onto the exact visit it belongs to, labeling discounts honestly, and setting aside mystery checks until confirmed—never hiding mistakes.',
      },
      beginner: {
        heading: 'Standard Posting Steps',
        body: 'Confirm deposit source → match patient/claim/DOS → post cash → post adjustments & transfers → verify remaining balance equals zero or routes to the next queue (secondary, patient, or denial).',
        keyPoints: [
          'Always verify patient name, DOS, and claim ID—never match solely by last name.',
          'Hold unidentifiable payments in Unapplied Cash pending research.',
          'Fix posting mistakes using traceable reversals and reposting—never erase audit trails.',
        ],
      },
      intermediate: {
        heading: 'Payer vs. Patient Posting Differences',
        body: 'Payer postings adjudicate claim-level allowed amounts and contractual adjustments; patient postings apply directly to verified patient responsibility balances (deductible, copay, coinsurance, or non-covered items).',
        keyPoints: [
          'Apply point-of-service copay prepayments cleanly so patients are never billed twice.',
          'Flag non-covered or disputed lines for policy/denial review rather than silent write-off.',
        ],
      },
      professional: {
        heading: 'Batch QA & Segregation of Duties',
        body: 'Strong internal controls separate cash handling/bank deposits from payment posting and adjustment approvals to deter both error and fraud.',
        operationalFocus: [
          'Perform spot-check audits of high-dollar manual adjustments weekly.',
          'Document clear reason notes on every reversal/repost entry.',
        ],
      },
      expert: {
        heading: 'Multi-Payer Crossover & Credit Prevention',
        body: 'Secondary billing triggers depend on accurate primary adjustment mapping. Incorrect primary transfers generate phantom patient balances or preventable refunds.',
        strategicConsiderations: [
          'Review adjustment-code mapping tables during annual payer contract updates.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-59-workflow',
        title: 'Posting & Adjustment Workflow',
        blocks: [
          {
            type: 'numbered-workflow',
            title: 'Controlled Payment Posting Steps',
            steps: [
              { stepNumber: '01', title: 'Verify Source & Trace', owner: 'Posting Specialist', description: 'Confirm remittance matches bank deposit EFT trace or check total.' },
              { stepNumber: '02', title: 'Match Exact Claim Line', owner: 'Posting Specialist', description: 'Verify patient, date of service, claim control ID, and billed charge.' },
              { stepNumber: '03', title: 'Post Cash & Adjustments', owner: 'Posting Specialist', description: 'Record cash separately from contractual adjustments, transfers, or denials.' },
              { stepNumber: '04', title: 'Park Exceptions / Balance', owner: 'QA / Reconciliation', description: 'Move unmatched items to Unapplied Cash and verify batch total balances.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-payment-posting', 'term-contractual-adjustment', 'term-adjustment', 'term-unapplied-cash'] },
          {
            type: 'key-takeaways',
            items: [
              'Always classify adjustments accurately—never lump everything into generic write-offs.',
              'Fix errors through traceable reversals rather than deleting ledger history.',
              'Park unmatched deposits in Unapplied Cash until verified.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-payment-posting', 'term-contractual-adjustment', 'term-adjustment', 'term-unapplied-cash'],
    terminologyHighlights: [],
    relatedLessons: ['ule-058', 'ule-060', 'ule-061'],
    assessmentReferences: ['asmt-09-backend-rcm'],
    flashcards: [
      { id: 'fc-059-1', front: 'How should a payment posting error be corrected?', back: 'Through an auditable reversal and corrected repost—never by silently deleting financial history.', category: 'Controls' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-059-1',
        prompt: 'A check arrives from a payer without enough identifying details to match it to a specific claim. What is the right action?',
        options: [
          'Record it in the Unapplied Cash queue and research the missing remittance before applying',
          'Post it randomly onto the oldest open account',
          'Tear up the check',
          'Record it as a contractual write-off',
        ],
        correctIndex: 0,
        explanation: 'Unmatched deposits belong in Unapplied Cash so cash reconciles while preventing misapplied accounts.',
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
    lessonId: 'ule-060',
    slug: 'payment-reconciliation-and-unapplied-cash',
    title: 'Payment Reconciliation and Unapplied Cash',
    summary:
      'Covers daily bank-to-ledger reconciliation, expected vs. received comparisons, unapplied cash queues, short payments, overpayments/credit balances, duplicate postings, and variance escalation.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-18',
      domainSlug: 'payment-posting-eob-era-reconciliation',
      domainTitle: 'Payment Posting, EOB, ERA and Reconciliation',
      departmentGroup: 'Payments, AR & Denials',
      categoryId: 'cat-18-a',
      topicId: 'top-18-2',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Payment reconciliation verifies that total cleared bank deposits match posted payments and investigates every variance—including unapplied cash, short payments, overpayments, and duplicate postings.',
    learningObjectives: [
      'Explain why deposit totals must equal posted payment totals before batch close.',
      'Differentiate unapplied cash, short payments, overpayments, and duplicate postings.',
      'Escalate unresolved variances cleanly rather than forcing arbitrary adjustments.',
    ],
    whatYouShouldStudyFirst: 'Review Payment Posting Workflow and Adjustment Handling (ule-059).',
    whatComesNext: 'Continue to Introduction to Accounts Receivable in Healthcare (ule-061).',
    prerequisites: ['ule-059'],
    previousLessonId: 'ule-059',
    nextLessonId: 'ule-061',
    explanations: {
      simple: {
        heading: 'Checking the Bank Balance Against the Ledger',
        body: 'At the end of the day, reconciliation confirms every dollar that landed in the bank matches the billing system—and raises a hand immediately if money is missing, doubled, or still unassigned.',
      },
      beginner: {
        heading: 'Common Reconciliation Exceptions',
        body: 'Even great posting teams encounter small mismatches caused by delayed remittances, double scans, or unexpected payer adjustments.',
        keyPoints: [
          'Unapplied Cash: real deposited funds not yet linked to a specific claim.',
          'Short Payment: received less than expected under contract without clear explanation.',
          'Overpayment: paid more than owed, creating a credit balance needing review.',
          'Duplicate Posting: same check/EFT recorded twice in the ledger.',
        ],
      },
      intermediate: {
        heading: 'Handling Credit Balances & Overpayments Responsibly',
        body: 'Verified overpayments (from payers or patients) must be tracked in credit-balance queues and resolved via authorized refund or recoupment processes—never ignored.',
        keyPoints: [
          'Verify exact federal/state/payer rules for refund timelines through compliance.',
          'Check for pending secondary claims before issuing patient refunds prematurely.',
        ],
      },
      professional: {
        heading: 'Zero Unexplained Variance Discipline',
        body: 'Closing a posting day requires reconciling Bank Deposit Total = Posted Claim Payments + Unapplied Cash Held. Any unexplained difference blocks clean close.',
        operationalFocus: [
          'Age unapplied cash items weekly so money never sits forgotten.',
          'Reverse duplicate postings promptly with linked batch references.',
        ],
      },
      expert: {
        heading: 'Expected-vs.-Actual Variance Analytics',
        body: 'Combining bank reconciliation with contract-modeling variance reports catches systematic underpayments early—protecting revenue integrity across thousands of claims.',
        strategicConsiderations: [
          'Report unapplied cash aging and credit-balance resolution metrics at monthly finance close.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-60-recon',
        title: 'Payment Reconciliation & Variance Workflow',
        blocks: [
          { type: 'diagram', diagramId: 'diag-ule060-recon' },
          { type: 'glossary-ref', termIds: ['term-payment-reconciliation', 'term-unapplied-cash', 'term-short-payment', 'term-overpayment'] },
          {
            type: 'key-takeaways',
            items: [
              'Bank deposits must reconcile to posted payments plus tracked unapplied cash.',
              'Short payments, overpayments, and duplicates each require distinct investigation paths.',
              'Never force a variance to zero using arbitrary write-offs.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [
      {
        id: 'diag-ule060-recon',
        kind: 'payment-reconciliation-workflow',
        title: 'Payment Reconciliation & Unapplied Cash Workflow',
        description: 'Daily variance check comparing cleared bank deposits against posted ledger totals.',
        caption: 'Conceptual United States reconciliation control flow.',
        accessibleSummary: 'Bank Deposit Total and ERA Posted Total converge at Daily Balance Check; Variance = $0 closes the batch, otherwise exceptions route to investigate unapplied cash, short/overpayments, or duplicates.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-payment-reconciliation', 'term-unapplied-cash', 'term-short-payment', 'term-overpayment'],
    terminologyHighlights: [],
    relatedLessons: ['ule-059', 'ule-061', 'ule-062'],
    assessmentReferences: ['asmt-09-backend-rcm'],
    flashcards: [
      { id: 'fc-060-1', front: 'What is the daily balance equation in payment reconciliation?', back: 'Bank Deposit / EFT Total = Posted Claim Payments + Tracked Unapplied Cash (with $0 unexplained variance).', category: 'Reconciliation' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-060-1',
        prompt: 'A daily EFT deposit is $5,000, while posted claims total $4,600. What must happen to the $400 difference?',
        options: [
          'Investigate the $400 variance (missing remit, unapplied cash, or unposted claim) before final close',
          'Force a $400 mystery adjustment to zero out the report',
          'Ignore it until next year',
          'Bill $400 to a random patient',
        ],
        correctIndex: 0,
        explanation: 'Unexplained reconciliation variances must always be investigated and tracked cleanly.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US, CIT_CMS_REMIT],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH5,
  },

  // =========================================================================
  // DOMAIN md-19: ACCOUNTS RECEIVABLE & AGING (ule-061..ule-063)
  // =========================================================================
  {
    lessonId: 'ule-061',
    slug: 'introduction-to-accounts-receivable-healthcare',
    title: 'Introduction to Accounts Receivable in Healthcare',
    summary:
      'Explains what healthcare Accounts Receivable (AR) represents, payer vs. patient AR, gross AR vs. collectible value, team ownership, and AR’s role in sustaining operations.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-19',
      domainSlug: 'accounts-receivable-aging',
      domainTitle: 'Accounts Receivable and Aging',
      departmentGroup: 'Payments, AR & Denials',
      categoryId: 'cat-19-a',
      topicId: 'top-19-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 15,
    oneLineDefinition:
      'Healthcare Accounts Receivable (AR) is the total unpaid balance owed to a provider or facility for completed services awaiting payment from insurers or patients.',
    learningObjectives: [
      'Define Accounts Receivable and explain where it sits in the revenue cycle.',
      'Distinguish payer (insurance) AR from patient (self-pay/cost-share) AR.',
      'Explain why gross AR balance is NOT the same as actual collectible cash.',
    ],
    whatYouShouldStudyFirst: 'Review Payment Reconciliation and Unapplied Cash (ule-060).',
    whatComesNext: 'Continue to AR Aging Reports and Outstanding Balance Analysis (ule-062).',
    prerequisites: ['ule-060'],
    previousLessonId: 'ule-060',
    nextLessonId: 'ule-062',
    explanations: {
      simple: {
        heading: 'Money Earned That Has Not Arrived Yet',
        body: 'Once care is delivered and billed, any unpaid balance waiting to be paid by an insurer or patient sits in Accounts Receivable—like open invoices awaiting payment.',
      },
      beginner: {
        heading: 'Two Main Parts of AR',
        body: 'Healthcare AR breaks into two distinct streams handled differently: Payer AR (open insurance claims) and Patient AR (deductibles, copays, coinsurance, and self-pay balances).',
        keyPoints: [
          'Gross AR reflects billed charges minus posted payments/adjustments—not guaranteed cash.',
          'Expected contractual adjustments reduce gross AR before net cash is collected.',
          'Timely follow-up keeps AR flowing smoothly into cash.',
        ],
      },
      intermediate: {
        heading: 'AR Ownership Across Teams',
        body: 'Healthy AR requires clear owners: front-end access verifies coverage, payment posting clears paid/denied lines quickly, AR specialists chase stalled claims, and financial counselors support patients.',
        keyPoints: [
          'Unposted cash sitting in Unapplied Cash artificially inflates open AR.',
          'Segregate active pending claims from denied or stalled accounts.',
        ],
      },
      professional: {
        heading: 'AR Balance vs. Net Collectible Value',
        body: 'Financial leadership estimates net realizable AR using historical collection experience and expected contractual discounts—never treating 100% of aged gross AR as spendable cash.',
        operationalFocus: [
          'Review open payer vs. patient AR splits monthly to catch emerging bottlenecks.',
        ],
      },
      expert: {
        heading: 'Working Capital & Days in AR Governance',
        body: 'Excess AR ties up operating capital needed for staffing, supplies, and patient care. Monitoring velocity alongside root-cause denial prevention protects long-term organizational sustainability.',
        strategicConsiderations: [
          'Always pair Days in AR with clean definitions of average daily charges and net vs. gross basis.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-61-intro',
        title: 'Gross AR vs. Actual Collectible Value',
        blocks: [
          {
            type: 'warning-compliance',
            title: 'AR Balance ≠ Guaranteed Cash',
            body: 'Open Accounts Receivable includes billed charges awaiting contractual adjustment, denied claims, and potentially uncollectible balances. Never equate gross AR dollars directly to collectible cash.',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-ar', 'term-ar-aging', 'term-contractual-adjustment'] },
          {
            type: 'key-takeaways',
            items: [
              'AR tracks unpaid balances owed for completed healthcare services.',
              'Payer AR and Patient AR follow separate workflows and communication standards.',
              'Gross AR is rarely 100% collectible due to contractual adjustments and denials.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-ar', 'term-ar-aging', 'term-contractual-adjustment'],
    terminologyHighlights: [
      { abbr: 'AR', term: 'Accounts Receivable', note: 'Total unpaid balances owed for completed services awaiting payment.' },
    ],
    relatedLessons: ['ule-062', 'ule-063', 'ule-064'],
    assessmentReferences: ['asmt-09-backend-rcm'],
    flashcards: [
      { id: 'fc-061-1', front: 'Does gross AR equal guaranteed cash collections?', back: 'No—contractual discounts, unworked denials, and bad debt mean net collectible cash is lower than gross AR.', category: 'AR' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-061-1',
        prompt: 'What is the difference between Payer AR and Patient AR?',
        options: [
          'Payer AR covers open balances owed by health plans; Patient AR covers verified patient cost-sharing or self-pay balances',
          'They are identical accounting entries',
          'Patient AR tracks clinic supply invoices',
          'Payer AR excludes commercial insurers',
        ],
        correctIndex: 0,
        explanation: 'Separating payer claims from patient balances supports tailored follow-up workflows and compliance.',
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
    lessonId: 'ule-062',
    slug: 'ar-aging-reports-outstanding-balance-analysis',
    title: 'AR Aging Reports and Outstanding Balance Analysis',
    summary:
      'Explains aging buckets (0–30 through 91–120+ days), anchor-date rules, payer/patient segmentation, claim-level drill-down, trends, and summary metric limitations using fictional datasets.',
    lessonType: 'calculation',
    taxonomy: {
      domainId: 'md-19',
      domainSlug: 'accounts-receivable-aging',
      domainTitle: 'Accounts Receivable and Aging',
      departmentGroup: 'Payments, AR & Denials',
      categoryId: 'cat-19-a',
      topicId: 'top-19-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'An AR aging report sorts unpaid claims and patient balances into chronological time buckets to highlight overdue accounts, payer bottlenecks, and recovery risks.',
    learningObjectives: [
      'Interpret standard AR aging buckets (0–30, 31–60, 61–90, 91–120+ days).',
      'Distinguish Date-of-Service aging from Last-Billed-Date aging.',
      'Recognize why summary totals hide single high-value claims or payer-specific stalls.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Accounts Receivable in Healthcare (ule-061).',
    whatComesNext: 'Continue to AR Prioritization and Work Queue Management (ule-063).',
    prerequisites: ['ule-061'],
    previousLessonId: 'ule-061',
    nextLessonId: 'ule-063',
    explanations: {
      simple: {
        heading: 'Sorting Unpaid Bills From Brand New to Overdue',
        body: 'An aging report acts like a row of labeled trays: fresh bills from this month sit on the left, while older unpaid bills drift rightward toward higher risk where staff need to step in.',
      },
      beginner: {
        heading: 'Reading Aging Buckets Clearly',
        body: 'Most US clinics review open balances across 0–30, 31–60, 61–90, 91–120, and 120+ day windows, split separately between insurance and patient accounts.',
        keyPoints: [
          'Always check the anchor date: days since Date of Service vs. days since Billed Date.',
          'Fresh 0–30 day claims are often still processing normally.',
          'Rising balances in 61–90+ and 120+ signal delayed follow-up, denials, or payer issues.',
        ],
      },
      intermediate: {
        heading: 'Why Summary Percentages Alone Mislead',
        body: 'A clinic might look healthy overall while one commercial plan stalls 40% of its claims past 90 days. Always slice aging reports by payer, provider, location, and claim size.',
        keyPoints: [
          'Separate credit balances (negative amounts) so they do not mask positive overdue AR.',
          'Drill down from bucket totals to individual claim-level worklists.',
        ],
      },
      professional: {
        heading: 'Trend Monitoring Over One-Day Snapshots',
        body: 'Compare aging distribution month-over-month to spot shifts early—for instance, a new EHR clearinghouse glitch pushing clean claims into 31–60 days before cash flow drops.',
        operationalFocus: [
          'Keep unapplied cash visible alongside AR aging so totals are never misread.',
        ],
      },
      expert: {
        heading: 'Collectibility Weighting & Write-Off Governance',
        body: 'Finance teams combine aging depth, payer mix, and denial categories to evaluate reserve adequacy and escalate stale balances honestly rather than carrying phantom assets.',
        strategicConsiderations: [
          'Document aging anchor-date definitions clearly on every leadership dashboard.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-62-aging',
        title: 'AR Aging Buckets & Fictional Dataset',
        blocks: [
          { type: 'diagram', diagramId: 'diag-ule062-aging' },
          { type: 'comparison-table', tableId: 'tbl-ule062-fictional' },
          { type: 'glossary-ref', termIds: ['term-ar-aging', 'term-aging-bucket', 'term-ar'] },
          {
            type: 'key-takeaways',
            items: [
              'Aging buckets sort open balances chronologically to guide action.',
              'Always verify whether aging counts from Date of Service or Last Billed Date.',
              'Drill down by payer and claim size—summary totals mask localized stalls.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule062-fictional',
        caption: 'Fictional Outpatient Payer AR Aging Snapshot (Illustrative Only)',
        headers: ['Payer (Fictional)', '0–30 Days', '31–60 Days', '61–90 Days', '91–120+ Days', 'Total Open'],
        rows: [
          ['Alpha Health Plan', '$12,000', '$3,000', '$1,000', '$500', '$16,500'],
          ['Beta Mutual (Demo)', '$6,000', '$4,000', '$5,500', '$4,500', '$20,000'],
          ['Illustrative Total', '$18,000', '$7,000', '$6,500', '$5,000', '$36,500'],
        ],
        footnote: 'Strictly fictional dataset demonstrating payer segmentation: Beta Mutual holds 90% of the 91–120+ overdue balance ($4,500 of $5,000).',
      },
    ],
    diagrams: [
      {
        id: 'diag-ule062-aging',
        kind: 'ar-aging-followup-workflow',
        title: 'AR Aging Buckets & Follow-Up Action Loop',
        description: 'Chronological progression of open balances paired with continuous workqueue follow-up.',
        caption: 'Conceptual United States AR aging overview.',
        accessibleSummary: 'Four buckets move from 0–30 Days (current) to 31–60 (early check), 61–90 (active follow-up), and 91–120+ (high-risk escalation), underpinned by the Workqueue Action Loop.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-ar-aging', 'term-aging-bucket', 'term-ar'],
    terminologyHighlights: [],
    relatedLessons: ['ule-061', 'ule-063', 'ule-064'],
    assessmentReferences: ['asmt-09-backend-rcm'],
    flashcards: [
      { id: 'fc-062-1', front: 'Why segment AR aging by payer instead of reading only the grand total?', back: 'Because a healthy overall total can hide a single payer stalling claims in 61–90+ and 120+ buckets.', category: 'AR Aging' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-062-1',
        prompt: 'In the fictional table above ($16,500 Alpha vs. $20,000 Beta; Beta has $4,500 in 91–120+), which payer warrants urgent overdue follow-up first?',
        options: ['Beta Mutual (Demo)', 'Neither — ignore aging buckets', 'Alpha Health Plan only', 'Wait until balances reach 365 days'],
        correctIndex: 0,
        explanation: 'Beta Mutual accounts for 90% of the highest-risk 91–120+ day bucket ($4,500 of $5,000).',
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
    lessonId: 'ule-063',
    slug: 'ar-prioritization-work-queue-management',
    title: 'AR Prioritization and Work Queue Management',
    summary:
      'Teaches structured AR triage by dollar value, deadline risk, claim status, missing info, and escalation—balancing productivity with thorough resolution without inventing universal filing deadlines.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-19',
      domainSlug: 'accounts-receivable-aging',
      domainTitle: 'Accounts Receivable and Aging',
      departmentGroup: 'Payments, AR & Denials',
      categoryId: 'cat-19-a',
      topicId: 'top-19-2',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'AR prioritization organizes limited follow-up time around highest-risk and highest-value open claims using deadline proximity, payer status, and structured work queues.',
    learningObjectives: [
      'Rank open AR work items using value, age, deadline risk, and actionability.',
      'Explain why universal filing-deadline assumptions are unsafe across US payers.',
      'Balance daily claim touch volume with high-quality root-cause resolution.',
    ],
    whatYouShouldStudyFirst: 'Review AR Aging Reports and Outstanding Balance Analysis (ule-062).',
    whatComesNext: 'Continue to Introduction to AR Follow-up (ule-064).',
    prerequisites: ['ule-062'],
    previousLessonId: 'ule-062',
    nextLessonId: 'ule-064',
    explanations: {
      simple: {
        heading: 'Work the Urgent, Valuable Accounts First',
        body: 'With hundreds of open claims on a list, working top-to-bottom wastes time. Good AR prioritization tackles high-dollar or time-sensitive claims before fresh ones that are still processing normally.',
      },
      beginner: {
        heading: 'Four Common Triage Factors',
        body: 'Prioritize each open claim by combining four signals: filing/appeal deadline proximity, dollar amount at risk, age/days untouched, and whether action is needed now.',
        keyPoints: [
          'Timely filing rules vary widely by US payer and contract—never assume one single number.',
          'Check automated portal/277 status before picking up the phone on routine claims.',
          'Avoid rushing through accounts with vague notes just to hit touch counts.',
        ],
      },
      intermediate: {
        heading: 'Structured Work Queue Design',
        body: 'Grouping queues by payer, denial type, or dollar tier helps specialists spot systemic payer glitches quickly and build deep familiarity with each plan’s portals and workflows.',
        keyPoints: [
          'Assign clear follow-up dates so touched claims return automatically if unpaid.',
          'Separate "waiting on payer SLA" from "needs provider action today."',
        ],
      },
      professional: {
        heading: 'Productivity vs. Resolution Quality',
        body: 'High touch volume with shallow notes creates "rework churn"—the same claim gets touched five times with no progress. True performance tracks verified resolutions and cash recovered.',
        operationalFocus: [
          'Escalate systemic payer stalls (>X identical claims) to supervisor/payer relations rather than making 50 solo calls.',
        ],
      },
      expert: {
        heading: 'Capacity Allocation & SLA Governance',
        body: 'RCM directors size AR teams around open workqueue depth, expected automation rates, and dollar-at-risk thresholds—ensuring zero unworked high-value aging drift.',
        strategicConsiderations: [
          'Audit unworked queue items over 30 days since last meaningful touch weekly.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-63-triage',
        title: 'AR Triage Matrix',
        blocks: [
          {
            type: 'warning-compliance',
            title: 'No Universal Filing Deadline Claimed',
            body: 'Timely filing and appeal deadlines differ substantially across Medicare, Medicaid, and commercial payer contracts in the United States. Always verify exact deadlines directly from official payer contracts or manuals.',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-ar-aging', 'term-aging-bucket', 'term-claim-status'] },
          {
            type: 'key-takeaways',
            items: [
              'Prioritize AR by deadline risk, dollar value, age, and actionability.',
              'Batch similar payer issues together to uncover systemic root causes faster.',
              'Measure quality resolutions—not hollow claim-touch counts.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-ar-aging', 'term-aging-bucket', 'term-claim-status'],
    terminologyHighlights: [],
    relatedLessons: ['ule-062', 'ule-064', 'ule-065'],
    assessmentReferences: ['asmt-09-backend-rcm'],
    flashcards: [
      { id: 'fc-063-1', front: 'Why can raw touch counts be misleading in AR productivity tracking?', back: 'Shallow repeated touches create churn without actually resolving claims or recovering cash.', category: 'AR Management' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-063-1',
        prompt: 'Two unpaid claims sit in the queue: Claim A ($150, 12 days old, in normal processing) and Claim B ($2,800, 88 days old, approaching payer filing limit). Which takes priority?',
        options: ['Claim B', 'Claim A', 'Skip both claims', 'Flip a coin'],
        correctIndex: 0,
        explanation: 'High dollar value combined with older age and deadline risk makes Claim B the clear priority.',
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
