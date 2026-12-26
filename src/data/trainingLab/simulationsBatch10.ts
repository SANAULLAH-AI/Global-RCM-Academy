import type { SimulationScenario } from '../../types/trainingLab';

/**
 * Curriculum Batch 10 (Prompt 20) — 3 original fictional US Training Lab simulations
 * covering Specialty Billing Workflow, Professional vs. Facility Billing Coordination,
 * and Ancillary / Telehealth RCM Review across existing categories (keeps LAB_CATEGORIES === 21).
 */
export const SIMULATIONS_BATCH_10: SimulationScenario[] = [
  {
    id: 'sim-31-specialty-billing-workflow',
    slug: 'specialty-billing-workflow-and-intake-review',
    number: '31',
    title: 'Specialty Billing Workflow & Multi-Discipline Intake Review',
    categoryId: 'cat-billing-workflow',
    difficulty: 'Intermediate',
    estimatedMinutes: 12,
    summary:
      'Review fictional intake, authorization, and documentation packets across Cardiology, Orthopedics, Behavioral Health, and Oncology; flag missing specialty-specific requirements; and choose compliant hold and routing actions.',
    introContext:
      'You are performing the pre-service clearance review at fictional Meridian Multi-Specialty Clinic (US). Four encounters across four distinct specialties sit in your morning queue.',
    instructions: [
      'Spot every specialty-specific intake, authorization, or documentation gap.',
      'Order the specialty revenue-integrity sequence accurately.',
      'Select the compliant escalation action for a mid-cycle infusion regimen change.',
    ],
    learningObjectives: [
      'Recognize distinct specialty watch points across Cardiology, Orthopedics, Behavioral Health, and Oncology.',
      'Route unclear documentation neutrally rather than guessing or inventing details.',
      'Verify authorizations proactively whenever regimen, dose, or site changes.',
    ],
    prerequisites: ['ule-136', 'ule-138', 'ule-139', 'ule-140', 'ule-141'],
    workflowDiagram: 'claim-lifecycle',
    fictionalRecord: {
      title: 'Fictional Morning Multi-Specialty Clearance Queue — Meridian Clinic (US)',
      disclaimer:
        'Educational simulation ONLY. Fictional patients and clinics — zero real PHI, codes, or payer policies.',
      table: {
        caption: '4 Specialty Encounters Pending Review',
        headers: ['Case ID', 'Specialty', 'Observed Queue Note', 'Review Flag'],
        rows: [
          ['SP-101', 'Orthopedics', 'Ankle injury sustained lifting crates at warehouse; standard health plan entered only', 'Missing payer screen'],
          ['SP-102', 'Behavioral Health', 'Plan lists separate behavioral health carve-out; medical auth checked only', 'Wrong administrator'],
          ['SP-103', 'Cardiology', 'Hospital-performed echo; clinic note lacks signed interpretation report', 'Incomplete report'],
          ['SP-104', 'Oncology', 'Infusion dose changed mid-cycle; prior auth still lists original dose & site', 'Auth mismatch'],
        ],
      },
    },
    steps: [
      {
        id: 's31-flags',
        title: 'Flag Every Specialty Intake & Documentation Gap',
        skill: 'missing-info',
        points: 35,
        hint: 'Check each specialty for payer screening, carve-out routing, signed reports, and active authorization match.',
        task: {
          kind: 'multi-select',
          instruction: 'Select EVERY case that MUST be held for review or verification before billing release.',
          options: [
            { id: 'f1', label: 'SP-101 (Orthopedics): Workplace injury requires workers’ comp screening before assuming standard health insurance is primary' },
            { id: 'f2', label: 'SP-102 (Behavioral Health): Must verify benefits & authorization with the separate behavioral health carve-out administrator' },
            { id: 'f3', label: 'SP-103 (Cardiology): Hold diagnostic interpretation billing until the finalized signed report exists' },
            { id: 'f4', label: 'SP-104 (Oncology): Re-verify prior authorization because drug dose and treatment site changed mid-cycle' },
          ],
          correctOptionIds: ['f1', 'f2', 'f3', 'f4'],
          explanation: 'All four encounters show classic specialty-specific control triggers requiring proactive verification before release.',
        },
      },
      {
        id: 's31-order',
        title: 'Sequence the 5-Part Specialty Revenue Integrity Flow',
        skill: 'sequence',
        points: 35,
        hint: 'Start at intake/payer screening and finish with multi-source reconciliation.',
        task: {
          kind: 'workflow-order',
          instruction: 'Place these specialty revenue-integrity steps in proper operational order.',
          steps: [
            { id: 'o1', label: 'Complete specialty-specific intake & primary-payer/carve-out screening' },
            { id: 'o2', label: 'Verify prior authorization covers exact service, dose/modality, provider & site' },
            { id: 'o3', label: 'Confirm clinician-authored documentation, laterality, duration & signed reports' },
            { id: 'o4', label: 'Align compliant coding review with current official licensed guidance' },
            { id: 'o5', label: 'Reconcile schedules, MAR/device logs & finalized reports against billed claims' },
          ],
          correctOrder: ['o1', 'o2', 'o3', 'o4', 'o5'],
          explanation: 'Each downstream control depends on verified intake, matching authorizations, complete clinical documentation, and final log reconciliation.',
        },
      },
      {
        id: 's31-onc',
        title: 'Handle the Mid-Cycle Oncology Regimen Change',
        skill: 'decision-making',
        points: 30,
        hint: 'Verify active payer authorization before administering or releasing modified high-cost infusions.',
        task: {
          kind: 'single-choice',
          instruction: 'What is the safest response to Case SP-104 (mid-cycle infusion dose and site change)?',
          options: [
            { id: 'a', label: 'Alert Access/Auth immediately to confirm whether the active authorization covers the updated dose and site (or request an update) and reconcile the MAR before billing' },
            { id: 'b', label: 'Submit the original authorization untouched and ignore the dose change' },
            { id: 'c', label: 'Bill the entire unopened vial strength without documenting administration or waste' },
            { id: 'd', label: 'Copy an authorization number from a different oncology patient' },
          ],
          correctOptionId: 'a',
          explanation: 'Updating authorization review promptly and reconciling exact MAR records protects both compliance and reimbursement.',
        },
      },
    ],
    linkedLessonIds: ['ule-136', 'ule-138', 'ule-139', 'ule-140', 'ule-141', 'ule-143'],
    linkedGlossaryIds: ['term-specialty-billing', 'term-specialty-authorization', 'term-cardiology-billing', 'term-orthopedic-billing', 'term-behavioral-health-billing', 'term-oncology-billing'],
    skillsCovered: ['missing-info', 'sequence', 'decision-making'],
    dataNotice: 'Educational simulation using 100% fictional records. Zero real PHI, codes, or payer policies.',
  },
  {
    id: 'sim-32-professional-vs-facility-billing',
    slug: 'professional-vs-facility-billing-coordination',
    number: '32',
    title: 'Professional vs. Facility Billing & PB–HB Claim Coordination',
    categoryId: 'cat-claim-prep',
    difficulty: 'Intermediate',
    estimatedMinutes: 12,
    summary:
      'Analyze fictional encounters spanning an independent clinic, a hospital outpatient department, and an inpatient discharge; match CMS-1500 vs. UB-04 conceptual frameworks; and eliminate PB–HB split-billing overlaps.',
    introContext:
      'You are reviewing cross-entity claim alignment for fictional Harborview Health System (US), which owns both a hospital and affiliated physician groups.',
    instructions: [
      'Spot every claim-format, duplicate-component, or alignment defect across the three linked encounters.',
      'Select the correct conceptual claim framework for an inpatient stay.',
      'Choose the compliant PB–HB coordination action and patient explanation.',
    ],
    learningObjectives: [
      'Separate professional (clinician) vs. facility/institutional (infrastructure) billing components cleanly.',
      'Match encounters accurately to CMS-1500 vs. UB-04 conceptual frameworks.',
      'Eliminate split-billing overlaps and mismatched primary-payer updates between PB and HB teams.',
    ],
    prerequisites: ['ule-144', 'ule-145', 'ule-146', 'ule-147', 'ule-150'],
    workflowDiagram: 'claim-lifecycle',
    fictionalRecord: {
      title: 'Fictional PB–HB Alignment Snapshot — Harborview Health System (US)',
      disclaimer:
        'Educational simulation ONLY. Fictional system and claims — zero copyrighted form layouts, box numbers, or real PHI.',
      table: {
        caption: '3 Encounters Flagged in Pre-Bill Audit',
        headers: ['Encounter', 'Setting', 'Draft Submission Issue', 'Flag'],
        rows: [
          ['ENC-H01', 'HOPD Outpatient Echo', 'Physician office drafted a GLOBAL claim while hospital also drafted the TECHNICAL equipment charge', 'Overlap risk'],
          ['ENC-H02', 'Inpatient 3-Day Stay', 'Hospital room, nursing & inpatient pharmacy routed to CMS-1500 professional layout', 'Wrong claim type'],
          ['ENC-H03', 'Hospital Outpatient Visit', 'Hospital updated new primary insurance card; Physician Billing still holds old inactive plan', 'COB drift'],
        ],
      },
    },
    steps: [
      {
        id: 's32-defects',
        title: 'Identify Every PB–HB Alignment Defect',
        skill: 'missing-info',
        points: 35,
        hint: 'Check for duplicate component billing, wrong claim framework, and unsynchronized payer updates.',
        task: {
          kind: 'multi-select',
          instruction: 'Select EVERY statement that accurately identifies a defect in Harborview’s audit snapshot.',
          options: [
            { id: 'e1', label: 'ENC-H01 duplicates the technical equipment component by pairing a global clinic claim with a separate hospital technical claim' },
            { id: 'e2', label: 'ENC-H02 routes hospital inpatient facility charges into a professional CMS-1500 layout instead of the institutional UB-04 framework' },
            { id: 'e3', label: 'ENC-H03 creates coverage-order drift because Hospital Billing updated insurance while Physician Billing kept stale data' },
            { id: 'e4', label: 'Valid dual facility + professional billing from one HOPD visit is always illegal fraud' },
          ],
          correctOptionIds: ['e1', 'e2', 'e3'],
          explanation: 'Legitimate HOPD dual billing is normal when properly separated; the real defects here are component overlap, wrong claim framework, and unsynced coverage.',
        },
      },
      {
        id: 's32-form',
        title: 'Assign the Correct Conceptual Claim Framework',
        skill: 'accuracy',
        points: 35,
        hint: 'Hospital inpatient room, nursing, and pharmacy charges belong on the institutional layout.',
        task: {
          kind: 'single-choice',
          instruction: 'For ENC-H02 (three-day hospital inpatient room, nursing, and pharmacy facility resources), which conceptual claim framework applies?',
          options: [
            { id: 'ub', label: 'UB-04 (CMS-1450) institutional claim framework (transmitted electronically in modern US workflows)' },
            { id: 'cms', label: 'CMS-1500 professional-only office layout' },
            { id: 'den', label: 'Routine dental claim layout' },
            { id: 'no', label: 'No claim standard exists for hospitals' },
          ],
          correctOptionId: 'ub',
          explanation: 'Hospital inpatient facility resources are organized under the US institutional UB-04 (CMS-1450) framework.',
        },
      },
      {
        id: 's32-fix',
        title: 'Select the Best Coordination & Patient-Trust Action',
        skill: 'decision-making',
        points: 30,
        hint: 'Fix component ownership, synchronize both teams on verified primary coverage, and communicate clearly.',
        task: {
          kind: 'single-choice',
          instruction: 'How should Harborview resolve ENC-H01 and ENC-H03 cleanly?',
          options: [
            { id: 'r', label: 'Switch the physician echo draft to professional interpretation ONLY, push the verified primary-payer update to BOTH HB and PB queues, and clearly label patient statements "Hospital/Facility" vs. "Physician/Professional"' },
            { id: 'g', label: 'Transmit both overlapping claims and hope the payer keeps only one' },
            { id: 's', label: 'Let PB submit the stale inactive insurance card anyway' },
            { id: 'h', label: 'Hide the reason for separate statements from patients' },
          ],
          correctOptionId: 'r',
          explanation: 'Proper component separation, shared eligibility updates, and clear statement labels protect compliance and patient trust.',
        },
      },
    ],
    linkedLessonIds: ['ule-144', 'ule-145', 'ule-146', 'ule-147', 'ule-150', 'ule-151'],
    linkedGlossaryIds: ['term-professional-billing', 'term-institutional-billing', 'term-facility-charges', 'term-split-billing', 'term-claim-coordination', 'term-cms-1500', 'term-ub-04'],
    skillsCovered: ['missing-info', 'accuracy', 'decision-making'],
    dataNotice: 'Educational simulation using 100% fictional records. Zero copyrighted form artwork or real PHI.',
  },
  {
    id: 'sim-33-ancillary-telehealth-rcm',
    slug: 'ancillary-and-telehealth-rcm-review',
    number: '33',
    title: 'Ancillary Services & Time-Sensitive Telehealth RCM Review',
    categoryId: 'cat-prior-auth',
    difficulty: 'Intermediate',
    estimatedMinutes: 12,
    summary:
      'Evaluate fictional telehealth, laboratory, radiology, surgical, and therapy encounters; catch missing documentation, stale telehealth assumptions, and unresulted/unsigned claims; and choose safe QA release actions.',
    introContext:
      'You are running the pre-submission ancillary QA check at fictional Pinecrest Integrated Care (US). Five virtual and ancillary encounters require review before release.',
    instructions: [
      'Identify every telehealth, lab, imaging, surgery, or therapy release blocker.',
      'Order the ancillary completion-to-reconciliation check sequence.',
      'Pick the safest response to a time-sensitive telehealth policy question.',
    ],
    learningObjectives: [
      'Verify telehealth location, modality, consent, and active policy status without assuming waivers are permanent.',
      'Block unresulted lab claims, unsigned imaging reads, missing surgical op notes, and expired therapy plans of care.',
      'Apply consistent order -> completion -> reconciliation controls across every ancillary line.',
    ],
    prerequisites: ['ule-152', 'ule-153', 'ule-154', 'ule-155', 'ule-156', 'ule-158', 'ule-159'],
    workflowDiagram: 'claim-lifecycle',
    fictionalRecord: {
      title: 'Fictional Ancillary & Virtual Care QA Queue — Pinecrest Care (US)',
      disclaimer:
        'Educational simulation ONLY. Fictional patient encounters — zero real PHI, codes, or active payer bulletins.',
      table: {
        caption: '5 Ancillary Encounters Pending Release',
        headers: ['Item ID', 'Service Line', 'Current Record State', 'QA Flag'],
        rows: [
          ['ANC-01', 'Telehealth', 'Video call dropped & finished by phone; note still copies in-person stethoscope exam', 'Modality / template error'],
          ['ANC-02', 'Laboratory', 'Blood sample shipped to outside reference lab; clinic also queued analysis charge', 'Duplicate risk'],
          ['ANC-03', 'Radiology', 'CT scan completed; radiologist report still in PRELIMINARY (unsigned) status', 'Unsigned report'],
          ['ANC-04', 'Surgery', 'Routine healing check 2 weeks post-op queued as unrelated separate clinic visit', 'Global-package check'],
          ['ANC-05', 'Physical Therapy', 'Session billed for 60 scheduled min; note logs 38 direct min & expired plan of care', 'Time / POC gap'],
        ],
      },
    },
    steps: [
      {
        id: 's33-hold',
        title: 'Catch Every Ancillary Release Blocker',
        skill: 'missing-info',
        points: 35,
        hint: 'Check documentation truthfulness, performing entity, signatures, global package, and plan-of-care dates.',
        task: {
          kind: 'multi-select',
          instruction: 'Select EVERY encounter that MUST pause in QA review before claim transmission.',
          options: [
            { id: 'a1', label: 'ANC-01 (Telehealth): Stale in-person exam template + dropped video switched to phone must be documented truthfully' },
            { id: 'a2', label: 'ANC-02 (Lab): External reference lab performed the analysis — clinic must NOT duplicate the analysis charge' },
            { id: 'a3', label: 'ANC-03 (Radiology): Hold imaging billing until the finalized signed interpretation report is complete' },
            { id: 'a4', label: 'ANC-04 (Surgery) & ANC-05 (PT): Check global surgical follow-up rules, exact 38 direct minutes, and expired POC before release' },
          ],
          correctOptionIds: ['a1', 'a2', 'a3', 'a4'],
          explanation: 'Every single item contains a concrete compliance, entity-ownership, signature, or time-accuracy blocker.',
        },
      },
      {
        id: 's33-seq',
        title: 'Order the Ancillary Completion & Reconciliation Gate',
        skill: 'sequence',
        points: 35,
        hint: 'Follow logical order from valid clinical order through daily volume reconciliation.',
        task: {
          kind: 'workflow-order',
          instruction: 'Arrange these four ancillary control gates in proper sequence.',
          steps: [
            { id: 'g1', label: 'Verify valid clinical order, medical indication, site/network & active authorization/policy' },
            { id: 'g2', label: 'Confirm service actually occurred and capture accurate logs (result, image, MAR, or direct minutes)' },
            { id: 'g3', label: 'Verify finalized signed report/note and exact performing-entity component ownership' },
            { id: 'g4', label: 'Reconcile ordered vs. completed/resulted vs. billed volumes across departments daily' },
          ],
          correctOrder: ['g1', 'g2', 'g3', 'g4'],
          explanation: 'Gating billing strictly behind valid orders, actual completion, signed reports, and daily volume reconciliation prevents leakage and duplicates.',
        },
      },
      {
        id: 's33-th',
        title: 'Handle a Time-Sensitive Telehealth Policy Question',
        skill: 'decision-making',
        points: 30,
        hint: 'Never treat temporary telehealth flexibilities as permanent rules.',
        task: {
          kind: 'single-choice',
          instruction: 'A scheduler asks whether audio-only home visits will always be covered identically by every insurer next year. What is the accurate answer?',
          options: [
            { id: 'v', label: 'Telehealth eligibility, audio-only coverage, and home-location rules are time-sensitive and payer-specific — verify active guidance via telehealth.hhs.gov, CMS, and each payer before confirming' },
            { id: 'p', label: 'Yes — pandemic-era telehealth waivers are permanently locked in worldwide' },
            { id: 'n', label: 'No insurance ever covers telehealth in any situation' },
            { id: 'g', label: 'Guess based on last year’s handout without checking current notices' },
          ],
          correctOptionId: 'v',
          explanation: 'Verifying current official policy portals protects patients and clinics from unexpected non-coverage denials.',
        },
      },
    ],
    linkedLessonIds: ['ule-152', 'ule-153', 'ule-154', 'ule-155', 'ule-156', 'ule-158', 'ule-159'],
    linkedGlossaryIds: ['term-telehealth', 'term-originating-distant-site', 'term-laboratory-services', 'term-diagnostic-imaging', 'term-surgical-services', 'term-therapy-services', 'term-ancillary-services'],
    skillsCovered: ['missing-info', 'sequence', 'decision-making'],
    dataNotice: 'Educational simulation using 100% fictional records. Telehealth rules are time-sensitive; zero real PHI or codes.',
  },
];
