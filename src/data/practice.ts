import type { CaseStudy, FlashcardDeck, Quiz } from '../types/models';

export const SAMPLE_QUIZZES: Quiz[] = [
  {
    id: 'quiz-rcm-basics',
    title: 'RCM Lifecycle Foundations (Sample Quiz)',
    domain: 'Medical Billing Fundamentals',
    level: 'Absolute Beginner',
    jurisdiction: 'Global',
    durationMinutes: 5,
    status: 'sample',
    description:
      'A short 3-question orientation quiz demonstrating instant feedback and source-aligned explanations.',
    questions: [
      {
        id: 'q-1',
        domain: 'Medical Billing Fundamentals',
        jurisdiction: 'Global',
        prompt: 'Which phase of the revenue cycle typically includes verifying patient demographics and active coverage prior to a visit?',
        options: [
          'Front-End (Pre-Service)',
          'Post-Service Remittance Posting',
          'External Collections',
          'Retrospective Auditing',
        ],
        correctIndex: 0,
        explanation:
          'Front-end workflows happen before care delivery and focus on accurate registration, eligibility confirmation, and authorization readiness.',
      },
      {
        id: 'q-2',
        domain: 'Claims Management',
        jurisdiction: 'United States',
        prompt: 'What is the primary distinction between a clearinghouse rejection and a payer denial?',
        options: [
          'They are identical terms used by different software vendors.',
          'A rejection stops an incomplete or invalid claim before adjudication; a denial occurs after payer review.',
          'A denial can never be appealed, while a rejection requires a formal legal hearing.',
          'Rejections only apply to inpatient hospital billing.',
        ],
        correctIndex: 1,
        explanation:
          'Front-end rejections are formatting or syntax errors caught prior to payer adjudication, whereas denials represent formal payer determinations returned on remittances.',
      },
      {
        id: 'q-3',
        domain: 'HIPAA',
        jurisdiction: 'United States',
        prompt: 'What does the "minimum necessary" privacy principle encourage administrative teams to do?',
        options: [
          'Share complete medical histories with all third parties by default.',
          'Limit access and disclosure of protected health information to the least amount needed for the task.',
          'Avoid documenting patient communications altogether.',
          'Store unencrypted spreadsheets on shared public drives.',
        ],
        correctIndex: 1,
        explanation:
          'Under US privacy standards, teams should only access or disclose the specific information required to fulfill an authorized operational purpose.',
      },
    ],
  },
  {
    id: 'quiz-terminology-check',
    title: 'Core Billing Abbreviations Check (Sample)',
    domain: 'Health Insurance',
    level: 'Beginner',
    jurisdiction: 'United States',
    durationMinutes: 4,
    status: 'sample',
    description:
      'Practice recognizing essential abbreviations encountered across remittances and front-end benefit checks.',
    questions: [
      {
        id: 'q-4',
        domain: 'ERA',
        jurisdiction: 'United States',
        prompt: 'Which abbreviation refers to the electronic counterpart of a paper remittance statement used for automated payment posting?',
        options: ['NPI', 'ERA', 'PA', 'POS'],
        correctIndex: 1,
        explanation: 'ERA stands for Electronic Remittance Advice, enabling machine-readable payment and adjustment posting.',
      },
      {
        id: 'q-5',
        domain: 'CARC',
        jurisdiction: 'United States',
        prompt: 'Which code pair appears on remittances to explain why an adjustment occurred and supply supplemental remark detail?',
        options: ['NPI & CAQH', 'ICD & POS', 'CARC & RARC', 'HMO & PPO'],
        correctIndex: 2,
        explanation: 'CARC communicates the primary adjustment reason, while RARC provides supplemental remark context.',
      },
    ],
  },
];

export const SAMPLE_FLASHCARD_DECKS: FlashcardDeck[] = [
  {
    id: 'deck-core-acronyms',
    title: 'Essential RCM Acronyms (Starter Deck)',
    domain: 'Medical Billing Fundamentals',
    level: 'Absolute Beginner',
    jurisdiction: 'United States',
    description: 'Flip through five foundational abbreviations to preview our spaced-repetition study layout.',
    cards: [
      {
        id: 'fc-1',
        category: 'Fundamentals',
        front: 'RCM',
        back: 'Revenue Cycle Management — the coordinated financial and administrative lifecycle from scheduling through final balance resolution.',
      },
      {
        id: 'fc-2',
        category: 'Collections',
        front: 'AR',
        back: 'Accounts Receivable — unpaid balances owed by payers or patients for rendered healthcare services.',
      },
      {
        id: 'fc-3',
        category: 'Remittance',
        front: 'EOB',
        back: 'Explanation of Benefits — informational summary explaining how an insurer adjudicated a claim (not a patient bill).',
      },
      {
        id: 'fc-4',
        category: 'Adjustments',
        front: 'CARC',
        back: 'Claim Adjustment Reason Code — standardized code explaining why a payment differs from billed charges.',
      },
      {
        id: 'fc-5',
        category: 'Identifiers',
        front: 'NPI',
        back: 'National Provider Identifier — unique 10-digit US identifier for individual (Type 1) or organizational (Type 2) providers.',
      },
    ],
  },
];

export const SAMPLE_CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-eligibility-spike',
    title: 'Diagnosing an Eligibility Denial Spike',
    domain: 'Denial Management',
    level: 'Intermediate',
    jurisdiction: 'Global',
    durationMinutes: 15,
    scenario:
      'A multi-specialty outpatient clinic notices a sudden rise in unpaid claims over a six-week period. Upon review, most affected encounters belong to newly referred patients whose insurance policy changed at the start of the calendar year.',
    objectives: [
      'Trace the failure point back to the correct revenue cycle stage.',
      'Separate immediate claim recovery actions from long-term preventive controls.',
      'Define one measurable operational metric to confirm improvement.',
    ],
    discussionPrompts: [
      'Which pre-service step could have identified inactive coverage before the appointment date?',
      'How should the billing team communicate findings back to the scheduling and registration leads without assigning blame?',
      'Which weekly metric should leadership monitor over the next 60 days?',
    ],
    sampleResolution:
      'A balanced response pairs short-term verification (re-confirming active coverage details with affected patients and resubmitting eligible claims within timely filing limits) with upstream prevention: automated eligibility checks 48 hours prior to scheduled visits, updated intake scripts at year-end renewal periods, and weekly tracking of eligibility-related denial rate as a share of total submissions.',
  },
];
