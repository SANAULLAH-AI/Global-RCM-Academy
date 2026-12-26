import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH6 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending US Payer Programs & Specialty Payers Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-23',
  nextReview: '2027-06-23',
  changeNote:
    'Authored in Curriculum Batch 6 (Prompt 16). United States-specific conceptual overview; zero invented state laws, universal deadlines, or legal liability advice.',
  reviewChecklistComplete: true,
};

const CIT_ACADEMY_US = {
  id: 'cit-b6p-academy-us',
  title: 'Global RCM Academy Original Educational Synthesis',
  publisher: 'Global RCM Academy',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-23',
  notes: 'Original illustrative workflow synthesis strictly for educational purposes.',
};

const CIT_MEDICARE_US = {
  id: 'cit-b6p-medicare',
  title: 'CMS Medicare Basics & Program Overview',
  publisher: 'Centers for Medicare & Medicaid Services',
  url: 'https://www.medicare.gov/basics/get-started-with-medicare',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-23',
  notes: 'Official US Medicare overview (pending verification). Verify current requirements directly.',
};

const CIT_MEDICAID_US = {
  id: 'cit-b6p-medicaid',
  title: 'Medicaid.gov Federal-State Program Overview',
  publisher: 'Centers for Medicare & Medicaid Services',
  url: 'https://www.medicaid.gov/',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-23',
  notes: 'Official US Medicaid overview (pending verification). Rules vary significantly by state.',
};

/**
 * Curriculum Batch 6 — Part B:
 * - md-24: Medicare, Medicaid, Medicare Advantage and Commercial Insurance (ule-080..ule-083)
 * - md-25: Workers Compensation, Auto Insurance and Other Payers (ule-084..ule-087)
 * All lessons are United States-specific educational overviews.
 */
export const LESSONS_BATCH6_PAYERS_AND_SPECIALTY: UniversalLessonRecord[] = [
  // =========================================================================
  // DOMAIN md-24: MEDICARE, MEDICAID, MA & COMMERCIAL (ule-080..ule-083)
  // =========================================================================
  {
    lessonId: 'ule-080',
    slug: 'introduction-to-us-healthcare-payer-programs',
    title: 'Introduction to US Healthcare Payer Programs',
    summary:
      'Contrasts public and private US payer categories—Original Medicare, Medicaid, Medicare Advantage, and commercial health plans—highlighting structural differences relevant to everyday billing operations.',
    lessonType: 'payer-policy',
    taxonomy: {
      domainId: 'md-24',
      domainSlug: 'medicare-medicaid-ma-commercial-insurance',
      domainTitle: 'Medicare, Medicaid, Medicare Advantage and Commercial Insurance',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-24-a',
      topicId: 'top-24-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'US healthcare relies on a mix of public government programs (Medicare, Medicaid), privately administered Medicare plans (Medicare Advantage), and commercial insurance—each with distinct billing routes and verification needs.',
    learningObjectives: [
      'Differentiate public government payers from private commercial payers in the US.',
      'Summarize the high-level roles of Medicare, Medicaid, Medicare Advantage, and commercial plans.',
      'Explain why identifying the exact payer type at intake prevents misrouted claims.',
    ],
    whatYouShouldStudyFirst: 'Review Credentialing Maintenance, Revalidation and Common Errors (ule-079).',
    whatComesNext: 'Continue to Understanding Medicare and Its Basic Parts (ule-081).',
    prerequisites: ['ule-079'],
    previousLessonId: 'ule-079',
    nextLessonId: 'ule-081',
    explanations: {
      simple: {
        heading: 'Four Major Kinds of US Health Coverage',
        body: 'In the US, patients may have federal coverage (Medicare), state-partnered coverage (Medicaid), a private plan managing Medicare (Medicare Advantage), or private job/individual insurance (commercial).',
      },
      beginner: {
        heading: 'Public vs. Private Payers at a Glance',
        body: 'Public payers are funded and overseen by federal and/or state governments, while commercial payers are private insurers offering group or individual contracts.',
        keyPoints: [
          'Billing rules, portals, and payer IDs differ across every program type.',
          'Always inspect the member’s current card and run active eligibility verification.',
        ],
      },
      intermediate: {
        heading: 'Operational Relevance to Billing Teams',
        body: 'Confusing Original Medicare with Medicare Advantage, or treating state Medicaid plans identically, leads directly to wrong-payer denials and delayed revenue.',
        keyPoints: [
          'Verify exact program type—not generic insurer brand names.',
          'Keep payer routing tables mapped to current card details.',
        ],
      },
      professional: {
        heading: 'Payer-Specific Routing & Verification Controls',
        body: 'Standardize payer-selection tables inside the PM system so front-desk staff pick exact plan types (Original Medicare vs. Part C vs. Medicaid MCO vs. commercial PPO/HMO) rather than generic labels.',
        operationalFocus: [
          'Audit annual plan switches during open-enrollment cycles.',
          'Maintain distinct payer IDs for Original Medicare vs. Part C plans.',
        ],
      },
      expert: {
        heading: 'Payer Mix & Policy Change Management',
        body: 'Organizations serving diverse US payer mixes maintain separate regulatory tracking streams—federal CMS updates, state-specific Medicaid bulletins, and commercial contract calendars—without cross-applying rules inappropriately.',
        strategicConsiderations: [
          'Assign separate policy owners for Medicare, state Medicaid, and commercial contracts.',
          'Review claim misrouting denials quarterly to refine intake pick-lists.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-080-1',
        title: 'The Four Core US Payer Categories',
        blocks: [
          { type: 'diagram', diagramId: 'diag-080-payer-landscape' },
          { type: 'comparison-table', tableId: 'tbl-080-payers' },
          { type: 'glossary-ref', termIds: ['term-medicare', 'term-medicaid', 'term-medicare-advantage', 'term-commercial-payer'] },
          {
            type: 'key-takeaways',
            items: [
              'US billing separates public programs (Medicare, Medicaid), private Medicare Advantage (Part C), and commercial plans.',
              'Each payer category maintains distinct claim destinations, networks, and authorization practices.',
              'Verify current active coverage at every encounter—never rely solely on last year’s payer card.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-080-1',
        title: 'Identifying Plan Changes During January Renewal',
        scenarioLabel: 'Fictional US Clinic Front Desk',
        context: 'A returning patient had Original Medicare last year and now hands over a private Medicare Advantage HMO card.',
        steps: [
          { label: 'Step 1', detail: 'Registrar updates the primary payer record to the specific MA HMO plan rather than Original Medicare.' },
          { label: 'Step 2', detail: 'Checks network participation, referral rules, and PA requirements specific to the new plan.' },
        ],
        outcome: 'Avoids misrouting routine claims to Original Medicare.',
        educationalNote: 'Fictional intake example only.',
      },
    ],
    tables: [
      {
        id: 'tbl-080-payers',
        caption: 'High-Level Comparison of Major US Payer Programs',
        headers: ['Program', 'Structure', 'Primary Administration', 'Key Billing Caution'],
        rows: [
          ['Original Medicare', 'Public (Federal)', 'CMS via regional MACs', 'Parts A/B structure; check for Part C replacement'],
          ['Medicare Advantage (Part C)', 'Private plans under federal framework', 'Medicare-approved private insurers', 'Bill the private MA plan—not MACs'],
          ['Medicaid', 'Public (Federal–State joint)', 'Individual state agencies / MCOs', 'Do not generalize one state’s rules to another'],
          ['Commercial Insurance', 'Private', 'Employer/group or individual insurers', 'Contract-, network-, and plan-specific rules'],
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-080-payer-landscape',
        kind: 'us-payer-landscape-comparison',
        title: 'US Healthcare Payer Landscape Overview',
        description: 'Visual comparison separating Original Medicare, Medicare Advantage (Part C), Medicaid, and Commercial plans.',
        caption: 'Conceptual US-specific overview. Always verify active plan rules directly with the applicable payer.',
        accessibleSummary: 'Four side-by-side cards comparing Original Medicare (federal Parts A, B, D context), Medicare Advantage (Part C private plans), Medicaid (joint federal-state program with state variation), and Commercial Plans (employer and individual HMO, PPO, EPO, POS).',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-medicare', 'term-medicaid', 'term-medicare-advantage', 'term-commercial-payer'],
    terminologyHighlights: [
      { abbr: 'MA', term: 'Medicare Advantage', glossaryId: 'term-medicare-advantage', note: 'Part C coverage administered by private plans.' },
    ],
    relatedLessons: ['ule-081', 'ule-082', 'ule-083'],
    assessmentReferences: ['asmt-10-auth-cred-payers'],
    flashcards: [
      { id: 'fc-080-1', front: 'Is Medicaid administered identically in every US state?', back: 'No. Medicaid is a joint federal-state program, so operational rules and plan designs vary by state.', category: 'Payers' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-080-1',
        prompt: 'Which statement accurately describes the four main US payer categories?',
        options: [
          'Original Medicare is federal, Medicaid is joint federal-state with state variation, MA (Part C) uses private Medicare-approved plans, and commercial covers employer/individual policies.',
          'All four programs use the exact same claim portal and authorization rules.',
          'Medicare Advantage is billed directly to state Medicaid agencies.',
          'Commercial plans are identical across every employer.',
        ],
        correctIndex: 0,
        explanation: 'Each payer category has distinct governance, claim routing, and plan-specific verification rules.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_MEDICARE_US, CIT_MEDICAID_US, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['Medicare', 'Medicaid', 'Medicare Advantage', 'Commercial'],
    governance: GOV_BATCH6,
  },
  {
    lessonId: 'ule-081',
    slug: 'understanding-medicare-and-its-basic-parts',
    title: 'Understanding Medicare and Its Basic Parts',
    summary:
      'Explains Original Medicare (Part A and Part B), Medicare Advantage (Part C), and Prescription Drug Coverage (Part D) at a clear conceptual level, reinforcing why billing staff always verify current coverage and official requirements.',
    lessonType: 'payer-policy',
    taxonomy: {
      domainId: 'md-24',
      domainSlug: 'medicare-medicaid-ma-commercial-insurance',
      domainTitle: 'Medicare, Medicaid, Medicare Advantage and Commercial Insurance',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-24-a',
      topicId: 'top-24-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'US Medicare is structured into four basic parts: Part A (hospital/inpatient), Part B (medical/outpatient), Part C (Medicare Advantage private plans), and Part D (prescription drug coverage).',
    learningObjectives: [
      'Outline the high-level purpose of Medicare Parts A, B, C, and D.',
      'Differentiate Original Medicare (Parts A/B) from Medicare Advantage (Part C).',
      'Explain why billing teams must verify active coverage and current CMS guidance rather than relying on assumptions.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to US Healthcare Payer Programs (ule-080).',
    whatComesNext: 'Continue to Medicaid and Medicare Advantage Billing Concepts (ule-082).',
    prerequisites: ['ule-080'],
    previousLessonId: 'ule-080',
    nextLessonId: 'ule-082',
    explanations: {
      simple: {
        heading: 'A, B, C, and D — Four Basic Building Blocks',
        body: 'Think of Medicare as four labeled folders: A focuses on hospital/inpatient care, B on doctor visits and outpatient services, C bundles A and B through private plans, and D covers prescription medications.',
      },
      beginner: {
        heading: 'Original Medicare vs. Part C & D',
        body: 'Original Medicare consists of Part A and Part B administered federally (via regional contractors). Beneficiaries may alternatively choose a Part C (Medicare Advantage) plan offered by a private insurer.',
        keyPoints: [
          'Part A: Inpatient hospital and qualifying facility care (high-level concept).',
          'Part B: Physician, outpatient, and qualifying medical services.',
          'Part C: Medicare Advantage plans offered by private companies.',
          'Part D: Prescription drug coverage (standalone or bundled).',
        ],
      },
      intermediate: {
        heading: 'Administrative Distinctions for Billing Staff',
        body: 'Always verify which parts are active on the date of service, check whether a Part C plan replaces Original Medicare billing, and confirm secondary/supplemental plans where applicable.',
        keyPoints: [
          'Confirm Part A/B active dates separately.',
          'Always screen for active Part C replacement coverage.',
        ],
      },
      professional: {
        heading: 'Avoiding Unsupported Coverage Promises',
        body: 'Medicare coverage rules, deductibles, and benefit details are governed by federal policy and update annually. Never promise coverage or patient out-of-pocket costs without verified, current checks.',
        operationalFocus: [
          'Verify current CMS guidance directly rather than relying on old handouts.',
          'Document secondary or supplemental coverage alongside Medicare.',
        ],
      },
      expert: {
        heading: 'Regional MAC Awareness & Dual-Part Encounters',
        body: 'Organizations delivering both facility and professional services carefully separate institutional (Part A-aligned) and professional (Part B-aligned) billing workflows while tracking annual CMS rule updates directly.',
        strategicConsiderations: [
          'Align annual fee-schedule and policy reviews with official CMS updates.',
          'Keep institutional and professional claim workflows cleanly separated.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-081-1',
        title: 'Medicare Parts A, B, C, and D Summary',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-081-parts' },
          {
            type: 'warning-compliance',
            title: 'Conceptual Overview Only — Verify Current Coverage',
            body: 'This lesson summarizes Medicare’s basic structure for education only. It is NOT a promise of coverage or current policy guidance. Verify beneficiary eligibility and current CMS rules directly for every service.',
            jurisdictionNote: 'United States federal Medicare program.',
          },
          { type: 'glossary-ref', termIds: ['term-medicare', 'term-original-medicare', 'term-medicare-advantage'] },
          {
            type: 'key-takeaways',
            items: [
              'Original Medicare = Part A + Part B; Medicare Advantage = Part C; prescription drug plans = Part D.',
              'Part C plans are administered by private insurers—verify the specific plan card.',
              'Never quote unsupported coverage promises or outdated annual policy amounts.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-081-1',
        title: 'Checking Active Parts Before Scheduling',
        scenarioLabel: 'Fictional US Outpatient Clinic',
        context: 'A new patient presents a Medicare card showing Part A active, but staff must verify Part B status for an outpatient office visit.',
        steps: [
          { label: 'Step 1', detail: 'Run an active eligibility check confirming Part B coverage status on the visit date.' },
          { label: 'Step 2', detail: 'Check for any active Medicare Advantage replacement or secondary plan.' },
        ],
        outcome: 'Prevents billing an outpatient service under incomplete coverage information.',
        educationalNote: 'Fictional conceptual example only.',
      },
    ],
    tables: [
      {
        id: 'tbl-081-parts',
        caption: 'Basic Structure of US Medicare Parts (Conceptual)',
        headers: ['Part', 'Common Label', 'High-Level Focus', 'Billing Context'],
        rows: [
          ['Part A', 'Hospital Insurance', 'Inpatient hospital & qualifying facility care', 'Original Medicare institutional context'],
          ['Part B', 'Medical Insurance', 'Clinician visits & outpatient services', 'Original Medicare professional/outpatient context'],
          ['Part C', 'Medicare Advantage', 'Bundled A/B (often D) via private plans', 'Submitted to the specific private MA plan'],
          ['Part D', 'Drug Coverage', 'Prescription medications', 'Pharmacy/drug plan structure'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-medicare', 'term-original-medicare', 'term-medicare-advantage'],
    terminologyHighlights: [
      { abbr: 'A / B / C / D', term: 'Medicare Parts', glossaryId: 'term-medicare', note: 'Four core structural categories of US Medicare.' },
    ],
    relatedLessons: ['ule-080', 'ule-082', 'ule-083'],
    assessmentReferences: ['asmt-10-auth-cred-payers'],
    flashcards: [
      { id: 'fc-081-1', front: 'Which Medicare parts make up Original Medicare?', back: 'Part A (Hospital Insurance) and Part B (Medical Insurance).', category: 'Medicare' },
      { id: 'fc-081-2', front: 'What is Medicare Part C?', back: 'Medicare Advantage—private Medicare-approved plans bundling Part A and Part B coverage.', category: 'Medicare' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-081-1',
        prompt: 'A beneficiary enrolls in a private Medicare-approved health plan (Part C). How should routine outpatient claims generally be routed?',
        options: [
          'To the specific private Medicare Advantage plan indicated by verified eligibility.',
          'To an unrelated auto insurer.',
          'To Original Medicare as though Part C did not exist.',
          'To the patient’s former employer payroll office.',
        ],
        correctIndex: 0,
        explanation: 'Medicare Advantage (Part C) plans administer benefits directly and maintain their own claim routing and plan rules.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_MEDICARE_US, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['Medicare', 'Medicare Advantage'],
    governance: GOV_BATCH6,
  },
  {
    lessonId: 'ule-082',
    slug: 'medicaid-and-medicare-advantage-billing-concepts',
    title: 'Medicaid and Medicare Advantage Billing Concepts',
    summary:
      'Explains Medicaid’s joint federal-state structure and state-level variation, outlines Medicare Advantage (Part C) administrative workflows, network/authorization checks, and safe coordination and escalation habits.',
    lessonType: 'payer-policy',
    taxonomy: {
      domainId: 'md-24',
      domainSlug: 'medicare-medicaid-ma-commercial-insurance',
      domainTitle: 'Medicare, Medicaid, Medicare Advantage and Commercial Insurance',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-24-a',
      topicId: 'top-24-2',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Medicaid operates as individual state-administered programs under federal frameworks, while Medicare Advantage operates through private health plans—requiring payer- and state-specific verification for every claim.',
    learningObjectives: [
      'Describe Medicaid’s federal-state structure and why state rules cannot be generalized nationwide.',
      'Explain key Medicare Advantage billing, network, and authorization considerations.',
      'Recognize when to verify dual coverage and escalate coordination questions.',
    ],
    whatYouShouldStudyFirst: 'Review Understanding Medicare and Its Basic Parts (ule-081).',
    whatComesNext: 'Continue to Commercial Insurance, Managed Care and Payer Contracts (ule-083).',
    prerequisites: ['ule-081'],
    previousLessonId: 'ule-081',
    nextLessonId: 'ule-083',
    explanations: {
      simple: {
        heading: 'Every State Medicaid & Every MA Plan Has Its Own Playbook',
        body: 'Two patients on Medicaid in different states—or two seniors on different Medicare Advantage cards—can have completely different portals, networks, and approval rules. Always check the exact plan.',
      },
      beginner: {
        heading: 'State Variation in Medicaid',
        body: 'Federal rules set broad Medicaid frameworks, yet each state configures program names, covered benefits, fee-for-service vs. managed care plans (MCOs), and provider enrollment processes independently.',
        keyPoints: [
          'Never copy one state’s Medicaid billing rule into another state’s workflow.',
          'Check whether the beneficiary is in traditional state Medicaid or a contracted MCO.',
        ],
      },
      intermediate: {
        heading: 'Medicare Advantage Administrative Realities',
        body: 'Private MA plans often operate HMO or PPO networks, require referrals or prior authorizations for selected services, and publish plan-specific provider portals and appeal procedures.',
        keyPoints: [
          'Confirm network participation for each private MA plan separately.',
          'Do not generalize one state’s Medicaid rules to another.',
        ],
      },
      professional: {
        heading: 'Coordination & Escalation (Including Dual-Eligible Context)',
        body: 'Some individuals hold both Medicare and Medicaid (dual-eligible). Exact primary/secondary coordination depends on coverage type and state rules—flag and escalate ambiguous coordination scenarios rather than guessing.',
        operationalFocus: [
          'Check whether state Medicaid operates fee-for-service or via an MCO.',
          'Log verified coordination rules before submitting secondary claims.',
        ],
      },
      expert: {
        heading: 'Building State- & Plan-Aware Verification SOPs',
        body: 'Multi-state RCM teams maintain distinct state Medicaid playbooks tagged with effective dates and verify current MCO roster assignments monthly before eligibility checks run.',
        strategicConsiderations: [
          'Version-control state Medicaid references independently by jurisdiction.',
          'Monitor MA plan network and PA list updates each plan year.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-082-1',
        title: 'Avoiding Over-Generalization Across States & Plans',
        blocks: [
          {
            type: 'warning-compliance',
            title: 'State-Specific Medicaid Notice',
            body: 'Medicaid rules, enrollment portals, covered services, and managed care structures differ across US states and territories. Never apply one state’s Medicaid instructions to another state. Verify directly with the applicable state agency or contracted MCO.',
            jurisdictionNote: 'United States — state-specific variation applies.',
          },
          {
            type: 'list',
            title: 'Pre-Service Checks for Medicaid & MA Plans',
            items: [
              'Verify active plan ID and whether coverage is fee-for-service or a managed care organization (MCO).',
              'Confirm provider enrollment and network participation with the specific state or MA plan.',
              'Check referral and prior authorization rules before scheduling non-emergency services.',
              'Flag dual-coverage scenarios (e.g., Medicare + Medicaid) for verified coordination workflows.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-medicaid', 'term-medicare-advantage', 'term-managed-care', 'term-coordination-of-coverage'] },
          {
            type: 'key-takeaways',
            items: [
              'Medicaid is federal-state joint coverage—rules vary state by state.',
              'Medicare Advantage plans follow private-plan networks, portals, and authorization workflows.',
              'Escalate ambiguous dual-eligible or coordination cases instead of guessing.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-082-1',
        title: 'Catching a State Boundary Assumption',
        scenarioLabel: 'Fictional US Telehealth Group',
        context: 'A coordinator asks to reuse State A’s Medicaid billing sheet for a newly onboarded patient in State B.',
        steps: [
          { label: 'Step 1', detail: 'Lead halts reuse and flags state-specific variation.' },
          { label: 'Step 2', detail: 'Team verifies State B’s official Medicaid agency rules and whether an MCO administers the plan.' },
        ],
        outcome: 'Prevents misapplying another state’s enrollment or authorization rules.',
        educationalNote: 'Fictional operational example only.',
      },
    ],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-medicaid', 'term-medicare-advantage', 'term-managed-care', 'term-coordination-of-coverage'],
    terminologyHighlights: [
      { abbr: 'MCO', term: 'Managed Care Organization', glossaryId: 'term-managed-care', note: 'Private plan contracting to manage Medicaid or MA benefits.' },
    ],
    relatedLessons: ['ule-080', 'ule-081', 'ule-083'],
    assessmentReferences: ['asmt-10-auth-cred-payers'],
    flashcards: [
      { id: 'fc-082-1', front: 'Why can’t billing staff reuse one state’s Medicaid manual for every state?', back: 'States individually administer Medicaid rules, benefits, enrollment, and MCO structures within federal frameworks.', category: 'Medicaid' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-082-1',
        prompt: 'What is the safest approach when a clinic begins billing Medicaid patients in a second US state?',
        options: [
          'Verify provider enrollment, coverage rules, and MCO requirements directly with that specific state’s Medicaid resources.',
          'Assume the neighboring state uses identical rules and portals.',
          'Submit all Medicaid claims to an employer PPO.',
          'Skip eligibility checks entirely.',
        ],
        correctIndex: 0,
        explanation: 'Medicaid rules vary meaningfully by state, so each state must be verified independently.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_MEDICAID_US, CIT_MEDICARE_US, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['Medicaid', 'Medicare Advantage'],
    governance: GOV_BATCH6,
  },
  {
    lessonId: 'ule-083',
    slug: 'commercial-insurance-managed-care-and-payer-contracts',
    title: 'Commercial Insurance, Managed Care and Payer Contracts',
    summary:
      'Introduces commercial payer categories (employer-sponsored, group, individual), managed care models (HMO, PPO, EPO, POS), contractual arrangements, network participation, and plan-level verification.',
    lessonType: 'payer-policy',
    taxonomy: {
      domainId: 'md-24',
      domainSlug: 'medicare-medicaid-ma-commercial-insurance',
      domainTitle: 'Medicare, Medicaid, Medicare Advantage and Commercial Insurance',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-24-a',
      topicId: 'top-24-2',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Commercial health plans are private employer-sponsored or individual policies structured around managed care designs (HMO, PPO, EPO, POS) and negotiated provider contracts.',
    learningObjectives: [
      'Differentiate employer-sponsored group plans from individual commercial policies.',
      'Compare HMO, PPO, EPO, and POS managed care models at a conceptual level.',
      'Explain why network participation and payer contracts must be verified at the plan level.',
    ],
    whatYouShouldStudyFirst: 'Review Medicaid and Medicare Advantage Billing Concepts (ule-082).',
    whatComesNext: 'Continue to Introduction to Workers\' Compensation Billing (ule-084).',
    prerequisites: ['ule-082'],
    previousLessonId: 'ule-082',
    nextLessonId: 'ule-084',
    explanations: {
      simple: {
        heading: 'Four Common Commercial Plan Designs',
        body: 'Private insurers offer plans shaped like four templates: HMO (tight network + main doctor referrals), PPO (network discounts + out-of-network option), EPO (network-only, often no referral), and POS (network + referral blend with some out-of-network access).',
      },
      beginner: {
        heading: 'Employer vs. Individual Plans',
        body: 'Employer-sponsored plans cover groups of workers and dependents through workplace benefits; individual plans are purchased directly by consumers (often via marketplaces or insurers directly).',
        keyPoints: [
          'Two cards with the same insurer logo can follow totally different rules.',
          'Always verify exact plan name, group ID, network tier, and PA flags.',
        ],
      },
      intermediate: {
        heading: 'Contracts & Network Participation',
        body: 'Provider contracts define participating status, allowed-amount frameworks, timely-filing expectations, and dispute rules—never assume every provider in a clinic participates in every commercial product tier.',
        keyPoints: [
          'Distinguish HMO, PPO, EPO, and POS network rules.',
          'Check exact product tier rather than carrier brand logo alone.',
        ],
      },
      professional: {
        heading: 'Avoiding Product-Tier Traps',
        body: 'Large insurers operate narrow-network marketplace tiers alongside broad employer PPOs. Verify network status at the exact product/network level—not merely by carrier brand name.',
        operationalFocus: [
          'Verify rendering clinician and facility participation for each product tier.',
          'Review contract-specific referral and authorization triggers.',
        ],
      },
      expert: {
        heading: 'Contract Governance & Payer Policy Monitoring',
        body: 'Commercial payers issue periodic medical policy and administrative updates. High-maturity teams link contract summaries to eligibility templates and audit out-of-network variances quarterly.',
        strategicConsiderations: [
          'Track narrow-network carve-outs centrally across scheduling teams.',
          'Audit commercial out-of-network denials for preventable intake gaps.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-083-1',
        title: 'Managed Care Plan Models (Conceptual Comparison)',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-083-plans' },
          { type: 'glossary-ref', termIds: ['term-commercial-payer', 'term-managed-care', 'term-hmo', 'term-ppo', 'term-epo', 'term-pos'] },
          {
            type: 'key-takeaways',
            items: [
              'HMO, PPO, EPO, and POS represent distinct network and referral patterns—verify exact plan documents.',
              'Carrier logo alone never confirms in-network participation for a specific product tier.',
              'Contracts govern commercial allowed amounts and administrative obligations.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-083-1',
        title: 'Checking Product-Tier Participation',
        scenarioLabel: 'Fictional US Clinic Verification',
        context: 'A patient holds a narrow-network EPO card carrying the same major insurer name as the clinic’s standard PPO contract.',
        steps: [
          { label: 'Step 1', detail: 'Access staff verify the specific EPO network name rather than assuming participation from the insurer logo.' },
          { label: 'Step 2', detail: 'Confirms whether the rendering clinician and clinic site participate in that exact product.' },
        ],
        outcome: 'Prevents an unexpected out-of-network claim denial.',
        educationalNote: 'Fictional conceptual example only.',
      },
    ],
    tables: [
      {
        id: 'tbl-083-plans',
        caption: 'Conceptual Comparison of HMO, PPO, EPO, and POS Designs',
        headers: ['Plan Type', 'Typical Out-of-Network Coverage (Routine)', 'PCP Referral Commonly Used?', 'Key Verification Check'],
        rows: [
          ['HMO', 'Generally limited (emergencies excepted)', 'Often yes', 'Active PCP assignment & specialist referral'],
          ['PPO', 'Generally available (higher cost-share)', 'Often no', 'In- vs. out-of-network benefits & PA rules'],
          ['EPO', 'Generally no (emergencies excepted)', 'Often no', 'Exact network participation for site & clinician'],
          ['POS', 'Often available (higher cost-share)', 'Often yes (in-network)', 'Referral rules & out-of-network cost-share'],
        ],
        footnote: 'General conceptual patterns only—exact plan terms vary by contract and employer.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-commercial-payer', 'term-managed-care', 'term-hmo', 'term-ppo', 'term-epo', 'term-pos'],
    terminologyHighlights: [
      { abbr: 'HMO / PPO', term: 'Managed Care Models', glossaryId: 'term-managed-care', note: 'Common US network and referral frameworks.' },
      { abbr: 'EPO / POS', term: 'Managed Care Models', glossaryId: 'term-epo', note: 'Additional commercial network structures.' },
    ],
    relatedLessons: ['ule-080', 'ule-081', 'ule-082'],
    assessmentReferences: ['asmt-10-auth-cred-payers'],
    flashcards: [
      { id: 'fc-083-1', front: 'How does an EPO generally differ from a PPO?', back: 'An EPO generally covers routine care only inside its contracted network, while a PPO typically allows out-of-network care at higher cost-sharing.', category: 'Commercial' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-083-1',
        prompt: 'Why is checking only the commercial insurer’s brand logo insufficient to confirm network participation?',
        options: [
          'The same insurer often sells multiple products and narrow-network tiers (e.g., HMO, PPO, EPO, POS) with different participating provider lists.',
          'All commercial insurers use identical provider networks nationwide.',
          'Commercial plans never maintain contracts.',
          'Network participation only matters for auto insurance.',
        ],
        correctIndex: 0,
        explanation: 'Participation is tied to specific contracts and product tiers—not just the parent insurer brand.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['Commercial'],
    governance: GOV_BATCH6,
  },

  // =========================================================================
  // DOMAIN md-25: WORKERS' COMP, AUTO & OTHER PAYERS (ule-084..ule-087)
  // =========================================================================
  {
    lessonId: 'ule-084',
    slug: 'introduction-to-workers-compensation-billing',
    title: 'Introduction to Workers\' Compensation Billing',
    summary:
      'Explains the purpose of workers\' compensation coverage, work-related injury concepts, roles of employer, employee, insurer, and provider, claim/case identification, documentation, and state jurisdiction variation.',
    lessonType: 'payer-policy',
    taxonomy: {
      domainId: 'md-25',
      domainSlug: 'workers-comp-auto-other-payers',
      domainTitle: 'Workers Compensation, Auto Insurance and Other Payers',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-25-a',
      topicId: 'top-25-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Workers\' compensation is a jurisdiction-regulated insurance program covering qualifying work-related injuries or illnesses—separate from standard group health insurance.',
    learningObjectives: [
      'Explain the purpose of workers\' compensation and how it differs from standard health plans.',
      'Identify the four core stakeholders: employer, employee, insurer/adjuster, and provider.',
      'Recognize key intake fields (injury date, employer, claim/case ID) and state-level variation.',
    ],
    whatYouShouldStudyFirst: 'Review Commercial Insurance, Managed Care and Payer Contracts (ule-083).',
    whatComesNext: 'Continue to Workers\' Compensation Administrative Workflow (ule-085).',
    prerequisites: ['ule-083'],
    previousLessonId: 'ule-083',
    nextLessonId: 'ule-085',
    explanations: {
      simple: {
        heading: 'Separate Coverage for Qualifying Job Injuries',
        body: 'If someone is injured while working, medical care is often handled through workers\' compensation—an employer-linked insurance program governed by state rules—rather than everyday health insurance.',
      },
      beginner: {
        heading: 'Roles & Case Information',
        body: 'Four parties interact: the employee (patient), the employer, the workers\' comp insurer/adjuster, and the healthcare provider. Intake collects employer contact info, date of injury, and claim/case numbers.',
        keyPoints: [
          'Always ask at intake whether a visit relates to a workplace injury.',
          'Rules, forms, and fee schedules vary by US state—never generalize.',
        ],
      },
      intermediate: {
        heading: 'Why Standard Health Plan Habits Don’t Fit',
        body: 'Workers\' comp encounters often link claims strictly to a specific date of injury and adjuster authorization rather than standard copay/deductible benefit cards.',
        keyPoints: [
          'Collect employer, injury date, and claim/case reference early.',
          'Keep work-related visits separate from standard health plan assumptions.',
        ],
      },
      professional: {
        heading: 'Documentation & Jurisdiction Discipline',
        body: 'Ensure clinical records accurately reflect clinician-documented injury context while administrative staff record factual employer/adjuster details without making legal determinations of compensability.',
        operationalFocus: [
          'Follow official rules for the applicable state jurisdiction.',
          'Separate factual intake notes from legal conclusions.',
        ],
      },
      expert: {
        heading: 'Multi-State Operational Separation',
        body: 'Practices treating injured workers across state lines maintain state-tagged checklists pointing directly to official state workers\' compensation authorities rather than assuming uniform national rules.',
        strategicConsiderations: [
          'Maintain dedicated workers\' comp queues and state authority links.',
          'Escalate disputed compensability claims to qualified specialists.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-084-1',
        title: 'Screening Injury Visits vs. Standard Health Plans',
        blocks: [
          { type: 'diagram', diagramId: 'diag-084-specialty' },
          {
            type: 'warning-compliance',
            title: 'State Jurisdiction Variation Notice',
            body: 'Workers\' compensation rules, forms, authorization steps, and billing timelines are regulated primarily at the state/jurisdiction level in the US. Do not invent or apply universal state-specific deadlines or legal rules.',
            jurisdictionNote: 'United States — jurisdiction-specific.',
          },
          { type: 'glossary-ref', termIds: ['term-workers-compensation', 'term-coordination-of-coverage'] },
          {
            type: 'key-takeaways',
            items: [
              'Screen visits for potential work-related injuries during intake.',
              'Capture employer name, date of injury, claim/case reference, and adjuster contact.',
              'Always follow official rules for the applicable state jurisdiction.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-084-1',
        title: 'Intake Screening for a Workplace Wrist Injury',
        scenarioLabel: 'Fictional US Urgent Care Clinic',
        context: 'A patient reports hurting a wrist while lifting boxes during a work shift yesterday.',
        steps: [
          { label: 'Step 1', detail: 'Registrar flags the visit as potentially work-related rather than automatically billing commercial health insurance.' },
          { label: 'Step 2', detail: 'Collects employer name, factual date of injury, and any available claim/adjuster contact info.' },
        ],
        outcome: 'Routes the encounter into the appropriate workers\' comp verification queue.',
        educationalNote: 'Fictional conceptual example only.',
      },
    ],
    tables: [],
    diagrams: [
      {
        id: 'diag-084-specialty',
        kind: 'specialty-payer-pathway',
        title: 'Specialty & Injury Payer Screening Pathway (Conceptual)',
        description: 'Routing framework separating workers\' compensation, auto/liability, and standard health coverage during intake screening.',
        caption: 'Educational US overview. Billing staff verify factual details and escalate complex responsibility questions—never making legal determinations.',
        accessibleSummary: 'Intake Screening forks into three paths: Workers\' Compensation (employer, case/claim #, state rules), Auto/Liability Coverage (crash details, insurer, claim ref.), and Standard Health Coverage (commercial, Medicare, Medicaid), converging at Verify, Document and Escalate.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-workers-compensation', 'term-coordination-of-coverage'],
    terminologyHighlights: [
      { abbr: 'WC', term: 'Workers\' Compensation', glossaryId: 'term-workers-compensation', note: 'State-regulated coverage for qualifying work injuries.' },
    ],
    relatedLessons: ['ule-085', 'ule-086', 'ule-087'],
    assessmentReferences: ['asmt-10-auth-cred-payers'],
    flashcards: [
      { id: 'fc-084-1', front: 'Who are the four primary parties in a workers\' compensation encounter?', back: 'Employee (patient), employer, insurer/adjuster, and healthcare provider.', category: 'Workers Comp' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-084-1',
        prompt: 'A patient arrives for an injury that occurred on the job. What is the best initial billing step?',
        options: [
          'Flag potential workers\' compensation involvement and collect employer, injury date, and claim/adjuster details for jurisdiction-specific verification.',
          'Automatically bill the patient’s personal health insurance with zero questions.',
          'Apply another state’s workers\' comp deadline blindly.',
          'Decide legally whether the employer is at fault.',
        ],
        correctIndex: 0,
        explanation: 'Work-related injuries require factual intake capture and verification under applicable state rules.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['Workers Comp'],
    governance: GOV_BATCH6,
  },
  {
    lessonId: 'ule-085',
    slug: 'workers-compensation-administrative-workflow',
    title: 'Workers\' Compensation Administrative Workflow',
    summary:
      'Walks through identifying the responsible payer, gathering required administrative details, logging claim/case references, authorization considerations, submission/follow-up concepts, and dispute escalation.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-25',
      domainSlug: 'workers-comp-auto-other-payers',
      domainTitle: 'Workers Compensation, Auto Insurance and Other Payers',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-25-a',
      topicId: 'top-25-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'The workers\' compensation administrative workflow verifies the responsible carrier and case number, checks authorization and attachment needs, submits under state-applicable rules, and escalates disputes carefully.',
    learningObjectives: [
      'Outline core administrative steps from payer identification to follow-up in workers\' comp.',
      'Highlight common supporting attachments and claim/case reference checks.',
      'Explain how to escalate disputed or denied workers\' comp claims without giving legal advice.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Workers\' Compensation Billing (ule-084).',
    whatComesNext: 'Continue to Auto Insurance and Motor Vehicle Accident Billing (ule-086).',
    prerequisites: ['ule-084'],
    previousLessonId: 'ule-084',
    nextLessonId: 'ule-086',
    explanations: {
      simple: {
        heading: 'Case Numbers, Adjusters, and State-Aware Follow-Up',
        body: 'Workers\' comp billing centers on connecting every visit to the right employer claim number, adjuster contact, and required clinic notes—then tracking follow-ups carefully.',
      },
      beginner: {
        heading: 'Key Workflow Steps',
        body: 'Confirm the carrier/TPA, log the exact claim/case ID and date of injury, verify authorization expectations, attach required clinical records if requested, submit per applicable state rules, and track responses.',
        keyPoints: [
          'Verify exact carrier/TPA and claim/case reference.',
          'Keep adjuster contact details updated in the account record.',
        ],
      },
      intermediate: {
        heading: 'Handling Disputes & Contested Claims',
        body: 'If a carrier questions whether an injury is work-related or leaves a claim pending investigation, escalate to specialized billing leadership or compliance—do not pressure patients or invent legal conclusions.',
        keyPoints: [
          'Log factual status updates verbatim with reference numbers.',
          'Escalate contested claims rather than billing unrelated health plans blindly.',
        ],
      },
      professional: {
        heading: 'Separate Workqueues & Clean Documentation',
        body: 'Tracking workers\' comp balances separately from commercial AR keeps aging reports honest, because adjuster reviews and state dispute paths behave differently from standard EDI remittances.',
        operationalFocus: [
          'Isolate workers\' comp AR inside specialty aging views.',
          'Verify attachment requirements before claim submission.',
        ],
      },
      expert: {
        heading: 'Standardizing State Authority Lookups',
        body: 'Always link operational SOPs directly to the relevant state workers\' compensation agency portal so forms, attachment rules, and fee-schedule updates stay current.',
        strategicConsiderations: [
          'Avoid hardcoding static state deadlines inside shared templates.',
          'Review disputed claim trends quarterly with compliance leads.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-085-1',
        title: 'Administrative Workflow Stages',
        blocks: [
          {
            type: 'numbered-workflow',
            title: 'Conceptual Workers\' Comp Workflow (US)',
            steps: [
              { stepNumber: '1', title: 'Identify Payer & Case', owner: 'Patient Access', description: 'Verify employer, workers\' comp carrier/TPA, adjuster contact, injury date, and claim/case reference.' },
              { stepNumber: '2', title: 'Check Authorization Needs', owner: 'Access / PA Team', description: 'Confirm whether treatment or diagnostics require advance adjuster/carrier review under state/payer rules.' },
              { stepNumber: '3', title: 'Submit with Documentation', owner: 'Billing Specialist', description: 'Prepare claim with exact injury/case metadata and required supporting documentation per payer rules.' },
              { stepNumber: '4', title: 'Track & Escalate Disputes', owner: 'Specialty AR Lead', description: 'Follow up with adjuster using factual notes; escalate contested claims to qualified specialists.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-workers-compensation', 'term-payer-communication'] },
          {
            type: 'key-takeaways',
            items: [
              'Always verify claim/case numbers, injury dates, and adjuster contacts accurately.',
              'Do not invent state-specific deadlines—verify official state agency resources.',
              'Escalate contested compensability or legal disputes instead of advising on legal liability.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-085-1',
        title: 'Escalating a Pending Investigation Claim',
        scenarioLabel: 'Fictional US Physical Therapy Clinic',
        context: 'A workers\' comp adjuster reports a fictional claim (#WC-Demo-12) is temporarily "Pending Investigation."',
        steps: [
          { label: 'Step 1', detail: 'Specialist logs date, adjuster contact, reference number, and exact status.' },
          { label: 'Step 2', detail: 'Places account on specialty follow-up review and alerts billing lead.' },
        ],
        outcome: 'Preserves factual audit trail without misclassifying or improperly billing the employee.',
        educationalNote: 'Fictional claim reference and scenario only.',
      },
    ],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-workers-compensation', 'term-payer-communication', 'term-claim-status'],
    terminologyHighlights: [
      { abbr: 'TPA', term: 'Third-Party Administrator', note: 'Organization administering claims on behalf of an employer or insurer.' },
    ],
    relatedLessons: ['ule-084', 'ule-086', 'ule-087'],
    assessmentReferences: ['asmt-10-auth-cred-payers'],
    flashcards: [
      { id: 'fc-085-1', front: 'Should billing staff decide whether a disputed injury legally qualifies for workers\' comp?', back: 'No. Administrative staff document factual statuses and escalate disputed claims to qualified specialists.', category: 'Workers Comp' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-085-1',
        prompt: 'What is the proper action when an adjuster places a workers\' comp claim in "Pending Investigation" status?',
        options: [
          'Document the factual call details and reference number, track it in the specialty workqueue, and escalate as needed.',
          'Erase the claim number and bill an unrelated commercial plan immediately.',
          'Cite a fabricated state statute on the phone.',
          'Close the balance as paid in full.',
        ],
        correctIndex: 0,
        explanation: 'Accurate documentation, separate follow-up tracking, and appropriate escalation protect both compliance and cash flow.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['Workers Comp'],
    governance: GOV_BATCH6,
  },
  {
    lessonId: 'ule-086',
    slug: 'auto-insurance-and-motor-vehicle-accident-billing',
    title: 'Auto Insurance and Motor Vehicle Accident Billing',
    summary:
      'Covers motor vehicle accident (MVA) intake documentation, auto insurer/claim details, conceptual coordination with health plans, liability vs. medical coverage distinctions, follow-up, and state jurisdiction variation.',
    lessonType: 'payer-policy',
    taxonomy: {
      domainId: 'md-25',
      domainSlug: 'workers-comp-auto-other-payers',
      domainTitle: 'Workers Compensation, Auto Insurance and Other Payers',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-25-a',
      topicId: 'top-25-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Auto accident billing involves collecting factual crash and auto-policy claim information and checking jurisdiction-specific coordination rules between auto coverage and standard health insurance.',
    learningObjectives: [
      'List essential intake facts collected for a motor vehicle accident (MVA) encounter.',
      'Distinguish first-party auto medical coverage concepts (e.g., PIP/MedPay where offered) from third-party liability conceptually.',
      'Recognize why state laws govern coordination and why billing staff avoid legal fault determinations.',
    ],
    whatYouShouldStudyFirst: 'Review Workers\' Compensation Administrative Workflow (ule-085).',
    whatComesNext: 'Continue to Other Payer Types and Complex Coverage Scenarios (ule-087).',
    prerequisites: ['ule-085'],
    previousLessonId: 'ule-085',
    nextLessonId: 'ule-087',
    explanations: {
      simple: {
        heading: 'Car Accident Visits Often Involve More Than One Insurer',
        body: 'After a car crash, an auto insurer, another driver’s policy, or the patient’s health plan might be involved. Collecting accurate crash facts early helps the billing team follow the right state rules.',
      },
      beginner: {
        heading: 'Key MVA Intake Information',
        body: 'Capture the date and state of the accident, auto carrier name, policy/claim number, adjuster contact, and any active health insurance details for coordination.',
        keyPoints: [
          'Always record the state where the crash occurred.',
          'Collect both auto and standard health plan information.',
        ],
      },
      intermediate: {
        heading: 'Conceptual Coverage Distinctions',
        body: 'Some states and auto policies include medical benefit portions (such as PIP or MedPay), while third-party liability deals with claims against another party. Exact applicability varies widely by state and policy.',
        keyPoints: [
          'Auto medical rules vary substantially by state jurisdiction.',
          'Coordinate carefully rather than guessing payer order.',
        ],
      },
      professional: {
        heading: 'Coordination & Documentation Discipline',
        body: 'Do not decide legal fault or promise settlement payments. Document payer responses accurately and verify whether health coverage acts as secondary or conditional under payer and state rules.',
        operationalFocus: [
          'Keep intake notes strictly factual and free of fault opinions.',
          'Verify official state insurance guidance when rules are unclear.',
        ],
      },
      expert: {
        heading: 'Escalating Complex Subrogation & Exhausted Benefits',
        body: 'When auto medical limits exhaust or liability disputes drag on, escalate to specialized billing/legal-liaison teams to follow documented payer coordination and exhaustion-letter procedures.',
        strategicConsiderations: [
          'Track benefit-exhaustion documentation carefully before secondary billing.',
          'Coordinate escalated liability disputes strictly through qualified leads.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-086-1',
        title: 'Essential MVA Intake & Coordination Practices',
        blocks: [
          {
            type: 'list',
            title: 'Factual Details to Record at Intake',
            items: [
              'Date and state where the motor vehicle accident occurred.',
              'Auto insurance carrier name, claim number, and adjuster contact details (if opened).',
              'Active standard health insurance information for coordination checks.',
              'Clear factual notes—never assumptions about fault or legal liability.',
            ],
          },
          {
            type: 'warning-compliance',
            title: 'No Legal Fault or Liability Determinations',
            body: 'Billing and access staff must NOT make legal conclusions regarding who caused an accident or guarantee who is legally liable to pay. Verify applicable state insurance resources and escalate complex disputes.',
            jurisdictionNote: 'United States — state-specific auto insurance laws apply.',
          },
          { type: 'glossary-ref', termIds: ['term-motor-vehicle-accident', 'term-liability-coverage', 'term-coordination-of-coverage'] },
          {
            type: 'key-takeaways',
            items: [
              'Record crash date, state, auto carrier/claim reference, and health plan info accurately.',
              'Auto medical coverage and coordination rules vary substantially by state and policy.',
              'Always escalate fault, liability, and disputed-payer questions appropriately.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-086-1',
        title: 'Responding to a Fictional Auto Insurance Billing Inquiry',
        scenarioLabel: 'Fictional US Outpatient Clinic',
        context: 'A patient calls after a fender-bender asking: "Can you just tell me which insurer legally has to pay my bill?"',
        steps: [
          { label: 'Step 1', detail: 'Staff respond neutrally that billing records facts and verifies payer rules—without giving legal advice.' },
          { label: 'Step 2', detail: 'Collects crash date, state, auto carrier/claim info, and health plan details for specialty coordination review.' },
        ],
        outcome: 'Maintains clear scope boundaries while moving verification forward.',
        educationalNote: 'Fictional inquiry example only.',
      },
    ],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-motor-vehicle-accident', 'term-liability-coverage', 'term-coordination-of-coverage'],
    terminologyHighlights: [
      { abbr: 'MVA', term: 'Motor Vehicle Accident', glossaryId: 'term-motor-vehicle-accident', note: 'Crash-related encounter requiring auto/coordination intake.' },
    ],
    relatedLessons: ['ule-084', 'ule-085', 'ule-087'],
    assessmentReferences: ['asmt-10-auth-cred-payers'],
    flashcards: [
      { id: 'fc-086-1', front: 'Why should intake record the state where an auto accident occurred?', back: 'Auto medical benefits and coordination rules vary significantly by state jurisdiction.', category: 'Auto' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-086-1',
        prompt: 'A patient asks billing staff to declare the other driver legally responsible for an MVA bill. How should staff respond?',
        options: [
          'Politely explain staff cannot make legal fault determinations, gather factual crash/claim details, and route for payer coordination review.',
          'Issue a written legal opinion assigning fault.',
          'Refuse to document any insurance details.',
          'Guarantee that both insurers will pay 100% each.',
        ],
        correctIndex: 0,
        explanation: 'Billing teams stay strictly within administrative scope—gathering facts and following verified payer coordination workflows.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['Auto / Liability'],
    governance: GOV_BATCH6,
  },
  {
    lessonId: 'ule-087',
    slug: 'other-payer-types-and-complex-coverage-scenarios',
    title: 'Other Payer Types and Complex Coverage Scenarios',
    summary:
      'Introduces liability coverage, occupational injury arrangements, other specialized payer pathways, multi-coverage coordination scenarios, and safe documentation/escalation practices without making unsupported legal conclusions.',
    lessonType: 'payer-policy',
    taxonomy: {
      domainId: 'md-25',
      domainSlug: 'workers-comp-auto-other-payers',
      domainTitle: 'Workers Compensation, Auto Insurance and Other Payers',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-25-a',
      topicId: 'top-25-1',
      conceptIds: [],
    },
    difficulty: 'Advanced',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Complex coverage scenarios—such as liability claims, occupational injuries, or overlapping coverages—require systematic fact-gathering, payer coordination, and timely escalation rather than guesswork.',
    learningObjectives: [
      'Recognize specialized payer contexts including liability coverage, occupational injury programs, and overlapping plans.',
      'Select an accurate initial verification and documentation pathway for complex encounters.',
      'Apply clear escalation boundaries so billing staff avoid legal determinations.',
    ],
    whatYouShouldStudyFirst: 'Review Auto Insurance and Motor Vehicle Accident Billing (ule-086).',
    whatComesNext: 'Review all Batch 6 assessments and simulations to reinforce front-end and payer skills.',
    prerequisites: ['ule-086'],
    previousLessonId: 'ule-086',
    nextLessonId: 'ule-088',
    explanations: {
      simple: {
        heading: 'When More Than One Rulebook Touches the Same Visit',
        body: 'Occasionally a visit involves multiple possibilities—like a work-related car crash, or a slip-and-fall at a store. The safest move is to write down every fact carefully and route the case to a specialist reviewer.',
      },
      beginner: {
        heading: 'Other Payer Arrangements',
        body: 'Beyond standard health plans, encounters may touch third-party liability policies, occupational health employer arrangements, self-pay/financial-assistance programs, or government specialty programs.',
        keyPoints: [
          'Screen carefully when non-routine injury contexts arise.',
          'Document every potentially involved insurer factually.',
        ],
      },
      intermediate: {
        heading: 'Navigating Multiple Coverage Scenarios',
        body: 'When two or more potential payers appear (e.g., work-related MVA involving workers\' comp, auto, and group health), document every active policy, claim reference, and payer contact before routing claims.',
        keyPoints: [
          'Never submit duplicate primary claims simultaneously.',
          'Route overlapping scenarios into specialty coordination review.',
        ],
      },
      professional: {
        heading: 'Avoiding Duplicate Billing & Premature Write-Offs',
        body: 'Never bill the same service to multiple primary payers simultaneously expecting whoever pays first to cover it. Follow verified coordination sequencing and maintain clear escalation logs.',
        operationalFocus: [
          'Keep factual call logs and policy records tied to the encounter.',
          'Escalate disputed responsibility before posting write-offs.',
        ],
      },
      expert: {
        heading: 'Cross-Functional Governance for Complex Accounts',
        body: 'Complex liability and multi-payer accounts benefit from formal handoff triggers linking patient access, specialty AR, compliance, and external legal counsel where genuinely needed—always separating administrative facts from legal advice.',
        strategicConsiderations: [
          'Define explicit escalation thresholds between access, AR, and compliance.',
          'Audit multi-payer accounts quarterly for coordination accuracy.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-087-1',
        title: 'Complex Scenario Screening & Escalation Checklist',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-087-scenarios' },
          {
            type: 'warning-compliance',
            title: 'No Unsupported Legal Determinations',
            body: 'Administrative RCM staff verify factual insurance data, follow official payer coordination rules, and escalate disputed liability, subrogation, or multi-payer conflicts to qualified compliance/legal leads.',
            jurisdictionNote: 'United States — applicable federal, state, and payer rules vary.',
          },
          { type: 'glossary-ref', termIds: ['term-liability-coverage', 'term-coordination-of-coverage', 'term-workers-compensation', 'term-motor-vehicle-accident'] },
          {
            type: 'key-takeaways',
            items: [
              'Never submit duplicate primary claims to multiple payers hoping one pays first.',
              'Record every active policy, event date, claim number, and payer representative note.',
              'Escalate overlapping or disputed responsibility cases rather than making legal guesses.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-087-1',
        title: 'Escalating a Work-Related Car Accident',
        scenarioLabel: 'Fictional US Multi-Specialty Practice',
        context: 'A delivery driver is injured in a traffic collision while actively completing a work route.',
        steps: [
          { label: 'Step 1', detail: 'Intake records work-related context, accident date/state, employer details, auto insurer info, and health plan card.' },
          { label: 'Step 2', detail: 'Routes account immediately to specialty coordination team rather than submitting to two payers simultaneously.' },
        ],
        outcome: 'Protects against duplicate billing and establishes accurate coordination documentation.',
        educationalNote: 'Fictional scenario illustrating safe administrative escalation only.',
      },
    ],
    tables: [
      {
        id: 'tbl-087-scenarios',
        caption: 'Complex Coverage Scenarios & Safe Administrative Actions',
        headers: ['Scenario', 'Primary Fact Gathering', 'Safe Next Step'],
        rows: [
          ['Work-Related Auto Crash', 'Employer, date/state, WC + auto + health plan details', 'Escalate for verified multi-payer coordination'],
          ['Third-Party Premises Injury', 'Incident date, factual note, carrier/claim ref. if known', 'Flag liability context; avoid legal conclusions'],
          ['Occupational Clinic Account', 'Employer authorization / contract billing terms', 'Confirm occupational billing pathway separately'],
          ['Uninsured / Self-Pay', 'Verify no active coverage; explain clinic policy neutrally', 'Offer documented self-pay / financial counseling info'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-liability-coverage', 'term-coordination-of-coverage', 'term-workers-compensation', 'term-motor-vehicle-accident'],
    terminologyHighlights: [
      { abbr: 'COB', term: 'Coordination of Coverage / Benefits', glossaryId: 'term-coordination-of-coverage', note: 'Determining billing sequence across overlapping payers.' },
    ],
    relatedLessons: ['ule-084', 'ule-085', 'ule-086'],
    assessmentReferences: ['asmt-10-auth-cred-payers'],
    flashcards: [
      { id: 'fc-087-1', front: 'Should a clinic submit the same claim to two potential primary payers simultaneously?', back: 'No. Always verify and document proper coordination sequence first to prevent duplicate billing.', category: 'Complex' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-087-1',
        prompt: 'A delivery driver is hurt in a car crash while working on shift. What is the safest administrative action?',
        options: [
          'Record work-related, auto, and health plan facts accurately and escalate for verified multi-payer coordination.',
          'Submit identical primary claims to three insurers at once.',
          'Promise the driver which insurer will legally pay everything.',
          'Ignore the accident details completely.',
        ],
        correctIndex: 0,
        explanation: 'Overlapping coverage scenarios require complete factual documentation and qualified coordination review.',
        difficulty: 'Advanced',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['Workers Comp', 'Auto / Liability', 'Self-Pay'],
    governance: GOV_BATCH6,
  },
];
