import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH3 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending Certified Coding Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-23',
  nextReview: '2027-06-23',
  changeNote: 'Authored in Curriculum Batch 3 (Prompt 13). Conceptual overview; zero fabricated codes or payer coverage policies.',
  reviewChecklistComplete: true,
};

/**
 * Curriculum Batch 3 — Part B:
 * - md-11: HCPCS Level II (ule-033..ule-034, United States)
 * - md-12: Modifiers & Medical Necessity (ule-035..ule-036, United States)
 * - md-13: Clinical Documentation & CDI (ule-037..ule-039, Global)
 */
export const LESSONS_BATCH3_HCPCS_MODIFIERS_CDI: UniversalLessonRecord[] = [
  // =========================================================================
  // DOMAIN md-11: HCPCS LEVEL II (ule-033..ule-034) — United States
  // =========================================================================
  {
    lessonId: 'ule-033',
    slug: 'introduction-to-hcpcs-level-ii',
    title: 'Introduction to HCPCS Level II',
    summary:
      'Explains the purpose of HCPCS Level II, how it complements CPT, conceptual supply/equipment/service categories, CMS maintenance, and annual/quarterly update cycles.',
    lessonType: 'coding-system',
    taxonomy: {
      domainId: 'md-11',
      domainSlug: 'hcpcs-level-ii-coding',
      domainTitle: 'HCPCS Level II Coding',
      departmentGroup: 'Coding & Documentation',
      categoryId: 'cat-11-a',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'HCPCS Level II is the CMS-maintained US code set complementing CPT by identifying medical supplies, durable medical equipment (DME), certain injected medications, and select non-physician services.',
    learningObjectives: [
      'Explain why HCPCS Level II exists alongside CPT in US healthcare billing.',
      'Summarize broad conceptual item/service categories covered by HCPCS Level II.',
      'Recognize CMS as the official maintainer and understand annual/quarterly update cycles.',
    ],
    whatYouShouldStudyFirst: 'Review CPT Code Organization and Selection Principles (ule-032).',
    whatComesNext: 'Continue to HCPCS Level II Documentation and Billing Workflow (ule-034).',
    prerequisites: ['ule-026', 'ule-031'],
    previousLessonId: 'ule-032',
    nextLessonId: 'ule-034',
    explanations: {
      simple: {
        heading: 'Covering the Items & Supplies Around Care',
        body: 'When a patient gets care, CPT describes what the doctor DID—while HCPCS Level II covers many extra ITEMS needed, like wheelchairs, braces, certain clinic-administered drugs, or ambulance transport.',
      },
      beginner: {
        heading: 'How HCPCS Level II Complements CPT',
        body: 'HCPCS Level II fills gaps outside standard professional procedure codes—keeping claims descriptive and consistent.',
        keyPoints: [
          'Covers supplies, durable medical equipment (DME), prosthetics/orthotics, and select non-physician items.',
          'Includes select drugs/biologics administered in clinical settings.',
          'Maintained publicly by CMS with updates released on annual and quarterly schedules.',
        ],
      },
      intermediate: {
        heading: 'Payer Variation & Non-Universal Acceptance',
        body: 'While Medicare establishes HCPCS Level II maintenance, commercial and Medicaid plans adopt or customize coverage requirements differently—making active payer verification essential.',
        keyPoints: [
          'Always verify current CMS effective dates and payer-specific acceptance rules.',
          'Never invent or assume an item is payable simply because a HCPCS code exists.',
        ],
      },
      professional: {
        heading: 'Official Files & Update Discipline',
        body: 'Because new items enter practice frequently, quarterly CMS releases matter—keeping supply catalogs synchronized with current effective dates prevents outdated-code denials.',
        operationalFocus: [
          'Reference official CMS HCPCS Level II downloads rather than copied spreadsheets.',
          'Check separately whether an item is bundled inside the base visit or reportable separately.',
        ],
      },
      expert: {
        heading: 'Supply-Chain to Charge-Master Integration',
        body: 'Health systems connect materials-management catalogs, pharmacy charge masters, and coding governance so supply/drug units match documented administration accurately across quarterly cycles.',
        strategicConsiderations: [
          'Schedule quarterly review checkpoints across DME, infusion, and clinic supply teams.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-33-compare',
        title: 'CPT vs. HCPCS Level II (Conceptual Comparison)',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule033-compare' },
          {
            type: 'warning-compliance',
            title: 'No Fabricated Codes or Coverage Policies',
            body: 'No specific HCPCS codes or coverage determinations are invented here. Verify active codes and quarterly effective dates directly via CMS.',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-hcpcs', 'term-cpt', 'term-code-set'] },
          {
            type: 'key-takeaways',
            items: [
              'HCPCS Level II complements CPT by identifying supplies, DME, select drugs, and non-physician services.',
              'CMS maintains HCPCS Level II on annual and quarterly update cycles.',
              'Code existence never guarantees payer reimbursement or coverage.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule033-compare',
        caption: 'Conceptual Relationship: CPT vs. HCPCS Level II',
        headers: ['Aspect', 'CPT (Level I)', 'HCPCS Level II'],
        rows: [
          ['Primary Focus', 'Professional procedures & services', 'Supplies, DME, select drugs & non-physician items'],
          ['Maintainer', 'AMA (proprietary / licensed)', 'CMS (US federal agency)'],
          ['Update Cycle', 'Annual cycle', 'Annual + quarterly CMS updates'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-hcpcs', 'term-cpt', 'term-code-set'],
    terminologyHighlights: [
      { abbr: 'DME', term: 'Durable Medical Equipment', note: 'Reusable medical equipment (e.g., walkers, wheelchairs) ordered for home use.' },
    ],
    relatedLessons: ['ule-031', 'ule-034'],
    assessmentReferences: ['asmt-07-coding-modifiers-cdi'],
    flashcards: [
      { id: 'fc-33-1', front: 'Which US federal agency maintains HCPCS Level II updates?', back: 'CMS (Centers for Medicare & Medicaid Services), updating annually and quarterly.', category: 'HCPCS Level II' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-33-1',
        prompt: 'Which item category is MOST classically associated with HCPCS Level II rather than CPT alone?',
        options: ['Durable medical equipment and select clinic supplies', 'Patient mailing address', 'Clearinghouse acknowledgment numbers', 'Employer premium schedules'],
        correctIndex: 0,
        explanation: 'HCPCS Level II identifies supplies, DME, select drugs, and certain non-physician services.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule033-1',
        title: 'CMS HCPCS Level II Official Portal',
        publisher: 'Centers for Medicare & Medicaid Services',
        url: 'https://www.cms.gov/medicare/coding-billing/healthcare-common-procedure-system',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Link-only reference; pending human Source Registry review.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['Medicare', 'Medicaid', 'Commercial'],
    governance: GOV_BATCH3,
  },
  {
    lessonId: 'ule-034',
    slug: 'hcpcs-level-ii-documentation-billing-workflow',
    title: 'HCPCS Level II Documentation and Billing Workflow',
    summary:
      'Covers identifying documented items/services, separating supplies from professional procedures, verifying payer-specific requirements, supporting medical necessity, and completing QA checks.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-11',
      domainSlug: 'hcpcs-level-ii-coding',
      domainTitle: 'HCPCS Level II Coding',
      departmentGroup: 'Coding & Documentation',
      categoryId: 'cat-11-a',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Compliant HCPCS Level II billing verifies that each supply or item is explicitly documented, distinct from the base procedure, matched to active CMS/payer rules, and backed by medical-necessity records.',
    learningObjectives: [
      'Separate a separately documented supply/item from a professional procedure.',
      'Check documentation, units, and payer-specific requirements before claim release.',
      'Apply QA review confirming active status and medical-necessity linkage.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to HCPCS Level II (ule-033).',
    whatComesNext: 'Start Domain 12 with Introduction to Medical Coding Modifiers (ule-035).',
    prerequisites: ['ule-033'],
    previousLessonId: 'ule-033',
    nextLessonId: 'ule-035',
    explanations: {
      simple: {
        heading: 'Count Only What Was Documented and Check If It Is Separate',
        body: 'Imagine receiving a haircut: shampoo might be included in the haircut price, whereas taking home a bottle of shampoo is billed separately. In medical billing, teams verify whether a supply is included in the visit or separately reportable—and check the exact documented amount.',
      },
      beginner: {
        heading: 'Key Workflow Checkpoints',
        body: 'Supply/item billing requires exact proof from the clinical record before selecting any code.',
        keyPoints: [
          'Verify the signed order, exact item description, and quantity/units given.',
          'Distinguish the item (supply/drug/DME) from the clinician’s service performing/administering it.',
          'Confirm active CMS effective date and specific payer billing requirements.',
        ],
      },
      intermediate: {
        heading: 'Supporting Documentation & Payer Rules',
        body: 'Some payers bundle routine supplies inside the primary service or require specific attachments, modifiers, or prior authorizations for durable equipment and high-cost items.',
        keyPoints: [
          'Never fabricate missing quantity/unit details or assume default units.',
          'Link documented diagnoses supporting medical necessity conceptually.',
        ],
      },
      professional: {
        heading: 'Preventing Unit & Bundling Errors',
        body: 'Unit-calculation mismatches, discontinued quarterly codes, and billing routinely bundled supplies drive frequent outpatient and DME denials.',
        operationalFocus: [
          'Reconcile documented quantity/wastage notes per official payer policy before claim drop.',
          'Verify active quarterly update status on every supply/drug order.',
        ],
      },
      expert: {
        heading: 'Charge-Master & Documentation Alignment',
        body: 'High-performing supply and infusion programs embed structured order prompts capturing required details upfront—lowering retrospective coding holds and post-payment recoupments.',
        strategicConsiderations: [
          'Audit high-dollar supply/drug claims routinely for documentation-to-unit accuracy.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-34-workflow',
        title: 'Supply / Item Documentation Review Steps',
        blocks: [
          {
            type: 'numbered-workflow',
            title: 'Conceptual HCPCS Level II Billing Workflow',
            steps: [
              { stepNumber: '1', title: 'Identify Documented Item', owner: 'Coder / Access', description: 'Verify signed order, item description, date provided, and quantity/units.' },
              { stepNumber: '2', title: 'Separate Item from Procedure', owner: 'Coder', description: 'Confirm whether item is distinct or routinely included in the base service.' },
              { stepNumber: '3', title: 'Lookup & Date Check', owner: 'Coder', description: 'Confirm active status against official CMS release and payer-specific rules.' },
              { stepNumber: '4', title: 'Check Medical Necessity Support', owner: 'Coder / QA', description: 'Verify documented clinical indication supports the ordered item/service.' },
              { stepNumber: '5', title: 'QA & Billing Release', owner: 'QA → Billing', description: 'Confirm unit accuracy and required documentation before claim submission.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-hcpcs', 'term-medical-necessity', 'term-clinical-documentation', 'term-coding-audit'] },
          {
            type: 'key-takeaways',
            items: [
              'Always verify exact item, order, and units inside signed documentation.',
              'Separate routine bundled supplies from distinct reportable items per official policy.',
              'Check quarterly CMS updates and payer-specific requirements before submission.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-hcpcs', 'term-medical-necessity', 'term-clinical-documentation', 'term-coding-audit'],
    terminologyHighlights: [
      { abbr: 'Units', term: 'Reportable Quantity', note: 'Count verified against signed documentation and official code description.' },
    ],
    relatedLessons: ['ule-033', 'ule-035', 'ule-036'],
    assessmentReferences: ['asmt-07-coding-modifiers-cdi'],
    flashcards: [
      { id: 'fc-34-1', front: 'Before billing a clinic supply separately, what must always be checked?', back: 'Whether it is explicitly documented, distinct from the base procedure (not bundled), active for the DOS, and supported by payer policy.', category: 'HCPCS Workflow' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-34-1',
        prompt: 'What is the safest step if a chart documents an item was provided but omits the quantity needed for billing?',
        options: ['Guess 1 unit', 'Put the maximum allowed units', 'Pause and obtain formal clarification from the authorized clinician/record', 'Skip reviewing the payer rule'],
        correctIndex: 2,
        explanation: 'Never fabricate missing unit/quantity details; verify or escalate before billing.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule034-1',
        title: 'CMS HCPCS Level II Portal',
        publisher: 'Centers for Medicare & Medicaid Services',
        url: 'https://www.cms.gov/medicare/coding-billing/healthcare-common-procedure-system',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Conceptual workflow; pending human Source Registry review.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['Medicare', 'Medicaid', 'Commercial'],
    governance: GOV_BATCH3,
  },

  // =========================================================================
  // DOMAIN md-12: MODIFIERS & MEDICAL NECESSITY (ule-035..ule-036) — US
  // =========================================================================
  {
    lessonId: 'ule-035',
    slug: 'introduction-to-medical-coding-modifiers',
    title: 'Introduction to Medical Coding Modifiers',
    summary:
      'Explains why modifiers exist, how they add context without changing a base code’s definition, documentation support rules, selection responsibilities, common error categories, and claim impact.',
    lessonType: 'coding-system',
    taxonomy: {
      domainId: 'md-12',
      domainSlug: 'modifiers-medical-necessity-relationships',
      domainTitle: 'Modifiers, Medical Necessity and Code Relationships',
      departmentGroup: 'Coding & Documentation',
      categoryId: 'cat-12-a',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'A modifier is a two-character appendage providing extra documented context about how a service was performed or altered—never altering the base code meaning and never used just to force payment.',
    learningObjectives: [
      'Explain why modifiers provide necessary context alongside CPT or HCPCS Level II codes.',
      'Clarify that every modifier must be backed by explicit signed clinical documentation.',
      'Identify common modifier error categories affecting claim processing.',
    ],
    whatYouShouldStudyFirst: 'Review CPT Code Organization (ule-032) and HCPCS Level II Workflow (ule-034).',
    whatComesNext: 'Continue to Medical Necessity in Healthcare Billing (ule-036).',
    prerequisites: ['ule-031', 'ule-033'],
    previousLessonId: 'ule-034',
    nextLessonId: 'ule-036',
    explanations: {
      simple: {
        heading: 'A Two-Character Clarification Note on a Service Code',
        body: 'Imagine writing "Haircut" on a receipt and adding a tiny note "(Left side trim only)" or "(Distinct extra visit)." A modifier explains special verified circumstances without rewriting the main service name.',
      },
      beginner: {
        heading: 'Why Modifiers Exist',
        body: 'Base codes cannot cover every real-world variation—modifiers add crisp extra detail when documented.',
        keyPoints: [
          'Two-character appendages (alphabetic, numeric, or alphanumeric depending on system).',
          'Explain context such as distinct/separate service, reduced/altered service, or anatomical side.',
          'Never append a modifier simply to bypass an edit or get a claim paid.',
        ],
      },
      intermediate: {
        heading: 'Common Modifier Error Categories',
        body: 'Misunderstood modifiers are a top source of denials and post-payment compliance reviews.',
        keyPoints: [
          'Missing modifier: claim denies when required context was documented but omitted.',
          'Unsupported modifier: added without clear evidence inside the signed chart note.',
          'Inappropriate sequence/pairing: conflicting modifiers or wrong payer format.',
        ],
      },
      professional: {
        heading: 'Selection Responsibility & Audit Protection',
        body: 'Modifiers belong under qualified coding review—never auto-appended casually by billers just to clear clearinghouse rejections without confirming documentation supports the circumstance.',
        operationalFocus: [
          'Verify official CPT/HCPCS manual and current payer guidance before appending any modifier.',
          'Retain documentation clearly justifying the distinct/modified circumstance for audit defense.',
        ],
      },
      expert: {
        heading: 'Payer Edit Monitoring & Compliance Risk',
        body: 'Unusually high modifier utilization rates attract payer pre-payment and post-payment audits—making documentation-first modifier governance critical.',
        strategicConsiderations: [
          'Monitor modifier frequency anomalies by provider/specialty as a proactive compliance metric.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-35-errors',
        title: 'Common Modifier-Related Error Categories',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule035-errors' },
          { type: 'glossary-ref', termIds: ['term-modifier', 'term-cpt', 'term-hcpcs', 'term-coding-audit'] },
          {
            type: 'warning-compliance',
            title: 'No Unverified Modifier Rules or Forced Edits',
            body: 'Never append a modifier solely to bypass an automated edit or obtain payment. Always consult official licensed CPT/CMS manuals and active payer policy.',
            jurisdictionNote: 'United States specific',
          },
          {
            type: 'key-takeaways',
            items: [
              'Modifiers add documented context without changing the underlying base code definition.',
              'Every modifier requires explicit evidence in the signed clinical record.',
              'Billers should escalate missing/conflicting modifier edits to qualified coding review rather than guessing.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule035-errors',
        caption: 'Common Modifier Error Categories in Claim Processing',
        headers: ['Error Category', 'What Happened', 'Operational Consequence'],
        rows: [
          ['Missing Modifier', 'Qualifying circumstance documented but omitted on claim', 'Preventable denial or edit hold'],
          ['Unsupported Modifier', 'Modifier added without backing documentation', 'Compliance exposure & recoupment risk'],
          ['Improper Use / Override', 'Applied solely to bypass bundling edit', 'High audit risk & non-compliant billing'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-modifier', 'term-cpt', 'term-hcpcs', 'term-coding-audit'],
    terminologyHighlights: [
      { abbr: 'NCCI', term: 'National Correct Coding Initiative', note: 'CMS editing framework promoting correct code pairing & modifier awareness.' },
    ],
    relatedLessons: ['ule-032', 'ule-034', 'ule-036'],
    assessmentReferences: ['asmt-07-coding-modifiers-cdi'],
    flashcards: [
      { id: 'fc-35-1', front: 'Is it compliant to add a modifier simply to make a denied claim bypass a payer edit?', back: 'No. Modifiers may only be appended when signed documentation explicitly proves the qualifying circumstance.', category: 'Modifiers' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-35-1',
        prompt: 'What is the core purpose of a medical coding modifier?',
        options: ['To replace the diagnosis code completely', 'To provide additional documented context about how a service was performed without changing the base code meaning', 'To increase fees automatically', 'To identify the patient’s mailing ZIP'],
        correctIndex: 1,
        explanation: 'Modifiers clarify special verified circumstances while keeping the core code definition intact.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule035-1',
        title: 'CMS Coding & Billing Resource Portal',
        publisher: 'Centers for Medicare & Medicaid Services',
        url: 'https://www.cms.gov/medicare/coding-billing',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Conceptual overview; pending human Source Registry review.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH3,
  },
  {
    lessonId: 'ule-036',
    slug: 'medical-necessity-in-healthcare-billing',
    title: 'Medical Necessity in Healthcare Billing',
    summary:
      'Explains medical necessity conceptually—linking clinical documentation, diagnosis, and service, distinguishing payer policy from clinical notes, separating prior authorization from medical necessity, and handling gaps.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-12',
      domainSlug: 'modifiers-medical-necessity-relationships',
      domainTitle: 'Modifiers, Medical Necessity and Code Relationships',
      departmentGroup: 'Coding & Documentation',
      categoryId: 'cat-12-b',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 19,
    oneLineDefinition:
      'Medical necessity connects a documented clinical reason (diagnosis/symptoms) to the appropriateness of the service or item delivered—evaluated separately under payer coverage policies and clinical documentation.',
    learningObjectives: [
      'Explain medical necessity as a conceptual link between documentation, diagnosis, and service.',
      'Contrast clinical documentation, payer coverage policy, and prior authorization.',
      'Describe compliant escalation when documentation lacks clear medical-necessity support.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Medical Coding Modifiers (ule-035) and Eligibility/Benefits (ule-023).',
    whatComesNext: 'Start Domain 13 with Introduction to Clinical Documentation Improvement (ule-037).',
    prerequisites: ['ule-023', 'ule-028', 'ule-031'],
    previousLessonId: 'ule-035',
    nextLessonId: 'ule-037',
    explanations: {
      simple: {
        heading: 'Does the Record Explain "Why" This Service Was Needed?',
        body: 'In US insurance billing, payers ask a basic common-sense question: "Does the doctor’s signed note clearly explain why this test or treatment made sense for this patient’s documented condition?"',
      },
      beginner: {
        heading: 'Three Distinct Concepts That Are Often Confused',
        body: 'Keeping documentation, payer policy, and authorization separate prevents major operational misunderstandings.',
        keyPoints: [
          'Clinical Documentation: the provider’s signed medical facts explaining the visit.',
          'Payer Policy: the insurer’s published coverage criteria (varies by payer & plan).',
          'Prior Authorization: advance permission to perform a service—NOT an automatic guarantee of final medical-necessity payment.',
        ],
      },
      intermediate: {
        heading: 'Diagnosis-to-Service Linkage',
        body: 'On claims, diagnosis pointers connect each reported service/item to the documented condition supporting why it was performed. Mismatched pointers trigger medical-necessity denials even when care was valid.',
        keyPoints: [
          'Never swap in an undocumented diagnosis just to satisfy a payer’s coverage table.',
          'Escalate genuine documentation gaps or policy mismatches for authorized clinical/coding review.',
        ],
      },
      professional: {
        heading: 'Handling Potential Non-Coverage & Appeals',
        body: 'When a payer policy does not appear to support coverage for a planned elective service, organizations use applicable advance-notice and financial-counseling processes before service. Post-claim denials are appealed only with truthful clinical records.',
        operationalFocus: [
          'Check payer-specific policy updates directly—definitions vary across plans and programs.',
          'Preserve complete chart evidence rather than submitting generic form letters.',
        ],
      },
      expert: {
        heading: 'Revenue Integrity & Policy Literacy',
        body: 'RCM leaders align ordering templates, prior-auth checklists, and denial analytics around evolving coverage policies while preserving clinicians’ independent medical judgment.',
        strategicConsiderations: [
          'Keep coverage-policy monitoring clearly separated from autonomous coding decisions.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-36-compare',
        title: 'Medical Necessity vs. Authorization vs. Payer Policy',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule036-compare' },
          { type: 'glossary-ref', termIds: ['term-medical-necessity', 'term-prior-auth', 'term-clinical-documentation', 'term-icd-10-cm', 'term-cpt'] },
          {
            type: 'warning-compliance',
            title: 'No Fabricated Coverage Decisions',
            body: 'Exact definitions of medical necessity vary by US payer, plan contract, and jurisdiction. Never invent coverage criteria or alter documented diagnoses to force payment.',
            jurisdictionNote: 'United States specific',
          },
          {
            type: 'key-takeaways',
            items: [
              'Medical necessity links documented clinical need to the service or item performed.',
              'Prior authorization does NOT guarantee final claim payment or waive documentation requirements.',
              'Billers/coders never substitute an undocumented diagnosis to satisfy payer policy.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule036-compare',
        caption: 'Key Concepts Around Medical Necessity (Conceptual Comparison)',
        headers: ['Concept', 'Who Defines / Creates It', 'Role in Billing'],
        rows: [
          ['Clinical Documentation', 'Treating clinician', 'Provides factual medical evidence supporting care'],
          ['Payer Coverage Policy', 'Individual payer / program', 'Defines criteria under which services are eligible'],
          ['Prior Authorization', 'Payer review prior to service', 'Advance approval check — not payment guarantee'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-medical-necessity', 'term-prior-auth', 'term-clinical-documentation', 'term-icd-10-cm', 'term-cpt'],
    terminologyHighlights: [
      { abbr: 'LCD / NCD', term: 'Local / National Coverage Determination', note: 'US Medicare policy concepts (verify current CMS sources directly).' },
    ],
    relatedLessons: ['ule-035', 'ule-037', 'ule-039'],
    assessmentReferences: ['asmt-07-coding-modifiers-cdi'],
    flashcards: [
      { id: 'fc-36-1', front: 'Does obtaining prior authorization automatically guarantee final claim payment?', back: 'No. Final payment still depends on active eligibility, accurate coding, and documented medical necessity under payer policy.', category: 'Medical Necessity' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-36-1',
        prompt: 'What is the ONLY compliant action if a claim denies for missing medical-necessity linkage and the signed note lacks supporting clinical detail?',
        options: ['Swap in a different diagnosis from memory', 'Review the complete chart accurately and escalate for formal provider clarification/review if warranted', 'Resubmit unchanged until paid', 'Remove the doctor’s name from the claim'],
        correctIndex: 1,
        explanation: 'Never invent unsupported diagnoses; review the chart and use formal clarification/appeal processes only with truthful evidence.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule036-1',
        title: 'CMS Coding & Billing Resource Portal',
        publisher: 'Centers for Medicare & Medicaid Services',
        url: 'https://www.cms.gov/medicare/coding-billing',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Conceptual overview; verify payer-specific policies directly.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH3,
  },

  // =========================================================================
  // DOMAIN md-13: CLINICAL DOCUMENTATION & CDI (ule-037..ule-039) — Global
  // =========================================================================
  {
    lessonId: 'ule-037',
    slug: 'introduction-to-clinical-documentation-improvement',
    title: 'Introduction to Clinical Documentation Improvement',
    summary:
      'Explains the purpose of CDI, the pillars of quality documentation (completeness, clarity, consistency), how CDI connects clinical teams and coding, and why it matters across RCM.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-13',
      domainSlug: 'clinical-documentation-improvement',
      domainTitle: 'Clinical Documentation and Documentation Improvement',
      departmentGroup: 'Coding & Documentation',
      categoryId: 'cat-13-a',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Clinical Documentation Improvement (CDI) promotes complete, accurate, clear, and consistent medical records through ethical collaboration among clinicians, CDI specialists, and coders.',
    learningObjectives: [
      'Define CDI and distinguish documentation integrity from chasing reimbursement.',
      'Explain the core pillars of high-quality clinical documentation.',
      'Describe how CDI specialists bridge clinical teams, coders, and RCM operations.',
    ],
    whatYouShouldStudyFirst: 'Review Medical Necessity (ule-036) and Coding Ethics (ule-027).',
    whatComesNext: 'Continue to Documentation Gaps, Conflicting Information and Provider Queries (ule-038).',
    prerequisites: ['ule-025', 'ule-027'],
    previousLessonId: 'ule-036',
    nextLessonId: 'ule-038',
    explanations: {
      simple: {
        heading: 'Helping Clinicians Tell the Whole, Clear Story',
        body: 'Doctors are busy caring for patients and sometimes write brief notes with missing details. CDI specialists act like helpful editors making sure the story in the chart is complete, clear, and matches across every page.',
      },
      beginner: {
        heading: 'The Pillars of Quality Documentation',
        body: 'Strong medical records protect patient care first—and naturally support accurate coding and billing.',
        keyPoints: [
          'Complete: captures relevant clinical facts, findings, and care plans.',
          'Clear & Legible: avoids ambiguous shorthand or vague wording.',
          'Consistent: notes across providers and departments align without unexplained contradictions.',
          'Timely: signed promptly so records reflect real-time care.',
        ],
      },
      intermediate: {
        heading: 'Concurrent vs. Retrospective CDI Review',
        body: 'Concurrent CDI reviews charts while care is still underway (ideal for timely clarification); retrospective review happens after discharge/visit to support coding quality and ongoing education.',
        keyPoints: [
          'CDI professionals collaborate ethically—they never dictate clinical conclusions.',
          'Clear documentation lowers unnecessary denials, rework, and post-payment audits.',
        ],
      },
      professional: {
        heading: 'CDI & Quality Reporting Beyond Revenue',
        body: 'Modern Clinical Documentation Integrity (CDI) programs support patient safety handoffs, quality ratings, severity-of-illness accuracy, and institutional audit defense equally alongside financial integrity.',
        operationalFocus: [
          'Frame CDI collaboration around accurate patient representation, never higher charges.',
          'Keep query workflows documented and audited under organizational policy.',
        ],
      },
      expert: {
        heading: 'Multidisciplinary Governance',
        body: 'Leading health systems integrate nursing/clinical CDI leads, HIM/coding directors, and physician champions under shared integrity charters aligned with recognized ethical query principles.',
        strategicConsiderations: [
          'Track query acceptance rate alongside chart clarity improvement—never reward "upward" financial shifts.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-37-pillars',
        title: 'CDI Documentation Quality Pillars',
        blocks: [
          { type: 'glossary-ref', termIds: ['term-cdi', 'term-clinical-documentation', 'term-documentation-integrity', 'term-provider-query'] },
          {
            type: 'key-takeaways',
            items: [
              'CDI exists to ensure truthful, complete, clear, and consistent documentation—not to inflate revenue.',
              'Complete documentation strengthens patient safety, accurate coding, quality metrics, and RCM efficiency.',
              'CDI bridges clinical care delivery and coding through ethical, non-leading collaboration.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-cdi', 'term-clinical-documentation', 'term-documentation-integrity', 'term-provider-query'],
    terminologyHighlights: [
      { abbr: 'CDI', term: 'Clinical Documentation Improvement / Integrity', note: 'Program strengthening clarity, completeness, and consistency of clinical records.' },
    ],
    relatedLessons: ['ule-027', 'ule-038', 'ule-039'],
    assessmentReferences: ['asmt-07-coding-modifiers-cdi'],
    flashcards: [
      { id: 'fc-37-1', front: 'Is the primary purpose of CDI to increase hospital reimbursement?', back: 'No. CDI promotes complete, accurate, clear, and consistent clinical documentation supporting patient care, integrity, and accurate coding.', category: 'CDI' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-37-1',
        prompt: 'Which combination best describes core pillars of high-quality clinical documentation?',
        options: ['Complete, clear, consistent, and timely', 'Vague, rushed, abbreviated, and copied', 'Focused solely on maximizing fees', 'Unsigned and unverified'],
        correctIndex: 0,
        explanation: 'High-quality documentation is complete, clear, consistent, and timely.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule037-1',
        title: 'Global RCM Academy CDI Foundations Overview',
        publisher: 'Global RCM Academy',
        classification: 'educational-interpretation',
        jurisdiction: 'Global',
        notes: 'Original conceptual synthesis; pending subject-matter review.',
      },
    ],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH3,
  },
  {
    lessonId: 'ule-038',
    slug: 'documentation-gaps-conflicting-info-provider-queries',
    title: 'Documentation Gaps, Conflicting Information and Provider Queries',
    summary:
      'Teaches how to recognize missing, ambiguous, or conflicting clinical documentation, apply non-leading provider query principles conceptually, and escalate cleanly while preserving integrity.',
    lessonType: 'case-study',
    taxonomy: {
      domainId: 'md-13',
      domainSlug: 'clinical-documentation-improvement',
      domainTitle: 'Clinical Documentation and Documentation Improvement',
      departmentGroup: 'Coding & Documentation',
      categoryId: 'cat-13-a',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 20,
    oneLineDefinition:
      'When signed clinical records contain gaps, ambiguity, or contradictions, authorized CDI or coding staff issue neutral, non-leading provider queries grounded in chart facts—never nudging a clinician toward a preferred paid answer.',
    learningObjectives: [
      'Identify missing, ambiguous, incomplete, and conflicting documentation triggers.',
      'Differentiate a compliant, non-leading query from an improper leading query.',
      'Follow appropriate escalation and professional communication standards.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Clinical Documentation Improvement (ule-037).',
    whatComesNext: 'Complete Domain 13 with Clinical Documentation Quality and Its Impact on Coding and RCM (ule-039).',
    prerequisites: ['ule-037'],
    previousLessonId: 'ule-037',
    nextLessonId: 'ule-039',
    explanations: {
      simple: {
        heading: 'Ask Fair, Open Questions—Never Put Words in the Doctor’s Mouth',
        body: 'Imagine two notes say opposite sides of the body. A fair question says: "Note A says left, Note B says right—please clarify which side applies." An unfair question says: "Please confirm right side so we can bill cleanly."',
      },
      beginner: {
        heading: 'Four Common Query Triggers',
        body: 'Queries are warranted whenever documentation cannot be coded accurately or safely without guessing.',
        keyPoints: [
          'Missing specificity or detail needed to classify accurately.',
          'Ambiguous terminology or unapproved abbreviations.',
          'Conflicting entries across two notes, clinicians, or reports.',
          'Incomplete or unsigned clinical addenda.',
        ],
      },
      intermediate: {
        heading: 'Principles of a Non-Leading Query',
        body: 'Every compliant query rests strictly on factual chart evidence, presents balanced neutral options (including "Unable to determine" or "Other"), avoids mentioning reimbursement impact, and uses respectful peer tone.',
        keyPoints: [
          'Cite exact documented excerpts—never speculate beyond the chart.',
          'Never pressure a provider to pick a specific diagnosis or severity term.',
          'Never use reimbursement figures inside a clinical query.',
        ],
      },
      professional: {
        heading: 'Integrity, Addenda & Governance',
        body: 'Clarifications must be captured transparently as formal signed addenda/updates per policy—never silently overwriting historical signed records. Escalate repeated unanswered queries via designated leadership channels.',
        operationalFocus: [
          'Restrict query authoring strictly to authorized CDI/coding roles per organizational SOP.',
          'Retain query history inside the governed compliance trail.',
        ],
      },
      expert: {
        heading: 'Query Compliance Auditing',
        body: 'Auditors inspect provider queries carefully for subtle leading language, cherry-picked excerpts, or implicit financial framing—making standardized neutral templates essential.',
        strategicConsiderations: [
          'Review query samples periodically against ethical industry standards.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-38-compare',
        title: 'Leading vs. Non-Leading Query Comparison & Fictional Example',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule038-query' },
          { type: 'worked-example', exampleId: 'ex-ule038-case' },
          { type: 'glossary-ref', termIds: ['term-provider-query', 'term-cdi', 'term-documentation-integrity', 'term-clinical-documentation'] },
          {
            type: 'key-takeaways',
            items: [
              'Queries address missing, ambiguous, incomplete, or conflicting clinical facts.',
              'Compliant queries are factual, balanced, respectful, and completely free of leading or financial wording.',
              'Only authorized staff issue queries following institutional documentation-integrity policies.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-ule038-case',
        title: 'Fictional Scenario — Conflicting Side Mentioned Across Two Notes',
        scenarioLabel: '100% Fictional Documentation-Integrity Scenario',
        context: 'In a fictional orthopedic encounter, the intake note references "left knee pain," while the clinician’s summary note references "right knee exam."',
        steps: [
          { label: 'Step 1 — Pause Coding', detail: 'Coder stops immediately—never guesses which knee was evaluated.' },
          { label: 'Step 2 — Draft Neutral Query', detail: 'Quote BOTH exact excerpts neutrally and ask the provider to clarify which side(s) apply, offering Left, Right, Bilateral, or Unable to determine.' },
          { label: 'Step 3 — Transparent Update', detail: 'Provider reviews chart facts and records a formal signed addendum clarifying the accurate side.' },
        ],
        outcome: 'Medical record remains truthful, safe for follow-up care, and accurately codable.',
        educationalNote: 'Fictional illustration only; follow your organization’s approved query policy.',
      },
    ],
    tables: [
      {
        id: 'tbl-ule038-query',
        caption: 'Non-Leading vs. Leading Query Characteristics',
        headers: ['Feature', 'Compliant Non-Leading Query', 'Improper Leading Query'],
        rows: [
          ['Clinical Evidence', 'Quotes balanced facts from signed chart', 'Cherry-picks clues toward one answer'],
          ['Options Offered', 'Neutral list incl. "Other / Unable to determine"', 'Forces Yes/No toward one preferred option'],
          ['Payment Reference', 'Zero mention of reimbursement or revenue', 'Mentions higher payment or claim denial'],
          ['Tone', 'Respectful, objective clarification request', 'Pressuring or dictating clinical judgment'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-provider-query', 'term-cdi', 'term-documentation-integrity', 'term-clinical-documentation'],
    terminologyHighlights: [
      { abbr: 'Addendum', term: 'Formal Signed Addendum', note: 'Transparent dated clarification attached to a signed record without erasing history.' },
    ],
    relatedLessons: ['ule-037', 'ule-039', 'ule-027'],
    assessmentReferences: ['asmt-07-coding-modifiers-cdi'],
    flashcards: [
      { id: 'fc-38-1', front: 'Should a compliant provider query ever mention how much more a diagnosis pays?', back: 'No. Clinical queries must remain completely neutral and free of financial or reimbursement framing.', category: 'Queries' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-38-1',
        prompt: 'Which query phrasing is MOST compliant when two notes list conflicting anatomical sides?',
        options: ['"Please confirm Right side because the claim already says Right."', '"Note A references left and Note B references right. Based on clinical facts, please clarify whether Left, Right, Bilateral, or Unable to determine applies."', '"Pick whichever pays better."', '"Ignore the conflict and guess Left."'],
        correctIndex: 1,
        explanation: 'A compliant query cites both excerpts neutrally, avoids financial framing, and lists balanced options.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule038-1',
        title: 'Global RCM Academy Query Integrity Synthesis',
        publisher: 'Global RCM Academy',
        classification: 'educational-interpretation',
        jurisdiction: 'Global',
        notes: 'Conceptual ethics reference; verify institutional query standards.',
      },
    ],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH3,
  },
  {
    lessonId: 'ule-039',
    slug: 'clinical-documentation-quality-impact-coding-rcm',
    title: 'Clinical Documentation Quality and Its Impact on Coding and RCM',
    summary:
      'Connects the entire Batch 3 arc—showing how strong clinical documentation directly elevates coding accuracy, claim integrity, medical-necessity support, audit readiness, and cross-team RCM collaboration while reducing denials and rework.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-13',
      domainSlug: 'clinical-documentation-improvement',
      domainTitle: 'Clinical Documentation and Documentation Improvement',
      departmentGroup: 'Coding & Documentation',
      categoryId: 'cat-13-a',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'High-quality clinical documentation is the single upstream foundation powering accurate coding, clean claims, defensible medical necessity, lower denial rework, audit resilience, and trustworthy healthcare data.',
    learningObjectives: [
      'Connect clinical documentation quality to coding accuracy, claim integrity, and medical necessity.',
      'Explain how poor documentation raises audit risk, denial rates, and cross-team rework.',
      'Describe how clinicians, CDI, coders, and billers collaborate to sustain integrity.',
    ],
    whatYouShouldStudyFirst: 'Complete Documentation Gaps & Provider Queries (ule-038).',
    whatComesNext: 'Practice inside the new Coding & CDI Training Lab simulations and Assessment 07.',
    prerequisites: ['ule-037', 'ule-038'],
    previousLessonId: 'ule-038',
    nextLessonId: 'ule-040',
    explanations: {
      simple: {
        heading: 'Clean Story In Means Clean Results Out',
        body: 'Everything downstream—choosing accurate codes, explaining medical necessity, answering audits, and sending fair bills—depends on whether the doctor’s original note is clear and complete.',
      },
      beginner: {
        heading: 'Chain Reaction of Documentation Quality',
        body: 'Strong documentation prevents problems long before a claim ever reaches a payer.',
        keyPoints: [
          'Clear notes → faster, more accurate coding with fewer holds.',
          'Complete context → stronger support for medical necessity & modifiers.',
          'Consistent records → lower denial rates and less back-end rework.',
        ],
      },
      intermediate: {
        heading: 'When Quality Slips: Downstream Costs',
        body: 'Incomplete or contradictory notes create a ripple effect: DNFB coding backlogs, avoidable queries, delayed claim filing, medical-necessity denials, costly appeals, and vulnerable audit files.',
        keyPoints: [
          'Retrospective rework costs significantly more staff time than clear upfront charting.',
          'Audit risk rises sharply whenever notes cannot clearly justify assigned codes or modifiers.',
        ],
      },
      professional: {
        heading: 'Cross-Team Feedback Loops',
        body: 'High-performing RCM organizations share objective denial and query trend patterns back with clinicians and CDI teams—turning recurring gaps into focused EHR prompts and short education huddles.',
        operationalFocus: [
          'Track documentation-related denials separately from eligibility or technical rejections.',
          'Focus education on clarity, patient care accuracy, and compliance—not revenue pressure.',
        ],
      },
      expert: {
        heading: 'Enterprise Documentation Strategy',
        body: 'True revenue integrity unites Patient Access, Clinicians, CDI, Coding, Billing, and Compliance into one continuous quality loop anchored by honest, complete, defensible clinical records.',
        strategicConsiderations: [
          'Measure documentation-driven DNFB days, query turnaround, coding QA score, and audit defense rate jointly.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-39-matrix',
        title: 'Documentation Quality Impact Across RCM',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule039-impact' },
          { type: 'glossary-ref', termIds: ['term-clinical-documentation', 'term-documentation-integrity', 'term-cdi', 'term-coding-audit', 'term-upcoding', 'term-undercoding'] },
          {
            type: 'related-links',
            items: [
              { label: 'Training Lab: Code-Set Selection & ICD-10-CM Lookup', description: 'Practice conceptual code-set selection and lookup steps.', to: '/training-lab/code-set-selection-icd10cm-lookup' },
              { label: 'Training Lab: Modifiers, Medical Necessity & CDI Escalation', description: 'Review missing documentation, modifiers, and compliant queries.', to: '/training-lab/modifiers-necessity-cdi-escalation' },
            ],
          },
          {
            type: 'key-takeaways',
            items: [
              'Clinical documentation quality determines coding accuracy, claim integrity, and audit defensibility.',
              'Strong upfront documentation reduces DNFB delays, denials, and costly rework.',
              'Collaboration across clinicians, CDI, coding, and billing sustains long-term compliance.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule039-impact',
        caption: 'How Clinical Documentation Shapes Every RCM Function',
        headers: ['Function', 'Strong Documentation Effect', 'Weak Documentation Risk'],
        rows: [
          ['Medical Coding', 'Accurate, guideline-supported assignment', 'Holds, specificity gaps, up/undercoding risk'],
          ['Claim Integrity', 'Clean linkage across Dx, service & modifiers', 'Unbundling errors & preventable rejections'],
          ['Medical Necessity', 'Clear justification for services/items', 'Medical-necessity denials & appeals'],
          ['Audits & Compliance', 'Defensible record matching billed codes', 'Recoupments & compliance findings'],
          ['Cross-Team Workflow', 'Predictable turnaround & fewer queries', 'DNFB backlogs & chronic rework'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-clinical-documentation', 'term-documentation-integrity', 'term-cdi', 'term-coding-audit', 'term-upcoding', 'term-undercoding'],
    terminologyHighlights: [
      { abbr: 'Audit Defense', term: 'Audit Defensibility', note: 'Ability of signed records to truthfully substantiate reported codes.' },
    ],
    relatedLessons: ['ule-027', 'ule-036', 'ule-037', 'ule-038'],
    assessmentReferences: ['asmt-07-coding-modifiers-cdi'],
    flashcards: [
      { id: 'fc-39-1', front: 'Why does improving upfront documentation lower back-end denial rework?', back: 'Because clear, complete records give coders exact facts to assign accurate codes, modifiers, and medical-necessity links the first time.', category: 'RCM Impact' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-39-1',
        prompt: 'Which outcome is MOST likely when clinical documentation is consistently incomplete and ambiguous?',
        options: ['Faster clean claims with zero audits', 'Increased coding holds, queries, preventable denials, rework, and audit exposure', 'Lower need for medical coding standards', 'Automatic waiver of payer policies'],
        correctIndex: 1,
        explanation: 'Weak documentation creates cascading delays, rework, denials, and compliance risk.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule039-1',
        title: 'Global RCM Academy Documentation Quality & RCM Integration',
        publisher: 'Global RCM Academy',
        classification: 'educational-interpretation',
        jurisdiction: 'Global',
        notes: 'Original educational synthesis; pending subject-matter review.',
      },
    ],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH3,
  },
];
