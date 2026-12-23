import type { Course, LearningPath, Lesson, SourceCitation } from '../types/models';

export const HERO_IMAGE_URL = '/src/assets/images/hero_academy_campus_1797972542970.jpg';
export const FUNDAMENTALS_IMAGE_URL = '/src/assets/images/pathway_fundamentals_1797972542473.jpg';
export const CODING_IMAGE_URL = '/src/assets/images/pathway_coding_1797972543928.jpg';
export const COMPLIANCE_IMAGE_URL = '/src/assets/images/pathway_compliance_1797972543953.jpg';

const CITATION_CMS_BASICS: SourceCitation = {
  id: 'cit-cms-1',
  title: 'Medicare Billing & Claims Processing Overview',
  publisher: 'Centers for Medicare & Medicaid Services (CMS)',
  url: 'https://www.cms.gov/medicare/coding-billing',
  publishedDate: '2025-01-15',
  lastReviewedDate: '2026-11-01',
  jurisdiction: 'United States',
  licenseNote: 'Public US federal guidance; summarized independently for educational orientation.',
};

const CITATION_HHS_HIPAA: SourceCitation = {
  id: 'cit-hhs-1',
  title: 'Summary of the HIPAA Privacy Rule',
  publisher: 'U.S. Department of Health & Human Services (HHS)',
  url: 'https://www.hhs.gov/hipaa/for-professionals/privacy/laws-regulations/index.html',
  publishedDate: '2024-06-10',
  lastReviewedDate: '2026-10-18',
  jurisdiction: 'United States',
  licenseNote: 'Public federal regulatory reference.',
};

const CITATION_WHO_ICD: SourceCitation = {
  id: 'cit-who-1',
  title: 'International Classification of Diseases (ICD) Reference',
  publisher: 'World Health Organization (WHO)',
  url: 'https://www.who.int/standards/classifications/classification-of-diseases',
  publishedDate: '2024-09-01',
  lastReviewedDate: '2026-11-12',
  jurisdiction: 'Global',
  licenseNote: 'Reference link only; proprietary coding manuals are not reproduced.',
};

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'path-rcm-starter',
    slug: 'rcm-foundations-track',
    title: 'RCM Foundations Track',
    audience: 'Complete beginners & career entrants',
    level: 'Absolute Beginner',
    jurisdiction: 'Global',
    durationLabel: '4 sample modules · expandable',
    summary:
      'Build mental models for how healthcare organizations register patients, document care, submit claims, and reconcile revenue across health systems.',
    courseIds: ['course-rcm-orientation', 'course-us-healthcare-overview'],
    imageUrl: FUNDAMENTALS_IMAGE_URL,
    imageAlt: 'Structured healthcare administration study desk with navy linen notebook and muted teal ribbon',
  },
  {
    id: 'path-coding-claims',
    slug: 'coding-and-claims-track',
    title: 'Coding & Claims Architecture',
    audience: 'Billing specialists & coding trainees',
    level: 'Intermediate',
    jurisdiction: 'United States',
    durationLabel: '3 sample modules · expandable',
    summary:
      'Understand classification systems, claim form lifecycles, clearinghouse validation, and electronic transaction standards without relying on rote memorization.',
    courseIds: ['course-coding-principles', 'course-claims-lifecycle'],
    imageUrl: CODING_IMAGE_URL,
    imageAlt: 'Modern medical research workspace with archival folders and laptop',
  },
  {
    id: 'path-governance-leadership',
    slug: 'denials-and-compliance-track',
    title: 'Denials, Privacy & Governance',
    audience: 'Experienced analysts & RCM managers',
    level: 'Advanced',
    jurisdiction: 'Comparative',
    durationLabel: '2 sample modules · expandable',
    summary:
      'Establish disciplined privacy habits, structured root-cause denial workflows, and audit-ready operational controls.',
    courseIds: ['course-denials-framework', 'course-privacy-foundations'],
    imageUrl: COMPLIANCE_IMAGE_URL,
    imageAlt: 'Contemporary international healthcare policy seminar room with deep navy wall panels',
  },
];

export const LESSONS: Lesson[] = [
  {
    id: 'lesson-rcm-101',
    courseId: 'course-rcm-orientation',
    moduleId: 'mod-rcm-1',
    order: 1,
    title: 'What Is Revenue Cycle Management?',
    summary:
      'A clear structural definition of the financial lifecycle connecting patient scheduling to final balance resolution.',
    durationMinutes: 8,
    formats: ['one-line-definition', 'short-explanation', 'workflow', 'example'],
    level: 'Absolute Beginner',
    jurisdiction: 'Global',
    status: 'sample',
    lastReviewedDate: '2026-11-15',
    citations: [CITATION_CMS_BASICS],
    blocks: [
      {
        type: 'one-line-definition',
        term: 'Revenue Cycle Management (RCM)',
        text: 'The coordinated administrative and clinical process healthcare organizations use to capture, bill, track, and collect reimbursement for patient services.',
      },
      {
        type: 'short-explanation',
        heading: 'Why RCM exists across every health system',
        paragraphs: [
          'Every healthcare provider—whether a solo outpatient clinic, a multi-specialty practice, or a national hospital network—must verify funding responsibility, document delivered care accurately, and reconcile payments transparently.',
          'While payer rules differ significantly between the United States, universal public systems, and mixed private markets, the underlying operational sequence remains remarkably consistent: prepare before the visit, capture accurately during the visit, and resolve cleanly after the visit.',
        ],
      },
      {
        type: 'workflow',
        heading: 'High-level three-stage RCM workflow',
        steps: [
          {
            step: '01',
            title: 'Front-End (Pre-Service)',
            detail: 'Appointment scheduling, demographic registration, coverage verification, and prior authorization checks.',
          },
          {
            step: '02',
            title: 'Mid-Cycle (Service & Capture)',
            detail: 'Clinical documentation, classification/coding review, charge entry, and internal claim readiness edits.',
          },
          {
            step: '03',
            title: 'Back-End (Post-Service)',
            detail: 'Claim submission, remittance posting, accounts receivable follow-up, denial resolution, and reporting.',
          },
        ],
      },
      {
        type: 'example',
        heading: 'Illustrative outpatient visit flow (non-clinical)',
        scenario: 'A patient books a routine specialist consultation at an outpatient clinic.',
        walkthrough: [
          'Before arrival, the registration team confirms identity details and checks active coverage rules.',
          'Following the visit, the provider finalizes documentation describing the reason for care and services rendered.',
          'The billing team translates those records into an authorized claim or invoice and tracks settlement until the balance reaches zero.',
        ],
      },
      {
        type: 'assessment-link',
        heading: 'Check your understanding',
        format: 'quiz',
        description: 'Open the sample RCM Foundations Quiz in the Practice area to review these core lifecycle stages.',
        targetId: 'quiz-rcm-basics',
      },
    ],
  },
  {
    id: 'lesson-rcm-102',
    courseId: 'course-rcm-orientation',
    moduleId: 'mod-rcm-1',
    order: 2,
    title: 'Global vs. US Healthcare Billing Models',
    summary:
      'Comparing multi-payer insurance workflows in the United States with single-payer and mixed international frameworks.',
    durationMinutes: 10,
    formats: ['short-explanation', 'comparison-table', 'practical-exercise'],
    level: 'Absolute Beginner',
    jurisdiction: 'Comparative',
    status: 'sample',
    lastReviewedDate: '2026-11-15',
    citations: [CITATION_WHO_ICD, CITATION_CMS_BASICS],
    blocks: [
      {
        type: 'short-explanation',
        heading: 'Jurisdiction matters before applying any rule',
        paragraphs: [
          'A frequent beginner mistake is assuming that US-specific claim forms or regulations apply worldwide. Throughout Global RCM Academy, every module explicitly displays its jurisdiction scope: Global, United States, or Comparative.',
        ],
      },
      {
        type: 'comparison-table',
        heading: 'Structural comparison at a glance',
        caption: 'Generalized educational overview. National policies vary and evolve periodically.',
        columns: ['Dimension', 'United States (Multi-Payer)', 'Single-Payer / Public Systems'],
        rows: [
          [
            'Primary Funding',
            'Mix of commercial insurers, federal programs, and patient self-pay',
            'Primarily tax-funded national or regional health authorities',
          ],
          [
            'Core Claim Formats',
            'Standardized electronic formats (e.g., 837P/837I) and paper equivalents',
            'Regional electronic feeds, DRG budgets, or capitation rosters',
          ],
          [
            'Diagnosis Standards',
            'ICD-10-CM (US clinical modification)',
            'WHO ICD-10 or ICD-11 / national modifications depending on country',
          ],
          [
            'Patient Cost-Sharing',
            'Commonly includes deductibles, copayments, and coinsurance',
            'Often lower at point of care; supplemental private plans vary',
          ],
        ],
      },
      {
        type: 'practical-exercise',
        heading: 'Orientation reflection exercise',
        prompt: 'Identify the funding model in the country where you currently live or plan to support.',
        checklist: [
          'Name the primary public or statutory oversight agency.',
          'List whether private supplemental insurance is commonly used.',
          'Note which international classification edition is currently adopted locally.',
        ],
      },
    ],
  },
  {
    id: 'lesson-rcm-103',
    courseId: 'course-rcm-orientation',
    moduleId: 'mod-rcm-2',
    order: 3,
    title: 'Key Roles Across the Revenue Cycle',
    summary:
      'Understanding how registrars, coders, billers, analysts, and compliance officers collaborate across teams.',
    durationMinutes: 7,
    formats: ['short-explanation', 'detailed-theory'],
    level: 'Absolute Beginner',
    jurisdiction: 'Global',
    status: 'sample',
    lastReviewedDate: '2026-11-12',
    citations: [CITATION_CMS_BASICS],
    blocks: [
      {
        type: 'detailed-theory',
        heading: 'Role specialization and handoff quality',
        sections: [
          {
            subheading: 'Front-end specialists',
            body: 'Patient Access and Eligibility Coordinators reduce downstream rework by validating accurate demographics, policy effective dates, and pre-service approvals before clinical care begins.',
          },
          {
            subheading: 'Mid-cycle coding & documentation teams',
            body: 'Medical Coders and Clinical Documentation specialists review completed provider records to assign standardized diagnostic and procedural codes strictly supported by the medical record.',
          },
          {
            subheading: 'Back-end billing & governance teams',
            body: 'Billing Specialists, AR Analysts, and Denial Managers oversee claim transmission, reconcile remittances, monitor aging metrics, and feed trend insights back to front-end teams.',
          },
        ],
      },
    ],
  },
  {
    id: 'lesson-us-101',
    courseId: 'course-us-healthcare-overview',
    moduleId: 'mod-us-1',
    order: 1,
    title: 'Overview of US Payer Categories',
    summary:
      'Distinguishing commercial insurers, Medicare, Medicaid, and other federal or statutory coverage programs.',
    durationMinutes: 9,
    formats: ['one-line-definition', 'comparison-table'],
    level: 'Beginner',
    jurisdiction: 'United States',
    status: 'sample',
    lastReviewedDate: '2026-11-01',
    citations: [CITATION_CMS_BASICS],
    blocks: [
      {
        type: 'one-line-definition',
        term: 'Third-Party Payer',
        text: 'An organization—such as a commercial insurance carrier or government program—that finances or reimburses covered healthcare services on behalf of a patient.',
      },
      {
        type: 'comparison-table',
        heading: 'Major US payer categories',
        columns: ['Category', 'General Administration', 'Key Educational Focus'],
        rows: [
          ['Commercial Plans', 'Private insurers (employer-sponsored or individual)', 'Plan contracts, fee schedules, network rules'],
          ['Medicare', 'Federal program administered via CMS', 'Parts A–D structure, MAC regions, federal manuals'],
          ['Medicaid', 'Joint federal-state programs', 'State-specific eligibility and policy variations'],
          ['Self-Pay / Uninsured', 'Direct patient financial responsibility', 'Transparent estimates, financial assistance policies'],
        ],
      },
    ],
  },
  {
    id: 'lesson-coding-101',
    courseId: 'course-coding-principles',
    moduleId: 'mod-code-1',
    order: 1,
    title: 'Diagnostic vs. Procedural Classification Principles',
    summary:
      'Learning the conceptual distinction between coding "why" care happened and "what" service was performed.',
    durationMinutes: 8,
    formats: ['one-line-definition', 'comparison-table', 'example'],
    level: 'Beginner',
    jurisdiction: 'Global',
    status: 'sample',
    lastReviewedDate: '2026-11-10',
    citations: [CITATION_WHO_ICD],
    blocks: [
      {
        type: 'one-line-definition',
        term: 'Medical Coding',
        text: 'The standardized process of translating documented diagnoses, procedures, and supplies into structured alphanumeric codes for reporting, analytics, and reimbursement.',
      },
      {
        type: 'comparison-table',
        heading: 'Core code-set purposes',
        columns: ['Question Answered', 'Code Purpose', 'Representative Standard'],
        rows: [
          ['Why was the patient seen?', 'Diagnosis / condition classification', 'WHO ICD-10 / ICD-11, ICD-10-CM (US)'],
          ['What service was performed?', 'Procedure / intervention reporting', 'National or statutory procedure classifications'],
          ['What supply or equipment was used?', 'Items, devices, and non-physician services', 'Jurisdiction-specific supply code schedules'],
        ],
      },
    ],
  },
  {
    id: 'lesson-claims-101',
    courseId: 'course-claims-lifecycle',
    moduleId: 'mod-claim-1',
    order: 1,
    title: 'Rejections vs. Denials in Claim Workflows',
    summary:
      'Differentiating pre-adjudication syntax rejections from post-adjudication payer denials.',
    durationMinutes: 7,
    formats: ['one-line-definition', 'workflow'],
    level: 'Intermediate',
    jurisdiction: 'United States',
    status: 'sample',
    lastReviewedDate: '2026-11-05',
    citations: [CITATION_CMS_BASICS],
    blocks: [
      {
        type: 'one-line-definition',
        term: 'Clean Claim',
        text: 'A submitted claim that contains all required data elements accurately and passes automated formatting and payer-readiness checks without requiring manual correction.',
      },
      {
        type: 'workflow',
        heading: 'Where rejections and denials occur',
        steps: [
          { step: '01', title: 'Clearinghouse / Front-End Check', detail: 'Formatting or missing-field errors trigger a rejection before the claim enters payer adjudication.' },
          { step: '02', title: 'Payer Adjudication', detail: 'The payer evaluates member eligibility, policy coverage, medical necessity, and contract rules.' },
          { step: '03', title: 'Remittance Outcome', detail: 'The payer issues payment, contractual adjustment, or a formal denial requiring correction or appeal.' },
        ],
      },
    ],
  },
  {
    id: 'lesson-denials-101',
    courseId: 'course-denials-framework',
    moduleId: 'mod-den-1',
    order: 1,
    title: 'Root-Cause Denial Prevention Framework',
    summary:
      'Structuring denial tracking to turn reactive rework into upstream operational improvement.',
    durationMinutes: 9,
    formats: ['short-explanation', 'case-study'],
    level: 'Advanced',
    jurisdiction: 'Global',
    status: 'sample',
    lastReviewedDate: '2026-11-18',
    citations: [CITATION_CMS_BASICS],
    blocks: [
      {
        type: 'short-explanation',
        heading: 'Moving from individual appeals to systemic prevention',
        paragraphs: [
          'High-performing revenue cycle teams do not treat every denial as an isolated task. By grouping denials by root cause—registration, authorization, coding, timely filing, or duplicate submission—leaders can direct coaching and automated edits where they produce the largest reduction in rework.',
        ],
      },
      {
        type: 'assessment-link',
        heading: 'Explore the related case study',
        format: 'case-study',
        description: 'Inspect how a sample outpatient team diagnoses a spike in eligibility-related denials.',
        targetId: 'case-eligibility-spike',
      },
    ],
  },
  {
    id: 'lesson-privacy-101',
    courseId: 'course-privacy-foundations',
    moduleId: 'mod-priv-1',
    order: 1,
    title: 'Minimum Necessary Principle & Data Stewardship',
    summary:
      'Core privacy obligations when handling protected health information across billing operations.',
    durationMinutes: 6,
    formats: ['one-line-definition', 'short-explanation'],
    level: 'Beginner',
    jurisdiction: 'United States',
    status: 'sample',
    lastReviewedDate: '2026-10-18',
    citations: [CITATION_HHS_HIPAA],
    blocks: [
      {
        type: 'one-line-definition',
        term: 'Minimum Necessary Standard',
        text: 'A privacy principle requiring organizations to limit access, use, and disclosure of protected health information to the least amount needed to accomplish the intended operational purpose.',
      },
      {
        type: 'short-explanation',
        heading: 'Operational note for learners',
        paragraphs: [
          'This lesson introduces general privacy concepts for US operations and does not constitute legal advice. Organizations must always consult their designated privacy officer and current regional legislation—such as GDPR, HIPAA, or national health data laws.',
        ],
      },
    ],
  },
];

export const COURSES: Course[] = [
  {
    id: 'course-rcm-orientation',
    slug: 'rcm-orientation',
    title: 'Introduction to Revenue Cycle Management',
    subtitle: 'Sample foundation course demonstrating our structured multi-format lesson layout.',
    departmentId: 'foundations',
    domainSlug: 'medical-billing-fundamentals',
    level: 'Absolute Beginner',
    jurisdiction: 'Global',
    durationLabel: '25 min · 3 sample lessons',
    status: 'sample',
    overview:
      'Designed as the entry point for newcomers worldwide, this sample foundation course introduces the end-to-end revenue cycle, clarifies global versus US billing models, and maps how collaborative teams maintain financial accuracy.',
    outcomes: [
      'Describe front-end, mid-cycle, and back-end revenue cycle responsibilities.',
      'Distinguish global health system structures from US multi-payer regulations.',
      'Identify core career roles and handoffs across an outpatient billing workflow.',
    ],
    prerequisites: ['No prior healthcare or accounting background required.'],
    imageUrl: FUNDAMENTALS_IMAGE_URL,
    imageAlt: 'Deep navy study notebook and paper sheets on a stone desk',
    publishedDate: '2026-09-01',
    lastReviewedDate: '2026-11-15',
    citations: [CITATION_CMS_BASICS, CITATION_WHO_ICD],
    modules: [
      {
        id: 'mod-rcm-1',
        courseId: 'course-rcm-orientation',
        order: 1,
        title: 'Module 1: Core Concepts & Systems',
        description: 'Foundational definitions and comparative international billing context.',
        lessonIds: ['lesson-rcm-101', 'lesson-rcm-102'],
      },
      {
        id: 'mod-rcm-2',
        courseId: 'course-rcm-orientation',
        order: 2,
        title: 'Module 2: Operational Teams',
        description: 'Understanding specialized roles across the patient financial journey.',
        lessonIds: ['lesson-rcm-103'],
      },
    ],
  },
  {
    id: 'course-us-healthcare-overview',
    slug: 'us-healthcare-overview',
    title: 'US Healthcare Payer Landscape (Sample)',
    subtitle: 'Foundational orientation to commercial, federal, and state coverage categories.',
    departmentId: 'foundations',
    domainSlug: 'us-healthcare-system',
    level: 'Beginner',
    jurisdiction: 'United States',
    durationLabel: '9 min · 1 sample lesson',
    status: 'sample',
    overview:
      'A US-scoped introductory course placeholder illustrating how regulatory jurisdiction is clearly labeled throughout the Global RCM Academy curriculum.',
    outcomes: [
      'Differentiate major US payer categories and administrative oversight bodies.',
      'Recognize why state and federal rules require separate verification.',
    ],
    prerequisites: ['Recommended: Introduction to Revenue Cycle Management.'],
    imageUrl: COMPLIANCE_IMAGE_URL,
    imageAlt: 'Modern healthcare policy seminar room with reference shelving',
    publishedDate: '2026-09-12',
    lastReviewedDate: '2026-11-01',
    citations: [CITATION_CMS_BASICS],
    modules: [
      {
        id: 'mod-us-1',
        courseId: 'course-us-healthcare-overview',
        order: 1,
        title: 'Module 1: Payer Architecture',
        description: 'High-level structural overview of third-party reimbursement in the US.',
        lessonIds: ['lesson-us-101'],
      },
    ],
  },
  {
    id: 'course-coding-principles',
    slug: 'coding-principles',
    title: 'Principles of Medical Coding (Sample)',
    subtitle: 'Conceptual introduction to diagnostic and procedural classification frameworks.',
    departmentId: 'coding',
    domainSlug: 'medical-coding',
    level: 'Beginner',
    jurisdiction: 'Global',
    durationLabel: '8 min · 1 sample lesson',
    status: 'sample',
    overview:
      'Provides an original, non-proprietary conceptual preview of how clinical documentation maps to standardized code sets worldwide.',
    outcomes: [
      'Differentiate diagnostic classification from procedural reporting.',
      'Understand why proprietary code manuals require licensed access.',
    ],
    prerequisites: ['Basic familiarity with clinical visits or healthcare administration.'],
    imageUrl: CODING_IMAGE_URL,
    imageAlt: 'Quiet medical research workspace with white and teal folders',
    publishedDate: '2026-10-01',
    lastReviewedDate: '2026-11-10',
    citations: [CITATION_WHO_ICD],
    modules: [
      {
        id: 'mod-code-1',
        courseId: 'course-coding-principles',
        order: 1,
        title: 'Module 1: Classification Foundations',
        description: 'How standardized code systems serve clinical analytics and billing.',
        lessonIds: ['lesson-coding-101'],
      },
    ],
  },
  {
    id: 'course-claims-lifecycle',
    slug: 'claims-lifecycle',
    title: 'Claims Management & Validation Lifecycle (Sample)',
    subtitle: 'Distinguishing front-end rejections from formal payer denials.',
    departmentId: 'claims-edis',
    domainSlug: 'claims-management',
    level: 'Intermediate',
    jurisdiction: 'United States',
    durationLabel: '7 min · 1 sample lesson',
    status: 'sample',
    overview:
      'Sample intermediate blueprint mapping the path of an electronic claim from charge capture through clearinghouse edits to final payer remittance.',
    outcomes: [
      'Distinguish pre-adjudication rejections from adjudicated denials.',
      'Identify typical edit gates in electronic claim submission.',
    ],
    prerequisites: ['Introduction to Revenue Cycle Management.'],
    publishedDate: '2026-10-10',
    lastReviewedDate: '2026-11-05',
    citations: [CITATION_CMS_BASICS],
    modules: [
      {
        id: 'mod-claim-1',
        courseId: 'course-claims-lifecycle',
        order: 1,
        title: 'Module 1: Clean Claim Flow',
        description: 'Mapping claim status checkpoints before and after adjudication.',
        lessonIds: ['lesson-claims-101'],
      },
    ],
  },
  {
    id: 'course-denials-framework',
    slug: 'denials-framework',
    title: 'Denial Management & Prevention Architecture (Sample)',
    subtitle: 'Structured root-cause classification for experienced billing teams.',
    departmentId: 'collections-denials',
    domainSlug: 'denial-management',
    level: 'Advanced',
    jurisdiction: 'Global',
    durationLabel: '9 min · 1 sample lesson',
    status: 'sample',
    overview:
      'A leadership-oriented preview demonstrating how root-cause tracking converts denial volume into actionable front-end process improvements.',
    outcomes: [
      'Categorize recurring denials into upstream operational buckets.',
      'Structure feedback loops between AR teams and registration staff.',
    ],
    prerequisites: ['Prior experience in claims management or AR operations.'],
    publishedDate: '2026-10-20',
    lastReviewedDate: '2026-11-18',
    citations: [CITATION_CMS_BASICS],
    modules: [
      {
        id: 'mod-den-1',
        courseId: 'course-denials-framework',
        order: 1,
        title: 'Module 1: Systemic Prevention',
        description: 'Moving beyond individual claim rework to trend mitigation.',
        lessonIds: ['lesson-denials-101'],
      },
    ],
  },
  {
    id: 'course-privacy-foundations',
    slug: 'privacy-foundations',
    title: 'Privacy & Data Stewardship (HIPAA Orientation)',
    subtitle: 'Essential handling principles for protected health information.',
    departmentId: 'governance-leadership',
    domainSlug: 'hipaa',
    level: 'Beginner',
    jurisdiction: 'United States',
    durationLabel: '6 min · 1 sample lesson',
    status: 'sample',
    overview:
      'Introductory compliance framework explaining the minimum necessary standard and clear boundaries between educational concepts and legal guidance.',
    outcomes: [
      'Summarize the intent of the minimum necessary principle.',
      'Recognize when to escalate privacy questions to institutional officers.',
    ],
    prerequisites: ['None.'],
    publishedDate: '2026-10-05',
    lastReviewedDate: '2026-10-18',
    citations: [CITATION_HHS_HIPAA],
    modules: [
      {
        id: 'mod-priv-1',
        courseId: 'course-privacy-foundations',
        order: 1,
        title: 'Module 1: Privacy Principles',
        description: 'Baseline handling expectations for healthcare administrative teams.',
        lessonIds: ['lesson-privacy-101'],
      },
    ],
  },
];

export function getCourseById(courseId: string): Course | undefined {
  return COURSES.find((c) => c.id === courseId || c.slug === courseId);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === lessonId);
}

export function getLessonsForCourse(course: Course): Lesson[] {
  const orderedIds = course.modules.flatMap((m) => m.lessonIds);
  return orderedIds
    .map((id) => LESSONS.find((l) => l.id === id))
    .filter((l): l is Lesson => Boolean(l));
}
