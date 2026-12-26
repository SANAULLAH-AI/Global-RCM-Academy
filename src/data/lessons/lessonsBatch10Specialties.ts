import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH10_MD32 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending Specialty Billing & Coding Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-24',
  nextReview: '2027-06-24',
  changeNote:
    'Authored in Curriculum Batch 10 (Prompt 20). United States-focused conceptual specialty medical billing education. Zero invented CPT/HCPCS/ICD-10-CM codes, modifiers, reimbursement rates, or payer policy rules.',
  reviewChecklistComplete: true,
};

const CIT_ACADEMY_B10 = {
  id: 'cit-b10s-academy-us',
  title: 'Global RCM Academy Original Educational Synthesis',
  publisher: 'Global RCM Academy',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-24',
  notes: 'Original illustrative workflow synthesis strictly for educational use; not payer guidance or legal advice.',
};

const CIT_CMS_MANUALS = {
  id: 'cit-b10s-cms-manuals',
  title: 'CMS Internet-Only Manuals (IOMs) Portal (Pending Verification)',
  publisher: 'Centers for Medicare & Medicaid Services (CMS)',
  url: 'https://www.cms.gov/regulations-and-guidance/guidance/manuals/internet-only-manuals-ioms',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  notes: 'Official US CMS program manuals portal; pending human verification and URL check inside CMS governance.',
};

const CIT_CMS_CODING = {
  id: 'cit-b10s-cms-coding',
  title: 'CMS Medicare Coding & Billing Portal (Pending Verification)',
  publisher: 'Centers for Medicare & Medicaid Services (CMS)',
  url: 'https://www.cms.gov/medicare/coding-billing',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  notes: 'Official US coding and billing hub; verify specialty rules directly with current authoritative manuals.',
};

/**
 * Curriculum Batch 10 — Part A:
 * Domain md-32 — Specialties and Specialty-Specific Billing
 * Lessons: ule-136 through ule-143 (8 original US-primary, globally aware lessons).
 */
export const LESSONS_BATCH10_SPECIALTIES: UniversalLessonRecord[] = [
  // 1. ule-136
  {
    lessonId: 'ule-136',
    slug: 'introduction-to-specialty-medical-billing',
    title: 'Introduction to Specialty Medical Billing',
    summary:
      'Explains why revenue cycle workflows, documentation expectations, authorization frequency, and billing risks differ meaningfully across medical specialties—while keeping foundational RCM controls consistent.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-32',
      domainSlug: 'specialties-and-specialty-billing',
      domainTitle: 'Specialties and Specialty-Specific Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-32-a',
      topicId: 'top-32-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Specialty medical billing applies universal RCM fundamentals—verified intake, clinical documentation, compliant coding, authorization, and reconciliation—to the distinct service patterns, payer rules, and operational risks of each clinical discipline.',
    learningObjectives: [
      'Explain why identical generic billing workflows break down when applied blindly across different specialties.',
      'Compare core workflow drivers—visit types, diagnostics, authorizations, and multi-party coordination—across major specialties.',
      'Separate universal RCM principles from specialty-specific, payer-specific, and jurisdiction-specific policies.',
    ],
    whatYouShouldStudyFirst: 'Review Emerging RCM Technologies, Integration and Future Workforce Skills (ule-135).',
    whatComesNext: 'Continue to Primary Care, Internal Medicine and Preventive Visit Billing (ule-137).',
    prerequisites: ['ule-135'],
    previousLessonId: 'ule-135',
    nextLessonId: 'ule-137',
    explanations: {
      simple: {
        heading: 'Same Core Recipe, Different Kitchen Stations',
        body: 'Every clinic still schedules patients, checks insurance, writes visit notes, sends claims, and tracks payments. Yet a heart clinic, a bone clinic, and a counseling office each run different tests, need different approvals, and follow different paperwork steps.',
        analogy: 'Like running a restaurant where every order uses the same ticket-and-payment process, yet baking, grilling, and pastry stations each require distinct preparation checklists.',
      },
      beginner: {
        heading: 'What Changes From Specialty to Specialty',
        body: 'Specialties vary along four practical axes: encounter structure (short visits vs. multi-hour infusions or surgeries), diagnostic and supply complexity, frequency of prior authorization or referral rules, and clinical documentation elements required to show medical necessity.',
        keyPoints: [
          'Core RCM stages never disappear—specialty workflows simply deepen specific checkpoints.',
          'Always verify actual payer contracts and official guidelines rather than relying on rules copied from another specialty.',
        ],
      },
      intermediate: {
        heading: 'Mapping Specialty Friction Points Early',
        body: 'High-cost imaging, invasive procedures, implanted devices, repeated therapy sessions, and ongoing drug regimens shift financial risk forward into pre-service clearance and charge capture. High-volume primary care faces tighter throughput demands and preventive-versus-problem visit distinctions.',
        keyPoints: [
          'Intake checklists, EHR templates, and claim scrub edits must match each specialty’s real service mix.',
          'Specialty coding teams typically collaborate closely with clinicians and CDI/HIM staff to prevent documentation gaps.',
        ],
      },
      professional: {
        heading: 'Operating Multi-Specialty Revenue Cycle Teams',
        body: 'Multi-specialty groups organize work queues, SOPs, and QA audits by service line so staff develop deep familiarity with recurring edit triggers, payer medical policies, and referral dependencies without forcing one rigid script onto every department.',
        operationalFocus: [
          'Maintain distinct pre-service authorization matrices by specialty and payer family.',
          'Track denial root causes per specialty so training and EHR template fixes hit actual friction points.',
        ],
      },
      expert: {
        heading: 'Strategic Governance & Jurisdiction Boundaries',
        body: 'Leadership balances specialization (higher accuracy and lower rework) against cross-training resilience (staff coverage during peaks or turnover). Outside the US, specialty payment models vary dramatically across national health systems, DRG-style case payments, and private insurers.',
        strategicConsiderations: [
          'Never embed unverified payer policies or stale fee schedules inside generic specialty SOPs.',
          'Keep code selection strictly tied to current official licensed manuals and clinician-authored records.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-136-1',
        title: 'Universal RCM Core vs. Specialty Variation',
        subtitle: 'Comparing workflow drivers across five clinical disciplines',
        blocks: [
          {
            type: 'paragraph',
            text: 'No specialty bypasses patient registration, coverage verification, clinical documentation, coding review, claim submission, or payment reconciliation. What changes is where operational complexity concentrates.',
          },
          { type: 'diagram', diagramId: 'diag-136-specialty' },
          { type: 'comparison-table', tableId: 'tbl-136-specialties' },
          { type: 'glossary-ref', termIds: ['term-specialty-billing', 'term-specialty-authorization', 'term-service-documentation', 'term-prior-auth', 'term-charge-capture'] },
        ],
      },
      {
        id: 'sec-136-2',
        title: 'Avoiding Copy-Paste Specialty Assumptions',
        blocks: [
          {
            type: 'warning-compliance',
            title: 'No Invented Codes or Borrowed Rules',
            body: 'Specialty lessons focus strictly on workflows, roles, documentation concepts, and risk controls. Specific code numbers, modifiers, coverage rules, and reimbursement rates must always be verified in current official licensed sources and payer policies.',
          },
          { type: 'worked-example', exampleId: 'ex-136-multispecialty' },
          {
            type: 'key-takeaways',
            items: [
              'All specialties share the universal RCM lifecycle while concentrating risk in different stages.',
              'Authorization frequency, diagnostic/supply capture, and documentation detail are the primary differentiators.',
              'US commercial and government payer workflows serve as the primary context; global models vary widely.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-136-multispecialty',
        title: 'Three Encounters, One Clinic Building, Three Different Billing Focus Areas',
        scenarioLabel: 'Illustrative Example — Oakview Multi-Specialty Center (US)',
        context: 'A fictional clinic hosts Primary Care, Cardiology, and Orthopedics under one roof.',
        steps: [
          { label: 'Primary Care', detail: 'High-volume annual wellness visit where a patient also raises a new knee symptom; team confirms clear documentation separating preventive versus problem-oriented evaluation.' },
          { label: 'Cardiology', detail: 'Diagnostic stress test scheduled after a clinic consult; team confirms payer authorization, technician/equipment logs, and timely signed physician interpretation.' },
          { label: 'Orthopedics', detail: 'Post-injury visit with imaging and a planned outpatient procedure; team verifies injury cause/accident status, coverage type, and implant/supply tracking.' },
        ],
        outcome: 'Using one generic checklist misses critical downstream dependencies in each specialty, whereas tailored specialty checklists keep claims complete on the first pass.',
        educationalNote: 'Fictional workflow illustration only—zero real PHI, CPT codes, or payer rules.',
      },
    ],
    tables: [
      {
        id: 'tbl-136-specialties',
        caption: 'Conceptual Comparison of Specialty Billing Drivers',
        headers: ['Specialty', 'Typical Encounter Profile', 'Primary Documentation Focus', 'Common RCM Watch Area'],
        rows: [
          ['Primary Care', 'High-volume office & preventive visits', 'Problem vs. preventive scope, care coordination', 'Throughput, eligibility, separate visit expectations'],
          ['Cardiology', 'Consults, diagnostics, procedures', 'Indication, test findings, signed interpretation', 'Diagnostic authorization & split test components'],
          ['Orthopedics', 'Injuries, imaging, surgeries, rehab', 'Laterality, mechanism of injury, procedure notes', 'Third-party liability checks, post-op coordination'],
          ['Behavioral Health', 'Recurring time-based & team sessions', 'Treatment plan, session duration, modality', 'Plan carve-outs, visit limits, privacy rules'],
          ['Oncology', 'Multi-visit regimens, infusions, drugs', 'Staging/diagnosis link, drug/dose logs, waste', 'High-cost authorization & supply reconciliation'],
        ],
        footnote: 'General conceptual overview only; actual billing rules vary by payer contract, setting, and jurisdiction.',
      },
    ],
    diagrams: [
      {
        id: 'diag-136-specialty',
        kind: 'specialty-workflow-comparison',
        title: 'Specialty Billing Workflow Comparison Across Five Clinical Areas',
        description: 'Visual comparison linking Primary Care, Cardiology, Orthopedics, Behavioral Health, and Oncology to shared core RCM stages.',
        caption: 'Conceptual overview illustrating how distinct specialty inputs converge into standard compliant claim and reconciliation workflows.',
        accessibleSummary: 'Five specialty lanes—Primary Care, Cardiology, Orthopedics, Behavioral Health, and Oncology—highlight unique intake, documentation, and authorization drivers before feeding shared RCM controls: Documentation Integrity, Verified Coding, Clean Claims, and Payment Reconciliation.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-specialty-billing', 'term-specialty-authorization', 'term-service-documentation', 'term-prior-auth', 'term-charge-capture'],
    terminologyHighlights: [
      { abbr: 'RCM', term: 'Specialty Billing', glossaryId: 'term-specialty-billing', note: 'Adapting core RCM controls to distinct clinical disciplines.' },
    ],
    relatedLessons: ['ule-137', 'ule-138', 'ule-139', 'ule-140', 'ule-141'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-136-1', front: 'Do specialty clinics skip core RCM steps like eligibility or reconciliation?', back: 'No—every specialty uses the universal RCM lifecycle while deepening specific checkpoints.', category: 'Foundations' },
      { id: 'fc-136-2', front: 'Why can’t one generic intake checklist serve Cardiology and Behavioral Health equally well?', back: 'Their authorization triggers, privacy limits, session structures, and diagnostic documentation needs differ markedly.', category: 'Workflow' },
      { id: 'fc-136-3', front: 'Where must specific specialty code numbers and coverage rules always be verified?', back: 'In current official licensed coding manuals and active payer policy documents.', category: 'Compliance' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-136-1',
        prompt: 'Which approach works best when managing revenue cycle operations across a multi-specialty medical group?',
        options: [
          'Keep shared core RCM controls while tailoring intake, authorization, documentation, and QA checklists to each specialty',
          'Force every specialty onto a single unchangeable primary-care checklist',
          'Copy payer authorization rules from Cardiology straight into Behavioral Health',
          'Skip reconciliation for high-volume outpatient visits',
        ],
        correctIndex: 0,
        explanation: 'Shared governance plus specialty-tailored checkpoints prevents avoidable missing-info holds and denials.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_MANUALS, CIT_ACADEMY_B10],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Educational synthesis using fictional examples. Official CMS manuals pending CMS human verification.',
    governance: GOV_BATCH10_MD32,
  },

  // 2. ule-137
  {
    lessonId: 'ule-137',
    slug: 'primary-care-internal-medicine-preventive-billing',
    title: 'Primary Care, Internal Medicine and Preventive Visit Billing',
    summary:
      'Covers the operational realities of high-volume primary care and internal medicine billing, including preventive versus problem-oriented visits, chronic care coordination, in-office point-of-care tests, and clear patient expectation setting.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-32',
      domainSlug: 'specialties-and-specialty-billing',
      domainTitle: 'Specialties and Specialty-Specific Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-32-a',
      topicId: 'top-32-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 15,
    oneLineDefinition:
      'Primary care billing balances high daily encounter volume with accurate separation between preventive wellness services, acute or chronic problem management, and in-office ancillary tests—supported by clear clinician documentation and transparent patient communication.',
    learningObjectives: [
      'Distinguish the billing intent of preventive wellness visits from problem-oriented evaluation visits.',
      'Identify why patients often misunderstand surprise cost-sharing when extra issues are addressed during wellness visits.',
      'Recognize charge-capture checkpoints for vaccines, point-of-care screenings, and longitudinal care coordination.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Specialty Medical Billing (ule-136).',
    whatComesNext: 'Continue to Cardiology Billing and Diagnostic Procedure Workflows (ule-138).',
    prerequisites: ['ule-136'],
    previousLessonId: 'ule-136',
    nextLessonId: 'ule-138',
    explanations: {
      simple: {
        heading: 'Checkup Visits vs. Fixing a New Problem',
        body: 'A routine checkup focuses on staying healthy, while a problem visit investigates symptoms like a persistent cough or high blood pressure. When both happen in the same appointment, insurance plans may handle patient costs differently for each part.',
        analogy: 'Like bringing a car in for a free scheduled inspection and also asking the mechanic to repair a flat tire on the same day.',
      },
      beginner: {
        heading: 'Preventive vs. Problem-Oriented Workflows',
        body: 'Primary care and internal medicine clinics manage huge daily patient volumes, meaning small front-desk errors multiply quickly. Teams check whether a scheduled visit is preventive, follow-up, or acute, verify plan benefits, and remind clinicians to document distinct services clearly.',
        keyPoints: [
          'Preventive benefit coverage depends heavily on plan design and patient eligibility—never promise "zero cost" verbally before checking benefits.',
          'Point-of-care tests and vaccines require accurate lot, site, quantity, and consent/order documentation.',
        ],
      },
      intermediate: {
        heading: 'Longitudinal & Chronic Care Management Expectations',
        body: 'Internal medicine practices frequently coordinate complex chronic conditions across visits, labs, and specialists. Payers that recognize care-management services typically require documented patient consent, care plans, role tracking, and non-overlapping time or activity logs.',
        keyPoints: [
          'Always verify current payer criteria before launching chronic-care or transitional-care billing programs.',
          'Separate preventive findings from separate diagnostic evaluation in the clinical note—never manufacture dual billing solely for revenue.',
        ],
      },
      professional: {
        heading: 'Managing High-Volume Front-End Quality',
        body: 'In high-throughput primary care, the highest ROI comes from tight scheduling reason codes, automated eligibility verification before check-in, clean vaccine inventory reconciliation, and consistent front-desk scripts explaining potential cost-sharing.',
        operationalFocus: [
          'Track patient billing inquiries triggered by preventive-plus-problem visits to refine intake scripts.',
          'Reconcile daily appointment schedules against signed notes and captured charges to catch missed office procedures.',
        ],
      },
      expert: {
        heading: 'Value-Based Alignment & Primary Care Economics',
        body: 'Primary care increasingly intersects with quality reporting, preventive-gap closure, and risk-adjusted documentation programs. Ethical governance insists that diagnosis specificity reflects genuine clinical care—never inflated severity for payment optimization.',
        strategicConsiderations: [
          'Coordinate quality-measure capture with routine charting without burdening clinicians with duplicate clicks.',
          'Verify national preventive coverage mandates independently outside the United States.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-137-1',
        title: 'Comparing Primary Care Visit Categories',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-137-visit-types' },
          {
            type: 'professional-note',
            title: 'Preventing Patient Billing Surprises',
            body: 'A common source of patient complaints occurs when a patient books an "annual physical" assuming everything discussed will be free, then receives a balance after addressing an active medical problem. Clear, empathetic pre-visit disclosure reduces disputes dramatically without discouraging necessary care.',
          },
          { type: 'glossary-ref', termIds: ['term-primary-care-billing', 'term-service-documentation', 'term-clinical-documentation', 'term-charge-entry'] },
        ],
      },
      {
        id: 'sec-137-2',
        title: 'Daily Primary Care Reconciliation Controls',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Documentation must transparently distinguish preventive guidance from separate problem evaluation.',
              'Vaccines and in-office rapid tests require product/lot tracking and daily inventory reconciliation.',
              'High-volume clinics benefit most from accurate scheduling, pre-visit eligibility, and clear patient expectations.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-137-visit-types',
        caption: 'Primary Care & Internal Medicine Encounter Types (Conceptual)',
        headers: ['Visit Category', 'Clinical Intent', 'Documentation Focus', 'Typical Patient Communication'],
        rows: [
          ['Preventive / Wellness', 'Routine screening & health maintenance', 'Age-appropriate screening, counseling, risk review', 'Verify plan preventive limits; extra problems may carry cost-share'],
          ['Acute / Sick Visit', 'Evaluate new symptom or illness', 'History, exam, decision-making, treatment plan', 'Explain standard copay/deductible expectations'],
          ['Chronic Follow-Up', 'Monitor ongoing condition(s)', 'Control status, medication review, ordered labs', 'Confirm specialist/lab network preferences'],
          ['Care Coordination', 'Structured between-visit management', 'Consent, care plan, staff roles, activity log', 'Clarify program enrollment and potential recurring cost-share'],
        ],
        footnote: 'Conceptual comparison only; exact payer benefit designs, codes, and rules vary by plan and jurisdiction.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-primary-care-billing', 'term-service-documentation', 'term-clinical-documentation', 'term-charge-entry'],
    terminologyHighlights: [
      { abbr: 'PCP', term: 'Primary Care Billing', glossaryId: 'term-primary-care-billing', note: 'High-volume preventive, acute, and chronic care workflows.' },
    ],
    relatedLessons: ['ule-136', 'ule-138', 'ule-143'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-137-1', front: 'Why should clinics avoid promising "zero out-of-pocket cost" before checking benefits?', back: 'Preventive coverage depends on plan rules, eligibility timing, and whether separate medical problems are addressed.', category: 'Patient Access' },
      { id: 'fc-137-2', front: 'What operational check catches missed office tests or vaccines in a busy primary care clinic?', back: 'Daily reconciliation between scheduled encounters, signed notes, supply/vaccine logs, and captured charges.', category: 'Charge Capture' },
      { id: 'fc-137-3', front: 'What is required when documenting chronic care coordination programs?', back: 'Accurate payer-compliant consent, care plan, role attribution, and non-overlapping activity records.', category: 'Documentation' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-137-1',
        prompt: 'A patient schedules an annual wellness visit and asks the clinician to evaluate a new, unrelated painful rash during the same appointment. What is the most compliant and patient-friendly workflow?',
        options: [
          'Document both services distinctly if truly performed, follow official coding/payer rules, and explain clearly that non-preventive evaluation may involve cost-sharing',
          'Promise the patient everything will always be completely free under all insurance plans',
          'Omit the rash from the medical record so billing stays simpler',
          'Fabricate a separate fake appointment date to avoid editing claims',
        ],
        correctIndex: 0,
        explanation: 'Accurate, distinct clinical documentation paired with transparent patient communication preserves compliance and trust.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_CODING, CIT_ACADEMY_B10],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Conceptual education only; verify specific preventive benefit rules and codes with current payer policies.',
    governance: GOV_BATCH10_MD32,
  },

  // 3. ule-138
  {
    lessonId: 'ule-138',
    slug: 'cardiology-billing-and-diagnostic-workflows',
    title: 'Cardiology Billing and Diagnostic Procedure Workflows',
    summary:
      'Introduces cardiology revenue cycle workflows spanning office consultations, non-invasive diagnostics, equipment/interpretation components, interventional procedures, device follow-up, and high-scrutiny prior authorizations.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-32',
      domainSlug: 'specialties-and-specialty-billing',
      domainTitle: 'Specialties and Specialty-Specific Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-32-a',
      topicId: 'top-32-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Cardiology billing coordinates clinical evaluation with diagnostic testing, technical versus professional interpretation ownership, frequent payer authorization checks, and multi-setting procedural care.',
    learningObjectives: [
      'Identify the major workflow categories inside cardiology practices (office, diagnostic testing, monitoring, and hospital procedures).',
      'Explain conceptually why equipment ownership and physician interpretation must be tracked separately when care spans clinic and hospital settings.',
      'List recurring documentation and authorization checkpoints that prevent cardiology claim denials.',
    ],
    whatYouShouldStudyFirst: 'Review Primary Care, Internal Medicine and Preventive Visit Billing (ule-137).',
    whatComesNext: 'Continue to Orthopedic, Musculoskeletal and Injury-Related Billing (ule-139).',
    prerequisites: ['ule-137'],
    previousLessonId: 'ule-137',
    nextLessonId: 'ule-139',
    explanations: {
      simple: {
        heading: 'Heart Care Combines Visits, Tests, and Hospital Procedures',
        body: 'A heart doctor might talk with a patient in the clinic, run a heart-rhythm test in the testing room, and later perform a procedure at a hospital. Billing teams track who owns the test machine, who reads the test result, and whether insurance approved it first.',
        analogy: 'Like separating the cost of renting a photo studio and camera from the photographer’s fee for reviewing and delivering the finished pictures.',
      },
      beginner: {
        heading: 'Why Diagnostic Cardiology Needs Extra Checkpoints',
        body: 'Cardiology tests—such as ECGs, echocardiograms, stress tests, and wearable heart monitors—generate both technical activity (running the machine and staff time) and professional activity (physician interpretation and signed report). Knowing where each happened prevents double-billing or missed charges.',
        keyPoints: [
          'Always verify signed interpretation reports before releasing diagnostic claims.',
          'Check whether payer prior authorization applies to advanced cardiac imaging or stress testing before scheduling.',
        ],
      },
      intermediate: {
        heading: 'Clinic vs. Hospital-Based Cardiology Operations',
        body: 'Many cardiologists practice in both office clinics and affiliated hospitals or catheterization labs. Hospital-performed procedures split into facility charges (hospital resources, nursing, room, supplies) and physician professional charges—requiring clean schedule syncing between the two organizations.',
        keyPoints: [
          'Remote monitoring and implanted-device checks operate on recurring tracking schedules; confirm active enrollment, transmission logs, and clinician review notes.',
          'Do not submit diagnostic claims purely because a test was ordered; confirm completion and documented medical indication.',
        ],
      },
      professional: {
        heading: 'Preventing Component & Authorization Denials',
        body: 'Cardiology revenue integrity teams monitor three frequent leakages: unbilled hospital consults/procedures when physicians forget charge handoffs, split-component errors between owned equipment vs. hospital-owned machines, and missing pre-service approvals on advanced imaging.',
        operationalFocus: [
          'Reconcile diagnostic machine logs against ordered encounters and finalized signed reports daily.',
          'Confirm referring-provider orders and clinical indication language match payer medical-necessity criteria before testing.',
        ],
      },
      expert: {
        heading: 'Governance Across Diagnostic & Interventional Lines',
        body: 'Because cardiology includes high-cost imaging, devices, and interventional procedures, payers routinely apply utilization-management programs and post-payment audits. Documentation integrity programs focus on clear indication, supervision, report completeness, and device/implant traceability.',
        strategicConsiderations: [
          'Keep supervision and reporting workflows documented accurately for clinic-based diagnostic testing.',
          'Verify all specific cardiology code bundling and component rules against current licensed manuals.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-138-1',
        title: 'Cardiology Service & Component Ownership',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-138-cardio' },
          { type: 'worked-example', exampleId: 'ex-138-echo' },
          { type: 'glossary-ref', termIds: ['term-cardiology-billing', 'term-specialty-authorization', 'term-service-documentation', 'term-diagnostic-imaging'] },
        ],
      },
      {
        id: 'sec-138-2',
        title: 'Key Operational Safeguards',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Verify technical (equipment/staff) vs. professional (interpretation) ownership before billing diagnostic tests.',
              'Hold diagnostic claims until the signed clinical report confirms completion and findings.',
              'Track hospital-based cardiology encounters separately so physician charges are not lost.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-138-echo',
        title: 'Tracing One Echocardiogram Performed in a Hospital Outpatient Wing',
        scenarioLabel: 'Illustrative Example — Crestview Heart Associates & General Hospital (US)',
        context: 'A fictional cardiologist orders an echocardiogram performed with hospital equipment and read by the cardiologist.',
        steps: [
          { label: 'Pre-Service', detail: 'Access team confirms active insurance, medical indication on the order, and payer authorization status.' },
          { label: 'Hospital Testing', detail: 'Hospital sonographer runs the test on hospital-owned equipment → hospital prepares facility/technical claim.' },
          { label: 'Physician Read', detail: 'Cardiologist reviews images and signs the interpretation report → physician group prepares professional interpretation claim only.' },
        ],
        outcome: 'Clear ownership tracking prevents the clinic from accidentally billing for hospital-owned equipment—avoiding duplicate-component denials and compliance risk.',
        educationalNote: 'Fictional workflow example only; zero real modifiers, codes, or payer reimbursement rates.',
      },
    ],
    tables: [
      {
        id: 'tbl-138-cardio',
        caption: 'Cardiology Workflow Categories & Core Dependencies',
        headers: ['Service Line', 'Equipment / Setting', 'Key Documentation Element', 'Primary Risk Control'],
        rows: [
          ['Clinic Consult / Follow-Up', 'Outpatient office', 'Symptoms, exam, risk review, treatment plan', 'Clear referral & visit-type tracking'],
          ['In-Office Diagnostics', 'Clinic-owned device', 'Signed order, indication, completed report', 'Verify supervision & complete report before release'],
          ['Hospital Diagnostics', 'Hospital-owned device', 'Separate hospital log + signed physician read', 'Bill only the component actually performed/owned'],
          ['Interventional Procedures', 'Hospital / cath lab', 'Operative/procedure note, supplies, indication', 'Sync hospital schedule with physician charge queue'],
          ['Wearable / Remote Monitors', 'Home + clinic review', 'Enrollment consent, data log, clinician review', 'Track start/stop dates & recurring cycle rules'],
        ],
        footnote: 'Conceptual framework only; verify exact component, supervision, and billing requirements in current official manuals.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-cardiology-billing', 'term-specialty-authorization', 'term-service-documentation', 'term-diagnostic-imaging'],
    terminologyHighlights: [
      { abbr: 'Cardio', term: 'Cardiology Billing', glossaryId: 'term-cardiology-billing', note: 'Office, diagnostic, remote-monitoring, and procedural workflows.' },
    ],
    relatedLessons: ['ule-136', 'ule-144', 'ule-155'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-138-1', front: 'What is the difference between a technical component and a professional component in diagnostic cardiology?', back: 'Technical covers equipment, room, and testing staff; professional covers the physician’s interpretation and signed report.', category: 'Components' },
      { id: 'fc-138-2', front: 'Should a clinic bill a diagnostic test right after the order is placed?', back: 'No—confirm the test actually occurred and the finalized signed report exists.', category: 'Compliance' },
      { id: 'fc-138-3', front: 'Why do cardiology groups reconcile hospital procedure schedules regularly?', back: 'To prevent missed physician charges when services occur outside the clinic’s own EHR schedule.', category: 'Charge Capture' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-138-1',
        prompt: 'A cardiologist interprets a stress test performed in a hospital using hospital-owned machines and hospital technicians. Which component belongs to the cardiologist’s practice?',
        options: [
          'The professional interpretation component only, supported by a signed report',
          'Both the hospital equipment fee and the physician interpretation fee',
          'The hospital room and technician fee only',
          'Neither—hospital tests never generate physician interpretation records',
        ],
        correctIndex: 0,
        explanation: 'Each entity should bill only for the documented component/resources it actually provided and owns.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_CODING, CIT_ACADEMY_B10],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Conceptual education only; zero invented CPT codes, modifiers, or payer authorization rules.',
    governance: GOV_BATCH10_MD32,
  },

  // 4. ule-139
  {
    lessonId: 'ule-139',
    slug: 'orthopedic-musculoskeletal-injury-billing',
    title: 'Orthopedic, Musculoskeletal and Injury-Related Billing',
    summary:
      'Explores orthopedic and musculoskeletal RCM workflows, including injury-cause screening, laterality documentation, imaging/casting/DME coordination, third-party liability checks, and surgical post-operative tracking.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-32',
      domainSlug: 'specialties-and-specialty-billing',
      domainTitle: 'Specialties and Specialty-Specific Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-32-a',
      topicId: 'top-32-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Orthopedic billing connects accurate injury and anatomy documentation (especially laterality and cause) with durable medical equipment, imaging, surgical scheduling, and primary-versus-third-party payer verification.',
    learningObjectives: [
      'Explain why mechanism of injury and accident screening are critical at orthopedic intake.',
      'Identify documentation essentials such as exact body site, laterality (left/right/bilateral), and acute versus follow-up status.',
      'Describe how braces, imaging, injections, surgeries, and physical therapy handoffs interact operationally.',
    ],
    whatYouShouldStudyFirst: 'Review Cardiology Billing and Diagnostic Procedure Workflows (ule-138).',
    whatComesNext: 'Continue to Behavioral Health, Mental Health and Time-Sensitive Coverage Concepts (ule-140).',
    prerequisites: ['ule-138'],
    previousLessonId: 'ule-138',
    nextLessonId: 'ule-140',
    explanations: {
      simple: {
        heading: 'Exact Side, How It Happened, and Who Pays',
        body: 'When someone hurts a knee or shoulder, billing teams need three clear answers: which exact side was treated (left or right), how the injury happened (at home, at work, or in a car crash), and what braces, scans, or surgeries were performed.',
        analogy: 'Like repairing a car bumper—you need to record front vs. rear, what caused the dent, and whether regular insurance or another party covers it.',
      },
      beginner: {
        heading: 'Why Cause of Injury Matters Immediately',
        body: 'If an injury happened at work or in a motor-vehicle accident, workers’ compensation or auto coverage—not standard health insurance—may be primary. Catching that at check-in avoids months of wrong-payer denials and rework.',
        keyPoints: [
          'Always verify exact anatomic site and laterality (left, right, bilateral) inside the clinical note.',
          'Track clinic-supplied braces, boots, crutches, or casting supplies with delivery/fitting documentation.',
        ],
      },
      intermediate: {
        heading: 'Surgery, Follow-Up & Bundled Care Windows',
        body: 'Many orthopedic repairs involve follow-up care windows after surgery (often called global surgical periods conceptually in the US). Billing teams must distinguish routine post-operative recovery visits from genuinely separate problems or unrelated injuries—guided strictly by clinician records and official coding rules.',
        keyPoints: [
          'Coordinate pre-surgery clearances, authorization for procedures and implants, and post-op therapy referrals early.',
          'Verify whether DME/orthotics require separate supplier enrollment or specific payer authorization.',
        ],
      },
      professional: {
        heading: 'Coordinating Multi-Party Orthopedic Care',
        body: 'Orthopedic clinics bridge clinic visits, in-house X-ray, external MRI centers, ASCs or hospitals, DME closets, and physical therapy clinics. Missing accident flags, incomplete implant logs, or unsigned DME delivery slips account for substantial avoidable rework.',
        operationalFocus: [
          'Build mandatory accident/work-injury screening prompts into intake workflows.',
          'Reconcile physical DME shelf inventory against documented patient delivery records monthly.',
        ],
      },
      expert: {
        heading: 'Risk Management in Musculoskeletal Episodes',
        body: 'In both fee-for-service and emerging episode/bundled payment designs, orthopedic financial integrity hinges on accurate episode attribution, transparent implant/supply cost tracking, and rigorous payer-order-of-benefits verification.',
        strategicConsiderations: [
          'Never offer legal advice regarding accident fault or insurance claims—route complex liability disputes to qualified specialists.',
          'Remember that workers’ comp and auto rules vary dramatically by US state and by country.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-139-1',
        title: 'Orthopedic Intake & Revenue Checkpoints',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-139-ortho' },
          { type: 'glossary-ref', termIds: ['term-orthopedic-billing', 'term-service-documentation', 'term-specialty-authorization', 'term-prior-auth'] },
        ],
      },
      {
        id: 'sec-139-2',
        title: 'Documentation Precision & Coordination',
        blocks: [
          {
            type: 'professional-note',
            title: 'Never Guess Laterality or Injury Cause',
            body: 'If a note omits whether the left or right ankle was imaged or braced, or if accident origin is unclear, route a neutral clarification request to the authorized clinician or intake record—never assume or fabricate details during billing.',
          },
          {
            type: 'key-takeaways',
            items: [
              'Work-related and auto-accident injuries require primary-payer screening before billing standard health insurance.',
              'Exact body site and laterality (left/right/bilateral) prevent avoidable ambiguity denials.',
              'DME/braces, imaging, surgeries, and therapy referrals need linked authorization and delivery records.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-139-ortho',
        caption: 'Orthopedic Billing Components & Common Checkpoints',
        headers: ['Component', 'Required Operational Record', 'Typical Verification Focus'],
        rows: [
          ['Injury Intake', 'Date, mechanism, work/auto flag', 'Screen workers’ comp / auto / standard health order'],
          ['Clinical Note', 'Site, laterality, acute vs. subsequent', 'Confirm complete specificity before coding'],
          ['In-Office Imaging', 'Order, indication, image, signed report', 'Verify equipment ownership & medical necessity'],
          ['DME / Orthotics', 'Prescription, fitting, signed receipt', 'Confirm supplier enrollment & plan DME benefit'],
          ['Surgery & Post-Op', 'Auth, op note, implant log, follow-up flag', 'Separate routine post-op care from unrelated visits'],
        ],
        footnote: 'Conceptual reference only; exact DME, workers’ comp, and surgical-package rules vary by state, payer, and country.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-orthopedic-billing', 'term-service-documentation', 'term-specialty-authorization', 'term-prior-auth'],
    terminologyHighlights: [
      { abbr: 'Ortho', term: 'Orthopedic Billing', glossaryId: 'term-orthopedic-billing', note: 'Injury screening, laterality, DME, and surgical coordination.' },
    ],
    relatedLessons: ['ule-136', 'ule-156', 'ule-158'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-139-1', front: 'Why screen every orthopedic injury for workplace or auto-accident origin at intake?', back: 'Because workers’ compensation or auto coverage may be primary instead of standard commercial health insurance.', category: 'Intake' },
      { id: 'fc-139-2', front: 'What does "laterality" mean in orthopedic documentation?', back: 'Specifying the exact side involved—left, right, or bilateral—rather than leaving the side vague.', category: 'Documentation' },
      { id: 'fc-139-3', front: 'What records support clinic-dispensed orthopedic braces or boots?', back: 'Valid order, fitting/medical-need note, product details, and patient delivery acknowledgement.', category: 'DME' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-139-1',
        prompt: 'An orthopedic intake coordinator notices a new shoulder injury occurred while lifting heavy boxes at the patient’s workplace. What should happen next?',
        options: [
          'Verify workers’ compensation/employer-claim details before assuming standard health insurance is primary',
          'Bill standard health insurance automatically and ignore workplace origin',
          'Provide legal advice promising a settlement outcome',
          'Erase the workplace mention from the intake form',
        ],
        correctIndex: 0,
        explanation: 'Work-related injuries require verifying workers’ compensation applicability according to state and payer rules.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_CODING, CIT_ACADEMY_B10],
    jurisdiction: 'United States (Primary Context; State & Global Variation Noted)',
    payerApplicability: ['All Payers', 'Workers Compensation', 'Auto / MVA'],
    unverifiedSampleNotice: 'Conceptual education only; verify state-specific workers’ comp, DME, and coding rules independently.',
    governance: GOV_BATCH10_MD32,
  },

  // 5. ule-140
  {
    lessonId: 'ule-140',
    slug: 'behavioral-health-mental-health-billing',
    title: 'Behavioral Health, Mental Health and Time-Sensitive Coverage Concepts',
    summary:
      'Explains behavioral health revenue cycle essentials including carved-out benefit administrators, session-limit tracking, documentation of time/modality/treatment plans, heightened privacy care, and telehealth-linked rules.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-32',
      domainSlug: 'specialties-and-specialty-billing',
      domainTitle: 'Specialties and Specialty-Specific Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-32-a',
      topicId: 'top-32-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Behavioral health billing relies on verifying whether mental health benefits are managed by a separate administrator, tracking authorized session limits and modalities, documenting session time accurately, and honoring strict privacy boundaries.',
    learningObjectives: [
      'Explain what a behavioral health "carve-out" benefit administrator is and why checking medical benefits alone can mislead intake teams.',
      'Identify key operational documentation items such as session start/stop or duration, modality, treatment plan, and progress.',
      'Recognize heightened privacy sensitivities protecting mental health and substance-use records.',
    ],
    whatYouShouldStudyFirst: 'Review Orthopedic, Musculoskeletal and Injury-Related Billing (ule-139).',
    whatComesNext: 'Continue to Oncology, Infusion and Complex Care Billing Workflows (ule-141).',
    prerequisites: ['ule-139'],
    previousLessonId: 'ule-139',
    nextLessonId: 'ule-141',
    explanations: {
      simple: {
        heading: 'Checking the Right Card and Protecting Extra Privacy',
        body: 'Sometimes a health insurance plan hands mental health coverage to a separate partner company. Billing teams check which company manages therapy visits, track how many visits are approved, record how long the visit lasted, and guard sensitive notes with extra care.',
        analogy: 'Like having one ticket book for museum entry and a separate pass inside for the special exhibit—you must check both before walking in.',
      },
      beginner: {
        heading: 'Behavioral Health Intake Essentials',
        body: 'Unlike a single urgent visit, mental health care commonly involves recurring weekly or biweekly sessions, group therapy, psychological testing, or virtual counseling. Verifying behavioral-health network status, benefit carve-outs, and visit limits before the first session prevents surprise bills.',
        keyPoints: [
          'Always verify if the payer uses a separate Behavioral Health Organization (BHO) / carve-out administrator.',
          'Check session modality (individual, family, group, in-person, or telehealth) because plan rules vary.',
        ],
      },
      intermediate: {
        heading: 'Time, Treatment Plans & Privacy Controls',
        body: 'Documentation integrity in behavioral health balances billing necessity (date, duration/start-stop times, modality, active diagnosis link, progress toward goals) with privacy minimization—never attaching sensitive psychotherapy process notes where standard summary records suffice.',
        keyPoints: [
          'In the US, substance-use-disorder records may carry additional federal/state confidentiality protections beyond baseline HIPAA rules.',
          'Telehealth coverage rules for behavioral health are policy-sensitive and can shift over time—always check current payer notices.',
        ],
      },
      professional: {
        heading: 'Managing Recurring Authorization & Visit-Count Risks',
        body: 'Frequent behavioral health denials stem from submitting claims to the medical insurer instead of the carved-out behavioral administrator, exhausting authorized visit counts silently, missing clinician license/credential alignment, or omitting session time records.',
        operationalFocus: [
          'Build automated alerts when remaining authorized sessions approach zero.',
          'Restrict role-based access in EHR/PM so billing teams see only minimum necessary information for claims and appeals.',
        ],
      },
      expert: {
        heading: 'Parity Awareness & Global Privacy Variation',
        body: 'Mental health benefit parity laws and specialized confidentiality frameworks evolve continuously in the US and differ substantially internationally. Governance programs should verify active regulatory obligations with qualified legal/compliance counsel rather than relying on informal billing lore.',
        strategicConsiderations: [
          'Label all telehealth and parity-linked behavioral coverage statements as policy-sensitive / time-sensitive.',
          'Verify specific provider credentialing eligibility across state/national licensure borders for virtual sessions.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-140-1',
        title: 'Behavioral Health RCM Differentiators',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-140-bh' },
          {
            type: 'warning-compliance',
            title: 'Heightened Privacy & Time-Sensitive Policy Notice',
            body: 'Behavioral health and substance-use records carry strict privacy expectations—share only the minimum necessary information permitted by law and authorization. Telehealth and coverage-parity rules are policy-sensitive and change over time; verify current official guidance before operationalizing.',
          },
          { type: 'glossary-ref', termIds: ['term-behavioral-health-billing', 'term-specialty-authorization', 'term-service-documentation', 'term-telehealth'] },
        ],
      },
      {
        id: 'sec-140-2',
        title: 'Preventing Carve-Out & Visit-Limit Denials',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Confirm whether a separate behavioral health administrator ("carve-out") manages claims and authorizations.',
              'Track session count, authorized date range, modality, and duration accurately.',
              'Maintain strict role-based privacy controls and minimum-necessary disclosure for sensitive behavioral records.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-140-bh',
        caption: 'Key Behavioral Health Billing Checkpoints',
        headers: ['Checkpoint', 'What Staff Verify', 'Why It Matters'],
        rows: [
          ['Benefit Administrator', 'Medical plan vs. carved-out behavioral plan', 'Wrong payer routing causes avoidable non-coverage denials'],
          ['Session Tracking', 'Remaining visits & auth expiration date', 'Prevents unapproved recurring sessions'],
          ['Duration & Modality', 'Individual/group/family, in-person/virtual, time', 'Supports accurate service selection & medical necessity'],
          ['Privacy Boundary', 'Minimum necessary summary vs. restricted notes', 'Protects patient confidentiality & legal compliance'],
          ['Provider Licensure', 'Credentialed role & location for virtual care', 'Many payers require state-matched licensure & enrollment'],
        ],
        footnote: 'Educational overview only—not legal advice. Privacy and telehealth policies are time-sensitive and vary by jurisdiction.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-behavioral-health-billing', 'term-specialty-authorization', 'term-service-documentation', 'term-telehealth'],
    terminologyHighlights: [
      { abbr: 'BH', term: 'Behavioral Health Billing', glossaryId: 'term-behavioral-health-billing', note: 'Carve-outs, time tracking, visit limits, and strict privacy.' },
    ],
    relatedLessons: ['ule-136', 'ule-152', 'ule-153'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-140-1', front: 'What is a behavioral health "carve-out"?', back: 'A benefit arrangement where mental health/substance-use claims and authorizations are managed by a separate administrator from the main medical insurer.', category: 'Benefits' },
      { id: 'fc-140-2', front: 'Should billing staff attach private psychotherapy process notes automatically to routine claims?', back: 'No—share only the minimum necessary documentation permitted by applicable privacy rules and payer requirements.', category: 'Privacy' },
      { id: 'fc-140-3', front: 'Why should virtual behavioral health rules be treated as time-sensitive?', back: 'Telehealth flexibilities, licensure policies, and payer coverage requirements can change periodically.', category: 'Policy' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-140-1',
        prompt: 'What is the safest way to verify benefits for a new outpatient therapy patient before the first session?',
        options: [
          'Check active eligibility, verify whether behavioral health is carved out to a separate administrator, confirm provider network status, and check visit-limit/authorization rules',
          'Assume every medical plan handles mental health internally with unlimited visits',
          'Wait until ten sessions occur before checking insurance status',
          'Request full sensitive psychotherapy process notes for front-desk scanning',
        ],
        correctIndex: 0,
        explanation: 'Confirming carve-out routing, licensure/network status, and limits before care starts protects both patients and clinics.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_MANUALS, CIT_ACADEMY_B10],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Time-sensitive policy notice: verify current mental health parity, privacy, and telehealth regulations officially.',
    governance: GOV_BATCH10_MD32,
  },

  // 6. ule-141
  {
    lessonId: 'ule-141',
    slug: 'oncology-infusion-complex-care-billing',
    title: 'Oncology, Infusion and Complex Care Billing Workflows',
    summary:
      'Explores the high-stakes coordination inside oncology and infusion billing—covering complex treatment regimens, prior authorization windows, drug/dose/waste logging, start/stop infusion times, and financial-navigation support.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-32',
      domainSlug: 'specialties-and-specialty-billing',
      domainTitle: 'Specialties and Specialty-Specific Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-32-a',
      topicId: 'top-32-1',
      conceptIds: [],
    },
    difficulty: 'Advanced',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'Oncology and infusion billing combines multidisciplinary care planning, high-cost medication authorization, exact infusion start/stop timing, vial/dose/discarded-waste documentation, and compassionate financial navigation.',
    learningObjectives: [
      'Identify why infusion and oncology billing carry high financial stakes per encounter.',
      'List essential operational records—authorization scope, medication lot/units, start/stop times, route, and documented waste where applicable.',
      'Explain how financial navigation helps patients understand coverage options without delaying medically urgent care.',
    ],
    whatYouShouldStudyFirst: 'Review Behavioral Health, Mental Health and Time-Sensitive Coverage Concepts (ule-140).',
    whatComesNext: 'Continue to Dental, Vision, Urgent Care and Multi-Specialty Comparisons (ule-142).',
    prerequisites: ['ule-140'],
    previousLessonId: 'ule-140',
    nextLessonId: 'ule-142',
    explanations: {
      simple: {
        heading: 'Careful Timing, Exact Medicine Logs, and Kind Support',
        body: 'Cancer care and infusion treatments often involve expensive medicines given slowly through an IV over hours. Billing teams double-check approvals before treatment, record exact start and stop times, track how much medicine was used, and help patients understand costs kindly.',
        analogy: 'Like tracking both a pharmacy recipe and a flight log—every milligram, minute, and approval matters for safety and accuracy.',
      },
      beginner: {
        heading: 'Core Building Blocks of Infusion & Oncology RCM',
        body: 'Unlike a single brief visit, one oncology cycle can span physician evaluation, lab checks, imaging, infusion-chair nursing time, high-cost drugs, and supportive medications. Every piece requires clean alignment between the medical record, pharmacy log, and authorization.',
        keyPoints: [
          'Always track start time, stop time, infusion route, and concurrent vs. sequential administration factually.',
          'Never confuse pharmacy vial size ordered with actual dose administered plus properly documented leftover waste.',
        ],
      },
      intermediate: {
        heading: 'Pre-Service Clearance & Financial Navigation',
        body: 'Because regimens change when lab results shift or patients respond differently, teams must re-verify prior authorizations whenever drug, dosage, frequency, or treatment site changes. Dedicated financial counselors help patients review coverage, out-of-pocket caps, and legitimate assistance programs.',
        keyPoints: [
          'Confirm site-of-care requirements (clinic infusion suite vs. hospital outpatient vs. home infusion) prior to start.',
          'Ensure supportive-care drugs and hydration orders carry distinct documented medical indications.',
        ],
      },
      professional: {
        heading: 'Pharmacy-to-Billing Charge Reconciliation',
        body: 'The most expensive oncology errors happen at the pharmacy-to-PM boundary: unit conversion mismatches, unbilled waste or overstated units, missing drug-identifier metadata, or expired regimen authorizations. Daily reconciliation between nursing MAR logs, pharmacy dispensing, and draft charges prevents major losses and compliance exposure.',
        operationalFocus: [
          'Cross-check MAR (Medication Administration Record) start/stop times against billed infusion duration units.',
          'Maintain strict second-person QA on high-cost drug claims prior to submission.',
        ],
      },
      expert: {
        heading: 'Clinical Trial Awareness & Compliance Safeguards',
        body: 'Oncology centers participating in clinical trials must segregate routine-care charges from sponsor-funded research services under formal coverage analysis. Ethical governance keeps billing decisions strictly subordinate to patient safety and clinical protocols.',
        strategicConsiderations: [
          'Verify all drug-waste, biosimilar, and site-of-care rules directly in current official payer policies.',
          'Never invent drug codes, unit conversions, or reimbursement amounts inside training materials.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-141-1',
        title: 'Infusion & Oncology Coordination Flow',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-141-oncology' },
          {
            type: 'warning-compliance',
            title: 'High-Cost Medication Accuracy',
            body: 'Unit mismatches on specialty drugs can cause massive overbilling or severe underpayment. Always reconcile pharmacy dispensing records, MAR administration notes, actual dose given, and documented discarded amounts against official payer unit rules.',
          },
          { type: 'glossary-ref', termIds: ['term-oncology-billing', 'term-specialty-authorization', 'term-service-documentation', 'term-charge-capture'] },
        ],
      },
      {
        id: 'sec-141-2',
        title: 'Compassionate Financial Navigation & QA',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Regimen, dose, frequency, or site changes should trigger immediate authorization re-checks.',
              'Start/stop times, administration routes, and MAR logs drive accurate infusion records.',
              'Dedicated financial navigation supports patient peace of mind during complex, costly treatment cycles.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-141-oncology',
        caption: 'Oncology & Infusion Billing Checkpoints (Conceptual)',
        headers: ['Stage', 'Primary Record', 'Critical Verification'],
        rows: [
          ['Regimen Planning', 'Treatment plan & staging', 'Confirm active authorization covers drug, dose & site'],
          ['Pre-Infusion Lab Check', 'Lab clearance order', 'Confirm lab results support proceeding safely'],
          ['Drug Preparation', 'Pharmacy dispensing log', 'Verify drug identity, vial strength & unit conversion'],
          ['Infusion Administration', 'Nursing MAR / flowsheet', 'Confirm exact start/stop times, route & documented waste'],
          ['Pre-Bill QA', 'Draft claim + MAR + auth', 'Second-review high-cost lines & segregate trial items'],
        ],
        footnote: 'Conceptual overview only; exact drug identifiers, unit rules, and waste policies vary by payer and jurisdiction.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-oncology-billing', 'term-specialty-authorization', 'term-service-documentation', 'term-charge-capture'],
    terminologyHighlights: [
      { abbr: 'Onc', term: 'Oncology Billing', glossaryId: 'term-oncology-billing', note: 'High-cost regimens, infusion timing, pharmacy logs & QA.' },
    ],
    relatedLessons: ['ule-136', 'ule-143', 'ule-149'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-141-1', front: 'What happens if an oncology patient’s drug dose or treatment site changes mid-cycle?', back: 'Teams must check whether the existing prior authorization remains valid or needs modification.', category: 'Authorization' },
      { id: 'fc-141-2', front: 'Which clinical record supplies exact infusion start/stop times and drug administration details?', back: 'The nursing Medication Administration Record (MAR) / infusion flowsheet.', category: 'Documentation' },
      { id: 'fc-141-3', front: 'Why segregate clinical-trial research charges from routine care?', back: 'To prevent double-charging insurers for services already funded by a study sponsor.', category: 'Compliance' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-141-1',
        prompt: 'Why do oncology infusion centers routinely perform daily MAR-to-charge reconciliation before transmitting claims?',
        options: [
          'To confirm drug units, documented waste, infusion start/stop times, and authorizations match accurately—preventing costly compliance and payment errors',
          'Because infusion drugs never require documentation',
          'To bypass prior authorization rules permanently',
          'To bill research-sponsor medications to standard health insurance automatically',
        ],
        correctIndex: 0,
        explanation: 'High-cost specialty drugs magnify even small unit, timing, or authorization mismatches into major revenue and compliance risks.',
        difficulty: 'Advanced',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_MANUALS, CIT_ACADEMY_B10],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Conceptual education only; zero invented drug codes, unit multipliers, or reimbursement rates.',
    governance: GOV_BATCH10_MD32,
  },

  // 7. ule-142
  {
    lessonId: 'ule-142',
    slug: 'dental-vision-urgent-care-multispecialty-comparisons',
    title: 'Dental, Vision, Urgent Care and Multi-Specialty Comparisons',
    summary:
      'Compares dental, vision, and urgent-care billing models against medical specialties—clarifying separate plan ecosystems, medical-versus-routine coverage boundaries, walk-in throughput pressures, and global differences.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-32',
      domainSlug: 'specialties-and-specialty-billing',
      domainTitle: 'Specialties and Specialty-Specific Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-32-a',
      topicId: 'top-32-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 15,
    oneLineDefinition:
      'Dental, vision, and urgent care highlight why RCM teams must confirm which benefit plan applies (medical vs. dental vs. vision), separate routine wellness from medical conditions, and manage fast-moving walk-in intake cleanly.',
    learningObjectives: [
      'Explain why dental and vision plans frequently operate separately from major medical insurance in the US.',
      'Identify scenarios where eye or oral-health conditions cross into medical benefit coverage (payer-dependent).',
      'Compare urgent care walk-in billing realities against scheduled specialty clinics and emergency departments.',
    ],
    whatYouShouldStudyFirst: 'Review Oncology, Infusion and Complex Care Billing Workflows (ule-141).',
    whatComesNext: 'Continue to Specialty Documentation, Authorization and Revenue Integrity (ule-143).',
    prerequisites: ['ule-141'],
    previousLessonId: 'ule-141',
    nextLessonId: 'ule-143',
    explanations: {
      simple: {
        heading: 'Three Everyday Clinics With Very Different Insurance Doors',
        body: 'In the US, teeth often use a dental plan, routine glasses use a vision plan, and sudden non-life-threatening sprains or fevers go to urgent care under medical insurance. Checking the right card at the desk prevents sent-to-the-wrong-place claims.',
        analogy: 'Like holding separate passes for a gym, a swimming pool, and a tennis court—even though all three take care of your fitness.',
      },
      beginner: {
        heading: 'Separate Ecosystems in Dental & Vision',
        body: 'Many US employers split dental, vision, and medical benefits across separate insurers with distinct rules, annual maximums, waiting periods, and claim standards. Medical-necessity conditions (such as eye disease or oral trauma) may instead route to medical insurance depending on plan design.',
        keyPoints: [
          'Always verify medical vs. vision/dental card BEFORE rendering care or ordering optical hardware.',
          'Dental plans often carry annual dollar maximums and frequency limits—very different from major medical deductibles.',
        ],
      },
      intermediate: {
        heading: 'Urgent Care: Fast Intake, High Eligibility Risk',
        body: 'Urgent care clinics serve unscheduled walk-in patients with quick turnaround times. Because there is no pre-visit clearance day, intake staff must verify active insurance, ID, and injury cause accurately on the spot while keeping wait times humane.',
        keyPoints: [
          'Urgent care typically differs from a hospital emergency department in licensure, acuity, and billing model.',
          'Clear payer-mix and clinic-type setup in the PM system prevents unexpected billing confusion.',
        ],
      },
      professional: {
        heading: 'Cross-Plan Coordination & Global Context',
        body: 'Clinics offering optometry/ophthalmology, oral surgery, or integrated urgent care maintain cross-plan verification checklists to prevent duplicate billing and misrouted claims. Outside the US, dental and optical services may be partially public, fully private out-of-pocket, or bundled under supplemental schemes.',
        operationalFocus: [
          'Train intake teams on clean crossover questions (medical eye disease vs. routine refraction/glasses).',
          'Audit walk-in urgent care registration error rates weekly to catch typos created under rush conditions.',
        ],
      },
      expert: {
        heading: 'Design Trade-Offs in Integrated Multi-Specialty Groups',
        body: 'Organizations combining medical, dental, vision, and urgent care under one brand must govern separate code-set ecosystems, distinct claim clearinghouse paths, and transparent patient-facing billing statements so patients understand why two invoices can arrive from one visit week.',
        strategicConsiderations: [
          'Keep proprietary dental/medical code references strictly licensed and link-only inside documentation.',
          'Verify state/national urgent-care licensure classifications before labeling any facility role.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-142-1',
        title: 'Side-by-Side: Dental, Vision & Urgent Care',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-142-compare' },
          { type: 'glossary-ref', termIds: ['term-specialty-billing', 'term-service-documentation', 'term-charge-entry'] },
        ],
      },
      {
        id: 'sec-142-2',
        title: 'Operational Takeaway',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'US dental and vision benefits often use separate insurers, annual caps, and claim formats from medical insurance.',
              'Medical conditions affecting eyes or mouth may route to medical plans depending on policy terms.',
              'Urgent care faces rapid walk-in intake pressure where real-time eligibility accuracy prevents denials.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-142-compare',
        caption: 'Dental, Vision & Urgent Care Billing Comparison (US Conceptual)',
        headers: ['Setting', 'Typical Benefit Plan', 'Core Benefit Feature', 'Key Intake Checkpoint'],
        rows: [
          ['Dental', 'Separate Dental Plan (some medical crossover)', 'Annual maximums, preventive tiers, frequency limits', 'Confirm dental vs. medical trauma/oral surgery plan'],
          ['Vision / Eye Care', 'Routine Vision vs. Medical Eye Plan', 'Routine eye check/hardware vs. medical disease care', 'Document primary reason: routine eyewear vs. medical symptom'],
          ['Urgent Care', 'Major Medical / Workers’ Comp / Self-Pay', 'Unscheduled walk-in, rapid turnaround', 'Fast accurate ID, eligibility & injury-cause capture'],
        ],
        footnote: 'General US conceptual comparison; global dental, vision, and urgent-care financing models differ substantially.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-specialty-billing', 'term-service-documentation', 'term-charge-entry'],
    terminologyHighlights: [
      { abbr: 'UC', term: 'Specialty Billing', glossaryId: 'term-specialty-billing', note: 'Routing dental, vision, and walk-in care to the right benefit door.' },
    ],
    relatedLessons: ['ule-136', 'ule-157'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-142-1', front: 'Why do routine vision and medical eye visits sometimes bill different insurers?', back: 'Many US plans separate routine vision/hardware benefits from medical eye-disease coverage.', category: 'Benefits' },
      { id: 'fc-142-2', front: 'What is the biggest front-end risk unique to urgent care compared with scheduled clinics?', back: 'Unscheduled walk-in volume limits pre-visit verification, elevating registration and eligibility errors.', category: 'Intake' },
      { id: 'fc-142-3', front: 'Do dental plans always mirror major medical deductible/out-of-pocket rules?', back: 'No—many dental plans feature distinct annual benefit maximums and frequency rules.', category: 'Plans' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-142-1',
        prompt: 'A patient walks into an integrated clinic for both a routine eyeglasses update and evaluation of sudden eye pain. What is the smartest front-desk check?',
        options: [
          'Verify both vision and medical plan coverage rules so staff know which benefit applies to routine care versus medical evaluation',
          'Bill the dental insurer automatically',
          'Ignore the eye pain because vision plans are simpler',
          'Assure the patient one single flat policy covers all countries and employers',
        ],
        correctIndex: 0,
        explanation: 'Checking both plans upfront clarifies coverage boundaries and prevents misrouted claims or patient surprises.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_CODING, CIT_ACADEMY_B10],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers', 'Dental / Vision Plans'],
    unverifiedSampleNotice: 'Conceptual education only; zero proprietary dental/medical code sets reproduced.',
    governance: GOV_BATCH10_MD32,
  },

  // 8. ule-143
  {
    lessonId: 'ule-143',
    slug: 'specialty-documentation-authorization-revenue-integrity',
    title: 'Specialty Documentation, Authorization and Revenue Integrity',
    summary:
      'Brings together Domain md-32 by defining how specialty clinics protect revenue integrity ethically through tailored documentation checklists, specialty authorization governance, internal QA audits, and clinician feedback loops.',
    lessonType: 'professional-skill',
    taxonomy: {
      domainId: 'md-32',
      domainSlug: 'specialties-and-specialty-billing',
      domainTitle: 'Specialties and Specialty-Specific Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-32-a',
      topicId: 'top-32-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Specialty revenue integrity unites clinician-led documentation completeness, proactive specialty authorization tracking, targeted QA sampling, and collaborative feedback—capturing legitimately earned revenue while avoiding unsupported billing.',
    learningObjectives: [
      'Design a repeatable 5-part specialty readiness checklist covering intake, authorization, documentation, coding, and reconciliation.',
      'Explain why ethical revenue integrity prevents BOTH underbilling (missed legitimate charges) and overbilling (unsupported claims).',
      'Establish constructive, non-leading communication channels between billing/CDI teams and clinicians.',
    ],
    whatYouShouldStudyFirst: 'Review Dental, Vision, Urgent Care and Multi-Specialty Comparisons (ule-142).',
    whatComesNext: 'Continue to Introduction to Professional vs. Facility and Institutional Billing (ule-144).',
    prerequisites: ['ule-142'],
    previousLessonId: 'ule-142',
    nextLessonId: 'ule-144',
    explanations: {
      simple: {
        heading: 'Getting Paid Fairly for What Was Really Done',
        body: 'Good specialty billing checks two directions at once: making sure clinics do not forget to record real work they performed, and making sure nothing is ever billed unless the doctor’s notes truly support it.',
        analogy: 'Like balancing a scale—neither tipping short nor piling on items that do not belong.',
      },
      beginner: {
        heading: 'Five Habits of Specialty Revenue Integrity',
        body: '1) Specialty-specific intake screening. 2) Proactive authorization tracking tied to exact service/site/dates. 3) Complete clinical documentation before claim release. 4) Qualified coding review using current manuals. 5) Regular reconciliation between schedules, logs, and billed claims.',
        keyPoints: [
          'Neutral clinician queries ask for clarification—never suggest a higher-paying diagnosis or procedure.',
          'Templates speed up charting, yet copied/stale template text damages accuracy and compliance.',
        ],
      },
      intermediate: {
        heading: 'Tailored QA Sampling by Service Line',
        body: 'Audit calendars focus higher sampling intensity on high-cost or error-prone specialty services (infusions, imaging, surgical procedures, recurring authorizations) while keeping lightweight checks across routine high-volume clinic visits.',
        keyPoints: [
          'Track recurring denial themes by specialty and fix upstream SOPs rather than endlessly appealing the same error.',
          'Pair external guideline updates (annual/quarterly cycles) with staff refreshers and template reviews.',
        ],
      },
      professional: {
        heading: 'Governance & Cross-Team Accountability',
        body: 'Strong specialty RCM leaders link Access, Clinical Operations, HIM/CDI, Pharmacy/Ancillary departments, Coding, and AR teams through shared ownership metrics—so an authorization expiration or missing signature surfaces as a workflow fix, not a blame game.',
        operationalFocus: [
          'Maintain a living Specialty Authorization Matrix updated only from verified payer bulletins.',
          'Close the loop from denial root cause back to clinician education and EHR template design.',
        ],
      },
      expert: {
        heading: 'Balancing Speed, Ethics & Global Scalability',
        body: 'Revenue integrity is a long-term trust asset. Organizations expanding remote global RCM support for US specialty practices invest in documented SOPs, clear escalation boundaries, verified reference libraries, and independent compliance oversight.',
        strategicConsiderations: [
          'Never tie auditor or coder compensation solely to higher claim dollar values.',
          'Verify all specialty regulatory changes using primary official sources before revising production SOPs.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-143-1',
        title: 'The 5-Part Specialty Revenue Integrity Framework',
        blocks: [
          {
            type: 'list',
            title: 'Core Checkpoints Across Every Specialty',
            items: [
              '1. Specialty Intake & Payer Screening — confirm accident/work status, carve-outs, or separate vision/dental coverage.',
              '2. Pre-Service Authorization Governance — verify service, site, provider, quantity, and active date range.',
              '3. Clinician-Authored Documentation — confirm indication, laterality, duration, orders, and signed reports.',
              '4. Compliant Coding & Charge Alignment — apply current licensed coding guidance; avoid stale copy-paste assumptions.',
              '5. Multi-Source Reconciliation — compare schedules, MAR/device logs, and finalized reports against submitted claims.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-specialty-billing', 'term-specialty-authorization', 'term-service-documentation', 'term-cdi', 'term-documentation-integrity'] },
        ],
      },
      {
        id: 'sec-143-2',
        title: 'Looking Ahead to Professional & Facility Billing',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'True revenue integrity protects against both missed legitimate charges and unsupported billing.',
              'Clinician queries must remain neutral, factual, and free of leading reimbursement suggestions.',
              'Next, Domain md-33 explores how professional and facility/institutional claims operate separately and together.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-specialty-billing', 'term-specialty-authorization', 'term-service-documentation', 'term-cdi', 'term-documentation-integrity'],
    terminologyHighlights: [
      { abbr: 'CDI', term: 'Documentation Integrity', glossaryId: 'term-documentation-integrity', note: 'Complete, truthful records supporting safe care and compliant billing.' },
    ],
    relatedLessons: ['ule-136', 'ule-144', 'ule-159'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-143-1', front: 'Does "revenue integrity" mean maximizing charges at any cost?', back: 'No—it means capturing legitimately earned, documented services accurately while preventing unsupported claims.', category: 'Ethics' },
      { id: 'fc-143-2', front: 'How must a CDI or billing query be phrased when documentation is unclear?', back: 'Neutrally and factually—never leading the clinician toward a specific higher-paying answer.', category: 'CDI' },
      { id: 'fc-143-3', front: 'What is the hidden compliance risk of EHR copy-paste templates?', back: 'Carrying forward outdated or inaccurate details that do not match the current encounter.', category: 'Quality' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-143-1',
        prompt: 'Which practice best reflects ethical specialty revenue integrity?',
        options: [
          'Aligning intake, authorizations, neutral documentation queries, qualified coding, and schedule/log reconciliation so claims reflect actual documented care',
          'Pressuring clinicians to add unperformed diagnoses to lift revenue',
          'Ignoring copied template errors as long as claims pay',
          'Reusing expired authorizations when patients reschedule',
        ],
        correctIndex: 0,
        explanation: 'Ethical revenue integrity keeps documentation truthful, controls proactive, and reconciliation thorough.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_MANUALS, CIT_ACADEMY_B10],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Conceptual governance synthesis; official CMS sources pending verification.',
    governance: GOV_BATCH10_MD32,
  },
];
