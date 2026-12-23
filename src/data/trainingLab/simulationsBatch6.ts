import type { SimulationScenario } from '../../types/trainingLab';

/**
 * Curriculum Batch 6 (Prompt 16) — 3 comprehensive fictional US Training Lab simulations
 * covering all 10 requested Batch 6 practice scenarios across existing categories (no category count change).
 */
export const SIMULATIONS_BATCH_6: SimulationScenario[] = [
  {
    id: 'sim-19-prior-auth-referrals',
    slug: 'prior-auth-referral-tracking-review',
    number: '19',
    title: 'Prior Authorization, Incomplete Packet Review & Referral Distinction',
    categoryId: 'cat-prior-auth',
    difficulty: 'Intermediate',
    estimatedMinutes: 12,
    summary:
      'Practice identifying when prior authorization is required, catching an incomplete packet before submission, tracking a pending portal reference safely, and distinguishing a PCP referral from a service-level authorization.',
    introContext:
      'You are working the pre-service authorization desk at fictional Harborview Outpatient Center (US). Four upcoming appointments require careful screening before service.',
    instructions: [
      'Screen the upcoming fictional MRI request for PA requirements.',
      'Spot the missing packet item inside an incomplete draft request.',
      'Classify the pending tracking reference accurately.',
      'Distinguish the HMO specialist referral from separate service PA.',
    ],
    learningObjectives: [
      'Identify services requiring plan-specific prior authorization checks.',
      'Spot incomplete authorization packets and route clinical items appropriately.',
      'Distinguish tracking IDs (pending) from approvals and referrals from PAs.',
    ],
    prerequisites: ['ule-072', 'ule-073', 'ule-074', 'ule-075'],
    workflowDiagram: 'claim-lifecycle',
    fictionalRecord: {
      title: 'Fictional Pre-Service Authorization Queue — Harborview Outpatient (US)',
      disclaimer:
        'Educational simulation ONLY. Fictional patient/portal references; no real payer deadlines or real PHI.',
      table: {
        caption: 'Upcoming Pre-Service Workqueue Snapshot',
        headers: ['Case', 'Service / Plan', 'Current Note'],
        rows: [
          ['Case A', 'Non-urgent outpatient MRI (Commercial HMO)', 'Active eligibility verified; PCP referral on file for consult'],
          ['Case B', 'Planned outpatient procedure', 'Draft packet missing clinician-authored supporting notes'],
          ['Case C', 'Portal submission TRK-DEMO-804', 'Status reads "Pending Additional Review"'],
          ['Case D', 'HMO specialist visit #2', 'Valid PCP referral covers consults; separate imaging ordered'],
        ],
      },
    },
    steps: [
      {
        id: 's19-req',
        title: 'Identify Prior Authorization Requirement',
        skill: 'operational-concepts',
        points: 25,
        hint: 'Active eligibility and a PCP referral do not waive imaging prior authorization.',
        task: {
          kind: 'single-choice',
          instruction: 'For Case A (non-urgent outpatient MRI under a Commercial HMO), what should you do next?',
          options: [
            { id: 'a', label: 'Check plan-specific prior authorization rules directly with the payer before scheduling the MRI' },
            { id: 'b', label: 'Skip PA checking because active eligibility was already confirmed' },
            { id: 'c', label: 'Assume the consult referral approves every future MRI forever' },
            { id: 'd', label: 'Guarantee the patient zero out-of-pocket cost' },
          ],
          correctOptionId: 'a',
          explanation: 'Eligibility verifies active coverage only—always confirm service-specific PA requirements for the exact plan.',
        },
      },
      {
        id: 's19-inc',
        title: 'Review Incomplete Authorization Packet',
        skill: 'accuracy',
        points: 25,
        hint: 'Never fabricate or edit clinical notes on a clinician’s behalf.',
        task: {
          kind: 'single-choice',
          instruction: 'How should you handle Case B, where clinician-authored supporting notes are missing?',
          options: [
            { id: 'r', label: 'Hold submission as Incomplete and request the required clinical documentation from the ordering clinician' },
            { id: 'w', label: 'Write your own medical justification note and submit immediately' },
            { id: 's', label: 'Submit an empty attachment and mark it Approved' },
            { id: 'd', label: 'Delete the scheduled order permanently' },
          ],
          correctOptionId: 'r',
          explanation: 'Only qualified clinicians author clinical justification; complete packets reduce pending and denied determinations.',
        },
      },
      {
        id: 's19-trk',
        title: 'Track Pending Authorization Status',
        skill: 'decision-making',
        points: 25,
        hint: 'A submission confirmation number only proves receipt.',
        task: {
          kind: 'single-choice',
          instruction: 'How should Case C (TRK-DEMO-804 showing "Pending Additional Review") be logged in the system?',
          options: [
            { id: 'p', label: 'Log TRK-DEMO-804 as Pending (not Approved) with a follow-up check date' },
            { id: 'a', label: 'Enter TRK-DEMO-804 as an Approved authorization number' },
            { id: 'x', label: 'Discard the reference number until after billing' },
            { id: 'c', label: 'Tell the patient their insurer definitely approved the service' },
          ],
          correctOptionId: 'p',
          explanation: 'Separating pending tracking IDs from final approved authorization numbers prevents premature scheduling and PA denials.',
        },
      },
      {
        id: 's19-ref',
        title: 'Distinguish Referral from Authorization',
        skill: 'operational-concepts',
        points: 25,
        hint: 'A referral routes a patient to a specialist; PA reviews a specific planned service.',
        task: {
          kind: 'multi-select',
          instruction: 'Select every TRUE statement regarding Case D (HMO specialist referral vs. separate imaging PA).',
          options: [
            { id: 'r1', label: 'A PCP referral directs the patient to the named specialist visit(s)' },
            { id: 'r2', label: 'A separate prior authorization check is still needed for the ordered imaging if required by the plan' },
            { id: 'r3', label: 'Referrals require tracking expiration dates and visit limits' },
            { id: 'r4', label: 'A specialist referral always guarantees payment for all hospital procedures' },
          ],
          correctOptionIds: ['r1', 'r2', 'r3'],
          explanation: 'Referrals and authorizations serve distinct roles and must be tracked separately.',
        },
      },
    ],
    linkedLessonIds: ['ule-072', 'ule-073', 'ule-074', 'ule-075'],
    linkedGlossaryIds: ['term-prior-auth', 'term-referral', 'term-utilization-management', 'term-authorization-request', 'term-authorization-reference'],
    skillsCovered: ['operational-concepts', 'accuracy', 'decision-making'],
    dataNotice: 'Educational simulation using fictional data only. Zero real payer deadlines, policies, or PHI.',
  },
  {
    id: 'sim-20-credentialing-npi-enrollment',
    slug: 'provider-enrollment-npi-matching-review',
    number: '20',
    title: 'Provider Enrollment Readiness, NPI Concepts & Maintenance Review',
    categoryId: 'cat-billing-workflow',
    difficulty: 'Intermediate',
    estimatedMinutes: 10,
    summary:
      'Review an incomplete fictional provider onboarding packet, match Type 1 vs. Type 2 NPI and PECOS enrollment concepts accurately, and spot a maintenance/revalidation gap before billing privileges lapse.',
    introContext:
      'You are supporting the credentialing and enrollment team at fictional Oakridge Medical Group (US) preparing a newly hired clinician for payer participation.',
    instructions: [
      'Spot missing items inside the draft enrollment readiness file.',
      'Match NPI Type 1, NPI Type 2, and PECOS correctly.',
      'Choose the safest action for an upcoming revalidation notice.',
    ],
    learningObjectives: [
      'Recognize why an NPI alone never establishes payer enrollment or network participation.',
      'Match individual vs. organizational NPI and Medicare PECOS concepts accurately.',
      'Identify safe maintenance controls preventing unexpected deactivation.',
    ],
    prerequisites: ['ule-076', 'ule-077', 'ule-078', 'ule-079'],
    workflowDiagram: 'end-to-end-rcm',
    fictionalRecord: {
      title: 'Fictional Provider Onboarding Snapshot — Oakridge Medical Group (US)',
      disclaimer:
        'Educational simulation ONLY. Zero real or fabricated 10-digit NPI numbers are used.',
      table: {
        caption: 'Enrollment Readiness Checklist',
        headers: ['Element', 'Status'],
        rows: [
          ['Clinician Type 1 NPI (individual)', 'Verified in NPPES (number omitted for training)'],
          ['Clinic Type 2 NPI (organization)', 'Active group identifier verified'],
          ['Commercial Payer Enrollment', 'Pending — no effective date issued yet'],
          ['Medicare Revalidation Notice', 'Arrived in shared mailbox — due notice flagged'],
        ],
      },
    },
    steps: [
      {
        id: 's20-inc',
        title: 'Spot Incomplete Enrollment Readiness',
        skill: 'accuracy',
        points: 35,
        hint: 'An NPI alone does not enroll a provider or activate billing participation.',
        task: {
          kind: 'single-choice',
          instruction: 'The new clinician has a verified Type 1 NPI, but commercial payer enrollment is still Pending. Can billing mark them "Active / Participating"?',
          options: [
            { id: 'no', label: 'No — hold participating status until written payer enrollment approval and effective dates are confirmed' },
            { id: 'yes', label: 'Yes — having an NPI automatically makes every provider in-network with every insurer' },
            { id: 'guess', label: 'Yes — just invent a temporary effective date' },
            { id: 'skip', label: 'No — delete the clinician’s Type 1 NPI from the roster' },
          ],
          correctOptionId: 'no',
          explanation: 'An NPI identifies the provider only; separate enrollment approval establishes active participation and billing effective dates.',
        },
      },
      {
        id: 's20-match',
        title: 'Match NPI & Enrollment Concepts',
        skill: 'operational-concepts',
        points: 35,
        hint: 'Separate individual practitioner ID, organization ID, and Medicare portal.',
        task: {
          kind: 'single-choice',
          instruction: 'Which statement accurately matches all three concepts?',
          options: [
            { id: 'm', label: 'Type 1 NPI = individual clinician; Type 2 NPI = organization/group; PECOS = CMS online US Medicare enrollment portal' },
            { id: 'm2', label: 'Type 1 NPI = auto insurer; Type 2 NPI = patient; PECOS = commercial HMO portal' },
            { id: 'm3', label: 'PECOS replaces state medical licenses nationwide' },
            { id: 'm4', label: 'Type 2 NPI changes every day' },
          ],
          correctOptionId: 'm',
          explanation: 'Type 1 identifies individuals, Type 2 identifies organizations, and PECOS handles US Medicare enrollment.',
        },
      },
      {
        id: 's20-reval',
        title: 'Respond to Revalidation & Maintenance',
        skill: 'decision-making',
        points: 30,
        hint: 'Check current CMS guidance directly and track shared notice deadlines.',
        task: {
          kind: 'single-choice',
          instruction: 'What is the safest response when a Medicare revalidation notice arrives in the shared mailbox?',
          options: [
            { id: 'v', label: 'Verify current CMS guidance, confirm roster/ownership/location accuracy, track submission status, and alert backup owners' },
            { id: 'i', label: 'Ignore it because initial enrollment lasts forever with zero updates' },
            { id: 'e', label: 'Forward it exclusively to a former employee’s personal inbox' },
            { id: 'd', label: 'Submit outdated paper instructions without checking CMS.gov' },
          ],
          correctOptionId: 'v',
          explanation: 'Timely, verified responses prevent unexpected Medicare billing privilege deactivation.',
        },
      },
    ],
    linkedLessonIds: ['ule-076', 'ule-077', 'ule-078', 'ule-079'],
    linkedGlossaryIds: ['term-provider-credentialing', 'term-provider-enrollment', 'term-npi', 'term-pecos', 'term-revalidation'],
    skillsCovered: ['accuracy', 'operational-concepts', 'decision-making'],
    dataNotice: 'Educational simulation using fictional data only. Zero real or fabricated 10-digit NPIs or outdated portal steps.',
  },
  {
    id: 'sim-21-payer-programs-specialty-intake',
    slug: 'us-payers-workers-comp-auto-intake',
    number: '21',
    title: 'US Payer Verification, Workers\' Comp & Auto Accident Screening',
    categoryId: 'cat-eligibility',
    difficulty: 'Intermediate',
    estimatedMinutes: 12,
    summary:
      'Practice distinguishing Original Medicare, Medicare Advantage, Medicaid, and commercial plans conceptually, identifying payer-specific checks, screening a workers\' compensation visit, and handling a fictional auto accident billing inquiry.',
    introContext:
      'You are staffing the patient access and specialty screening desk at fictional Cedar Valley Clinic (US), handling four distinct encounters.',
    instructions: [
      'Distinguish Medicare vs. Medicaid conceptually.',
      'Select exact payer-specific verification steps.',
      'Route the fictional workplace injury visit properly.',
      'Answer a patient’s auto accident liability question within scope.',
    ],
    learningObjectives: [
      'Contrast Original Medicare, Medicare Advantage, state Medicaid, and commercial plans.',
      'Apply payer-specific verification checks rather than generic assumptions.',
      'Screen workers\' comp and auto/MVA visits accurately without giving legal advice.',
    ],
    prerequisites: ['ule-080', 'ule-081', 'ule-082', 'ule-083', 'ule-084', 'ule-085', 'ule-086', 'ule-087'],
    workflowDiagram: 'end-to-end-rcm',
    fictionalRecord: {
      title: 'Fictional Multi-Payer Screening Queue — Cedar Valley Clinic (US)',
      disclaimer:
        'Educational simulation ONLY. Zero state-specific legal determinations, fabricated laws, or real PHI.',
      table: {
        caption: 'Four Incoming Patient Scenarios',
        headers: ['Patient', 'Presented Scenario'],
        rows: [
          ['Case 1', 'Comparing federal Medicare vs. joint federal-state Medicaid during orientation'],
          ['Case 2', 'Returning patient switched from Original Medicare to a private MA HMO plan'],
          ['Case 3', 'Employee injured shoulder lifting supplies while on duty at a warehouse'],
          ['Case 4', 'Patient injured in a car crash asks: "Who legally has to pay my bill?"'],
        ],
      },
    },
    steps: [
      {
        id: 's21-med',
        title: 'Distinguish Medicare vs. Medicaid',
        skill: 'operational-concepts',
        points: 25,
        hint: 'One is federally administered (Parts A–D); the other is joint federal-state with state variation.',
        task: {
          kind: 'single-choice',
          instruction: 'Which description accurately contrasts US Medicare and Medicaid?',
          options: [
            { id: 'c', label: 'Medicare is a federal program (Parts A, B, C, D); Medicaid is a joint federal-state program whose rules vary by state' },
            { id: 'w1', label: 'Medicaid is identical in every state and replaces all commercial plans' },
            { id: 'w2', label: 'Medicare is run solely by local auto insurers' },
            { id: 'w3', label: 'Both programs are the exact same policy card' },
          ],
          correctOptionId: 'c',
          explanation: 'Never generalize one state’s Medicaid rules nationwide; always verify the exact program and state agency.',
        },
      },
      {
        id: 's21-ver',
        title: 'Payer-Specific Verification Requirements',
        skill: 'accuracy',
        points: 25,
        hint: 'Private Medicare Advantage (Part C) plans use their own networks and PA rules.',
        task: {
          kind: 'single-choice',
          instruction: 'For Case 2 (switched from Original Medicare to a private MA HMO), what verification step is essential?',
          options: [
            { id: 'ma', label: 'Update the payer to the specific private MA HMO plan and check its network, referral, and PA rules' },
            { id: 'old', label: 'Keep billing Original Medicare MACs using last year’s information' },
            { id: 'skip', label: 'Assume every HMO uses zero referrals or authorizations' },
            { id: 'wc', label: 'Open a workers\' compensation claim automatically' },
          ],
          correctOptionId: 'ma',
          explanation: 'Part C Medicare Advantage plans are administered privately with plan-specific routing and authorization rules.',
        },
      },
      {
        id: 's21-wc',
        title: 'Identify Workers\' Compensation Scenario',
        skill: 'decision-making',
        points: 25,
        hint: 'Capture employer, injury date, and claim/adjuster info under applicable state rules.',
        task: {
          kind: 'single-choice',
          instruction: 'How should Case 3 (warehouse employee injured on duty) be screened?',
          options: [
            { id: 'wc', label: 'Flag potential workers\' compensation involvement and capture employer name, injury date, and claim/adjuster details for state-specific review' },
            { id: 'com', label: 'Automatically submit to commercial health insurance without mentioning work injury' },
            { id: 'law', label: 'Issue a legal determination declaring the employer liable' },
            { id: 'ign', label: 'Drop the injury date from the intake record' },
          ],
          correctOptionId: 'wc',
          explanation: 'Work-related injuries require factual intake capture and separate jurisdiction-specific verification.',
        },
      },
      {
        id: 's21-auto',
        title: 'Handle Fictional Auto Insurance Inquiry',
        skill: 'decision-making',
        points: 25,
        hint: 'Stay strictly within administrative scope—no legal fault determinations.',
        task: {
          kind: 'single-choice',
          instruction: 'How should you reply to Case 4’s question ("Who legally has to pay my bill?")?',
          options: [
            { id: 'ok', label: 'Explain politely that billing staff cannot make legal fault determinations, gather crash date/state/auto & health plan facts, and route for coordination review' },
            { id: 'bad1', label: 'Guarantee the other driver’s insurer must pay 100% immediately' },
            { id: 'bad2', label: 'Bill both insurers simultaneously as primary' },
            { id: 'bad3', label: 'Cite a fabricated state statute' },
          ],
          correctOptionId: 'ok',
          explanation: 'Accurate fact-gathering and clear non-legal boundaries protect both patients and compliance.',
        },
      },
    ],
    linkedLessonIds: ['ule-080', 'ule-081', 'ule-082', 'ule-083', 'ule-084', 'ule-085', 'ule-086', 'ule-087'],
    linkedGlossaryIds: ['term-medicare', 'term-medicaid', 'term-medicare-advantage', 'term-workers-compensation', 'term-motor-vehicle-accident', 'term-coordination-of-coverage'],
    skillsCovered: ['operational-concepts', 'accuracy', 'decision-making'],
    dataNotice: 'Educational simulation using fictional data only. Zero legal fault determinations, fabricated statutes, or PHI.',
  },
];
