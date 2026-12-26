import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH2 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending Technical Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-23',
  nextReview: '2027-06-23',
  changeNote: 'Authored in Curriculum Batch 2 (Prompt 12).',
  reviewChecklistComplete: true,
};

/**
 * Curriculum Batch 2 — Domains md-06 (Patient Registration & Demographics)
 * & md-07 (Eligibility, Benefits & Financial Responsibility).
 * Lessons ule-019 through ule-024. United States-specific insurance workflows.
 */
export const LESSONS_BATCH2_ACCESS_AND_ELIGIBILITY: UniversalLessonRecord[] = [
  // =========================================================================
  // DOMAIN md-06: PATIENT REGISTRATION & DEMOGRAPHICS (ule-019..ule-021)
  // =========================================================================
  {
    lessonId: 'ule-019',
    slug: 'patient-registration-workflow-front-desk',
    title: 'Patient Registration Workflow and Front-Desk Responsibilities',
    summary:
      'Covers the purpose of US patient registration, new vs. returning workflows, identity and record matching, appointment context, quality checks, and clean handoffs across front desk, clinical, and billing teams.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-06',
      domainSlug: 'patient-registration-and-demographics',
      domainTitle: 'Patient Registration, Demographics and Insurance Verification',
      departmentGroup: 'Patient Access & Coverage',
      categoryId: 'cat-06-a',
      conceptIds: [],
    },
    difficulty: 'Absolute Beginner',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'Patient registration is the front-end intake workflow that verifies identity, demographics, insurance, provider/visit context, and required acknowledgments so clinical care and billing start from one accurate record.',
    learningObjectives: [
      'Differentiate new-patient registration from returning-patient re-verification.',
      'Execute a structured identity and duplicate-record check before creating a chart.',
      'Describe clean handoffs between front-desk, clinical, and billing teams.',
    ],
    whatYouShouldStudyFirst: 'Review Medical Billing Process (ule-006) and In-Network vs Out-of-Network Coverage (ule-012).',
    whatComesNext: 'Continue to Patient Demographics, Insurance Information and Data Accuracy (ule-020).',
    prerequisites: ['ule-006', 'ule-010'],
    previousLessonId: 'ule-018',
    nextLessonId: 'ule-020',
    explanations: {
      simple: {
        heading: 'Setting Up the Right Folder Before Anything Begins',
        body: 'Just like checking into an airport verifies your exact name and ticket before boarding, patient registration checks who you are, which doctor you are seeing, and which insurance covers the visit before care starts.',
      },
      beginner: {
        heading: 'New vs. Returning Patients',
        body: 'Registration is never a "do it once and forget it" task—addresses, jobs, and insurance plans change constantly.',
        keyPoints: [
          'New Patient: search carefully first to confirm no chart exists, then build full profile, insurance, guarantor, and consents.',
          'Returning Patient: confirm legal name, DOB, contact details, active insurance card, and emergency contact have not changed.',
          'Appointment Check: confirm rendering provider, location, and visit reason match scheduling details.',
        ],
      },
      intermediate: {
        heading: 'Record Matching & Quality Checkpoints',
        body: 'Before clicking "Create New Patient", staff search multiple identifiers (name variants, DOB, phone) to prevent split/duplicate medical records—which endanger safety and fragment billing histories.',
        keyPoints: [
          'Confirm both front and back of active insurance card images are readable.',
          'Capture signed privacy/financial acknowledgments per organizational policy.',
          'Verify referral or authorization flags when required before check-in completes.',
        ],
      },
      professional: {
        heading: 'Cross-Team Handoffs Drive Clean Claim Rate',
        body: 'Front-desk accuracy directly determines whether clinical teams chart into the right record, coders receive complete encounter metadata, and billers pass automated clearinghouse edits on the first attempt.',
        operationalFocus: [
          'Use standardized intake checklists and clear internal notes when an item awaits follow-up.',
          'Never leave unverified payer placeholders marked "Active" during busy check-in rushes.',
        ],
      },
      expert: {
        heading: 'Designing Low-Friction Patient Access Operations',
        body: 'Leading US health systems combine pre-visit digital registration, automated identity-matching rules (EMPI), real-time eligibility feeds, and front-desk QA scorecards to catch errors days before the encounter.',
        strategicConsiderations: [
          'Track registration defect rates by error type and clinic location to target refresher training.',
          'Separate emergency stabilizing access obligations from routine administrative pre-collection.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-19-workflow',
        title: 'Standard US Outpatient Registration Workflow',
        blocks: [
          {
            type: 'numbered-workflow',
            title: 'End-to-End Front-Desk Registration Steps',
            steps: [
              { stepNumber: '1', title: 'Identity & Record Search', owner: 'Patient Access', description: 'Verify patient identity per clinic policy and search existing records using multiple identifiers to avoid duplicates.' },
              { stepNumber: '2', title: 'Demographics & Contact Review', owner: 'Patient Access', description: 'Enter or confirm legal name, fictional-format DOB, address, phone, email, and emergency contact.' },
              { stepNumber: '3', title: 'Insurance & Guarantor Capture', owner: 'Patient Access', description: 'Scan/verify active payer cards, Member ID, group number, subscriber relationship, and responsible party.' },
              { stepNumber: '4', title: 'Visit & Provider Verification', owner: 'Patient Access', description: 'Confirm rendering provider, clinic site, visit type, and any pending referral/authorization flags.' },
              { stepNumber: '5', title: 'Quality Check & Handoff', owner: 'Front Desk → Clinical / Billing', description: 'Confirm required signatures and pass a clean, ready-for-care encounter to the clinical team.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-patient-registration', 'term-guarantor', 'term-subscriber', 'term-member-id'] },
          {
            type: 'warning-compliance',
            title: 'United States-Specific Workflow',
            body: 'Insurance card capture, privacy acknowledgment practices, and US payer routing steps described here apply to US healthcare settings and always defer to organizational policy and applicable law.',
            jurisdictionNote: 'United States specific',
          },
          {
            type: 'related-links',
            items: [
              { label: 'Training Lab: Patient Registration Intake Audit', description: 'Practice flagging and correcting fictional intake errors.', to: '/training-lab/patient-registration-intake-audit' },
            ],
          },
          {
            type: 'key-takeaways',
            items: [
              'Always search existing charts thoroughly before creating a new patient record.',
              'Returning patients require active re-verification—never assume old data is still valid.',
              'Clean front-desk handoffs protect both patient safety and first-pass claim acceptance.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-patient-registration', 'term-guarantor', 'term-subscriber', 'term-member-id'],
    terminologyHighlights: [
      { abbr: 'EMPI', term: 'Enterprise Master Patient Index', note: 'System linking and matching patient records across a health organization.' },
    ],
    relatedLessons: ['ule-020', 'ule-021', 'ule-022'],
    assessmentReferences: ['asmt-06-terminology-anatomy-access'],
    flashcards: [
      { id: 'fc-19-1', front: 'Why should staff always search existing records before registering a "new" patient?', back: 'To prevent duplicate charts that split clinical history and cause billing/claim errors.', category: 'Registration' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-19-1',
        prompt: 'What should a front-desk specialist do when a returning patient says "nothing changed"?',
        options: ['Skip checking completely', 'Quickly confirm key identifiers (address, phone, and active insurance card) still match the file', 'Delete and recreate the chart', 'Assign the patient to self-pay automatically'],
        correctIndex: 1,
        explanation: 'Brief active confirmation catches expired cards, employer changes, or outdated contact details.',
        difficulty: 'Absolute Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule019-1',
        title: 'Global RCM Academy Patient Access Workflow Guide',
        publisher: 'Global RCM Academy',
        classification: 'educational-interpretation',
        jurisdiction: 'United States',
        notes: 'Original US educational synthesis; pending review.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers', 'Self-Pay'],
    unverifiedSampleNotice: 'US outpatient registration workflow; always follow your organization’s local intake SOP.',
    governance: GOV_BATCH2,
  },
  {
    lessonId: 'ule-020',
    slug: 'patient-demographics-insurance-data-accuracy',
    title: 'Patient Demographics, Insurance Information and Data Accuracy',
    summary:
      'Breaks down legal name, contact info, fictional date-of-birth fields, guarantor vs. subscriber distinctions, primary vs. secondary coverage order, duplicate prevention, and correction workflows.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-06',
      domainSlug: 'patient-registration-and-demographics',
      domainTitle: 'Patient Registration, Demographics and Insurance Verification',
      departmentGroup: 'Patient Access & Coverage',
      categoryId: 'cat-06-a',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 20,
    oneLineDefinition:
      'Accurate registration separates patient identity, guarantor (who pays patient balances), and subscriber (whose name holds the insurance policy)—while keeping Member IDs, primary/secondary order, and contact data validated.',
    learningObjectives: [
      'Distinguish clearly between patient, insurance subscriber, and financial guarantor.',
      'Capture accurate primary and secondary coverage information using fictional card examples.',
      'Apply data-validation steps and safe correction workflows when errors are discovered.',
    ],
    whatYouShouldStudyFirst: 'Review Patient Registration Workflow and Front-Desk Responsibilities (ule-019).',
    whatComesNext: 'Continue to Registration Errors and Their Downstream RCM Impact (ule-021).',
    prerequisites: ['ule-019'],
    previousLessonId: 'ule-019',
    nextLessonId: 'ule-021',
    explanations: {
      simple: {
        heading: 'Three Roles That Are Not Always the Same Person',
        body: 'Imagine a fictional child visits a clinic covered by Dad’s job insurance, and Mom handles the family bills. The child is the PATIENT, Dad is the SUBSCRIBER (policyholder), and Mom or Dad is listed as the GUARANTOR (responsible party for statements).',
      },
      beginner: {
        heading: 'Core Demographic & Coverage Fields',
        body: 'Every character matters when automated systems match patient records to payer enrollment databases.',
        keyPoints: [
          'Legal name (no nicknames), fictional DOB format (YYYY-MM-DD), current mailing address, phone/email.',
          'Guarantor: legally and financially responsible party receiving patient statements.',
          'Subscriber: primary policyholder + exact relationship to patient (Self, Spouse, Child, Other).',
          'Primary vs. Secondary Coverage: list active payer order clearly when a patient holds two plans.',
        ],
      },
      intermediate: {
        heading: 'Data Validation & Duplicate Prevention',
        body: 'Structured field rules catch missing digits, swapped month/day entries, dropped Member ID prefixes/suffixes, and transposed primary/secondary plans before a claim ever leaves the clinic.',
        keyPoints: [
          'Never place the Group Number inside the Member ID field.',
          'Keep hyphenated surnames consistent with official enrollment records.',
          'Never delete duplicate charts manually—flag them for Health Information Management (HIM) merge review.',
        ],
      },
      professional: {
        heading: 'Controlled Correction & Audit Trail Workflows',
        body: 'When a patient updates legal name, address, or payer coverage after a visit, update the profile with effective dates and retain a clear audit trail—never overwrite historical encounter coverage blindly.',
        operationalFocus: [
          'Re-run eligibility immediately whenever subscriber, DOB, or Member ID data is corrected.',
          'Confirm Privacy/PHI protections before disclosing account balances to non-guarantor callers.',
        ],
      },
      expert: {
        heading: 'Enterprise Data Integrity & Coordination of Benefits',
        body: 'Accurate Coordination of Benefits (COB) capture prevents duplicate billing, payer take-backs, and patient frustration across complex households with dual employer or Medicare/secondary plans.',
        strategicConsiderations: [
          'Standardize formatting rules across web portals, tablets, and front-desk workstations.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-20-roles',
        title: 'Patient vs. Subscriber vs. Guarantor Comparison',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule020-roles' },
          {
            type: 'warning-compliance',
            title: 'Fictional Data Training Notice',
            body: 'All examples in Global RCM Academy use 100% fictional names, dates of birth, and demo policy numbers. Never enter or share real Protected Health Information (PHI) in educational tools.',
            jurisdictionNote: 'United States HIPAA awareness',
          },
          { type: 'glossary-ref', termIds: ['term-patient-registration', 'term-guarantor', 'term-subscriber', 'term-member-id', 'term-phi'] },
          {
            type: 'related-links',
            items: [
              { label: 'Training Lab: Subscriber vs. Patient & Registration Quality', description: 'Practice distinguishing subscriber, patient, and guarantor roles.', to: '/training-lab/subscriber-vs-patient-registration-quality' },
            ],
          },
          {
            type: 'key-takeaways',
            items: [
              'Patient = receives care; Subscriber = holds policy; Guarantor = responsible for patient balances.',
              'Member IDs must be copied verbatim including prefixes and suffixes.',
              'Suspected duplicate records are escalated for formal HIM merge review—never deleted casually.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule020-roles',
        caption: 'Distinguishing Patient, Subscriber, and Guarantor (Fictional Example)',
        headers: ['Role', 'Definition', 'Fictional Family Scenario', 'Why Accuracy Matters'],
        rows: [
          ['Patient', 'Individual receiving healthcare services', 'Alex Sample (Age 9, Child)', 'Clinical record safety & claim patient fields'],
          ['Subscriber', 'Primary policyholder holding the insurance plan', 'Sam Sample (Parent — Policyholder)', 'Payer matches enrollment under subscriber details'],
          ['Guarantor', 'Financially responsible party for remaining balance', 'Sam Sample (Parent — Legal Guardian)', 'Ensures statements & notices go to the authorized party'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-patient-registration', 'term-guarantor', 'term-subscriber', 'term-member-id', 'term-phi'],
    terminologyHighlights: [
      { abbr: 'COB', term: 'Coordination of Benefits', note: 'Rules determining primary vs. secondary payer order when covered by two plans.' },
    ],
    relatedLessons: ['ule-019', 'ule-021', 'ule-022'],
    assessmentReferences: ['asmt-06-terminology-anatomy-access'],
    flashcards: [
      { id: 'fc-20-1', front: 'Who is the subscriber when a spouse is covered under their partner’s employer plan?', back: 'The employed partner holding the policy is the subscriber; the visiting partner is the dependent patient.', category: 'Registration Roles' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-20-1',
        prompt: 'What is the safest action when front-desk staff notice two possible charts for the same patient?',
        options: ['Delete the older chart immediately', 'Create a third clean chart', 'Stop and flag both charts for formal HIM duplicate-record review and merge', 'Alternate between both charts randomly'],
        correctIndex: 2,
        explanation: 'Only authorized HIM processes should merge duplicates so zero clinical or billing history is lost.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule020-1',
        title: 'HealthCare.gov & CMS Administrative Glossary Concepts',
        publisher: 'U.S. Centers for Medicare & Medicaid Services',
        url: 'https://www.healthcare.gov/glossary/',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Link-only glossary reference; pending human review.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers', 'Self-Pay'],
    governance: GOV_BATCH2,
  },
  {
    lessonId: 'ule-021',
    slug: 'registration-errors-downstream-rcm-impact',
    title: 'Registration Errors and Their Downstream RCM Impact',
    summary:
      'Traces how seemingly small registration mistakes—wrong payer, transposed DOB, subscriber mismatch, missing insurance, duplicate records, or wrong guarantor—cascade into rejections, denials, delays, and rework.',
    lessonType: 'case-study',
    taxonomy: {
      domainId: 'md-06',
      domainSlug: 'patient-registration-and-demographics',
      domainTitle: 'Patient Registration, Demographics and Insurance Verification',
      departmentGroup: 'Patient Access & Coverage',
      categoryId: 'cat-06-a',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 20,
    oneLineDefinition:
      'A single front-end registration error can silently pass check-in and later trigger claim rejections, payer denials, missed timely-filing windows, misdirected patient bills, and costly administrative rework.',
    learningObjectives: [
      'Connect six specific registration errors to their exact downstream RCM consequences.',
      'Differentiate preventable front-end rejections from later payer denials.',
      'Analyze a fictional intake-error case study and recommend the correct administrative fix.',
    ],
    whatYouShouldStudyFirst: 'Complete Patient Demographics, Insurance Information and Data Accuracy (ule-020).',
    whatComesNext: 'Start Domain 07 with Introduction to Insurance Eligibility Verification (ule-022).',
    prerequisites: ['ule-019', 'ule-020'],
    previousLessonId: 'ule-020',
    nextLessonId: 'ule-022',
    explanations: {
      simple: {
        heading: 'One Typo Today Becomes a Delayed Claim Next Month',
        body: 'Imagine mailing a letter with the wrong ZIP code: it leaves your desk fine, bounces back weeks later, and you have to redo everything. Front-desk typos act the exact same way in medical billing.',
      },
      beginner: {
        heading: 'Common Registration Defects & Effects',
        body: 'Most early-stage claim failures originate during intake—not during coding or payment posting.',
        keyPoints: [
          'Wrong DOB or misspelled legal name → eligibility lookup fails or payer rejects claim.',
          'Wrong payer plan selected → claim routed to wrong insurer; risks timely filing.',
          'Subscriber/relationship mismatch → payer cannot match member to policy.',
          'Missing insurance or wrong guarantor → incorrect patient bills and upset callers.',
        ],
      },
      intermediate: {
        heading: 'Rejection vs. Denial Cascades',
        body: 'Syntactic mismatches often stop quickly at the clearinghouse (rejection), while wrong plan IDs or inactive policies may reach the payer and return as formal denials weeks later—increasing Days in AR.',
        keyPoints: [
          'Duplicate records split payment history and may trigger duplicate-claim edits.',
          'Fixing errors at intake takes ~2 minutes; reworking a denied claim weeks later takes substantially longer.',
        ],
      },
      professional: {
        heading: 'Root-Cause Feedback Loops',
        body: 'When AR or rejection teams fix a demographic error on a single claim, they should also log the root cause so patient access updates its workflow and checks future visits.',
        operationalFocus: [
          'Correct the underlying patient profile—not only the one rejected claim line.',
          'Re-run eligibility after fixing subscriber, plan, or DOB fields before resubmission.',
        ],
      },
      expert: {
        heading: 'Financial Impact & Preventive Controls',
        body: 'Preventive front-end controls (dual-source ID verification, payer plan pick-list governance, automated pre-claim scrubbing) protect clean-claim rate, lower cost-to-collect, and protect patient satisfaction.',
        strategicConsiderations: [
          'Trend rejection/denial codes caused by registration defects separately from coding or authorization issues.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-21-impact',
        title: 'Error-to-Impact Matrix & Fictional Case Study',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule021-errors' },
          { type: 'worked-example', exampleId: 'ex-ule021-case' },
          { type: 'glossary-ref', termIds: ['term-rejection', 'term-denial', 'term-clean-claim', 'term-ar', 'term-guarantor'] },
          {
            type: 'key-takeaways',
            items: [
              'Small intake defects snowball into costly clearinghouse rejections, denials, and delayed AR.',
              'Always fix the source profile and re-verify eligibility before resubmitting a corrected claim.',
              'Systematic front-end QA costs a fraction of back-end denial rework.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-ule021-case',
        title: 'Fictional Case Study — Dependent Visit Registered as "Self"',
        scenarioLabel: '100% Fictional Administrative Scenario — US Outpatient Clinic',
        context: 'Fictional Patient Taylor Demo (spouse) attends a clinic visit covered under spouse Morgan Demo’s commercial plan. Intake accidentally enters Relationship = "Self" and selects a similarly named regional payer variant.',
        steps: [
          { label: 'Step 1 — Encounter & Claim', detail: 'Visit completes and claim submits automatically to the wrong payer variant with Relationship = "Self".' },
          { label: 'Step 2 — Rejection / Denial', detail: 'Claim returns unpaid because member cannot be located under the submitted subscriber combination.' },
          { label: 'Step 3 — Correct Administrative Response', detail: 'Billing reviews the scanned demo card, corrects payer selection, enters Morgan Demo as subscriber with Relationship = "Spouse", updates the master profile, re-verifies eligibility for the DOS, and resubmits cleanly (monitoring timely-filing limits).' },
          { label: 'Step 4 — Prevention', detail: 'Root-cause tag "Registration — Subscriber/Payer Mismatch" is shared in the weekly front-desk huddle.' },
        ],
        outcome: 'Master record is corrected permanently, future visits stay clean, and the claim is resubmitted accurately.',
        educationalNote: 'Fictional illustration only; actual payer timelines and appeal/correction rules vary.',
      },
    ],
    tables: [
      {
        id: 'tbl-ule021-errors',
        caption: 'Registration Error to Downstream RCM Impact',
        headers: ['Registration Error', 'Likely Downstream Symptom', 'Prevention Control'],
        rows: [
          ['Transposed DOB / Name typo', 'Eligibility failure or clearinghouse rejection', 'Character-by-character verification against ID & card'],
          ['Incorrect payer selected', 'Claim routed to wrong insurer; delayed payment', 'Verify exact payer ID on card back + plan type'],
          ['Subscriber mismatch', 'Member not found denial', 'Confirm policyholder vs. patient & relationship code'],
          ['Missing insurance info', 'Full bill sent to patient mistakenly', 'Confirm active coverage prior to checkout'],
          ['Duplicate patient records', 'Fragmented history / duplicate edits', 'Multi-identifier search & HIM merge escalation'],
          ['Wrong guarantor', 'Statement sent to wrong household member', 'Confirm financially responsible party explicitly'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-rejection', 'term-denial', 'term-clean-claim', 'term-ar', 'term-guarantor'],
    terminologyHighlights: [
      { abbr: 'DOS', term: 'Date of Service', note: 'Exact calendar date the healthcare service was delivered.' },
    ],
    relatedLessons: ['ule-019', 'ule-020', 'ule-022'],
    assessmentReferences: ['asmt-06-terminology-anatomy-access'],
    flashcards: [
      { id: 'fc-21-1', front: 'When correcting a registration-error rejection, why must you fix the master patient record too?', back: 'Otherwise every future visit and claim will repeat the exact same error.', category: 'Quality Control' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-21-1',
        prompt: 'What is the FIRST corrective step after discovering a claim failed due to a wrong Member ID and payer selection?',
        options: ['Write off the balance immediately', 'Verify the scanned insurance card, update the master profile accurately, and re-verify eligibility for the date of service', 'Send the entire charge to the patient', 'Resubmit the exact same claim unchanged'],
        correctIndex: 1,
        explanation: 'Confirming source data, fixing the profile, and re-checking eligibility ensures a clean resubmission.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule021-1',
        title: 'Global RCM Academy Registration Error Case Study',
        publisher: 'Global RCM Academy',
        classification: 'illustrative-example',
        jurisdiction: 'United States',
        notes: '100% fictional training case study.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH2,
  },

  // =========================================================================
  // DOMAIN md-07: ELIGIBILITY, BENEFITS & COVERAGE (ule-022..ule-024)
  // =========================================================================
  {
    lessonId: 'ule-022',
    slug: 'introduction-to-insurance-eligibility-verification',
    title: 'Introduction to Insurance Eligibility Verification',
    summary:
      'Clarifies what eligibility verification means, separates active eligibility from specific benefits, outlines required inputs, effective-date windows, response limits, and proper documentation.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-07',
      domainSlug: 'eligibility-benefits-financial-responsibility',
      domainTitle: 'Eligibility, Benefits, Coverage and Financial Responsibility',
      departmentGroup: 'Patient Access & Coverage',
      categoryId: 'cat-07-a',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'Eligibility verification confirms whether a patient’s health plan is active for the scheduled date of service and identifies the right plan—separate from checking specific service benefits or guaranteeing payment.',
    learningObjectives: [
      'Distinguish clearly between eligibility (active coverage status) and benefits (what services are covered & at what cost-share).',
      'List required data elements to run an accurate verification check.',
      'Explain why an active eligibility response never guarantees final claim payment.',
    ],
    whatYouShouldStudyFirst: 'Review In-Network vs Out-of-Network Coverage (ule-012) and Patient Demographics (ule-020).',
    whatComesNext: 'Continue to Understanding Benefits, Coverage and Patient Financial Responsibility (ule-023).',
    prerequisites: ['ule-010', 'ule-020'],
    previousLessonId: 'ule-021',
    nextLessonId: 'ule-023',
    explanations: {
      simple: {
        heading: 'Checking If the Library Card Is Active vs. Which Books You Can Borrow',
        body: 'Eligibility checks "Is the membership card active on visit day?" Benefits check "Is this specific service included, and what is the cost share?" Both checks matter—and neither guarantees a book is on the shelf!',
      },
      beginner: {
        heading: 'Core Inputs & Effective-Date Checks',
        body: 'Always verify against the scheduled DATE OF SERVICE—not merely whether the plan is active today.',
        keyPoints: [
          'Required inputs: Payer ID, Member ID, Patient/Subscriber legal name, DOB, relationship, rendering provider NPI, and Date of Service.',
          'Active vs. Inactive: compare Coverage Effective Date and Termination Date against the visit date.',
          'Eligibility responses confirm enrollment snapshot only—not final medical-necessity approval.',
        ],
      },
      intermediate: {
        heading: 'Documenting Verification Results Cleanly',
        body: 'Every verification leaves an auditable record inside the practice management system—channel used, date/time, reference number, active dates, plan type, and representative name if verified by phone.',
        keyPoints: [
          'Electronic 270/271 checks offer speed, yet sometimes miss carve-out plans or specific limitations.',
          'Retroactive terminations can occur when employers notify insurers after a visit date.',
        ],
      },
      professional: {
        heading: 'Limitations of Eligibility Responses',
        body: 'Payer disclaimers explicitly state that an eligibility/benefit quote is not a guarantee of payment. Final adjudication depends on medical necessity, timely filing, coding accuracy, COB, and plan status at processing time.',
        operationalFocus: [
          'Always record the payer reference/transaction ID and exact verification date.',
          'Check secondary/COB indicators if returned inside the electronic response.',
        ],
      },
      expert: {
        heading: 'Automated Pre-Service Eligibility Pipelines',
        body: 'High-volume US practices automate batch checks several days ahead plus day-of-service refresh, routing exceptions (inactive, name mismatch, pending term) directly to trained Patient Access queues.',
        strategicConsiderations: [
          'Measure exception-resolution SLA prior to appointment date rather than just raw check volume.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-22-compare',
        title: 'Eligibility vs. Benefits & Verification Essentials',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule022-elig-vs-ben' },
          { type: 'glossary-ref', termIds: ['term-eligibility', 'term-benefits-verification', 'term-coverage-effective-date', 'term-member-id', 'term-edi'] },
          {
            type: 'warning-compliance',
            title: 'United States-Specific Workflow & No Guarantee Rule',
            body: '270/271 electronic eligibility workflows apply to the US healthcare system. An active eligibility confirmation never guarantees claim payment.',
            jurisdictionNote: 'United States specific',
          },
          {
            type: 'related-links',
            items: [
              { label: 'Training Lab: Insurance Eligibility Verification Check', description: 'Practice evaluating a fictional eligibility response.', to: '/training-lab/insurance-eligibility-verification' },
            ],
          },
          {
            type: 'key-takeaways',
            items: [
              'Eligibility = active plan status for the DOS; Benefits = specific coverage, limits & cost-sharing.',
              'Always verify effective and termination dates against the exact Date of Service.',
              'Document every verification with timestamp, method, and payer reference number.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule022-elig-vs-ben',
        caption: 'Eligibility Verification vs. Benefits Verification',
        headers: ['Dimension', 'Eligibility Verification', 'Benefits Verification'],
        rows: [
          ['Core Question', 'Is the plan active for this patient & DOS?', 'What does the plan cover & what cost-share applies?'],
          ['Key Output', 'Active/Inactive status, effective/term dates, plan type', 'Copay, deductible, coinsurance, OOP max, limits, auth flags'],
          ['Guarantees Payment?', 'No', 'No — subject to adjudication & medical necessity'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-eligibility', 'term-benefits-verification', 'term-coverage-effective-date', 'term-member-id', 'term-edi'],
    terminologyHighlights: [
      { abbr: '270 / 271', term: 'EDI Eligibility Request / Response', note: 'Standard US electronic transaction pair for checking eligibility.' },
    ],
    relatedLessons: ['ule-020', 'ule-023', 'ule-024'],
    assessmentReferences: ['asmt-03-insurance-benefits', 'asmt-06-terminology-anatomy-access'],
    flashcards: [
      { id: 'fc-22-1', front: 'Does an "Active" eligibility response guarantee the payer will pay the claim?', back: 'No. Final payment still depends on covered benefits, network rules, authorization, medical necessity, and accurate claims.', category: 'Eligibility' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-22-1',
        prompt: 'Which date should coverage effective and termination dates ALWAYS be checked against?',
        options: ['Today’s date only', 'The patient’s scheduled or actual Date of Service', 'The clinic’s anniversary date', 'The first day of the calendar year only'],
        correctIndex: 1,
        explanation: 'Coverage must be active on the exact Date of Service to support the claim.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule022-1',
        title: 'HealthCare.gov Glossary & Coverage Terms',
        publisher: 'U.S. Centers for Medicare & Medicaid Services',
        url: 'https://www.healthcare.gov/glossary/',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Pending human review in Source Registry.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare', 'Medicaid', 'Medicare Advantage'],
    governance: GOV_BATCH2,
  },
  {
    lessonId: 'ule-023',
    slug: 'understanding-benefits-coverage-patient-responsibility',
    title: 'Understanding Benefits, Coverage and Patient Financial Responsibility',
    summary:
      'Explains covered vs. non-covered services, benefit limitations, network effects, cost-sharing mechanics, and why pre-service estimates differ from final adjudicated patient responsibility.',
    lessonType: 'calculation',
    taxonomy: {
      domainId: 'md-07',
      domainSlug: 'eligibility-benefits-financial-responsibility',
      domainTitle: 'Eligibility, Benefits, Coverage and Financial Responsibility',
      departmentGroup: 'Patient Access & Coverage',
      categoryId: 'cat-07-b',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 22,
    oneLineDefinition:
      'Benefits verification examines covered/non-covered status, visit limits, network tier, and cost-sharing to form a pre-service estimate—never identical to final adjudicated patient responsibility until the claim processes.',
    learningObjectives: [
      'Differentiate covered services, non-covered services, and benefit limitations.',
      'Calculate an illustrative patient responsibility estimate using fictional inputs.',
      'Explain clearly why pre-service estimates can differ from final EOB/ERA balances.',
    ],
    whatYouShouldStudyFirst: 'Review Premiums, Deductibles, Copays, Coinsurance and OOP Max (ule-011) and Eligibility Verification (ule-022).',
    whatComesNext: 'Complete Domain 07 with Eligibility Verification Workflow, Common Issues and Escalation (ule-024).',
    prerequisites: ['ule-011', 'ule-022'],
    previousLessonId: 'ule-022',
    nextLessonId: 'ule-024',
    explanations: {
      simple: {
        heading: 'An Estimate Is a Weather Forecast, Not the Final Receipt',
        body: 'Before a visit, staff check your plan’s published benefits to give you a helpful forecast of what you might owe. Only after the insurance company reviews the finished claim do we know the exact final amount.',
      },
      beginner: {
        heading: 'Checking Beyond Yes/No Coverage',
        body: 'Knowing a service is "covered" is only step one—teams check every rule affecting the patient’s share.',
        keyPoints: [
          'Covered vs. Non-Covered: excluded services generally receive $0 payer contribution.',
          'Benefit Limitations: annual visit caps, frequency limits, or dollar maximums.',
          'Cost-Sharing: copayment, deductible remaining, coinsurance %, and annual out-of-pocket maximum.',
          'Network Tier: in-network vs. out-of-network benefits differ dramatically.',
        ],
      },
      intermediate: {
        heading: 'Estimated vs. Final Adjudicated Responsibility',
        body: 'Pending claims still in transit can lower remaining deductible before this visit processes, or clinical findings during the visit may add/change services—explaining why actual EOB balances can shift from pre-service estimates.',
        keyPoints: [
          'Apply deductible remaining first, then coinsurance on the remaining allowed amount.',
          'Cap in-network covered cost-sharing at the member’s remaining OOP maximum.',
        ],
      },
      professional: {
        heading: 'Transparent, Non-Promising Financial Counseling',
        body: 'Financial counselors state clearly that estimates are informational projections based on current payer data, never binding coverage guarantees or final bills.',
        operationalFocus: [
          'Document written communication notes when sharing pre-service estimates.',
          'Escalate potential non-covered elective services for applicable advance-notice review.',
        ],
      },
      expert: {
        heading: 'Accumulator Lag & Estimate Accuracy Governance',
        body: 'Enterprise estimation engines pull real-time 271 accumulators, payer contract schedules, and historical visit bundles while transparently displaying confidence caveats around pending claims.',
        strategicConsiderations: [
          'Track estimate-to-final variance to improve pre-service counseling clarity and reduce patient billing disputes.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-23-math',
        title: 'Coverage Categories & Illustrative Patient Responsibility Formula',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule023-coverage' },
          { type: 'formula', formulaId: 'frm-ule023-est' },
          {
            type: 'warning-compliance',
            title: 'Fictional Figures & No Guarantee Disclaimer',
            body: 'All amounts below are purely fictional training illustrations—not real payer reimbursement rates, plan terms, or guaranteed patient bills.',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-covered-service', 'term-non-covered-service', 'term-benefit-limitation', 'term-patient-responsibility', 'term-eob'] },
          {
            type: 'related-links',
            items: [
              { label: 'Training Lab: Benefits Verification & Estimate Check', description: 'Practice calculating fictional patient estimates.', to: '/training-lab/benefits-verification-patient-estimate' },
            ],
          },
          {
            type: 'key-takeaways',
            items: [
              '"Covered" does not mean $0 patient cost—deductibles, copays, coinsurance, and limits still apply.',
              'Pre-service estimates are projections; final patient responsibility appears only after adjudication.',
              'Communicate financial expectations honestly without guaranteeing coverage.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule023-coverage',
        caption: 'Covered vs. Non-Covered vs. Limited Benefits',
        headers: ['Category', 'General Meaning', 'Typical Verification Check'],
        rows: [
          ['Covered Service', 'Included under plan benefit terms', 'Confirm network, cost-share & authorization'],
          ['Non-Covered Service', 'Explicitly excluded by the plan', 'Flag for advance notice / financial counseling'],
          ['Benefit Limitation', 'Covered only up to cap/frequency/condition', 'Check remaining annual count & reset date'],
        ],
      },
    ],
    diagrams: [],
    formulas: [
      {
        id: 'frm-ule023-est',
        title: 'Illustrative Pre-Service Estimate Calculation (Capped at Remaining OOP Max)',
        expression: 'Estimated Responsibility = min(Remaining Deductible Applied + ((Allowed − Deductible Applied) × Coinsurance %), Remaining OOP Max)',
        variables: [
          { symbol: 'Allowed', label: 'Illustrative Allowed', description: 'Hypothetical contracted in-network rate.' },
          { symbol: 'Deductible Applied', label: 'Remaining Deductible', description: 'Unmet deductible applied up to Allowed.' },
          { symbol: 'Coinsurance %', label: 'Patient Share %', description: 'Percentage after deductible.' },
          { symbol: 'Remaining OOP Max', label: 'Annual Cap Left', description: 'Remaining in-network out-of-pocket limit.' },
        ],
        workedExample: {
          label: 'Fictional Outpatient Visit with OOP Cap Check',
          inputs: [
            { label: 'Illustrative Allowed Amount', value: '$600' },
            { label: 'Remaining Deductible', value: '$200' },
            { label: 'Patient Coinsurance', value: '20%' },
            { label: 'Remaining OOP Max', value: '$250' },
          ],
          calculationSteps: [
            'Apply $200 remaining deductible → $400 remains.',
            'Coinsurance: $400 × 20% = $80.',
            'Uncapped subtotal = $200 + $80 = $280.',
            'Apply remaining OOP Max cap ($250): patient pays $250 (capped; $30 shifts to payer).',
          ],
          result: '$250 Estimated Patient Responsibility (vs. $280 uncapped)',
          interpretation: 'Checking remaining out-of-pocket maximum prevents over-estimating patient responsibility.',
        },
        disclaimer: '100% fictional training math; real adjudicated amounts vary by active plan rules and claims in flight.',
      },
    ],
    glossaryReferences: ['term-covered-service', 'term-non-covered-service', 'term-benefit-limitation', 'term-patient-responsibility', 'term-eob'],
    terminologyHighlights: [
      { abbr: 'EOB', term: 'Explanation of Benefits', note: 'Post-adjudication summary showing final allowed, paid, and patient responsibility.' },
    ],
    relatedLessons: ['ule-011', 'ule-022', 'ule-024'],
    assessmentReferences: ['asmt-03-insurance-benefits', 'asmt-06-terminology-anatomy-access'],
    flashcards: [
      { id: 'fc-23-1', front: 'Why can a final patient bill differ from a pre-service estimate?', back: 'Pending claims can shift accumulators, clinical services can change during the visit, and final adjudication applies exact plan rules.', category: 'Benefits' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-23-1',
        prompt: 'A fictional calculation gives $280 uncapped patient share, but the member has only $250 remaining until hitting their in-network OOP maximum. What is the estimated covered share?',
        options: ['$280', '$250', '$30', '$530'],
        correctIndex: 1,
        explanation: 'Covered in-network cost-sharing stops at the remaining out-of-pocket maximum ($250).',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule023-1',
        title: 'HealthCare.gov Cost-Sharing Glossary',
        publisher: 'U.S. Centers for Medicare & Medicaid Services',
        url: 'https://www.healthcare.gov/glossary/',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Pending human Source Registry review.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare', 'Medicare Advantage'],
    governance: GOV_BATCH2,
  },
  {
    lessonId: 'ule-024',
    slug: 'eligibility-verification-workflow-issues-escalation',
    title: 'Eligibility Verification Workflow, Common Issues and Escalation',
    summary:
      'Brings pre-appointment verification, day-of-service refresh, common discrepancies, conflicting payer responses, missing benefits, escalation steps, reverification, and compliant patient communication together in a fictional scenario.',
    lessonType: 'case-study',
    taxonomy: {
      domainId: 'md-07',
      domainSlug: 'eligibility-benefits-financial-responsibility',
      domainTitle: 'Eligibility, Benefits, Coverage and Financial Responsibility',
      departmentGroup: 'Patient Access & Coverage',
      categoryId: 'cat-07-a',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 21,
    oneLineDefinition:
      'Resolving eligibility discrepancies means documenting exact conflicting responses, re-verifying against updated member cards, escalating unresolved benefit gaps before service, and communicating neutrally without promising coverage.',
    learningObjectives: [
      'Execute pre-appointment and day-of-service verification workflows reliably.',
      'Diagnose and escalate inactive coverage, member mismatches, missing benefits, and conflicting payer responses.',
      'Communicate verification issues to patients professionally without making unsupported coverage promises.',
    ],
    whatYouShouldStudyFirst: 'Complete Introduction to Eligibility Verification (ule-022) and Understanding Benefits (ule-023).',
    whatComesNext: 'Practice end-to-end inside the new Eligibility Discrepancy & Escalation Training Lab simulation.',
    prerequisites: ['ule-022', 'ule-023'],
    previousLessonId: 'ule-023',
    nextLessonId: 'ule-025',
    explanations: {
      simple: {
        heading: 'When Two Systems Disagree, Never Pick Your Favorite Answer',
        body: 'If a patient’s card says "Active" but the computer says "Inactive", do not just guess one. Check the details carefully, ask the payer for clarification, write down what you found, and explain the situation calmly to the patient.',
      },
      beginner: {
        heading: 'Common Discrepancies You Will Meet',
        body: 'Real-world verification queues mostly handle exceptions rather than routine green-light checks.',
        keyPoints: [
          'Inactive/Terminated coverage on the scheduled Date of Service.',
          'Member ID, DOB, or subscriber mismatch returning "Subscriber Not Found".',
          'Conflicting responses between electronic 271 file and payer portal/phone rep.',
          'Missing benefit lines (e.g., specialty benefit not returned electronically).',
        ],
      },
      intermediate: {
        heading: 'Structured Escalation & Reverification Timing',
        body: 'Pre-appointment checks (typically several days ahead) give time to contact patients or payers calmly before check-in day; re-verify whenever plans reset, cards change, or prior checks hit policy age limits.',
        keyPoints: [
          'Save screenshots/reference IDs for BOTH conflicting responses.',
          'Escalate unresolved conflicts to Patient Access Lead or Payer Contracting/Benefits Team.',
          'Never mark an unresolved account "Verified — Ready" just to clear a workqueue.',
        ],
      },
      professional: {
        heading: 'Compliant Patient Communication Scripts',
        body: 'Speak factually, empathetically, and transparently—never promise "your insurance will pay" or advise delaying medically urgent care.',
        operationalFocus: [
          'Share exactly what was returned ("Our check today shows inactive as of...") and ask for any updated card.',
          'Offer clinic financial-counseling options neutrally when coverage remains unconfirmed.',
        ],
      },
      expert: {
        heading: 'Closed-Loop Exception Management',
        body: 'Top RCM leaders track payer response quality gaps, automate escalation tickets with full audit attachments, and coordinate pre-service financial clearance without delaying emergency care.',
        strategicConsiderations: [
          'Tag recurring portal-vs-271 discrepancies by payer to escalate systemic interface issues.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-24-scenario',
        title: 'Escalation Matrix & Fictional Discrepancy Scenario',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule024-issues' },
          { type: 'worked-example', exampleId: 'ex-ule024-conflict' },
          { type: 'glossary-ref', termIds: ['term-eligibility', 'term-benefits-verification', 'term-benefit-limitation', 'term-coverage-effective-date', 'term-member-id'] },
          {
            type: 'related-links',
            items: [
              { label: 'Training Lab: Eligibility Discrepancy & Escalation', description: 'Resolve conflicting fictional payer responses step by step.', to: '/training-lab/eligibility-discrepancy-escalation' },
            ],
          },
          {
            type: 'key-takeaways',
            items: [
              'Pre-appointment checks create time to resolve exceptions before the patient arrives.',
              'Conflicting payer responses require documentation of BOTH sources and formal escalation.',
              'Communicate neutrally with patients—never make unsupported coverage guarantees.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-ule024-conflict',
        title: 'Fictional Workflow Scenario — Conflicting Electronic vs. Portal Status',
        scenarioLabel: '100% Fictional Pre-Service Scenario — US Specialty Clinic',
        context: 'Three days before a fictional outpatient consultation, the automated 271 response reports "Inactive Coverage", while the clinic’s payer portal shows "Active — Specialist Copay Pending Manual Review".',
        steps: [
          { label: 'Step 1 — Pause & Compare', detail: 'Check exact Member ID, subscriber DOB, and Date of Service on both queries to rule out typo mismatches.' },
          { label: 'Step 2 — Document Both Sources', detail: 'Attach both timestamps, response messages, and query reference numbers inside the encounter note.' },
          { label: 'Step 3 — Contact & Re-Verify', detail: 'Call payer provider line (fictional) to clarify effective status and missing specialist benefit limitation; record rep name and call reference.' },
          { label: 'Step 4 — Escalate / Communicate', detail: 'If conflict remains unresolved, route to Patient Access Lead AND contact patient politely requesting any updated card—without promising coverage.' },
        ],
        outcome: 'Clear audit trail protects clinic compliance, patient receives transparent expectations, and issue resolves prior to DOS.',
        educationalNote: 'Fictional workflow example only; no real payer or patient records used.',
      },
    ],
    tables: [
      {
        id: 'tbl-ule024-issues',
        caption: 'Common Eligibility Discrepancies & Recommended Action',
        headers: ['Issue', 'First Check', 'Escalation / Communication Path'],
        rows: [
          ['Inactive coverage', 'Confirm DOS vs. effective/term dates & check for new card', 'Request updated plan card; explain neutrally'],
          ['Subscriber not found', 'Verify name spelling, DOB, Member ID prefix/suffix & relationship', 'Re-run after fixing; do not guess IDs'],
          ['Conflicting responses', 'Rule out query mismatch; save BOTH reference IDs', 'Call payer & escalate unresolved discrepancy to Lead'],
          ['Missing benefit detail', 'Verify carve-out vendor (e.g., imaging/behavioral) or call payer', 'Log pending manual verification before estimating'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-eligibility', 'term-benefits-verification', 'term-benefit-limitation', 'term-coverage-effective-date', 'term-member-id'],
    terminologyHighlights: [
      { abbr: 'SLA', term: 'Service Level Agreement', note: 'Target turnaround time to clear pending verification exceptions.' },
    ],
    relatedLessons: ['ule-022', 'ule-023', 'ule-021'],
    assessmentReferences: ['asmt-03-insurance-benefits', 'asmt-06-terminology-anatomy-access'],
    flashcards: [
      { id: 'fc-24-1', front: 'What should you do if an electronic 271 check says "Inactive" and the payer portal says "Active"?', back: 'Verify inputs match, document BOTH responses with reference IDs, contact the payer or escalate to a lead, and never guess or promise coverage.', category: 'Escalation' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-24-1',
        prompt: 'Which patient-facing statement is MOST compliant when benefit details could not be confirmed before a visit?',
        options: ['"Don’t worry, insurance always pays this 100%."', '"Our check today could not confirm your specific benefit yet; we will update you once verified and you can also contact your plan directly."', '"You definitely have zero coverage anywhere."', '"We changed your diagnosis so it should be free."'],
        correctIndex: 1,
        explanation: 'Transparent, factual language informs the patient without making false coverage guarantees or improper clinical changes.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule024-1',
        title: 'Global RCM Academy Eligibility Escalation Scenario',
        publisher: 'Global RCM Academy',
        classification: 'illustrative-example',
        jurisdiction: 'United States',
        notes: 'Fictional training workflow; pending review.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare', 'Medicaid', 'Medicare Advantage'],
    governance: GOV_BATCH2,
  },
];
