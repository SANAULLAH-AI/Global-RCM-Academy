import type { UniversalLessonRecord } from '../../types/lessonEngine';

export const LESSONS_CYCLE_AND_PAYERS: UniversalLessonRecord[] = [
  {
    lessonId: 'ule-004',
    slug: 'understanding-the-healthcare-revenue-cycle',
    title: 'Understanding the Healthcare Revenue Cycle',
    summary:
      'A complete 9-step visual walkthrough of the end-to-end healthcare revenue cycle—from initial appointment scheduling through final reconciliation and analytics.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-01',
      domainSlug: 'medical-billing-fundamentals',
      domainTitle: 'Medical Billing Fundamentals and Professional Foundations',
      departmentGroup: 'Foundations & Clinical Context',
      categoryId: 'cat-01-a',
      topicId: 'top-01-1',
      conceptIds: ['con-rcm-lifecycle', 'con-clean-claim', 'con-era-835', 'con-ar-aging'],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 15,
    oneLineDefinition:
      'The healthcare revenue cycle is the repeating operational chain of nine interconnected steps converting scheduled patient care into documented encounters, adjudicated claims, reconciled payments, and preventive performance insights.',
    learningObjectives: [
      'Trace all nine standard steps of the healthcare revenue cycle in chronological order.',
      'Identify the primary team owner and deliverable at each lifecycle gate.',
      'Calculate and interpret an illustrative Days in Accounts Receivable (DAR) example.',
      'Explain why feedback loops from Stage 9 feed directly back into Stage 1.',
    ],
    whatYouShouldStudyFirst:
      'Complete "What Is Revenue Cycle Management?" and "Medical Billing vs Medical Coding" first.',
    whatComesNext:
      'Finish the foundational sequence with "What Is a Health Insurance Payer?" to understand cost-sharing and plan rules.',
    prerequisites: ['ule-002', 'ule-003'],
    previousLessonId: 'ule-003',
    nextLessonId: 'ule-005',
    explanations: {
      simple: {
        heading: 'A Nine-Stop Journey for Every Visit',
        body: 'Every time someone books a medical visit, the visit travels around a nine-stop loop: booking, checking coverage, seeing the doctor, translating the visit into codes, checking the bill, sending it to the insurer, receiving the payment, resolving any leftover questions, and learning how to do better next time.',
        analogy:
          'Think of it like an airport journey—check-in, security, boarding, flight, baggage claim, and feedback surveys all depend on each earlier step running smoothly.',
      },
      beginner: {
        heading: 'Seeing the Complete Map Before Specializing',
        body: 'Most RCM roles focus on just one or two stops—such as eligibility verification or payment posting. Learning the full nine-step map helps beginners see why their specific checklist protects teammates working weeks later.',
        keyPoints: [
          'Steps 1–3 happen before or as the patient arrives (front-end access).',
          'Steps 4–5 capture the visit and convert clinical notes into charges and codes (mid-cycle).',
          'Steps 6–9 move claims out, bring cash in, fix denials, and monitor metrics (back-end).',
        ],
      },
      intermediate: {
        heading: 'Operational Bottlenecks and Aging Velocity',
        body: 'Revenue cycle health depends on smooth handoff velocity between steps. Delayed provider signatures pause Step 4 (coding), unworked clearinghouse stops freeze Step 6 (submission), and unposted remits inflate apparent Days in Accounts Receivable (DAR) in Step 8.',
        keyPoints: [
          'Measure cycle lag between Date of Service (DOS) and Claim Submission Date.',
          'Categorize Accounts Receivable into aging buckets (0–30, 31–60, 61–90, 91–120, 120+ days).',
          'Differentiate true uncollected payer risk from unposted cash awaiting reconciliation.',
        ],
      },
      professional: {
        heading: 'Control Gates, Reconciliation, and Exception Queues',
        body: 'RCM managers embed control gates at every step: duplicate-patient checks at scheduling, active benefit confirmation prior to DOS, pre-bill coding/scrubber edits prior to 837 release, daily ERA/EFT bank matching, and tiered timely-filing alerts across aging queues.',
        operationalFocus: [
          'Prevent "silent backlogs" by monitoring unbilled accounts (DNFB — Discharged Not Final Billed) alongside aged AR.',
          'Standardize workqueue prioritization by dollar risk, timely-filing deadline, and denial recoverability.',
        ],
      },
      expert: {
        heading: 'Closed-Loop Optimization and Capital Efficiency',
        body: 'Senior revenue-cycle leaders treat the lifecycle as a coupled queuing system rather than independent silos. Reducing variance in front-end eligibility and mid-cycle charge lag often yields greater working-capital release than expanding back-end collections staff.',
        strategicConsiderations: [
          'Track total cost-to-collect alongside net collection rate and denial rework ratios.',
          'Balance patient-friendly financial communications with transparent, accurate pre-service estimation.',
          'Tailor automation and KPI denominators carefully across ambulatory, facility, and international systems.',
        ],
      },
    },
    sections: [
      {
        id: 'lifecycle-visual',
        title: 'Visual Revenue Cycle Map',
        blocks: [{ type: 'diagram', diagramId: 'diag-rcm-lifecycle' }],
      },
      {
        id: 'nine-steps-detail',
        title: 'Step-by-Step Nine-Stage Walkthrough',
        blocks: [
          {
            type: 'numbered-workflow',
            title: 'The Nine Standard Lifecycle Stages',
            steps: [
              { stepNumber: '01', title: 'Scheduling & Pre-Registration', owner: 'Scheduling', description: 'Book visit, capture accurate identity details, and check for duplicate charts.', output: 'Scheduled encounter' },
              { stepNumber: '02', title: 'Eligibility & Benefits Verification', owner: 'Patient Access', description: 'Confirm active coverage, network status, cost-sharing, and prior auth requirements.', output: 'Coverage clearance' },
              { stepNumber: '03', title: 'Check-In & Financial Communication', owner: 'Front Desk', description: 'Verify photo ID/cards per policy, review estimates, and collect applicable copays.', output: 'Checked-in visit' },
              { stepNumber: '04', title: 'Clinical Documentation & Charge Capture', owner: 'Clinician', description: 'Record complete clinical notes and capture billable services delivered.', output: 'Signed encounter note' },
              { stepNumber: '05', title: 'Medical Coding & Validation', owner: 'Coding Team', description: 'Translate documented conditions and services into standardized codes using official guidelines.', output: 'Coded encounter' },
              { stepNumber: '06', title: 'Claim Scrubbing & Submission', owner: 'Billing / Clearinghouse', description: 'Run automated edits, transmit standardized claims, and clear front-end rejections.', output: 'Accepted claim' },
              { stepNumber: '07', title: 'Adjudication & Payment Posting', owner: 'Payment Posting', description: 'Receive ERA/EOB notices, match deposits, and record payments, adjustments, and patient share.', output: 'Updated ledger' },
              { stepNumber: '08', title: 'AR Follow-Up, Denials & Patient Billing', owner: 'AR & Billing', description: 'Work aged claims, investigate/appeal denials, and send accurate patient statements.', output: 'Resolved zero balance' },
              { stepNumber: '09', title: 'Reporting & Continuous Improvement', owner: 'RCM Leadership', description: 'Monitor KPIs, surface root-cause trends, and refine upstream intake and documentation controls.', output: 'Preventive feedback loop' },
            ],
          },
        ],
      },
      {
        id: 'dar-formula-section',
        title: 'Measuring Cycle Speed: Days in AR (Illustrative)',
        blocks: [{ type: 'formula', formulaId: 'form-days-in-ar' }],
      },
      {
        id: 'aging-table-section',
        title: 'AR Aging Buckets Reference',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ar-buckets' },
          {
            type: 'key-takeaways',
            items: [
              'The nine stages form a continuous loop—Stage 9 analytics strengthen Stage 1 intake.',
              'Days in AR estimates how long billed balances remain unpaid on average.',
              'Aging buckets help teams prioritize older balances before timely filing deadlines expire.',
            ],
          },
          {
            type: 'glossary-ref',
            termIds: ['term-rcm', 'term-ar', 'term-era', 'term-clean-claim', 'term-appeal'],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ar-buckets',
        caption: 'Standard Accounts Receivable (AR) Aging Intervals',
        headers: ['Aging Bucket', 'Typical Interpretation', 'Operational Focus'],
        rows: [
          ['0–30 Days', 'Recently submitted claims awaiting routine adjudication', 'Monitor clearinghouse acknowledgments & payer receipt'],
          ['31–60 Days', 'Slightly delayed past typical electronic turnaround', 'Check claim status and verify no missing attachments'],
          ['61–90 Days', 'Elevated risk of unresolved issue or stalled review', 'Active payer follow-up, escalation, or appeal tracking'],
          ['91–120 Days', 'Critical approaching deadline zone for many plans', 'Urgent supervisory review and timely-filing protection'],
          ['120+ Days', 'Severely aged balances requiring strict root-cause triage', 'Assess recoverability, escalate exceptions, document outcomes'],
        ],
        footnote: 'General illustrative framework. Actual timely filing limits vary dramatically by contract, payer, and jurisdiction.',
      },
    ],
    diagrams: [
      {
        id: 'diag-rcm-lifecycle',
        kind: 'rcm-lifecycle',
        title: 'Three-Phase, Nine-Step Healthcare Revenue Cycle',
        description: 'Structured overview grouping the nine stages into Front-End, Mid-Cycle, and Back-End with a closed improvement feedback loop.',
        caption: 'Figure 4.1 — Complete conceptual revenue cycle highlighting upstream-to-downstream dependencies and the continuous improvement loop.',
        accessibleSummary:
          'Diagram organized in three color-coded columns: Front-End (1. Scheduling, 2. Eligibility, 3. Check-in), Mid-Cycle (4. Documentation, 5. Coding), and Back-End (6. Claim Submission, 7. Payment Posting, 8. AR & Denials, 9. Reporting). A return arrow links Reporting back to Scheduling for root-cause prevention.',
      },
    ],
    formulas: [
      {
        id: 'form-days-in-ar',
        title: 'Days in Accounts Receivable (DAR)',
        expression: 'Days in AR = Total Current Receivables ÷ Average Daily Charges',
        variables: [
          { symbol: 'Total Current Receivables', label: 'Ending AR Balance', description: 'Unpaid dollar balance owed by payers and patients (minus unapplied credits if following net basis).' },
          { symbol: 'Average Daily Charges', label: 'Daily Charge Volume', description: 'Total gross charges over a chosen trailing window (commonly 90 or 180 days) divided by the number of calendar days in that window.' },
        ],
        workedExample: {
          label: 'Illustrative Fictional Outpatient Practice',
          inputs: [
            { label: 'Total current AR balance', value: '$120,000' },
            { label: 'Total charges over past 90 days', value: '$270,000' },
            { label: 'Window length', value: '90 calendar days' },
          ],
          calculationSteps: [
            'Average Daily Charges = $270,000 ÷ 90 = $3,000 / day',
            'Days in AR = $120,000 ÷ $3,000 = 40 days',
          ],
          result: '40 Days in AR (Illustrative)',
          interpretation: 'On average, this fictional clinic carries about 40 days of charges in unpaid receivables. Compare internally over time using the exact same formula definition.',
        },
        disclaimer: 'Illustrative fictional numbers only. Organizations differ on whether they calculate DAR using gross or net receivables and 90-day vs. 180-day windows.',
      },
    ],
    glossaryReferences: ['term-rcm', 'term-ar', 'term-era', 'term-clean-claim', 'term-appeal'],
    terminologyHighlights: [
      { abbr: 'AR', term: 'Accounts Receivable', glossaryId: 'term-ar', note: 'Total unpaid balances owed to the provider.' },
      { abbr: 'DAR', term: 'Days in AR', note: 'Average number of days to collect a day of charges.' },
      { abbr: 'DOS', term: 'Date of Service', note: 'Calendar date the patient received clinical care.' },
    ],
    relatedLessons: ['ule-001', 'ule-002', 'ule-005'],
    assessmentReferences: ['quiz-rcm-basics'],
    flashcards: [
      {
        id: 'fc-004-1',
        front: 'What is the basic formula for Days in AR (DAR)?',
        back: 'Total Current Receivables ÷ Average Daily Charges (keeping your chosen trailing window consistent over time).',
        category: 'KPI Formula',
      },
      {
        id: 'fc-004-2',
        front: 'Why does Stage 9 (Reporting & Analytics) connect back to Stage 1?',
        back: 'Analyzing recurring denial and delay causes enables upstream teams to fix intake, eligibility, and documentation gaps before new claims are submitted.',
        category: 'Lifecycle Logic',
      },
    ],
    knowledgeChecks: [
      {
        id: 'kc-004-1',
        prompt: 'A fictional practice has $90,000 in current receivables and averages $3,000 in daily charges. What is its illustrative Days in AR?',
        options: ['15 days', '30 days', '45 days', '90 days'],
        correctIndex: 1,
        explanation: '$90,000 ÷ $3,000 = 30 Days in AR using the illustrative formula.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule004-cms',
        title: 'CMS Claims Processing & Administrative Guidance',
        publisher: 'Centers for Medicare & Medicaid Services',
        url: 'https://www.cms.gov/medicare/coding-billing',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        lastVerified: '2026-11-15',
      },
      {
        id: 'cit-ule004-who',
        title: 'WHO Health Financing Overview',
        publisher: 'World Health Organization',
        url: 'https://www.who.int/health-topics/health-financing',
        classification: 'official-guidance',
        jurisdiction: 'Global',
        lastVerified: '2026-11-01',
      },
    ],
    jurisdiction: 'Global (US examples noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Demonstration sample lesson with illustrative arithmetic only—not benchmark guarantees.',
    governance: {
      author: 'Global RCM Academy Editorial Draft',
      reviewer: 'Pending Certified Subject-Matter Review',
      contentStatus: 'published',
      version: '1.0-sample',
      lastVerified: '2026-12-22',
      nextReview: '2027-06-22',
      changeNote: 'Initial structured sample lesson authored for the Universal Learning Engine.',
      reviewChecklistComplete: false,
    },
  },
  {
    lessonId: 'ule-005',
    slug: 'what-is-a-health-insurance-payer',
    title: 'What Is a Health Insurance Payer?',
    summary:
      'Learn what health insurance payers do, how public and commercial payers differ, how US cost-sharing works, and why global systems vary.',
    lessonType: 'payer-policy',
    taxonomy: {
      domainId: 'md-05',
      domainSlug: 'health-insurance-fundamentals',
      domainTitle: 'Health Insurance Fundamentals, Payers, Plans and Networks',
      departmentGroup: 'Patient Access & Coverage',
      categoryId: 'cat-05-b',
      topicId: 'top-05-3',
      conceptIds: ['con-cost-sharing', 'con-global-comparison'],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 14,
    oneLineDefinition:
      'A health insurance payer is the public agency, commercial insurer, or employer-sponsored plan responsible for administering health benefits, reviewing submitted claims, and reimbursing covered healthcare services according to plan rules.',
    learningObjectives: [
      'Define the core administrative roles performed by a health insurance payer.',
      'Compare commercial plans, public programs, and non-US financing systems without conflating rules.',
      'Trace a simplified coverage decision tree for a submitted service.',
      'Calculate an illustrative patient cost-sharing split using deductible and coinsurance.',
    ],
    whatYouShouldStudyFirst:
      'Review "Understanding the Healthcare Revenue Cycle" first so payer adjudication fits clearly in context.',
    whatComesNext:
      'Explore the Master Taxonomy (/taxonomy) to inspect specialized payer domains covering Medicare, Medicaid, Commercial Plans, and Global Frameworks.',
    prerequisites: ['ule-004'],
    previousLessonId: 'ule-004',
    nextLessonId: 'ule-006',
    explanations: {
      simple: {
        heading: 'The Organization That Reviews the Bill and Pays Its Share',
        body: 'When someone has health coverage, a payer is the organization behind their insurance card—whether a private insurance company, an employer’s health fund, or a government program. When a clinic sends a bill, the payer checks the rules, decides what is covered, pays its share, and explains any remaining share for the patient.',
        analogy:
          'Think of a payer as a rulebook keeper who checks whether a visit qualifies under the plan’s promised benefits before releasing payment.',
      },
      beginner: {
        heading: 'Commercial, Public, and Self-Pay Categories',
        body: 'Not all payers operate identically. In the United States, common payer categories include commercial insurers (often through employers or marketplaces), government programs (such as Medicare and Medicaid), and specialized payers (like workers’ compensation). When a patient has no active coverage, the patient is considered self-pay.',
        keyPoints: [
          'Network contracts determine agreed allowed amounts between providers and payers.',
          'Cost-sharing tools—deductibles, copayments, and coinsurance—split covered costs.',
          'Rules change by plan year and differ dramatically outside the United States.',
        ],
      },
      intermediate: {
        heading: 'Benefit Rules, Networks, and Adjudication Logic',
        body: 'During adjudication, a payer typically validates active enrollment on the date of service, checks provider network participation, reviews prior authorization or referral rules, applies medical-necessity and bundling edits, calculates the contracted allowed amount, and splits liability between plan payment and member responsibility.',
        keyPoints: [
          'In-network providers generally accept the payer’s allowed amount and write off the excess billed charge.',
          'Out-of-network billing rights vary strictly by federal/state protections and plan design.',
          'Always verify coordination of benefits when a member holds two active policies.',
        ],
      },
      professional: {
        heading: 'Contracted Fee Schedules and Payer-Specific Nuance',
        body: 'Operational teams manage payer diversity through enrollment records (ensuring credentialed NPI/TIN linkage), payer-specific submission rules, timely filing trackers, and regular variance auditing comparing actual remittance allowed amounts against active contracts.',
        operationalFocus: [
          'Verify plan-specific cost-sharing rules directly during eligibility inquiries before scheduled care.',
          'Distinguish Medicare Fee-for-Service administrative rules from Medicare Advantage private-plan rules.',
          'Flag contract renewal dates and annual policy updates for timely system table updates.',
        ],
      },
      expert: {
        heading: 'Financing Architecture & Global Comparison Discipline',
        body: 'Globally, the term "payer" encompasses diverse institutional structures—from tax-funded public delivery systems (e.g., NHS-style budgets) and statutory social health insurance funds to mixed private-public regulated markets. Senior leaders and educators must maintain strict jurisdiction tags so US multi-payer adjudication rules (e.g., deductibles, coinsurance, CMS-1500) are never erroneously generalized to universal public frameworks.',
        strategicConsiderations: [
          'Evaluate payer mix concentration, denial propensity, and contract escalation terms during strategic financial planning.',
          'Maintain clean separation between US regulatory compliance and regional privacy/financing regimes (e.g., GDPR/national schemes).',
        ],
      },
    },
    sections: [
      {
        id: 'payer-definition',
        title: 'Core Definition & Primary Functions',
        blocks: [
          {
            type: 'definition',
            term: 'Health Insurance Payer',
            definition:
              'An organization—public, private, or employer-sponsored—that finances and administers healthcare coverage by enrolling members, maintaining provider networks, adjudicating claims, and issuing reimbursement according to contract or statutory terms.',
            sourceClassification: 'educational-interpretation',
          },
          {
            type: 'comparison-table',
            tableId: 'tbl-payer-types',
          },
        ],
      },
      {
        id: 'decision-tree-section',
        title: 'How a Payer Evaluates a Claim (Decision Tree)',
        blocks: [{ type: 'diagram', diagramId: 'diag-payer-tree' }],
      },
      {
        id: 'cost-sharing-section',
        title: 'Understanding Patient Cost-Sharing (Illustrative)',
        blocks: [
          { type: 'diagram', diagramId: 'diag-cost-share' },
          { type: 'formula', formulaId: 'form-cost-share' },
          {
            type: 'warning-compliance',
            title: 'Plan-Specific & Jurisdiction Notice',
            body: 'Deductibles, copayments, coinsurance rates, preventive exemptions, and out-of-pocket maximums vary by plan year, contract, and law. Never quote illustrative numbers as real patient liability—always verify active plan benefits.',
            jurisdictionNote: 'US cost-sharing example; non-US systems vary significantly',
          },
        ],
      },
      {
        id: 'global-comparison-section',
        title: 'Global Scope: Avoiding US Rule Misapplication',
        blocks: [
          {
            type: 'explanation',
            title: 'How Non-US Healthcare Systems Differ',
            collapsible: true,
            defaultOpen: true,
            body: 'Many countries operate universal tax-funded systems, statutory social health insurance funds, or dual public-private models with minimal point-of-service claims processing. Concepts like commercial deductibles, X12 837 clearinghouses, or US HIPAA rules apply specifically to US billing workflows—not domestic care in the UK, Canada, EU, Australia, or elsewhere.',
          },
          {
            type: 'key-takeaways',
            items: [
              'A health insurance payer evaluates eligibility, network status, coverage rules, and allowed amounts.',
              'Contractual adjustments represent the gap between billed charges and contracted allowed rates for in-network providers.',
              'Illustrative cost-sharing formulas clarify arithmetic logic without substituting for live eligibility checks.',
              'Always confirm which country’s financing model applies before applying billing terminology.',
            ],
          },
          {
            type: 'glossary-ref',
            termIds: ['term-allowed-amount', 'term-deductible', 'term-coinsurance', 'term-eob', 'term-npi'],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-payer-types',
        caption: 'Major Healthcare Payer Categories (Conceptual Comparison)',
        headers: ['Payer Category', 'Who Funds / Sponsors It', 'Examples (Jurisdiction)', 'Key Billing Characteristic'],
        rows: [
          ['Commercial / Private', 'Employers, individuals, or marketplaces', 'Private insurers (US & global supplemental)', 'Contracted networks, plan-specific cost sharing'],
          ['Public / Government', 'Federal, state, or regional taxes', 'Medicare & Medicaid (US); public funds globally', 'Statutory rules, public fee schedules, strict oversight'],
          ['Medicare Advantage', 'Public funding administered by private plans', 'Part C plans (United States)', 'Combines Medicare scope with private plan admin & auth rules'],
          ['Specialized / Liability', 'Employer injury funds or auto policies', 'Workers’ comp & auto liability (varies by state/country)', 'Separate claim forms, injury documentation, non-standard timelines'],
          ['Self-Pay', 'Patient directly (no active third-party coverage)', 'Global', 'Transparent good-faith estimates & financial assistance policies'],
        ],
        footnote: 'High-level educational overview only; consult official program manuals for exact eligibility and reimbursement rules.',
      },
    ],
    diagrams: [
      {
        id: 'diag-payer-tree',
        kind: 'payer-decision-tree',
        title: 'Conceptual Claim Adjudication Decision Tree',
        description: 'Step-by-step yes/no gates a payer evaluates before calculating allowed amounts and cost sharing.',
        caption: 'Figure 5.1 — Simplified adjudication decision sequence demonstrating why eligibility, network status, and prior authorization matter sequentially.',
        accessibleSummary:
          'Decision tree with four checkpoints: 1. Active coverage on Date of Service? (No -> coverage denial; Yes -> next). 2. Provider in network? (No -> out-of-network rules; Yes -> next). 3. Required prior auth obtained? (No -> auth denial; Yes -> next). 4. Apply contracted allowed amount and split between payer payment and patient cost-sharing.',
      },
      {
        id: 'diag-cost-share',
        kind: 'cost-share-comparison',
        title: 'Illustrative Allowed-Amount Split Visualization',
        description: 'Proportional breakdown comparing billed charge, contractual adjustment, payer payment, and illustrative patient coinsurance.',
        caption: 'Figure 5.2 — Simplified fictional visual ($200 billed, $120 allowed, $80 adjustment; after deductible met, illustrative 80/20 split yields $96 payer / $24 patient).',
        accessibleSummary:
          'Horizontal stacked comparison bar: Top bar shows $200 fictional billed charge divided into $120 allowed amount and $80 contractual adjustment. Bottom bar breaks the $120 allowed amount into $96 illustrative payer share (80%) and $24 illustrative patient coinsurance (20%).',
      },
    ],
    formulas: [
      {
        id: 'form-cost-share',
        title: 'Illustrative Allowed-Amount & Coinsurance Split',
        expression: 'Contractual Adjustment = Billed − Allowed  |  Patient Share = Allowed × Coinsurance %',
        variables: [
          { symbol: 'Billed Charge', label: 'Submitted Charge', description: 'Provider’s standard list charge sent on the claim.' },
          { symbol: 'Allowed Amount', label: 'Contracted Rate', description: 'Maximum eligible amount determined under the plan contract.' },
          { symbol: 'Coinsurance %', label: 'Member Percentage', description: 'Illustrative percentage owed by the member once any deductible is satisfied.' },
        ],
        workedExample: {
          label: 'Simplified Fictional Example (Deductible Already Met)',
          inputs: [
            { label: 'Fictional billed charge', value: '$200' },
            { label: 'Fictional in-network allowed amount', value: '$120' },
            { label: 'Illustrative plan/patient coinsurance', value: '80% plan / 20% patient' },
          ],
          calculationSteps: [
            'Contractual Adjustment = $200 − $120 = $80 (not billed to patient)',
            'Plan Payment = $120 × 0.80 = $96',
            'Patient Coinsurance = $120 × 0.20 = $24',
          ],
          result: '$96 Payer / $24 Patient / $80 Adjustment',
          interpretation: 'Notice that the 20% coinsurance applies to the $120 allowed amount—not the $200 original billed charge.',
        },
        disclaimer: 'Purely fictional numbers for arithmetic education. Never apply these figures to any real plan or service.',
      },
    ],
    glossaryReferences: ['term-allowed-amount', 'term-deductible', 'term-coinsurance', 'term-eob', 'term-npi'],
    terminologyHighlights: [
      { abbr: 'NPI', term: 'National Provider Identifier', glossaryId: 'term-npi', note: 'Unique 10-digit US provider identifier.' },
      { abbr: 'OOP', term: 'Out-of-Pocket', note: 'Patient share via deductible, copay, or coinsurance.' },
    ],
    relatedLessons: ['ule-001', 'ule-002', 'ule-004'],
    assessmentReferences: ['quiz-rcm-basics'],
    flashcards: [
      {
        id: 'fc-005-1',
        front: 'In a participating in-network claim, what happens to the difference between the billed charge and the allowed amount?',
        back: 'It is normally recorded as a contractual adjustment (write-off) and is not billed to the patient.',
        category: 'Adjudication Rule',
      },
      {
        id: 'fc-005-2',
        front: 'Is coinsurance calculated from the billed charge or the contracted allowed amount?',
        back: 'On standard in-network plans, coinsurance is calculated as a percentage of the contracted allowed amount.',
        category: 'Cost Sharing',
      },
    ],
    knowledgeChecks: [
      {
        id: 'kc-005-1',
        prompt: 'Using a fictional $100 allowed amount and an illustrative 20% coinsurance rate (with deductible already met), what is the patient’s coinsurance share?',
        options: ['$10', '$20', '$80', '$100'],
        correctIndex: 1,
        explanation: '$100 × 0.20 = $20 illustrative patient coinsurance; the fictional plan pays the remaining $80.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule005-hcg',
        title: 'HealthCare.gov Glossary of Health Coverage & Medical Terms',
        publisher: 'U.S. Centers for Medicare & Medicaid Services',
        url: 'https://www.healthcare.gov/glossary/',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        lastVerified: '2026-10-22',
      },
      {
        id: 'cit-ule005-who',
        title: 'WHO Universal Health Coverage & Financing',
        publisher: 'World Health Organization',
        url: 'https://www.who.int/health-topics/health-financing',
        classification: 'official-guidance',
        jurisdiction: 'Global',
        lastVerified: '2026-11-01',
      },
    ],
    jurisdiction: 'United States (with Global Comparison)',
    payerApplicability: ['Commercial', 'Medicare', 'Medicaid', 'Medicare Advantage', 'All Payers'],
    unverifiedSampleNotice:
      'Demonstration sample lesson. Illustrative dollar amounts are fictional and do not represent real fee schedules or benefit terms.',
    governance: {
      author: 'Global RCM Academy Editorial Draft',
      reviewer: 'Pending Certified Subject-Matter Review',
      contentStatus: 'published',
      version: '1.0-sample',
      lastVerified: '2026-12-22',
      nextReview: '2027-06-22',
      changeNote: 'Initial structured sample lesson authored for the Universal Learning Engine.',
      reviewChecklistComplete: false,
    },
  },
];
