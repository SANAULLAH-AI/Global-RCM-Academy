import type { GlossaryRecord, GlossarySourceReference } from '../types/glossary';

export const SRC_CMS_GLOSSARY: GlossarySourceReference = {
  id: 'src-gloss-cms',
  title: 'CMS Glossary & Administrative Terminology',
  publisher: 'Centers for Medicare & Medicaid Services',
  url: 'https://www.cms.gov/glossary',
  sourceType: 'official-regulatory',
  jurisdiction: 'United States',
  publishedDate: '2025-02-01',
  lastReviewedDate: '2026-10-20',
};

export const SRC_HCG: GlossarySourceReference = {
  id: 'src-gloss-hcg',
  title: 'HealthCare.gov Glossary of Coverage Terms',
  publisher: 'U.S. Centers for Medicare & Medicaid Services',
  url: 'https://www.healthcare.gov/glossary/',
  sourceType: 'official-regulatory',
  jurisdiction: 'United States',
  publishedDate: '2025-01-10',
  lastReviewedDate: '2026-10-22',
};

export const SRC_WHO: GlossarySourceReference = {
  id: 'src-gloss-who',
  title: 'WHO Health Financing & Classifications',
  publisher: 'World Health Organization',
  url: 'https://www.who.int/health-topics/health-financing',
  sourceType: 'standards-organization',
  jurisdiction: 'Global',
  publishedDate: '2024-11-01',
  lastReviewedDate: '2026-11-01',
};

export const SRC_X12: GlossarySourceReference = {
  id: 'src-gloss-x12',
  title: 'X12 Official Standards & Code Lists',
  publisher: 'X12 Standards Committee',
  url: 'https://x12.org/codes',
  sourceType: 'standards-organization',
  jurisdiction: 'United States',
  publishedDate: '2025-01-01',
  lastReviewedDate: '2026-11-08',
};

export const SRC_ACADEMY: GlossarySourceReference = {
  id: 'src-gloss-academy',
  title: 'Global RCM Academy Original Educational Synthesis',
  publisher: 'Global RCM Academy',
  url: 'https://www.cms.gov/medicare/coding-billing',
  sourceType: 'educational-synthesis',
  jurisdiction: 'Global',
  publishedDate: '2026-12-22',
  lastReviewedDate: '2026-12-22',
  note: 'Original plain-language explanation prepared for educational orientation.',
};

const BASE_GOVERNANCE = {
  contentStatus: 'published' as const,
  author: 'Global RCM Academy Editorial Draft',
  reviewer: 'Pending Certified Subject-Matter Review',
  lastVerifiedDate: '2026-12-22',
  nextReviewDate: '2027-06-22',
};

const CIT_CMS = {
  id: 'cit-gloss-cms',
  title: 'CMS Glossary & Billing Terminology',
  publisher: 'Centers for Medicare & Medicaid Services',
  url: 'https://www.cms.gov/glossary',
  publishedDate: '2025-02-01',
  lastReviewedDate: '2026-10-20',
  jurisdiction: 'United States' as const,
};

const CIT_HCG = {
  id: 'cit-gloss-hcg',
  title: 'HealthCare.gov Glossary of Coverage Terms',
  publisher: 'U.S. Centers for Medicare & Medicaid Services',
  url: 'https://www.healthcare.gov/glossary/',
  publishedDate: '2025-01-10',
  lastReviewedDate: '2026-10-22',
  jurisdiction: 'United States' as const,
};

const CIT_WHO = {
  id: 'cit-gloss-who',
  title: 'WHO Health Financing & Classifications',
  publisher: 'World Health Organization',
  url: 'https://www.who.int/health-topics/health-financing',
  publishedDate: '2024-11-01',
  lastReviewedDate: '2026-11-01',
  jurisdiction: 'Global' as const,
};

export const GLOSSARY_PART_1: GlossaryRecord[] = [
  {
    id: 'term-ar',
    slug: 'accounts-receivable-ar',
    term: 'Accounts Receivable',
    abbreviation: 'AR',
    letter: 'A',
    altNames: ['A/R', 'Receivables', 'Unpaid Balances'],
    pronunciation: 'uh-KOWNTS rih-SEE-vuh-bul',
    domain: 'Accounts Receivable',
    taxonomyDomainIds: ['md-19'],
    taxonomyCategoryIds: ['cat-19-a'],
    level: 'Beginner',
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'Total unpaid balances owed to a healthcare provider by payers or patients for services already rendered.',
    beginnerExplanation:
      'Whenever a clinic delivers a visit and has not yet received full payment from the insurer or patient, that open dollar amount sits in Accounts Receivable—like an "awaiting payment" ledger.',
    detailedExplanation:
      'Accounts Receivable represents pending revenue tracked across aging intervals (commonly 0–30, 31–60, 61–90, 91–120, and 120+ days from service or billing date). Monitoring aging distribution highlights collection bottlenecks before timely filing deadlines expire.',
    operationalContext:
      'Reviewed daily or weekly by billing analysts and RCM managers to prioritize follow-up queues.',
    practicalExample:
      'Simplified fictional example: A clinic bills a claim today and awaits adjudication; until the payer pays and the balance closes, that claim sits in the 0–30 day AR bucket.',
    relatedTermIds: ['term-denial', 'term-eob', 'term-rcm', 'term-payment-posting'],
    linkedLessonIds: ['ule-004', 'ule-001'],
    linkedLearningPathIds: ['path-rcm-starter', 'path-governance-leadership'],
    citation: CIT_WHO,
    sources: [SRC_WHO, SRC_ACADEMY],
    ...BASE_GOVERNANCE,
  },
  {
    id: 'term-allowed-amount',
    slug: 'allowed-amount',
    term: 'Allowed Amount',
    letter: 'A',
    altNames: ['Approved Amount', 'Negotiated Rate', 'Eligible Expense'],
    domain: 'Payment Posting',
    taxonomyDomainIds: ['md-18', 'md-05'],
    taxonomyCategoryIds: ['cat-18-a', 'cat-05-b'],
    level: 'Beginner',
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare', 'Medicare Advantage'],
    oneLineDefinition:
      'The maximum amount an insurer determines is eligible for payment for a covered service under plan contract terms.',
    beginnerExplanation:
      'A clinic might list a standard price for a visit, but an in-network insurance plan usually has a smaller pre-agreed limit called the allowed amount. Insurance and patient shares are based on that allowed amount.',
    detailedExplanation:
      'When a participating provider bills more than the contracted allowed amount, the difference is typically recorded as a contractual adjustment rather than billed to the patient.',
    operationalContext:
      'Displayed on remittances to calculate insurer payment and patient cost-sharing.',
    practicalExample:
      'Simplified fictional example: If billed charge is $200 and contracted allowed amount is $120, the $80 gap is normally adjusted off rather than charged to an in-network patient.',
    relatedTermIds: ['term-coinsurance', 'term-eob', 'term-deductible', 'term-payment-posting'],
    linkedLessonIds: ['ule-005'],
    linkedLearningPathIds: ['path-rcm-starter'],
    citation: CIT_HCG,
    sources: [SRC_HCG],
    jurisdictionNote: 'Common US multi-payer contract term; varies in single-payer or public-budget systems.',
    ...BASE_GOVERNANCE,
  },
  {
    id: 'term-appeal',
    slug: 'appeal',
    term: 'Appeal',
    letter: 'A',
    altNames: ['Claim Appeal', 'Reconsideration Request'],
    domain: 'Appeals',
    taxonomyDomainIds: ['md-21'],
    taxonomyCategoryIds: ['cat-21-a'],
    level: 'Intermediate',
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'A formal request asking a payer to reconsider an adverse coverage decision, underpayment, or denied claim.',
    beginnerExplanation:
      'When an insurance plan refuses to pay a claim that the clinic believes should be covered, the billing team sends a polite, documented letter asking the payer to look again.',
    detailedExplanation:
      'Structured appeals cite supporting clinical documentation, policy references, and clear corrective statements submitted within the payer-specified filing window.',
    operationalContext:
      'Managed inside denial recovery workflows after confirming root cause and documentation completeness.',
    practicalExample:
      'Simplified fictional example: An imaging claim is denied for missing clinical rationale; the team compiles the signed physician note and submits a timely formal appeal requesting review.',
    relatedTermIds: ['term-denial', 'term-carc', 'term-medical-necessity'],
    linkedLessonIds: ['ule-004'],
    linkedLearningPathIds: ['path-governance-leadership'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY],
    jurisdictionNote: 'Appeal levels and deadlines vary significantly by Medicare, Medicaid, commercial plan, and country.',
    ...BASE_GOVERNANCE,
  },
  {
    id: 'term-carc',
    slug: 'claim-adjustment-reason-code-carc',
    term: 'Claim Adjustment Reason Code',
    abbreviation: 'CARC',
    letter: 'C',
    altNames: ['Adjustment Reason Code', 'X12 CARC'],
    pronunciation: 'kark',
    domain: 'CARC',
    taxonomyDomainIds: ['md-21'],
    taxonomyCategoryIds: ['cat-21-a'],
    level: 'Intermediate',
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'A standardized code communicating the financial reason a payer paid a claim differently than originally billed.',
    beginnerExplanation:
      'Whenever an insurance company pays less than the full amount on a claim—or pays zero—it prints a short standardized reason code so the clinic knows why.',
    detailedExplanation:
      'CARC entries appear alongside group codes (such as contractual obligation, patient responsibility, or payer-initiated reduction) in electronic remittance transactions to explain adjustments transparently. Official code lists are maintained externally by X12.',
    operationalContext:
      'Essential during payment posting and denial root-cause categorization.',
    practicalExample:
      'Illustrative concept: A posting specialist reads a remittance line with a group code and CARC entry to determine whether the unpaid balance belongs to a contractual write-off, the patient, or a follow-up queue.',
    relatedTermIds: ['term-rarc', 'term-era', 'term-denial', 'term-payment-posting'],
    linkedLessonIds: ['ule-003'],
    linkedLearningPathIds: ['path-governance-leadership'],
    citation: CIT_CMS,
    sources: [SRC_X12, SRC_CMS_GLOSSARY],
    jurisdictionNote: 'US HIPAA standard code list maintained externally by X12. No code list is reproduced here.',
    ...BASE_GOVERNANCE,
  },
  {
    id: 'term-clearinghouse',
    slug: 'clearinghouse',
    term: 'Clearinghouse',
    letter: 'C',
    altNames: ['Healthcare Clearinghouse', 'EDI Gateway'],
    domain: 'Clearinghouse',
    taxonomyDomainIds: ['md-16', 'md-17'],
    taxonomyCategoryIds: ['cat-16-a', 'cat-17-a'],
    level: 'Beginner',
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'An electronic intermediary that checks claims for formatting accuracy and routes standardized transactions between providers and payers.',
    beginnerExplanation:
      'Instead of mailing paper forms or building separate computer links to every insurance company, a clinic sends its electronic claims through one clearinghouse that inspects and delivers them.',
    detailedExplanation:
      'Rather than maintaining direct connections with hundreds of insurers, healthcare practices transmit claim batches through a clearinghouse that returns front-end acknowledgments and identifies syntax errors early.',
    operationalContext:
      'Serves as the primary pre-adjudication quality gate in electronic billing.',
    practicalExample:
      'Simplified fictional example: A clearinghouse catches a missing birth date before sending a claim batch onward, letting the biller fix it immediately instead of waiting weeks for a payer reply.',
    relatedTermIds: ['term-edi', 'term-clean-claim', 'term-rejection'],
    linkedLessonIds: ['ule-001', 'ule-004'],
    linkedLearningPathIds: ['path-coding-claims'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY],
    jurisdictionNote: 'Primarily characterizes US electronic claims clearing infrastructure.',
    ...BASE_GOVERNANCE,
  },
  {
    id: 'term-clean-claim',
    slug: 'clean-claim',
    term: 'Clean Claim',
    letter: 'C',
    altNames: ['Error-Free Claim', 'First-Pass Claim'],
    domain: 'Claims Management',
    taxonomyDomainIds: ['md-17'],
    taxonomyCategoryIds: ['cat-17-a'],
    level: 'Absolute Beginner',
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'A complete, accurate claim containing all required information so it can be processed without manual follow-up or correction.',
    beginnerExplanation:
      'A clean claim is like a properly filled-out form with zero blanks or typos—so the payer can process it right away on the very first try.',
    detailedExplanation:
      'Clean claim rate measures the percentage of submitted claims accepted on the first pass without front-end rejection or preventable administrative errors.',
    operationalContext:
      'Tracked as a foundational KPI connecting front-end registration quality to cash-flow predictability.',
    practicalExample:
      'Simplified fictional example: Out of 500 submitted claims, 470 pass front-end validation cleanly without correction—an illustrative 94% clean claim rate.',
    relatedTermIds: ['term-clearinghouse', 'term-rejection', 'term-claim'],
    linkedLessonIds: ['ule-001', 'ule-004'],
    linkedLearningPathIds: ['path-rcm-starter', 'path-coding-claims'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY, SRC_ACADEMY],
    ...BASE_GOVERNANCE,
  },
  {
    id: 'term-coinsurance',
    slug: 'coinsurance',
    term: 'Coinsurance',
    letter: 'C',
    altNames: ['Percentage Cost Share', 'Member Share Percentage'],
    domain: 'Eligibility & Benefits',
    taxonomyDomainIds: ['md-05', 'md-07'],
    taxonomyCategoryIds: ['cat-05-b', 'cat-07-a'],
    level: 'Absolute Beginner',
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare Advantage'],
    oneLineDefinition:
      'The percentage share of an allowed healthcare service cost a patient pays after satisfying any applicable deductible.',
    beginnerExplanation:
      'Instead of paying a flat dollar fee, coinsurance means splitting the allowed bill by percentage—for example, the plan pays most of the cost and the patient pays a smaller share.',
    detailedExplanation:
      'Unlike a fixed flat copayment, coinsurance varies proportionally with the negotiated allowed rate of the covered service.',
    operationalContext:
      'Verified during pre-service eligibility checks to provide transparent patient estimates.',
    practicalExample:
      'Simplified fictional example: On an illustrative $100 allowed amount with 20% coinsurance (after deductible is met), the patient owes $20 and the plan pays $80.',
    relatedTermIds: ['term-allowed-amount', 'term-deductible', 'term-copayment'],
    linkedLessonIds: ['ule-005'],
    linkedLearningPathIds: ['path-rcm-starter'],
    citation: CIT_HCG,
    sources: [SRC_HCG],
    jurisdictionNote: 'Exact percentages depend strictly on active plan terms and law.',
    ...BASE_GOVERNANCE,
  },
  {
    id: 'term-deductible',
    slug: 'deductible',
    term: 'Deductible',
    letter: 'D',
    altNames: ['Annual Deductible', 'Plan Year Deductible'],
    domain: 'Health Insurance',
    taxonomyDomainIds: ['md-05', 'md-07'],
    taxonomyCategoryIds: ['cat-05-b', 'cat-07-a'],
    level: 'Absolute Beginner',
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare Advantage', 'Medicare'],
    oneLineDefinition:
      'The set amount a covered individual pays for eligible healthcare services within a plan year before insurance begins paying its share.',
    beginnerExplanation:
      'Think of a deductible as the yearly starting threshold the patient pays first for covered care before the insurance plan begins sharing the bills.',
    detailedExplanation:
      'Some preventive benefits may be exempt from deductibles depending on statutory mandates and specific plan designs.',
    operationalContext:
      'Checked during benefit verification before scheduled appointments.',
    practicalExample:
      'Simplified fictional example: If a fictional member has not yet met their annual deductible, early eligible office visits may apply toward that deductible before coinsurance starts.',
    relatedTermIds: ['term-coinsurance', 'term-copayment', 'term-allowed-amount'],
    linkedLessonIds: ['ule-005'],
    linkedLearningPathIds: ['path-rcm-starter'],
    citation: CIT_HCG,
    sources: [SRC_HCG],
    jurisdictionNote: 'Plan-specific annual figures must always be verified live via eligibility checks.',
    ...BASE_GOVERNANCE,
  },
  {
    id: 'term-denial',
    slug: 'denial',
    term: 'Denial',
    letter: 'D',
    altNames: ['Claim Denial', 'Adverse Determination', 'Hard Denial'],
    domain: 'Denial Management',
    taxonomyDomainIds: ['md-21'],
    taxonomyCategoryIds: ['cat-21-a'],
    level: 'Beginner',
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'A payer determination refusing payment for part or all of a submitted claim after review or adjudication.',
    beginnerExplanation:
      'Unlike a typo stopped at the door (a rejection), a denial means the insurer actually reviewed the claim and officially decided not to pay for it right now—explaining the reason.',
    detailedExplanation:
      'Unlike a clearinghouse rejection (which stops an invalid file before adjudication), a denial represents a formal adjudication outcome communicated with reason codes and appeal instructions.',
    operationalContext:
      'Categorized by root cause—registration, authorization, coding, eligibility, or timely filing—for remediation.',
    practicalExample:
      'Simplified fictional example: A claim passes clearinghouse formatting checks, enters adjudication, and returns unpaid on the remittance because prior authorization was missing.',
    relatedTermIds: ['term-rejection', 'term-appeal', 'term-carc'],
    linkedLessonIds: ['ule-001', 'ule-002', 'ule-003'],
    linkedLearningPathIds: ['path-governance-leadership'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY, SRC_ACADEMY],
    ...BASE_GOVERNANCE,
  },
  {
    id: 'term-edi',
    slug: 'electronic-data-interchange-edi',
    term: 'Electronic Data Interchange',
    abbreviation: 'EDI',
    letter: 'E',
    altNames: ['X12 Transactions', 'Electronic Claim Exchange'],
    pronunciation: 'ee-dee-EYE',
    domain: 'EDI',
    taxonomyDomainIds: ['md-16'],
    taxonomyCategoryIds: ['cat-16-a'],
    level: 'Intermediate',
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'Structured computer-to-computer exchange of standardized healthcare administrative transactions using agreed formats.',
    beginnerExplanation:
      'EDI is the shared digital language that lets clinic billing software and insurance company computers exchange claims and payment notices securely without paper mail.',
    detailedExplanation:
      'In US healthcare, HIPAA administrative simplification frameworks designate standard electronic transaction sets covering claims (837), remittances (835), eligibility inquiries (270/271), and claim status checks (276/277).',
    operationalContext:
      'Forms the technical backbone connecting practice management software, clearinghouses, and payers.',
    practicalExample:
      'Illustrative concept: A practice submits an electronic claim batch (837) through its clearinghouse and receives an automated electronic remittance file (835) once adjudicated.',
    relatedTermIds: ['term-clearinghouse', 'term-era', 'term-hipaa'],
    linkedLessonIds: ['ule-001'],
    linkedLearningPathIds: ['path-coding-claims'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY, SRC_X12],
    jurisdictionNote: 'X12 numeric transaction standards apply under US HIPAA administrative simplification.',
    ...BASE_GOVERNANCE,
  },
  {
    id: 'term-eob',
    slug: 'explanation-of-benefits-eob',
    term: 'Explanation of Benefits',
    abbreviation: 'EOB',
    letter: 'E',
    altNames: ['Remittance Summary', 'Benefit Statement'],
    pronunciation: 'ee-oh-BEE',
    domain: 'EOB',
    taxonomyDomainIds: ['md-18'],
    taxonomyCategoryIds: ['cat-18-a'],
    level: 'Absolute Beginner',
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare', 'Medicaid', 'Medicare Advantage'],
    oneLineDefinition:
      'A summary statement sent by an insurer explaining how a claim was adjudicated, including billed charges, allowed amounts, payments, and patient balance.',
    beginnerExplanation:
      'An EOB looks a bit like a bill, but it is really a receipt and explanation from the insurance company showing what the clinic billed, what the plan paid, and what might remain.',
    detailedExplanation:
      'An EOB is an informational accounting document rather than a medical bill. Learners compare EOB line items carefully against provider ledgers during reconciliation.',
    operationalContext:
      'Reviewed by billing teams and patients to verify accurate benefit application.',
    practicalExample:
      'Simplified fictional example: Before mailing a patient statement, a biller compares the clinic ledger against the insurer EOB to ensure adjustments and member share match.',
    relatedTermIds: ['term-era', 'term-allowed-amount', 'term-payment-posting'],
    linkedLessonIds: ['ule-001', 'ule-005'],
    linkedLearningPathIds: ['path-rcm-starter'],
    citation: CIT_HCG,
    sources: [SRC_HCG],
    jurisdictionNote: 'Standard US insurance notice; non-US universal systems often do not issue member EOBs.',
    ...BASE_GOVERNANCE,
  },
  {
    id: 'term-era',
    slug: 'electronic-remittance-advice-era',
    term: 'Electronic Remittance Advice',
    abbreviation: 'ERA',
    letter: 'E',
    altNames: ['835 File', 'Electronic Remittance'],
    pronunciation: 'ee-are-AY',
    domain: 'ERA',
    taxonomyDomainIds: ['md-18', 'md-16'],
    taxonomyCategoryIds: ['cat-18-a', 'cat-16-a'],
    level: 'Intermediate',
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'The machine-readable electronic counterpart to a paper remittance notice used to automate payment and adjustment posting.',
    beginnerExplanation:
      'If an EOB is a paper receipt you read with your eyes, an ERA is the digital version that billing software can read automatically to update dozens of accounts quickly.',
    detailedExplanation:
      'ERA files contain claim payment amounts, contractual write-offs, patient responsibility segments, and standardized CARC/RARC explanations.',
    operationalContext:
      'Imported directly into billing systems to accelerate reconciliation and reduce manual entry errors.',
    practicalExample:
      'Simplified fictional example: A billing office imports an ERA file matching an electronic bank deposit and posts payments across 40 claims in minutes.',
    relatedTermIds: ['term-eob', 'term-carc', 'term-rarc', 'term-payment-posting'],
    linkedLessonIds: ['ule-001', 'ule-004'],
    linkedLearningPathIds: ['path-coding-claims'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY, SRC_X12],
    jurisdictionNote: 'Commonly delivered as HIPAA X12 835 in the United States.',
    ...BASE_GOVERNANCE,
  },
  {
    id: 'term-hipaa',
    slug: 'hipaa',
    term: 'Health Insurance Portability and Accountability Act',
    abbreviation: 'HIPAA',
    letter: 'H',
    altNames: ['HIPAA Privacy Rule', 'HIPAA Administrative Simplification'],
    pronunciation: 'HIP-uh',
    domain: 'HIPAA',
    taxonomyDomainIds: ['md-26'],
    taxonomyCategoryIds: ['cat-26-a'],
    level: 'Beginner',
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'US federal legislation establishing baseline standards for electronic healthcare transactions and protection of individually identifiable health information.',
    beginnerExplanation:
      'HIPAA is the main US healthcare privacy and data-format rulebook that protects patient personal health information and standardizes electronic billing.',
    detailedExplanation:
      'Its administrative rules govern privacy disclosures, technical and physical security safeguards, and breach notification obligations for covered entities and business associates.',
    operationalContext:
      'US-specific framework; international teams also follow applicable regional laws such as GDPR or national privacy acts.',
    practicalExample:
      'Everyday habit: Billing learners only access the minimum information required for their job task and never enter real patient data into public tools.',
    relatedTermIds: ['term-phi', 'term-edi', 'term-npi'],
    linkedLessonIds: ['ule-003'],
    linkedLearningPathIds: ['path-governance-leadership'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY],
    jurisdictionNote: 'Applies strictly within United States jurisdiction; compare GDPR or national laws elsewhere.',
    ...BASE_GOVERNANCE,
  },
  {
    id: 'term-npi',
    slug: 'national-provider-identifier-npi',
    term: 'National Provider Identifier',
    abbreviation: 'NPI',
    letter: 'N',
    altNames: ['Type 1 NPI', 'Type 2 NPI', 'Provider ID Number'],
    pronunciation: 'en-pee-EYE',
    domain: 'NPI',
    taxonomyDomainIds: ['md-23'],
    taxonomyCategoryIds: ['cat-23-a'],
    level: 'Beginner',
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'A unique 10-digit identification number assigned to covered US healthcare providers for standard administrative and billing transactions.',
    beginnerExplanation:
      'Every US doctor and healthcare organization receives a permanent 10-digit ID number so insurance systems always know exactly who delivered or billed the care.',
    detailedExplanation:
      'Individual practitioners receive a Type 1 NPI, while healthcare organizations and group practices obtain a Type 2 NPI. The identifier remains constant regardless of payer contracts.',
    operationalContext:
      'Required on electronic and paper claims as well as payer enrollment applications.',
    practicalExample:
      'Illustrative distinction: A physician holds a personal Type 1 NPI, while the multi-doctor clinic employing them bills under an organizational Type 2 NPI.',
    relatedTermIds: ['term-provider', 'term-edi', 'term-cms-1500'],
    linkedLessonIds: ['ule-005'],
    linkedLearningPathIds: ['path-coding-claims'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY],
    jurisdictionNote: 'United States federal identifier administered via NPPES.',
    ...BASE_GOVERNANCE,
  },
  {
    id: 'term-phi',
    slug: 'protected-health-information-phi',
    term: 'Protected Health Information',
    abbreviation: 'PHI',
    letter: 'P',
    altNames: ['Identifiable Health Data', 'Patient Privacy Data'],
    pronunciation: 'pee-aitch-EYE',
    domain: 'HIPAA',
    taxonomyDomainIds: ['md-26'],
    taxonomyCategoryIds: ['cat-26-a'],
    level: 'Beginner',
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'Individually identifiable health information held or transmitted by a covered entity or business associate under US privacy rules.',
    beginnerExplanation:
      'PHI is any detail that connects a real person’s identity—like their name, birth date, or address—to their health care, diagnosis, or medical bills.',
    detailedExplanation:
      'Covers details linking an individual’s identity to past, present, or future physical or mental health status, care delivery, or payment for healthcare.',
    operationalContext:
      'Never enter real PHI into public learning tools, AI prototypes, or unapproved spreadsheets.',
    practicalExample:
      'Training rule: Global RCM Academy lessons always use simplified fictional labels like "Patient A" rather than real identifiable health information.',
    relatedTermIds: ['term-hipaa'],
    linkedLessonIds: ['ule-001'],
    linkedLearningPathIds: ['path-governance-leadership'],
    citation: CIT_CMS,
    sources: [SRC_CMS_GLOSSARY],
    jurisdictionNote: 'US statutory term under HIPAA; international privacy frameworks use similar concepts such as special-category personal data.',
    ...BASE_GOVERNANCE,
  },
  {
    id: 'term-prior-auth',
    slug: 'prior-authorization-pa',
    term: 'Prior Authorization',
    abbreviation: 'PA',
    letter: 'P',
    altNames: ['Pre-Authorization', 'Pre-Certification', 'Advance Approval'],
    domain: 'Prior Authorization',
    taxonomyDomainIds: ['md-22'],
    taxonomyCategoryIds: ['cat-22-a'],
    level: 'Intermediate',
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare Advantage', 'Medicaid'],
    oneLineDefinition:
      'Advance approval required by a health plan for specified services, procedures, or medications before care is delivered.',
    beginnerExplanation:
      'Before performing certain expensive scans or treatments, a clinic often has to ask the insurance company for permission ahead of time so the bill is not denied afterward.',
    detailedExplanation:
      'Obtaining confirmation prior to treatment verifies policy alignment and reduces the likelihood of avoidable medical-necessity denials after service delivery.',
    operationalContext:
      'Tracked by front-end authorization coordinators with reference numbers and validity dates.',
    practicalExample:
      'Simplified fictional example: Prior to scheduling a specialized scan, an access coordinator verifies whether the plan requires advance approval and logs the approval window.',
    relatedTermIds: ['term-eligibility', 'term-denial', 'term-medical-necessity'],
    linkedLessonIds: ['ule-002', 'ule-005'],
    linkedLearningPathIds: ['path-rcm-starter'],
    citation: CIT_HCG,
    sources: [SRC_HCG],
    jurisdictionNote: 'Authorization lists and turnaround rules vary by individual payer and plan contract.',
    ...BASE_GOVERNANCE,
  },
  {
    id: 'term-rarc',
    slug: 'remittance-advice-remark-code-rarc',
    term: 'Remittance Advice Remark Code',
    abbreviation: 'RARC',
    letter: 'R',
    altNames: ['Remark Code', 'Supplemental Adjustment Alert'],
    pronunciation: 'rark',
    domain: 'RARC',
    taxonomyDomainIds: ['md-21'],
    taxonomyCategoryIds: ['cat-21-a'],
    level: 'Intermediate',
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'A supplemental code providing additional explanatory detail about an adjustment or alert alongside a CARC entry.',
    beginnerExplanation:
      'If a CARC gives the headline reason a claim was adjusted, a RARC adds the helpful footnote explaining what extra detail or paperwork might be missing.',
    detailedExplanation:
      'RARCs help billing teams understand missing documentation requirements, payer alerts, or specific administrative actions expected before resubmission.',
    operationalContext:
      'Interpreted together with CARC values during remittance review. Maintained externally via official industry committees.',
    practicalExample:
      'Illustrative concept: A billing specialist pairs the headline adjustment code with the remark code to pinpoint which missing supporting note delayed processing.',
    relatedTermIds: ['term-carc', 'term-era', 'term-denial'],
    linkedLessonIds: ['ule-003'],
    linkedLearningPathIds: ['path-governance-leadership'],
    citation: CIT_CMS,
    sources: [SRC_X12, SRC_CMS_GLOSSARY],
    jurisdictionNote: 'Official US code list maintained externally by X12.',
    ...BASE_GOVERNANCE,
  },
  {
    id: 'term-rcm',
    slug: 'revenue-cycle-management-rcm',
    term: 'Revenue Cycle Management',
    abbreviation: 'RCM',
    letter: 'R',
    altNames: ['Patient-to-Payment Management', 'Healthcare Financial Cycle Admin'],
    pronunciation: 'ar-see-EM',
    domain: 'Medical Billing Fundamentals',
    taxonomyDomainIds: ['md-01', 'md-28'],
    taxonomyCategoryIds: ['cat-01-a'],
    level: 'Absolute Beginner',
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    oneLineDefinition:
      'The complete administrative and financial lifecycle spanning patient access, documentation, billing, payment reconciliation, and reporting.',
    beginnerExplanation:
      'RCM is the big umbrella covering every administrative step from the moment a patient books a visit until the account balance is completely resolved and reviewed.',
    detailedExplanation:
      'Effective RCM aligns clinical operations, compliance governance, and financial accuracy across front-end, mid-cycle, and back-end stages so healthcare institutions can sustain patient care smoothly.',
    operationalContext:
      'Core umbrella discipline organizing every department across Global RCM Academy.',
    practicalExample:
      'Simplified overview: Scheduling confirms the appointment, clinicians document care, coders classify it, billers submit claims, and leadership studies trends to prevent future errors.',
    relatedTermIds: ['term-revenue-cycle', 'term-medical-billing', 'term-ar', 'term-clean-claim'],
    linkedLessonIds: ['ule-002', 'ule-004'],
    linkedLearningPathIds: ['path-rcm-starter'],
    citation: CIT_WHO,
    sources: [SRC_WHO, SRC_ACADEMY],
    ...BASE_GOVERNANCE,
  },
];
