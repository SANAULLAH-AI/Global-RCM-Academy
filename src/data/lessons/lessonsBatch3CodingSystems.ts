import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH3 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending Certified Coding Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-23',
  nextReview: '2027-06-23',
  changeNote: 'Authored in Curriculum Batch 3 (Prompt 13). Conceptual educational overview; zero proprietary code tables.',
  reviewChecklistComplete: true,
};

/**
 * Curriculum Batch 3 — Part A:
 * - md-08: Coding Fundamentals & Guidelines (ule-025..ule-027, Global)
 * - md-09: ICD-10-CM Diagnosis Coding (ule-028..ule-030, United States)
 * - md-10: CPT Procedure Coding (ule-031..ule-032, United States)
 */
export const LESSONS_BATCH3_CODING_SYSTEMS: UniversalLessonRecord[] = [
  // =========================================================================
  // DOMAIN md-08: CODING FUNDAMENTALS & GUIDELINES (ule-025..ule-027)
  // =========================================================================
  {
    lessonId: 'ule-025',
    slug: 'introduction-to-medical-coding',
    title: 'Introduction to Medical Coding',
    summary:
      'Defines medical coding, explains how clinical documentation translates into standardized code sets, clarifies coding vs. billing boundaries, and outlines professional coder responsibilities and limitations.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-08',
      domainSlug: 'medical-coding-fundamentals',
      domainTitle: 'Medical Coding Fundamentals and Coding Guidelines',
      departmentGroup: 'Coding & Documentation',
      categoryId: 'cat-08-a',
      conceptIds: [],
    },
    difficulty: 'Absolute Beginner',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'Medical coding is the disciplined translation of documented healthcare diagnoses, procedures, services, and supplies into standardized alphanumeric code sets following official guidelines—supporting clinical reporting, quality metrics, and accurate billing.',
    learningObjectives: [
      'Define medical coding and explain its connection to signed clinical documentation.',
      'Distinguish medical coding responsibilities from medical billing responsibilities.',
      'Explain why coder scope excludes diagnosing patients or altering clinical notes.',
    ],
    whatYouShouldStudyFirst: 'Review Medical Billing vs Medical Coding (ule-003) and Medical Terminology Foundations (ule-013).',
    whatComesNext: 'Continue to Medical Coding Workflow and Code Set Overview (ule-026).',
    prerequisites: ['ule-003', 'ule-013'],
    previousLessonId: 'ule-024',
    nextLessonId: 'ule-026',
    explanations: {
      simple: {
        heading: 'Turning Doctor Notes into Standard Labels',
        body: 'Doctors write stories about what happened during a visit. Medical coders read that signed story carefully and match it to official standardized labels from a rulebook so hospitals, researchers, and insurers all speak the exact same language.',
      },
      beginner: {
        heading: 'Coding Connects Clinical Care to Data & Claims',
        body: 'Every code tells a structured piece of the encounter story—never guessing beyond what the clinician wrote.',
        keyPoints: [
          'Clinical documentation comes FIRST; coding translates only what is documented.',
          'Medical coding assigns standardized codes; medical billing submits claims and tracks reimbursement.',
          'Accuracy protects public health data, patient records, quality reporting, and compliant payment.',
        ],
      },
      intermediate: {
        heading: 'Role Boundaries & Professional Limitations',
        body: 'Coders never practice medicine, never invent unstated diagnoses to resolve edits, and never modify signed provider notes. Unclear records trigger structured clarification workflows rather than assumptions.',
        keyPoints: [
          'Read the entire relevant encounter record—never code from an isolated charge ticket alone.',
          'Different settings (physician office vs. hospital inpatient) apply distinct official guideline sets.',
        ],
      },
      professional: {
        heading: 'Data Quality Beyond Reimbursement',
        body: 'Accurate medical coding feeds epidemiological tracking, outcomes research, quality-measurement programs, staffing planning, and compliant revenue cycle claims.',
        operationalFocus: [
          'Verify official guideline edition effective for the encounter Date of Service.',
          'Document neutral escalation notes whenever signed records appear incomplete or contradictory.',
        ],
      },
      expert: {
        heading: 'Enterprise Coding Governance',
        body: 'Health systems treat coding as a governed clinical-information discipline anchored by certified oversight, prospective QA audits, continuing education, and strict separation between revenue targets and code assignment.',
        strategicConsiderations: [
          'Incentivize coding accuracy and guideline adherence rather than reimbursement value.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-25-roles',
        title: 'Medical Coding vs. Medical Billing Scope',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule025-scope' },
          { type: 'glossary-ref', termIds: ['term-medical-coding', 'term-medical-billing', 'term-code-set', 'term-clinical-documentation'] },
          {
            type: 'key-takeaways',
            items: [
              'Medical coding translates signed clinical documentation into standardized codes under official guidelines.',
              'Coding focuses on clinical accuracy and classification; billing focuses on claim submission, posting, and AR follow-up.',
              'Coders never diagnose patients, invent missing clinical details, or override provider notes.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule025-scope',
        caption: 'Core Responsibilities: Medical Coder vs. Medical Biller',
        headers: ['Dimension', 'Medical Coder', 'Medical Biller'],
        rows: [
          ['Primary Input', 'Signed clinical encounter documentation', 'Validated coded charges + active coverage details'],
          ['Core Output', 'Guideline-supported diagnosis/procedure/supply codes', 'Clean claim submission, ERA/EOB posting & AR follow-up'],
          ['Guiding Standards', 'Official coding guidelines & conventions', 'Payer submission edits, timely filing & billing rules'],
          ['Shared Rule', 'Never guess undocumented clinical facts', 'Never alter codes without authorized coding review'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-medical-coding', 'term-medical-billing', 'term-code-set', 'term-clinical-documentation'],
    terminologyHighlights: [
      { abbr: 'Code Set', term: 'Standardized Code Set', note: 'Official dictionary grouping diagnoses, procedures, or supplies.' },
    ],
    relatedLessons: ['ule-003', 'ule-026', 'ule-027'],
    assessmentReferences: ['asmt-07-coding-modifiers-cdi'],
    flashcards: [
      { id: 'fc-25-1', front: 'What is the foundational rule linking documentation and coding?', back: 'Coders only assign codes directly supported by signed clinical documentation and official guidelines—never guesses.', category: 'Coding Basics' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-25-1',
        prompt: 'Which activity belongs strictly inside a medical coder’s core responsibility rather than medical billing alone?',
        options: ['Submitting EDI claims and reconciling bank deposits', 'Reviewing signed clinical documentation and assigning guideline-supported standardized codes', 'Collecting copays at the front desk', 'Diagnosing a patient’s symptoms independently'],
        correctIndex: 1,
        explanation: 'Coders translate documented clinical facts into standardized codes; billers manage claim lifecycle and payment follow-up.',
        difficulty: 'Absolute Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule025-1',
        title: 'Global RCM Academy Coding Foundations Synthesis',
        publisher: 'Global RCM Academy',
        classification: 'educational-interpretation',
        jurisdiction: 'Global',
        notes: 'Original educational overview; pending certified coding review.',
      },
    ],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH3,
  },
  {
    lessonId: 'ule-026',
    slug: 'medical-coding-workflow-code-set-overview',
    title: 'Medical Coding Workflow and Code Set Overview',
    summary:
      'Walks step by step through the end-to-end coding workflow from documentation review to billing handoff and introduces the distinct roles of ICD-10-CM, CPT, and HCPCS Level II.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-08',
      domainSlug: 'medical-coding-fundamentals',
      domainTitle: 'Medical Coding Fundamentals and Coding Guidelines',
      departmentGroup: 'Coding & Documentation',
      categoryId: 'cat-08-a',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 20,
    oneLineDefinition:
      'A reliable coding workflow moves systematically from documentation review and code-set selection to lookup validation, guideline checks, quality review, and clean handoff to billing.',
    learningObjectives: [
      'Sequence the end-to-end medical coding workflow accurately.',
      'Compare the distinct purposes of ICD-10-CM, CPT, and HCPCS Level II conceptually.',
      'Describe how coded records transition cleanly to billing and claim operations.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Medical Coding (ule-025).',
    whatComesNext: 'Continue to Coding Guidelines, Compliance and Professional Ethics (ule-027).',
    prerequisites: ['ule-025'],
    previousLessonId: 'ule-025',
    nextLessonId: 'ule-027',
    explanations: {
      simple: {
        heading: 'Three Main Dictionaries, One Clear Checklist',
        body: 'In US outpatient coding, think of three books working together: one explains WHY the patient needed care (diagnosis), one explains WHAT the clinician did (procedure/service), and one explains extra ITEMS/SUPPLIES used along the way.',
      },
      beginner: {
        heading: 'Overview of the Three Core US Code Sets',
        body: 'Each code set answers a specific question about the encounter—and requires using official current editions.',
        keyPoints: [
          'ICD-10-CM: diagnosis classification (why the visit occurred / documented conditions).',
          'CPT (AMA-maintained): professional medical services and procedures.',
          'HCPCS Level II (CMS-maintained): supplies, durable medical equipment, and select non-physician services.',
        ],
      },
      intermediate: {
        heading: 'Why Code-Set Selection & Validation Come Together',
        body: 'Coders confirm the care setting, read the full note for documented facts, map each item to its proper code set, check official instructional notes, and complete a QA check before releasing to billing.',
        keyPoints: [
          'Missing documentation triggers a hold/query BEFORE release to billing.',
          'Coding handoff includes validated diagnosis pointers, applicable modifiers (when supported), and encounter dates.',
        ],
      },
      professional: {
        heading: 'Operational Handoff Hygiene',
        body: 'Clean coding-to-billing handoffs minimize claim-scrubber holds, prevent uncoded-charge backlogs (DNFB), and reduce rework between coders and billers.',
        operationalFocus: [
          'Verify effective-date version matches the encounter Date of Service.',
          'Never bypass documentation validation simply to clear daily productivity queues.',
        ],
      },
      expert: {
        heading: 'Global vs. US Code-Set Architecture',
        body: 'While ICD-based diagnosis classifications are used globally (WHO ICD family), ICD-10-CM is the US clinical modification—and CPT and HCPCS Level II are primarily US billing standards.',
        strategicConsiderations: [
          'Global remote coding teams must keep US operational standards strictly separated from local national systems.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-26-flow',
        title: 'End-to-End Coding Workflow & Three Core Code Sets',
        blocks: [
          {
            type: 'numbered-workflow',
            title: 'Standard 7-Step Coding Workflow',
            steps: [
              { stepNumber: '1', title: 'Documentation Review', owner: 'Coder', description: 'Read the complete signed encounter note, orders, and relevant supporting reports.' },
              { stepNumber: '2', title: 'Identify Clinical Facts', owner: 'Coder', description: 'Highlight documented conditions, services performed, items/supplies, and site/laterality details.' },
              { stepNumber: '3', title: 'Select Code Set(s)', owner: 'Coder', description: 'Determine whether each fact maps to diagnosis (ICD-10-CM), service (CPT), or supply/other (HCPCS Level II).' },
              { stepNumber: '4', title: 'Lookup & Validate', owner: 'Coder', description: 'Consult official current code references, indexes, tabular notes, and fiscal/calendar-year updates.' },
              { stepNumber: '5', title: 'Verify Documentation Support', owner: 'Coder', description: 'Confirm every element of each selected code is explicitly supported; pause/query if incomplete.' },
              { stepNumber: '6', title: 'Quality Review', owner: 'Coder / QA', description: 'Check code completeness, sequencing, modifier support, and guideline compliance.' },
              { stepNumber: '7', title: 'Handoff to Billing', owner: 'Coding → Billing', description: 'Release validated coded encounter into charge review and claim preparation queues.' },
            ],
          },
          { type: 'comparison-table', tableId: 'tbl-ule026-codesets' },
          { type: 'glossary-ref', termIds: ['term-code-set', 'term-icd-10-cm', 'term-cpt', 'term-hcpcs'] },
          {
            type: 'key-takeaways',
            items: [
              'Follow a consistent workflow: review → identify → choose code set → lookup → verify support → QA → handoff.',
              'ICD-10-CM classifies diagnoses; CPT covers professional procedures/services; HCPCS Level II covers supplies, equipment, and select services.',
              'ICD-10-CM, CPT, and HCPCS Level II workflows shown here are US standards—WHO ICD is the global parent family.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule026-codesets',
        caption: 'Conceptual Comparison of Core US Outpatient Code Sets (Educational Overview)',
        headers: ['Code Set', 'Primary Purpose', 'Primary Maintainer', 'Typical Update Cycle'],
        rows: [
          ['ICD-10-CM', 'Diagnoses & clinical conditions ("Why")', 'CDC / NCHS & CMS (US)', 'Annual federal fiscal year (verify active edition)'],
          ['CPT', 'Professional procedures & services ("What")', 'American Medical Association (AMA)*', 'Annual cycle (*proprietary/licensed material)'],
          ['HCPCS Level II', 'Supplies, DME & select non-physician items', 'CMS (US)', 'Annual & quarterly updates'],
        ],
        footnote: 'No proprietary CPT descriptions or unverified codes are reproduced here.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-code-set', 'term-icd-10-cm', 'term-cpt', 'term-hcpcs'],
    terminologyHighlights: [
      { abbr: 'DNFB', term: 'Discharged Not Final Billed', note: 'Accounts awaiting coding, documentation, or review before claim release.' },
    ],
    relatedLessons: ['ule-025', 'ule-028', 'ule-031', 'ule-033'],
    assessmentReferences: ['asmt-07-coding-modifiers-cdi'],
    flashcards: [
      { id: 'fc-26-1', front: 'Which code set is maintained by the AMA for professional services and procedures?', back: 'CPT (Current Procedural Terminology) — proprietary material requiring licensing for official use.', category: 'Code Sets' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-26-1',
        prompt: 'Conceptually, which code set describes "WHY" the patient received healthcare (the documented diagnosis)?',
        options: ['ICD-10-CM', 'HCPCS Level II supply code', 'CPT modifier', 'Member ID'],
        correctIndex: 0,
        explanation: 'ICD-10-CM is the US clinical modification used to classify documented diagnoses and reasons for encounter.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule026-1',
        title: 'CMS Coding & Billing Portal',
        publisher: 'Centers for Medicare & Medicaid Services',
        url: 'https://www.cms.gov/medicare/coding-billing',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Pending human Source Registry review.',
      },
    ],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'High-level comparison referencing US code sets; consult official current manuals directly.',
    governance: GOV_BATCH3,
  },
  {
    lessonId: 'ule-027',
    slug: 'coding-guidelines-compliance-ethics',
    title: 'Coding Guidelines, Compliance and Professional Ethics',
    summary:
      'Explains official coding guidelines, documentation-supported assignment, upcoding and undercoding compliance risks, query escalation, audits, and ethical responsibilities.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-08',
      domainSlug: 'medical-coding-fundamentals',
      domainTitle: 'Medical Coding Fundamentals and Coding Guidelines',
      departmentGroup: 'Coding & Documentation',
      categoryId: 'cat-08-a',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 19,
    oneLineDefinition:
      'Ethical medical coding follows official guidelines strictly to assign codes supported by the medical record—avoiding both upcoding (over-reporting) and undercoding (under-reporting).',
    learningObjectives: [
      'Explain why official coding guidelines supersede convenience or payment assumptions.',
      'Contrast upcoding and undercoding as compliance and data-integrity risks.',
      'Apply ethical query escalation and audit-readiness principles.',
    ],
    whatYouShouldStudyFirst: 'Review Medical Coding Workflow and Code Set Overview (ule-026).',
    whatComesNext: 'Start Domain 09 with Introduction to ICD-10-CM (ule-028).',
    prerequisites: ['ule-025', 'ule-026'],
    previousLessonId: 'ule-026',
    nextLessonId: 'ule-028',
    explanations: {
      simple: {
        heading: 'Tell the Exact Truth Supported by the Note',
        body: 'Coding ethics follow one simple rule: report exactly what is clearly written in the record—never exaggerate it to get paid more, and never shrink it carelessly to avoid asking questions.',
      },
      beginner: {
        heading: 'Compliance Risks: Upcoding vs. Undercoding',
        body: 'Both exaggerating and deliberately under-reporting distort patient records and violate professional accuracy.',
        keyPoints: [
          'Unsupported code assignment: picking a code not backed by signed documentation.',
          'Upcoding: reporting higher complexity or severity than actually documented or performed.',
          'Undercoding: reporting lower specificity/level than supported, distorting data and revenue.',
        ],
      },
      intermediate: {
        heading: 'Handling Incomplete or Conflicting Records',
        body: 'Never choose whichever code pays more or resolves an edit fastest. Route ambiguous or conflicting records through formal, non-leading provider queries managed by authorized staff.',
        keyPoints: [
          'Follow official guideline hierarchy before informal tips or software prompts.',
          'Respect payer policies as separate from official coding guidelines—never change a true code just to pass a denial.',
        ],
      },
      professional: {
        heading: 'Coding Audits & Continuous Quality Assurance',
        body: 'Routine prospective (pre-bill) and retrospective coding audits detect systematic errors early, identify documentation gaps for education, and demonstrate institutional commitment to compliance.',
        operationalFocus: [
          'Escalate any pressure to alter truthful codes directly to Compliance leadership.',
          'Retain clear audit logs explaining every post-review code adjustment.',
        ],
      },
      expert: {
        heading: 'Ethical Governance & Culture of Integrity',
        body: 'Sustainable RCM organizations align coder performance scorecards around accuracy, audit pass rate, and guideline adherence—safeguarding institutional reputation, patient trust, and regulatory defensibility.',
        strategicConsiderations: [
          'Provide protected time for annual guideline-update training across all coding teams.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-27-ethics',
        title: 'Accuracy Target: Avoiding Upcoding & Undercoding',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule027-ethics' },
          { type: 'glossary-ref', termIds: ['term-coding-guideline', 'term-upcoding', 'term-undercoding', 'term-coding-audit', 'term-documentation-integrity'] },
          {
            type: 'warning-compliance',
            title: 'Zero Fabrication / Legal Notice',
            body: 'Compliance obligations depend on jurisdiction, payer contracts, and applicable statutes. This lesson teaches foundational ethical principles—not legal advice.',
            jurisdictionNote: 'Global ethical principle',
          },
          {
            type: 'key-takeaways',
            items: [
              'The compliant goal is accurate, guideline-supported coding—neither upcoding nor undercoding.',
              'Conflicting or incomplete documentation requires compliant escalation, never guessing.',
              'Routine coding audits strengthen quality, education, and compliance defensibility.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule027-ethics',
        caption: 'Ethical Coding Compliance Comparison',
        headers: ['Practice', 'Description', 'Risk / Impact'],
        rows: [
          ['Accurate Coding', 'Matches signed documentation & official guidelines', 'Compliant, reliable data & fair reimbursement'],
          ['Upcoding', 'Reports higher severity/level than documented', 'Audit recoupments, ethics & regulatory risk'],
          ['Undercoding', 'Reports lower specificity/level than documented', 'Distorted health data & revenue leakage'],
          ['Unsupported Assumption', 'Infers unstated diagnosis or procedure', 'Invalidates record & audit defensibility'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-coding-guideline', 'term-upcoding', 'term-undercoding', 'term-coding-audit', 'term-documentation-integrity'],
    terminologyHighlights: [
      { abbr: 'QA', term: 'Quality Assurance', note: 'Structured sampling reviews validating coding accuracy.' },
    ],
    relatedLessons: ['ule-025', 'ule-026', 'ule-038'],
    assessmentReferences: ['asmt-07-coding-modifiers-cdi'],
    flashcards: [
      { id: 'fc-27-1', front: 'Is intentional undercoding considered an acceptable "safe" compliance strategy?', back: 'No. Both upcoding and intentional undercoding compromise data accuracy and coding ethics; only accurate documentation-supported coding is compliant.', category: 'Compliance' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-27-1',
        prompt: 'What is the ethical response if someone asks a coder to upgrade a documented code solely to increase claim payment?',
        options: ['Comply silently to keep queues moving', 'Refuse unsupported code assignment, cite official guidelines, and escalate through compliance channels', 'Delete the clinical note', 'Downgrade every future claim instead'],
        correctIndex: 1,
        explanation: 'Codes must strictly reflect signed documentation and official guidelines—never revenue pressure.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule027-1',
        title: 'Global RCM Academy Coding Ethics & Compliance Overview',
        publisher: 'Global RCM Academy',
        classification: 'educational-interpretation',
        jurisdiction: 'Global',
        notes: 'Conceptual ethics overview; consult applicable national compliance standards.',
      },
    ],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH3,
  },

  // =========================================================================
  // DOMAIN md-09: ICD-10-CM (ule-028..ule-030) — United States
  // =========================================================================
  {
    lessonId: 'ule-028',
    slug: 'introduction-to-icd-10-cm',
    title: 'Introduction to ICD-10-CM',
    summary:
      'Conceptual overview of the US diagnosis classification system—purpose, chapters and categories, Alphabetic Index and Tabular List relationship, official guidelines, and documentation links.',
    lessonType: 'coding-system',
    taxonomy: {
      domainId: 'md-09',
      domainSlug: 'icd-10-cm-diagnosis-coding',
      domainTitle: 'ICD-10-CM Diagnosis Coding',
      departmentGroup: 'Coding & Documentation',
      categoryId: 'cat-09-a',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 19,
    oneLineDefinition:
      'ICD-10-CM is the United States clinical modification of the WHO ICD-10 system, used across US healthcare settings to classify documented diagnoses, symptoms, and reasons for encounters.',
    learningObjectives: [
      'Explain the purpose of ICD-10-CM and its relationship to WHO ICD-10.',
      'Describe how chapters, categories, the Alphabetic Index, and the Tabular List fit together.',
      'Recognize where to locate official annual ICD-10-CM guidelines and fiscal-year updates.',
    ],
    whatYouShouldStudyFirst: 'Complete Coding Guidelines, Compliance and Professional Ethics (ule-027).',
    whatComesNext: 'Continue to ICD-10-CM Code Structure and Conventions (ule-029).',
    prerequisites: ['ule-026', 'ule-027'],
    previousLessonId: 'ule-027',
    nextLessonId: 'ule-029',
    explanations: {
      simple: {
        heading: 'The US Diagnosis Directory',
        body: 'Whenever a patient visits a US doctor or hospital, ICD-10-CM helps record the exact documented reason for care—whether an illness, injury, screening, or follow-up—using one nationwide organization system.',
      },
      beginner: {
        heading: 'Two Required Parts of the Manual',
        body: 'Every accurate diagnosis lookup uses BOTH halves of ICD-10-CM—never just one.',
        keyPoints: [
          'Alphabetic Index: starting lookup tool arranged alphabetically by main clinical term.',
          'Tabular List: chapter-organized list containing full instructional notes and code rules.',
          'Official Guidelines: federal rulebook governing sequencing, specificity, and reporting.',
        ],
      },
      intermediate: {
        heading: 'Chapters & Clinical Organization',
        body: 'Chapters group conditions logically by body system, etiology, life stage, or encounter reason (such as injuries, pregnancy, symptoms, or health-status factors)—mirroring foundational anatomy literacy.',
        keyPoints: [
          'Always verify the active US federal fiscal-year edition (typically updated October 1 annually).',
          'Do not apply US ICD-10-CM reporting guidelines directly to non-US national health systems.',
        ],
      },
      professional: {
        heading: 'Linkage to Official Public Authorities',
        body: 'US ICD-10-CM files and Official Guidelines for Coding and Reporting are publicly maintained through CDC/NCHS and CMS. Check authoritative releases rather than stale textbook reprints.',
        operationalFocus: [
          'Confirm encounter Date of Service against the active fiscal-year guideline effective date.',
          'Always pair clinical documentation completeness with full Tabular List review.',
        ],
      },
      expert: {
        heading: 'Diagnostic Specificity & Population Health',
        body: 'Beyond claim justification, accurate ICD-10-CM diagnosis reporting feeds quality benchmarking, public-health surveillance, risk adjustment, and clinical research across the US healthcare system.',
        strategicConsiderations: [
          'Monitor annual October 1 fiscal-year updates early so templates and staff training transition smoothly.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-28-overview',
        title: 'Core ICD-10-CM Components',
        blocks: [
          { type: 'glossary-ref', termIds: ['term-icd-10-cm', 'term-alphabetic-index', 'term-tabular-list', 'term-code-category', 'term-coding-guideline'] },
          {
            type: 'warning-compliance',
            title: 'United States-Specific & Annual Update Notice',
            body: 'ICD-10-CM applies to the United States and updates annually on the federal fiscal-year cycle (typically October 1). No specific unverified code descriptions are printed in this conceptual lesson.',
            jurisdictionNote: 'United States specific',
          },
          {
            type: 'key-takeaways',
            items: [
              'ICD-10-CM classifies documented US diagnoses and encounter reasons.',
              'Both the Alphabetic Index AND Tabular List are mandatory during code lookup.',
              'Official guidelines and files are maintained publicly by CDC/NCHS and CMS.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-icd-10-cm', 'term-alphabetic-index', 'term-tabular-list', 'term-code-category', 'term-coding-guideline'],
    terminologyHighlights: [
      { abbr: 'CDC/NCHS', term: 'National Center for Health Statistics', note: 'US federal body publishing ICD-10-CM diagnosis files and guidelines.' },
    ],
    relatedLessons: ['ule-026', 'ule-029', 'ule-030'],
    assessmentReferences: ['asmt-07-coding-modifiers-cdi'],
    flashcards: [
      { id: 'fc-28-1', front: 'Which US agency partners with CMS to maintain ICD-10-CM files and guidelines?', back: 'CDC / National Center for Health Statistics (NCHS).', category: 'ICD-10-CM' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-28-1',
        prompt: 'What is the primary purpose of ICD-10-CM in US healthcare?',
        options: ['Billing durable medical supplies', 'Classifying documented medical diagnoses and reasons for healthcare encounters', 'Listing provider NPI numbers', 'Calculating employer health premiums'],
        correctIndex: 1,
        explanation: 'ICD-10-CM is the US diagnostic classification system.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule028-1',
        title: 'CDC/NCHS ICD-10-CM Official Files & Guidelines Portal',
        publisher: 'CDC / NCHS',
        url: 'https://www.cdc.gov/nchs/icd/icd-10-cm/index.html',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Annual fiscal-year cycle (verify current edition). Pending human review in Source Registry.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH3,
  },
  {
    lessonId: 'ule-029',
    slug: 'icd-10-cm-code-structure-and-conventions',
    title: 'ICD-10-CM Code Structure and Conventions',
    summary:
      'Explains ICD-10-CM alphanumeric structure conceptually—categories, subcategories, completeness, placeholder concept, Includes/Excludes notes, Code first, and Use additional code instructions.',
    lessonType: 'coding-system',
    taxonomy: {
      domainId: 'md-09',
      domainSlug: 'icd-10-cm-diagnosis-coding',
      domainTitle: 'ICD-10-CM Diagnosis Coding',
      departmentGroup: 'Coding & Documentation',
      categoryId: 'cat-09-a',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 21,
    oneLineDefinition:
      'ICD-10-CM codes follow a strict alphanumeric hierarchy—categories, subcategories, placeholders, and completeness rules—governed by built-in instructional conventions printed directly inside the Tabular List.',
    learningObjectives: [
      'Describe the conceptual anatomy of ICD-10-CM categories, subcategories, and extension characters.',
      'Explain the purpose of placeholder characters conceptually.',
      'Differentiate Includes notes, Excludes Type 1 vs. Type 2 notes, "Code first", and "Use additional code" instructions.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to ICD-10-CM (ule-028).',
    whatComesNext: 'Continue to ICD-10-CM Lookup and Documentation Review Workflow (ule-030).',
    prerequisites: ['ule-028'],
    previousLessonId: 'ule-028',
    nextLessonId: 'ule-030',
    explanations: {
      simple: {
        heading: 'Every Character Adds More Detail—Like a Street Address',
        body: 'Think of a broad category like a city name, subcategories like the street and house number, and the final extension like an apartment label. Submitting only the city name is incomplete when the form expects a full address!',
      },
      beginner: {
        heading: 'Conceptual Structure & Completeness',
        body: 'Codes must ALWAYS be reported to the highest level of specificity required by the Tabular List and supported by the record.',
        keyPoints: [
          'Category: broad 3-character family heading (often NOT complete on its own).',
          'Subcategory: additional characters capturing site, etiology, severity, or detail.',
          'Placeholder concept: filler character reserving empty slots so trailing extension characters align accurately.',
        ],
      },
      intermediate: {
        heading: 'Reading Instructional Conventions Carefully',
        body: 'Conventions are mandatory instructions embedded directly inside the official manual—never skip past them.',
        keyPoints: [
          'Includes note: clarifies examples belonging in that category.',
          'Excludes1 (mutually exclusive concept): indicates conditions that cannot be coded together as defined in official notes.',
          'Excludes2 ("not included here"): indicates a separate condition that MAY be coded alongside if both are documented.',
          '"Code first" / "Use additional code": tells coders sequencing priority and when a companion code is needed.',
        ],
      },
      professional: {
        heading: 'Why Truncated or Unchecked Codes Fail',
        body: 'Submitting an incomplete parent category, forgetting a placeholder before a required extension, or ignoring an Excludes note triggers front-end edits, denials, or audit defects.',
        operationalFocus: [
          'Check BOTH chapter-level and category-level notes—instructions cascade downward.',
          'Never guess missing extension characters when the clinical record lacks encounter context.',
        ],
      },
      expert: {
        heading: 'Conventions Take Precedence',
        body: 'Official ICD-10-CM conventions embedded inside the Tabular List override informal memory rules; always verify live official releases when checking new subcategories or revised Excludes notes.',
        strategicConsiderations: [
          'Maintain strict version checks between fiscal years whenever reviewing retrospective charts.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-29-conventions',
        title: 'Conceptual Conventions Reference Table',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule029-conv' },
          { type: 'glossary-ref', termIds: ['term-code-category', 'term-subcategory', 'term-placeholder', 'term-excludes-note', 'term-includes-note', 'term-coding-convention'] },
          {
            type: 'warning-compliance',
            title: 'Conceptual Teaching Only',
            body: 'No unverified specific ICD-10-CM code strings are fabricated here. Always confirm exact codes and official notes in the current CDC/NCHS / CMS release.',
            jurisdictionNote: 'United States specific',
          },
          {
            type: 'key-takeaways',
            items: [
              'Report codes to full required completeness—never leave a header category truncated when subdivisions exist.',
              'Placeholder characters keep trailing extension positions aligned correctly.',
              'Read Includes, Excludes1/Excludes2, "Code first", and "Use additional code" notes at every hierarchy level.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule029-conv',
        caption: 'Core ICD-10-CM Instructional Conventions (Conceptual Guide)',
        headers: ['Convention', 'Conceptual Meaning', 'Key Coding Action'],
        rows: [
          ['Placeholder', 'Reserves empty position before trailing character', 'Insert only where designated by official manual'],
          ['Includes Note', 'Examples included under a heading', 'Confirm condition fits the intended grouping'],
          ['Excludes1', 'Mutually exclusive rule as defined officially', 'Stop & verify official note guidance before combining'],
          ['Excludes2', 'Not included here — separate condition', 'May report both ONLY if both are documented'],
          ['Code First', 'Sequencing instruction for underlying condition', 'Verify primary/underlying sequence rule'],
          ['Use Additional Code', 'Companion detail requested when documented', 'Check note for supporting secondary detail'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-code-category', 'term-subcategory', 'term-placeholder', 'term-excludes-note', 'term-includes-note', 'term-coding-convention'],
    terminologyHighlights: [
      { abbr: 'Excludes1 / 2', term: 'Exclusion Notes', note: 'Always check which type appears in the official Tabular List.' },
    ],
    relatedLessons: ['ule-028', 'ule-030'],
    assessmentReferences: ['asmt-07-coding-modifiers-cdi'],
    flashcards: [
      { id: 'fc-29-1', front: 'Conceptually, how do Excludes1 and Excludes2 notes differ?', back: 'Excludes1 marks mutually exclusive pairings; Excludes2 means "not included here" (both may be reported if both are documented).', category: 'Conventions' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-29-1',
        prompt: 'What is the conceptual purpose of a placeholder character in ICD-10-CM?',
        options: ['To replace unknown patient names', 'To hold an empty structural position so trailing required characters align correctly', 'To bypass payer edits', 'To mark a claim as paid'],
        correctIndex: 1,
        explanation: 'Placeholders reserve empty slots so subsequent required characters remain in their exact assigned position.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule029-1',
        title: 'CDC/NCHS ICD-10-CM Official Guidelines Portal',
        publisher: 'CDC / NCHS',
        url: 'https://www.cdc.gov/nchs/icd/icd-10-cm/index.html',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Pending human Source Registry review.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH3,
  },
  {
    lessonId: 'ule-030',
    slug: 'icd-10-cm-lookup-documentation-workflow',
    title: 'ICD-10-CM Lookup and Documentation Review Workflow',
    summary:
      'Teaches the disciplined step-by-step ICD-10-CM lookup workflow—starting from documented terms, navigating the Alphabetic Index, verifying the Tabular List, checking fiscal-year validity, escalating gaps, and completing QA.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-09',
      domainSlug: 'icd-10-cm-diagnosis-coding',
      domainTitle: 'ICD-10-CM Diagnosis Coding',
      departmentGroup: 'Coding & Documentation',
      categoryId: 'cat-09-a',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'Accurate ICD-10-CM lookup always begins with the signed clinical term, uses the Alphabetic Index to find candidates, confirms every rule inside the Tabular List, and checks fiscal-year completeness.',
    learningObjectives: [
      'Execute the Index → Tabular List confirmation workflow without shortcuts.',
      'Check fiscal-year applicability and completeness requirements before finalizing.',
      'Recognize documentation gaps requiring escalation instead of unsupported code guesses.',
    ],
    whatYouShouldStudyFirst: 'Review ICD-10-CM Code Structure and Conventions (ule-029).',
    whatComesNext: 'Start Domain 10 with Introduction to CPT and Procedure Coding (ule-031).',
    prerequisites: ['ule-028', 'ule-029'],
    previousLessonId: 'ule-029',
    nextLessonId: 'ule-031',
    explanations: {
      simple: {
        heading: 'Look It Up in the Index, Always Double-Check the Main Page',
        body: 'Imagine checking a phone book shortcut and never confirming the full address—you could end up on the wrong street. In ICD-10-CM, the Alphabetic Index gives the lead, and the Tabular List gives the verified answer.',
      },
      beginner: {
        heading: 'Seven Clean Lookup Checkpoints',
        body: 'Follow the exact same sequence every time so nothing important gets skipped.',
        keyPoints: [
          'Start with the exact documented clinical term from the signed note.',
          'Locate the main term and subterms in the Alphabetic Index.',
          'Verify the candidate code, notes, exclusions, and full characters inside the Tabular List.',
          'Confirm fiscal-year edition matches the Date of Service.',
        ],
      },
      intermediate: {
        heading: 'When Documentation Stops Short',
        body: 'If the note omits detail required for an accurate subcategory—such as left vs. right side or encounter context—do not guess. Escalate via compliant query workflow.',
        keyPoints: [
          'Avoid selecting "unspecified" casually when clearer facts exist elsewhere in the signed encounter.',
          'Avoid inventing specificity just to remove an "unspecified" warning.',
        ],
      },
      professional: {
        heading: 'Final Quality Review Before Handoff',
        body: 'Confirm sequencing rules, companion-code instructions, fiscal-year validity, and complete alignment with the signed provider record before releasing to billing.',
        operationalFocus: [
          'Check BOTH encounter-date validity and official guideline chapter instructions.',
          'Document neutral escalation notes when records leave required specificity missing.',
        ],
      },
      expert: {
        heading: 'Repeatable Audit-Ready Lookup Discipline',
        body: 'Experienced coding educators emphasize process repeatability over memorizing isolated code strings—because manuals update annually while disciplined lookup habits endure across every release.',
        strategicConsiderations: [
          'Audit Index-only lookup shortcuts as a primary driver of preventable specificity errors.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-30-steps',
        title: 'Conceptual ICD-10-CM Lookup Sequence',
        blocks: [
          {
            type: 'numbered-workflow',
            title: 'From Clinical Term to Validated Code',
            steps: [
              { stepNumber: '1', title: 'Extract Documented Term', owner: 'Coder', description: 'Read the signed assessment/diagnosis exactly as written by the clinician.' },
              { stepNumber: '2', title: 'Search Alphabetic Index', owner: 'Coder', description: 'Locate the main term and any relevant documented subterms or cross-references.' },
              { stepNumber: '3', title: 'Confirm in Tabular List', owner: 'Coder', description: 'Read full category, subcategory, Includes/Excludes, and sequencing instructions.' },
              { stepNumber: '4', title: 'Check Completeness & Fiscal Year', owner: 'Coder', description: 'Verify placeholders, required extensions, and active edition for the Date of Service.' },
              { stepNumber: '5', title: 'Escalate Gaps or Finalize QA', owner: 'Coder / Query', description: 'Send compliant query if required detail is missing; otherwise complete final QA sign-off.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-alphabetic-index', 'term-tabular-list', 'term-coding-guideline', 'term-provider-query'] },
          {
            type: 'key-takeaways',
            items: [
              'Never assign a diagnosis code solely from the Alphabetic Index—always confirm in the Tabular List.',
              'Check fiscal-year validity against the encounter Date of Service.',
              'Escalate missing required details through compliant clarification channels rather than guessing.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-alphabetic-index', 'term-tabular-list', 'term-coding-guideline', 'term-provider-query'],
    terminologyHighlights: [
      { abbr: 'FY Update', term: 'Federal Fiscal Year Update', note: 'US ICD-10-CM codes typically update October 1 each year.' },
    ],
    relatedLessons: ['ule-028', 'ule-029', 'ule-038'],
    assessmentReferences: ['asmt-07-coding-modifiers-cdi'],
    flashcards: [
      { id: 'fc-30-1', front: 'Why is stopping at the Alphabetic Index a coding mistake?', back: 'Because full instructional notes, Excludes rules, placeholder cues, and required final characters live inside the Tabular List.', category: 'Lookup Workflow' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-30-1',
        prompt: 'What is the mandatory step immediately after locating a candidate code in the ICD-10-CM Alphabetic Index?',
        options: ['Submit the claim immediately', 'Verify the code and all instructional notes in the Tabular List', 'Ask the front desk to guess missing details', 'Change the Date of Service'],
        correctIndex: 1,
        explanation: 'Every candidate code from the Alphabetic Index MUST be verified in the Tabular List.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule030-1',
        title: 'CDC/NCHS ICD-10-CM Official Files Portal',
        publisher: 'CDC / NCHS',
        url: 'https://www.cdc.gov/nchs/icd/icd-10-cm/index.html',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Conceptual workflow; pending human Source Registry review.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH3,
  },

  // =========================================================================
  // DOMAIN md-10: CPT PROCEDURE CODING (ule-031..ule-032) — United States
  // =========================================================================
  {
    lessonId: 'ule-031',
    slug: 'introduction-to-cpt-procedure-coding',
    title: 'Introduction to CPT and Procedure Coding',
    summary:
      'Conceptual introduction to CPT—purpose, professional services and procedures, category overview, contrast with ICD-10-CM, documentation links, and AMA licensing boundaries.',
    lessonType: 'coding-system',
    taxonomy: {
      domainId: 'md-10',
      domainSlug: 'cpt-procedure-coding',
      domainTitle: 'CPT Procedure and Service Coding',
      departmentGroup: 'Coding & Documentation',
      categoryId: 'cat-10-a',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'CPT (Current Procedural Terminology), copyrighted and maintained by the AMA, is the primary US code set describing professional medical, surgical, and diagnostic services and procedures.',
    learningObjectives: [
      'Explain the purpose of CPT and how it differs conceptually from ICD-10-CM.',
      'Summarize the high-level CPT categories (Category I, II, III) conceptually.',
      'Respect AMA copyright and licensing restrictions on official CPT code descriptions.',
    ],
    whatYouShouldStudyFirst: 'Review Medical Coding Workflow and Code Set Overview (ule-026).',
    whatComesNext: 'Continue to CPT Code Organization and Selection Principles (ule-032).',
    prerequisites: ['ule-026'],
    previousLessonId: 'ule-030',
    nextLessonId: 'ule-032',
    explanations: {
      simple: {
        heading: 'Describing "What" the Healthcare Professional Did',
        body: 'If ICD-10-CM explains why you went to the doctor (the problem), CPT explains what service or procedure the doctor performed to evaluate or care for you.',
      },
      beginner: {
        heading: 'Three High-Level CPT Categories (Conceptual)',
        body: 'At a broad educational level, CPT organizes codes into three major categories with distinct roles.',
        keyPoints: [
          'Category I: widely established clinical services, visits, and procedures organized by clinical sections.',
          'Category II: optional supplemental tracking codes focused on quality and performance measurement.',
          'Category III: temporary codes supporting emerging technologies, services, and procedures.',
        ],
      },
      intermediate: {
        heading: 'CPT vs. ICD-10-CM on a Professional Claim',
        body: 'US professional claims link CPT procedure/service codes (what was done) to ICD-10-CM diagnosis codes (why it was done) to support clinical context and medical-necessity review.',
        keyPoints: [
          'Only licensed official AMA manuals/software supply exact copyrighted CPT descriptors and guidelines.',
          'Do not rely on unofficial copied web tables.',
        ],
      },
      professional: {
        heading: 'Licensing & Copyright Awareness',
        body: 'CPT is proprietary intellectual property owned by the American Medical Association (AMA). Educational platforms teach concepts and link to official AMA resources without republishing copyrighted code sets or descriptors.',
        operationalFocus: [
          'Always verify code selection inside your organization’s licensed, current-year CPT resource.',
          'Keep professional service coding distinct from facility-specific revenue coding.',
        ],
      },
      expert: {
        heading: 'Annual Maintenance & Governance',
        body: 'CPT evolves annually to reflect modern medical practice—making structured release readiness, licensed vendor updates, and coder education essential across US healthcare organizations.',
        strategicConsiderations: [
          'Plan annual transition reviews well ahead of effective dates to prevent outdated-code rejections.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-31-cpt',
        title: 'CPT Categories & Licensing Notice',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule031-cats' },
          {
            type: 'warning-compliance',
            title: 'AMA Copyright & Licensing Notice',
            body: 'CPT is a registered trademark and proprietary code set owned by the American Medical Association (AMA). Global RCM Academy teaches CPT concepts only and does NOT reproduce copyrighted CPT codes, descriptions, or tables.',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-cpt', 'term-icd-10-cm', 'term-code-set', 'term-clinical-documentation'] },
          {
            type: 'key-takeaways',
            items: [
              'CPT describes professional medical services and procedures; ICD-10-CM classifies diagnoses.',
              'Categories I, II, and III serve established services, quality tracking, and emerging technology respectively.',
              'Always consult official licensed AMA CPT publications for actual code selection.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule031-cats',
        caption: 'Conceptual Overview of CPT Categories',
        headers: ['Category', 'General Role', 'Typical Usage Context'],
        rows: [
          ['Category I', 'Established services & procedures', 'Core professional clinical billing & reporting'],
          ['Category II', 'Supplemental tracking codes', 'Quality & performance measurement initiatives'],
          ['Category III', 'Temporary emerging-technology codes', 'Data collection on newer services/procedures'],
        ],
        footnote: 'Conceptual descriptions only; official licensed AMA CPT manuals govern exact definitions.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-cpt', 'term-icd-10-cm', 'term-code-set', 'term-clinical-documentation'],
    terminologyHighlights: [
      { abbr: 'AMA', term: 'American Medical Association', note: 'Owner and maintainer of official CPT code sets.' },
    ],
    relatedLessons: ['ule-026', 'ule-032', 'ule-033'],
    assessmentReferences: ['asmt-07-coding-modifiers-cdi'],
    flashcards: [
      { id: 'fc-31-1', front: 'Who owns and licenses official CPT codes in the United States?', back: 'The American Medical Association (AMA).', category: 'CPT Basics' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-31-1',
        prompt: 'How does CPT conceptually differ from ICD-10-CM?',
        options: ['CPT classifies diagnoses; ICD-10-CM classifies procedures', 'CPT describes professional services and procedures; ICD-10-CM classifies diagnoses', 'They are identical systems', 'CPT is maintained by WHO for global tax collection'],
        correctIndex: 1,
        explanation: 'ICD-10-CM answers "why" (diagnosis); CPT answers "what" (professional service/procedure).',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule031-1',
        title: 'AMA CPT Official Information & Licensing',
        publisher: 'American Medical Association (AMA)',
        url: 'https://www.ama-assn.org/practice-management/cpt',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Link-only proprietary authority reference; pending human Source Registry review.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH3,
  },
  {
    lessonId: 'ule-032',
    slug: 'cpt-code-organization-selection-principles',
    title: 'CPT Code Organization and Selection Principles',
    summary:
      'Explains conceptual CPT section organization, documentation specificity, official descriptor reading, annual updates, and compliant selection workflow—without reproducing proprietary CPT tables.',
    lessonType: 'coding-system',
    taxonomy: {
      domainId: 'md-10',
      domainSlug: 'cpt-procedure-coding',
      domainTitle: 'CPT Procedure and Service Coding',
      departmentGroup: 'Coding & Documentation',
      categoryId: 'cat-10-a',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 19,
    oneLineDefinition:
      'Accurate CPT selection reads the full official code descriptor and parent guidelines inside a licensed current-year resource, verifying exact match to documented clinical specificity and annual updates.',
    learningObjectives: [
      'Describe high-level conceptual clinical sections used to organize CPT Category I.',
      'Follow a compliant procedure-selection workflow grounded in signed documentation.',
      'Explain why official full descriptors, section notes, and annual updates must never be skipped.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to CPT and Procedure Coding (ule-031).',
    whatComesNext: 'Start Domain 11 with Introduction to HCPCS Level II (ule-033).',
    prerequisites: ['ule-031'],
    previousLessonId: 'ule-031',
    nextLessonId: 'ule-033',
    explanations: {
      simple: {
        heading: 'Always Read the Full Label—Never Just the Short Nickname',
        body: 'Billing software often shows tiny abbreviated labels for convenience. Choosing a procedure code solely from a shortened nickname is like buying medicine without reading the whole box—you have to read the full official wording first.',
      },
      beginner: {
        heading: 'Conceptual Organization of Established Services',
        body: 'At a broad conceptual level, professional services are organized by service type and body system—such as evaluation/management, anesthesia, surgery, radiology, pathology/laboratory, and medicine.',
        keyPoints: [
          'Read the entire procedure note—approach, site, time (if applicable), and distinct components.',
          'Check section-level guidelines inside the official licensed manual.',
          'Never select a code solely because its abbreviated software label "sounds close."',
        ],
      },
      intermediate: {
        heading: 'Documentation Specificity & Annual Updates',
        body: 'Small clinical wording differences (e.g., approach, complexity, or diagnostic vs. therapeutic intent) can change code selection completely. Codes also get added, revised, or retired on annual cycles.',
        keyPoints: [
          'Verify effective date of service matches the active CPT edition.',
          'Check for bundling relationships and modifier rules separately after confirming the base service.',
        ],
      },
      professional: {
        heading: 'Compliance & Peer Review',
        body: 'Unbundling a single documented service into separate billable pieces without official support creates serious compliance exposure; peer QA protects descriptor fidelity.',
        operationalFocus: [
          'Verify full official descriptor in licensed software/book for every unfamiliar procedure.',
          'Escalate unclear operative or procedure notes to coding leadership/query workflow.',
        ],
      },
      expert: {
        heading: 'Enterprise Charge-Description & Template Alignment',
        body: 'Leading US practices sync charge-entry templates annually against official licensed CPT updates so clinicians and coders operate from clean, current options without carrying retired codes forward.',
        strategicConsiderations: [
          'Decommission retired codes in EHR favorites promptly after each annual update effective date.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-32-workflow',
        title: 'Conceptual CPT Selection Principles',
        blocks: [
          {
            type: 'numbered-workflow',
            title: 'Compliant Procedure-Code Selection Flow',
            steps: [
              { stepNumber: '1', title: 'Review Signed Procedure / Service Note', owner: 'Coder', description: 'Verify every documented action, anatomical site, approach, and service intent.' },
              { stepNumber: '2', title: 'Locate Relevant Section & Guidelines', owner: 'Coder', description: 'Consult the licensed official CPT resource and read introductory section notes.' },
              { stepNumber: '3', title: 'Read Full Official Descriptor', owner: 'Coder', description: 'Confirm exact match against full descriptor—never truncated software nicknames.' },
              { stepNumber: '4', title: 'Verify Active Edition & Edits', owner: 'Coder', description: 'Confirm current-year validity for the Date of Service and review bundling/modifier rules.' },
              { stepNumber: '5', title: 'Escalate Ambiguity or Release', owner: 'Coder / QA', description: 'Query missing specificity; otherwise pass validated code to billing.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-cpt', 'term-coding-guideline', 'term-coding-audit', 'term-clinical-documentation'] },
          {
            type: 'key-takeaways',
            items: [
              'Always verify the FULL official descriptor inside a licensed CPT resource.',
              'Annual updates add, revise, and retire codes—never assume last year’s favorites remain valid.',
              'Documentation specificity drives compliant selection; never unbundle or guess missing details.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-cpt', 'term-coding-guideline', 'term-coding-audit', 'term-clinical-documentation'],
    terminologyHighlights: [
      { abbr: 'Descriptor', term: 'Full Official Code Descriptor', note: 'Complete authoritative wording defining what a procedure code covers.' },
    ],
    relatedLessons: ['ule-031', 'ule-033', 'ule-035'],
    assessmentReferences: ['asmt-07-coding-modifiers-cdi'],
    flashcards: [
      { id: 'fc-32-1', front: 'Why is picking a CPT code solely from a shortened EHR label risky?', back: 'Shortened software labels omit crucial clinical qualifiers, exclusions, and parent guideline rules found only in the full official descriptor.', category: 'CPT Principles' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-32-1',
        prompt: 'What must a coder verify before selecting a procedure code inside billing software?',
        options: ['Only the abbreviated nickname', 'The full official descriptor, section guidelines, documentation match, and active edition for the DOS', 'Whichever code reimburses highest', 'Last decade’s textbook example'],
        correctIndex: 1,
        explanation: 'Full descriptor review against signed documentation and current-year rules is essential.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule032-1',
        title: 'AMA CPT Official Information & Licensing',
        publisher: 'American Medical Association (AMA)',
        url: 'https://www.ama-assn.org/practice-management/cpt',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Link-only reference; zero proprietary CPT content reproduced.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH3,
  },
];
