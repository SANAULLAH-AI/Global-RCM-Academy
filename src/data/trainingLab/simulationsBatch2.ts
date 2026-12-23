import type { SimulationScenario } from '../../types/trainingLab';

/**
 * Curriculum Batch 2 (Prompt 12) complementary Training Lab simulations.
 * Complements existing sim-01 (intake audit), sim-02 (basic eligibility),
 * and sim-03 (benefits estimate) without duplicating their workflows.
 */
export const SIMULATIONS_BATCH_2: SimulationScenario[] = [
  {
    id: 'sim-09-subscriber-vs-patient',
    slug: 'subscriber-vs-patient-registration-quality',
    number: '09',
    title: 'Subscriber vs. Patient & Registration Quality Review',
    categoryId: 'cat-registration',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    summary:
      'Practice separating patient, subscriber, and guarantor roles on a fictional pediatric family intake card and identifying incomplete registration fields before check-in completes.',
    introContext:
      'A fictional pediatric patient, Casey Sample (born 2018-06-10), arrives with parent Jordan Sample for a routine visit at Bayside Pediatrics (fictional). Jordan holds the commercial policy through an employer, while spouse Taylor Sample manages household bills by agreement. Review the draft registration sheet below.',
    instructions: [
      'Inspect every field on the fictional Family Registration Summary.',
      'Flag only genuinely missing or mismatched registration items.',
      'Assign the correct Subscriber, Patient, and Relationship fields accurately.',
      'Submit each step for immediate feedback explaining downstream billing effects.',
    ],
    learningObjectives: [
      'Differentiate patient, subscriber (policyholder), and guarantor roles accurately.',
      'Identify incomplete registration fields that delay eligibility checks.',
      'Prevent wrong-guarantor and subscriber-mismatch claim rejections.',
    ],
    prerequisites: ['ule-019', 'ule-020'],
    workflowDiagram: 'end-to-end-rcm',
    fictionalRecord: {
      title: 'Fictional Family Intake Sheet — Bayside Pediatrics',
      disclaimer:
        '100% fictional training scenario. Zero real patient data, PHI, or actual payer accounts.',
      fields: [
        { label: 'Patient (Child)', value: 'Casey Sample · Fictional DOB: 2018-06-10' },
        { label: 'Policyholder on Card', value: 'Jordan Sample (Parent — Employed Policyholder)' },
        { label: 'Authorized Bill Recipient', value: 'Taylor Sample (Parent — Household Guarantor)' },
        { label: 'Draft Relationship to Subscriber', value: 'Self', highlight: 'warning' },
        { label: 'Draft Subscriber Name', value: 'Casey Sample', highlight: 'warning' },
        { label: 'Draft Member ID', value: 'DEMO-4402-K' },
        { label: 'Draft Group Number', value: '(Blank — Card Back Shows GRP-771)', highlight: 'warning' },
        { label: 'Primary vs. Secondary Order', value: 'Missing Confirmation (2 cards handed over)', highlight: 'warning' },
        { label: 'Mailing Address', value: '123 Fictional Lane, Suite 2B, Demo City 00000' },
      ],
    },
    steps: [
      {
        id: 's9-roles',
        title: 'Identify the Correct Subscriber & Relationship',
        skill: 'accuracy',
        points: 35,
        hint: 'The policyholder whose name is on the employer health plan is the subscriber; the child visiting the clinic is the dependent patient.',
        task: {
          kind: 'single-choice',
          instruction: 'Which combination correctly represents the Patient, Subscriber, and Relationship to Subscriber?',
          options: [
            { id: 'a', label: 'Patient: Casey · Subscriber: Casey · Relationship: Self' },
            { id: 'b', label: 'Patient: Casey · Subscriber: Jordan · Relationship: Child' },
            { id: 'c', label: 'Patient: Jordan · Subscriber: Taylor · Relationship: Spouse' },
            { id: 'd', label: 'Patient: Taylor · Subscriber: Casey · Relationship: Parent' },
          ],
          correctOptionId: 'b',
          explanation:
            'Casey receives care (Patient), Jordan holds the insurance policy (Subscriber), and Casey’s relationship to Jordan is Child. Entering "Self" for a minor dependent causes immediate payer matching failures.',
        },
      },
      {
        id: 's9-incomplete',
        title: 'Flag Incomplete or Mismatched Registration Fields',
        skill: 'missing-info',
        points: 35,
        hint: 'Check relationship, subscriber name, blank group number, and unconfirmed dual-coverage order.',
        task: {
          kind: 'checklist-defects',
          instruction: 'Select every field below that is incomplete or incorrect on the draft intake sheet.',
          options: [
            { id: 'rel', label: 'Relationship listed as "Self" instead of "Child"', isDefect: true, detail: 'Causes subscriber/dependent mismatch rejections.' },
            { id: 'sub', label: 'Subscriber Name listed as Casey Sample (the child)', isDefect: true, detail: 'Payer enrollment is indexed under Jordan Sample.' },
            { id: 'grp', label: 'Group Number left blank (card shows GRP-771)', isDefect: true, detail: 'Group numbers help confirm exact employer plan rules.' },
            { id: 'cob', label: 'Unconfirmed primary vs. secondary order (2 cards submitted)', isDefect: true, detail: 'Dual coverage requires clear COB order before billing.' },
            { id: 'addr', label: 'Mailing Address (123 Fictional Lane, Suite 2B)', isDefect: false, detail: 'Complete fictional mailing address is present.' },
            { id: 'mid', label: 'Member ID (DEMO-4402-K)', isDefect: false, detail: 'Fictional Member ID is populated with suffix.' },
          ],
        },
      },
      {
        id: 's9-guarantor',
        title: 'Enter Exact Corrected Subscriber & Group Values',
        skill: 'accuracy',
        points: 30,
        hint: 'Copy Jordan Sample and GRP-771 exactly as shown on the fictional intake sheet.',
        task: {
          kind: 'form-fields',
          instruction: 'Complete the two corrected registration entries below.',
          fields: [
            {
              id: 'subscriberName',
              label: 'Corrected Subscriber Name',
              placeholder: 'First Last',
              expectedValue: 'Jordan Sample',
              helper: 'Parent who holds the employer policy.',
            },
            {
              id: 'groupNumber',
              label: 'Corrected Group Number',
              placeholder: 'GRP-000',
              expectedValue: 'GRP-771',
              helper: 'Exact fictional code shown on card back.',
            },
          ],
        },
      },
    ],
    linkedLessonIds: ['ule-019', 'ule-020', 'ule-021'],
    linkedGlossaryIds: ['term-patient-registration', 'term-subscriber', 'term-guarantor', 'term-member-id'],
    skillsCovered: ['accuracy', 'missing-info'],
    dataNotice: '100% fictional training scenario — contains zero real PHI or live insurance records.',
  },
  {
    id: 'sim-10-eligibility-escalation',
    slug: 'eligibility-discrepancy-escalation',
    number: '10',
    title: 'Eligibility vs. Benefits & Discrepancy Escalation',
    categoryId: 'cat-eligibility',
    difficulty: 'Intermediate',
    estimatedMinutes: 9,
    summary:
      'Separate active eligibility status from missing benefit details, flag conflicting simulated payer responses, and choose the compliant escalation and patient-communication workflow.',
    introContext:
      'Three days prior to a fictional outpatient consultation at Riverbend Specialty (demo clinic), two verification sources returned conflicting details for fictional patient Drew Test-Lee. Review both records carefully before clearing the visit.',
    instructions: [
      'Compare the simulated electronic snapshot and the simulated payer portal note.',
      'Separate what is confirmed (active eligibility) from what is missing or conflicting.',
      'Order the proper escalation and documentation sequence.',
    ],
    learningObjectives: [
      'Distinguish active eligibility status from incomplete benefit verification.',
      'Spot conflicting payer responses and missing visit-limit/network details.',
      'Apply compliant escalation and non-promising patient communication.',
    ],
    prerequisites: ['ule-022', 'ule-023', 'ule-024'],
    workflowDiagram: 'end-to-end-rcm',
    fictionalRecord: {
      title: 'Conflicting Simulated Verification Responses (Educational Placeholder)',
      disclaimer:
        'Illustrative fictional training records. Not connected to any real payer portal, clearinghouse, or EDI feed.',
      table: {
        caption: 'Compare Simulated Source A (Electronic Snapshot) vs. Source B (Portal Summary)',
        headers: ['Check Item', 'Source A: Electronic Snapshot', 'Source B: Payer Portal Summary'],
        rows: [
          ['Query Reference ID', 'DEMO-271-904', 'DEMO-PORT-219'],
          ['Eligibility Status (DOS 2026-05-12)', 'Inactive (Termed 2026-04-30)', 'Active (Eff. 2026-01-01 — No Term Date)'],
          ['Specialist Office Benefit', 'Not Returned', 'Covered — Visit Limit Missing'],
          ['Annual Rehab / Therapy Limit', 'Not Returned', 'Not Listed — Call Required'],
          ['Rendering Provider Network Tier', 'Not Returned', 'Pending Enrollment Verification'],
        ],
      },
    },
    steps: [
      {
        id: 's10-distinguish',
        title: 'Eligibility vs. Benefits Distinction',
        skill: 'operational-concepts',
        points: 25,
        hint: 'Eligibility answers "is coverage active?"; benefits answer "what services, caps, and cost-sharing apply?"',
        task: {
          kind: 'single-choice',
          instruction: 'Even if Source B ("Active") turns out to be correct, why is this account NOT ready to be marked "Fully Verified"?',
          options: [
            { id: 'a', label: 'Because active eligibility alone confirms neither specific benefits, visit limitations, nor rendering-provider network status—and it conflicts with Source A.' },
            { id: 'b', label: 'Because clinics are never allowed to view payer portals.' },
            { id: 'c', label: 'Because once a portal says Active, payment is legally guaranteed automatically.' },
            { id: 'd', label: 'Because electronic snapshots always override portals without review.' },
          ],
          correctOptionId: 'a',
          explanation:
            'Active eligibility confirms enrollment status only. Conflicting responses, missing benefit limitations, and unconfirmed network tier must be resolved and documented before clearing the visit.',
        },
      },
      {
        id: 's10-missing',
        title: 'Identify All Missing or Conflicting Verification Items',
        skill: 'missing-info',
        points: 25,
        hint: 'Every row with a conflict or "Not Returned / Missing / Pending" needs follow-up.',
        task: {
          kind: 'multi-select',
          instruction: 'Select every item below that requires clarification before quoting benefits to the patient.',
          options: [
            { id: 'status', label: 'Conflicting Active vs. Inactive eligibility status for 2026-05-12' },
            { id: 'spec', label: 'Missing specialist visit limitation details' },
            { id: 'rehab', label: 'Missing annual rehab/therapy visit limit' },
            { id: 'net', label: 'Pending rendering-provider network tier check' },
            { id: 'refid', label: 'Presence of demo query reference IDs' },
          ],
          correctOptionIds: ['status', 'spec', 'rehab', 'net'],
          explanation:
            'Query reference IDs are helpful audit evidence—not missing defects. The conflicting status, missing limitations, and pending network status all require follow-up.',
        },
      },
      {
        id: 's10-seq',
        title: 'Sequence the Escalation Workflow',
        skill: 'sequence',
        points: 25,
        hint: 'Check input accuracy first, preserve both sources, call/escalate, then communicate neutrally.',
        task: {
          kind: 'workflow-order',
          instruction: 'Place these escalation actions in the safest operational order.',
          steps: [
            { id: 'comm', label: 'Update the patient neutrally without promising coverage and request any new card if applicable' },
            { id: 'doc', label: 'Save BOTH conflicting responses with timestamps and reference IDs' },
            { id: 'inputs', label: 'Verify Member ID, DOB, and DOS inputs match identically on both queries' },
            { id: 'call', label: 'Contact the payer (fictional) or escalate unresolved conflict to the Patient Access Lead' },
          ],
          correctOrder: ['inputs', 'doc', 'call', 'comm'],
          explanation:
            'Rule out input typos first, document both conflicting sources as audit evidence, clarify directly with the payer/lead, and share factual, non-promising updates with the patient.',
        },
      },
      {
        id: 's10-comm',
        title: 'Select Compliant Patient Communication',
        skill: 'decision-making',
        points: 25,
        hint: 'Choose accurate, empathetic wording that avoids making unsupported payment promises.',
        task: {
          kind: 'single-choice',
          instruction: 'Which statement is MOST appropriate when updating the fictional patient before the discrepancy is resolved?',
          options: [
            { id: 'a', label: '"One system shows Active, so you are 100% guaranteed zero out-of-pocket cost."' },
            { id: 'b', label: '"Our verification checks today returned conflicting coverage statuses. We are confirming details with your plan and ask that you bring your newest card if available."' },
            { id: 'c', label: '"You have no insurance at all; pay the full estimated fee right now or stay home."' },
          ],
          correctOptionId: 'b',
          explanation:
            'Clear, factual communication respects the patient, avoids false coverage guarantees, and proactively asks for any updated insurance card.',
        },
      },
    ],
    linkedLessonIds: ['ule-022', 'ule-023', 'ule-024'],
    linkedGlossaryIds: ['term-eligibility', 'term-benefits-verification', 'term-coverage-effective-date', 'term-benefit-limitation'],
    skillsCovered: ['operational-concepts', 'missing-info', 'sequence', 'decision-making'],
    dataNotice: 'Fictional training simulation only — zero real payer feeds or PHI.',
  },
];
