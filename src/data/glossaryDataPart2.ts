import type { GlossaryRecord } from '../types/glossary';
import { SRC_ACADEMY, SRC_CMS_GLOSSARY, SRC_HCG, SRC_WHO } from './glossaryDataPart1';

const BASE_GOV = {
  contentStatus: 'published' as const,
  author: 'Global RCM Academy Editorial Draft',
  reviewer: 'Pending Certified Subject-Matter Review',
  lastVerifiedDate: '2026-12-22',
  nextReviewDate: '2027-06-22',
};

const CIT_CMS = {
  id: 'cit-gloss-cms-2',
  title: 'CMS Coding & Billing Overview',
  publisher: 'Centers for Medicare & Medicaid Services',
  url: 'https://www.cms.gov/medicare/coding-billing',
  publishedDate: '2025-02-01',
  lastReviewedDate: '2026-11-15',
  jurisdiction: 'United States' as const,
};

const CIT_WHO = {
  id: 'cit-gloss-who-2',
  title: 'WHO Classifications & Health Financing',
  publisher: 'World Health Organization',
  url: 'https://www.who.int/standards/classifications/classification-of-diseases',
  publishedDate: '2024-11-01',
  lastReviewedDate: '2026-11-10',
  jurisdiction: 'Global' as const,
};

const CIT_HCG = {
  id: 'cit-gloss-hcg-2',
  title: 'HealthCare.gov Glossary',
  publisher: 'U.S. Centers for Medicare & Medicaid Services',
  url: 'https://www.healthcare.gov/glossary/',
  publishedDate: '2025-01-10',
  lastReviewedDate: '2026-10-22',
  jurisdiction: 'United States' as const,
};

export const GLOSSARY_PART_2: GlossaryRecord[] = [
  {
    id: 'term-medical-billing',
    slug: 'medical-billing',
    term: 'Medical Billing',
    letter: 'M',
    altNames: ['Healthcare Billing', 'Claims Billing'],
    domain: 'Medical Billing Fundamentals',
    taxonomyDomainIds: ['md-01'],
    taxonomyCategoryIds: ['cat-01-a'],
    level: 'Absolute Beginner',
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'The administrative process of preparing, submitting, tracking, and reconciling claims and balances for completed healthcare services.',
    beginnerExplanation:
      'Medical billing turns a completed doctor visit into an accurate invoice, sends it to the right payer, checks the reply, and settles any leftover balance.',
    detailedExplanation:
      'Medical billing connects clinical encounter outputs to financial ledgers through charge review, claim scrubbing, electronic submission, remittance posting, denial investigation, and transparent patient billing.',
    operationalContext:
      'Core back-end operational function collaborating closely with patient access and medical coding teams.',
    practicalExample:
      'Simplified fictional example: A biller catches a mistyped member ID during scrubbing before sending the claim, keeping the account on schedule.',
    relatedTermIds: ['term-medical-coding', 'term-rcm', 'term-claim', 'term-clean-claim'],
    linkedLessonIds: ['ule-001', 'ule-003'],
    linkedLearningPathIds: ['path-rcm-starter'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY, SRC_ACADEMY],
    ...BASE_GOV,
  },
  {
    id: 'term-medical-coding',
    slug: 'medical-coding',
    term: 'Medical Coding',
    letter: 'M',
    altNames: ['Clinical Coding', 'Diagnostic and Procedural Coding'],
    domain: 'Medical Coding Fundamentals',
    taxonomyDomainIds: ['md-08'],
    taxonomyCategoryIds: ['cat-08-a'],
    level: 'Absolute Beginner',
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'The translation of clinical documentation into standardized alphanumeric codes describing diagnoses, procedures, and services delivered.',
    beginnerExplanation:
      'Medical coders read the doctor’s notes and convert long medical descriptions into universal short codes so hospitals, researchers, and payers all speak the same language.',
    detailedExplanation:
      'Medical coding applies official classification guidelines strictly based on documented provider records—supporting care analytics, quality reporting, public health statistics, and compliant claim adjudication.',
    operationalContext:
      'Mid-cycle discipline kept independent from payment pressure to preserve documentation integrity.',
    practicalExample:
      'Conceptual illustration: A coder assigns standardized diagnosis categories explaining why care happened and service categories explaining what care occurred—without inventing undocumented details.',
    relatedTermIds: ['term-medical-billing', 'term-icd-10-cm', 'term-cpt', 'term-hcpcs'],
    linkedLessonIds: ['ule-003'],
    linkedLearningPathIds: ['path-coding-claims'],
    citation: CIT_WHO,
    sources: [SRC_WHO, SRC_ACADEMY],
    ...BASE_GOV,
  },
  {
    id: 'term-revenue-cycle',
    slug: 'revenue-cycle',
    term: 'Revenue Cycle',
    letter: 'R',
    altNames: ['Care-to-Cash Cycle', 'Patient-to-Payment Lifecycle'],
    domain: 'Medical Billing Fundamentals',
    taxonomyDomainIds: ['md-01'],
    taxonomyCategoryIds: ['cat-01-a'],
    level: 'Absolute Beginner',
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'The repeating sequence of administrative and clinical steps moving a patient encounter from scheduling through final balance resolution.',
    beginnerExplanation:
      'The revenue cycle is the step-by-step path every visit follows—from booking an appointment all the way to closing out the bill and reviewing results.',
    detailedExplanation:
      'Grouped into front-end access, mid-cycle documentation and coding, and back-end claims, remittance, AR follow-up, and analytics—forming a continuous feedback loop.',
    operationalContext:
      'Visualized as the nine-stage operational map anchoring cross-departmental coordination.',
    practicalExample:
      'Simplified overview: Lessons learned from Stage 9 reporting help front-desk teams improve Stage 2 verification on future visits.',
    relatedTermIds: ['term-rcm', 'term-medical-billing', 'term-ar'],
    linkedLessonIds: ['ule-002', 'ule-004'],
    linkedLearningPathIds: ['path-rcm-starter'],
    citation: CIT_WHO,
    sources: [SRC_WHO, SRC_ACADEMY],
    ...BASE_GOV,
  },
  {
    id: 'term-claim',
    slug: 'claim',
    term: 'Claim',
    letter: 'C',
    altNames: ['Healthcare Claim', 'Medical Claim', 'Insurance Claim'],
    domain: 'Claims Management',
    taxonomyDomainIds: ['md-15', 'md-17'],
    taxonomyCategoryIds: ['cat-15-a', 'cat-17-a'],
    level: 'Absolute Beginner',
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'A standardized request submitted by a healthcare provider (or patient) asking a payer to evaluate and reimburse covered services.',
    beginnerExplanation:
      'A claim is the official itemized invoice sent to a health plan listing who gave the care, who received it, why it was needed, and what service happened.',
    detailedExplanation:
      'In the United States, claims are routinely transmitted electronically via standardized transaction sets (or on structured forms such as CMS-1500 for professionals and UB-04 for facilities).',
    operationalContext:
      'Core administrative document transitioning care delivery into payer adjudication.',
    practicalExample:
      'Simplified fictional example: After a clinic visit, the billing team submits an electronic claim rather than sending an informal narrative email.',
    relatedTermIds: ['term-clean-claim', 'term-cms-1500', 'term-ub-04', 'term-payer'],
    linkedLessonIds: ['ule-001', 'ule-004'],
    linkedLearningPathIds: ['path-coding-claims'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY, SRC_ACADEMY],
    ...BASE_GOV,
  },
  {
    id: 'term-payer',
    slug: 'payer',
    term: 'Payer',
    letter: 'P',
    altNames: ['Health Insurance Payer', 'Third-Party Payer', 'Insurer'],
    domain: 'Health Insurance',
    taxonomyDomainIds: ['md-05', 'md-24'],
    taxonomyCategoryIds: ['cat-05-b'],
    level: 'Absolute Beginner',
    jurisdiction: 'Global',
    payerApplicability: ['Commercial', 'Medicare', 'Medicaid', 'Medicare Advantage', 'All Payers'],
    oneLineDefinition:
      'A public program, commercial insurer, or employer-sponsored plan that finances health benefits, reviews claims, and reimburses covered care.',
    beginnerExplanation:
      'The payer is the organization behind a patient’s health coverage card that checks plan rules and pays its share of an approved medical bill.',
    detailedExplanation:
      'Payers administer enrollment, provider network contracts, coverage policies, claim adjudication, allowed-amount pricing, and remittance communication—varying markedly between multi-payer and single-payer countries.',
    operationalContext:
      'Referenced across eligibility checks, claim routing, fee-schedule reconciliation, and AR follow-up.',
    practicalExample:
      'Simplified comparison: Commercial employer plans, public programs, and self-funded health plans all act as payers with distinct policies.',
    relatedTermIds: ['term-provider', 'term-claim', 'term-eob', 'term-allowed-amount'],
    linkedLessonIds: ['ule-005'],
    linkedLearningPathIds: ['path-rcm-starter'],
    citation: CIT_HCG,
    sources: [SRC_HCG, SRC_WHO],
    ...BASE_GOV,
  },
  {
    id: 'term-provider',
    slug: 'provider',
    term: 'Provider',
    letter: 'P',
    altNames: ['Healthcare Provider', 'Rendering Entity', 'Billing Entity'],
    domain: 'Medical Billing Fundamentals',
    taxonomyDomainIds: ['md-04', 'md-23'],
    taxonomyCategoryIds: ['cat-04-b', 'cat-23-a'],
    level: 'Absolute Beginner',
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'A licensed individual practitioner, clinic, hospital, or healthcare organization authorized to deliver medical care and bill for services.',
    beginnerExplanation:
      'A provider is the doctor, clinician, clinic, or hospital that delivers care to the patient.',
    detailedExplanation:
      'Administrative billing often distinguishes between the rendering provider (the clinician performing care) and the billing provider (the legal entity receiving payment). In the US, both carry unique National Provider Identifiers.',
    operationalContext:
      'Verified during credentialing, enrollment, and claim creation.',
    practicalExample:
      'Simplified example: A physical therapist treats a patient (rendering provider) while the outpatient clinic group submits the claim (billing provider).',
    relatedTermIds: ['term-npi', 'term-payer', 'term-claim'],
    linkedLessonIds: ['ule-001', 'ule-005'],
    linkedLearningPathIds: ['path-rcm-starter'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY],
    ...BASE_GOV,
  },
  {
    id: 'term-copayment',
    slug: 'copayment-copay',
    term: 'Copayment',
    abbreviation: 'Copay',
    letter: 'C',
    altNames: ['Flat Fee Visit Share', 'Fixed Member Fee'],
    pronunciation: 'KOH-pay-ment',
    domain: 'Eligibility & Benefits',
    taxonomyDomainIds: ['md-05', 'md-07'],
    taxonomyCategoryIds: ['cat-05-b', 'cat-07-a'],
    level: 'Absolute Beginner',
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare Advantage'],
    oneLineDefinition:
      'A fixed, flat dollar fee a covered patient pays for a specific type of healthcare visit or prescription according to plan terms.',
    beginnerExplanation:
      'A copay is a predictable flat dollar amount—like paying a set fee at check-in for a routine clinic visit—regardless of the visit’s total negotiated cost.',
    detailedExplanation:
      'Unlike percentage-based coinsurance, copayments remain fixed amounts defined by service category (e.g., primary care vs. specialist vs. urgent care). Always confirm active amounts during eligibility checks.',
    operationalContext:
      'Frequently verified prior to arrival and collected transparently at check-in when permitted by plan rules.',
    practicalExample:
      'Simplified fictional example: A member checks in for a fictional primary care visit and pays the flat copayment listed on their verified benefit summary.',
    relatedTermIds: ['term-deductible', 'term-coinsurance', 'term-eligibility'],
    linkedLessonIds: ['ule-005'],
    linkedLearningPathIds: ['path-rcm-starter'],
    citation: CIT_HCG,
    sources: [SRC_HCG],
    jurisdictionNote: 'Common US benefit-design mechanism; dollar amounts vary by plan.',
    ...BASE_GOV,
  },
  {
    id: 'term-eligibility',
    slug: 'eligibility',
    term: 'Eligibility',
    letter: 'E',
    altNames: ['Coverage Eligibility', 'Active Member Status'],
    domain: 'Eligibility & Benefits',
    taxonomyDomainIds: ['md-07'],
    taxonomyCategoryIds: ['cat-07-a'],
    level: 'Beginner',
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'Confirmation that a patient has active, valid healthcare coverage or entitlement under a specific plan on the date of service.',
    beginnerExplanation:
      'Checking eligibility simply means making sure the patient’s insurance or public coverage is actually turned "on" for the day of their appointment.',
    detailedExplanation:
      'Eligibility verification precedes benefit detail review—confirming subscriber identity, policy effective and termination dates, and plan status before care is rendered.',
    operationalContext:
      'Primary front-end control preventing avoidable coverage denials.',
    practicalExample:
      'Simplified fictional example: Verifying eligibility before a January visit detects that a patient switched employers and avoids billing an inactive plan.',
    relatedTermIds: ['term-benefits-verification', 'term-prior-auth', 'term-denial'],
    linkedLessonIds: ['ule-002', 'ule-004'],
    linkedLearningPathIds: ['path-rcm-starter'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY, SRC_ACADEMY],
    ...BASE_GOV,
  },
  {
    id: 'term-benefits-verification',
    slug: 'benefits-verification-bv',
    term: 'Benefits Verification',
    abbreviation: 'BV',
    letter: 'B',
    altNames: ['EV/BV', 'Insurance Benefits Check', 'Coverage Details Review'],
    domain: 'Eligibility & Benefits',
    taxonomyDomainIds: ['md-07'],
    taxonomyCategoryIds: ['cat-07-a'],
    level: 'Beginner',
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare Advantage', 'Medicaid'],
    oneLineDefinition:
      'The pre-service review of specific plan benefits—including deductibles, copays, coinsurance, visit limits, and authorization rules—after confirming active eligibility.',
    beginnerExplanation:
      'Eligibility asks "Is coverage active today?" Benefits verification goes one step deeper and asks "What exactly does the plan cover, and how much might the patient owe?"',
    detailedExplanation:
      'Benefits verification documents cost-sharing status, in-network vs. out-of-network terms, referral/prior authorization requirements, and exclusions via electronic inquiries (EDI 270/271) or payer portals.',
    operationalContext:
      'Enables accurate pre-service estimates and reduces surprise patient bills.',
    practicalExample:
      'Simplified fictional example: Before physical therapy starts, the team checks remaining annual visit allowances and whether a referral is required.',
    relatedTermIds: ['term-eligibility', 'term-prior-auth', 'term-deductible', 'term-copayment'],
    linkedLessonIds: ['ule-004', 'ule-005'],
    linkedLearningPathIds: ['path-rcm-starter'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY],
    jurisdictionNote: 'Detail-level benefit verification workflows are especially prominent in US multi-payer settings.',
    ...BASE_GOV,
  },
  {
    id: 'term-rejection',
    slug: 'rejection',
    term: 'Rejection',
    letter: 'R',
    altNames: ['Front-End Rejection', 'Clearinghouse Rejection', 'Pre-Adjudication Stop'],
    domain: 'Claims Management',
    taxonomyDomainIds: ['md-17'],
    taxonomyCategoryIds: ['cat-17-a'],
    level: 'Beginner',
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'A pre-adjudication stop issued when a submitted claim contains formatting errors, missing required data, or invalid identifiers before payer review.',
    beginnerExplanation:
      'A rejection is like a post office returning an envelope missing a street number before the insurance company ever opens or reads the claim.',
    detailedExplanation:
      'Rejections do not appear on ERA/EOB remittances; they are reported on clearinghouse or payer front-end acknowledgments and can typically be corrected and resubmitted immediately without an appeal.',
    operationalContext:
      'Worked daily to preserve timely filing windows and maintain high clean claim rates.',
    practicalExample:
      'Simplified fictional example: A claim missing two digits in the subscriber ID is flagged on the daily acknowledgment report so the biller corrects and retransmits it.',
    relatedTermIds: ['term-denial', 'term-clearinghouse', 'term-clean-claim'],
    linkedLessonIds: ['ule-001'],
    linkedLearningPathIds: ['path-coding-claims'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY, SRC_ACADEMY],
    jurisdictionNote: 'Standard US electronic acknowledgment distinction.',
    ...BASE_GOV,
  },
  {
    id: 'term-charge-entry',
    slug: 'charge-entry',
    term: 'Charge Entry',
    letter: 'C',
    altNames: ['Charge Capture Entry', 'Encounter Charge Posting'],
    domain: 'Claims Management',
    taxonomyDomainIds: ['md-14'],
    taxonomyCategoryIds: ['cat-14-a'],
    level: 'Beginner',
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'The step of recording verified service lines, units, modifiers, dates of service, and linked diagnoses into the billing system prior to claim generation.',
    beginnerExplanation:
      'Charge entry is carefully entering the verified list of services delivered during an appointment into the billing software so a claim can be created.',
    detailedExplanation:
      'Accurate charge entry reconciles encounter sheets or EHR charge-capture feeds against signed documentation—confirming rendering provider, service location, units, and charge completeness before scrubbing.',
    operationalContext:
      'Bridges mid-cycle coding completion to back-end claim generation.',
    practicalExample:
      'Simplified fictional example: After a provider signs a clinic visit note, the billing specialist confirms the captured date, location, and units match the record before queuing the claim.',
    relatedTermIds: ['term-claim', 'term-medical-billing', 'term-payment-posting'],
    linkedLessonIds: ['ule-001', 'ule-004'],
    linkedLearningPathIds: ['path-coding-claims'],
    citation: CIT_CMS,
    sources: [SRC_ACADEMY, SRC_CMS_GLOSSARY],
    ...BASE_GOV,
  },
  {
    id: 'term-payment-posting',
    slug: 'payment-posting',
    term: 'Payment Posting',
    letter: 'P',
    altNames: ['Remittance Posting', 'Cash Application'],
    domain: 'Payment Posting',
    taxonomyDomainIds: ['md-18'],
    taxonomyCategoryIds: ['cat-18-a'],
    level: 'Beginner',
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'Recording insurer payments, contractual adjustments, patient payments, and denial codes into the billing ledger so balances match actual bank deposits.',
    beginnerExplanation:
      'Payment posting updates each patient’s account ledger to show what the insurer paid, what gets adjusted off under contract, and what—if anything—still remains open.',
    detailedExplanation:
      'Executed via automated ERA (835) imports or manual EOB entry, disciplined payment posting reconciles daily postings to EFT/bank deposits and routes zero-pay or underpaid lines promptly to AR teams.',
    operationalContext:
      'Essential financial accuracy gate preventing erroneous patient statements and hidden aging.',
    practicalExample:
      'Simplified fictional example: The poster reconciles a bank deposit against the remittance file, posts the payer payment and adjustment, and flags one unpaid line for AR review.',
    relatedTermIds: ['term-era', 'term-eob', 'term-allowed-amount', 'term-ar'],
    linkedLessonIds: ['ule-001', 'ule-004'],
    linkedLearningPathIds: ['path-rcm-starter', 'path-coding-claims'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY, SRC_ACADEMY],
    ...BASE_GOV,
  },
  {
    id: 'term-cms-1500',
    slug: 'cms-1500-claim-form',
    term: 'CMS-1500 Claim Form',
    abbreviation: 'CMS-1500',
    letter: 'C',
    altNames: ['Professional Claim Form', 'HCFA-1500 (legacy)'],
    domain: 'Claims Management',
    taxonomyDomainIds: ['md-15'],
    taxonomyCategoryIds: ['cat-15-a'],
    level: 'Beginner',
    jurisdiction: 'United States',
    payerApplicability: ['Medicare', 'Medicaid', 'Commercial', 'All Payers'],
    oneLineDefinition:
      'The standard US paper claim form (analogous to electronic 837P) used by individual practitioners and clinics to bill professional healthcare services.',
    beginnerExplanation:
      'Think of CMS-1500 as the standard layout doctors’ offices use for outpatient visit bills—even though most clinics now send the electronic equivalent instead of paper.',
    detailedExplanation:
      'Maintained by the National Uniform Claim Committee (NUCC), CMS-1500 captures patient demographics, payer details, diagnosis pointers, service dates, place of service, rendering/billing NPIs, and charges for non-institutional claims.',
    operationalContext:
      'Foundational mental model for understanding field mappings inside electronic 837P professional claims.',
    practicalExample:
      'Conceptual distinction: A physician clinic submits professional claims on CMS-1500/837P, whereas a hospital submits facility charges on UB-04/837I.',
    relatedTermIds: ['term-ub-04', 'term-claim', 'term-npi', 'term-edi'],
    linkedLessonIds: ['ule-001'],
    linkedLearningPathIds: ['path-coding-claims'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY],
    jurisdictionNote: 'United States professional billing standard only.',
    ...BASE_GOV,
  },
  {
    id: 'term-ub-04',
    slug: 'ub-04-claim-form',
    term: 'UB-04 Claim Form',
    abbreviation: 'UB-04',
    letter: 'U',
    altNames: ['CMS-1450', 'Institutional Claim Form', 'Facility Claim Form'],
    domain: 'Claims Management',
    taxonomyDomainIds: ['md-15', 'md-33'],
    taxonomyCategoryIds: ['cat-15-a'],
    level: 'Intermediate',
    jurisdiction: 'United States',
    payerApplicability: ['Medicare', 'Medicaid', 'Commercial', 'All Payers'],
    oneLineDefinition:
      'The standard US institutional claim form (CMS-1450; electronic 837I) used by hospitals and facilities to bill inpatient and outpatient facility services.',
    beginnerExplanation:
      'While a doctor’s office uses CMS-1500 for professional fees, hospitals use UB-04 to bill for the building, nursing care, equipment, and facility stay.',
    detailedExplanation:
      'Governed via the National Uniform Billing Committee (NUBC), UB-04 organizes institutional charges using revenue codes, admission/discharge indicators, condition codes, and facility identifiers distinct from professional billing.',
    operationalContext:
      'Core distinction separating hospital/facility billing workflows from physician-group billing.',
    practicalExample:
      'Conceptual illustration: One hospital surgery may generate a UB-04 for the hospital operating room and separate CMS-1500 claims for the surgeon and anesthesiologist.',
    relatedTermIds: ['term-cms-1500', 'term-claim', 'term-edi'],
    linkedLessonIds: ['ule-001'],
    linkedLearningPathIds: ['path-coding-claims'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY],
    jurisdictionNote: 'United States institutional/facility billing standard only.',
    ...BASE_GOV,
  },
  {
    id: 'term-icd-10-cm',
    slug: 'icd-10-cm',
    term: 'International Classification of Diseases, 10th Revision, Clinical Modification',
    abbreviation: 'ICD-10-CM',
    letter: 'I',
    altNames: ['Diagnosis Classification System', 'US Clinical Modification'],
    domain: 'ICD-10-CM',
    taxonomyDomainIds: ['md-09', 'md-08'],
    taxonomyCategoryIds: ['cat-08-a'],
    level: 'Beginner',
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'The official US clinical diagnosis classification system used to report diseases, injuries, symptoms, and reasons for healthcare encounters.',
    beginnerExplanation:
      'ICD-10-CM is the official catalog answering "Why did the patient need care?" Official code values and annual updates must always be checked in authorized government manuals.',
    detailedExplanation:
      'Adapted from the World Health Organization’s ICD framework for United States morbidity reporting, ICD-10-CM is updated annually and maintained externally by federal cooperating agencies. This educational entry explains its general purpose only—no specific code values or coding instructions are reproduced here.',
    operationalContext:
      'Supports medical-necessity communication, epidemiology, and clinical reporting across US care settings.',
    practicalExample:
      'Conceptual scope: Diagnosis classifications communicate the patient’s documented condition; coders always consult the current effective-year official manual for actual code selection.',
    relatedTermIds: ['term-medical-coding', 'term-cpt', 'term-medical-necessity'],
    linkedLessonIds: ['ule-003'],
    linkedLearningPathIds: ['path-coding-claims'],
    citation: CIT_WHO,
    sources: [SRC_WHO, SRC_CMS_GLOSSARY],
    jurisdictionNote: 'ICD-10-CM is the US clinical modification. Other nations use national modifications or WHO ICD-11; verify effective fiscal year externally.',
    ...BASE_GOV,
  },
  {
    id: 'term-cpt',
    slug: 'cpt-procedure-classification',
    term: 'Current Procedural Terminology',
    abbreviation: 'CPT',
    letter: 'C',
    altNames: ['Outpatient Procedure Code Set', 'Professional Service Classification'],
    domain: 'CPT',
    taxonomyDomainIds: ['md-10', 'md-08'],
    taxonomyCategoryIds: ['cat-08-a'],
    level: 'Beginner',
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'A proprietary standardized code set used in the United States to report medical, surgical, and diagnostic services and procedures.',
    beginnerExplanation:
      'While diagnosis codes answer "why" care happened, CPT broadly answers "what service or procedure did the clinician perform?" Official code descriptions are licensed externally.',
    detailedExplanation:
      'CPT is developed and maintained externally by the American Medical Association (AMA) and updated annually. Global RCM Academy describes its general administrative purpose only and never reproduces proprietary CPT code lists, descriptions, or fee-schedule values.',
    operationalContext:
      'Used alongside diagnosis classifications on professional and outpatient claims in US healthcare.',
    practicalExample:
      'Compliance rule: Learners and operational coders must always reference licensed current-year official CPT manuals rather than memory or unverified summaries.',
    relatedTermIds: ['term-medical-coding', 'term-icd-10-cm', 'term-hcpcs'],
    linkedLessonIds: ['ule-003'],
    linkedLearningPathIds: ['path-coding-claims'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY, SRC_ACADEMY],
    jurisdictionNote: 'US proprietary code set maintained by the AMA; not reproduced here. International systems use distinct procedure classifications.',
    ...BASE_GOV,
  },
  {
    id: 'term-hcpcs',
    slug: 'hcpcs-level-ii',
    term: 'Healthcare Common Procedure Coding System Level II',
    abbreviation: 'HCPCS',
    letter: 'H',
    altNames: ['HCPCS Level II', 'Supplies and Equipment Code Set'],
    pronunciation: 'HICK-picks',
    domain: 'HCPCS',
    taxonomyDomainIds: ['md-11', 'md-08'],
    taxonomyCategoryIds: ['cat-08-a'],
    level: 'Intermediate',
    jurisdiction: 'United States',
    payerApplicability: ['Medicare', 'Medicaid', 'Commercial'],
    oneLineDefinition:
      'A US standardized coding system identifying medical supplies, durable medical equipment, ambulance services, and certain non-physician items or drugs.',
    beginnerExplanation:
      'HCPCS Level II complements procedure codes by identifying items, supplies, equipment, and services that are not covered in standard physician-procedure lists.',
    detailedExplanation:
      'Maintained externally by CMS, HCPCS Level II undergoes periodic updates. This entry provides high-level orientation only—always verify active descriptors and payer coverage rules directly through official CMS publications.',
    operationalContext:
      'Commonly used in durable medical equipment, infusion, ambulance, and outpatient clinic billing.',
    practicalExample:
      'Conceptual scope: A clinic reporting a documented supply or equipment item references official current-year HCPCS publications for valid descriptors and coverage criteria.',
    relatedTermIds: ['term-cpt', 'term-icd-10-cm', 'term-medical-coding'],
    linkedLessonIds: ['ule-003'],
    linkedLearningPathIds: ['path-coding-claims'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY],
    jurisdictionNote: 'US federal coding system administered by CMS; active code tables must be verified externally.',
    ...BASE_GOV,
  },
  {
    id: 'term-medical-necessity',
    slug: 'medical-necessity',
    term: 'Medical Necessity',
    letter: 'M',
    altNames: ['Clinical Necessity', 'Reasonable and Necessary Criterion'],
    domain: 'Compliance & Coding',
    taxonomyDomainIds: ['md-12', 'md-26'],
    taxonomyCategoryIds: ['cat-12-b', 'cat-26-a'],
    level: 'Intermediate',
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'The coverage principle requiring healthcare services to be reasonable, clinically appropriate, and supported by documented diagnoses consistent with accepted standards.',
    beginnerExplanation:
      'Medical necessity asks a simple question: "Does the doctor’s note clearly show why this patient genuinely needed this test or treatment?"',
    detailedExplanation:
      'In claim adjudication, payers review whether reported services align logically with documented diagnosis classifications and applicable coverage policies. Official coverage criteria vary by payer, program, and jurisdiction—consult published payer policies externally.',
    operationalContext:
      'Connects clinical documentation integrity, diagnosis-to-procedure linkage, and prior authorization.',
    practicalExample:
      'Compliance anchor: Never select an unsupported diagnosis solely to satisfy a payer coverage edit—documented clinical findings must govern every reported code.',
    relatedTermIds: ['term-icd-10-cm', 'term-prior-auth', 'term-denial', 'term-appeal'],
    linkedLessonIds: ['ule-003'],
    linkedLearningPathIds: ['path-coding-claims', 'path-governance-leadership'],
    citation: CIT_HCG,
    sources: [SRC_HCG, SRC_CMS_GLOSSARY],
    jurisdictionNote: 'Specific coverage determinations vary by Medicare, Medicaid, commercial policy, and national law.',
    ...BASE_GOV,
  },
];
