import { MASTER_DOMAINS, TAXONOMY_CONCEPTS } from './taxonomy';
import type { UniversalLessonRecord } from '../types/lessonEngine';
import type {
  ComputedDomainCoverage,
  CurriculumDomainPlan,
  CurriculumStageMeta,
  CurriculumStatus,
  DevelopmentPriority,
} from '../types/curriculum';

/**
 * Recommended 7-stage learning sequence referencing the existing 37-domain
 * Master Knowledge Taxonomy IDs (md-01..md-37) without renaming or merging them.
 */
export const CURRICULUM_STAGES: CurriculumStageMeta[] = [
  {
    id: 'stage-1',
    order: 1,
    title: 'Stage 1 — Medical Billing Foundations',
    description:
      'Build mental models for medical billing, US healthcare organizations, insurance fundamentals, and patient registration.',
    domainIds: ['md-01', 'md-04', 'md-05', 'md-06'],
  },
  {
    id: 'stage-2',
    order: 2,
    title: 'Stage 2 — Front-End Revenue Cycle',
    description:
      'Master eligibility & benefits verification, patient financial responsibility, prior authorization, and provider credentialing.',
    domainIds: ['md-07', 'md-22', 'md-23', 'md-02', 'md-03'],
  },
  {
    id: 'stage-3',
    order: 3,
    title: 'Stage 3 — Medical Coding',
    description:
      'Establish coding guidelines, ICD-10-CM, CPT, HCPCS Level II, modifiers, medical necessity, and clinical documentation.',
    domainIds: ['md-08', 'md-09', 'md-10', 'md-11', 'md-12', 'md-13'],
  },
  {
    id: 'stage-4',
    order: 4,
    title: 'Stage 4 — Claims and Billing Operations',
    description:
      'Walk from charge capture and CMS-1500/UB-04 forms through EDI transactions, scrubbing, rejections, and payment posting.',
    domainIds: ['md-14', 'md-15', 'md-16', 'md-17', 'md-18'],
  },
  {
    id: 'stage-5',
    order: 5,
    title: 'Stage 5 — Back-End RCM',
    description:
      'Manage accounts receivable aging, payer follow-up communication, denial root-cause appeals, and reconciliation.',
    domainIds: ['md-19', 'md-20', 'md-21'],
  },
  {
    id: 'stage-6',
    order: 6,
    title: 'Stage 6 — Compliance and Advanced Operations',
    description:
      'Strengthen HIPAA privacy/security compliance, auditing, KPIs, operations optimization, EHR/PM systems, and RCM automation.',
    domainIds: ['md-26', 'md-27', 'md-29', 'md-28', 'md-30', 'md-31'],
  },
  {
    id: 'stage-7',
    order: 7,
    title: 'Stage 7 — Specialization and Professional Development',
    description:
      'Explore specialty billing, facility vs. professional billing, ancillary services, payer tracks, international systems, careers, and leadership.',
    domainIds: ['md-32', 'md-33', 'md-34', 'md-24', 'md-25', 'md-35', 'md-36', 'md-37'],
  },
];

// Map each domain ID into a clean stage lookup + recommended 1..37 order
const SEQUENCE_META: Record<
  string,
  {
    order: number;
    stageId: CurriculumStageMeta['id'];
    priority: DevelopmentPriority;
    plannedLessons: number;
    prereqs: string[];
    outcomes: string[];
    sources: string[];
    mappedAssessments?: string[];
    mappedSims?: string[];
    extraLessons?: string[];
  }
> = {
  'md-01': {
    order: 1,
    stageId: 'stage-1',
    priority: 'P0-Foundational',
    plannedLessons: 5,
    prereqs: [],
    outcomes: [
      'Define medical billing and explain its financial role in healthcare delivery.',
      'Sequence the end-to-end billing workflow from patient registration through final payment.',
      'Distinguish medical billing responsibilities from medical coding responsibilities.',
      'Map front-end, mid-cycle, and back-end stages of the healthcare revenue cycle.',
    ],
    sources: ['CMS Medicare Coding & Billing Portal', 'Academy Educational Synthesis (Original)'],
    mappedAssessments: ['asmt-01-billing-fundamentals', 'asmt-02-rcm-fundamentals'],
    mappedSims: ['sim-01-patient-registration', 'sim-04-charge-entry'],
    extraLessons: ['ule-003'], // Billing vs Coding intentionally cross-listed here without duplication
  },
  'md-04': {
    order: 2,
    stageId: 'stage-1',
    priority: 'P0-Foundational',
    plannedLessons: 3,
    prereqs: ['md-01'],
    outcomes: [
      'Explain how the multi-payer US healthcare system differs from single-payer or tax-funded models.',
      'Identify the roles of providers, payers, clearinghouses, regulators, and patients.',
      'Distinguish professional (physician/clinic) from institutional (hospital/facility) care settings.',
    ],
    sources: ['CMS Overview', 'WHO Health Financing Principles (Comparative Context)'],
    mappedAssessments: ['asmt-01-billing-fundamentals'],
    mappedSims: ['sim-05-claim-preparation'],
  },
  'md-05': {
    order: 3,
    stageId: 'stage-1',
    priority: 'P0-Foundational',
    plannedLessons: 4,
    prereqs: ['md-04'],
    outcomes: [
      'Explain how health insurance plans transfer risk and classify major plan types (HMO, PPO, EPO, POS, HDHP).',
      'Calculate illustrative patient cost-sharing across premiums, deductibles, copays, coinsurance, and out-of-pocket maximums.',
      'Compare in-network vs. out-of-network coverage, allowed amounts, and balance-billing concepts.',
    ],
    sources: ['HealthCare.gov Glossary', 'CMS Medicare & You General Overview'],
    mappedAssessments: ['asmt-03-insurance-benefits'],
    mappedSims: ['sim-02-insurance-eligibility', 'sim-03-benefits-verification'],
  },
  'md-06': {
    order: 4,
    stageId: 'stage-1',
    priority: 'P1-Core',
    plannedLessons: 4,
    prereqs: ['md-01', 'md-05'],
    outcomes: [
      'Capture complete patient demographics, subscriber, and guarantor details accurately.',
      'Identify common front-end registration errors causing rejections, denials, and billing disputes.',
    ],
    sources: ['Academy Educational Synthesis', 'HIPAA Minimum Necessary Guidance (HHS)'],
    mappedAssessments: ['asmt-06-terminology-anatomy-access'],
    mappedSims: ['sim-01-patient-registration', 'sim-09-subscriber-vs-patient'],
  },
  'md-07': {
    order: 5,
    stageId: 'stage-2',
    priority: 'P1-Core',
    plannedLessons: 5,
    prereqs: ['md-05', 'md-06'],
    outcomes: [
      'Verify active eligibility prior to service and distinguish eligibility from benefits.',
      'Interpret benefit accumulators, OOP limits, and prepare non-promising pre-service estimates.',
      'Document and escalate conflicting verification responses safely.',
    ],
    sources: ['CMS Eligibility Transaction Overview (270/271)', 'X12 Reference'],
    mappedAssessments: ['asmt-03-insurance-benefits', 'asmt-06-terminology-anatomy-access'],
    mappedSims: ['sim-02-insurance-eligibility', 'sim-03-benefits-verification', 'sim-10-eligibility-escalation'],
  },
  'md-22': {
    order: 6,
    stageId: 'stage-2',
    priority: 'P1-Core',
    plannedLessons: 4,
    prereqs: ['md-07'],
    outcomes: ['Differentiate referrals from prior authorizations.', 'Track authorization numbers and expiration windows.'],
    sources: ['HealthCare.gov Preauthorization Overview (Pending Verification)', 'Payer Policy Notices (Pending Verification)'],
    mappedAssessments: ['asmt-10-auth-cred-payers'],
    mappedSims: ['sim-19-prior-auth-referrals'],
  },
  'md-23': {
    order: 7,
    stageId: 'stage-2',
    priority: 'P2-Operational',
    plannedLessons: 4,
    prereqs: ['md-04'],
    outcomes: ['Explain Type 1 vs. Type 2 NPIs and PECOS/CAQH enrollment concepts.', 'Identify downstream claim holds from incomplete credentialing.'],
    sources: ['NPPES NPI Registry (Pending Verification)', 'CMS PECOS Portal (Pending Verification)'],
    mappedAssessments: ['asmt-10-auth-cred-payers'],
    mappedSims: ['sim-20-credentialing-npi-enrollment'],
  },
  'md-02': {
    order: 8,
    stageId: 'stage-2',
    priority: 'P1-Core',
    plannedLessons: 5,
    prereqs: [],
    outcomes: [
      'Interpret prefixes, roots, combining vowels, and suffixes in clinical documentation.',
      'Recognize ambiguous medical abbreviations and escalate safely instead of guessing.',
    ],
    sources: ['Standard Medical Terminology References (Pending Human Verification)'],
    mappedAssessments: ['asmt-06-terminology-anatomy-access'],
  },
  'md-03': {
    order: 9,
    stageId: 'stage-2',
    priority: 'P1-Core',
    plannedLessons: 6,
    prereqs: ['md-02'],
    outcomes: [
      'Distinguish anatomy from physiology and navigate directional planes/positions accurately.',
      'Identify all 10 major human body systems and their terminology roots without making clinical judgments.',
    ],
    sources: ['Open Educational Anatomy References (Pending Verification)'],
    mappedAssessments: ['asmt-06-terminology-anatomy-access'],
  },
  'md-08': {
    order: 10,
    stageId: 'stage-3',
    priority: 'P1-Core',
    plannedLessons: 4,
    prereqs: ['md-01', 'md-02', 'md-03'],
    outcomes: [
      'Differentiate diagnostic vs. procedural/supply coding systems conceptually.',
      'Follow official coding guidelines and ethical compliance standards (avoiding upcoding and undercoding).',
    ],
    sources: ['CDC ICD-10-CM Overview (Pending Review)', 'WHO ICD Reference (Pending Review)'],
    mappedAssessments: ['asmt-01-billing-fundamentals', 'asmt-07-coding-modifiers-cdi'],
    mappedSims: ['sim-11-coding-vs-billing-lookup'],
  },
  'md-09': {
    order: 11,
    stageId: 'stage-3',
    priority: 'P1-Core',
    plannedLessons: 6,
    prereqs: ['md-08'],
    outcomes: [
      'Understand ICD-10-CM structure, placeholders, Includes/Excludes notes, and lookup conventions conceptually.',
      'Verify official annual fiscal-year updates directly via CDC/NCHS and CMS.',
    ],
    sources: ['CDC/NCHS Official ICD-10-CM Guidelines (Annually Updated — Pending Verification)'],
    mappedAssessments: ['asmt-07-coding-modifiers-cdi'],
    mappedSims: ['sim-11-coding-vs-billing-lookup'],
  },
  'md-10': {
    order: 12,
    stageId: 'stage-3',
    priority: 'P1-Core',
    plannedLessons: 6,
    prereqs: ['md-08'],
    outcomes: [
      'Explain CPT purpose, categories, selection principles, and AMA licensing boundaries.',
      'Avoid reproducing proprietary CPT descriptions or relying on abbreviated software nicknames.',
    ],
    sources: ['AMA CPT Licensing Reference (Official Licensed Manual Required — Pending Verification)'],
    mappedAssessments: ['asmt-07-coding-modifiers-cdi'],
    mappedSims: ['sim-11-coding-vs-billing-lookup'],
  },
  'md-11': {
    order: 13,
    stageId: 'stage-3',
    priority: 'P2-Operational',
    plannedLessons: 4,
    prereqs: ['md-08'],
    outcomes: [
      'Describe supplies, DME, and non-physician services addressed by HCPCS Level II.',
      'Verify annual/quarterly updates via CMS official files.',
    ],
    sources: ['CMS HCPCS Level II Portal (Annually/Quarterly Updated — Pending Verification)'],
    mappedAssessments: ['asmt-07-coding-modifiers-cdi'],
    mappedSims: ['sim-11-coding-vs-billing-lookup'],
  },
  'md-12': {
    order: 14,
    stageId: 'stage-3',
    priority: 'P2-Operational',
    plannedLessons: 5,
    prereqs: ['md-09', 'md-10', 'md-11'],
    outcomes: [
      'Explain why modifiers provide additional documented context and must never force edit bypasses.',
      'Connect clinical documentation, diagnosis, and service medical necessity without inventing coverage rules.',
    ],
    sources: ['CMS Coding & NCCI Overview (Pending Verification)'],
    mappedAssessments: ['asmt-07-coding-modifiers-cdi'],
    mappedSims: ['sim-12-modifiers-necessity-cdi'],
  },
  'md-13': {
    order: 15,
    stageId: 'stage-3',
    priority: 'P2-Operational',
    plannedLessons: 4,
    prereqs: ['md-08'],
    outcomes: [
      'Describe core clinical documentation integrity (CDI) pillars and documentation impact on RCM.',
      'Apply compliant, non-leading provider query principles when records are incomplete or conflicting.',
    ],
    sources: ['Academy CDI Integrity Overview (Pending Verification)', 'Recognized Ethical Query Standards (Pending Verification)'],
    mappedAssessments: ['asmt-07-coding-modifiers-cdi'],
    mappedSims: ['sim-12-modifiers-necessity-cdi'],
  },
  'md-14': {
    order: 16,
    stageId: 'stage-4',
    priority: 'P1-Core',
    plannedLessons: 4,
    prereqs: ['md-06', 'md-08'],
    outcomes: [
      'Trace encounter charge capture through charge entry review and reconciliation.',
      'Compare standard fee schedules and hospital CDMs with contracted allowed amounts conceptually.',
    ],
    sources: ['Academy Educational Synthesis (Pending Verification)', 'CMS Coding & Billing Overview (Pending Verification)'],
    mappedAssessments: ['asmt-08-claims-edi-submission'],
    mappedSims: ['sim-04-charge-entry', 'sim-13-charge-capture-fee-schedule'],
  },
  'md-15': {
    order: 17,
    stageId: 'stage-4',
    priority: 'P1-Core',
    plannedLessons: 5,
    prereqs: ['md-04', 'md-14'],
    outcomes: [
      'Distinguish CMS-1500 (professional) from UB-04 / CMS-1450 (institutional) claims conceptually.',
      'Identify core administrative claim elements, diagnosis pointers, revenue codes, and split billing.',
    ],
    sources: ['NUCC CMS-1500 Reference (Pending Verification)', 'NUBC UB-04 Reference (Pending Verification)'],
    mappedAssessments: ['asmt-04-claims-payments', 'asmt-08-claims-edi-submission'],
    mappedSims: ['sim-05-claim-preparation', 'sim-14-claim-selection-clearinghouse-edi'],
  },
  'md-16': {
    order: 18,
    stageId: 'stage-4',
    priority: 'P2-Operational',
    plannedLessons: 5,
    prereqs: ['md-15'],
    outcomes: [
      'Explain HIPAA electronic transaction purpose (837, 835, 270/271, 276/277, 278) conceptually.',
      'Describe clearinghouse routing and layered EDI acknowledgement monitoring.',
    ],
    sources: ['X12 Standards Overview (Pending Verification)', 'CMS Administrative Simplification (Pending Verification)', 'HHS HIPAA Overview (Pending Verification)'],
    mappedAssessments: ['asmt-08-claims-edi-submission'],
    mappedSims: ['sim-14-claim-selection-clearinghouse-edi'],
  },
  'md-17': {
    order: 19,
    stageId: 'stage-4',
    priority: 'P1-Core',
    plannedLessons: 4,
    prereqs: ['md-15', 'md-16'],
    outcomes: [
      'Interpret front-end claim scrubber edits, acknowledgements, and clearinghouse rejections.',
      'Correct rejected claims safely, prevent duplicates, and improve first-pass claim quality.',
    ],
    sources: ['CMS Claims Processing Manual Overview (Pending Verification)', 'Academy Claims QA Synthesis (Pending Verification)'],
    mappedAssessments: ['asmt-04-claims-payments', 'asmt-08-claims-edi-submission'],
    mappedSims: ['sim-14-claim-selection-clearinghouse-edi', 'sim-15-scrubbing-rejections-resubmission'],
  },
  'md-18': {
    order: 20,
    stageId: 'stage-4',
    priority: 'P1-Core',
    plannedLessons: 5,
    prereqs: ['md-15', 'md-16'],
    outcomes: ['Reconcile EOBs/ERAs against billed charges, adjustments, and patient responsibility.', 'Identify common payment posting discrepancies.'],
    sources: ['X12 CARC/RARC Code Lists (Pending Verification)', 'CMS Electronic Billing & Remittance Guidance (Pending Verification)'],
    mappedAssessments: ['asmt-04-claims-payments', 'asmt-09-backend-rcm'],
    mappedSims: ['sim-06-payment-posting', 'sim-16-eob-era-reconciliation'],
  },
  'md-19': {
    order: 21,
    stageId: 'stage-5',
    priority: 'P1-Core',
    plannedLessons: 4,
    prereqs: ['md-18'],
    outcomes: ['Categorize accounts receivable into standard aging buckets.', 'Prioritize high-impact unpaid claims systematically.'],
    sources: ['Academy Educational Synthesis (Pending Verification)'],
    mappedAssessments: ['asmt-05-denials-ar', 'asmt-09-backend-rcm'],
    mappedSims: ['sim-08-ar-follow-up', 'sim-17-ar-aging-call-doc'],
  },
  'md-20': {
    order: 22,
    stageId: 'stage-5',
    priority: 'P2-Operational',
    plannedLessons: 4,
    prereqs: ['md-19'],
    outcomes: ['Prepare structured documentation prior to payer status calls.', 'Record actionable call outcomes, reference numbers, and next steps.'],
    sources: ['Academy Career & Communication Scenarios (Pending Verification)'],
    mappedAssessments: ['asmt-09-backend-rcm'],
    mappedSims: ['sim-08-ar-follow-up', 'sim-17-ar-aging-call-doc'],
  },
  'md-21': {
    order: 23,
    stageId: 'stage-5',
    priority: 'P1-Core',
    plannedLessons: 5,
    prereqs: ['md-18', 'md-19'],
    outcomes: ['Differentiate claim rejections from denials and classify root causes.', 'Decide between corrected claims and formal written appeals.'],
    sources: ['X12 Official CARC/RARC Lists (Pending Verification)', 'CMS Claims & Appeals Overview (Pending Verification)'],
    mappedAssessments: ['asmt-05-denials-ar', 'asmt-09-backend-rcm'],
    mappedSims: ['sim-07-denial-management', 'sim-18-denial-root-cause-appeals'],
  },
  'md-26': {
    order: 24,
    stageId: 'stage-6',
    priority: 'P1-Core',
    plannedLessons: 5,
    prereqs: ['md-01', 'md-04'],
    outcomes: ['Apply HIPAA Privacy, Security, and minimum-necessary principles.', 'Recognize fraud, waste, and abuse red flags conceptually.'],
    sources: ['HHS Summary of HIPAA Privacy Rule', 'OIG Compliance Guidance (Pending Verification)'],
  },
  'md-27': {
    order: 25,
    stageId: 'stage-6',
    priority: 'P2-Operational',
    plannedLessons: 4,
    prereqs: ['md-08', 'md-26'],
    outcomes: ['Design internal billing quality assurance checklists.', 'Document corrective action plans following audit findings.'],
    sources: ['CMS Program Integrity Resources (Pending Verification)'],
  },
  'md-29': {
    order: 26,
    stageId: 'stage-6',
    priority: 'P2-Operational',
    plannedLessons: 4,
    prereqs: ['md-18', 'md-19', 'md-21'],
    outcomes: ['Define core RCM KPIs such as clean claim rate, denial rate, and days in AR.', 'Explain denominators and limitations when interpreting benchmarks.'],
    sources: ['Academy Educational Synthesis (Formulas Clearly Labeled Illustrative)'],
  },
  'md-28': {
    order: 27,
    stageId: 'stage-6',
    priority: 'P2-Operational',
    plannedLessons: 4,
    prereqs: ['md-19', 'md-21', 'md-29'],
    outcomes: ['Identify workflow bottlenecks across front-end, mid-cycle, and back-end teams.', 'Prioritize root-cause prevention over repetitive rework.'],
    sources: ['Academy Educational Synthesis'],
  },
  'md-30': {
    order: 28,
    stageId: 'stage-6',
    priority: 'P2-Operational',
    plannedLessons: 3,
    prereqs: ['md-06', 'md-14'],
    outcomes: ['Compare roles of EHR/EMR and Practice Management systems.', 'Trace key data handoffs from scheduling to posting.'],
    sources: ['ONC Health IT Glossary (Pending Verification)'],
  },
  'md-31': {
    order: 29,
    stageId: 'stage-6',
    priority: 'P3-Specialized',
    plannedLessons: 3,
    prereqs: ['md-26', 'md-28', 'md-30'],
    outcomes: ['Evaluate safe, human-in-the-loop automation and AI applications in RCM.', 'Apply privacy/PHI and accuracy governance rules.'],
    sources: ['Academy AI Governance Principles'],
  },
  'md-32': {
    order: 30,
    stageId: 'stage-7',
    priority: 'P3-Specialized',
    plannedLessons: 6,
    prereqs: ['md-10', 'md-15'],
    outcomes: ['Recognize billing workflow variations across key clinical specialties.'],
    sources: ['Pending Specialty-Specific Official Sources'],
  },
  'md-33': {
    order: 31,
    stageId: 'stage-7',
    priority: 'P2-Operational',
    plannedLessons: 4,
    prereqs: ['md-04', 'md-15'],
    outcomes: ['Distinguish professional vs. facility/institutional billing rules, forms, and revenue components.'],
    sources: ['CMS Medicare Institutional & Professional Manuals (Pending Verification)'],
  },
  'md-34': {
    order: 32,
    stageId: 'stage-7',
    priority: 'P3-Specialized',
    plannedLessons: 5,
    prereqs: ['md-12', 'md-15'],
    outcomes: ['Identify unique documentation and billing considerations for telehealth, lab, radiology, and surgery.'],
    sources: ['CMS Telehealth & Ancillary Policy Notices (Time-Sensitive — Pending Verification)'],
  },
  'md-24': {
    order: 33,
    stageId: 'stage-7',
    priority: 'P2-Operational',
    plannedLessons: 5,
    prereqs: ['md-05', 'md-15'],
    outcomes: ['Compare Medicare, Medicaid, Medicare Advantage, and commercial payer operations clearly.'],
    sources: ['CMS.gov & Medicare.gov (US-Specific — Pending Verification)', 'Medicaid.gov & State Agencies (Pending Verification)'],
    mappedAssessments: ['asmt-10-auth-cred-payers'],
    mappedSims: ['sim-21-payer-programs-specialty-intake'],
  },
  'md-25': {
    order: 34,
    stageId: 'stage-7',
    priority: 'P3-Specialized',
    plannedLessons: 4,
    prereqs: ['md-05', 'md-15'],
    outcomes: ['Distinguish workers compensation, auto/liability, and third-party payers from standard health insurance.'],
    sources: ['State Workers\' Comp Authorities (Pending Verification)', 'State Insurance / MVA Resources (Pending Verification)'],
    mappedAssessments: ['asmt-10-auth-cred-payers'],
    mappedSims: ['sim-21-payer-programs-specialty-intake'],
  },
  'md-35': {
    order: 35,
    stageId: 'stage-7',
    priority: 'P3-Specialized',
    plannedLessons: 4,
    prereqs: ['md-04'],
    outcomes: ['Compare international health financing models without applying US regulations globally.'],
    sources: ['WHO Health Financing Principles', 'International Framework Comparisons'],
  },
  'md-36': {
    order: 36,
    stageId: 'stage-7',
    priority: 'P2-Operational',
    plannedLessons: 4,
    prereqs: ['md-01'],
    outcomes: ['Evaluate career pathways across US RCM, global remote markets (including Pakistan), and professional communication skills.'],
    sources: ['Academy Career Center Framework (No Fabricated Salary Claims)'],
  },
  'md-37': {
    order: 37,
    stageId: 'stage-7',
    priority: 'P3-Specialized',
    plannedLessons: 4,
    prereqs: ['md-28', 'md-29', 'md-36'],
    outcomes: ['Lead multidisciplinary RCM teams, audit programs, and vendor partnerships effectively.'],
    sources: ['Academy Leadership Curriculum Plan (Pending Authoring)'],
  },
};

export function buildBaseCurriculumPlans(lessons: UniversalLessonRecord[]): CurriculumDomainPlan[] {
  return MASTER_DOMAINS.map((domain) => {
    const meta = SEQUENCE_META[domain.id];
    const directLessons = lessons
      .filter((l) => l.taxonomy.domainId === domain.id)
      .map((l) => l.lessonId);
    const mappedLessonIds = Array.from(new Set([...(meta?.extraLessons ?? []), ...directLessons]));
    const hasPublished = mappedLessonIds.some(
      (id) => lessons.find((l) => l.lessonId === id)?.governance.contentStatus === 'published'
    );

    return {
      domainId: domain.id,
      sequenceOrder: meta?.order ?? domain.number,
      stageId: meta?.stageId ?? 'stage-7',
      displayLabel: domain.title,
      description: domain.summary,
      learningPurpose: `Develop structured ${domain.defaultDifficulty.toLowerCase()}-ready understanding of ${domain.title.toLowerCase()} with clear jurisdiction boundaries.`,
      subdomains: domain.categories.map((c) => c.title),
      prerequisiteDomainIds: meta?.prereqs ?? domain.prerequisiteDomainIds,
      plannedLearningOutcomes: meta?.outcomes ?? [
        `Demonstrate foundational competency in ${domain.title}.`,
      ],
      plannedLessonCount: meta?.plannedLessons ?? 4,
      mappedLessonIds,
      mappedAssessmentIds: meta?.mappedAssessments ?? [],
      mappedSimulationIds: meta?.mappedSims ?? [],
      priority: meta?.priority ?? 'P2-Operational',
      jurisdiction: domain.jurisdiction,
      payerApplicability: domain.payerApplicability,
      sourceRequirements: meta?.sources ?? ['Pending authoritative source assignment'],
      editorialReviewStatus: (hasPublished ? 'approved' : 'not-started') as CurriculumDomainPlan['editorialReviewStatus'],
      technicalReviewStatus: (hasPublished ? 'pending' : 'not-started') as CurriculumDomainPlan['technicalReviewStatus'],
      lastReviewedDate: hasPublished ? '2026-12-23' : null,
      nextReviewDate: hasPublished ? '2027-06-23' : null,
      authorOwner: hasPublished ? 'Global RCM Academy Editorial Team' : 'Unassigned',
      reviewerOwner: 'Pending Assignment',
    };
  }).sort((a, b) => a.sequenceOrder - b.sequenceOrder);
}

export function deriveDomainStatus(
  plan: CurriculumDomainPlan,
  lessons: UniversalLessonRecord[]
): CurriculumStatus {
  const mapped = plan.mappedLessonIds
    .map((id) => lessons.find((l) => l.lessonId === id))
    .filter((l): l is UniversalLessonRecord => Boolean(l));

  if (mapped.length === 0) {
    if (plan.statusOverride === 'not-started' || plan.statusOverride === 'planned' || plan.statusOverride === 'in-progress') {
      return plan.statusOverride;
    }
    return plan.priority === 'P0-Foundational' || plan.priority === 'P1-Core' ? 'planned' : 'not-started';
  }

  const pubCount = mapped.filter((l) => l.governance.contentStatus === 'published').length;
  const reviewCount = mapped.filter((l) => l.governance.contentStatus === 'in-review').length;
  const draftCount = mapped.filter((l) => l.governance.contentStatus === 'draft').length;
  const needsVer = mapped.filter((l) => l.governance.contentStatus === 'needs-verification').length;

  if (needsVer > 0) return 'needs-revision';
  if (pubCount >= plan.plannedLessonCount) return 'published';
  if (pubCount > 0) return 'in-progress';
  if (reviewCount > 0) return 'editorial-review';
  if (draftCount > 0) return 'draft';
  return plan.statusOverride ?? 'planned';
}

export function computeCurriculumCoverage(
  plans: CurriculumDomainPlan[],
  lessons: UniversalLessonRecord[]
): ComputedDomainCoverage[] {
  const validDomainIds = new Set(MASTER_DOMAINS.map((d) => d.id));
  return plans.map((plan) => {
    const domain = MASTER_DOMAINS.find((d) => d.id === plan.domainId);
    const mapped = plan.mappedLessonIds
      .map((id) => lessons.find((l) => l.lessonId === id))
      .filter((l): l is UniversalLessonRecord => Boolean(l));

    const publishedLessonCount = mapped.filter((l) => l.governance.contentStatus === 'published').length;
    const draftLessonCount = mapped.filter((l) => l.governance.contentStatus === 'draft').length;
    const awaitingReviewLessonCount = mapped.filter(
      (l) => l.governance.contentStatus === 'in-review' || l.governance.contentStatus === 'needs-verification'
    ).length;

    const completionPercent = Math.min(
      100,
      Math.round((publishedLessonCount / Math.max(1, plan.plannedLessonCount)) * 100)
    );
    const missingPrerequisites = plan.prerequisiteDomainIds.filter((pid) => !validDomainIds.has(pid));
    const hasSourceGap =
      plan.sourceRequirements.length === 0 ||
      plan.sourceRequirements.some((s) => s.toLowerCase().includes('pending'));

    return {
      plan,
      domainTitle: domain?.title ?? plan.displayLabel,
      domainSlug: domain?.slug ?? plan.domainId,
      departmentGroup: domain?.departmentGroup ?? 'General',
      taxonomyConceptsCount: TAXONOMY_CONCEPTS.filter((c) => c.domainId === plan.domainId).length,
      existingLessonCount: mapped.length,
      publishedLessonCount,
      draftLessonCount,
      awaitingReviewLessonCount,
      completionPercent,
      derivedStatus: deriveDomainStatus(plan, lessons),
      missingPrerequisites,
      hasSourceGap,
    };
  });
}
