import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH4 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending Claims & Billing Subject-Matter Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-23',
  nextReview: '2027-06-23',
  changeNote:
    'Authored in Curriculum Batch 4 (Prompt 14). United States-specific conceptual overview; zero fabricated fee schedules, reimbursement rates, or proprietary form artwork.',
  reviewChecklistComplete: true,
};

const CIT_CMS_CLAIMS = {
  id: 'cit-b4-cms-claims',
  title: 'CMS Coding, Billing & Claim Processing Overview',
  publisher: 'Centers for Medicare & Medicaid Services',
  url: 'https://www.cms.gov/medicare/coding-billing',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-23',
  notes: 'Official CMS entry point. Verify current payer/manual requirements directly; educational summary only.',
};

const CIT_ACADEMY_US = {
  id: 'cit-b4-academy-us',
  title: 'Global RCM Academy Original Educational Synthesis',
  publisher: 'Global RCM Academy',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-23',
  notes: 'Original illustrative workflow guidance for educational purposes only.',
};

/**
 * Curriculum Batch 4 — Part A:
 * - md-14: Charge Capture, Charge Entry and Fee Schedules (ule-040..ule-042)
 * - md-15: Claims Creation, CMS-1500 and UB-04 (ule-043..ule-046)
 * All lessons are United States-specific conceptual overviews.
 */
export const LESSONS_BATCH4_CHARGE_AND_CLAIMS: UniversalLessonRecord[] = [
  // =========================================================================
  // DOMAIN md-14: CHARGE CAPTURE, CHARGE ENTRY & FEE SCHEDULES (ule-040..042)
  // =========================================================================
  {
    lessonId: 'ule-040',
    slug: 'introduction-to-charge-capture',
    title: 'Introduction to Charge Capture',
    summary:
      'Explains how documented clinical services, procedures, and supplies are systematically captured prior to coding review and claim creation in US healthcare settings.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-14',
      domainSlug: 'charge-capture-entry-fee-schedules',
      domainTitle: 'Charge Capture, Charge Entry and Fee Schedules',
      departmentGroup: 'Claims & Electronic Exchange',
      categoryId: 'cat-14-a',
      topicId: 'top-14-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Charge capture is the structured process of recording every documented, billable service, procedure, and supply delivered during a patient encounter so nothing is missed or billed twice.',
    learningObjectives: [
      'Define charge capture and explain where it sits between clinical care and claim creation.',
      'Identify common capture tools (encounter forms, EHR charge triggers, and reconciliation logs).',
      'Recognize why missed charges and duplicate charges both create revenue and compliance risk.',
    ],
    whatYouShouldStudyFirst: 'Review Clinical Documentation Quality and Its Impact on Coding and RCM (ule-039).',
    whatComesNext: 'Continue to Charge Entry Workflow and Data Accuracy (ule-041).',
    prerequisites: ['ule-039', 'ule-025'],
    previousLessonId: 'ule-039',
    nextLessonId: 'ule-041',
    explanations: {
      simple: {
        heading: 'Making Sure Every Service Provided Is Logged Once',
        body: 'Imagine running a busy auto shop where mechanics do the repairs, and someone checks every completed work order before creating an invoice. Charge capture is that checklist step in healthcare—recording what actually happened so it is neither forgotten nor counted twice.',
        analogy: 'A daily work-order checklist matching completed visits against recorded services.',
      },
      beginner: {
        heading: 'From Patient Visit to Captured Charge',
        body: 'Every billable visit, procedure, medication, or supply must be recorded with the right date, location, rendering clinician, and supporting note before billing can begin.',
        keyPoints: [
          'Only services supported by signed clinical documentation may be captured for billing.',
          'Daily schedule-to-charge reconciliation spots missing encounters early.',
          'Electronic health records often automate capture, yet manual review remains essential.',
        ],
      },
      intermediate: {
        heading: 'Charge Lag and Missing-Charge Controls',
        body: 'Charge lag measures the time between date of service and charge entry into the billing system. Unchecked lag delays claims and pushes encounters closer to timely-filing limits.',
        keyPoints: [
          'Track seen appointments without finalized charges on a daily exception workqueue.',
          'Coordinate clinical departments (imaging, lab, clinic) to prevent late handoffs.',
        ],
      },
      professional: {
        heading: 'Preventing Both Missed Revenue and Duplicate Billing',
        body: 'Strong charge capture prevents revenue leakage while safeguarding compliance by eliminating duplicate interface triggers or unsubstantiated add-on items.',
        operationalFocus: [
          'Reconcile EHR clinical orders against posted charge batches each business day.',
          'Escalate incomplete or unsigned notes to clinicians before releasing charges.',
        ],
      },
      expert: {
        heading: 'Revenue Integrity Governance Across Service Lines',
        body: 'Health systems treat charge capture as a shared revenue integrity control across clinical operations, HIM/coding, pharmacy, and IT—auditing interface mappings after every system update.',
        strategicConsiderations: [
          'Monitor late-charge rates and duplicate-trigger exceptions by department monthly.',
          'Re-test automated EHR charge routers whenever service catalogs or code sets update.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-40-flow',
        title: 'Charge Capture to Charge Entry Workflow',
        blocks: [
          { type: 'diagram', diagramId: 'diag-ule040-capture' },
          {
            type: 'warning-compliance',
            title: 'United States Operational Scope',
            body: 'Charge capture workflows described here reflect US healthcare revenue cycle operations. Services must always be supported by authentic signed clinical documentation—never captured purely because an order was placed if the service was not performed.',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-charge-capture', 'term-charge-entry', 'term-clinical-documentation'] },
          {
            type: 'key-takeaways',
            items: [
              'Charge capture connects clinical care to financial billing.',
              'Daily schedule-to-charge reconciliation prevents missed encounters and duplicates.',
              'Only documented, actually performed services belong in the charge queue.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [
      {
        id: 'diag-ule040-capture',
        kind: 'charge-capture-to-entry',
        title: 'Charge Capture to Charge Entry Workflow',
        description: 'End-to-end conceptual handoff from completed patient service to billing queue entry.',
        caption: 'Illustrative United States workflow diagram. Exact EHR screens and reconciliation policies vary by organization.',
        accessibleSummary: 'Five-step flow: Service Delivered, Clinical Note, Charge Capture, Coding and Review, and Charge Entry into the Practice Management or EHR queue.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-charge-capture', 'term-charge-entry', 'term-clinical-documentation'],
    terminologyHighlights: [
      { abbr: 'POS', term: 'Place of Service', note: 'Indicates the setting where the healthcare service was furnished.' },
    ],
    relatedLessons: ['ule-041', 'ule-042', 'ule-043'],
    assessmentReferences: ['asmt-08-claims-edi-submission'],
    flashcards: [
      { id: 'fc-040-1', front: 'What is charge capture?', back: 'Recording every documented, billable service, procedure, and supply delivered during a patient encounter.', category: 'Charge Capture' },
      { id: 'fc-040-2', front: 'Why reconcile daily schedules against captured charges?', back: 'To catch missing encounters early and prevent duplicate charges before claims are built.', category: 'Controls' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-040-1',
        prompt: 'Which condition MUST be met before a captured service is released for billing?',
        options: [
          'The service must be actually delivered and supported by signed clinical documentation',
          'An appointment must simply be scheduled on the calendar',
          'The patient must call the insurer first',
          'A higher fee schedule must be selected',
        ],
        correctIndex: 0,
        explanation: 'Scheduled or ordered services that were not performed—or lack signed documentation—must never be billed.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US, CIT_CMS_CLAIMS],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH4,
  },
  {
    lessonId: 'ule-041',
    slug: 'charge-entry-workflow-data-accuracy',
    title: 'Charge Entry Workflow and Data Accuracy',
    summary:
      'Details the required administrative elements entered during charge entry—dates, rendering vs. billing providers, place of service, units, and diagnosis links—plus duplicate checks.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-14',
      domainSlug: 'charge-capture-entry-fee-schedules',
      domainTitle: 'Charge Capture, Charge Entry and Fee Schedules',
      departmentGroup: 'Claims & Electronic Exchange',
      categoryId: 'cat-14-a',
      topicId: 'top-14-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Charge entry is the administrative step of entering and verifying encounter charge attributes—such as date of service, provider identifiers, place of service, units, and code links—inside billing software.',
    learningObjectives: [
      'List the core fields validated during accurate charge entry.',
      'Explain how typos in dates, units, or provider identifiers trigger downstream rejections.',
      'Apply simple pre-release checks to prevent duplicate or incomplete charges.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Charge Capture (ule-040).',
    whatComesNext: 'Continue to Fee Schedules, Charge Master and Billing Configuration (ule-042).',
    prerequisites: ['ule-040'],
    previousLessonId: 'ule-040',
    nextLessonId: 'ule-042',
    explanations: {
      simple: {
        heading: 'Typing the Right Facts Into the Right Boxes',
        body: 'Once the services are captured, charge entry places each confirmed fact—who treated the patient, when, where, and how many units—into the billing system carefully so errors do not delay the claim.',
      },
      beginner: {
        heading: 'Core Charge Entry Accuracy Checks',
        body: 'Small entry errors like transposed digits in a date of service or wrong unit counts stop claims immediately during scrubbing or payer processing.',
        keyPoints: [
          'Verify patient identity, date of service, and active coverage linked to the encounter.',
          'Confirm rendering provider versus billing entity NPIs match the visit.',
          'Check place of service, units, and linked diagnoses against the signed encounter record.',
        ],
      },
      intermediate: {
        heading: 'Balancing Automated Interfaces and Manual Review',
        body: 'Even when charges flow electronically from an EHR, charge-entry specialists inspect exception queues for missing diagnosis pointers, unpriced items, or duplicate entries.',
        keyPoints: [
          'Never guess or change clinically assigned codes without escalation to coding.',
          'Compare total batch encounter counts against source logs prior to release.',
        ],
      },
      professional: {
        heading: 'Operational Accountability for Charge Quality',
        body: 'Accurate charge entry is one of the highest-leverage levers in RCM: preventing one repeated data-entry error upstream saves dozens of back-end rework touches.',
        operationalFocus: [
          'Audit duplicate charge alerts before deleting or releasing line items.',
          'Document escalation notes whenever returning a record to coding or registration.',
        ],
      },
      expert: {
        heading: 'Exception-Based Charge Entry Design',
        body: 'High-volume practices pair structured EHR templates with targeted pre-bill edits so staff focus manual review time on true exceptions rather than re-keying clean data.',
        strategicConsiderations: [
          'Measure rework rate by charge-entry defect type to target software defaults and training.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-41-checklist',
        title: 'Charge Entry Accuracy Matrix',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule041-fields' },
          {
            type: 'common-mistakes',
            items: [
              {
                mistake: 'Entering the billing date instead of the actual date of service.',
                reality: 'Claims must reflect the date care was actually delivered so eligibility and timely filing checks work accurately.',
              },
              {
                mistake: 'Re-entering an encounter already sent through an automated EHR interface.',
                reality: 'Always check existing account charge history first to avoid duplicate claims.',
              },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-charge-entry', 'term-charge-capture', 'term-npi'] },
          {
            type: 'key-takeaways',
            items: [
              'Charge entry verifies dates, providers, place of service, units, and code links.',
              'Batch control totals and duplicate alerts protect data accuracy.',
              'Billing staff escalate clinical coding questions instead of guessing.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule041-fields',
        caption: 'Essential Fields Checked During Charge Entry (United States)',
        headers: ['Data Element', 'What Is Verified', 'Typical Consequence If Wrong'],
        rows: [
          ['Date of Service', 'Matches signed encounter date', 'Eligibility mismatch or timely-filing error'],
          ['Rendering vs. Billing NPI', 'Correct clinician and legal billing entity', 'Payer rejection or wrong-provider denial'],
          ['Place of Service', 'Reflects actual physical care setting', 'Inappropriate payment rule or rejection'],
          ['Units / Quantity', 'Supported by clinical record', 'Overbilling risk or unit-limit denial'],
          ['Diagnosis Pointers', 'Links service lines to documented reason', 'Medical necessity edit or claim rejection'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-charge-entry', 'term-charge-capture', 'term-npi'],
    terminologyHighlights: [
      { abbr: 'DOS', term: 'Date of Service', note: 'The actual calendar date the patient received care.' },
    ],
    relatedLessons: ['ule-040', 'ule-042', 'ule-052'],
    assessmentReferences: ['asmt-08-claims-edi-submission'],
    flashcards: [
      { id: 'fc-041-1', front: 'Why check account history before manual charge entry?', back: 'To confirm an automated interface did not already post the same encounter charge.', category: 'Charge Entry' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-041-1',
        prompt: 'What should a charge-entry specialist do if a required procedure unit count looks unclear in the provider note?',
        options: [
          'Hold the charge and escalate to coding/documentation review',
          'Pick the highest unit count permitted by the system',
          'Leave the field blank and force transmission',
          'Copy the unit count from a different patient',
        ],
        correctIndex: 0,
        explanation: 'Ambiguous clinical quantities must be clarified through proper coding/CDI escalation—never guessed.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH4,
  },
  {
    lessonId: 'ule-042',
    slug: 'fee-schedules-charge-master-billing-configuration',
    title: 'Fee Schedules, Charge Master and Billing Configuration',
    summary:
      'Explains how provider fee schedules, hospital charge masters (CDMs), billed charges, and payer allowed amounts differ—strictly conceptually without invented reimbursement rates.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-14',
      domainSlug: 'charge-capture-entry-fee-schedules',
      domainTitle: 'Charge Capture, Charge Entry and Fee Schedules',
      departmentGroup: 'Claims & Electronic Exchange',
      categoryId: 'cat-14-a',
      topicId: 'top-14-2',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'A fee schedule or charge master organizes a provider’s standard billed charges and billing attributes, which differ fundamentally from a payer’s contracted allowed amounts.',
    learningObjectives: [
      'Distinguish a provider’s standard fee schedule from a payer’s allowed-amount schedule.',
      'Describe the purpose of a hospital Charge Description Master (CDM) conceptually.',
      'Recognize why billing configuration updates must align with annual and quarterly code changes.',
    ],
    whatYouShouldStudyFirst: 'Review Charge Entry Workflow and Data Accuracy (ule-041).',
    whatComesNext: 'Continue to Introduction to Healthcare Claims (ule-043).',
    prerequisites: ['ule-041'],
    previousLessonId: 'ule-041',
    nextLessonId: 'ule-043',
    explanations: {
      simple: {
        heading: 'Menu Price vs. Agreed Member Price',
        body: 'A provider’s billed charge works like a standard listed price, while a participating health plan’s allowed amount works like a pre-negotiated price agreed to under contract. They are rarely the same number.',
      },
      beginner: {
        heading: 'Two Distinct Pricing Concepts',
        body: 'Learners frequently assume the billed charge on a claim is what the insurer pays. In contracted US healthcare, billed charges are submitted uniformly while allowed amounts come from payer contracts or published program schedules.',
        keyPoints: [
          'Provider Fee Schedule: standard billed charges across services.',
          'Charge Master (CDM): hospital catalog mapping services, revenue codes, and standard prices.',
          'Allowed Amount: maximum amount a health plan recognizes for a covered service.',
        ],
      },
      intermediate: {
        heading: 'Billing Configuration & Update Cycles',
        body: 'Practice Management systems store provider NPIs, tax IDs, service locations, fee tables, and payer routing IDs. Stale configuration causes systemic errors across hundreds of claims at once.',
        keyPoints: [
          'Review retired/new codes alongside annual and quarterly official updates.',
          'Test configuration edits in staging before releasing live claim batches.',
        ],
      },
      professional: {
        heading: 'Change Control & Cross-Functional Ownership',
        body: 'CDM and billing configuration changes require documented approval across finance, compliance, coding, and IT—never ad-hoc edits by individual users.',
        operationalFocus: [
          'Maintain versioned change logs for fee tables, payer IDs, and revenue mappings.',
          'Never alter billed charges selectively to manipulate payer reimbursement outcomes.',
        ],
      },
      expert: {
        heading: 'Contract Modeling & Price Transparency Alignment',
        body: 'Revenue leaders align charge masters, contracted allowed-amount tables, and patient estimate tools while honoring applicable federal/state transparency rules verified through legal counsel.',
        strategicConsiderations: [
          'Schedule recurring CDM audits to eliminate obsolete mappings and zero-charge gaps.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-42-compare',
        title: 'Billed Charge vs. Fee Schedule vs. Allowed Amount',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule042-pricing' },
          {
            type: 'warning-compliance',
            title: 'Zero Real Reimbursement Rates Cited',
            body: 'This Academy lesson does NOT publish real Medicare, Medicaid, or commercial payer fee schedules or reimbursement rates. Always verify current contracted or published schedules directly from authorized payer sources.',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-fee-schedule', 'term-charge-master', 'term-billed-charge', 'term-allowed-amount'] },
          {
            type: 'key-takeaways',
            items: [
              'Billed charges are submitted amounts; allowed amounts are plan-recognized maximums.',
              'Hospital Charge Masters link service items to revenue codes and billing attributes.',
              'Systemic billing configuration errors affect entire claim batches if unmanaged.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule042-pricing',
        caption: 'Conceptual Comparison of Pricing Terms (United States)',
        headers: ['Term', 'Maintained By', 'Operational Purpose'],
        rows: [
          ['Provider Fee Schedule', 'Clinic / Practice', 'Lists uniform standard billed charges for professional services'],
          ['Charge Master (CDM)', 'Hospital / Health System', 'Maps facility services, department revenue codes, and gross charges'],
          ['Billed Charge', 'Provider (on claim)', 'Gross dollar amount submitted before adjudication'],
          ['Allowed Amount', 'Health Plan / Program', 'Maximum recognized amount under plan terms or contract'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-fee-schedule', 'term-charge-master', 'term-billed-charge', 'term-allowed-amount'],
    terminologyHighlights: [
      { abbr: 'CDM', term: 'Charge Description Master', note: 'Master catalog of billable hospital items, codes, and standard prices.' },
    ],
    relatedLessons: ['ule-040', 'ule-041', 'ule-043'],
    assessmentReferences: ['asmt-08-claims-edi-submission'],
    flashcards: [
      { id: 'fc-042-1', front: 'Does a billed charge equal what a contracted payer pays?', back: 'No—contracted payers adjudicate using their allowed amount and apply contractual adjustments.', category: 'Pricing' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-042-1',
        prompt: 'Which tool is primarily used by hospitals to map department services, revenue codes, and standard charges?',
        options: [
          'Charge Description Master (CDM / Charge Master)',
          'Patient Portal FAQ',
          'Clearinghouse Rejection Receipt',
          'Appointment Reminder SMS',
        ],
        correctIndex: 0,
        explanation: 'The hospital CDM links internal service items to revenue codes, billing descriptors, and standard gross charges.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US, CIT_CMS_CLAIMS],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH4,
  },

  // =========================================================================
  // DOMAIN md-15: CLAIMS CREATION, CMS-1500 & UB-04 (ule-043..ule-046)
  // =========================================================================
  {
    lessonId: 'ule-043',
    slug: 'introduction-to-healthcare-claims',
    title: 'Introduction to Healthcare Claims',
    summary:
      'Shows how clinical documentation, verified patient coverage, provider configuration, and captured charges assemble into a structured US healthcare claim ready for scrubbing.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-15',
      domainSlug: 'claims-creation-cms1500-ub04',
      domainTitle: 'Claims Creation, CMS-1500 and UB-04',
      departmentGroup: 'Claims & Electronic Exchange',
      categoryId: 'cat-15-a',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'A healthcare claim is a standardized formal request submitted by a provider or facility to a payer summarizing who received care, why, what was delivered, and the billed charges.',
    learningObjectives: [
      'Define the core purpose of a healthcare claim in reimbursement workflows.',
      'List the three converging data streams that build every claim.',
      'Trace how a draft claim advances to scrubbing and format selection.',
    ],
    whatYouShouldStudyFirst: 'Review Fee Schedules, Charge Master and Billing Configuration (ule-042).',
    whatComesNext: 'Continue to Professional Claims and CMS-1500 Overview (ule-044).',
    prerequisites: ['ule-042'],
    previousLessonId: 'ule-042',
    nextLessonId: 'ule-044',
    explanations: {
      simple: {
        heading: 'A Structured Invoice Designed for Health Plans',
        body: 'Unlike a plain store receipt, a health insurance claim follows a strict layout so the payer can verify who the patient is, confirm coverage, understand the medical reason, and process payment consistently.',
      },
      beginner: {
        heading: 'What Comes Together to Form a Claim',
        body: 'Every accurate claim pulls together clinical notes (what/why), patient registration and insurance details (who/coverage), and provider/charge configuration (where/how billed).',
        keyPoints: [
          'Claims communicate clinical, demographic, coverage, and financial data together.',
          'Missing data from ANY upstream team weakens claim quality.',
          'US claims are routed as either Professional or Institutional formats.',
        ],
      },
      intermediate: {
        heading: 'Claim Assembly vs. Claim Adjudication',
        body: 'Creating a claim does not guarantee payment—it simply prepares an accurate, standardized package ready to pass front-end scrubbing before payer adjudication begins.',
        keyPoints: [
          'Align diagnosis pointers cleanly to each supporting service line.',
          'Verify dates of service, billing entity NPI, and active subscriber details.',
        ],
      },
      professional: {
        heading: 'Upstream Ownership of Claim Integrity',
        body: 'Billing teams act as integrators rather than inventors: when demographics, authorization, or documentation are incomplete, the right team upstream must resolve the gap.',
        operationalFocus: [
          'Check claim completeness against payer formatting expectations before batch release.',
          'Preserve clean audit trails linking each claim line back to its encounter record.',
        ],
      },
      expert: {
        heading: 'Standardized Data Architecture Across Global & US Systems',
        body: 'While exact formats vary internationally (US CMS-1500/UB-04 vs. national insurer templates elsewhere), every claims architecture requires unambiguous identity, clinical justification, service coding, and billing accountability.',
        strategicConsiderations: [
          'Design cross-departmental SLAs linking patient access, coding, and claims assembly.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-43-flow',
        title: 'From Documentation to Draft Healthcare Claim',
        blocks: [
          { type: 'diagram', diagramId: 'diag-ule043-doc-claim' },
          { type: 'glossary-ref', termIds: ['term-claim', 'term-billed-charge', 'term-clean-claim'] },
          {
            type: 'key-takeaways',
            items: [
              'Claims merge clinical documentation, verified coverage, and provider charge data.',
              'Accuracy at claim creation reduces both front-end rejections and downstream denials.',
              'US healthcare divides claims conceptually into Professional and Institutional types.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [
      {
        id: 'diag-ule043-doc-claim',
        kind: 'documentation-to-claim',
        title: 'Documentation to Claim Creation Flow',
        description: 'Shows three upstream data streams converging into claim assembly and format routing.',
        caption: 'Conceptual United States workflow overview. No official form artwork is reproduced.',
        accessibleSummary: 'Clinical Documentation, Patient and Coverage Data, and Provider and Charge Config converge into Claim Assembly to create a Draft Healthcare Claim ready for scrubbing.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-claim', 'term-billed-charge', 'term-clean-claim'],
    terminologyHighlights: [],
    relatedLessons: ['ule-044', 'ule-045', 'ule-046'],
    assessmentReferences: ['asmt-08-claims-edi-submission'],
    flashcards: [
      { id: 'fc-043-1', front: 'Which three data streams merge to build a claim?', back: 'Clinical documentation, verified patient/coverage data, and provider/charge configuration.', category: 'Claims' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-043-1',
        prompt: 'What is the primary purpose of a healthcare claim?',
        options: [
          'To submit a standardized formal request to a payer documenting care and billed charges',
          'To replace the clinician’s medical record permanently',
          'To notify employers of employee sick days',
          'To guarantee 100% payment of billed charges',
        ],
        correctIndex: 0,
        explanation: 'A claim is a formal, standardized reimbursement request—not a guarantee of payment or a substitute for the medical chart.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_CLAIMS, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH4,
  },
  {
    lessonId: 'ule-044',
    slug: 'professional-claims-cms-1500-overview',
    title: 'Professional Claims and CMS-1500 Overview',
    summary:
      'Conceptual overview of US professional claims, the CMS-1500 paper layout, key data groups, diagnosis pointers, and rendering vs. billing provider roles—without copyrighted form artwork.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-15',
      domainSlug: 'claims-creation-cms1500-ub04',
      domainTitle: 'Claims Creation, CMS-1500 and UB-04',
      departmentGroup: 'Claims & Electronic Exchange',
      categoryId: 'cat-15-a',
      topicId: 'top-15-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'In the United States, professional claims (CMS-1500 paper layout; electronic 837P concept) are used by physicians, clinics, therapists, and select suppliers to bill individual professional services.',
    learningObjectives: [
      'Identify the providers and care settings that typically use professional claims.',
      'Explain the major conceptual sections of CMS-1500 (insured/patient, clinical diagnosis, service lines, provider IDs).',
      'Distinguish rendering provider from billing provider identifiers conceptually.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Healthcare Claims (ule-043).',
    whatComesNext: 'Continue to Institutional Claims and UB-04 Overview (ule-045).',
    prerequisites: ['ule-043'],
    previousLessonId: 'ule-043',
    nextLessonId: 'ule-045',
    explanations: {
      simple: {
        heading: 'The Standard Doctor’s Office Claim Structure',
        body: 'When you visit a family doctor, specialist, or physical therapist, their clinic typically submits a professional claim summarizing who received care, the medical reason, the visit code, and which clinician delivered it.',
      },
      beginner: {
        heading: 'Major Conceptual Data Groups',
        body: 'Rather than memorizing box artwork, focus on the four logical groups inside every US professional claim: patient/subscriber data, diagnosis list, line-item services with pointers/place-of-service, and rendering/billing provider identifiers.',
        keyPoints: [
          'Paper reference: CMS-1500 (maintained via NUCC guidance).',
          'Electronic counterpart concept: HIPAA 837P (Professional).',
          'Diagnosis pointers connect each service line to its documented clinical reason.',
        ],
      },
      intermediate: {
        heading: 'Rendering vs. Billing Provider & Place of Service',
        body: 'The rendering provider is the individual clinician who performed the care; the billing provider is the legal group or entity receiving payment. Place of service identifies the physical setting.',
        keyPoints: [
          'Mismatching rendering vs. group NPIs can delay credentialing or payment routing.',
          'Always verify payer-specific guidelines for CMS-1500 box completion via official NUCC/CMS manuals.',
        ],
      },
      professional: {
        heading: 'Line-Level Integrity & Official Instructions',
        body: 'Even though most US professional claims transmit electronically, staff still speak in "CMS-1500 logic" when troubleshooting pointers, modifiers, and provider blocks.',
        operationalFocus: [
          'Consult official NUCC CMS-1500 instruction manuals when validating unusual scenarios.',
          'Verify whether an encounter requires a separate facility claim in hospital-owned clinics.',
        ],
      },
      expert: {
        heading: 'Multi-Site Group Billing & Taxonomy Precision',
        body: 'Large physician groups manage separate service facility location records, provider taxonomy indicators, and payer-specific enrollment links inside Practice Management tables to keep 837P routing clean.',
        strategicConsiderations: [
          'Audit provider enrollment effective dates against billing/rendering claim mappings quarterly.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-44-groups',
        title: 'Conceptual Data Groups (Professional Claim)',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule044-groups' },
          {
            type: 'warning-compliance',
            title: 'Conceptual Educational Summary Only',
            body: 'No copyrighted CMS-1500 paper form artwork or official box-by-box instructions are reproduced here. Verify current official completion rules via NUCC and CMS manuals.',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-professional-claim', 'term-cms-1500', 'term-npi'] },
          {
            type: 'key-takeaways',
            items: [
              'CMS-1500 is the US paper layout for professional claims (electronic 837P concept).',
              'Core data groups cover patient/insured, diagnoses, service lines, and provider identifiers.',
              'Diagnosis pointers explicitly link each billed service line to its clinical reason.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule044-groups',
        caption: 'Four Logical Sections of a US Professional Claim (Conceptual)',
        headers: ['Section Group', 'Purpose', 'Key Conceptual Elements'],
        rows: [
          ['Patient & Insured', 'Identifies care recipient & policyholder', 'Names, DOB, member ID, subscriber relationship'],
          ['Clinical Diagnoses', 'Explains why care was provided', 'ICD-10-CM diagnosis codes (reference order)'],
          ['Service Lines', 'Details what services were delivered', 'Date, POS, procedure/supply code, modifiers, units, diagnosis pointer, charge'],
          ['Provider Identity', 'Shows who provided & who bills', 'Rendering clinician NPI vs. billing group NPI/Tax ID & service location'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-professional-claim', 'term-cms-1500', 'term-npi'],
    terminologyHighlights: [
      { abbr: 'NUCC', term: 'National Uniform Claim Committee', note: 'US committee overseeing maintenance of the CMS-1500 claim layout reference.' },
    ],
    relatedLessons: ['ule-043', 'ule-045', 'ule-046'],
    assessmentReferences: ['asmt-08-claims-edi-submission'],
    flashcards: [
      { id: 'fc-044-1', front: 'What is the US electronic counterpart concept to CMS-1500?', back: 'The 837P (Professional) electronic claim transaction concept.', category: 'Claims Formats' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-044-1',
        prompt: 'What is the role of a diagnosis pointer on a US professional claim?',
        options: [
          'It links each service line to the specific documented diagnosis code(s) supporting it',
          'It lists the payer’s mailing ZIP code',
          'It replaces the patient’s member ID',
          'It calculates the clinic’s rent overhead',
        ],
        correctIndex: 0,
        explanation: 'Diagnosis pointers tie every procedure or service line directly to its documented clinical reason.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_CLAIMS, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers', 'Medicare', 'Medicaid', 'Commercial'],
    governance: GOV_BATCH4,
  },
  {
    lessonId: 'ule-045',
    slug: 'institutional-claims-ub-04-overview',
    title: 'Institutional Claims and UB-04 Overview',
    summary:
      'Conceptual overview of US institutional claims, UB-04 (CMS-1450), Type of Bill, revenue codes, admission/discharge context, and facility billing scope—no proprietary form artwork.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-15',
      domainSlug: 'claims-creation-cms1500-ub04',
      domainTitle: 'Claims Creation, CMS-1500 and UB-04',
      departmentGroup: 'Claims & Electronic Exchange',
      categoryId: 'cat-15-b',
      topicId: 'top-15-2',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 19,
    oneLineDefinition:
      'In the United States, institutional claims (UB-04 / CMS-1450 paper layout; electronic 837I concept) are used by hospitals, skilled nursing facilities, and other institutions to bill facility resources.',
    learningObjectives: [
      'Identify facilities that submit US institutional claims.',
      'Explain the conceptual roles of Type of Bill (TOB) and Revenue Codes.',
      'Recognize key facility context concepts such as admission/discharge indicators and electronic 837I.',
    ],
    whatYouShouldStudyFirst: 'Review Professional Claims and CMS-1500 Overview (ule-044).',
    whatComesNext: 'Continue to Professional vs. Institutional Billing and Claim Selection (ule-046).',
    prerequisites: ['ule-044'],
    previousLessonId: 'ule-044',
    nextLessonId: 'ule-046',
    explanations: {
      simple: {
        heading: 'How a Hospital Bills for Its Building, Staff & Equipment',
        body: 'When someone goes to a hospital emergency room or stays overnight, the hospital uses a special institutional claim to bill for the room, nursing care, equipment, and lab department—separate from the doctor’s own professional fee.',
      },
      beginner: {
        heading: 'Key Institutional Building Blocks',
        body: 'Institutional claims organize charges around hospital departments (revenue codes) and care classification (Type of Bill) rather than only individual physician visits.',
        keyPoints: [
          'Paper layout names: UB-04 (also called CMS-1450).',
          'Electronic counterpart concept: HIPAA 837I (Institutional).',
          'Type of Bill shows facility type, care setting, and claim frequency (e.g., original vs. replacement).',
        ],
      },
      intermediate: {
        heading: 'Revenue Codes & Facility Context',
        body: 'Revenue codes tell the insurer which facility department/cost center incurred the charge. Admission, discharge, occurrence, and condition indicators give context for inpatient or outpatient episodes.',
        keyPoints: [
          'Exact valid codes and bill-type combinations come from official NUBC/CMS references.',
          'Do not memorize invented numeric examples—always verify current active code lists.',
        ],
      },
      professional: {
        heading: 'Hospital Charge Master & Claim Alignment',
        body: 'Institutional claims draw directly from the facility Charge Master (CDM); department mapping mistakes immediately distort revenue codes and trigger payer edits.',
        operationalFocus: [
          'Verify statement covers period (from/through dates) and frequency indicator before release.',
          'Coordinate HIM inpatient coding with billing when discharge status affects adjudication.',
        ],
      },
      expert: {
        heading: 'Complex Episode Grouping & Regulatory Integrity',
        body: 'Inpatient and outpatient institutional payments often interact with grouping methodologies, condition/value indicators, and separate professional bills—requiring strong revenue integrity governance.',
        strategicConsiderations: [
          'Verify annual NUBC/CMS institutional guideline updates prior to effective dates.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-45-elements',
        title: 'Core Conceptual Elements of UB-04 / CMS-1450',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule045-elements' },
          {
            type: 'warning-compliance',
            title: 'Conceptual Overview — No Official Form Artwork or Code Tables',
            body: 'This lesson presents conceptual terminology only. It does NOT reproduce UB-04 form artwork, proprietary NUBC code tables, or official locator instructions.',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-institutional-claim', 'term-ub-04', 'term-revenue-code', 'term-type-of-bill'] },
          {
            type: 'key-takeaways',
            items: [
              'UB-04 (CMS-1450) is the US institutional claim format (electronic 837I concept).',
              'Type of Bill classifies facility type, care setting, and submission frequency.',
              'Revenue codes identify which hospital department or room category provided the facility resource.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule045-elements',
        caption: 'Key Conceptual Components of US Institutional Claims',
        headers: ['Concept', 'Role on Institutional Claim', 'Why It Matters'],
        rows: [
          ['Type of Bill (TOB)', 'Facility type, care class & frequency status', 'Distinguishes inpatient/outpatient and original vs. replacement'],
          ['Revenue Code', 'Hospital department / accommodation cost center', 'Groups facility charges cleanly for payer review'],
          ['Statement Period', 'From/through dates of episode', 'Establishes care window for multi-day stays'],
          ['Admission / Discharge', 'Clinical episode entry and exit context', 'Affects inpatient vs. outpatient billing edits'],
          ['Occurrence / Condition', 'Contextual episode events (conceptual)', 'Explains special situations required by payer rules'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-institutional-claim', 'term-ub-04', 'term-revenue-code', 'term-type-of-bill'],
    terminologyHighlights: [
      { abbr: 'TOB', term: 'Type of Bill', note: 'Structured indicator of facility type, bill class, and claim frequency.' },
      { abbr: 'CMS-1450', term: 'UB-04 Alternate Name', note: 'Official alternate designation for the US UB-04 institutional claim form.' },
    ],
    relatedLessons: ['ule-044', 'ule-046', 'ule-054'],
    assessmentReferences: ['asmt-08-claims-edi-submission'],
    flashcards: [
      { id: 'fc-045-1', front: 'What is another official name for UB-04?', back: 'CMS-1450 (US institutional claim layout).', category: 'Claims Formats' },
      { id: 'fc-045-2', front: 'What does a revenue code represent on an institutional claim?', back: 'The hospital department, room category, or cost center where a facility charge occurred.', category: 'Claims Formats' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-045-1',
        prompt: 'Which claim concept tells the payer whether an institutional claim is an original submission or a replacement?',
        options: [
          'Type of Bill (frequency indicator)',
          'Patient ZIP code',
          'Diagnosis pointer letter',
          'Rendering clinician phone number',
        ],
        correctIndex: 0,
        explanation: 'Type of Bill includes the claim frequency indicator distinguishing original, replacement, or voided institutional claims.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_CLAIMS, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['Medicare', 'Medicaid', 'Commercial'],
    governance: GOV_BATCH4,
  },
  {
    lessonId: 'ule-046',
    slug: 'professional-vs-institutional-billing-claim-selection',
    title: 'Professional vs. Institutional Billing and Claim Selection',
    summary:
      'Compares US professional (CMS-1500/837P) and institutional (UB-04/837I) billing side by side, including split-billing episodes where a single hospital visit creates both claims.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-15',
      domainSlug: 'claims-creation-cms1500-ub04',
      domainTitle: 'Claims Creation, CMS-1500 and UB-04',
      departmentGroup: 'Claims & Electronic Exchange',
      categoryId: 'cat-15-a',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Professional claims bill individual clinician services while institutional claims bill facility resources—and many US hospital encounters legitimately generate one of each.',
    learningObjectives: [
      'Compare professional and institutional claims across senders, focus, and core elements.',
      'Explain why one hospital visit can result in two distinct, non-duplicate claims.',
      'Avoid selecting the wrong claim format when routing encounters.',
    ],
    whatYouShouldStudyFirst: 'Review Institutional Claims and UB-04 Overview (ule-045).',
    whatComesNext: 'Continue to Introduction to EDI in Healthcare (ule-047).',
    prerequisites: ['ule-044', 'ule-045'],
    previousLessonId: 'ule-045',
    nextLessonId: 'ule-047',
    explanations: {
      simple: {
        heading: 'The Doctor Bill and the Hospital Bill',
        body: 'After an ER visit, patients often receive two bills: one for the hospital’s room, nursing, and equipment (institutional), and one for the doctor who examined them (professional). That is normal split billing—not a mistake or double charge.',
      },
      beginner: {
        heading: 'Choosing the Right Format',
        body: 'Independent clinics and individual clinicians send professional claims; hospitals and licensed facilities send institutional claims for facility overhead and department resources.',
        keyPoints: [
          'Professional = CMS-1500 / 837P concept (clinician service).',
          'Institutional = UB-04 (CMS-1450) / 837I concept (facility resources).',
          'Separate professional and institutional claims for the same hospital visit are legitimate.',
        ],
      },
      intermediate: {
        heading: 'Preventing Format-Mismatch Rejections',
        body: 'Routing an institutional revenue-coded service onto a professional format—or vice versa—causes immediate clearinghouse rejections or payer denials.',
        keyPoints: [
          'Verify provider enrollment type (individual/group vs. facility) before setting default claim routes.',
          'Confirm hospital-owned outpatient clinics follow current payer rules for split vs. single billing.',
        ],
      },
      professional: {
        heading: 'Coordinating Patient Communication on Split Claims',
        body: 'Front-desk and financial counseling staff prevent confusion by explaining upfront that a hospital procedure may generate separate physician and facility statements.',
        operationalFocus: [
          'Reconcile both claim streams separately without assuming one duplicates the other.',
          'Escalate provider-type configuration discrepancies to IT/enrollment promptly.',
        ],
      },
      expert: {
        heading: 'Integrated Delivery Network Governance',
        body: 'Health systems align physician-group billing entities and hospital departments around unified coding, date-of-service synchronization, and transparent patient statements to protect trust and reduce call volume.',
        strategicConsiderations: [
          'Verify payer-specific hospital-outpatient billing requirements annually.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-46-compare',
        title: 'Side-by-Side Conceptual Comparison',
        blocks: [
          { type: 'diagram', diagramId: 'diag-ule046-prof-inst' },
          { type: 'glossary-ref', termIds: ['term-professional-claim', 'term-institutional-claim', 'term-cms-1500', 'term-ub-04'] },
          {
            type: 'key-takeaways',
            items: [
              'Professional claims bill clinician services; institutional claims bill facility resources.',
              'One hospital encounter can produce both a professional and an institutional claim legitimately.',
              'Always match the claim format to provider enrollment and service setting.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [
      {
        id: 'diag-ule046-prof-inst',
        kind: 'professional-vs-institutional-claim',
        title: 'Professional (CMS-1500) vs. Institutional (UB-04) Claim Selection',
        description: 'Conceptual side-by-side comparison of senders, billing focus, data groups, and electronic counterparts.',
        caption: 'United States conceptual summary only. Does not reproduce official paper claim forms or proprietary code lists.',
        accessibleSummary: 'Left panel summarizes Professional Claim (CMS-1500, 837P concept) for physicians and clinics; right panel summarizes Institutional Claim (UB-04 / CMS-1450, 837I concept) for hospitals and facilities.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-professional-claim', 'term-institutional-claim', 'term-cms-1500', 'term-ub-04'],
    terminologyHighlights: [],
    relatedLessons: ['ule-044', 'ule-045', 'ule-047'],
    assessmentReferences: ['asmt-08-claims-edi-submission'],
    flashcards: [
      { id: 'fc-046-1', front: 'Why might a patient receive two claims after one ER visit?', back: 'One institutional claim covers hospital facility resources and one professional claim covers the physician’s services.', category: 'Claims Selection' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-046-1',
        prompt: 'A standalone physical therapy clinic bills for individual therapist evaluation sessions. Which US claim format typically applies?',
        options: [
          'Professional claim (CMS-1500 / 837P concept)',
          'Institutional inpatient stay claim only',
          'Paper pharmacy prescription slip',
          'Clearinghouse acknowledgement file',
        ],
        correctIndex: 0,
        explanation: 'Independent therapy clinics bill individual clinician services on professional claims.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_CLAIMS, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers', 'Medicare', 'Medicaid', 'Commercial'],
    governance: GOV_BATCH4,
  },
];
