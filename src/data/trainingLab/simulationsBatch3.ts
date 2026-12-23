import type { SimulationScenario } from '../../types/trainingLab';

/**
 * Curriculum Batch 3 (Prompt 13) — 2 conceptual fictional Training Lab simulations.
 * Zero fabricated official ICD-10-CM/CPT/HCPCS codes or real payer cases.
 */
export const SIMULATIONS_BATCH_3: SimulationScenario[] = [
  {
    id: 'sim-11-coding-vs-billing-lookup',
    slug: 'code-set-selection-icd10cm-lookup',
    number: '11',
    title: 'Code-Set Selection & Conceptual ICD-10-CM Lookup',
    categoryId: 'cat-billing-workflow',
    difficulty: 'Beginner',
    estimatedMinutes: 9,
    summary:
      'Practice separating coding from billing responsibilities, routing encounter items across ICD-10-CM vs. CPT vs. HCPCS Level II, sequencing the conceptual ICD-10-CM lookup workflow, and rejecting unsupported coding assumptions.',
    introContext:
      'You are reviewing a fictional outpatient orthopedic clinic summary (zero real PHI or actual code numbers) before handoff to billing. Your job is to classify each concept into its proper role and code set—without guessing unstated clinical facts.',
    instructions: [
      'Inspect the fictional encounter summary carefully.',
      'Separate coding responsibilities from billing tasks.',
      'Select the conceptual code set matching each item type.',
      'Order the safe ICD-10-CM lookup sequence without skipping Tabular List review.',
    ],
    learningObjectives: [
      'Distinguish medical coding responsibilities from medical billing tasks.',
      'Compare ICD-10-CM, CPT, and HCPCS Level II conceptually.',
      'Sequence the Alphabetic Index → Tabular List verification workflow accurately.',
      'Reject unsupported coding assumptions when records lack specificity.',
    ],
    prerequisites: ['ule-025', 'ule-026', 'ule-028', 'ule-030'],
    workflowDiagram: 'end-to-end-rcm',
    fictionalRecord: {
      title: 'Conceptual Outpatient Encounter Summary (Fictional Training Record)',
      disclaimer:
        'Educational conceptual exercise only. Contains ZERO real patient data, ZERO fabricated official code strings, and ZERO proprietary AMA CPT descriptions.',
      table: {
        caption: 'Encounter Items Requiring Role & Code-Set Classification',
        headers: ['Item', 'Documented Summary (Conceptual)', 'Missing Detail Flag'],
        rows: [
          ['Clinical Reason', 'Persistent knee discomfort (side NOT written)', 'Laterality missing — escalation required'],
          ['Clinician Service', 'Outpatient evaluation & management visit', 'Verify in licensed current CPT resource'],
          ['Issued Equipment', 'Take-home adjustable walking brace ordered', 'Verify active CMS HCPCS Level II & qty'],
          ['Follow-Up Action', 'Submit claim & reconcile remittance after coding', 'Billing responsibility'],
        ],
      },
    },
    steps: [
      {
        id: 's11-role',
        title: 'Separate Coding vs. Billing Responsibilities',
        skill: 'operational-concepts',
        points: 25,
        hint: 'Coding translates signed clinical facts into codes; billing submits claims and tracks remittance.',
        task: {
          kind: 'single-choice',
          instruction: 'Which activity in this fictional encounter belongs to MEDICAL CODING rather than billing?',
          options: [
            { id: 'a', label: 'Submitting the electronic claim and reconciling the ERA bank deposit' },
            { id: 'b', label: 'Reviewing signed clinical documentation and selecting guideline-supported standardized codes' },
            { id: 'c', label: 'Collecting a point-of-service copay receipt' },
            { id: 'd', label: 'Editing a physician’s signed note to add an unstated side' },
          ],
          correctOptionId: 'b',
          explanation: 'Coders translate signed documentation into standardized codes using official guidelines; billers handle claim submission and payment posting.',
        },
      },
      {
        id: 's11-codesets',
        title: 'Identify All Conceptual Code Sets Needed',
        skill: 'accuracy',
        points: 25,
        hint: 'This encounter has a documented condition (why), a clinician service (what), AND take-home durable equipment (item).',
        task: {
          kind: 'multi-select',
          instruction: 'Select every US conceptual code set that applies to documenting this complete encounter (no actual code numbers needed).',
          options: [
            { id: 'icd', label: 'ICD-10-CM (Diagnosis classification — "Why")' },
            { id: 'cpt', label: 'CPT (Professional service/procedure — "What")' },
            { id: 'hcpcs', label: 'HCPCS Level II (Supplies / durable medical equipment item)' },
            { id: 'npi', label: 'NPI (National Provider Identifier code set for diagnoses)' },
          ],
          correctOptionIds: ['icd', 'cpt', 'hcpcs'],
          explanation: 'ICD-10-CM classifies the documented condition, CPT describes the professional visit, and HCPCS Level II covers take-home DME/supplies. NPI is a provider identifier, not a clinical code set.',
        },
      },
      {
        id: 's11-lookup',
        title: 'Order the Conceptual ICD-10-CM Lookup Workflow',
        skill: 'sequence',
        points: 25,
        hint: 'Start from the signed clinical term, use the Index first, confirm in Tabular List, check edition/gaps last.',
        task: {
          kind: 'workflow-order',
          instruction: 'Place the ICD-10-CM lookup steps in the correct compliant sequence.',
          steps: [
            { id: 'tab', label: 'Verify candidate code, Excludes/Includes notes, and completeness in the Tabular List' },
            { id: 'term', label: 'Start with the exact clinical term written in the signed record' },
            { id: 'fy', label: 'Confirm fiscal-year validity and escalate missing details (e.g., side) before finalizing QA' },
            { id: 'idx', label: 'Search the Alphabetic Index to locate candidate entries' },
          ],
          correctOrder: ['term', 'idx', 'tab', 'fy'],
          explanation: 'Always begin with signed text, check the Alphabetic Index, confirm every note and character in the Tabular List, and verify active fiscal-year edition/gaps.',
        },
      },
      {
        id: 's11-assumption',
        title: 'Reject Unsupported Coding Assumptions',
        skill: 'decision-making',
        points: 25,
        hint: 'The encounter note omitted left vs. right side—never guess!',
        task: {
          kind: 'single-choice',
          instruction: 'The note states "knee discomfort" without mentioning Left or Right. What is the compliant coding decision?',
          options: [
            { id: 'a', label: 'Pick "Right" because most patients are right-handed.' },
            { id: 'b', label: 'Do NOT guess — flag the missing documentation for formal clarification per policy.' },
            { id: 'c', label: 'Pick whichever pays the highest allowed amount.' },
          ],
          correctOptionId: 'b',
          explanation: 'Unsupported code assumptions violate coding ethics and documentation integrity. Escalate missing details via compliant workflow.',
        },
      },
    ],
    linkedLessonIds: ['ule-025', 'ule-026', 'ule-028', 'ule-030', 'ule-031', 'ule-033'],
    linkedGlossaryIds: ['term-medical-coding', 'term-icd-10-cm', 'term-cpt', 'term-hcpcs', 'term-alphabetic-index', 'term-tabular-list'],
    skillsCovered: ['operational-concepts', 'accuracy', 'sequence', 'decision-making'],
    dataNotice: '100% conceptual fictional exercise — zero actual codes, proprietary descriptors, or PHI.',
  },
  {
    id: 'sim-12-modifiers-necessity-cdi',
    slug: 'modifiers-necessity-cdi-escalation',
    number: '12',
    title: 'Modifiers, Medical Necessity & CDI Query Escalation',
    categoryId: 'cat-scrubbing',
    difficulty: 'Intermediate',
    estimatedMinutes: 9,
    summary:
      'Audit a fictional pre-bill record containing missing modifier support, ambiguous documentation, and medical-necessity gaps—and practice selecting a compliant non-leading CDI provider query.',
    introContext:
      'Before claim release at Harbor Clinic (fictional), a pre-bill QA check paused three records. Apply documentation-integrity, modifier-support, medical-necessity, and non-leading query rules.',
    instructions: [
      'Flag every genuine documentation or modifier defect in the pre-bill review.',
      'Separate valid medical-necessity review principles from non-compliant shortcuts.',
      'Select the compliant, non-leading provider query wording.',
    ],
    learningObjectives: [
      'Identify missing documentation and unsupported modifier risks.',
      'Apply medical-necessity review principles without inventing diagnoses.',
      'Distinguish compliant non-leading provider queries from leading queries.',
    ],
    prerequisites: ['ule-035', 'ule-036', 'ule-037', 'ule-038'],
    workflowDiagram: 'claim-lifecycle',
    fictionalRecord: {
      title: 'Fictional Pre-Bill Documentation QA Queue',
      disclaimer:
        '100% fictional training scenario. No actual patient data, official code numbers, or payer coverage determinations.',
      table: {
        caption: 'Three Paused Fictional Encounters Awaiting Pre-Bill Review',
        headers: ['Case', 'Issue Flagged', 'Current Signed Record Status'],
        rows: [
          ['Case A', 'Proposed modifier to bypass bundling edit', 'Chart does NOT document distinct separate circumstance'],
          ['Case B', 'Service billed without clear clinical reason linked', 'Note lacks documented indication connecting diagnosis to test'],
          ['Case C', 'Conflicting side across two clinical notes', 'Intake note says "left"; clinician note says "right"'],
        ],
      },
    },
    steps: [
      {
        id: 's12-defects',
        title: 'Flag All Genuine Pre-Bill Integrity Risks',
        skill: 'missing-info',
        points: 35,
        hint: 'All three cases show real integrity issues—do not flag compliant practices.',
        task: {
          kind: 'checklist-defects',
          instruction: 'Select every item that represents a genuine documentation, modifier, or compliance defect.',
          options: [
            { id: 'case-a', label: 'Case A: Appending a modifier solely to bypass an edit without supporting documentation', isDefect: true, detail: 'Unsupported modifiers create serious audit and compliance exposure.' },
            { id: 'case-b', label: 'Case B: Missing documented clinical indication linking diagnosis to service', isDefect: true, detail: 'Medical necessity requires truthful documentation support.' },
            { id: 'case-c', label: 'Case C: Conflicting anatomical side across two notes', isDefect: true, detail: 'Must be resolved via formal neutral provider query before coding.' },
            { id: 'ok-1', label: 'Checking active official guideline edition before release', isDefect: false, detail: 'Recommended compliant QA practice.' },
            { id: 'ok-2', label: 'Keeping original signed notes intact while attaching formal addenda', isDefect: false, detail: 'Core documentation-integrity safeguard.' },
          ],
        },
      },
      {
        id: 's12-necessity',
        title: 'Evaluate Prior Authorization vs. Medical Necessity',
        skill: 'operational-concepts',
        points: 30,
        hint: 'Advance permission does not replace accurate signed medical-necessity records.',
        task: {
          kind: 'single-choice',
          instruction: 'If Case B had a prior authorization number on file, would that eliminate the need for clear clinical medical-necessity documentation?',
          options: [
            { id: 'a', label: 'Yes — authorization numbers always override medical records.' },
            { id: 'b', label: 'No — prior authorization does not guarantee payment or waive truthful clinical documentation.' },
            { id: 'c', label: 'Yes — staff can invent any supporting diagnosis if auth exists.' },
          ],
          correctOptionId: 'b',
          explanation: 'Prior authorization is an advance check—final claim payment still requires accurate coding and documented medical necessity.',
        },
      },
      {
        id: 's12-query',
        title: 'Choose the Compliant Non-Leading Provider Query (Case C)',
        skill: 'decision-making',
        points: 35,
        hint: 'Cite both excerpts neutrally, include balanced options, and omit all financial/payment wording.',
        task: {
          kind: 'single-choice',
          instruction: 'Which provider query wording is MOST compliant for Case C?',
          options: [
            { id: 'a', label: '"Please confirm Right side so we avoid a denial and keep the higher allowed amount."' },
            { id: 'b', label: '"The intake note lists left and the clinician note lists right. Based on the clinical encounter, please clarify whether Left, Right, Bilateral, or Unable to determine applies."' },
            { id: 'c', label: '"We already updated the claim to Right—please sign below to approve."' },
          ],
          correctOptionId: 'b',
          explanation: 'Compliant queries state exact balanced facts, avoid financial or leading language, and offer neutral options including "Unable to determine."',
        },
      },
    ],
    linkedLessonIds: ['ule-035', 'ule-036', 'ule-037', 'ule-038', 'ule-039'],
    linkedGlossaryIds: ['term-modifier', 'term-medical-necessity', 'term-cdi', 'term-provider-query', 'term-documentation-integrity'],
    skillsCovered: ['missing-info', 'operational-concepts', 'decision-making'],
    dataNotice: '100% fictional QA exercise — zero fabricated official codes or payer determinations.',
  },
];
