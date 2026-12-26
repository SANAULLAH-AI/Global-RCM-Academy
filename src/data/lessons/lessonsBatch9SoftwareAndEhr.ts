import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH9_MD30 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending Health IT & RCM Software Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-24',
  nextReview: '2027-06-24',
  changeNote:
    'Authored in Curriculum Batch 9 (Prompt 19). United States-focused conceptual EHR, EMR, PM, and billing software education. No invented vendor capabilities, pricing, certifications, or unverified specs.',
  reviewChecklistComplete: true,
};

const CIT_ACADEMY_US = {
  id: 'cit-b9s-academy-us',
  title: 'Global RCM Academy Original Educational Synthesis',
  publisher: 'Global RCM Academy',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-24',
  notes: 'Original illustrative workflow synthesis strictly for educational use; not vendor documentation.',
};

const CIT_ONC = {
  id: 'cit-b9s-onc-astp',
  title: 'ONC / ASTP HealthIT.gov Interoperability & Standards Portal (Pending Verification)',
  publisher: 'Assistant Secretary for Technology Policy / ONC',
  url: 'https://www.healthit.gov/',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  notes: 'Official US health IT portal; pending human verification and URL check inside CMS governance.',
};

const CIT_HL7 = {
  id: 'cit-b9s-hl7-fhir',
  title: 'HL7 International & FHIR Documentation Portal (Pending Verification)',
  publisher: 'HL7 International',
  url: 'https://www.hl7.org/fhir/',
  classification: 'official-guidance' as const,
  jurisdiction: 'Global',
  notes: 'Link-only educational reference to official HL7/FHIR standards documentation; pending human verification.',
};

/**
 * Curriculum Batch 9 — Part A:
 * Domain md-30 — EHR, EMR, Practice Management and Billing Software
 * Lessons: ule-120 through ule-127 (8 original US-primary, globally aware lessons).
 */
export const LESSONS_BATCH9_SOFTWARE_AND_EHR: UniversalLessonRecord[] = [
  // 1. ule-120
  {
    lessonId: 'ule-120',
    slug: 'introduction-to-ehr-and-emr-systems',
    title: 'Introduction to Electronic Health Records and Electronic Medical Records',
    summary:
      'Introduces how Electronic Health Records (EHRs) and Electronic Medical Records (EMRs) replace paper charts, support clinical care and revenue cycle dependencies, and fit inside a broader ecosystem of healthcare software.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-30',
      domainSlug: 'ehr-emr-pm-billing-software',
      domainTitle: 'EHR, EMR, Practice Management and Billing Software',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-30-a',
      topicId: 'top-30-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'EHRs and EMRs are digital clinical record systems that store patient encounters, histories, orders, and results—forming the factual source that downstream medical coding and billing workflows depend on.',
    learningObjectives: [
      'Define the core purpose of digital clinical record systems (EHR and EMR) in healthcare delivery and RCM.',
      'Identify the major software roles inside a connected healthcare technology ecosystem.',
      'Explain why product terminology, bundled modules, and workflows vary across vendors and countries.',
    ],
    whatYouShouldStudyFirst: 'Review Management Dashboards, Reporting, and Financial Governance (ule-119).',
    whatComesNext: 'Continue to EHR vs EMR: Differences, Capabilities and Healthcare Use Cases (ule-121).',
    prerequisites: ['ule-119'],
    previousLessonId: 'ule-119',
    nextLessonId: 'ule-121',
    explanations: {
      simple: {
        heading: 'From Paper Folders to Connected Digital Charts',
        body: 'Instead of keeping thick paper folders in a clinic cabinet, healthcare teams use digital charts (EMRs and EHRs) so authorized clinicians and staff can record visits, check results, and hand off information safely.',
        analogy: 'Like moving from a single-office filing cabinet to a secure digital library with checked access keys.',
      },
      beginner: {
        heading: 'Why Billing Teams Care About Clinical Software',
        body: 'Every accurate claim starts with accurate clinical and administrative records. Even when billing staff work in a Practice Management (PM) or billing module, they rely on signed encounter notes, diagnoses, orders, and dates documented inside the clinical record.',
        keyPoints: [
          'Core system categories include EHR/EMR, PM software, billing platforms, clearinghouses, patient portals, eligibility tools, and interoperability layers.',
          'Some vendors bundle several functions in one suite; others connect separate "best-of-breed" tools via interfaces.',
        ],
      },
      intermediate: {
        heading: 'Established Capabilities vs. Implementation Realities',
        body: 'Modern systems commonly support templates, problem lists, orders, e-prescribing, medication lists, patient portals, and charge-capture handoffs—yet how cleanly those features work depends heavily on local configuration, specialty templates, and staff training.',
        keyPoints: [
          'In the US, certification and interoperability expectations are guided in part by ASTP/ONC frameworks.',
          'Outside the US, national health record models, payer billing structures, and privacy laws differ significantly.',
        ],
      },
      professional: {
        heading: 'Operational Stewardship of Clinical Source Data',
        body: 'RCM leaders treat the EHR/EMR as the clinical source of truth for encounter documentation while maintaining clear separation between clinical authoring responsibilities and administrative billing edits.',
        operationalFocus: [
          'Distinguish vendor software capabilities from local organizational configuration and written SOPs.',
          'Never infer that two clinics using the same product name run identical screens, templates, or interfaces.',
        ],
      },
      expert: {
        heading: 'Architecture & Governance Perspective',
        body: 'Strategic health IT governance evaluates clinical usability, data integrity, interoperability standards, audit logging, and vendor lock-in alongside total revenue-cycle friction—not merely software licensing cost.',
        strategicConsiderations: [
          'Recognize trade-offs between all-in-one suites (simpler handoffs) and modular ecosystems (specialized tools, higher interface maintenance).',
          'Require verified source documentation before relying on any vendor capability, integration, or compliance claim.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-120-1',
        title: 'The Healthcare Software Ecosystem',
        subtitle: 'Mapping clinical, administrative, exchange, and billing systems',
        blocks: [
          {
            type: 'paragraph',
            text: 'No single label captures every healthcare software tool in use today. Established core categories—EHR, EMR, PM, billing platforms, clearinghouses, portals, eligibility tools, and interoperability services—may appear as separate products or bundled inside one platform.',
          },
          { type: 'diagram', diagramId: 'diag-120-ecosystem' },
          { type: 'comparison-table', tableId: 'tbl-120-ecosystem' },
          { type: 'glossary-ref', termIds: ['term-ehr', 'term-emr', 'term-practice-management-system', 'term-patient-portal', 'term-clearinghouse'] },
        ],
      },
      {
        id: 'sec-120-2',
        title: 'Global Context & Product Variation',
        blocks: [
          {
            type: 'professional-note',
            title: 'Established Capability vs. Vendor Marketing',
            body: 'Always distinguish established functional categories (what a type of system is designed to do) from illustrative examples and vendor-specific product claims. Features, integrations, pricing, and certifications vary by product version, specialty, payer, and country—verify specific capabilities using current official vendor documentation.',
          },
          { type: 'worked-example', exampleId: 'ex-120-clinic-stack' },
          {
            type: 'key-takeaways',
            items: [
              'EHR/EMR systems serve as the clinical source of truth that downstream coding and billing depend on.',
              'Administrative, clinical, connectivity, and patient-facing functions can be bundled or integrated separately.',
              'US workflows serve as the primary context here; national record systems and billing rules vary worldwide.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-120-clinic-stack',
        title: 'How One Fictional Outpatient Clinic Connects Its Core Systems',
        scenarioLabel: 'Illustrative Example — Cedar Ridge Outpatient Clinic (US)',
        context: 'A fictional multi-specialty clinic uses a bundled cloud EHR/PM platform plus an external clearinghouse and patient portal.',
        steps: [
          { label: 'Pre-Visit', detail: 'Patient updates address and uploads a new insurance card through the Patient Portal; front desk verifies details in the PM module.' },
          { label: 'Clinical Visit', detail: 'Clinician records vitals, narrative note, orders, and assessment in the EHR module.' },
          { label: 'Handoff', detail: 'Signed encounter feeds the charge-review queue inside the Billing/PM layer.' },
          { label: 'Transmission', detail: 'Clearinghouse routes outbound claims and returns acknowledgements and electronic remittance files.' },
        ],
        outcome: 'Each system plays a distinct role, and one weak handoff (such as an unverified insurance ID) delays downstream payment even when every tool is online.',
        educationalNote: 'Fictional workflow example only—real clinic stacks vary widely by vendor, size, and country.',
      },
    ],
    tables: [
      {
        id: 'tbl-120-ecosystem',
        caption: 'Core Healthcare Software Categories & Primary RCM Role',
        headers: ['System Category', 'Primary Function', 'Key Users', 'Billing / RCM Dependency'],
        rows: [
          ['EHR / EMR', 'Clinical charting, orders, results, problem lists', 'Clinicians, nurses, HIM/CDI', 'Provides signed documentation supporting services'],
          ['Practice Management (PM)', 'Scheduling, registration, demographics, insurance', 'Front desk, access teams', 'Supplies patient, subscriber, and visit metadata'],
          ['Billing Platform', 'Charge entry, scrubbing, claim build, AR tracking', 'Billers, coders, AR teams', 'Turns verified encounters into compliant claims'],
          ['Clearinghouse', 'Transaction routing, edits, acknowledgements, ERA', 'Billing & EDI specialists', 'Connects clinic systems to multiple payer gateways'],
          ['Patient Portal', 'Self-service intake, messages, statements', 'Patients & access staff', 'Reduces manual entry when verified properly'],
          ['Eligibility Tool', 'Real-time/batch coverage & benefit inquiries', 'Registration & financial clearance', 'Flags inactive plans before services occur'],
          ['Interoperability Layer', 'APIs, HL7/FHIR exchange, data mapping', 'IT, interface analysts', 'Keeps separate systems aligned safely'],
        ],
        footnote: 'Categories overlap in all-in-one suites. Exact module names differ by software vendor and healthcare market.',
      },
    ],
    diagrams: [
      {
        id: 'diag-120-ecosystem',
        kind: 'ehr-pm-billing-ecosystem',
        title: 'EHR, Practice Management & Billing Software Ecosystem Map',
        description: 'Conceptual relationship between patient-facing, clinical, administrative, interoperability, clearinghouse, and payer systems.',
        caption: 'Conceptual educational map showing functional separation; organizations may run bundled suites or interfaced systems.',
        accessibleSummary: 'Patient Portal connects to EHR and PM systems, which feed an Interoperability Layer using APIs, HL7/FHIR, and data mapping into the Billing Engine, Clearinghouse, and Payers; PM also triggers Eligibility checks.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-ehr', 'term-emr', 'term-practice-management-system', 'term-patient-portal', 'term-clearinghouse'],
    terminologyHighlights: [
      { abbr: 'EHR', term: 'Electronic Health Record', glossaryId: 'term-ehr', note: 'Longitudinal, interoperable multi-setting chart.' },
      { abbr: 'EMR', term: 'Electronic Medical Record', glossaryId: 'term-emr', note: 'Digital chart focused primarily inside one practice.' },
      { abbr: 'PM', term: 'Practice Management System', glossaryId: 'term-practice-management-system', note: 'Scheduling, registration, and billing operations.' },
    ],
    relatedLessons: ['ule-121', 'ule-122', 'ule-125'],
    assessmentReferences: ['asmt-13-ehr-pm-ai-automation'],
    flashcards: [
      { id: 'fc-120-1', front: 'Which software category serves as the clinical source of truth for encounter notes?', back: 'The EHR or EMR system.', category: 'Systems' },
      { id: 'fc-120-2', front: 'Do all healthcare organizations buy EHR, PM, and billing as separate products?', back: 'No—some use integrated suites while others connect separate products via interfaces.', category: 'Architecture' },
      { id: 'fc-120-3', front: 'Why should staff verify vendor documentation before assuming a feature exists?', back: 'Capabilities, integrations, and terminology differ significantly across vendors, versions, and countries.', category: 'Governance' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-120-1',
        prompt: 'Which system primarily manages appointment scheduling, patient demographics, and insurance details?',
        options: ['Practice Management (PM) system', 'Optical Character Recognition (OCR)', 'Medical imaging archive only', 'Lab analyzer firmware'],
        correctIndex: 0,
        explanation: 'Practice Management systems anchor front-desk administrative workflows, registration, insurance entry, and billing coordination.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ONC, CIT_ACADEMY_US],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Educational synthesis using fictional workflow examples. Source URLs pending CMS human verification.',
    governance: GOV_BATCH9_MD30,
  },

  // 2. ule-121
  {
    lessonId: 'ule-121',
    slug: 'ehr-vs-emr-differences-and-use-cases',
    title: 'EHR vs EMR: Differences, Capabilities and Healthcare Use Cases',
    summary:
      'Clarifies the functional distinction between EMRs and EHRs, explains why the labels are frequently blurred in everyday use, and compares realistic single-clinic versus multi-setting healthcare use cases.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-30',
      domainSlug: 'ehr-emr-pm-billing-software',
      domainTitle: 'EHR, EMR, Practice Management and Billing Software',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-30-a',
      topicId: 'top-30-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 15,
    oneLineDefinition:
      'An EMR is a digital chart centered on a single clinic or organization, whereas an EHR is designed to share a fuller longitudinal health record securely across multiple providers and care settings.',
    learningObjectives: [
      'Contrast EMR and EHR across scope, interoperability, care-team sharing, and typical use cases.',
      'Explain why job postings and vendor brochures sometimes use "EMR" and "EHR" interchangeably.',
      'Identify the right questions to ask when evaluating actual system capabilities instead of marketing labels.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Electronic Health Records and Electronic Medical Records (ule-120).',
    whatComesNext: 'Continue to Practice Management Systems and Medical Billing Software (ule-122).',
    prerequisites: ['ule-120'],
    previousLessonId: 'ule-120',
    nextLessonId: 'ule-122',
    explanations: {
      simple: {
        heading: 'One Clinic Notebook vs. a Shared Health Passport',
        body: 'An EMR stays mostly inside one doctor’s office, like a digital notebook for that clinic. An EHR works more like a shared passport that authorized hospitals, labs, and specialists can exchange safely.',
        analogy: 'A single-branch library card catalog versus an interconnected regional library network.',
      },
      beginner: {
        heading: 'Functional Differences Matter More Than Names',
        body: 'By textbook definition, EMRs support charting inside one practice, while EHRs support longitudinal cross-organization exchange. In real clinics, however, staff and vendors often say "EMR" when they mean an EHR—and vice versa.',
        keyPoints: [
          'Always ask: Can it exchange standardized clinical summaries externally? How does it connect to labs, imaging, and billing?',
          'Both systems still require accurate user entry, access controls, and backups.',
        ],
      },
      intermediate: {
        heading: 'Use Cases Across Care Settings',
        body: 'Small independent outpatient offices may operate efficiently on lighter ambulatory systems, whereas multi-hospital networks, accountable-care models, and complex referral hubs depend heavily on interoperable EHR architectures.',
        keyPoints: [
          'Interoperability requires both technical capability (e.g., HL7/FHIR) and partner agreements/governance.',
          'External data received into an EHR still needs clinical reconciliation to avoid duplicate or outdated entries.',
        ],
      },
      professional: {
        heading: 'RCM Implications of EMR vs. EHR Scope',
        body: 'When referring clinics share standardized summaries, specialists receive prior diagnoses, imaging context, and authorization paperwork faster—reducing incomplete-intake delays, repeated tests, and missing documentation holds.',
        operationalFocus: [
          'Verify whether referral attachments arrive as structured data or flat scanned PDFs requiring manual indexing.',
          'Audit duplicate patient records created during cross-site registration or external record merges.',
        ],
      },
      expert: {
        heading: 'Evaluating True Interoperability Maturity',
        body: 'Do not confuse regulatory certification or an "EHR" badge with effortless day-to-day data exchange. Evaluate live workflow latency, data reconciliation burden, patient matching accuracy, and downstream coding usability.',
        strategicConsiderations: [
          'Assess how national health-information networks and regional rules shape EHR requirements across jurisdictions.',
          'Distinguish established EHR interoperability standards from emerging AI summarization add-ons.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-121-1',
        title: 'Side-by-Side Comparison: EMR vs. EHR',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-121-emr-vs-ehr' },
          {
            type: 'common-mistakes',
            items: [
              { mistake: 'Assuming a system labeled "EHR" automatically exchanges data with every hospital and payer.', reality: 'Actual exchange depends on standards support, vendor configuration, interface agreements, and security onboarding.' },
              { mistake: 'Rejecting a job posting or tool because it says "EMR" instead of "EHR".', reality: 'Industry speech frequently mixes the terms—evaluate actual functional scope and daily tasks.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-ehr', 'term-emr', 'term-interoperability'] },
        ],
      },
      {
        id: 'sec-121-2',
        title: 'Practical Use Cases',
        blocks: [
          { type: 'worked-example', exampleId: 'ex-121-referral' },
          {
            type: 'key-takeaways',
            items: [
              'EMR emphasizes single-organization clinical charting; EHR emphasizes interoperable longitudinal sharing.',
              'Industry usage often blends both terms—always verify actual technical exchange capabilities.',
              'Clean cross-setting data lowers intake friction, though received records still require reconciliation.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-121-referral',
        title: 'Referral Intake: Standalone Chart vs. Interoperable Summary',
        scenarioLabel: 'Illustrative Example — Fictional Orthopedic Referral (US)',
        context: 'A fictional patient is referred from a primary clinic to an orthopedic specialist for persistent knee pain.',
        steps: [
          { label: 'Single-Clinic Chart Only', detail: 'Staff print or fax prior notes and imaging reports; orthopedic front desk scans PDFs and manually types details into intake.' },
          { label: 'Interoperable EHR Exchange', detail: 'Authorized structured summary and referral metadata transmit digitally to the specialist inbox, where staff verify patient match and coverage.' },
          { label: 'RCM Impact', detail: 'Faster access to documented conservative care helps authorization teams assemble complete packets without delaying scheduling.' },
        ],
        outcome: 'Broader exchange reduces re-keying and fax lag—provided patient matching, security permissions, and coverage verification are still performed.',
        educationalNote: 'Illustrative comparison only; actual referral workflows vary by region, specialty, and payer rules.',
      },
    ],
    tables: [
      {
        id: 'tbl-121-emr-vs-ehr',
        caption: 'Functional Comparison: EMR vs. EHR (Conceptual)',
        headers: ['Dimension', 'EMR (Narrower Concept)', 'EHR (Broader Concept)', 'RCM Operational Impact'],
        rows: [
          ['Primary Scope', 'Single clinic or practice', 'Multiple providers & care settings', 'Affects referral & prior-auth document availability'],
          ['External Sharing', 'Often limited to exports/faxes', 'Designed for standards-based exchange', 'Reduces duplicate intake and missing history'],
          ['Patient Longitudinal View', 'Visits inside one organization', 'Longer history across participating sites', 'Supports complete clinical context for documentation'],
          ['Terminology Reality', 'Often used casually for EHR too', 'Sometimes applied to basic cloud charts', 'Evaluate real features, never just the product name'],
        ],
        footnote: 'Definitions synthesized from general US health IT educational concepts (ASTP/ONC). Products vary widely.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-ehr', 'term-emr', 'term-interoperability'],
    terminologyHighlights: [
      { abbr: 'EMR', term: 'Electronic Medical Record', glossaryId: 'term-emr', note: 'Single-practice digital medical chart.' },
      { abbr: 'EHR', term: 'Electronic Health Record', glossaryId: 'term-ehr', note: 'Broader interoperable digital health record.' },
    ],
    relatedLessons: ['ule-120', 'ule-122', 'ule-126'],
    assessmentReferences: ['asmt-13-ehr-pm-ai-automation'],
    flashcards: [
      { id: 'fc-121-1', front: 'What is the core textbook difference between EMR and EHR?', back: 'EMR focuses on one clinic’s digital chart; EHR is designed for broader longitudinal sharing across care settings.', category: 'Concepts' },
      { id: 'fc-121-2', front: 'Does an EHR label guarantee plug-and-play sharing with every outside clinic?', back: 'No—real exchange requires compatible standards, agreements, mapping, and security setup.', category: 'Interoperability' },
      { id: 'fc-121-3', front: 'Why might external data inside an EHR still need staff review?', back: 'To confirm patient matching, remove duplicates, and reconcile outdated medications or coverage details.', category: 'Data Quality' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-121-1',
        prompt: 'A small clinic wants to verify whether a vendor’s system can exchange structured summaries with a regional hospital. What is the best approach?',
        options: [
          'Ask specifically about supported standards, live trading-partner connections, mapping, and testing—not just whether it is called an EHR',
          'Assume any product with "EHR" in its name exchanges everything automatically',
          'Avoid asking about data exchange until after go-live',
          'Rely solely on social media slogans',
        ],
        correctIndex: 0,
        explanation: 'Marketing labels are blurred in practice; technical verification confirms actual interoperability capabilities.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ONC, CIT_ACADEMY_US],
    jurisdiction: 'Global (US Terminology Highlighted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Educational synthesis pending CMS human verification of referenced official portals.',
    governance: GOV_BATCH9_MD30,
  },

  // 3. ule-122
  {
    lessonId: 'ule-122',
    slug: 'practice-management-and-billing-software',
    title: 'Practice Management Systems and Medical Billing Software',
    summary:
      'Breaks down the administrative modules inside Practice Management (PM) systems and dedicated medical billing platforms—from scheduling and demographics through charge review, claim scrubbing, remittance posting, and reporting.',
    lessonType: 'software-tutorial',
    taxonomy: {
      domainId: 'md-30',
      domainSlug: 'ehr-emr-pm-billing-software',
      domainTitle: 'EHR, EMR, Practice Management and Billing Software',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-30-a',
      topicId: 'top-30-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Practice Management and billing software organize the administrative and financial lifecycle of a healthcare practice—linking patient registration, scheduling, charges, claims, payments, and operational reporting.',
    learningObjectives: [
      'List the core functional modules inside typical PM systems and dedicated billing platforms.',
      'Explain the difference between standalone PM, integrated EHR/PM suites, and third-party revenue cycle platforms.',
      'Recognize how master-file setup errors inside billing software cause recurring claim rejections.',
    ],
    whatYouShouldStudyFirst: 'Review EHR vs EMR: Differences, Capabilities and Healthcare Use Cases (ule-121).',
    whatComesNext: 'Continue to Patient Scheduling, Registration and Front-Desk System Workflows (ule-123).',
    prerequisites: ['ule-121'],
    previousLessonId: 'ule-121',
    nextLessonId: 'ule-123',
    explanations: {
      simple: {
        heading: 'The Office Engine Behind Every Appointment and Bill',
        body: 'While clinicians document care in the EHR, the front desk and billing office run schedules, insurance cards, claims, payments, and patient statements inside Practice Management and billing software.',
        analogy: 'Like the reservation desk, accounting ledger, and invoice system of a hotel working behind the scenes.',
      },
      beginner: {
        heading: 'Core PM & Billing Modules',
        body: 'Typical modules include Appointment Scheduling, Patient Registration & Demographics, Insurance/Coverage Profiles, Eligibility Triggers, Charge Entry/Review, Claim Scrubbing, Electronic Submission, Payment Posting (ERA/EOB), AR Follow-Up Queues, Patient Statements, and Operational Reporting.',
        keyPoints: [
          'Integrated suites share one database between EHR and PM; separate systems rely on scheduled or real-time interfaces.',
          'Some larger organizations add specialized RCM analytics or denial-management platforms on top of the core PM.',
        ],
      },
      intermediate: {
        heading: 'Why Master-File Hygiene Drives Billing Quality',
        body: 'Software only performs as cleanly as its master tables—rendering/billing provider IDs, service locations, payer routing IDs, plan types, and fee schedules. One wrong location identifier can stall dozens of claims simultaneously.',
        keyPoints: [
          'Restrict master-file edit permissions to trained administrators with change logs.',
          'Never store unverified or copied payer routing IDs without testing.',
        ],
      },
      professional: {
        heading: 'Evaluating Functional Fit Across Specialties',
        body: 'An outpatient primary-care practice, an ambulatory surgery center, and a hospital-owned billing office configure very different billing engines (professional vs. institutional claim builders, facility fee structures, workqueue routing).',
        operationalFocus: [
          'Separate software-workflow bugs (e.g., broken edit rule) from staff data-entry mistakes during QA.',
          'Maintain documented desk procedures covering screen variations after vendor upgrades.',
        ],
      },
      expert: {
        heading: 'Platform Consolidation vs. Specialized RCM Stacks',
        body: 'Revenue leaders balance single-vendor simplicity against specialized point tools for eligibility, prior auth, coding review, or denial analytics—assessing total maintenance cost, duplicate user logins, interface failure exposure, and data ownership terms.',
        strategicConsiderations: [
          'Require exportable audit trails and clean data exit clauses in vendor contracts.',
          'Do not adopt third-party add-ons without confirming whether core PM/EHR features already cover the need.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-122-1',
        title: 'Comparing PM, Billing Engines & RCM Platforms',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-122-pm-modules' },
          { type: 'glossary-ref', termIds: ['term-practice-management-system', 'term-clearinghouse', 'term-data-mapping', 'term-audit-trail'] },
        ],
      },
      {
        id: 'sec-122-2',
        title: 'Master Tables & Change-Control Discipline',
        blocks: [
          {
            type: 'warning-compliance',
            title: 'No Unapproved Master-File Changes or Invented Vendor Claims',
            body: 'Editing provider identifiers, tax/billing entities, payer routing IDs, or fee tables without authorization can generate mass rejections or billing errors. Exact screen layouts and features vary by vendor product—always confirm current product documentation.',
            jurisdictionNote: 'US professional vs. institutional claim modules differ structurally; international billing platforms vary by national payer design.',
          },
          {
            type: 'key-takeaways',
            items: [
              'PM software anchors scheduling, registration, insurance, charge review, claims, posting, and AR queues.',
              'Dedicated billing/RCM platforms may extend core PM capabilities with specialized analytics or scrubbing.',
              'Accurate master tables and controlled permissions prevent systemic multi-claim errors.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-122-masterfile',
        title: 'Catching a Master-File Setup Mismatch Before Mass Submission',
        scenarioLabel: 'Illustrative Example — Fictional Clinic Site Expansion (US)',
        context: 'A fictional practice opens a second satellite office and adds a new clinic location inside its PM software.',
        steps: [
          { label: 'Draft Claim Test', detail: 'Billing supervisor submits a small controlled test review inside the pre-submission scrubber.' },
          { label: 'Issue Spotted', detail: 'The new location record is missing its verified billing-site mapping, causing edit holds on all draft claims for that site.' },
          { label: 'Root-Cause Fix', detail: 'Authorized admin corrects the master location table with a logged change note instead of hand-editing every claim line.' },
        ],
        outcome: 'One controlled master-table fix prevents repeated claim rejections for the new site.',
        educationalNote: 'Fictional software scenario—actual screen names and setup fields differ by PM vendor.',
      },
    ],
    tables: [
      {
        id: 'tbl-122-pm-modules',
        caption: 'Typical Modules Across PM Systems, Billing Platforms & RCM Suites',
        headers: ['Module', 'Core Administrative Task', 'Primary Output', 'Common Risk if Misconfigured'],
        rows: [
          ['Scheduling', 'Book visits, visit types, provider templates', 'Daily appointment roster', 'Wrong visit type skips required auth/prep'],
          ['Registration', 'Demographics, guarantor, insurance cards', 'Verified patient account', 'Typoed member ID triggers rejections'],
          ['Charge Review', 'Verify captured charges, units, modifiers', 'Claim-ready charge batch', 'Missing or duplicate charge lines'],
          ['Claim Scrubber', 'Pre-submission validation checks', 'Clean claim file or hold queue', 'Over-strict or outdated edit rules'],
          ['Remittance / Posting', 'Apply payments, adjustments, patient balances', 'Balanced ledger & AR status', 'Unapplied cash or misposted adjustments'],
          ['Reporting / Analytics', 'Aging, denial trends, queue volume', 'Operational review views', 'Misleading totals from unmapped sites'],
        ],
        footnote: 'Generic educational categories; vendors may bundle, omit, or rename modules.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-practice-management-system', 'term-clearinghouse', 'term-data-mapping', 'term-audit-trail'],
    terminologyHighlights: [
      { abbr: 'PM', term: 'Practice Management System', glossaryId: 'term-practice-management-system', note: 'Core scheduling, registration, and billing software.' },
      { abbr: 'ERA', term: 'Electronic Remittance Advice', note: 'Digital payer payment and adjustment explanation loaded into billing software.' },
    ],
    relatedLessons: ['ule-120', 'ule-123', 'ule-125'],
    assessmentReferences: ['asmt-13-ehr-pm-ai-automation'],
    flashcards: [
      { id: 'fc-122-1', front: 'Why should master-file edit permissions in PM software be restricted?', back: 'A single mistake in a provider, location, or payer master table can impact dozens or hundreds of claims at once.', category: 'Controls' },
      { id: 'fc-122-2', front: 'What is the advantage of fixing a recurring edit in the master table rather than per claim?', back: 'It resolves the root cause cleanly for all future claims instead of creating repetitive manual rework.', category: 'Operations' },
      { id: 'fc-122-3', front: 'Name three core modules commonly included in a PM system.', back: 'Scheduling, patient registration/demographics, and charge entry/billing (plus posting and reporting).', category: 'PM Modules' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-122-1',
        prompt: 'All 18 draft claims from a newly opened clinic site fail a pre-submission edit for an unmapped location ID. What is the safest first action?',
        options: [
          'Verify and fix the clinic location mapping in the PM master table under change control, then re-scrub',
          'Manually override every claim edit and transmit immediately',
          'Delete the claims and ask patients to self-pay',
          'Create 18 duplicate patient accounts',
        ],
        correctIndex: 0,
        explanation: 'A systemic master-file error should be corrected once at the source and re-validated.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Educational synthesis using generic software descriptions and fictional examples.',
    governance: GOV_BATCH9_MD30,
  },

  // 4. ule-123
  {
    lessonId: 'ule-123',
    slug: 'scheduling-registration-and-front-desk-workflows',
    title: 'Patient Scheduling, Registration and Front-Desk System Workflows',
    summary:
      'Traces how front-desk staff use scheduling screens, patient portals, identity-matching checks, and insurance-entry workflows to prevent duplicate charts, wrong-plan billing, and avoidable front-end denials.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-30',
      domainSlug: 'ehr-emr-pm-billing-software',
      domainTitle: 'EHR, EMR, Practice Management and Billing Software',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-30-a',
      topicId: 'top-30-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Front-desk software workflows capture accurate patient identity, visit details, and active coverage at the first touchpoint—protecting patient safety and preventing downstream billing rework.',
    learningObjectives: [
      'Execute a clean digital scheduling, check-in, and insurance-verification sequence inside PM software.',
      'Explain how duplicate patient records occur and how standardized search protocols prevent them.',
      'Balance patient-portal self-service convenience with staff verification responsibilities.',
    ],
    whatYouShouldStudyFirst: 'Review Practice Management Systems and Medical Billing Software (ule-122).',
    whatComesNext: 'Continue to Clinical Documentation, Encounter Data and Billing Dependencies (ule-124).',
    prerequisites: ['ule-122'],
    previousLessonId: 'ule-122',
    nextLessonId: 'ule-124',
    explanations: {
      simple: {
        heading: 'Getting the First Step Right in the Computer',
        body: 'Typing a patient’s name, birthday, and insurance number accurately at check-in prevents weeks of billing headaches later—just like double-checking your passport name before booking a flight.',
        analogy: 'Checking your boarding pass name carefully before clearing airport security.',
      },
      beginner: {
        heading: 'Front-Desk Workflow Sequence',
        body: 'Typical steps: search existing chart carefully → select correct visit type and provider → capture or confirm demographics and guarantor → scan front/back of insurance card → trigger eligibility check → flag referral or PA needs → check patient in cleanly.',
        keyPoints: [
          'Always search using multiple identifiers (name, DOB, phone/address) before creating a new record.',
          'Patient portal pre-registration saves typing, yet staff must still verify card changes and active status.',
        ],
      },
      intermediate: {
        heading: 'Preventing Duplicate Records & Wrong-Subscriber Errors',
        body: 'Duplicate medical record numbers (MRNs) split clinical history and create safety risks; wrong subscriber relationships or stale plan IDs trigger downstream rejections or denials.',
        keyPoints: [
          'Never use nicknames inside the legal-name field; capture preferred name in its dedicated field if available.',
          'Confirm primary vs. secondary coverage order when patients carry multiple plans or injury-related coverage.',
        ],
      },
      professional: {
        heading: 'Operational Quality Gates at Access',
        body: 'High-performing access teams use structured registration checklists, real-time PM edit alerts (missing group number, blank subscriber DOB), and routine duplicate-chart audits routed to HIM for safe merging.',
        operationalFocus: [
          'Never merge two patient charts casually—follow authorized HIM/identity-verification procedures.',
          'Keep paper or screen views compliant with minimum-necessary privacy practices.',
        ],
      },
      expert: {
        heading: 'Designing Low-Friction Access Workflows',
        body: 'Balance self-service portal intake, automated pre-visit reminders, and eligibility triggers against accessibility for patients with limited digital access—measuring registration accuracy rates without punishing staff for taking time on complex cases.',
        strategicConsiderations: [
          'Tie front-end error feedback loops directly to specific registration screen fields or training gaps.',
          'Maintain manual contingency check-in checklists for internet or PM outages.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-123-1',
        title: 'Digital Front-Desk Workflow Steps',
        blocks: [
          {
            type: 'numbered-workflow',
            title: 'Standard Scheduling-to-Check-In Sequence (Generic US PM Workflow)',
            steps: [
              { stepNumber: '1', title: 'Patient Search & Match', owner: 'Scheduler / Access', description: 'Search multiple identifiers before creating any new record to prevent duplicates.' },
              { stepNumber: '2', title: 'Visit Setup', owner: 'Scheduler', description: 'Select correct provider, location, visit reason/type, and flag referral or PA checks.' },
              { stepNumber: '3', title: 'Demographics & Portal Review', owner: 'Front Desk', description: 'Verify legal name, DOB, address, contact preferences, and any portal pre-check-in updates.' },
              { stepNumber: '4', title: 'Insurance Capture & Check', owner: 'Front Desk / Elig.', description: 'Confirm subscriber details, group/member IDs, copy/scan current card, and verify active eligibility.' },
              { stepNumber: '5', title: 'Check-In Confirmation', owner: 'Front Desk', description: 'Update arrival status so clinical teams see the encounter inside the EHR queue cleanly.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-practice-management-system', 'term-patient-portal', 'term-audit-trail'] },
        ],
      },
      {
        id: 'sec-123-2',
        title: 'Preventing High-Cost Front-End Mistakes',
        blocks: [
          {
            type: 'common-mistakes',
            items: [
              { mistake: 'Trusting "same as last year" without checking the insurance card or eligibility response.', reality: 'Plans change annually or mid-year—stale IDs are a leading source of avoidable rejections.' },
              { mistake: 'Creating a second chart because the first search didn’t catch a hyphenated or changed surname.', reality: 'Duplicates fragment clinical history and complicate billing reconciliation.' },
            ],
          },
          {
            type: 'key-takeaways',
            items: [
              'Always verify multiple identifiers before creating a new patient chart.',
              'Patient portals reduce typing burden but never replace human verification of insurance updates.',
              'Clean check-in data feeds directly into accurate EHR encounters and timely claims.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-practice-management-system', 'term-patient-portal', 'term-audit-trail'],
    terminologyHighlights: [
      { abbr: 'MRN', term: 'Medical Record Number', note: 'Unique internal patient identifier inside an organization’s EHR/PM.' },
    ],
    relatedLessons: ['ule-122', 'ule-124'],
    assessmentReferences: ['asmt-13-ehr-pm-ai-automation'],
    flashcards: [
      { id: 'fc-123-1', front: 'Why should staff search multiple identifiers before registering a patient?', back: 'To prevent creating duplicate patient charts that fragment care records and billing history.', category: 'Registration' },
      { id: 'fc-123-2', front: 'If a patient updates insurance via a portal, is staff verification still needed?', back: 'Yes—confirm card details, subscriber relationship, and active eligibility status.', category: 'Portals' },
      { id: 'fc-123-3', front: 'Who typically resolves confirmed duplicate patient charts safely?', back: 'Authorized Health Information Management (HIM) staff following formal merge policies.', category: 'Data Integrity' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-123-1',
        prompt: 'A returning patient presents with a hyphenated last name and no quick match appears on the first search. What should registration staff do next?',
        options: [
          'Search using DOB, prior name, phone number, or address to check for an existing chart before creating a new one',
          'Immediately create a new chart to save time',
          'Put the visit under another family member’s chart',
          'Leave the name field blank',
        ],
        correctIndex: 0,
        explanation: 'Multi-identifier searching catches prior records and prevents risky duplicate MRNs.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Educational front-desk workflow synthesis; exact screen names vary by PM software.',
    governance: GOV_BATCH9_MD30,
  },

  // 5. ule-124
  {
    lessonId: 'ule-124',
    slug: 'clinical-documentation-encounter-data-billing-dependencies',
    title: 'Clinical Documentation, Encounter Data and Billing Dependencies',
    summary:
      'Explains how structured fields and free-text clinical notes inside an EHR create billing dependencies—covering unsigned notes, copy-forward risks, provider attestations, audit trails, and role boundaries.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-30',
      domainSlug: 'ehr-emr-pm-billing-software',
      domainTitle: 'EHR, EMR, Practice Management and Billing Software',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-30-a',
      topicId: 'top-30-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Downstream coding and billing depend on complete, accurate, signed encounter data—separating structured administrative fields from narrative clinical documentation authored by licensed clinicians.',
    learningObjectives: [
      'Distinguish structured encounter data from unstructured clinical notes and explain how each affects billing.',
      'Explain why unsigned notes, copy-forward errors, and missing attestations hold claims validly.',
      'Describe role boundaries and audit-trail protections between clinical authors, coders, and billers.',
    ],
    whatYouShouldStudyFirst: 'Review Patient Scheduling, Registration and Front-Desk System Workflows (ule-123).',
    whatComesNext: 'Continue to EHR-to-Billing Workflow, Charge Capture and Data Exchange (ule-125).',
    prerequisites: ['ule-123'],
    previousLessonId: 'ule-123',
    nextLessonId: 'ule-125',
    explanations: {
      simple: {
        heading: 'No Finished Story, No Claim',
        body: 'Billing teams cannot guess what happened during a doctor visit. The clinician must finish, review, and sign the visit note before the office sends a claim.',
        analogy: 'Like waiting for a chef to sign off on the completed dinner ticket before printing the restaurant receipt.',
      },
      beginner: {
        heading: 'Structured Boxes vs. Narrative Paragraphs',
        body: 'EHR records mix structured data (dates, vitals, dropdown visit status, provider ID) with unstructured text (clinician’s written narrative, history, and reasoning). Both matter for accurate coding and auditing.',
        keyPoints: [
          'Billing staff never write or edit clinical facts inside a provider’s note.',
          'An encounter stuck in "unsigned / draft" status should route to a hold queue—never bypass controls to bill early.',
        ],
      },
      intermediate: {
        heading: 'Common EHR Documentation Pitfalls',
        body: 'Templates and copy-forward ("clone") tools save clicks, yet careless reuse can carry outdated symptoms, wrong laterality, or contradictory statements into today’s visit—creating patient-safety and audit risks.',
        keyPoints: [
          'Check date of service, rendering clinician, location, and signature/attestation consistency.',
          'Clarifications belong in compliant query and signed-addendum workflows, never informal deletions.',
        ],
      },
      professional: {
        heading: 'Audit Trails & Addendum Integrity',
        body: 'Modern EHRs maintain immutable audit trails tracking creation timestamps, views, edits, signatures, and addenda. Proper late entries append clearly with author, date, and reason without erasing original text.',
        operationalFocus: [
          'Monitor aged unsigned-note queues collaboratively with clinic leadership.',
          'Protect role-based access so billing staff see only the minimum clinical information necessary for their task.',
        ],
      },
      expert: {
        heading: 'Designing Documentation Usability Without Compliance Drift',
        body: 'Excessive template clicks drive burnout and rushed copy-forward habits. High-trust governance aligns structured data capture, CDI query workflows, and periodic record-integrity audits so clinicians focus on clear clinical truth.',
        strategicConsiderations: [
          'Differentiate established structured-data validation rules from emerging AI ambient-scribing tools (which still require clinician verification and signature).',
          'Apply strict vendor BAAs and privacy reviews before connecting any third-party documentation tool.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-124-1',
        title: 'Structured vs. Unstructured Data in the Encounter',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-124-data-types' },
          { type: 'glossary-ref', termIds: ['term-structured-unstructured-data', 'term-ehr', 'term-audit-trail'] },
        ],
      },
      {
        id: 'sec-124-2',
        title: 'Role Boundaries & Unsigned-Note Holds',
        blocks: [
          {
            type: 'warning-compliance',
            title: 'Never Alter Clinical Documentation or Bill Unsigned Encounters',
            body: 'Administrative billing staff must never modify clinical facts or fabricate missing documentation to push a claim through a hold queue. Clarifications require authorized clinician review and properly timestamped addenda inside the EHR audit trail.',
          },
          {
            type: 'key-takeaways',
            items: [
              'Structured fields drive automated routing and checks; narrative notes carry clinical context and reasoning.',
              'Copy-forward templates require careful verification to prevent contradictory or outdated entries.',
              'Audit trails preserve accountability across drafts, signatures, queries, and addenda.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-124-data-types',
        caption: 'Structured vs. Unstructured EHR Encounter Data',
        headers: ['Data Format', 'Examples', 'Software Strength', 'Common Risk'],
        rows: [
          ['Structured Data', 'DOB, DOS, rendering NPI, dropdown yes/no, numeric vitals', 'Fast validation, edits, reporting, interface exchange', 'Wrong selection clicks silently pass basic edits'],
          ['Unstructured Data', 'Free-text HPI, assessment narrative, scanned PDFs, faxed referrals', 'Captures nuance, clinical reasoning, patient story', 'Harder to validate automatically; copy-forward risk'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-structured-unstructured-data', 'term-ehr', 'term-audit-trail'],
    terminologyHighlights: [
      { abbr: 'CDI', term: 'Clinical Documentation Integrity', note: 'Ethical review supporting accurate, complete clinical records.' },
    ],
    relatedLessons: ['ule-123', 'ule-125', 'ule-132'],
    assessmentReferences: ['asmt-13-ehr-pm-ai-automation'],
    flashcards: [
      { id: 'fc-124-1', front: 'Give two examples of structured vs. unstructured EHR data.', back: 'Structured: DOS, DOB, numeric vitals. Unstructured: free-text assessment notes, scanned referral faxes.', category: 'Data Formats' },
      { id: 'fc-124-2', front: 'What is the main risk of unchecked copy-forward notes?', back: 'Outdated symptoms, wrong laterality, or contradictory facts carried into a new encounter.', category: 'Integrity' },
      { id: 'fc-124-3', front: 'How should missing clinical information be updated after a note is signed?', back: 'Through a compliant query and timestamped clinician addendum that preserves the original audit trail.', category: 'Compliance' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-124-1',
        prompt: 'A billing coordinator notices an encounter note is still unsigned after five business days. What is the compliant action?',
        options: [
          'Keep the claim in a tracked Pending Clinician Hold queue and route a polite reminder through the authorized clinic contact',
          'Log in as the provider and click Sign',
          'Release the claim anyway to lower charge lag',
          'Delete the encounter record',
        ],
        correctIndex: 0,
        explanation: 'Never share credentials or bypass signature dependencies; track the hold transparently until the clinician signs.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Educational documentation-integrity overview; not legal advice.',
    governance: GOV_BATCH9_MD30,
  },

  // 6. ule-125
  {
    lessonId: 'ule-125',
    slug: 'ehr-to-billing-workflow-charge-capture-data-exchange',
    title: 'EHR-to-Billing Workflow, Charge Capture and Data Exchange',
    summary:
      'Follows the complete operational bridge from signed EHR encounter to claim-ready batch—explaining charge capture, interface mapping, reconciliation checks, HL7/FHIR concepts, and why mismatched data stops claims safely in hold queues.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-30',
      domainSlug: 'ehr-emr-pm-billing-software',
      domainTitle: 'EHR, EMR, Practice Management and Billing Software',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-30-a',
      topicId: 'top-30-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'The EHR-to-billing workflow transfers verified encounter data through charge capture, coding review, and mapped data exchange into claim-ready PM batches—reconciling volumes so no visits are lost or duplicated.',
    learningObjectives: [
      'Trace the five stages connecting scheduling/registration, clinical documentation, charge capture, scrubbing, and claim transmission.',
      'Explain how data mapping, APIs, HL7 v2, and FHIR differ at an educational level—distinguishing standards from vendor implementations.',
      'Identify common interface reconciliation failures (dropped encounters, duplicated charges, unmapped location/code tables).',
    ],
    whatYouShouldStudyFirst: 'Review Clinical Documentation, Encounter Data and Billing Dependencies (ule-124).',
    whatComesNext: 'Continue to Clearinghouse Integration, Eligibility Tools and Payer Connectivity (ule-126).',
    prerequisites: ['ule-124'],
    previousLessonId: 'ule-124',
    nextLessonId: 'ule-126',
    explanations: {
      simple: {
        heading: 'How a Finished Visit Becomes a Draft Claim',
        body: 'After a clinician finishes a note, the software sends a digital ticket to the billing side—matching the right patient, date, provider, and services so billers can double-check everything before sending a claim.',
        analogy: 'Like a restaurant kitchen ticket travelling cleanly from the waiter’s tablet to the cash register.',
      },
      beginner: {
        heading: 'What Can Break Between Systems',
        body: 'When EHR and PM are separate tools, an interface translates fields between them. If a clinic adds a new doctor or location without updating the mapping table, encounters can get stuck or fail silently unless someone reconciles daily totals.',
        keyPoints: [
          'Always compare scheduled/completed EHR visits against captured PM charges (charge-capture reconciliation).',
          'A hold queue is a protective checkpoint—not a nuisance to bypass.',
        ],
      },
      intermediate: {
        heading: 'Standards vs. Implementation Guides vs. Vendor Capabilities',
        body: 'HL7 v2 event messages are widely used for hospital/clinic interfaces, while HL7 FHIR organizes modern modular resources for web-friendly APIs. Neither eliminates the need for local implementation guides, data mapping, and testing.',
        keyPoints: [
          'Standard: shared specification published by a standards body (e.g., HL7, X12).',
          'Implementation guide: profile narrowing how a standard is used for a specific workflow.',
          'Vendor capability / org policy: what a given product version actually supports and how the clinic configures it.',
        ],
      },
      professional: {
        heading: 'Reconciling Encounter-to-Charge Bridges Daily',
        body: 'Run automated daily control totals: completed encounters vs. charge-bridge messages sent vs. charges accepted into PM vs. errors in the interface queue. Investigate any gap immediately so unbilled services do not quietly age past filing windows.',
        operationalFocus: [
          'Keep duplicate-message guards active so interface retries never create double billing.',
          'Coordinate IT interface analysts with billing leads during EHR upgrades or new-provider onboarding.',
        ],
      },
      expert: {
        heading: 'Interoperability Architecture Governance',
        body: 'Manage interface catalogs explicitly—documenting payload versions, mapping owners, authentication/encryption methods, downtime replay rules, and end-to-end test scripts before promoting changes to production.',
        strategicConsiderations: [
          'Verify official HL7/FHIR documentation rather than assuming vendor terminology matches the base standard.',
          'Do not treat a passing technical HTTP 200 or interface acknowledgement as proof of clinical or billing validity.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-125-1',
        title: 'Encounter-to-Claim Data Flow',
        blocks: [
          { type: 'diagram', diagramId: 'diag-125-flow' },
          { type: 'comparison-table', tableId: 'tbl-125-standards' },
          { type: 'glossary-ref', termIds: ['term-hl7', 'term-fhir', 'term-api-integration', 'term-data-mapping', 'term-interoperability'] },
        ],
      },
      {
        id: 'sec-125-2',
        title: 'Data Handoff Reconciliation & Hold Discipline',
        blocks: [
          { type: 'worked-example', exampleId: 'ex-125-bridge-gap' },
          {
            type: 'key-takeaways',
            items: [
              'Daily visit-to-charge reconciliation catches silently dropped or duplicated interface records.',
              'Standards, implementation guides, vendor capabilities, and clinic policies are four distinct layers.',
              'Missing signatures, unmapped tables, or stale insurance data belong in tracked hold queues.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-125-bridge-gap',
        title: 'Detecting a Missing-Charge Interface Gap',
        scenarioLabel: 'Illustrative Example — Fictional Outpatient Reconciliation (US)',
        context: 'Friday reconciliation compares EHR completed visits against PM captured charges.',
        steps: [
          { label: 'Control Total Check', detail: 'EHR shows 42 completed encounters; PM charge-review queue shows only 38.' },
          { label: 'Exception Inspection', detail: 'Interface error queue shows 4 messages blocked because a newly hired clinician’s internal ID was not yet mapped in PM.' },
          { label: 'Safe Resolution', detail: 'Authorized admin adds the verified ID mapping, replays the 4 held messages once (verifying no duplicates), and confirms 42 = 42.' },
        ],
        outcome: 'Daily reconciliation prevents four unbilled encounters from disappearing unnoticed.',
        educationalNote: 'Fictional numbers and scenario only; no real PHI or vendor interface format implied.',
      },
    ],
    tables: [
      {
        id: 'tbl-125-standards',
        caption: 'Conceptual Comparison: Standards, Interfaces & Data Exchange Approaches',
        headers: ['Approach', 'Typical Role (Educational Level)', 'Common Layer / Distinction', 'RCM Watch-Out'],
        rows: [
          ['HL7 v2 Messaging', 'Event-driven clinical/admin updates (e.g., registration, orders)', 'Established standard; local site variation common', 'Unmapped local codes break downstream PM ingestion'],
          ['HL7 FHIR & APIs', 'Modular healthcare resources over web-friendly APIs', 'Modern standard; check exact implementation guide', 'Support varies across payers and product versions'],
          ['EDI Transactions', 'Administrative billing (eligibility, claims, status, ERA)', 'US HIPAA-regulated transaction family (X12)', 'Separate from clinical notes; requires enrollment/mapping'],
          ['File / Batch Export', 'Scheduled flat files (e.g., CSV/delimited)', 'Simple point-to-point integration', 'Higher lag, less real-time error visibility'],
        ],
        footnote: 'Educational overview only—consult official HL7, ASTP/ONC, X12, and CMS documentation for technical specifications.',
      },
    ],
    diagrams: [
      {
        id: 'diag-125-flow',
        kind: 'encounter-to-claim-data-flow',
        title: 'Patient Encounter to Claim Data Flow',
        description: 'Sequential dependency chain showing where incomplete clinical or administrative data triggers hold queues.',
        caption: 'Illustrative US encounter-to-claim workflow; exact field mappings and vendor screens vary.',
        accessibleSummary: 'Five connected steps: Schedule & Reg, Clinical Note, Charge Capture (highlighted as key validation checkpoint), Scrub & Format, and Transmit & Track. Note states missing signatures, stale insurance, or unmapped codes pause flow in a hold queue.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-hl7', 'term-fhir', 'term-api-integration', 'term-data-mapping', 'term-interoperability'],
    terminologyHighlights: [
      { abbr: 'HL7', term: 'Health Level Seven', glossaryId: 'term-hl7', note: 'Healthcare standards family including v2 messaging.' },
      { abbr: 'FHIR', term: 'Fast Healthcare Interoperability Resources', glossaryId: 'term-fhir', note: 'Modern resource- and API-based HL7 standard.' },
      { abbr: 'API', term: 'Application Programming Interface', glossaryId: 'term-api-integration', note: 'Structured software-to-software communication interface.' },
    ],
    relatedLessons: ['ule-124', 'ule-126', 'ule-127'],
    assessmentReferences: ['asmt-13-ehr-pm-ai-automation'],
    flashcards: [
      { id: 'fc-125-1', front: 'Why run daily EHR-visit vs. PM-charge reconciliation?', back: 'To catch silently dropped, held, or duplicated encounter messages before they age out.', category: 'Controls' },
      { id: 'fc-125-2', front: 'Distinguish a standard from a vendor capability.', back: 'A standard is a published shared specification; a vendor capability is what a specific product version actually builds and enables.', category: 'Standards' },
      { id: 'fc-125-3', front: 'Does HL7/FHIR eliminate the need for data mapping?', back: 'No—organizations still map local IDs, sites, and terminology and test sample exchanges end-to-end.', category: 'Interoperability' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-125-1',
        prompt: 'What is the safest response when a completed EHR encounter fails to reach the PM charge-review queue?',
        options: [
          'Check the interface error/hold queue, resolve the root mapping issue, replay once with duplicate checks, and re-reconcile totals',
          'Re-key random placeholder codes manually without checking the interface queue',
          'Ignore the gap because the patient already left',
          'Turn off interface validation edits globally',
        ],
        correctIndex: 0,
        explanation: 'Investigating and correcting the interface failure keeps data accurate and prevents duplicates or lost visits.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_HL7, CIT_ONC, CIT_ACADEMY_US],
    jurisdiction: 'United States (Primary Context; Global Standards Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Educational standards overview—not a formal implementation guide or vendor specification.',
    governance: GOV_BATCH9_MD30,
  },

  // 7. ule-126
  {
    lessonId: 'ule-126',
    slug: 'clearinghouse-integration-eligibility-and-payer-connectivity',
    title: 'Clearinghouse Integration, Eligibility Tools and Payer Connectivity',
    summary:
      'Explains how PM and billing systems connect to health plans via clearinghouses, direct EDI connections, APIs, and payer portals—covering outbound/inbound transactions, enrollment prerequisites, and outage fallbacks.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-30',
      domainSlug: 'ehr-emr-pm-billing-software',
      domainTitle: 'EHR, EMR, Practice Management and Billing Software',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-30-a',
      topicId: 'top-30-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Clearinghouses and connectivity tools route standardized eligibility inquiries, claims, acknowledgements, claim-status checks, and remittance files between provider software and multiple payer gateways.',
    learningObjectives: [
      'Trace bidirectional outbound and inbound connectivity between PM systems, clearinghouses, and payer gateways.',
      'Compare clearinghouse hubs, direct payer connections, APIs, and web portals objectively.',
      'Explain why payer EDI/ERA enrollment, payer ID mapping, and outage contingency procedures matter.',
    ],
    whatYouShouldStudyFirst: 'Review EHR-to-Billing Workflow, Charge Capture and Data Exchange (ule-125).',
    whatComesNext: 'Continue to RCM Software Implementation, Configuration and User Training (ule-127).',
    prerequisites: ['ule-125'],
    previousLessonId: 'ule-125',
    nextLessonId: 'ule-127',
    explanations: {
      simple: {
        heading: 'The Digital Post Office Between Clinics and Insurers',
        body: 'Instead of building a separate mail truck to every insurance company, most US clinics hand electronic checks and claims to a clearinghouse hub that checks formatting, sorts them to the right payer, and brings back receipts and payment reports.',
        analogy: 'Like a centralized sorting hub that checks postage and addresses before delivering letters to dozens of post offices.',
      },
      beginner: {
        heading: 'Two-Way Connectivity',
        body: 'Outbound messages include eligibility checks and draft claims. Inbound responses include technical acknowledgements, rejection reports, status replies, and electronic remittance advice (ERA) files used for payment posting.',
        keyPoints: [
          'Not every payer connects identically—some require advance EDI/ERA enrollment forms before files flow.',
          'When a payer lacks electronic support for a task, staff may use authorized web portals.',
        ],
      },
      intermediate: {
        heading: 'Clearinghouse Hub vs. Direct Connection vs. Portal',
        body: 'Clearinghouses simplify many-to-many routing, payer ID tables, and front-end edits. High-volume organizations sometimes maintain direct payer feeds or approved APIs, while portals handle edge cases, attachments, or manual lookups.',
        keyPoints: [
          'Monitor missing acknowledgements actively—silence after submission does NOT mean a payer received a claim.',
          'Check payer ID updates periodically, especially after insurer mergers or plan rebrands.',
        ],
      },
      professional: {
        heading: 'Operational Connectivity Controls',
        body: 'Maintain an accurate payer-connectivity matrix tracking enrollment status (claims, ERA, EFT, eligibility), routing IDs, portal administrators, and escalation contacts for failed batches or clearinghouse downtime.',
        operationalFocus: [
          'Keep strict role-based credentials on payer portals—disable access promptly when staff depart.',
          'Track acknowledgement turnaround daily to catch stalled transmission jobs before timely-filing windows tighten.',
        ],
      },
      expert: {
        heading: 'Evaluating Vendor Connectivity Resilience',
        body: 'Assess secondary clearinghouse/direct-feed failover options, SLA uptime disclosures, API adoption roadmaps, security certifications verified independently, and data-retention rights for historical EDI archives.',
        strategicConsiderations: [
          'Remember that US clearinghouse regulations and HIPAA Business Associate terms apply inside the US; other countries use different national claim hubs or insurer gateways.',
          'Never fabricate payer-specific EDI numbers or turnaround promises without verified payer enrollment docs.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-126-1',
        title: 'Bidirectional Clearinghouse & Payer Routing',
        blocks: [
          { type: 'diagram', diagramId: 'diag-126-routing' },
          { type: 'comparison-table', tableId: 'tbl-126-channels' },
          { type: 'glossary-ref', termIds: ['term-clearinghouse', 'term-api-integration', 'term-interoperability', 'term-audit-trail'] },
        ],
      },
      {
        id: 'sec-126-2',
        title: 'Enrollment Prerequisites & Monitoring',
        blocks: [
          {
            type: 'best-practices',
            items: [
              { practice: 'Verify EDI/ERA payer enrollment before switching go-live dates.', reason: 'Unenrolled payer IDs trigger silent holds or fallback paper checks.' },
              { practice: 'Reconcile outbound batch counts against inbound acknowledgements.', reason: 'A sent file without a returned acknowledgement must be investigated immediately.' },
            ],
          },
          {
            type: 'key-takeaways',
            items: [
              'Clearinghouses translate, edit, route, and return acknowledgements/remittances across payers.',
              'Connectivity options vary by payer: clearinghouse, direct feed, API, or web portal.',
              'Maintain active enrollment records, portal access governance, and downtime plans.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-126-channels',
        caption: 'Payer Connectivity Channels — Strengths & Trade-Offs',
        headers: ['Channel', 'Best Fit', 'Operational Strength', 'Key Limitation / Watch-Out'],
        rows: [
          ['Clearinghouse Hub', 'Multi-payer clinics & hospitals', 'Single connection routes to many payers + edits', 'Requires accurate payer IDs & enrollment setup'],
          ['Direct Payer Connection', 'Selected high-volume payers', 'Eliminates intermediary hop for that payer', 'Higher maintenance per payer interface'],
          ['Standards-Based API', 'Real-time approved workflows (e.g., eligibility)', 'Structured responses & strong auditability', 'Availability & maturity vary across payers'],
          ['Authorized Web Portal', 'Exceptions, attachments, smaller payers', 'Direct access to payer-specific screens', 'Manual effort; avoid unapproved screen-scraping'],
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-126-routing',
        kind: 'clearinghouse-payer-connectivity',
        title: 'Clearinghouse & Payer Connectivity Workflow',
        description: 'Outbound EDI routing from PM/Billing through a Clearinghouse Hub to Payer Gateways and inbound acknowledgements/ERA return.',
        caption: 'Illustrative US connectivity pattern; exact supported transactions depend on payer enrollment and vendor setup.',
        accessibleSummary: 'PM/Billing sends outbound EDI to the Clearinghouse Hub, which translates, edits, and routes by payer ID to Payer Gateways. Payers return acknowledgements and ERA files back through the hub to the PM ledger.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-clearinghouse', 'term-api-integration', 'term-interoperability', 'term-audit-trail'],
    terminologyHighlights: [
      { abbr: 'EDI', term: 'Electronic Data Interchange', note: 'Standardized computer-to-computer administrative exchange.' },
      { abbr: 'EFT', term: 'Electronic Funds Transfer', note: 'Direct electronic bank deposit associated with remittance.' },
    ],
    relatedLessons: ['ule-125', 'ule-127'],
    assessmentReferences: ['asmt-13-ehr-pm-ai-automation'],
    flashcards: [
      { id: 'fc-126-1', front: 'Does transmitting a claim batch guarantee the payer accepted it?', back: 'No—teams must review returned technical and payer acknowledgements.', category: 'Connectivity' },
      { id: 'fc-126-2', front: 'Why do clinics use a clearinghouse instead of direct links to every insurer?', back: 'One hub simplifies translation, edits, routing, and response tracking across many payers.', category: 'Clearinghouse' },
      { id: 'fc-126-3', front: 'Name one common prerequisite before ERA files flow automatically.', back: 'Completed payer-specific EDI/ERA enrollment and accurate routing ID mapping.', category: 'Enrollment' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-126-1',
        prompt: 'A billing team notices zero acknowledgements came back 48 hours after a batch transmission. What should they do?',
        options: [
          'Verify transmission status with the clearinghouse/IT immediately and reconcile batch counts before re-submitting blindly',
          'Re-transmit the entire batch three times automatically',
          'Assume the payer accepted every claim',
          'Wait 90 days to check AR aging',
        ],
        correctIndex: 0,
        explanation: 'Investigating missing acknowledgements prevents silent lost batches and avoids accidental duplicate submissions.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US, CIT_ONC],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Conceptual connectivity overview; verify payer-specific enrollment requirements directly.',
    governance: GOV_BATCH9_MD30,
  },

  // 8. ule-127
  {
    lessonId: 'ule-127',
    slug: 'rcm-software-implementation-configuration-and-training',
    title: 'RCM Software Implementation, Configuration and User Training',
    summary:
      'Covers the practical lifecycle of selecting, configuring, migrating data into, testing, securing, and training teams on EHR/PM/billing software—including vendor lock-in, access control, and post-go-live stabilization.',
    lessonType: 'professional-skill',
    taxonomy: {
      domainId: 'md-30',
      domainSlug: 'ehr-emr-pm-billing-software',
      domainTitle: 'EHR, EMR, Practice Management and Billing Software',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-30-a',
      topicId: 'top-30-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Successful RCM software implementation depends less on purchasing features than on clean workflow mapping, validated data migration, role-based access controls, end-to-end testing, and practical user training.',
    learningObjectives: [
      'Sequence the core phases of an EHR/PM/billing software rollout from discovery through post-go-live stabilization.',
      'Identify key migration risks (legacy AR balances, unmapped codes, historical attachments, duplicate patients).',
      'Recognize data-ownership, access-control, audit-trail, and vendor-dependency considerations during procurement.',
    ],
    whatYouShouldStudyFirst: 'Review Clearinghouse Integration, Eligibility Tools and Payer Connectivity (ule-126).',
    whatComesNext: 'Continue to Domain md-31: Introduction to Healthcare Automation and RCM Technology (ule-128).',
    prerequisites: ['ule-126'],
    previousLessonId: 'ule-126',
    nextLessonId: 'ule-128',
    explanations: {
      simple: {
        heading: 'Buying Software Is Only Step One',
        body: 'Switching clinic software is like moving a busy store into a new building: you have to label every box, test the cash registers before opening day, and train the whole team so customers are taken care of smoothly.',
        analogy: 'Testing every lock, shelf, and register during a dress rehearsal before opening night.',
      },
      beginner: {
        heading: 'Core Implementation Phases',
        body: 'Typical steps: map current workflows → configure master files & roles → migrate/clean sample data → run end-to-end test encounters (schedule → note → charge → claim → test ERA) → train staff by role → go live with extra support → monitor daily queues.',
        keyPoints: [
          'Never skip parallel testing of payer connections and legacy AR handling.',
          'Role-based training (front desk vs. coder vs. poster) works better than one generic demo.',
        ],
      },
      intermediate: {
        heading: 'Managing Migration & Legacy AR Risk',
        body: 'During platform switches, decide explicitly whether open legacy AR will be worked down in the old system ("run-out") or converted into the new ledger—and reconcile totals dollar-for-dollar before sunsetting legacy access.',
        keyPoints: [
          'Confirm how historical clinical notes, signed consents, and audit logs will remain accessible for retention laws.',
          'Clean inactive providers, duplicate charts, and stale fee tables before migrating rather than importing clutter.',
        ],
      },
      professional: {
        heading: 'Access Control, Security & Vendor Governance',
        body: 'Enforce least-privilege role-based access (RBAC), unique user IDs, MFA where supported, offboarding checklists, and independent backup/downtime drills. Review contract terms for data ownership, export formats, and exit transition assistance.',
        operationalFocus: [
          'Stabilization ("hypercare") tracks ticket backlog, charge lag, claim holds, and unapplied cash daily.',
          'Collect frontline feedback on awkward screens to refine SOPs and templates safely.',
        ],
      },
      expert: {
        heading: 'Preventing Vendor Lock-In & Governance Blind Spots',
        body: 'Strategic buyers evaluate total lifecycle risk: hidden interface fees, proprietary data export formats, roadmap dependency, upgrade testing overhead, and contractual security/privacy obligations (e.g., US BAAs where applicable).',
        strategicConsiderations: [
          'Do not rely on verbal sales promises—put integration, export, uptime, and security commitments in reviewed contracts.',
          'Document organizational policies independently from any single software vendor’s default screens.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-127-1',
        title: 'Implementation Lifecycle & Controls',
        blocks: [
          {
            type: 'numbered-workflow',
            title: 'Generic RCM Software Rollout Sequence',
            steps: [
              { stepNumber: '1', title: 'Discovery & Workflow Mapping', owner: 'RCM Lead + Ops', description: 'Document current SOPs, exceptions, specialty needs, and payer connections.' },
              { stepNumber: '2', title: 'Configuration & RBAC', owner: 'System Admin + IT', description: 'Build master files, payer routing, hold queues, least-privilege roles, and audit logging.' },
              { stepNumber: '3', title: 'Data Migration & Mapping', owner: 'IT + HIM + Finance', description: 'Clean sample records, map codes/sites, and plan legacy AR run-out vs. conversion.' },
              { stepNumber: '4', title: 'End-to-End Testing', owner: 'Super-Users', description: 'Walk test patients through scheduling, EHR note, charge capture, scrubber, and remittance.' },
              { stepNumber: '5', title: 'Role-Based Training & Go-Live', owner: 'Trainers + Ops', description: 'Hands-on sandbox drills, written quick guides, hypercare triage, and daily KPI monitoring.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-data-mapping', 'term-audit-trail', 'term-practice-management-system', 'term-patient-portal'] },
        ],
      },
      {
        id: 'sec-127-2',
        title: 'Data Ownership, Access & Vendor Risk',
        blocks: [
          {
            type: 'professional-note',
            title: 'Key Questions Before Signing Any Health IT Contract',
            body: 'Clarify who owns the data, what open/structured formats are provided on exit, how historical audit trails are retained, which security controls apply, and how upgrades or downtime procedures are communicated. Never assume vendor terms automatically meet local legal or payer obligations.',
          },
          {
            type: 'key-takeaways',
            items: [
              'Workflow mapping, data hygiene, and end-to-end testing prevent most post-go-live crises.',
              'Handle legacy AR and historical-record retention explicitly before turning off old software.',
              'Unique logins, role-based access, and exportable data reduce security and vendor-lock-in risk.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-data-mapping', 'term-audit-trail', 'term-practice-management-system', 'term-patient-portal'],
    terminologyHighlights: [
      { abbr: 'RBAC', term: 'Role-Based Access Control', note: 'Granting users only the software permissions needed for their job.' },
    ],
    relatedLessons: ['ule-126', 'ule-128'],
    assessmentReferences: ['asmt-13-ehr-pm-ai-automation'],
    flashcards: [
      { id: 'fc-127-1', front: 'Why clean old data before migrating to a new PM/EHR?', back: 'Migrating duplicate charts or stale tables spreads existing billing errors into the new system.', category: 'Migration' },
      { id: 'fc-127-2', front: 'What is "legacy AR run-out"?', back: 'Working remaining old balances down to closure inside the legacy system rather than converting every open claim.', category: 'Transition' },
      { id: 'fc-127-3', front: 'Why confirm data-export formats before signing a software contract?', back: 'To prevent vendor lock-in and preserve access to patient, billing, and audit records if you ever switch.', category: 'Governance' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-127-1',
        prompt: 'Which activity best prevents major billing disruptions immediately after switching to a new EHR/PM platform?',
        options: [
          'Running end-to-end test encounters, verifying payer enrollments, and reconciling migration totals before go-live',
          'Skipping testing to hit an arbitrary launch date',
          'Sharing one admin login across the entire front desk',
          'Deleting legacy AR records prior to reconciliation',
        ],
        correctIndex: 0,
        explanation: 'Thorough testing, enrollment verification, and reconciliation catch mapping and routing failures before real claims are affected.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US, CIT_ONC],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Educational implementation guide; no vendor endorsements, pricing, or certifications claimed.',
    governance: GOV_BATCH9_MD30,
  },
];
