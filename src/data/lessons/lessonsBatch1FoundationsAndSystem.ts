import type { UniversalLessonRecord } from '../../types/lessonEngine';

/**
 * Curriculum Batch 1 — Part A:
 * - ule-006: Medical Billing Process: From Patient Registration to Final Payment (md-01)
 * - ule-007: Introduction to the US Healthcare System (md-04)
 * - ule-008: Healthcare Providers, Payers and Other Key Organizations (md-04)
 * - ule-009: Understanding Professional and Institutional Healthcare Settings (md-04)
 *
 * Existing lessons preserved without duplication:
 * - ule-001 (What Is Medical Billing? -> md-01)
 * - ule-002 (What Is Revenue Cycle Management? -> md-01)
 * - ule-003 (Medical Billing vs Medical Coding -> md-08, cross-listed md-01)
 * - ule-004 (Understanding the Healthcare Revenue Cycle -> md-01)
 */
export const LESSONS_BATCH1_FOUNDATIONS_AND_SYSTEM: UniversalLessonRecord[] = [
  {
    lessonId: 'ule-006',
    slug: 'medical-billing-process-registration-to-payment',
    title: 'Medical Billing Process: From Patient Registration to Final Payment',
    summary:
      'Step-by-step operational walkthrough tracing an outpatient visit from initial scheduling and registration through claim submission, payer adjudication, payment posting, and final balance closure.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-01',
      domainSlug: 'medical-billing-fundamentals',
      domainTitle: 'Medical Billing Fundamentals and Professional Foundations',
      departmentGroup: 'Foundations & Clinical Context',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 20,
    oneLineDefinition:
      'The medical billing process is the ordered administrative chain that captures accurate patient and encounter details, translates clinical services into standardized claims, submits them to payers, reconciles responses, and closes remaining balances.',
    learningObjectives: [
      'List the core operational steps from patient scheduling through zero-balance closure.',
      'Explain why front-end accuracy prevents downstream claim rejections and denials.',
      'Distinguish clearinghouse rejections from payer denials within the billing sequence.',
      'Describe how payment posting and patient billing complete the financial loop.',
    ],
    whatYouShouldStudyFirst: 'Start with What Is Medical Billing? (ule-001) and Understanding the Healthcare Revenue Cycle (ule-004).',
    whatComesNext: 'Continue to Introduction to the US Healthcare System (ule-007) or practice in the Patient Registration Intake Audit simulation.',
    prerequisites: ['ule-001', 'ule-004'],
    previousLessonId: 'ule-004',
    nextLessonId: 'ule-007',
    explanations: {
      simple: {
        heading: 'Following a Clinic Visit Receipt from Start to Finish',
        body: 'When someone visits a clinic, the front desk writes down who they are and who helps pay the bill. After the doctor sees the patient, the visit notes are turned into an itemized request and sent to the insurer. The insurer sends back a decision and payment, any leftover amount is shared with the patient, and once paid the account is closed.',
        analogy: 'Like fulfilling an online order in stages: confirm address, pack the box, ship through a courier, confirm payment receipt, and close the invoice.',
      },
      beginner: {
        heading: 'The Nine Core Billing Stages',
        body: 'Every US outpatient billing cycle follows a reliable sequence so clinics get paid accurately and patients receive transparent statements. Skipping or rushing early steps almost always creates delays weeks later.',
        keyPoints: [
          'Front-end: scheduling, registration, eligibility check, and benefits verification.',
          'Mid-cycle: clinical care, documentation, coding review, and charge entry.',
          'Claims: claim scrubbing, clearinghouse transmission, and payer submission.',
          'Back-end: remittance posting (EOB/ERA), denial or AR follow-up, and patient statements.',
        ],
      },
      intermediate: {
        heading: 'Handoffs Between Teams and Systems',
        body: 'In day-to-day operations, data flows from scheduling into the Practice Management (PM) system, clinical details enter the EHR, coders finalize supported codes, and billing teams transmit HIPAA electronic claims (837) through a clearinghouse before receiving electronic remittances (835). Each handoff needs clean ownership and exception queues.',
        keyPoints: [
          'Missing subscriber IDs or mismatched dates of birth trigger instant clearinghouse rejections.',
          'Delayed charge capture compresses timely filing windows.',
          'Posting contractual adjustments accurately prevents overbilling patients.',
        ],
      },
      professional: {
        heading: 'Operational Controls & Exception Management',
        body: 'High-performing billing departments treat the process as an engineered workflow with service-level targets at every gate: pre-visit eligibility clearance rates, charge-lag days, first-pass clean claim rate, electronic remittance posting lag, and aged AR follow-up cadences.',
        operationalFocus: [
          'Standardize registration checklists and real-time 270/271 eligibility verification.',
          'Triage clearinghouse rejections within 24–48 business hours to protect cash flow.',
          'Link every denial root cause back to the originating department for prevention.',
        ],
      },
      expert: {
        heading: 'End-to-End Cycle Compression & Governance',
        body: 'At scale, billing leaders examine process variance across locations, payers, and specialties—integrating payer rule libraries into front-end scrubbers, monitoring unbilled AR (DNFB) alongside billed AR, and ensuring privacy/compliance guardrails remain intact across automated claim pipelines.',
        strategicConsiderations: [
          'Separate clearinghouse edits from payer-specific medical necessity rules.',
          'Audit write-off categories to distinguish contractual adjustments from preventable bad debt.',
          'Ensure US-specific workflows (CMS-1500, X12 837/835, HIPAA) are never generalized to non-US billing operations.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-6-why',
        title: 'Why This Process Matters in Real RCM Operations',
        blocks: [
          {
            type: 'paragraph',
            text: 'Errors compound exponentially as an encounter moves forward. A typo in a subscriber ID takes thirty seconds to verify at check-in, yet resolving the resulting unpaid claim weeks later requires manual rework, staff calling time, and potential timely-filing risk.',
          },
          {
            type: 'numbered-workflow',
            title: 'End-to-End US Outpatient Medical Billing Workflow',
            steps: [
              { stepNumber: '1', title: 'Scheduling & Pre-Registration', owner: 'Patient Access', description: 'Record demographics, visit reason, and primary insurance details before arrival.', output: 'Scheduled encounter' },
              { stepNumber: '2', title: 'Eligibility & Benefits Check', owner: 'Patient Access', description: 'Confirm active coverage, network status, deductible progress, and prior authorization needs.', output: 'Verified coverage note' },
              { stepNumber: '3', title: 'Clinical Encounter & Documentation', owner: 'Provider', description: 'Deliver care and document assessment, findings, and services clearly in the EHR.', output: 'Signed clinical note' },
              { stepNumber: '4', title: 'Coding & Charge Entry', owner: 'Coding / Billing', description: 'Assign supported diagnosis/service codes conceptually and post encounter charges into the PM system.', output: 'Ready-to-bill charge' },
              { stepNumber: '5', title: 'Claim Scrubbing & Submission', owner: 'Billing Team', description: 'Validate required administrative fields and transmit electronic claims via a clearinghouse.', output: 'Accepted claim' },
              { stepNumber: '6', title: 'Payer Adjudication', owner: 'Health Plan / Payer', description: 'Payer evaluates eligibility, medical necessity, contract terms, and coverage rules.', output: 'EOB / ERA remittance' },
              { stepNumber: '7', title: 'Payment Posting & Adjustments', owner: 'Payment Poster', description: 'Post insurer payments, contractual adjustments, and remaining patient balances.', output: 'Reconciled ledger' },
              { stepNumber: '8', title: 'Denial / AR Follow-Up', owner: 'AR / Denial Team', description: 'Investigate unpaid or denied claims, submit corrected claims or appeals where justified.', output: 'Resolved claim' },
              { stepNumber: '9', title: 'Patient Billing & Closure', owner: 'Patient Billing', description: 'Send clear statement for verified patient share, collect payment, and close account to zero.', output: 'Closed encounter' },
            ],
          },
        ],
      },
      {
        id: 'sec-6-example',
        title: 'Realistic Fictional Example & Mistakes to Avoid',
        blocks: [
          { type: 'worked-example', exampleId: 'ex-ule006-visit' },
          {
            type: 'common-mistakes',
            items: [
              { mistake: 'Assuming a claim accepted by the clearinghouse will automatically be paid.', reality: 'Clearinghouse acceptance only confirms format completeness; the payer still adjudicates coverage and policy rules.' },
              { mistake: 'Billing the patient before the payer processes the claim.', reality: 'Sending a balance bill before receiving the remittance risks overcharging the patient because contractual adjustments are not yet posted.' },
              { mistake: 'Treating US registration/claim steps as universal global rules.', reality: 'Many non-US health systems fund care via direct government budgets or single-payer tariffs without multi-payer clearinghouses.' },
            ],
          },
          {
            type: 'warning-compliance',
            title: 'Jurisdiction & Privacy Notice',
            body: 'The electronic transaction sequence described here (CMS-1500, X12 837/835, HIPAA) applies specifically to the United States healthcare system. Always use fictional placeholder records in training—never enter real patient-identifying information.',
            jurisdictionNote: 'United States specific',
          },
        ],
      },
      {
        id: 'sec-6-links',
        title: 'Related Terms, Practice & Next Steps',
        blocks: [
          { type: 'glossary-ref', termIds: ['term-medical-billing', 'term-clean-claim', 'term-clearinghouse', 'term-eob', 'term-era', 'term-rejection', 'term-denial'] },
          {
            type: 'related-links',
            items: [
              { label: 'Training Lab: Patient Registration Intake Audit', description: 'Practice spotting front-end intake defects before claims are built.', to: '/training-lab/patient-registration-intake-audit' },
              { label: 'Assessment 01: Medical Billing Fundamentals', description: 'Test your understanding of core billing workflow concepts.', to: '/assessments/medical-billing-fundamentals' },
            ],
          },
          {
            type: 'key-takeaways',
            items: [
              'Accurate front-end intake protects every downstream billing step.',
              'Rejections happen before adjudication; denials happen after adjudication.',
              'Always wait for payer remittance reconciliation before finalizing patient responsibility.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-ule006-visit',
        title: 'Fictional Outpatient Visit Walkthrough (No Real PHI)',
        scenarioLabel: 'Simplified Fictional Scenario — US Commercial Clinic',
        context: 'Fictional Patient A schedules a routine office visit at Oak Valley Clinic (fictional). Coverage is verified electronically two days before the visit.',
        steps: [
          { label: 'Check-In', detail: 'Front desk confirms legal name, DOB, address, and active fictional commercial policy.' },
          { label: 'Charge & Claim', detail: 'After the visit, clinic staff post the documented service charges and run scrubber edits.' },
          { label: 'Remittance', detail: 'Payer returns an ERA applying a contracted allowed amount, paying the insurer share, and assigning a small copay/balance to the patient.' },
          { label: 'Closure', detail: 'Clinic posts payment + contractual adjustment, mails an itemized statement, collects verified patient balance, and closes at $0.00.' },
        ],
        outcome: 'Clean first-pass processing completed without preventable rework.',
        educationalNote: 'All names, entities, and dollar steps are fictional educational placeholders.',
      },
    ],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-medical-billing', 'term-clean-claim', 'term-clearinghouse', 'term-charge-entry', 'term-eob', 'term-era', 'term-payment-posting', 'term-rejection', 'term-denial'],
    terminologyHighlights: [
      { abbr: 'PM', term: 'Practice Management System', note: 'Software storing scheduling, registration, claims, and ledger records.' },
      { abbr: 'EOB / ERA', term: 'Explanation of Benefits / Electronic Remittance Advice', glossaryId: 'term-eob', note: 'Payer payment decision statements.' },
    ],
    relatedLessons: ['ule-001', 'ule-003', 'ule-004', 'ule-007'],
    assessmentReferences: ['asmt-01-billing-fundamentals'],
    flashcards: [
      { id: 'fc-6-1', front: 'What is the difference between a claim rejection and a claim denial?', back: 'A rejection stops a claim before adjudication (typically formatting or missing data); a denial occurs after payer adjudication.', category: 'Claims' },
      { id: 'fc-6-2', front: 'Why should patient statements wait for payer remittance reconciliation?', back: 'Because contractual write-offs and insurer payments must be applied first to know the true patient balance.', category: 'Billing' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-6-1',
        prompt: 'Which step immediately precedes sending an electronic claim to a payer?',
        options: ['Patient check-out payment', 'Claim scrubbing and validation', 'AR aging bucket assignment', 'Sending a collection letter'],
        correctIndex: 1,
        explanation: 'Claim scrubbing checks administrative completeness and edit rules before clearinghouse submission.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule006-1',
        title: 'CMS Medicare Coding & Billing Resource Portal',
        publisher: 'Centers for Medicare & Medicaid Services (CMS)',
        url: 'https://www.cms.gov/medicare/coding-billing',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Pending human CMS Source Registry verification.',
      },
      {
        id: 'cit-ule006-2',
        title: 'Global RCM Academy Operational Workflow Synthesis',
        publisher: 'Global RCM Academy',
        classification: 'educational-interpretation',
        jurisdiction: 'United States',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare', 'Medicaid'],
    unverifiedSampleNotice: 'Educational sample content; source URLs await formal human review in the Admin Source Registry.',
    governance: {
      author: 'Global RCM Academy Curriculum Team',
      reviewer: 'Pending Technical Review',
      contentStatus: 'published',
      version: '1.0',
      lastVerified: '2026-12-23',
      nextReview: '2027-06-23',
      changeNote: 'Authored in Curriculum Batch 1.',
      reviewChecklistComplete: true,
    },
  },
  {
    lessonId: 'ule-007',
    slug: 'introduction-to-us-healthcare-system',
    title: 'Introduction to the US Healthcare System',
    summary:
      'Clear orientation to how healthcare delivery, financing, regulation, and multi-payer reimbursement operate in the United States—explicitly separated from international models.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-04',
      domainSlug: 'us-healthcare-system',
      domainTitle: 'US Healthcare System, Delivery Models and Organizations',
      departmentGroup: 'Foundations & Clinical Context',
      conceptIds: [],
    },
    difficulty: 'Absolute Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'The United States healthcare system is a decentralized, multi-payer network combining private commercial insurers, federal and state public programs, independent and hospital-affiliated providers, and out-of-pocket patient financing.',
    learningObjectives: [
      'Describe why the US uses multiple payers rather than a single national health service.',
      'Contrast employer-sponsored commercial coverage, Medicare, Medicaid, and self-pay models at a high level.',
      'Explain why US medical billing rules must not be generalized to other countries.',
    ],
    whatYouShouldStudyFirst: 'Review Medical Billing Process (ule-006) to see how billing fits inside care delivery.',
    whatComesNext: 'Continue to Healthcare Providers, Payers and Other Key Organizations (ule-008).',
    prerequisites: ['ule-001'],
    previousLessonId: 'ule-006',
    nextLessonId: 'ule-008',
    explanations: {
      simple: {
        heading: 'Many Different Ways Care Is Paid For',
        body: 'In some countries, the government runs most hospitals and pays doctors directly from taxes. In the United States, clinics and hospitals are mostly separate organizations paid by many different groups—job-based insurance companies, government programs for older adults or lower-income households, and patients themselves.',
      },
      beginner: {
        heading: 'Core Financing Pillars in the US',
        body: 'Understanding who pays for care explains why US revenue cycle teams verify eligibility on every visit and follow distinct rules for different payers.',
        keyPoints: [
          'Employer-sponsored and individual commercial health plans.',
          'Medicare: federal program primarily for adults aged 65+ and certain eligible individuals.',
          'Medicaid: joint federal-state program supporting eligible low-income populations.',
          'Self-pay / uninsured care funded directly by patients or charity assistance programs.',
        ],
      },
      intermediate: {
        heading: 'Fee-for-Service vs. Value-Based Orientation',
        body: 'Historically, US providers billed separately for each visit, test, or procedure (fee-for-service). Increasingly, public and commercial payers also test bundled payments, capitation, and quality-linked contracts—making documentation accuracy and data reporting vital.',
        keyPoints: [
          'Fee-for-service links revenue directly to each documented and billed service.',
          'Value-based models tie portions of reimbursement to quality outcomes and cost efficiency.',
          'Clean documentation supports accurate reimbursement across both payment models.',
        ],
      },
      professional: {
        heading: 'Decentralized Regulation & Payer Fragmentation',
        body: 'US billing professionals navigate federal baselines (HIPAA, CMS manuals, federal privacy rules) layered with state-specific insurance laws, Medicaid managed care variations, and proprietary commercial payer contracts. No single rulebook governs all claims.',
        operationalFocus: [
          'Always verify whether a requirement comes from federal regulation, state law, or an individual payer contract.',
          'Separate Medicare Advantage plans (administered by private insurers) from Traditional Medicare.',
        ],
      },
      expert: {
        heading: 'Comparative Policy & Global Administrative Teams',
        body: 'Global remote RCM teams supporting US clinics must keep jurisdictional boundaries sharp—applying US claims administration rules strictly to US encounters while recognizing how other nations (e.g., NHS tax-funded care, social health insurance systems, or Pakistan mixed public-private delivery) finance health services differently.',
        strategicConsiderations: [
          'Track regulatory shifts across CMS annual rulemaking cycles rather than relying on static blog summaries.',
          'Maintain strict cross-border privacy governance when administrative teams operate outside the US.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-7-compare',
        title: 'Multi-Payer US Model vs. Global System Context',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule007-systems' },
          {
            type: 'warning-compliance',
            title: 'Jurisdiction Boundary Rule',
            body: 'Everything covering Medicare, Medicaid, HIPAA, CMS-1500, and UB-04 applies exclusively to the United States. International learners and teams in Pakistan or elsewhere should consult local national health authorities for non-US healthcare rules.',
            jurisdictionNote: 'United States specific',
          },
        ],
      },
      {
        id: 'sec-7-links',
        title: 'Terminology, Mistakes & Next Steps',
        blocks: [
          {
            type: 'common-mistakes',
            items: [
              { mistake: 'Treating Medicare and Medicaid as the same program.', reality: 'Medicare is federally administered (primarily age/disability-based); Medicaid is jointly federal-state and varies by state eligibility.' },
              { mistake: 'Assuming one global insurance rule applies everywhere.', reality: 'Financing models vary dramatically by country, and US billing frameworks are US-specific.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-payer', 'term-provider', 'term-rcm', 'term-hipaa'] },
          {
            type: 'key-takeaways',
            items: [
              'The US system relies on multiple public and private payers rather than one unified payer.',
              'Administrative complexity drives demand for trained, detail-oriented billing and RCM professionals.',
              'Always verify the specific country, program, and payer before citing any billing rule.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule007-systems',
        caption: 'High-Level Comparison: US Multi-Payer vs. Single-Payer / Tax-Funded Models (Educational)',
        headers: ['Feature', 'United States Multi-Payer', 'Tax-Funded / National System (Illustrative)'],
        rows: [
          ['Primary Funding', 'Employers, individuals, federal/state taxes', 'General taxation or national payroll pool'],
          ['Number of Payers', 'Many commercial & government payers', 'Single public authority or primary purchaser'],
          ['Claims Complexity', 'High — distinct payer policies & contracts', 'Typically standardized national tariff/budget'],
          ['Billing Team Focus', 'Eligibility, coding, claims, denials, patient AR', 'Coding statistics, budget allocation, compliance'],
        ],
        footnote: 'General conceptual comparison; national systems differ significantly in practice.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-payer', 'term-provider', 'term-rcm', 'term-hipaa'],
    terminologyHighlights: [
      { abbr: 'FFS', term: 'Fee-for-Service', note: 'Payment model where each distinct service is billed separately.' },
      { abbr: 'CMS', term: 'Centers for Medicare & Medicaid Services', note: 'Primary US federal agency overseeing Medicare and Medicaid.' },
    ],
    relatedLessons: ['ule-005', 'ule-008', 'ule-009', 'ule-010'],
    assessmentReferences: ['asmt-01-billing-fundamentals'],
    flashcards: [
      { id: 'fc-7-1', front: 'How do Medicare and Medicaid primarily differ?', back: 'Medicare is a federal program (primarily 65+ and qualifying disability); Medicaid is a joint federal-state program with income-based eligibility.', category: 'US System' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-7-1',
        prompt: 'Why is medical billing relatively complex in the United States compared with a single-payer system?',
        options: ['Doctors cannot keep records electronically', 'Providers interact with many public and private payers with distinct policies', 'Only hospitals can deliver healthcare', 'Patients never share in healthcare costs'],
        correctIndex: 1,
        explanation: 'Multiple payers mean varied eligibility rules, contracted rates, authorizations, and remittance formats.',
        difficulty: 'Absolute Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule007-1',
        title: 'WHO Health Financing Principles',
        publisher: 'World Health Organization (WHO)',
        url: 'https://www.who.int/health-topics/health-financing',
        classification: 'official-guidance',
        jurisdiction: 'Global',
        notes: 'Comparative reference — pending human review in Source Registry.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['Medicare', 'Medicaid', 'Commercial', 'Self-Pay'],
    unverifiedSampleNotice: 'Conceptual educational overview; regulatory specifics should always be checked against current official CMS/HHS sources.',
    governance: {
      author: 'Global RCM Academy Curriculum Team',
      reviewer: 'Pending Technical Review',
      contentStatus: 'published',
      version: '1.0',
      lastVerified: '2026-12-23',
      nextReview: '2027-06-23',
      changeNote: 'Authored in Curriculum Batch 1.',
      reviewChecklistComplete: true,
    },
  },
  {
    lessonId: 'ule-008',
    slug: 'healthcare-providers-payers-organizations',
    title: 'Healthcare Providers, Payers and Other Key Organizations',
    summary:
      'Maps the key stakeholders participating in every US healthcare transaction: patients, providers, payers, clearinghouses, billing companies, regulators, and standards organizations.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-04',
      domainSlug: 'us-healthcare-system',
      domainTitle: 'US Healthcare System, Delivery Models and Organizations',
      departmentGroup: 'Foundations & Clinical Context',
      conceptIds: [],
    },
    difficulty: 'Absolute Beginner',
    estimatedDurationMinutes: 15,
    oneLineDefinition:
      'A US healthcare revenue transaction involves coordinated roles across care providers, patients, payers, electronic clearinghouses, third-party billing partners, government regulators, and standards maintainers.',
    learningObjectives: [
      'Identify the financial and operational responsibility of each key RCM stakeholder.',
      'Explain how a clearinghouse sits between provider billing software and payers.',
      'Distinguish regulatory agencies (CMS/HHS) from standards organizations (X12/WHO).',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to the US Healthcare System (ule-007).',
    whatComesNext: 'Continue to Understanding Professional and Institutional Healthcare Settings (ule-009).',
    prerequisites: ['ule-007'],
    previousLessonId: 'ule-007',
    nextLessonId: 'ule-009',
    explanations: {
      simple: {
        heading: 'The Team Around Every Medical Visit',
        body: 'Paying for a medical visit involves more than just a doctor and a patient. Insurance companies review and pay claims, clearinghouses act like secure electronic post offices checking envelopes for mistakes, and government agencies set privacy and fairness rules.',
      },
      beginner: {
        heading: 'Who Does What in Revenue Cycle Operations',
        body: 'Knowing each stakeholder tells you immediately who to contact when a problem occurs—whether a claim stopped at the clearinghouse or awaits payer medical review.',
        keyPoints: [
          'Patients receive care, supply accurate registration data, and pay verified cost-sharing.',
          'Providers (clinicians & facilities) deliver care and create clinical documentation.',
          'Payers (government & commercial) verify benefits and adjudicate submitted claims.',
          'Clearinghouses validate electronic claim formatting and route files securely.',
        ],
      },
      intermediate: {
        heading: 'Intermediaries, RCM Vendors & Regulators',
        body: 'Many clinics outsource billing or coding to Revenue Cycle vendors (Business Associates under HIPAA). Separately, standards bodies like X12 maintain transaction code sets such as CARC/RARC, while CMS and HHS enforce federal compliance.',
        keyPoints: [
          'Clearinghouses validate electronic syntax before transmitting claims to payers.',
          'RCM vendors handle delegated administrative workflows under formal privacy contracts.',
          'Standards bodies publish transaction formats and adjustment reason code lists.',
        ],
      },
      professional: {
        heading: 'Accountability & Business Associate Boundaries',
        body: 'Outsourcing administrative functions never transfers legal compliance accountability away from the covered healthcare entity. Written Business Associate Agreements (BAAs), role-based access, and audit logging govern third-party access to PHI.',
        operationalFocus: [
          'Confirm every external billing vendor operates under an executed BAA before granting PHI access.',
          'Track clearinghouse acknowledgments separately from payer adjudication responses.',
        ],
      },
      expert: {
        heading: 'Ecosystem Interoperability & Oversight',
        body: 'Enterprise RCM architecture balances direct payer connections, multi-clearinghouse failover, payer-delegated utilization vendors, and automated remittance pipelines while tracking governance obligations across every external partner.',
        strategicConsiderations: [
          'Audit third-party vendor SLA performance, turnaround time, and denial rework accuracy routinely.',
          'Maintain strict minimum-necessary data sharing across offshore and domestic RCM partners.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-8-table',
        title: 'Key Organizations & Their RCM Roles',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule008-orgs' },
          { type: 'glossary-ref', termIds: ['term-provider', 'term-payer', 'term-clearinghouse', 'term-npi', 'term-hipaa'] },
          {
            type: 'key-takeaways',
            items: [
              'Clearinghouses check claim structure—they do not pay claims.',
              'Standards organizations maintain code sets/formats; regulators enforce compliance rules.',
              'Third-party billing vendors operate under strict privacy and security agreements.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule008-orgs',
        caption: 'Core Organizations in the US Healthcare Revenue Cycle',
        headers: ['Stakeholder', 'Primary Role', 'Key Interaction'],
        rows: [
          ['Healthcare Provider', 'Delivers care & documents services', 'Submits claims using NPI & tax ID'],
          ['Payer / Health Plan', 'Administers benefits & adjudicates claims', 'Sends EOB/ERA payment responses'],
          ['Clearinghouse', 'Validates EDI format & routes transactions', 'Sends accept/reject acknowledgments'],
          ['RCM / Billing Company', 'Handles billing, coding, AR, or posting', 'Acts as authorized Business Associate'],
          ['CMS / HHS', 'Federal program & HIPAA oversight', 'Publishes regulations & manuals'],
          ['Standards Bodies (e.g., X12)', 'Maintains electronic code & file specs', 'Publishes official CARC/RARC lists'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-provider', 'term-payer', 'term-clearinghouse', 'term-npi', 'term-hipaa'],
    terminologyHighlights: [
      { abbr: 'BAA', term: 'Business Associate Agreement', note: 'Contract defining privacy safeguards when vendors handle PHI.' },
      { abbr: 'EDI', term: 'Electronic Data Interchange', glossaryId: 'term-edi', note: 'Standardized electronic file exchange.' },
    ],
    relatedLessons: ['ule-005', 'ule-007', 'ule-009'],
    assessmentReferences: ['asmt-01-billing-fundamentals'],
    flashcards: [
      { id: 'fc-8-1', front: 'Does a clearinghouse decide whether a claim is medically necessary?', back: 'No. Clearinghouses check electronic formatting and administrative completeness; payers adjudicate medical necessity and coverage.', category: 'Organizations' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-8-1',
        prompt: 'Which organization acts as a secure intermediary validating claim format before routing to payers?',
        options: ['Clearinghouse', 'Patient billing portal', 'Anatomy registry', 'County tax office'],
        correctIndex: 0,
        explanation: 'Clearinghouses scrub and route electronic HIPAA claim transactions between providers and payers.',
        difficulty: 'Absolute Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule008-1',
        title: 'X12 Official CARC & RARC Code Lists',
        publisher: 'X12',
        url: 'https://x12.org/codes',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Link-only standards reference; pending human verification.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Educational orientation only; verify current regulatory/contractual definitions directly with HHS/CMS/X12.',
    governance: {
      author: 'Global RCM Academy Curriculum Team',
      reviewer: 'Pending Technical Review',
      contentStatus: 'published',
      version: '1.0',
      lastVerified: '2026-12-23',
      nextReview: '2027-06-23',
      changeNote: 'Authored in Curriculum Batch 1.',
      reviewChecklistComplete: true,
    },
  },
  {
    lessonId: 'ule-009',
    slug: 'professional-vs-institutional-healthcare-settings',
    title: 'Understanding Professional and Institutional Healthcare Settings',
    summary:
      'Explains why US billing strictly separates professional (physician/clinic) services from institutional (hospital/facility) services—and how claim forms, revenue structures, and settings differ.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-04',
      domainSlug: 'us-healthcare-system',
      domainTitle: 'US Healthcare System, Delivery Models and Organizations',
      departmentGroup: 'Foundations & Clinical Context',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Professional billing covers clinician judgment and services (typically submitted on CMS-1500), whereas institutional billing covers facility resources such as rooms, nursing staff, and equipment (typically submitted on UB-04).',
    learningObjectives: [
      'Explain why a single hospital visit can produce two separate bills.',
      'Match professional vs. institutional settings to their standard US claim forms.',
      'Avoid treating physician office rules and hospital facility rules as interchangeable.',
    ],
    whatYouShouldStudyFirst: 'Review Healthcare Providers, Payers and Other Key Organizations (ule-008).',
    whatComesNext: 'Start Domain C with Introduction to Health Insurance and Insurance Plans (ule-010).',
    prerequisites: ['ule-008'],
    previousLessonId: 'ule-008',
    nextLessonId: 'ule-010',
    explanations: {
      simple: {
        heading: 'Why Patients Sometimes Receive Two Bills',
        body: 'Imagine eating at a restaurant inside a hotel: you pay for the chef who cooked your meal and separately for using the venue space. In US healthcare, a hospital supplies the room, nurses, and machines (facility bill), while the doctor bills separately for medical expertise (professional bill).',
      },
      beginner: {
        heading: 'Two Distinct Billing Tracks',
        body: 'Learning to tell professional billing from institutional billing early prevents major errors on claim forms, revenue codes, and payer follow-up.',
        keyPoints: [
          'Professional = physicians, nurse practitioners, clinics, independent practices (CMS-1500 / 837P).',
          'Institutional = hospitals, skilled nursing facilities, ambulatory/outpatient hospital departments (UB-04 / 837I).',
        ],
      },
      intermediate: {
        heading: 'Place of Service & Split Billing Mechanics',
        body: 'When a physician performs a procedure inside a hospital, both entities may submit claims: the hospital bills facility overhead using UB-04 (revenue codes + supporting detail), and the clinician bills their professional component using CMS-1500 with matching Place of Service.',
        keyPoints: [
          'Professional claims (CMS-1500 / 837P) reflect physician judgment and clinical work.',
          'Institutional claims (UB-04 / 837I) capture rooms, nursing care, supplies, and equipment.',
          'Matching Place of Service and dates across paired claims prevents avoidable rejections.',
        ],
      },
      professional: {
        heading: 'Compliance & Revenue Integrity Across Settings',
        body: 'Incorrectly billing a hospital-owned clinic as an independent office—or failing to coordinate professional and facility dates of service—causes duplicate denials, recoupments, or overpayment audits.',
        operationalFocus: [
          'Verify provider-based vs. freestanding clinic status during registration and charge capture.',
          'Coordinate professional and facility edit queues so paired claims reconcile cleanly.',
        ],
      },
      expert: {
        heading: 'Enterprise Dual-Track RCM Strategy',
        body: 'Integrated health systems operate unified patient access and HIM governance while preserving specialized mid-cycle coding, edits, and denial workflows tailored separately to professional fee (PB) and hospital billing (HB) ledgers.',
        strategicConsiderations: [
          'Monitor PB and HB denial drivers independently rather than masking trends in blended KPIs.',
          'Align patient-facing consolidated statements so recipients understand split-bill encounters.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-9-table',
        title: 'Professional vs. Institutional Billing Comparison',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule009-pbhb' },
          { type: 'worked-example', exampleId: 'ex-ule009-er' },
          { type: 'glossary-ref', termIds: ['term-cms-1500', 'term-ub-04', 'term-provider', 'term-claim'] },
          {
            type: 'related-links',
            items: [
              { label: 'Training Lab: Claim Preparation (CMS-1500 vs UB-04)', description: 'Practice distinguishing professional and institutional claims.', to: '/training-lab/claim-preparation-cms1500-vs-ub04' },
            ],
          },
          {
            type: 'key-takeaways',
            items: [
              'Professional and institutional billing are separate workflows—never interchangeable.',
              'CMS-1500 (837P) is used for professional claims; UB-04 (837I) is used for institutional claims.',
              'One hospital encounter can validly generate both a facility claim and a physician claim.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-ule009-er',
        title: 'Fictional Emergency Department Visit — Two Legitimate Claims',
        scenarioLabel: 'Simplified Fictional Scenario — US Hospital',
        context: 'Fictional Patient B visits an emergency department for a sprained ankle.',
        steps: [
          { label: 'Hospital Facility Claim (UB-04)', detail: 'Covers exam room overhead, nursing support, supplies, and equipment use.' },
          { label: 'Physician Claim (CMS-1500)', detail: 'Covers the physician medical evaluation and clinical decision-making.' },
        ],
        outcome: 'Both claims are reviewed separately by the payer under respective contract terms.',
        educationalNote: 'Fictional example illustrating standard US split-billing structure without actual code numbers.',
      },
    ],
    tables: [
      {
        id: 'tbl-ule009-pbhb',
        caption: 'Professional Billing (PB) vs. Institutional Billing (HB)',
        headers: ['Dimension', 'Professional Billing', 'Institutional Billing'],
        rows: [
          ['Who Bills?', 'Physicians, clinics, NP/PAs', 'Hospitals, SNFs, rehab facilities'],
          ['What It Covers', 'Clinical expertise & professional services', 'Rooms, nursing, supplies, equipment'],
          ['Standard US Form', 'CMS-1500', 'UB-04 (CMS-1450)'],
          ['Electronic Transaction', 'X12 837P', 'X12 837I'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-cms-1500', 'term-ub-04', 'term-provider', 'term-claim'],
    terminologyHighlights: [
      { abbr: '837P / 837I', term: 'Professional vs. Institutional Electronic Claim', note: 'HIPAA standard formats for digital submission.' },
      { abbr: 'POS', term: 'Place of Service', note: 'Indicates the setting where a professional service occurred.' },
    ],
    relatedLessons: ['ule-006', 'ule-008', 'ule-010'],
    assessmentReferences: ['asmt-04-claims-payments'],
    flashcards: [
      { id: 'fc-9-1', front: 'Which standard US claim form is used by hospitals for facility charges?', back: 'UB-04 (CMS-1450), transmitted electronically as an X12 837I.', category: 'Claims' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-9-1',
        prompt: 'Why might a patient validly receive both a hospital bill and a doctor bill from one emergency room visit?',
        options: ['The hospital billed twice by accident', 'Facility overhead and clinician professional services are billed on separate claims', 'Insurance never covers emergency rooms', 'Only clinics use electronic claims'],
        correctIndex: 1,
        explanation: 'Hospital facility charges (UB-04) and physician professional services (CMS-1500) represent distinct billed components.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule009-1',
        title: 'CMS Medicare Coding & Billing Resource Portal',
        publisher: 'Centers for Medicare & Medicaid Services (CMS)',
        url: 'https://www.cms.gov/medicare/coding-billing',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Pending formal Source Registry review.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['Medicare', 'Medicaid', 'Commercial'],
    unverifiedSampleNotice: 'Educational comparison only; always verify specific place-of-service and billing manuals per payer.',
    governance: {
      author: 'Global RCM Academy Curriculum Team',
      reviewer: 'Pending Technical Review',
      contentStatus: 'published',
      version: '1.0',
      lastVerified: '2026-12-23',
      nextReview: '2027-06-23',
      changeNote: 'Authored in Curriculum Batch 1.',
      reviewChecklistComplete: true,
    },
  },
];
