import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH6 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending Authorization & Credentialing Subject-Matter Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-23',
  nextReview: '2027-06-23',
  changeNote:
    'Authored in Curriculum Batch 6 (Prompt 16). United States-specific conceptual overview; zero invented deadlines, fabricated identifiers, or real PHI.',
  reviewChecklistComplete: true,
};

const CIT_ACADEMY_US = {
  id: 'cit-b6-academy-us',
  title: 'Global RCM Academy Original Educational Synthesis',
  publisher: 'Global RCM Academy',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-23',
  notes: 'Original illustrative workflow synthesis strictly for educational purposes.',
};

const CIT_CMS_PA = {
  id: 'cit-b6-cms-pa',
  title: 'HealthCare.gov Preauthorization Glossary Overview',
  publisher: 'U.S. Centers for Medicare & Medicaid Services',
  url: 'https://www.healthcare.gov/glossary/preauthorization/',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-23',
  notes: 'Link-only reference (pending CMS verification). Authorization requirements vary by payer and plan.',
};

const CIT_NPPES = {
  id: 'cit-b6-nppes',
  title: 'NPPES National Provider Identifier Registry',
  publisher: 'Centers for Medicare & Medicaid Services',
  url: 'https://npiregistry.cms.hhs.gov/',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-23',
  notes: 'Official US NPI enumeration registry (pending CMS verification). NPI alone does not establish payer enrollment.',
};

const CIT_PECOS = {
  id: 'cit-b6-pecos',
  title: 'CMS Medicare Provider Enrollment (PECOS) Portal Overview',
  publisher: 'Centers for Medicare & Medicaid Services',
  url: 'https://www.cms.gov/medicare/enrollment-renewal/providers-suppliers',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-23',
  notes: 'US Medicare-specific portal reference (pending CMS verification). Check current CMS guidance before submitting applications.',
};

/**
 * Curriculum Batch 6 — Part A:
 * - md-22: Prior Authorization, Referrals and Utilization Management (ule-072..ule-075)
 * - md-23: Provider Credentialing, Enrollment, NPI, PECOS and CAQH (ule-076..ule-079)
 * All lessons are United States-specific educational overviews.
 */
export const LESSONS_BATCH6_AUTH_AND_CRED: UniversalLessonRecord[] = [
  // =========================================================================
  // DOMAIN md-22: PRIOR AUTHORIZATION, REFERRALS & UM (ule-072..ule-075)
  // =========================================================================
  {
    lessonId: 'ule-072',
    slug: 'introduction-to-prior-authorization',
    title: 'Introduction to Prior Authorization',
    summary:
      'Explains the purpose of prior authorization in US healthcare, distinguishes prior authorization from referrals and eligibility verification, highlights common services that may require review, and clarifies why requirements vary by payer and plan.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-22',
      domainSlug: 'prior-authorization-utilization-management',
      domainTitle: 'Prior Authorization, Referrals and Utilization Management',
      departmentGroup: 'Patient Access & Coverage',
      categoryId: 'cat-22-a',
      topicId: 'top-22-1',
      conceptIds: ['con-prior-auth'],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Prior authorization is a payer-required advance review determining whether a specific planned service, item, or medication meets coverage criteria before it is delivered.',
    learningObjectives: [
      'Define prior authorization and explain its role in US revenue cycle workflows.',
      'Differentiate prior authorization from specialist referrals and eligibility verification.',
      'Identify stakeholder roles and explain why authorization rules vary by payer and plan.',
    ],
    whatYouShouldStudyFirst: 'Review eligibility and benefits verification concepts in Domain md-07.',
    whatComesNext: 'Continue to Prior Authorization Workflow and Documentation (ule-073).',
    prerequisites: ['ule-071'],
    previousLessonId: 'ule-071',
    nextLessonId: 'ule-073',
    explanations: {
      simple: {
        heading: 'Getting Advance Coverage Approval Before Care',
        body: 'Imagine checking with your insurance company before a big planned repair to confirm the work is approved under your policy. Prior authorization plays that same role for selected medical services—confirming coverage criteria ahead of time.',
        analogy: 'Like obtaining written approval from a home warranty plan before scheduling a major appliance replacement.',
      },
      beginner: {
        heading: 'How PA Differs from Eligibility and Referrals',
        body: 'Eligibility confirms the patient has an active plan today; a referral directs the patient from a primary care clinician to a specialist; prior authorization seeks payer approval for a specific planned service.',
        keyPoints: [
          'Active eligibility does NOT automatically mean a service is pre-approved.',
          'A referral connects a patient to a specialist; it rarely substitutes for service-level PA.',
          'Exact PA lists differ across commercial, Medicare Advantage, and state Medicaid plans.',
        ],
      },
      intermediate: {
        heading: 'Services That Commonly Trigger Review',
        body: 'Payers often flag higher-cost or specialized services such as advanced imaging, certain outpatient surgeries, inpatient admissions, specialty medications, and selected durable medical equipment—always verify against the specific plan.',
        keyPoints: [
          'Emergency care generally follows distinct rules rather than routine pre-service PA.',
          'An authorization approval confirms criteria review, not a 100% payment guarantee.',
        ],
      },
      professional: {
        heading: 'Coordinating Providers, Payers, and Administrative Staff',
        body: 'Clinicians determine medical appropriateness and author supporting clinical records; administrative staff verify payer requirements, assemble complete packets, and log tracking details; payers review submitted documentation against plan policy.',
        operationalFocus: [
          'Separate administrative verification from clinical decision-making.',
          'Never promise a patient that a service is covered solely because an authorization request was submitted.',
        ],
      },
      expert: {
        heading: 'Payer-Level Policy Variability & Governance',
        body: 'Even within a single insurance carrier, employer-funded group plans, marketplace policies, and Medicare Advantage contracts may maintain completely different authorization matrices. Teams must rely on verified plan-specific lookups rather than static memory.',
        strategicConsiderations: [
          'Maintain version-controlled payer verification checklists without hardcoding universal deadlines.',
          'Track authorization-related denials upstream to improve front-end screening.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-072-1',
        title: 'Eligibility vs. Referral vs. Prior Authorization',
        blocks: [
          {
            type: 'paragraph',
            text: 'In US healthcare billing, three pre-service concepts are frequently confused. Treating them as interchangeable causes scheduled services to move forward without the required plan approval.',
          },
          { type: 'comparison-table', tableId: 'tbl-072-distinctions' },
          {
            type: 'warning-compliance',
            title: 'No Universal Authorization List',
            body: 'There is no single nationwide list of services requiring prior authorization or one universal turnaround deadline. Requirements vary by payer, plan contract, and jurisdiction. Always verify directly through official payer channels.',
            jurisdictionNote: 'United States — plan- and payer-specific.',
          },
        ],
      },
      {
        id: 'sec-072-2',
        title: 'Roles Across the Authorization Process',
        blocks: [
          {
            type: 'list',
            title: 'Key Stakeholders',
            items: [
              'Ordering/Rendering Provider: Determines clinical need and supplies accurate clinical documentation.',
              'Administrative / Access Staff: Checks plan requirements, collects packet elements, submits requests, logs tracking numbers, and communicates status.',
              'Payer / Utilization Management Team: Reviews submitted details against active plan criteria and issues determinations.',
              'Patient: Confirms plan card details and understands estimated scheduling timelines.',
            ],
          },
          { type: 'diagram', diagramId: 'diag-072-pa-flow' },
          { type: 'glossary-ref', termIds: ['term-prior-auth', 'term-referral', 'term-utilization-management'] },
          {
            type: 'key-takeaways',
            items: [
              'Prior authorization checks plan approval for a specific service; eligibility checks active coverage; referrals guide specialist access.',
              'An approved PA does not guarantee payment if eligibility lapses, claims contain errors, or services differ from what was approved.',
              'Verify PA requirements per patient plan—never assume two plans from the same insurer match.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-072-1',
        title: 'Confusing a Referral with Prior Authorization',
        scenarioLabel: 'Fictional US Clinic Scenario — Harborview Orthopedics',
        context: 'A patient arrives with an HMO primary care referral for an orthopedic consult. The orthopedist then orders an outpatient MRI.',
        steps: [
          { label: 'Step 1', detail: 'Access staff confirm the PCP referral covers the initial specialist visit.' },
          { label: 'Step 2', detail: 'Before scheduling the MRI, staff check plan-specific imaging authorization rules.' },
          { label: 'Step 3', detail: 'The plan confirms the MRI requires a separate prior authorization request distinct from the specialist referral.' },
        ],
        outcome: 'Scheduling waits for the MRI authorization determination, preventing an avoidable post-service denial.',
        educationalNote: 'Fictional scenario illustrating conceptual distinctions only; actual payer policies vary.',
      },
    ],
    tables: [
      {
        id: 'tbl-072-distinctions',
        caption: 'Core Pre-Service Verification Concepts (US Conceptual Overview)',
        headers: ['Concept', 'Primary Question Answered', 'Issued By', 'Replaces the Others?'],
        rows: [
          ['Eligibility Verification', 'Is the member actively covered on the date of service?', 'Payer / Eligibility System', 'No — active coverage does not waive PA'],
          ['Referral', 'Has a PCP directed the patient to a specialist?', 'Primary Care Clinician (where required)', 'No — rarely approves high-cost procedures'],
          ['Prior Authorization', 'Does this specific planned service meet plan criteria?', 'Payer / UM Review Team', 'No — still requires active eligibility'],
        ],
        footnote: 'General educational comparison; verify specific plan rules for every encounter.',
      },
    ],
    diagrams: [
      {
        id: 'diag-072-pa-flow',
        kind: 'prior-auth-workflow',
        title: 'Prior Authorization End-to-End Lifecycle (Conceptual)',
        description: 'Five-stage administrative path distinguishing check, packet assembly, submission, status tracking, and final confirmation.',
        caption: 'Illustrative US educational workflow. Turnaround rules and submission channels vary by payer and plan.',
        accessibleSummary: 'Five-step horizontal workflow: 1. Check Need, 2. Gather Packet, 3. Submit and Log reference number, 4. Track Status (pending, incomplete, approved, denied), 5. Confirm dates, units, and codes or escalate.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-prior-auth', 'term-referral', 'term-utilization-management', 'term-authorization-request'],
    terminologyHighlights: [
      { abbr: 'PA', term: 'Prior Authorization', glossaryId: 'term-prior-auth', note: 'Advance plan review for designated services.' },
      { abbr: 'UM', term: 'Utilization Management', glossaryId: 'term-utilization-management', note: 'Review of appropriateness and criteria.' },
    ],
    relatedLessons: ['ule-073', 'ule-074', 'ule-075'],
    assessmentReferences: ['asmt-10-auth-cred-payers'],
    flashcards: [
      { id: 'fc-072-1', front: 'Does an active eligibility check prove prior authorization is approved?', back: 'No. Eligibility confirms active coverage, while PA reviews a specific planned service.', category: 'Concepts' },
      { id: 'fc-072-2', front: 'How does a referral differ from a prior authorization?', back: 'A referral directs a patient from a PCP to a specialist; a PA requests payer approval for a specific service.', category: 'Distinctions' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-072-1',
        prompt: 'Which statement accurately distinguishes prior authorization from a specialist referral?',
        options: [
          'A referral directs a patient to a specialist, whereas prior authorization seeks payer approval for a specific planned service.',
          'Both terms always mean the exact same thing across all US plans.',
          'A referral permanently guarantees 100% claim payment for any ordered surgery.',
          'Prior authorization replaces the need to verify patient eligibility.',
        ],
        correctIndex: 0,
        explanation: 'Referrals and prior authorizations serve distinct administrative purposes and must be checked separately.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [
      { id: 'dl-072-1', title: 'Pre-Service Check Distinction Sheet', format: 'PDF (Planned)', description: 'One-page chart separating eligibility, referrals, and PA.', plannedMilestone: 'Curriculum Expansion' },
    ],
    citations: [CIT_CMS_PA, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare Advantage', 'Medicaid'],
    governance: GOV_BATCH6,
  },
  {
    lessonId: 'ule-073',
    slug: 'prior-authorization-workflow-and-documentation',
    title: 'Prior Authorization Workflow and Documentation',
    summary:
      'Walks step by step through identifying authorization needs, gathering administrative and clinical documentation, submitting requests, logging reference numbers, following up on pending items, and communicating status clearly.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-22',
      domainSlug: 'prior-authorization-utilization-management',
      domainTitle: 'Prior Authorization, Referrals and Utilization Management',
      departmentGroup: 'Patient Access & Coverage',
      categoryId: 'cat-22-a',
      topicId: 'top-22-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'A disciplined prior authorization workflow verifies plan requirements early, submits complete clinician-supported packets, logs exact reference numbers, and tracks every request until a documented decision is received.',
    learningObjectives: [
      'Outline the end-to-end administrative workflow for submitting and tracking a PA request.',
      'List core administrative and clinical packet elements gathered prior to submission.',
      'Differentiate a submission tracking number from a final approved authorization number.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Prior Authorization (ule-072).',
    whatComesNext: 'Continue to Referrals, Utilization Management and Authorization Statuses (ule-074).',
    prerequisites: ['ule-072'],
    previousLessonId: 'ule-072',
    nextLessonId: 'ule-074',
    explanations: {
      simple: {
        heading: 'Submit a Complete Folder and Keep the Receipt',
        body: 'Just like applying for a permit, sending a complete application with the right backup notes speeds up review—and saving the confirmation number lets you check progress anytime.',
      },
      beginner: {
        heading: 'What Goes Into a Complete Request Packet',
        body: 'Packets combine accurate administrative identifiers (member, ordering/rendering provider, facility, planned service date) with clinician-authored supporting notes requested by the payer.',
        keyPoints: [
          'Double-check member ID, date of birth, and provider identifiers before submitting.',
          'Never alter or fabricate clinical documentation to meet payer criteria.',
          'Record the submission date, channel, and tracking reference immediately.',
        ],
      },
      intermediate: {
        heading: 'Tracking Pending Requests Proactively',
        body: 'Submission is only the midpoint. Access teams run daily pending-auth workqueues to spot requests awaiting additional records, nearing scheduled dates of service, or lacking a final determination letter.',
        keyPoints: [
          'Distinguish a portal receipt/tracking ID (pending) from an approved auth number.',
          'Verify approved date ranges, facility location, and unit limits once granted.',
        ],
      },
      professional: {
        heading: 'Accurate Status Communication & Handoffs',
        body: 'Front-desk, scheduling, and billing teams depend on clear, structured notes: request status, payer contact/portal name, reference ID, date checked, missing items, and next follow-up date.',
        operationalFocus: [
          'Escalate urgent pending cases nearing procedure dates through defined clinic channels.',
          'Communicate neutrally with patients—never promise an approval timeline owned by the payer.',
        ],
      },
      expert: {
        heading: 'Standardizing PA Tracking Data for Claim Integrity',
        body: 'Clean structured PA fields in the practice management system let claim scrubbers match billed dates, places of service, and units against active approval parameters automatically—reducing rework downstream.',
        strategicConsiderations: [
          'Audit pending-auth aging weekly to prevent avoidable rescheduling.',
          'Review incomplete-packet reasons to coach intake and clinical documentation teams.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-073-1',
        title: 'Step-by-Step PA Submission & Follow-Up Workflow',
        blocks: [
          {
            type: 'numbered-workflow',
            title: 'Operational Prior Authorization Workflow',
            steps: [
              { stepNumber: '1', title: 'Check Requirement', owner: 'Patient Access', description: 'Verify active coverage and confirm via official payer channel whether PA is required for the planned service, facility, and plan.' },
              { stepNumber: '2', title: 'Assemble Packet', owner: 'PA Coordinator + Clinician', description: 'Collect verified member/provider details, planned dates/units, and clinician-authored supporting records.' },
              { stepNumber: '3', title: 'Submit & Log Receipt', owner: 'PA Coordinator', description: 'Submit via approved payer portal, electronic workflow, or fax and immediately record submission date and tracking ID.' },
              { stepNumber: '4', title: 'Monitor & Follow Up', owner: 'PA Coordinator', description: 'Track pending requests on a workqueue; supply requested clarifications through clinician review if marked incomplete.' },
              { stepNumber: '5', title: 'Verify & Handoff', owner: 'PA Coordinator / Billing', description: 'Log the final written determination, exact approval number, effective/expiration dates, and approved units for scheduling and billing.' },
            ],
          },
        ],
      },
      {
        id: 'sec-073-2',
        title: 'Essential Tracking Record Fields',
        blocks: [
          {
            type: 'list',
            title: 'What Every Logged Request Should Capture',
            items: [
              'Submission date, channel (portal/fax/phone), and payer representative or system confirmation.',
              'Tracking/reference number—explicitly labeled Pending until approval is verified.',
              'Planned rendering provider, facility location, service description, and requested date range.',
              'Missing-item alerts, clinician escalation dates, and next scheduled follow-up date.',
              'Final decision date, approved unit count, and validity start/end window.',
            ],
          },
          {
            type: 'common-mistakes',
            items: [
              { mistake: 'Entering a pending portal receipt number as an Approved authorization.', reality: 'A receipt only proves submission—if the request is later denied or incomplete, the claim still lacks authorization.' },
              { mistake: 'Describing or editing clinical notes on a clinician’s behalf.', reality: 'Administrative staff assemble packets and route queries; only qualified clinicians author clinical justifications.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-authorization-request', 'term-authorization-reference', 'term-prior-auth'] },
          {
            type: 'key-takeaways',
            items: [
              'Complete packets reduce pending delays and incomplete-request bounces.',
              'Always save proof of submission and separate tracking IDs from final approved authorization numbers.',
              'Document clear, factual next steps for scheduling, billing, and patient communication.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-073-1',
        title: 'Tracking a Pending Authorization Before a Planned Procedure',
        scenarioLabel: 'Fictional US Ambulatory Surgery Center',
        context: 'A procedure is scheduled in 6 business days. The portal shows a tracking number (fictional ID: TRK-4402) with status "Pending Additional Clinical Information".',
        steps: [
          { label: 'Step 1', detail: 'Coordinator keeps status set to Pending—does NOT mark the chart Approved.' },
          { label: 'Step 2', detail: 'Reviews the payer message noting which clinician-authored record is missing.' },
          { label: 'Step 3', detail: 'Routes the factual request to the ordering clinician and sets a follow-up reminder.' },
          { label: 'Step 4', detail: 'Updates scheduling team neutrally that review remains open pending documentation.' },
        ],
        outcome: 'The team catches the missing record before the procedure date instead of discovering a denial weeks later.',
        educationalNote: 'Fictional tracking ID and workflow example only.',
      },
    ],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-authorization-request', 'term-authorization-reference', 'term-prior-auth'],
    terminologyHighlights: [
      { abbr: 'Ref #', term: 'Authorization Reference', glossaryId: 'term-authorization-reference', note: 'Unique tracking ID assigned by the payer.' },
    ],
    relatedLessons: ['ule-072', 'ule-074', 'ule-075'],
    assessmentReferences: ['asmt-10-auth-cred-payers'],
    flashcards: [
      { id: 'fc-073-1', front: 'Is a portal submission confirmation ID the same as an approval number?', back: 'No. It proves the request was received; approval requires a documented payer determination.', category: 'Workflow' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-073-1',
        prompt: 'What is the safest immediate action when a payer portal shows "Pending Additional Information" three days after submission?',
        options: [
          'Keep the status Pending, identify the missing item, route clinical requests to the provider, and set a follow-up date.',
          'Mark the request Approved so the schedule stays full.',
          'Write clinical justification notes on behalf of the physician.',
          'Delete the tracking number and submit five duplicate requests.',
        ],
        correctIndex: 0,
        explanation: 'Maintaining accurate status and escalating missing clinical records to qualified clinicians prevents avoidable denials.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_PA, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare Advantage', 'Medicaid'],
    governance: GOV_BATCH6,
  },
  {
    lessonId: 'ule-074',
    slug: 'referrals-utilization-management-and-auth-statuses',
    title: 'Referrals, Utilization Management and Authorization Statuses',
    summary:
      'Explores specialist referral workflows, utilization management review types (prospective, concurrent, retrospective), exact authorization status distinctions (approved, denied, pending, incomplete), and compliant escalation pathways.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-22',
      domainSlug: 'prior-authorization-utilization-management',
      domainTitle: 'Prior Authorization, Referrals and Utilization Management',
      departmentGroup: 'Patient Access & Coverage',
      categoryId: 'cat-22-a',
      topicId: 'top-22-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Utilization management evaluates service appropriateness across prospective, concurrent, and retrospective reviews, issuing distinct statuses—approved, pending, incomplete, or denied—that drive specific administrative next steps.',
    learningObjectives: [
      'Describe primary care-to-specialist referral workflows and common tracking elements.',
      'Explain prospective, concurrent, and retrospective utilization management concepts.',
      'Distinguish approved, denied, pending, and incomplete authorization statuses and appropriate escalations.',
    ],
    whatYouShouldStudyFirst: 'Review Prior Authorization Workflow and Documentation (ule-073).',
    whatComesNext: 'Continue to Authorization Issues, Denials and Operational Quality (ule-075).',
    prerequisites: ['ule-073'],
    previousLessonId: 'ule-073',
    nextLessonId: 'ule-075',
    explanations: {
      simple: {
        heading: 'Reading the Traffic Light on Coverage Requests',
        body: 'Just like traffic signals, authorization statuses tell teams whether to proceed (approved), hold and watch (pending), fix a gap (incomplete), or escalate for clinician/appeal review (denied).',
      },
      beginner: {
        heading: 'How PCP Referrals Support Managed Care',
        body: 'In plans that use a primary care gatekeeper (such as many HMOs), the PCP submits a referral naming the specialist, allowed visit count, and valid dates before the patient visits.',
        keyPoints: [
          'Verify referral expiration dates and remaining visit counts at check-in.',
          'Check whether the specialist matches the exact provider or group named.',
        ],
      },
      intermediate: {
        heading: 'Three Timing Categories of Utilization Management',
        body: 'UM operates prospectively (prior authorization before care), concurrently (ongoing review during an inpatient stay), and retrospectively (post-service review where allowed by plan policy).',
        keyPoints: [
          'Retrospective review is generally restricted to specific qualifying exceptions—do not rely on it routinely.',
        ],
      },
      professional: {
        heading: 'Escalating Denied or Incomplete Determinations',
        body: 'When a payer marks a request Incomplete, staff gather missing administrative/clinical items. When a request is Denied, the determination letter explains review options—clinical discussions (such as peer-to-peer where offered) belong strictly to clinicians.',
        operationalFocus: [
          'Log every determination letter and exact effective/expiration date window.',
          'Escalate urgent care needs through clinical leadership immediately.',
        ],
      },
      expert: {
        heading: 'Preventing Status Misclassification Across Teams',
        body: 'Ambiguous EHR notes like "auth sent" or "ref OK" cause downstream claim edits to fail. Enforcing controlled status vocabularies (Approved, Pending, Incomplete, Denied, Not Required) keeps scheduling, UM, and billing aligned.',
        strategicConsiderations: [
          'Track referral expirations automatically for recurring chronic-care specialist visits.',
          'Review "Not Required" determinations carefully—log who verified and on what date.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-074-1',
        title: 'Authorization Statuses & Required Next Actions',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-074-statuses' },
        ],
      },
      {
        id: 'sec-074-2',
        title: 'Referral & UM Timing Overview',
        blocks: [
          {
            type: 'list',
            title: 'Utilization Management Review Types (Conceptual)',
            items: [
              'Prospective Review: Completed before a planned service occurs (standard prior authorization).',
              'Concurrent Review: Ongoing review performed while a patient is actively receiving inpatient or continued care.',
              'Retrospective Review: Review after service delivery, typically reserved for qualifying circumstances under payer policy.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-referral', 'term-utilization-management', 'term-authorization-reference'] },
          {
            type: 'key-takeaways',
            items: [
              'Standardized status labels eliminate confusion between "submitted" and "approved."',
              'Referrals require tracking specialist name, visit count, and validity dates.',
              'Clinical escalations and peer-to-peer reviews are handled by qualified clinicians—never administrative staff.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-074-1',
        title: 'Handling an Expired Specialist Referral',
        scenarioLabel: 'Fictional US Multi-Specialty Clinic',
        context: 'A returning HMO patient arrives for visit #4 of physical/specialist follow-up. The logged PCP referral covered 3 visits and expired last week.',
        steps: [
          { label: 'Step 1', detail: 'Registrar flags the expired/exhausted referral at check-in verification.' },
          { label: 'Step 2', detail: 'Coordinator contacts the PCP office to verify whether an updated referral can be issued.' },
          { label: 'Step 3', detail: 'If unavailable, leadership discusses rescheduling or documented patient options per clinic policy.' },
        ],
        outcome: 'Avoids delivering an unauthorized repeat specialist visit with an unpayable referral gap.',
        educationalNote: 'Fictional educational example only.',
      },
    ],
    tables: [
      {
        id: 'tbl-074-statuses',
        caption: 'Authorization Status Reference Guide',
        headers: ['Status', 'Meaning', 'Typical Next Step'],
        rows: [
          ['Approved', 'Payer documented approval for specified service, dates, and units.', 'Save letter/number; verify details match scheduled service.'],
          ['Pending', 'Request received and actively under payer review.', 'Monitor workqueue; log expected check-back date.'],
          ['Incomplete', 'Missing required form field, identifier, or clinical record.', 'Collect missing factual item or route clinical request to provider.'],
          ['Denied', 'Payer did not approve the request based on submitted information.', 'Escalate written letter to clinician/leadership for next options.'],
        ],
        footnote: 'Exact payer labels and decision timelines vary across US plans.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-referral', 'term-utilization-management', 'term-authorization-request', 'term-authorization-reference'],
    terminologyHighlights: [
      { abbr: 'PCP', term: 'Primary Care Provider', note: 'Often initiates referrals under HMO/POS plans.' },
    ],
    relatedLessons: ['ule-072', 'ule-073', 'ule-075'],
    assessmentReferences: ['asmt-10-auth-cred-payers'],
    flashcards: [
      { id: 'fc-074-1', front: 'What is concurrent utilization review?', back: 'Ongoing payer/UM review performed while a patient is actively receiving inpatient or continued care.', category: 'UM' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-074-1',
        prompt: 'Which UM review occurs while a patient is actively hospitalized receiving inpatient care?',
        options: ['Concurrent review', 'Prospective review', 'Retrospective review', 'Credentialing review'],
        correctIndex: 0,
        explanation: 'Concurrent review monitors ongoing care during an active stay; prospective happens before care and retrospective happens after.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_PA, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare Advantage', 'Medicaid'],
    governance: GOV_BATCH6,
  },
  {
    lessonId: 'ule-075',
    slug: 'authorization-issues-denials-and-operational-quality',
    title: 'Authorization Issues, Denials and Operational Quality',
    summary:
      'Diagnoses common authorization failure modes—missing documentation, member/provider mismatches, service changes, and expired windows—and teaches prevention checklists, quality controls, and professional communication.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-22',
      domainSlug: 'prior-authorization-utilization-management',
      domainTitle: 'Prior Authorization, Referrals and Utilization Management',
      departmentGroup: 'Patient Access & Coverage',
      categoryId: 'cat-22-a',
      topicId: 'top-22-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Preventing authorization denials requires matching the approved member, provider, facility, service, and validity window against the exact encounter scheduled and billed.',
    learningObjectives: [
      'Identify frequent authorization errors including expired windows, mismatches, and missing records.',
      'Explain how scope or date changes affect existing approvals.',
      'Apply quality-control checklists and neutral, clear communication with teams and patients.',
    ],
    whatYouShouldStudyFirst: 'Review Referrals, Utilization Management and Authorization Statuses (ule-074).',
    whatComesNext: 'Continue to Introduction to Provider Credentialing (ule-076).',
    prerequisites: ['ule-074'],
    previousLessonId: 'ule-074',
    nextLessonId: 'ule-076',
    explanations: {
      simple: {
        heading: 'Make Sure the Approval Matches the Actual Visit',
        body: 'An approval letter is like a concert ticket: if the date expired, the venue changed, or the seat doesn’t match, entry is refused. Checking every detail before the visit prevents last-minute surprises.',
      },
      beginner: {
        heading: 'Frequent Authorization Mistakes',
        body: 'Authorization denials often trace back to preventable administrative gaps: wrong member ID, outdated plan, facility location mismatch, expired dates, or a changed procedure plan.',
        keyPoints: [
          'Always re-check PA if a scheduled procedure changes scope or site of service.',
          'Confirm approval units cover the total planned sessions or items.',
        ],
      },
      intermediate: {
        heading: 'Quality-Control Gates Before Service & Before Billing',
        body: 'High-performing teams run two light checks: a pre-service readiness check (days before the visit) and a pre-billing scrubber check confirming the claim includes the valid authorization reference.',
        keyPoints: [
          'Never attach an expired or mismatched PA reference just to clear a scrubber edit.',
        ],
      },
      professional: {
        heading: 'Communicating Risks Professionally',
        body: 'Keep internal alerts concise and factual (missing item, date window, owner, action date). When updating patients about pending reviews, explain options empathetically without blaming insurers or guaranteeing outcomes.',
        operationalFocus: [
          'Log root causes of every authorization denial to drive upstream prevention.',
          'Coordinate closely between scheduling, clinicians, and billing when changes occur.',
        ],
      },
      expert: {
        heading: 'Closing the Feedback Loop from Denials to Front-End Access',
        body: 'Categorizing PA denials by root cause (never obtained, expired, wrong site/provider, scope change, insufficient units) highlights exact training and system-edit opportunities—lowering rework faster than endless appeals.',
        strategicConsiderations: [
          'Use automated rescheduling alerts that trigger a PA date-window re-check.',
          'Keep audit trails tying every "no PA required" note to a dated verification source.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-075-1',
        title: 'Common PA Failure Modes & Prevention Controls',
        blocks: [
          {
            type: 'common-mistakes',
            items: [
              { mistake: 'Rescheduling a procedure without checking the approval expiration date.', reality: 'A rescheduled date outside the approved validity window can trigger an authorization denial.' },
              { mistake: 'Changing the clinic site or rendering provider silently.', reality: 'Many payer approvals tie strictly to a named facility or provider.' },
              { mistake: 'Forgetting to attach the verified PA reference to the final claim.', reality: 'Even with an approved PA on file, omitting the reference on the claim can cause automated denial.' },
            ],
          },
          {
            type: 'best-practices',
            items: [
              { practice: 'Two-Point Match Check', reason: 'Verify member ID, provider, site, planned service, dates, and units both before scheduling and prior to claim submission.' },
              { practice: 'Change-Order Trigger', reason: 'Route any rescheduled date or altered procedure order back through PA review automatically.' },
              { practice: 'Root-Cause Logging', reason: 'Classify PA denials monthly to eliminate recurring upstream process defects.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-prior-auth', 'term-authorization-reference', 'term-denial'] },
          {
            type: 'key-takeaways',
            items: [
              'Most authorization denials are preventable through pre-service matching controls.',
              'Date, site, provider, or procedure changes require re-verifying the approval.',
              'Document factual communication and route clinical questions strictly to licensed clinicians.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-075-1',
        title: 'Spotting a Facility Mismatch Before Service',
        scenarioLabel: 'Fictional US Imaging Network',
        context: 'A patient’s approved PA names "Main Hospital Outpatient" (Site A), but scheduling moved the appointment to "Westside Free-Standing Center" (Site B).',
        steps: [
          { label: 'Step 1', detail: 'Pre-service QC flags that Site B differs from the approved letter.' },
          { label: 'Step 2', detail: 'Coordinator contacts the payer to check whether Site B requires a location update or new PA.' },
        ],
        outcome: 'Site mismatch is resolved proactively before the scan is performed.',
        educationalNote: 'Fictional example illustrating operational quality controls only.',
      },
    ],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-prior-auth', 'term-authorization-reference', 'term-utilization-management', 'term-denial'],
    terminologyHighlights: [
      { abbr: 'QC', term: 'Quality Control', note: 'Structured pre-service and pre-billing verification checks.' },
    ],
    relatedLessons: ['ule-072', 'ule-073', 'ule-074'],
    assessmentReferences: ['asmt-10-auth-cred-payers'],
    flashcards: [
      { id: 'fc-075-1', front: 'Why should rescheduling a procedure trigger a PA re-check?', back: 'The new date may fall outside the approved authorization validity window.', category: 'Quality' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-075-1',
        prompt: 'Which situation creates the highest risk of a preventable authorization-related denial?',
        options: [
          'Performing a service at a different facility location or after the approval expiration date without updating the payer.',
          'Matching the claim’s authorization number directly to the payer’s written approval letter.',
          'Logging the date and portal name when verifying no PA is required.',
          'Checking unit limits before recurring therapy visits.',
        ],
        correctIndex: 0,
        explanation: 'Site mismatches and expired validity windows are classic preventable triggers for PA denials.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_PA, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare Advantage', 'Medicaid'],
    governance: GOV_BATCH6,
  },

  // =========================================================================
  // DOMAIN md-23: PROVIDER CREDENTIALING & ENROLLMENT (ule-076..ule-079)
  // =========================================================================
  {
    lessonId: 'ule-076',
    slug: 'introduction-to-provider-credentialing',
    title: 'Introduction to Provider Credentialing',
    summary:
      'Defines provider credentialing, separates credentialing from payer enrollment, explains primary source verification concepts, compares individual vs. organizational providers, and shows why credentialing protects revenue cycle operations.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-23',
      domainSlug: 'provider-credentialing-enrollment-npi-pecos-caqh',
      domainTitle: 'Provider Credentialing, Enrollment, NPI, PECOS and CAQH',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-23-a',
      topicId: 'top-23-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Provider credentialing is the formal verification of a clinician’s or organization’s licenses, education, training, and professional qualifications—distinct from payer enrollment, which establishes active billing relationships.',
    learningObjectives: [
      'Define provider credentialing and primary source verification (PSV) conceptually.',
      'Differentiate credentialing from payer enrollment and network contracting.',
      'Distinguish individual practitioners from organizational providers and explain RCM impact.',
    ],
    whatYouShouldStudyFirst: 'Review Authorization Issues, Denials and Operational Quality (ule-075).',
    whatComesNext: 'Continue to Provider Enrollment, NPI and Related Identifiers (ule-077).',
    prerequisites: ['ule-075'],
    previousLessonId: 'ule-075',
    nextLessonId: 'ule-077',
    explanations: {
      simple: {
        heading: 'Checking Qualifications Before Putting a Provider on the Team',
        body: 'Credentialing is like doing a thorough background and license check before someone starts treating patients. Enrollment is signing them up with insurance plans afterward so visits can actually be billed.',
      },
      beginner: {
        heading: 'Credentialing vs. Enrollment',
        body: 'Credentialing proves qualifications directly from issuing schools, licensing boards, and certifying bodies (primary source verification). Enrollment uses those verified records to activate the provider inside a payer’s billing system.',
        keyPoints: [
          'Individual providers (physicians, NPs, PAs, therapists) have personal credentials.',
          'Organizational providers (hospitals, clinics, group practices) maintain facility licenses/accreditations.',
          'Billing staff wait for active enrollment effective dates before releasing claims.',
        ],
      },
      intermediate: {
        heading: 'Why Revenue Cycle Teams Care About Credentialing',
        body: 'If a newly hired clinician sees insured patients before payer enrollment completes, claims may hold, pay out-of-network, or deny—creating preventable AR backlogs and patient dissatisfaction.',
        keyPoints: [
          'Un-enrolled providers trigger avoidable claim holds and rework.',
          'Always verify effective dates before booking participating slots.',
        ],
      },
      professional: {
        heading: 'Credentialing Team Responsibilities',
        body: 'Credentialing specialists gather disclosures, run primary source verification, track malpractice coverage and state licenses, coordinate CAQH/profile attestations where used, and communicate go-live clearance to scheduling and billing.',
        operationalFocus: [
          'Never mark a provider "billable" solely because onboarding HR paperwork finished.',
          'Maintain centralized expiration trackers across all active practice states.',
        ],
      },
      expert: {
        heading: 'Credentialing-to-Billing Governance',
        body: 'Integrating credentialing start/effective-date tables directly with scheduling templates prevents non-enrolled clinicians from being booked onto participating-plan slots prematurely—one of the highest-impact revenue integrity controls in multi-site groups.',
        strategicConsiderations: [
          'Align HR hiring lead times with payer enrollment processing windows.',
          'Audit scheduling template gates monthly for newly onboarded clinicians.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-076-1',
        title: 'Credentialing vs. Enrollment Overview',
        blocks: [
          { type: 'diagram', diagramId: 'diag-076-cred-flow' },
          { type: 'comparison-table', tableId: 'tbl-076-cred-vs-enroll' },
          { type: 'glossary-ref', termIds: ['term-provider-credentialing', 'term-provider-enrollment'] },
          {
            type: 'key-takeaways',
            items: [
              'Credentialing verifies qualifications (PSV); payer enrollment activates billing and network status.',
              'Both individual clinicians and organizational facilities undergo distinct verification steps.',
              'Scheduling and billing depend on confirmed payer effective dates.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-076-1',
        title: 'Coordinating a Newly Hired Clinician’s Start Date',
        scenarioLabel: 'Fictional US Primary Care Group',
        context: 'A newly hired physician starts seeing patients on the 1st of the month. State license verification is complete, but two commercial payer enrollments are still pending.',
        steps: [
          { label: 'Step 1', detail: 'Credentialing alerts scheduling which payers are active vs. pending.' },
          { label: 'Step 2', detail: 'Scheduling avoids booking pending-payer members onto participating slots prematurely.' },
          { label: 'Step 3', detail: 'Billing tracks exact approved effective dates before releasing claims.' },
        ],
        outcome: 'Prevents a wave of non-participating/un-enrolled provider denials during onboarding.',
        educationalNote: 'Fictional operational example only.',
      },
    ],
    tables: [
      {
        id: 'tbl-076-cred-vs-enroll',
        caption: 'Credentialing vs. Payer Enrollment (US Conceptual Comparison)',
        headers: ['Dimension', 'Provider Credentialing', 'Payer Enrollment'],
        rows: [
          ['Core Purpose', 'Verify qualifications, licenses, training & history', 'Register provider with payer to bill claims / join network'],
          ['Typical Verification', 'Primary source verification (boards, schools, state agencies)', 'Application review, contracts, banking/location links'],
          ['Output', 'Credentialed / verified qualification file', 'Active effective date & payer billing/network status'],
          ['RCM Risk if Delayed', 'Cannot safely clear privileges or submit payer applications', 'Claim holds, out-of-network outcomes, or denials'],
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-076-cred-flow',
        kind: 'credentialing-enrollment-lifecycle',
        title: 'Credentialing, Identifiers, Enrollment & Maintenance Lifecycle',
        description: 'Four-stage conceptual path separating qualification verification, NPI enumeration, payer enrollment, and ongoing maintenance.',
        caption: 'US-specific educational overview. An NPI alone does not enroll a provider or establish network participation.',
        accessibleSummary: 'Four horizontal steps: 1. Credentialing (PSV), 2. NPI and Identifiers (Type 1 and Type 2), 3. Payer Enrollment (PECOS and commercial applications), 4. Maintenance (updates, expirations, revalidation).',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-provider-credentialing', 'term-provider-enrollment', 'term-npi'],
    terminologyHighlights: [
      { abbr: 'PSV', term: 'Primary Source Verification', note: 'Confirming credentials directly with the issuing body.' },
    ],
    relatedLessons: ['ule-077', 'ule-078', 'ule-079'],
    assessmentReferences: ['asmt-10-auth-cred-payers'],
    flashcards: [
      { id: 'fc-076-1', front: 'What is Primary Source Verification (PSV)?', back: 'Confirming a provider’s licenses, education, and certifications directly from the issuing agency or institution.', category: 'Credentialing' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-076-1',
        prompt: 'What is the key difference between provider credentialing and payer enrollment?',
        options: [
          'Credentialing verifies a provider’s qualifications, while payer enrollment registers the provider with a plan to submit claims under an active relationship.',
          'They are identical tasks performed only once when a clinic opens.',
          'Payer enrollment replaces the need for state medical licenses.',
          'Credentialing only applies to insurance adjusters.',
        ],
        correctIndex: 0,
        explanation: 'Credentialing validates qualifications; payer enrollment sets up the billing and participation relationship with each payer.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers', 'Medicare', 'Medicaid', 'Commercial'],
    governance: GOV_BATCH6,
  },
  {
    lessonId: 'ule-077',
    slug: 'provider-enrollment-npi-and-related-identifiers',
    title: 'Provider Enrollment, NPI and Related Identifiers',
    summary:
      'Explains provider enrollment concepts, individual Type 1 vs. organizational Type 2 National Provider Identifiers (NPIs), healthcare taxonomy code concepts, demographic accuracy, and why an NPI alone never establishes payer enrollment.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-23',
      domainSlug: 'provider-credentialing-enrollment-npi-pecos-caqh',
      domainTitle: 'Provider Credentialing, Enrollment, NPI, PECOS and CAQH',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-23-a',
      topicId: 'top-23-1',
      conceptIds: ['con-npi'],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'The National Provider Identifier (NPI) is a unique 10-digit US identifier for individual clinicians (Type 1) and organizations (Type 2) that must be paired with accurate taxonomy codes and completed payer enrollments to bill claims.',
    learningObjectives: [
      'Distinguish individual Type 1 NPIs from organizational Type 2 NPIs.',
      'Explain taxonomy identifiers and practice demographic consistency conceptually.',
      'State clearly why an NPI alone does not enroll a provider or establish network participation.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Provider Credentialing (ule-076).',
    whatComesNext: 'Continue to Medicare Enrollment and Provider Enrollment Workflows (ule-078).',
    prerequisites: ['ule-076'],
    previousLessonId: 'ule-076',
    nextLessonId: 'ule-078',
    explanations: {
      simple: {
        heading: 'A Unique ID Number Is Not a Membership Card',
        body: 'An NPI is like a permanent driver’s license number that identifies who a doctor or clinic is across US healthcare. Having one doesn’t automatically sign them up with every insurance company—they still must enroll with each payer.',
      },
      beginner: {
        heading: 'Type 1 vs. Type 2 NPIs',
        body: 'Under CMS/NPPES enumeration, Type 1 identifies an individual practitioner (e.g., a physician or nurse practitioner), while Type 2 identifies an organization (e.g., a clinic, group practice, or hospital).',
        keyPoints: [
          'A clinician keeps their Type 1 NPI even if they change jobs or states.',
          'Taxonomy identifiers describe specialty/provider classification conceptually.',
          'Do not invent NPIs or use placeholder numbers in real billing systems.',
        ],
      },
      intermediate: {
        heading: 'Demographic Consistency Across Registries & Claims',
        body: 'Practice names, addresses, taxonomy selections, and group-to-individual linkages must stay consistent across NPPES, payer enrollment files, and submitted claim blocks.',
        keyPoints: [
          'Mismatching rendering Type 1 and billing Type 2 links triggers rejections.',
          'Update NPPES promptly when practice addresses or taxonomies change.',
        ],
      },
      professional: {
        heading: 'Preventing Identifier-Mismatch Edits',
        body: 'Discrepancies between a rendering Type 1 NPI, billing Type 2 NPI, selected taxonomy code, or registered location frequently cause clearinghouse rejections or payer enrollment denials.',
        operationalFocus: [
          'Always verify public identifiers directly via official registries (e.g., NPPES).',
          'Update NPPES and every enrolled payer promptly when addresses or legal structures change.',
        ],
      },
      expert: {
        heading: 'Multi-Site Entity & Taxonomy Architecture',
        body: 'Large health systems map Type 2 subparts, service locations, and specialty taxonomy codes deliberately so claims route accurately to contracted fee schedules and institutional/professional payer edits.',
        strategicConsiderations: [
          'Review Type 2 subpart structure whenever acquiring or opening new facilities.',
          'Reconcile taxonomy selections against payer specialty credentialing files annually.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-077-1',
        title: 'NPI Types & Enrollment Boundaries',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-077-npi' },
          {
            type: 'warning-compliance',
            title: 'Critical Distinction: NPI ≠ Payer Enrollment',
            body: 'Receiving an NPI through NPPES strictly enumerates a unique identifier. It does NOT enroll a provider in Medicare, Medicaid, or commercial plans, nor does it grant network participation or billing privileges.',
            jurisdictionNote: 'United States federal identifier (CMS/NPPES).',
          },
          { type: 'glossary-ref', termIds: ['term-npi', 'term-provider-enrollment'] },
          {
            type: 'key-takeaways',
            items: [
              'Type 1 = individual practitioner; Type 2 = organizational entity.',
              'Taxonomy codes classify specialty focus conceptually alongside NPI records.',
              'Accurate, synchronized demographics across NPPES, payer files, and claims prevent avoidable rejections.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-077-1',
        title: 'Linking Rendering and Billing NPIs Conceptually',
        scenarioLabel: 'Fictional US Group Practice Example',
        context: 'A physical therapist joins a multi-therapist clinic. Both hold separate valid NPIs (individual Type 1 and clinic organizational Type 2 — no numbers invented here).',
        steps: [
          { label: 'Step 1', detail: 'Staff confirm the clinician’s Type 1 NPI in NPPES and verify specialty taxonomy.' },
          { label: 'Step 2', detail: 'Staff submit payer enrollment linking the individual Type 1 to the clinic’s Type 2 group.' },
          { label: 'Step 3', detail: 'Billing waits for confirmation before submitting participating group claims.' },
        ],
        outcome: 'Clean rendering-to-billing linkage without guessing identifiers or assuming instant participation.',
        educationalNote: 'Zero real or fabricated 10-digit NPI numbers used.',
      },
    ],
    tables: [
      {
        id: 'tbl-077-npi',
        caption: 'NPI Type 1 vs. Type 2 Conceptual Comparison',
        headers: ['Feature', 'Type 1 NPI (Individual)', 'Type 2 NPI (Organization)'],
        rows: [
          ['Assigned To', 'Individual healthcare practitioners', 'Organizations, clinics, group practices, hospitals'],
          ['Changes When Moving Employers?', 'Generally remains with the individual', 'Tied to the legal organization / subpart'],
          ['Enrolls Provider with Payers?', 'No — separate enrollment required', 'No — separate enrollment required'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-npi', 'term-provider-enrollment', 'term-provider-credentialing'],
    terminologyHighlights: [
      { abbr: 'NPI', term: 'National Provider Identifier', glossaryId: 'term-npi', note: '10-digit US HIPAA identifier (Type 1 or Type 2).' },
      { abbr: 'NPPES', term: 'National Plan & Provider Enumeration System', note: 'CMS system issuing US NPIs.' },
    ],
    relatedLessons: ['ule-076', 'ule-078', 'ule-079'],
    assessmentReferences: ['asmt-10-auth-cred-payers'],
    flashcards: [
      { id: 'fc-077-1', front: 'Does obtaining an NPI automatically make a clinic in-network with payers?', back: 'No. An NPI only identifies the provider; each payer requires its own enrollment and contracting process.', category: 'Identifiers' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-077-1',
        prompt: 'Which statement about the US National Provider Identifier (NPI) is accurate?',
        options: [
          'Type 1 identifies individual practitioners, Type 2 identifies organizations, and an NPI alone does not establish payer enrollment.',
          'Having an NPI automatically enrolls a clinic in Medicare, Medicaid, and all commercial plans.',
          'Clinicians receive a brand-new Type 1 NPI every time they submit a claim.',
          'Type 2 NPIs are assigned exclusively to patients.',
        ],
        correctIndex: 0,
        explanation: 'Type 1 = individual, Type 2 = organization, and separate enrollment is always required for payer participation.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_NPPES, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH6,
  },
  {
    lessonId: 'ule-078',
    slug: 'medicare-enrollment-and-provider-enrollment-workflows',
    title: 'Medicare Enrollment and Provider Enrollment Workflows',
    summary:
      'Introduces US Medicare provider enrollment concepts, PECOS portal overview, application workflow stages, periodic revalidation, supporting documents, status tracking, and timely change reporting.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-23',
      domainSlug: 'provider-credentialing-enrollment-npi-pecos-caqh',
      domainTitle: 'Provider Credentialing, Enrollment, NPI, PECOS and CAQH',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-23-a',
      topicId: 'top-23-2',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'US Medicare provider enrollment registers eligible clinicians and organizations—commonly via the CMS PECOS portal—and requires ongoing status tracking, change reporting, and periodic revalidation.',
    learningObjectives: [
      'Describe the purpose of PECOS in US Medicare enrollment (distinguishing it from commercial/state portals).',
      'Outline general stages of an enrollment application from preparation to approval.',
      'Explain revalidation and change-reporting concepts without relying on outdated static instructions.',
    ],
    whatYouShouldStudyFirst: 'Review Provider Enrollment, NPI and Related Identifiers (ule-077).',
    whatComesNext: 'Continue to Credentialing Maintenance, Revalidation and Common Errors (ule-079).',
    prerequisites: ['ule-077'],
    previousLessonId: 'ule-077',
    nextLessonId: 'ule-079',
    explanations: {
      simple: {
        heading: 'Joining Medicare Officially and Keeping Info Fresh',
        body: 'PECOS is Medicare’s official online portal where providers apply to participate, link group practices, report address moves, and periodically re-confirm their information.',
      },
      beginner: {
        heading: 'Key Stages in a Medicare Enrollment Workflow',
        body: 'General workflow stages include verifying eligibility/identifiers, preparing required supporting documents, submitting through the current CMS channel (such as PECOS), responding to follow-up requests, tracking status, and recording approved effective dates.',
        keyPoints: [
          'This lesson describes US Medicare enrollment concepts—not commercial or state Medicaid portals.',
          'Always consult current CMS guidance directly because portal screens and instructions evolve.',
        ],
      },
      intermediate: {
        heading: 'Revalidation & Change Reporting',
        body: 'Enrolled providers must keep ownership, practice location, licensing, and reassignment records accurate and complete periodic revalidations when notified by Medicare contractors (MACs).',
        keyPoints: [
          'Monitor MAC development requests closely while applications are pending.',
          'Distinguish Medicare PECOS workflows from commercial or Medicaid portals.',
        ],
      },
      professional: {
        heading: 'Tracking Application Status & Escalation',
        body: 'Enrollment coordinators save submission confirmations, monitor MAC development requests for missing documentation, log effective dates, and escalate delayed applications internally before scheduling escalates.',
        operationalFocus: [
          'Never guess Medicare form instructions or timelines from old printouts—check CMS.gov directly.',
        ],
      },
      expert: {
        heading: 'Preventing Billing Privilege Deactivation',
        body: 'Missed revalidation notices or stale mailing addresses are leading preventable causes of Medicare deactivation. Centralized notice intake and delegate redundancy protect continuity of revenue.',
        strategicConsiderations: [
          'Maintain redundant authorized/delegate portal access inside governance policy.',
          'Track pending effective dates separately from active Medicare billing privileges.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-078-1',
        title: 'Conceptual Medicare Enrollment Workflow (US Medicare-Specific)',
        blocks: [
          {
            type: 'warning-compliance',
            title: 'Medicare-Specific & Subject to Official Updates',
            body: 'PECOS applies specifically to US Medicare provider enrollment. Application interfaces, supporting document rules, and regulatory timelines are updated periodically by CMS—always verify current instructions directly on CMS.gov rather than relying on static summaries.',
            jurisdictionNote: 'United States Medicare program only.',
          },
          {
            type: 'numbered-workflow',
            title: 'General Enrollment Stages',
            steps: [
              { stepNumber: '1', title: 'Prepare Identifiers & Docs', owner: 'Enrollment Specialist', description: 'Verify valid NPI, licenses, legal entity info, and practice locations.' },
              { stepNumber: '2', title: 'Submit Application', owner: 'Authorized Official / Delegate', description: 'Submit initial, change, or reassignment request via current CMS-approved channel (e.g., PECOS).' },
              { stepNumber: '3', title: 'Track & Respond', owner: 'Enrollment Specialist', description: 'Monitor status updates and answer any contractor development requests promptly.' },
              { stepNumber: '4', title: 'Confirm & Maintain', owner: 'Enrollment + Billing', description: 'Log approval/effective dates, report future changes, and calendar revalidation notices.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-pecos', 'term-provider-enrollment', 'term-revalidation', 'term-medicare'] },
          {
            type: 'key-takeaways',
            items: [
              'PECOS is the CMS online system for US Medicare enrollment—not a commercial payer portal.',
              'Track status, respond to contractor requests, and report practice changes promptly.',
              'Always verify current Medicare instructions directly with CMS.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-078-1',
        title: 'Updating a Practice Address Conceptually',
        scenarioLabel: 'Fictional US Outpatient Clinic',
        context: 'A Medicare-enrolled clinic prepares to open a new suite in the same city.',
        steps: [
          { label: 'Step 1', detail: 'Enrollment checks current CMS guidance for reporting practice location updates.' },
          { label: 'Step 2', detail: 'Updates NPPES and submits the Medicare change record through PECOS.' },
          { label: 'Step 3', detail: 'Tracks confirmation before routing claims listing the new location.' },
        ],
        outcome: 'Maintains alignment between official registry, Medicare enrollment, and submitted claims.',
        educationalNote: 'Conceptual educational example only—verify live CMS portal rules.',
      },
    ],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-pecos', 'term-provider-enrollment', 'term-revalidation', 'term-medicare'],
    terminologyHighlights: [
      { abbr: 'PECOS', term: 'Provider Enrollment, Chain, and Ownership System', glossaryId: 'term-pecos', note: 'CMS online Medicare enrollment system (US).' },
    ],
    relatedLessons: ['ule-076', 'ule-077', 'ule-079'],
    assessmentReferences: ['asmt-10-auth-cred-payers'],
    flashcards: [
      { id: 'fc-078-1', front: 'Which US program uses PECOS for provider enrollment?', back: 'Medicare (administered by CMS). It is not used for private commercial plans.', category: 'Medicare' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-078-1',
        prompt: 'What is PECOS primarily used for in US healthcare administration?',
        options: [
          'Submitting, updating, and tracking US Medicare provider enrollment records.',
          'Submitting prior authorizations for private commercial HMOs.',
          'Issuing patient Explanation of Benefits statements.',
          'Filing auto accident injury claims.',
        ],
        correctIndex: 0,
        explanation: 'PECOS is the CMS online portal dedicated to US Medicare provider enrollment and maintenance.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_PECOS, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['Medicare'],
    governance: GOV_BATCH6,
  },
  {
    lessonId: 'ule-079',
    slug: 'credentialing-maintenance-revalidation-and-common-errors',
    title: 'Credentialing Maintenance, Revalidation and Common Errors',
    summary:
      'Covers ongoing credentialing maintenance, recredentialing vs. revalidation, reporting demographic changes, license expiration tracking, participation verification, and operational prevention of enrollment errors.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-23',
      domainSlug: 'provider-credentialing-enrollment-npi-pecos-caqh',
      domainTitle: 'Provider Credentialing, Enrollment, NPI, PECOS and CAQH',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-23-a',
      topicId: 'top-23-2',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Ongoing credentialing maintenance keeps licenses, attestations, demographic records, and payer revalidations current so active billing privileges and network participation do not lapse unexpectedly.',
    learningObjectives: [
      'Differentiate periodic recredentialing (commercial/organizational) from government revalidation concepts.',
      'List routine maintenance activities including expiration calendars and demographic change reporting.',
      'Recognize common enrollment discrepancies and proactive prevention controls.',
    ],
    whatYouShouldStudyFirst: 'Review Medicare Enrollment and Provider Enrollment Workflows (ule-078).',
    whatComesNext: 'Continue to Introduction to US Healthcare Payer Programs (ule-080).',
    prerequisites: ['ule-078'],
    previousLessonId: 'ule-078',
    nextLessonId: 'ule-080',
    explanations: {
      simple: {
        heading: 'Keeping Records Up to Date After You Are Approved',
        body: 'Enrollment is not "set it and forget it." Licenses expire, clinics move, and insurers ask providers to re-confirm details periodically so billing stays active without interruption.',
      },
      beginner: {
        heading: 'Core Maintenance Tasks',
        body: 'Teams track expiring state licenses, board certifications, malpractice policies, address changes, clinician departures/additions, and payer revalidation notices on one shared calendar.',
        keyPoints: [
          'Always verify active participation status periodically—don’t assume it never changes.',
          'Keep shared group email/mail boxes monitored so revalidation notices are never missed.',
        ],
      },
      intermediate: {
        heading: 'Common Enrollment Discrepancies',
        body: 'Errors frequently include stale practice addresses, unlinked rendering clinicians, lapsed attestations/revalidations, mismatched legal names, and failing to terminate departed providers.',
        keyPoints: [
          'Update rosters promptly when providers relocate or leave.',
          'Confirm active participation periodically across core payer directories.',
        ],
      },
      professional: {
        heading: 'Prevention Through Centralized Rosters',
        body: 'A single master provider roster tying HR status, licenses, NPIs, payer effective dates, and next revalidation dates aligns credentialing, scheduling, compliance, and billing.',
        operationalFocus: [
          'Maintain shared notice inboxes with backup owners.',
          'Synchronize address updates across PM systems, NPPES, and payers.',
        ],
      },
      expert: {
        heading: 'Continuous Roster Auditing',
        body: 'Quarterly reconciliation between internal rosters and public/payer directories catches silent directory errors early—protecting both network-access transparency and claim clean-pass rates.',
        strategicConsiderations: [
          'Automate 90/60/30-day renewal reminders for licenses and revalidations.',
          'Tie offboarding checklists directly to payer termination updates.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-079-1',
        title: 'Common Credentialing & Enrollment Errors',
        blocks: [
          {
            type: 'common-mistakes',
            items: [
              { mistake: 'Treating initial approval as permanent with zero follow-up.', reality: 'Licenses, profiles, and payer enrollments require ongoing updates and periodic revalidation/recredentialing.' },
              { mistake: 'Updating an address in the PM system without notifying payers or NPPES.', reality: 'Unmatched addresses trigger enrollment discrepancies and returned correspondence/notices.' },
              { mistake: 'Sending revalidation notices only to one individual’s inbox.', reality: 'Staff turnover can cause missed notices and unexpected deactivation.' },
            ],
          },
          {
            type: 'best-practices',
            items: [
              { practice: 'Shared Expiration Calendar', reason: 'Track upcoming license renewals, insurance certificates, and revalidation cycles centrally with backup owners.' },
              { practice: 'Participation Status Verification', reason: 'Confirm active network/enrollment status periodically before high-volume scheduling changes.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-revalidation', 'term-provider-credentialing', 'term-provider-enrollment'] },
          {
            type: 'key-takeaways',
            items: [
              'Ongoing maintenance prevents silent billing interruptions and deactivation.',
              'Synchronize demographic changes across internal rosters, NPPES, and enrolled payers.',
              'Monitor shared notice mailboxes with redundant ownership.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-079-1',
        title: 'Catching an Upcoming License Renewal Early',
        scenarioLabel: 'Fictional US Specialty Group',
        context: 'A centralized roster flags a clinician’s state license expiration approaching in 90 days.',
        steps: [
          { label: 'Step 1', detail: 'Automated reminder notifies credentialing and the clinician.' },
          { label: 'Step 2', detail: 'Updated license certificate is saved after renewal and distributed to required payers/profiles.' },
        ],
        outcome: 'Zero interruption to scheduling or claim billing.',
        educationalNote: 'Fictional operational example only.',
      },
    ],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-revalidation', 'term-provider-credentialing', 'term-provider-enrollment', 'term-pecos'],
    terminologyHighlights: [
      { abbr: 'Reval.', term: 'Revalidation', glossaryId: 'term-revalidation', note: 'Periodic confirmation required to keep government enrollment active.' },
    ],
    relatedLessons: ['ule-076', 'ule-077', 'ule-078'],
    assessmentReferences: ['asmt-10-auth-cred-payers'],
    flashcards: [
      { id: 'fc-079-1', front: 'Why use shared notice inboxes for enrollment and revalidation?', back: 'So critical payer notices are not missed due to employee turnover or leave.', category: 'Maintenance' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-079-1',
        prompt: 'Which practice best prevents unexpected billing privilege deactivation from missed revalidation notices?',
        options: [
          'Monitoring shared notice inboxes alongside a centralized roster and expiration calendar with backup owners.',
          'Sending all payer notices solely to one departing employee’s personal email.',
          'Assuming initial enrollment never requires updates or revalidation.',
          'Changing practice addresses only inside patient welcome flyers.',
        ],
        correctIndex: 0,
        explanation: 'Centralized tracking and shared notice monitoring ensure timely responses regardless of staffing changes.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_PECOS, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers', 'Medicare', 'Medicaid', 'Commercial'],
    governance: GOV_BATCH6,
  },
];
