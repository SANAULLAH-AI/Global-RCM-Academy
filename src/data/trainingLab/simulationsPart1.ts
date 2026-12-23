import type { SimulationScenario } from '../../types/trainingLab';

export const SIMULATIONS_PART_1: SimulationScenario[] = [
  {
    id: 'sim-01-patient-registration',
    slug: 'patient-registration-intake-audit',
    number: '01',
    title: 'Patient Registration Intake Audit',
    categoryId: 'cat-registration',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    summary:
      'Review a fictional outpatient intake form, spot demographic and insurance entry errors, correct key fields, and explain how intake accuracy protects the downstream claim.',
    introContext:
      'You are working front-desk intake at Harborview Family Practice (fictional clinic). A returning patient, Jordan Sample-Rivera, completed a tablet check-in form. Before the visit begins, compare the draft registration record against the verified fictional intake card.',
    instructions: [
      'Inspect both the Verified Source Intake Card and the Draft EHR Registration entries carefully.',
      'Flag only genuine defects in the audit checklist — avoid flagging accurate fields.',
      'Enter the corrected values using the exact fictional format shown on the source card.',
      'Submit each step to receive immediate operational feedback and hints if needed.',
    ],
    learningObjectives: [
      'Identify common demographic and insurance subscriber errors during patient registration.',
      'Correct inaccurate registration fields using exact source documentation.',
      'Explain how front-end intake defects trigger downstream rejections and delayed payments.',
    ],
    prerequisites: ['Basic familiarity with front-desk check-in and health insurance cards'],
    workflowDiagram: 'end-to-end-rcm',
    fictionalRecord: {
      title: 'Fictional Registration Comparison — Harborview Family Practice',
      disclaimer:
        '100% fictional training record. Contains zero real patient data, PHI, or live payer identifiers.',
      table: {
        caption: 'Compare the Verified Source Card against the Draft EHR Entry',
        headers: ['Field', 'Verified Source Card', 'Draft EHR Entry'],
        rows: [
          ['Legal Name', 'Jordan Sample-Rivera', 'Jordon Sample-Rivera'],
          ['Date of Birth', '1991-04-18', '1991-08-14'],
          ['Mailing ZIP', '02199', '02199'],
          ['Phone Number', '(555) 010-2481', '(555) 010-2481'],
          ['Fictional Payer', 'Northstar Health Plan (Demo)', 'Northstar Health Plan (Demo)'],
          ['Member ID', 'NSH-884021-X', 'NSH-884021'],
          ['Relationship to Subscriber', 'Spouse', 'Self'],
          ['Consent & Privacy Notice', 'Signed 2026-01-12', 'Missing Signature'],
        ],
      },
    },
    steps: [
      {
        id: 's1-defects',
        title: 'Flag Registration Errors',
        skill: 'missing-info',
        points: 35,
        hint: 'Compare every row character by character. Notice month/day swaps, missing suffixes, relationship mismatches, and unsigned notices.',
        task: {
          kind: 'checklist-defects',
          instruction:
            'Select every field below that contains a discrepancy or missing requirement between the Verified Source Card and the Draft EHR Entry.',
          options: [
            {
              id: 'legal-name',
              label: 'Legal Name ("Jordon" vs. "Jordan")',
              isDefect: true,
              detail: 'Even a one-letter spelling mismatch can fail automated payer identity matching.',
            },
            {
              id: 'dob',
              label: 'Date of Birth (1991-08-14 vs. 1991-04-18)',
              isDefect: true,
              detail: 'Transposed month and day frequently cause eligibility failures and front-end claim rejections.',
            },
            {
              id: 'zip',
              label: 'Mailing ZIP (02199)',
              isDefect: false,
              detail: 'ZIP matches the source card accurately.',
            },
            {
              id: 'phone',
              label: 'Phone Number ((555) 010-2481)',
              isDefect: false,
              detail: 'Phone number matches the source card accurately.',
            },
            {
              id: 'member-id',
              label: 'Member ID ("NSH-884021" missing "-X")',
              isDefect: true,
              detail: 'Truncated member identifiers prevent payers from locating the active policy record.',
            },
            {
              id: 'relationship',
              label: 'Relationship to Subscriber ("Self" vs. "Spouse")',
              isDefect: true,
              detail: 'Incorrect subscriber relationship causes eligibility mismatches and claim denials.',
            },
            {
              id: 'consent',
              label: 'Consent & Privacy Notice (Missing Signature)',
              isDefect: true,
              detail: 'Required operational acknowledgment must be captured before completing intake.',
            },
          ],
        },
      },
      {
        id: 's1-corrections',
        title: 'Correct Key Intake Fields',
        skill: 'accuracy',
        points: 35,
        hint: 'Copy exact fictional spelling, YYYY-MM-DD date format, full member ID including suffix, and relationship from the Verified Source Card.',
        task: {
          kind: 'form-fields',
          instruction: 'Enter the exact corrected values from the Verified Source Card into the fields below.',
          fields: [
            {
              id: 'legalName',
              label: 'Corrected Legal Name',
              placeholder: 'First Last',
              expectedValue: 'Jordan Sample-Rivera',
              helper: 'Match exact hyphenated spelling on the source card.',
            },
            {
              id: 'dob',
              label: 'Corrected Date of Birth',
              placeholder: 'YYYY-MM-DD',
              expectedValue: '1991-04-18',
              helper: 'Use YYYY-MM-DD format.',
            },
            {
              id: 'memberId',
              label: 'Corrected Fictional Member ID',
              placeholder: 'NSH-000000-X',
              expectedValue: 'NSH-884021-X',
              helper: 'Include the trailing suffix shown on the card.',
            },
            {
              id: 'relationship',
              label: 'Relationship to Subscriber',
              placeholder: 'Self / Spouse / Child',
              expectedValue: 'Spouse',
            },
          ],
        },
      },
      {
        id: 's1-why',
        title: 'Understand Downstream Impact',
        skill: 'operational-concepts',
        points: 30,
        hint: 'Think about where registration data travels first after the patient finishes checking in.',
        task: {
          kind: 'single-choice',
          instruction: 'Why is catching demographic and member ID errors during registration considered the highest-leverage RCM control?',
          options: [
            {
              id: 'a',
              label: 'Because registration data is automatically discarded once the physician signs the chart note.',
            },
            {
              id: 'b',
              label: 'Because inaccurate intake fields cascade into failed eligibility checks, claim rejections, delayed payments, and costly rework.',
            },
            {
              id: 'c',
              label: 'Because front-desk teams decide the payer’s final allowed amount during check-in.',
            },
            {
              id: 'd',
              label: 'Because clearinghouses automatically fix misspelled patient names before forwarding claims.',
            },
          ],
          correctOptionId: 'b',
          explanation:
            'Every downstream RCM step—eligibility verification, benefits quoting, claim creation, and remittance matching—depends on accurate front-end registration data. Correcting errors at intake prevents expensive rejections and AR delays.',
        },
      },
    ],
    linkedLessonIds: ['ule-001', 'ule-002', 'ule-004'],
    linkedGlossaryIds: ['term-rcm', 'term-eligibility', 'term-rejection', 'term-clean-claim'],
    skillsCovered: ['missing-info', 'accuracy', 'operational-concepts'],
    dataNotice:
      'All names, dates, phone numbers, and payer identifiers in this scenario are fictional educational placeholders.',
  },
  {
    id: 'sim-02-insurance-eligibility',
    slug: 'insurance-eligibility-verification',
    number: '02',
    title: 'Insurance Eligibility Verification Check',
    categoryId: 'cat-eligibility',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    summary:
      'Interpret a simulated payer eligibility response, determine coverage status, spot items needing follow-up verification, and sequence the verification workflow.',
    introContext:
      'Before an upcoming outpatient consultation scheduled for 2026-03-10 at Maple Ridge Clinic (fictional), you review a simulated electronic eligibility response returned for fictional patient Morgan Test-Patel.',
    instructions: [
      'Compare the Scheduled Visit Date against the Coverage Effective and Termination Dates carefully.',
      'Check network participation, prior authorization flags, and primary/secondary coverage notes.',
      'Select only items that genuinely require additional verification before the visit.',
    ],
    learningObjectives: [
      'Determine whether a fictional policy is active on a specific date of service.',
      'Identify secondary coverage, network, and authorization flags requiring follow-up.',
      'Sequence a practical pre-visit eligibility verification workflow.',
    ],
    prerequisites: ['Basic completion or familiarity with Patient Registration'],
    workflowDiagram: 'end-to-end-rcm',
    fictionalRecord: {
      title: 'Simulated Eligibility Response (Educational Placeholder)',
      disclaimer:
        'Illustrative simulated response only. Not connected to any real clearinghouse, EDI 270/271 feed, or payer.',
      fields: [
        { label: 'Fictional Patient', value: 'Morgan Test-Patel (Subscriber: Self)' },
        { label: 'Scheduled Date of Service', value: '2026-03-10', highlight: 'neutral' },
        { label: 'Fictional Payer & Plan', value: 'Crestline Demo Health — Silver Choice PPO' },
        { label: 'Coverage Status Returned', value: 'Active (Effective 2026-01-01 to 2026-12-31)' },
        { label: 'Clinic Network Status', value: 'Unable to Confirm Automatically — Manual Check Required', highlight: 'warning' },
        { label: 'Other Insurance (COB) Indicator', value: 'Possible Secondary Plan Listed on File', highlight: 'warning' },
        { label: 'Specialist Referral / Auth Note', value: 'Check Plan Rules for Imaging Orders', highlight: 'warning' },
        { label: 'Mailing Address on Payer File', value: 'Matches Clinic Intake Record' },
      ],
    },
    steps: [
      {
        id: 's2-status',
        title: 'Assess Active Coverage Status',
        skill: 'accuracy',
        points: 25,
        hint: 'Check whether 2026-03-10 falls between 2026-01-01 and 2026-12-31.',
        task: {
          kind: 'single-choice',
          instruction: 'Based on the simulated eligibility response, is the fictional policy active for the scheduled visit on 2026-03-10?',
          options: [
            { id: 'active', label: 'Yes — coverage is active for the scheduled date of service.' },
            { id: 'inactive', label: 'No — coverage terminated prior to the scheduled date of service.' },
            { id: 'pending', label: 'Not yet effective — coverage begins after the visit date.' },
            { id: 'invalid', label: 'Cannot tell — no effective date was returned.' },
          ],
          correctOptionId: 'active',
          explanation:
            'The simulated response shows Active coverage from 2026-01-01 through 2026-12-31, which includes the scheduled service date of 2026-03-10. However, active eligibility alone does not guarantee payment or network coverage.',
        },
      },
      {
        id: 's2-verify-items',
        title: 'Identify Items Requiring Follow-Up Verification',
        skill: 'missing-info',
        points: 40,
        hint: 'Look closely at rows marked for manual review or uncertainty rather than confirmed matches.',
        task: {
          kind: 'multi-select',
          instruction: 'Select every item from the simulated response that still requires manual follow-up verification before billing.',
          options: [
            { id: 'network', label: 'Confirm clinic network participation status with the payer.' },
            { id: 'cob', label: 'Verify Coordination of Benefits (COB) for the possible secondary plan.' },
            { id: 'auth', label: 'Check whether any planned imaging order requires prior authorization.' },
            { id: 'address', label: 'Re-create a brand new member ID because the address matched.' },
          ],
          correctOptionIds: ['network', 'cob', 'auth'],
          explanation:
            'Network status, secondary coverage (COB), and prior authorization requirements must all be verified proactively to avoid out-of-network surprises, primary-payer denials, or authorization denials.',
        },
      },
      {
        id: 's2-workflow',
        title: 'Sequence the Eligibility Workflow',
        skill: 'sequence',
        points: 35,
        hint: 'Start with accurate intake data, verify coverage status, document findings, then inform the patient before care.',
        task: {
          kind: 'workflow-order',
          instruction: 'Arrange the four eligibility verification steps in the proper operational order (top = first, bottom = last).',
          steps: [
            { id: 'doc', label: 'Document verification date, reference note, and any follow-up flags in the EHR.' },
            { id: 'confirm-id', label: 'Confirm fictional patient name, DOB, member ID, and scheduled date of service.' },
            { id: 'communicate', label: 'Communicate relevant coverage or authorization needs to clinical and patient teams.' },
            { id: 'run-check', label: 'Submit eligibility check and inspect active dates, network, and COB flags.' },
          ],
          correctOrder: ['confirm-id', 'run-check', 'doc', 'communicate'],
          explanation:
            'Accurate inputs must come first so the eligibility query returns the right policy. After inspecting the response, document findings for auditability and communicate actionable items before the patient arrives.',
        },
      },
    ],
    linkedLessonIds: ['ule-004', 'ule-005'],
    linkedGlossaryIds: ['term-eligibility', 'term-payer', 'term-prior-auth', 'term-benefits-verification'],
    skillsCovered: ['accuracy', 'missing-info', 'sequence'],
    dataNotice:
      'Simulated eligibility output is illustrative only. Always verify real coverage directly through authorized payer channels in live operations.',
  },
  {
    id: 'sim-03-benefits-verification',
    slug: 'benefits-verification-patient-estimate',
    number: '03',
    title: 'Benefits Verification & Estimate Check',
    categoryId: 'cat-benefits',
    difficulty: 'Intermediate',
    estimatedMinutes: 10,
    summary:
      'Calculate an illustrative patient responsibility estimate from a fictional deductible, coinsurance, and out-of-pocket summary—and recognize the limits of sample benefit quotes.',
    introContext:
      'After confirming active demo eligibility for fictional patient Taylor Sample-Kim, you review an illustrative benefit summary for a planned outpatient service with a hypothetical payer-allowed amount of $600. Remember: this calculation is purely educational.',
    instructions: [
      'Read the remaining deductible, coinsurance percentage, and out-of-pocket maximum carefully.',
      'Apply the remaining deductible FIRST, then calculate coinsurance on the remaining balance.',
      'Respect the out-of-pocket maximum ceiling in case the estimate would exceed it.',
    ],
    learningObjectives: [
      'Distinguish deductibles, copayments, coinsurance, and out-of-pocket maximums.',
      'Calculate illustrative patient responsibility using a step-by-step allowed-amount example.',
      'Explain why pre-service benefit quotes are estimates rather than guarantees of final payment.',
    ],
    prerequisites: ['Insurance Eligibility Verification basics'],
    workflowDiagram: 'payment-lifecycle',
    fictionalRecord: {
      title: 'Illustrative Fictional Benefit Summary (Training Numbers Only)',
      disclaimer:
        'Hypothetical numbers created strictly for math practice. Not real plan benefits, payer policies, or pricing guidance.',
      fields: [
        { label: 'Hypothetical Payer Allowed Amount', value: '$600.00' },
        { label: 'Copayment for This Service Type', value: '$0.00 (Deductible + Coinsurance apply)' },
        { label: 'Annual Individual Deductible', value: '$1,000.00' },
        { label: 'Deductible Met Year-to-Date', value: '$800.00' },
        { label: 'Remaining Deductible', value: '$200.00', highlight: 'warning' },
        { label: 'Plan Coinsurance (Patient Share)', value: '20% after deductible' },
        { label: 'Annual Out-of-Pocket (OOP) Maximum', value: '$3,000.00' },
        { label: 'OOP Met Year-to-Date', value: '$1,200.00 (Remaining OOP room: $1,800.00)' },
      ],
    },
    steps: [
      {
        id: 's3-calc-coins',
        title: 'Calculate Coinsurance After Deductible',
        skill: 'accuracy',
        points: 30,
        hint: 'Subtract the $200 remaining deductible from the $600 allowed amount first, then take 20% of that remainder.',
        task: {
          kind: 'numeric-calc',
          instruction: 'Enter the dollar amount of coinsurance the fictional patient owes on the portion AFTER the remaining deductible is met.',
          prompt: 'Patient coinsurance amount (USD):',
          unitPrefix: '$',
          expectedValue: 80,
          tolerance: 0.01,
          formulaHint: '($600 allowed − $200 remaining deductible) × 20%',
          explanation:
            'Remaining balance after the $200 deductible is $400. Twenty percent (20%) of $400 equals $80 in illustrative coinsurance.',
        },
      },
      {
        id: 's3-calc-total',
        title: 'Calculate Total Illustrative Patient Responsibility',
        skill: 'accuracy',
        points: 35,
        hint: 'Add the remaining deductible paid on this visit plus the coinsurance calculated in the previous step. Confirm it stays below the remaining OOP room ($1,800).',
        task: {
          kind: 'numeric-calc',
          instruction: 'Enter the total illustrative patient responsibility for this hypothetical $600 allowed visit.',
          prompt: 'Total patient responsibility (USD):',
          unitPrefix: '$',
          expectedValue: 280,
          tolerance: 0.01,
          formulaHint: '$200 remaining deductible + $80 coinsurance (capped by $1,800 remaining OOP room)',
          explanation:
            'The patient owes $200 toward the deductible plus $80 in coinsurance, totaling $280. Because $280 is well below the $1,800 remaining OOP maximum room, the full $280 applies. The fictional payer covers the remaining $320.',
        },
      },
      {
        id: 's3-limitations',
        title: 'Recognize Benefit Verification Limitations',
        skill: 'decision-making',
        points: 35,
        hint: 'Remember that claims from other providers may process between the quote date and claim adjudication.',
        task: {
          kind: 'single-choice',
          instruction: 'Which statement best explains why a benefits verification worksheet should be labeled an estimate rather than a guarantee?',
          options: [
            {
              id: 'a',
              label: 'Pending claims from other visits, medical necessity reviews, and final payer adjudication can change the patient’s actual balance.',
            },
            {
              id: 'b',
              label: 'Because clinics are required to collect the billed charge regardless of payer allowed amounts.',
            },
            {
              id: 'c',
              label: 'Because deductibles never apply to outpatient services in any insurance plan.',
            },
            {
              id: 'd',
              label: 'Because eligibility checks automatically lock the patient’s out-of-pocket total for the entire year.',
            },
          ],
          correctOptionId: 'a',
          explanation:
            'Benefit quotes reflect a point-in-time snapshot. Unprocessed claims, coverage changes, plan exclusions, and adjudication rules determine final patient responsibility on the EOB/ERA.',
        },
      },
    ],
    linkedLessonIds: ['ule-004', 'ule-005'],
    linkedGlossaryIds: [
      'term-benefits-verification',
      'term-deductible',
      'term-coinsurance',
      'term-copayment',
      'term-allowed-amount',
    ],
    skillsCovered: ['accuracy', 'decision-making'],
    dataNotice:
      'Dollar figures and benefit percentages are hypothetical training examples. Do not treat them as real plan rules or patient quotes.',
  },
  {
    id: 'sim-04-charge-entry',
    slug: 'charge-entry-encounter-review',
    number: '04',
    title: 'Charge Entry Encounter Review',
    categoryId: 'cat-charge-entry',
    difficulty: 'Beginner',
    estimatedMinutes: 9,
    summary:
      'Review a fictional outpatient encounter summary to identify required charge-entry fields, flag missing operational elements, and connect documentation to accurate charge capture.',
    introContext:
      'A fictional provider at Lakeside Multispecialty (demo clinic) completed a patient encounter. As a billing trainee, review the structured encounter summary before sending the charge batch forward to claim preparation. Placeholder service labels are used intentionally instead of official code descriptions.',
    instructions: [
      'Check every required element needed before releasing a charge line for claim building.',
      'Flag missing or incomplete fields—do not approve charges lacking provider signature or linked diagnosis.',
      'Remember why charge entry translates clinical documentation into structured billing data without inventing undocumented services.',
    ],
    learningObjectives: [
      'List essential elements required for a complete charge-entry line.',
      'Detect incomplete or unsigned encounter records prior to billing.',
      'Explain the relationship between clinical documentation and compliant charge capture.',
    ],
    prerequisites: ['Basic understanding of medical billing vs. medical coding'],
    workflowDiagram: 'claim-lifecycle',
    fictionalRecord: {
      title: 'Fictional Encounter Charge Sheet (Placeholder Service Labels)',
      disclaimer:
        'Educational placeholder labels only. No official CPT, ICD-10-CM, or HCPCS code numbers or descriptions are asserted here.',
      table: {
        caption: 'Draft Charge Line Submitted for Billing Review',
        headers: ['Charge Element', 'Draft Encounter Record'],
        rows: [
          ['Fictional Patient', 'Casey Demo-Brooks (MRN: DEMO-4410)'],
          ['Date of Service', '2026-02-19'],
          ['Rendering Provider', 'Dr. Avery Placeholder (NPI missing from draft)'],
          ['Service Location / Place of Service', 'Outpatient Clinic — Suite B'],
          ['Service Line Label', '[Placeholder Service A — Standard Outpatient Evaluation]'],
          ['Units', 'Missing / Blank'],
          ['Diagnosis Link Pointer', 'Not Yet Linked by Coding Team'],
          ['Clinical Note Status', 'Unsigned Draft — Pending Provider Attestation'],
          ['Fee Schedule Amount (Demo)', '$180.00'],
        ],
      },
    },
    steps: [
      {
        id: 's4-required',
        title: 'Select Core Charge-Entry Elements',
        skill: 'operational-concepts',
        points: 30,
        hint: 'Focus on data elements that actually define who, when, where, what, and how much for a charge line.',
        task: {
          kind: 'multi-select',
          instruction: 'Which of the following elements are essential to complete an accurate charge-entry transaction?',
          options: [
            { id: 'dos', label: 'Accurate Date of Service (DOS)' },
            { id: 'provider', label: 'Rendering provider identifier (e.g., NPI) and place of service' },
            { id: 'units', label: 'Service/procedure placeholder reference, units, and charge amount' },
            { id: 'dx-link', label: 'Diagnosis pointer/linkage supporting medical necessity' },
            { id: 'color', label: 'Preferred lobby seating color for the patient' },
          ],
          correctOptionIds: ['dos', 'provider', 'units', 'dx-link'],
          explanation:
            'Complete charge entry requires the service date, rendering provider and location, structured service/units/charge data, and linked diagnosis support from the signed clinical record.',
        },
      },
      {
        id: 's4-incomplete',
        title: 'Flag Missing or Incomplete Items',
        skill: 'missing-info',
        points: 40,
        hint: 'Inspect every row of the Draft Encounter Record table carefully. Four items are missing or unsigned.',
        task: {
          kind: 'checklist-defects',
          instruction: 'Flag every item below that is missing, incomplete, or not yet ready for claim preparation.',
          options: [
            {
              id: 'npi',
              label: 'Rendering Provider Identifier (NPI missing)',
              isDefect: true,
              detail: 'The rendering provider identifier must be present to attribute the service accurately.',
            },
            {
              id: 'units',
              label: 'Units (Blank)',
              isDefect: true,
              detail: 'Every charge line requires an explicit numeric unit count.',
            },
            {
              id: 'dx',
              label: 'Diagnosis Link Pointer (Not yet linked)',
              isDefect: true,
              detail: 'Charges cannot advance without diagnosis linkage supporting why the service occurred.',
            },
            {
              id: 'note',
              label: 'Clinical Note Status (Unsigned Draft)',
              isDefect: true,
              detail: 'Services should not be released for billing from an unsigned draft note.',
            },
            {
              id: 'dos',
              label: 'Date of Service (2026-02-19)',
              isDefect: false,
              detail: 'Date of service is present and formatted cleanly.',
            },
            {
              id: 'location',
              label: 'Service Location (Outpatient Clinic — Suite B)',
              isDefect: false,
              detail: 'Service location is documented clearly.',
            },
          ],
        },
      },
      {
        id: 's4-doc-link',
        title: 'Connect Documentation to Charge Capture',
        skill: 'decision-making',
        points: 30,
        hint: 'Think about what a biller should do when clinical documentation is unsigned or incomplete.',
        task: {
          kind: 'single-choice',
          instruction: 'What is the proper action when a draft charge line is missing units, diagnosis linkage, and a signed clinical note?',
          options: [
            { id: 'guess', label: 'Guess the most common units and release the claim immediately to protect cash flow.' },
            {
              id: 'hold',
              label: 'Place the charge on hold, request completion/signature from the provider and coding team, and release only after verification.',
            },
            { id: 'delete', label: 'Permanently delete the encounter record so it stops appearing in the workqueue.' },
            { id: 'bill-pt', label: 'Send the full $180 fee directly to the patient without billing insurance.' },
          ],
          correctOptionId: 'hold',
          explanation:
            'Incomplete or unsigned encounters must be held in a charge review queue until documentation is finalized and coding links are confirmed. Never guess undocumented units or codes.',
        },
      },
    ],
    linkedLessonIds: ['ule-001', 'ule-003'],
    linkedGlossaryIds: ['term-charge-entry', 'term-medical-coding', 'term-npi', 'term-medical-necessity'],
    skillsCovered: ['operational-concepts', 'missing-info', 'decision-making'],
    dataNotice:
      'Placeholder labels replace real code sets. Never rely on this educational exercise for actual coding assignments.',
  },
];
