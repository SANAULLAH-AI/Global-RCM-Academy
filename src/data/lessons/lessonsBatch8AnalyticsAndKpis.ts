import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH8_MD29 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending RCM Analytics, KPIs & Financial Performance Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-24',
  nextReview: '2027-06-24',
  changeNote:
    'Authored in Curriculum Batch 8 (Prompt 18). United States-focused KPI, reporting, and financial-performance education. ZERO invented industry benchmarks, reimbursement rates, or real provider financials. Every numeric example is strictly fictional.',
  reviewChecklistComplete: true,
};

const CIT_ACADEMY_US = {
  id: 'cit-b8a-academy-us',
  title: 'Global RCM Academy Original Educational Synthesis',
  publisher: 'Global RCM Academy',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-24',
  notes: 'Original illustrative KPI formulas and fictional worked calculations strictly for education.',
};

const CIT_HFMA_US = {
  id: 'cit-b8a-hfma',
  title: 'HFMA Revenue Cycle Educational Resources (Pending Verification)',
  publisher: 'Healthcare Financial Management Association',
  url: 'https://www.hfma.org/',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-24',
  notes: 'External educational reference portal (pending CMS verification). Proprietary content NOT reproduced.',
};

const CIT_CMS_PI = {
  id: 'cit-b8a-cms-pi',
  title: 'CMS Program Integrity & Billing Portal (Pending Verification)',
  publisher: 'Centers for Medicare & Medicaid Services',
  url: 'https://www.cms.gov/medicare/program-integrity',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-24',
  notes: 'Official US CMS program-integrity portal (pending verification). Educational reference only.',
};

/**
 * Curriculum Batch 8 — Part B:
 * Domain md-29 — RCM Analytics, KPIs, Reporting and Financial Performance
 * Lessons: ule-112 through ule-119 (8 original US-specific lessons with rigorous KPI formulas).
 *
 * ZERO invented industry benchmarks, universal targets, payer rates, or real financial datasets.
 */
export const LESSONS_BATCH8_ANALYTICS_AND_KPIS: UniversalLessonRecord[] = [
  {
    lessonId: 'ule-112',
    slug: 'introduction-to-rcm-analytics-performance-measurement',
    title: 'Introduction to RCM Analytics and Performance Measurement',
    summary:
      'Establishes why trustworthy RCM analytics starts with clean definitions, leading vs. lagging indicators, clear segmentation, and skepticism toward vanity percentages—before jumping to charts or conclusions.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-29',
      domainSlug: 'rcm-analytics-kpis-reporting',
      domainTitle: 'RCM Analytics, KPIs, Reporting and Financial Performance',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-29-a',
      topicId: 'top-29-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'RCM analytics transforms verified operational, claim, remittance, and financial data into structured insights separating normal variation from actionable workflow risks.',
    learningObjectives: [
      'Differentiate leading operational indicators from lagging financial outcomes.',
      'Identify why data-quality checks MUST precede KPI interpretation.',
      'Explain why universal "magic benchmark" claims mislead diverse healthcare organizations.',
    ],
    whatYouShouldStudyFirst: 'Review RCM Team Management, Communication and Performance Oversight (ule-111).',
    whatComesNext: 'Continue to RCM KPI Definitions, Formulas and Data Sources (ule-113).',
    prerequisites: ['ule-111'],
    previousLessonId: 'ule-111',
    nextLessonId: 'ule-113',
    explanations: {
      simple: {
        heading: 'Measuring What Actually Matters—Honestly',
        body: 'Analytics acts like a clinic’s dashboard gauges. Before reacting to a warning light, always check that the sensor works and you know what the gauge actually measures.',
      },
      beginner: {
        heading: 'Leading vs. Lagging Indicators',
        body: 'Leading indicators show early signals you can act on now (unbilled holds, front-end rejections, posting lag). Lagging indicators reflect outcomes weeks or months later (cash collected, Net Collection Rate, Days in AR).',
        keyPoints: [
          'Always ask: What is counted? What is excluded? What date range is used?',
          'Segment averages by payer, clinic, provider, and specialty—totals hide pockets of trouble.',
        ],
      },
      intermediate: {
        heading: 'Four Common Data-Quality Traps',
        body: 'Distorted metrics routinely come from (1) Unreconciled ERA/bank feeds, (2) Duplicate test claims left in live tables, (3) Mixing gross AR with net revenue, and (4) Changing definitions mid-year without relabeling charts.',
        keyPoints: [
          'Two lines moving together (correlation) never automatically proves one caused the other.',
          'Small denominators create wild percentage swings—always display raw counts alongside percentages.',
        ],
      },
      professional: {
        heading: 'Building Trustworthy Analytics Culture',
        body: 'Pair every scorecard with a concise KPI dictionary naming the exact system of record, refresh cadence, formula owner, and known caveats so Finance, Operations, and Coding debate solutions rather than arguing whose spreadsheet is right.',
        operationalFocus: [
          'Reconcile dashboard cash totals directly against general ledger/bank deposits before distribution.',
          'Flag incomplete current-month cohorts clearly so immature claims do not mimic performance drops.',
        ],
      },
      expert: {
        heading: 'Decision-Ready Analytics Governance',
        body: 'Mature organizations treat analytics definitions as version-controlled assets governed jointly by Revenue Integrity, Finance, and IT—distinguishing illustrative external education from verified internal baselines without chasing unverified "industry average" lore.',
        strategicConsiderations: [
          'Remember: organizational payer mix, specialty, state Medicaid rules, and contract structure drive natural KPI differences.',
          'Preserve historical definition snapshots so multi-year trend reviews stay apples-to-apples.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-112-1',
        title: 'Leading vs. Lagging Metrics & Analytics Hygiene',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-112-indicators' },
          { type: 'glossary-ref', termIds: ['term-kpi-dashboard', 'term-variance-analysis', 'term-rcm'] },
          {
            type: 'key-takeaways',
            items: [
              'Combine leading operational indicators (holds, rejects, lag) with lagging financial outcomes (NCR, cash, Days in AR).',
              'Validate data quality and exact definitions before interpreting any percentage change.',
              'Avoid relying on unverified "universal benchmark" numbers across unlike organizations.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-112-1',
        title: 'Why Small Sample Counts Mislead Averages',
        scenarioLabel: 'Fictional US Specialty Report',
        context: 'A dashboard flags a "100% denial rate" for Payer Z last week.',
        steps: [
          { label: 'Step 1', detail: 'Checks raw counts behind the percentage: only 1 claim adjudicated for Payer Z all week.' },
          { label: 'Step 2', detail: 'Notes small denominator caveat and checks whether it was a single isolated administrative missing attachment—not a systemic crisis.' },
        ],
        outcome: 'Prevents panic and focuses analyst time on high-volume root causes.',
        educationalNote: 'Fictional illustration of denominator discipline.',
      },
    ],
    tables: [
      {
        id: 'tbl-112-indicators',
        caption: 'Leading Operational Indicators vs. Lagging Financial Outcomes',
        headers: ['Type', 'Timing', 'Illustrative RCM Metrics', 'Best Use'],
        rows: [
          ['Leading', 'Real-time / weekly', 'Unbilled holds, rejection rate, posting lag, PA completion', 'Catch upstream bottlenecks early'],
          ['Lagging', 'Monthly / quarterly', 'Net Collection Rate, Days in AR, cash collected, write-offs', 'Evaluate realized financial outcomes'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-kpi-dashboard', 'term-variance-analysis', 'term-rcm'],
    terminologyHighlights: [
      { abbr: 'KPI', term: 'Key Performance Indicator', note: 'Defined, measurable indicator tied to an operational or financial objective.' },
    ],
    relatedLessons: ['ule-111', 'ule-113', 'ule-118'],
    assessmentReferences: ['asmt-12-ops-analytics-kpis'],
    flashcards: [
      { id: 'fc-112-1', front: 'Why should dashboards always show raw counts next to percentages?', back: 'Tiny denominators produce dramatic percentage swings (like 1 of 1 = 100%) that may represent noise rather than a real trend.', category: 'Analytics' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-112-1',
        prompt: 'What should an analyst do FIRST when a dashboard shows a sudden spike in a KPI?',
        options: [
          'Verify data quality, underlying counts, date windows, and recent definition/batch changes before drawing conclusions.',
          'Immediately fire the billing vendor.',
          'Delete the spike from the slide deck.',
          'Assume correlation with last month’s holiday proves causation.',
        ],
        correctIndex: 0,
        explanation: 'Data-quality verification separates real operational shifts from reporting or timing artifacts.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_HFMA_US, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH8_MD29,
  },
  {
    lessonId: 'ule-113',
    slug: 'rcm-kpi-definitions-formulas-data-sources',
    title: 'RCM KPI Definitions, Formulas and Data Sources',
    summary:
      'Provides a rigorous reference guide mapping core RCM KPI families to their required system data sources, basis distinctions (claim-level vs. account-level vs. dollar-based), exclusions, and cross-organization definition differences.',
    lessonType: 'calculation',
    taxonomy: {
      domainId: 'md-29',
      domainSlug: 'rcm-analytics-kpis-reporting',
      domainTitle: 'RCM Analytics, KPIs, Reporting and Financial Performance',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-29-a',
      topicId: 'top-29-1',
      conceptIds: ['con-core-kpis'],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 20,
    oneLineDefinition:
      'Every trustworthy RCM KPI explicitly specifies seven metadata fields: numerator, denominator, measurement unit/basis, period, data source, exclusions/assumptions, and known definition variations.',
    learningObjectives: [
      'Distinguish claim-level, encounter-level, account-level, and dollar-based KPI denominators.',
      'Map major KPI families to their authoritative operational or financial source systems.',
      'Calculate illustrative Cost to Collect and explain why cost-scope consistency matters.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to RCM Analytics and Performance Measurement (ule-112).',
    whatComesNext: 'Continue to Claims Performance, Clean Claims and First-Pass Outcomes (ule-114).',
    prerequisites: ['ule-112'],
    previousLessonId: 'ule-112',
    nextLessonId: 'ule-114',
    explanations: {
      simple: {
        heading: 'Write the Recipe Behind Every Number',
        body: 'Two clinics can both say "Denial Rate" and calculate completely different numbers if one counts claims and the other counts dollars. Always write down the exact recipe first.',
      },
      beginner: {
        heading: 'Four Distinct Measurement Bases',
        body: 'Always label whether a metric counts: (1) Claims (each 837 submission), (2) Encounters/Visits, (3) Patient Accounts (which may bundle multiple claims), or (4) Dollars ($ billed, allowed, or collected).',
        keyPoints: [
          'Never compare a claim-count denial rate directly against a dollar-based denial rate.',
          'Always match numerator basis and denominator basis (e.g., Net AR ÷ Daily Net Revenue).',
        ],
      },
      intermediate: {
        heading: 'Authoritative Data-Source Mapping',
        body: 'Submission/acceptance metrics draw from PM scrubbers and clearinghouse 277CA files. Payment, adjustment, and denial figures draw from reconciled ERA (835) and bank deposit feeds. Cost to Collect requires Finance/GL expense data.',
        keyPoints: [
          'Unreconciled spreadsheets should never override reconciled system-of-record totals.',
          'Document every exclusion (e.g., zero-dollar encounters, pending un-adjudicated claims, test records).',
        ],
      },
      professional: {
        heading: 'Designing a Seven-Field KPI Dictionary',
        body: 'Before publishing any recurring scorecard, record: Name & Formula, Basis/Unit, Period & Cohort Lag, System of Record, Exclusions/Assumptions, Org-Specific Variations, and What the Metric Does NOT Measure.',
        operationalFocus: [
          'Include the Cost to Collect scope table showing exactly which payroll/IT/vendor accounts count.',
          'Version-control KPI formula updates so historical comparisons stay transparent.',
        ],
      },
      expert: {
        heading: 'Preventing Apples-to-Oranges Executive Comparisons',
        body: 'External benchmarks frequently mix hospital vs. physician definitions, cash-basis vs. accrual-basis revenue, and excluded bad-debt adjustments. Always align definitions line-by-line before comparing across sites or entities.',
        strategicConsiderations: [
          'Treat all fictional numbers inside Global RCM Academy strictly as educational examples—NOT universal targets.',
          'Verify specific external methodology publications directly via authoritative bodies (e.g., HFMA) pending governance review.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-113-1',
        title: 'KPI Governance & System Data-Source Map',
        blocks: [
          { type: 'diagram', diagramId: 'diag-113-sources' },
          { type: 'comparison-table', tableId: 'tbl-113-dict' },
          { type: 'formula', formulaId: 'frm-113-ctc' },
          { type: 'glossary-ref', termIds: ['term-cost-to-collect', 'term-clean-claim-rate', 'term-net-collection-rate', 'term-days-in-ar'] },
          {
            type: 'key-takeaways',
            items: [
              'Always state numerator, denominator, basis (claim/encounter/account/$), period, data source, and exclusions.',
              'Never mix incompatible bases (e.g., Gross AR ÷ Net Daily Revenue).',
              'Cost to Collect comparisons fail whenever organizations include different overhead categories.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-113-1',
        title: 'Claim-Count vs. Dollar-Based Perspective',
        scenarioLabel: 'Fictional US Clinic Example',
        context: 'Out of 100 adjudicated claims totaling $20,000, 5 small $40 claims deny ($200 total).',
        steps: [
          { label: 'Claim-Count Rate', detail: '5 ÷ 100 = 5.0% of claims denied.' },
          { label: 'Dollar-Based Rate', detail: '$200 ÷ $20,000 = 1.0% of dollars denied.' },
        ],
        outcome: 'Both numbers are mathematically valid—yet they tell very different operational vs. financial stories.',
        educationalNote: 'Fictional dataset illustrating why measurement basis must always be labeled.',
      },
    ],
    tables: [
      {
        id: 'tbl-113-dict',
        caption: 'Core RCM KPI Families, Data Sources & Common Basis Distinctions',
        headers: ['KPI Family', 'Primary Data Source', 'Typical Basis', 'Key Caveat / Variation'],
        rows: [
          ['Clean Claim / Rejection', 'PM scrubber & clearinghouse 277CA', 'Claim count', 'Internal scrub vs. clearinghouse vs. payer gate'],
          ['First-Pass Resolution', 'PM claims + adjudicated ERA (835)', 'Claim count (mature cohort)', 'Must exclude brand-new pending claims'],
          ['Denials & Appeals', 'ERA (835) + appeal tracking log', 'Claim count OR Dollars ($)', 'Always separate pre-adjudication rejections'],
          ['AR & Collection Yield', 'PM AR snapshot + GL/bank cash', 'Dollars ($) + Days', 'Match Gross/Gross or Net/Net consistently'],
          ['Cost to Collect', 'Finance GL + vendor invoices + bank cash', 'Dollars ($ ratio)', 'Verify identical cost-center scope'],
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-113-sources',
        kind: 'kpi-data-source-map',
        title: 'KPI Measurement & Data-Source Map',
        description: 'Shows source systems flowing through a KPI governance layer into four primary reporting families.',
        caption: 'Conceptual US analytics architecture. Actual system names vary by EHR/PM vendor.',
        accessibleSummary: 'Three left source boxes (PM/EHR & Clearinghouse, ERA/EOB & Bank Feeds, Finance/GL & Workqueues) connect to a central KPI Governance Layer (Definitions & Data QA), flowing into four reported KPI families.',
      },
    ],
    formulas: [
      {
        id: 'frm-113-ctc',
        title: 'Cost to Collect (CTC)',
        expression: 'Cost to Collect (%) = (Total In-Scope RCM Operating Expenses ÷ Total Patient-Service Cash Collected) × 100',
        variables: [
          { symbol: 'RCM Expenses', label: 'Numerator', description: 'In-scope billing payroll, benefits, clearinghouse, PM/software fees, and outsourced vendor fees for the period (GL data source).' },
          { symbol: 'Cash Collected', label: 'Denominator', description: 'Total patient-service cash collected (net of refunds) matched to the same measurement period (bank/GL data source).' },
        ],
        workedExample: {
          label: 'Fictional Quarterly Clinic Example (Period: 90 Days)',
          inputs: [
            { label: 'In-scope RCM operating costs', value: '$18,000' },
            { label: 'Net patient-service cash collected', value: '$450,000' },
            { label: 'Exclusions / assumptions', value: 'Excludes clinical provider payroll; includes clearinghouse & billing staff' },
          ],
          calculationSteps: ['$18,000 ÷ $450,000 = 0.04', '0.04 × 100 = 4.0% ($0.04 spent per $1 collected)'],
          result: '4.0% Cost to Collect (fictional sample)',
          interpretation: 'Measures operating efficiency relative to collected cash for THIS scope. Does NOT prove collection effectiveness alone—pair with NCR and compliance accuracy. Scope varies widely across orgs.',
        },
        disclaimer: 'Illustrative fictional calculation ONLY—NOT an industry benchmark or universal target.',
      },
    ],
    glossaryReferences: ['term-cost-to-collect', 'term-clean-claim-rate', 'term-net-collection-rate', 'term-days-in-ar'],
    terminologyHighlights: [
      { abbr: 'Basis', term: 'Measurement Basis', note: 'Whether a metric counts claims, encounters, accounts, or dollars.' },
    ],
    relatedLessons: ['ule-112', 'ule-114', 'ule-115', 'ule-116', 'ule-117'],
    assessmentReferences: ['asmt-12-ops-analytics-kpis'],
    flashcards: [
      { id: 'fc-113-1', front: 'Why can two clinics report totally different Cost to Collect percentages?', back: 'Because organizations may include or exclude different cost centers (registration, coding, IT overhead, vendor fees) in the numerator.', category: 'KPIs' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-113-1',
        prompt: 'Out of 100 claims totaling $20,000, five $40 claims deny ($200). Which statement is accurate?',
        options: [
          'Claim-count denial rate is 5.0%, while dollar-based denial rate is 1.0%—both require clear basis labels.',
          'The two percentages must always be identical.',
          'Dollar-based rate is illegal to calculate.',
          'You should average 5% and 1% randomly and hide the denominator.',
        ],
        correctIndex: 0,
        explanation: 'Always disclose whether a KPI uses claim count, encounter count, account count, or dollars.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_HFMA_US, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH8_MD29,
  },
  {
    lessonId: 'ule-114',
    slug: 'claims-performance-clean-claims-first-pass',
    title: 'Claims Performance, Clean Claims and First-Pass Outcomes',
    summary:
      'Contrasts Clean Claim Rate, Claim Rejection Rate, and First-Pass Resolution Rate with complete formulas, fictional worked examples, measurement exclusions, and interpretation cautions.',
    lessonType: 'calculation',
    taxonomy: {
      domainId: 'md-29',
      domainSlug: 'rcm-analytics-kpis-reporting',
      domainTitle: 'RCM Analytics, KPIs, Reporting and Financial Performance',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-29-a',
      topicId: 'top-29-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 19,
    oneLineDefinition:
      'Claim-performance metrics separate front-end syntax acceptance (Clean Claim Rate and Rejection Rate) from true end-to-end adjudication success (First-Pass Resolution Rate).',
    learningObjectives: [
      'Calculate Clean Claim Rate, Claim Rejection Rate, and First-Pass Resolution Rate accurately from fictional data.',
      'Explain why a high Clean Claim Rate does NOT automatically guarantee high First-Pass Resolution Rate.',
      'Identify cohort-maturity and resubmission assumptions affecting these metrics.',
    ],
    whatYouShouldStudyFirst: 'Review RCM KPI Definitions, Formulas and Data Sources (ule-113).',
    whatComesNext: 'Continue to Accounts Receivable, Aging and Collection Performance Analysis (ule-115).',
    prerequisites: ['ule-113'],
    previousLessonId: 'ule-113',
    nextLessonId: 'ule-115',
    explanations: {
      simple: {
        heading: 'Getting Through the Front Door vs. Getting Paid Right',
        body: 'Clean Claim Rate checks whether the insurer accepted your claim envelope without bouncing it back immediately. First-Pass Resolution checks whether it actually got processed and paid cleanly without extra chasing.',
      },
      beginner: {
        heading: 'Separating Clean, Rejected & First-Pass',
        body: 'If a claim stops at the clearinghouse or payer front door, it counts as a Rejection. If it enters adjudication cleanly and resolves accurately on the very first try, it counts in First-Pass Resolution.',
        keyPoints: [
          'Some clinics measure CCR after internal scrubbing; others measure after payer 277CA acceptance—always label which gate!',
          'Never include brand-new claims sent yesterday in First-Pass Resolution denominators until sufficient adjudication time passes.',
        ],
      },
      intermediate: {
        heading: 'Why Re-Billed Resubmissions Can Skew Results',
        body: 'If analysts count resubmitted corrected claims as "first-pass," CCR and FPRR appear artificially rosy while hiding heavy manual rework costs. Filter strictly to initial submissions.',
        keyPoints: [
          'Segment by payer and clearinghouse edit category to pinpoint systematic mapping bugs.',
          'Track unbilled hold volume alongside CCR so "holding bad claims forever" cannot mask upstream intake issues.',
        ],
      },
      professional: {
        heading: 'Pairing Front-End Metrics with Rework Cost',
        body: 'Monitor Clean Claim Rate, Rejection Rate, and FPRR together with average days from DOS to initial submission ("charge-to-claim lag") so staff do not artificially slow claim release just to polish acceptance percentages.',
        operationalFocus: [
          'Track 277CA payer-gateway rejections separately from internal PM scrubber holds.',
          'Audit top recurring rejection edit messages weekly for upstream intake fixes.',
        ],
      },
      expert: {
        heading: 'Mature-Cohort Analytics Design',
        body: 'Use vintage/cohort tracking (e.g., claims initially submitted in Month M observed after adjudication lag window) to evaluate true First-Pass Resolution Rate cleanly across payer mixes with differing turnaround speeds.',
        strategicConsiderations: [
          'Never present fictional CCR/FPRR sample numbers as universal US benchmarks.',
          'Revisit internal edit rules after payer format updates to prevent unintended false rejections.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-114-1',
        title: 'Clean Claim, Rejection & First-Pass Formulas',
        blocks: [
          { type: 'formula', formulaId: 'frm-114-ccr' },
          { type: 'formula', formulaId: 'frm-114-rej' },
          { type: 'formula', formulaId: 'frm-114-fprr' },
          { type: 'glossary-ref', termIds: ['term-clean-claim-rate', 'term-claim-rejection-rate', 'term-first-pass-resolution-rate', 'term-rejection'] },
          {
            type: 'key-takeaways',
            items: [
              'Clean Claim Rate measures acceptance past a defined front-end gate—not final payment.',
              'Claim Rejection Rate tracks pre-adjudication bounces separately from adjudicated denials.',
              'First-Pass Resolution Rate captures claims resolved cleanly on initial submission without rework.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-114-1',
        title: 'Interpreting High CCR with Falling FPRR',
        scenarioLabel: 'Fictional US Clinic Monthly Review',
        context: 'Clean Claim Rate stayed at 95.0%, yet First-Pass Resolution Rate dropped from 86.0% to 78.0%.',
        steps: [
          { label: 'Diagnosis', detail: 'Claims are formatted cleanly enough to pass 277CA acceptance—so syntax is NOT the issue.' },
          { label: 'Action', detail: 'Investigates post-acceptance payer denials (e.g., new prior-auth rule) rather than tweaking clearinghouse syntax edits.' },
        ],
        outcome: 'Directs improvement straight to the true downstream denial driver.',
        educationalNote: 'Fictional diagnostic example—NOT an industry target.',
      },
    ],
    tables: [],
    diagrams: [],
    formulas: [
      {
        id: 'frm-114-ccr',
        title: 'Clean Claim Rate (CCR)',
        expression: 'Clean Claim Rate (%) = (Initial Claims Accepted Without Rejection ÷ Total Initial Claims Submitted) × 100',
        variables: [
          { symbol: 'Accepted Claims', label: 'Numerator', description: 'Unique initial claims passing defined clearinghouse/payer acceptance gate (277CA) on first pass.' },
          { symbol: 'Submitted Claims', label: 'Denominator', description: 'Total unique initial claims transmitted in the same period (excluding test/void drafts).' },
        ],
        workedExample: {
          label: 'Fictional Monthly Sample (30 Days · Clearinghouse/Payer Gate)',
          inputs: [
            { label: 'Initial claims submitted', value: '1,000 claims' },
            { label: 'Accepted on first transmission', value: '920 claims' },
            { label: 'Rejected pre-adjudication', value: '80 claims' },
          ],
          calculationSteps: ['920 ÷ 1,000 = 0.92', '0.92 × 100 = 92.0%'],
          result: '92.0% Clean Claim Rate (fictional)',
          interpretation: 'Indicates front-end syntax acceptance. Does NOT guarantee payment—claims can still deny during payer adjudication. Definitions vary if org measures internal scrubber only.',
        },
        disclaimer: 'Illustrative fictional math ONLY—NOT an industry benchmark.',
      },
      {
        id: 'frm-114-rej',
        title: 'Claim Rejection Rate',
        expression: 'Rejection Rate (%) = (Pre-Adjudication Rejected Claims ÷ Total Claims Transmitted) × 100',
        variables: [
          { symbol: 'Rejected Claims', label: 'Numerator', description: 'Claims stopped by clearinghouse or payer front-end edits prior to adjudication (source: 277CA / edit reports).' },
          { symbol: 'Transmitted Claims', label: 'Denominator', description: 'Total claims transmitted in the same period (clearly state whether initial-only or includes resubmissions).' },
        ],
        workedExample: {
          label: 'Fictional Monthly Sample (Initial Submissions Only)',
          inputs: [
            { label: 'Total initial claims transmitted', value: '1,000 claims' },
            { label: 'Pre-adjudication rejections', value: '50 claims' },
          ],
          calculationSteps: ['50 ÷ 1,000 = 0.05', '0.05 × 100 = 5.0%'],
          result: '5.0% Claim Rejection Rate (fictional)',
          interpretation: 'Measures front-end bounces requiring correction and resubmission. Exclude adjudicated denials (tracked separately in Denial Rate).',
        },
        disclaimer: 'Illustrative fictional math ONLY—NOT an industry benchmark.',
      },
      {
        id: 'frm-114-fprr',
        title: 'First-Pass Resolution Rate (FPRR)',
        expression: 'FPRR (%) = (Initial Claims Resolved Without Rework ÷ Mature Initial Claims Submitted) × 100',
        variables: [
          { symbol: 'Resolved First Pass', label: 'Numerator', description: 'Claims paid/resolved appropriately on initial submission with zero manual touch, correction, or appeal.' },
          { symbol: 'Mature Submitted', label: 'Denominator', description: 'Initial-submission cohort old enough for expected adjudication turnaround (excludes pending brand-new claims).' },
        ],
        workedExample: {
          label: 'Fictional Mature Cohort Sample',
          inputs: [
            { label: 'Mature initial claims in cohort', value: '1,000 claims' },
            { label: 'Resolved cleanly on first submission', value: '840 claims' },
          ],
          calculationSteps: ['840 ÷ 1,000 = 0.84', '0.84 × 100 = 84.0%'],
          result: '84.0% First-Pass Resolution Rate (fictional)',
          interpretation: 'Stronger end-to-end quality gauge than CCR alone because it accounts for post-acceptance denials. Variation exists over whether contractual zero-pay claims count as resolved.',
        },
        disclaimer: 'Illustrative fictional math ONLY—NOT an industry benchmark.',
      },
    ],
    glossaryReferences: ['term-clean-claim-rate', 'term-claim-rejection-rate', 'term-first-pass-resolution-rate', 'term-rejection'],
    terminologyHighlights: [
      { abbr: 'FPRR', term: 'First-Pass Resolution Rate', glossaryId: 'term-first-pass-resolution-rate', note: 'Share of mature initial claims resolved accurately without rework or appeal.' },
    ],
    relatedLessons: ['ule-113', 'ule-115', 'ule-116'],
    assessmentReferences: ['asmt-12-ops-analytics-kpis'],
    flashcards: [
      { id: 'fc-114-1', front: 'Can a clinic have a high Clean Claim Rate and STILL experience rising denials?', back: 'Yes—Clean Claim Rate only measures front-end acceptance; clinical, policy, or PA denials happen later in adjudication.', category: 'KPIs' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-114-1',
        prompt: 'Why should brand-new claims submitted yesterday be excluded from a First-Pass Resolution Rate denominator?',
        options: [
          'They have not had enough time to adjudicate yet, which would artificially depress FPRR.',
          'Yesterday’s claims are never valid mathematically.',
          'Clearinghouses hide them forever.',
          'Only paper claims count in FPRR.',
        ],
        correctIndex: 0,
        explanation: 'Use a mature claim cohort so pending in-flight claims do not distort resolution outcomes.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_HFMA_US, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH8_MD29,
  },
  {
    lessonId: 'ule-115',
    slug: 'ar-aging-and-collection-performance-analysis',
    title: 'Accounts Receivable, Aging and Collection Performance Analysis',
    summary:
      'Delivers complete formulas and fictional calculations for Days in AR, AR Aging Distribution, Net Collection Rate (NCR), and Gross Collection Rate (GCR)—highlighting basis consistency and credit-balance distortions.',
    lessonType: 'calculation',
    taxonomy: {
      domainId: 'md-29',
      domainSlug: 'rcm-analytics-kpis-reporting',
      domainTitle: 'RCM Analytics, KPIs, Reporting and Financial Performance',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-29-a',
      topicId: 'top-29-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 20,
    oneLineDefinition:
      'AR and collection KPIs measure how quickly balances turn into cash (Days in AR, Aging Distribution) and what share of collectible or gross value is actually recovered (NCR and GCR).',
    learningObjectives: [
      'Calculate Days in AR, AR Aging Distribution %, Net Collection Rate, and Gross Collection Rate cleanly.',
      'Explain why Gross AR MUST pair with Gross daily charges (and Net AR with Net daily revenue).',
      'Spot distortions caused by unapplied cash, credit balances, improper write-offs, and fee-schedule changes.',
    ],
    whatYouShouldStudyFirst: 'Review Claims Performance, Clean Claims and First-Pass Outcomes (ule-114).',
    whatComesNext: 'Continue to Denial, Rejection and Underpayment Analytics (ule-116).',
    prerequisites: ['ule-114'],
    previousLessonId: 'ule-114',
    nextLessonId: 'ule-116',
    explanations: {
      simple: {
        heading: 'How Fast Cash Arrives & How Much You Actually Collect',
        body: 'Days in AR tells you roughly how long money takes to come in. Aging buckets show how much is getting old. Net Collection Rate asks: out of the dollars insurers actually agreed to allow, how much did we collect?',
      },
      beginner: {
        heading: 'Matching Numerator & Denominator Basis',
        body: 'If you put Gross AR ($200k) over Net Daily Charges ($3k), Days in AR explodes artificially! Always keep BOTH on Gross or BOTH on Net—and always check whether credit balances are netted out.',
        keyPoints: [
          'Always specify whether AR aging counts from Date of Service (DOS) or Claim Billed Date.',
          'Gross Collection Rate drops whenever list prices rise—use Net Collection Rate to assess actual yield.',
        ],
      },
      intermediate: {
        heading: 'Hidden Risks Inside "Healthy" AR Numbers',
        body: 'Aggressive unapproved write-offs can shrink AR and falsely inflate NCR overnight! Likewise, large unresolved patient/payer credit balances artificially lower net Days in AR by masking real aged debit AR.',
        keyPoints: [
          'Report credit balances separately from debit AR before reading aging distributions.',
          'Separate Insurance AR from Patient/Self-Pay AR—they behave very differently.',
        ],
      },
      professional: {
        heading: 'Cohort vs. Period NCR Caveats',
        body: 'Period-based NCR (cash posted this month ÷ expected net charges this month) fluctuates with volume spikes and seasonality. Mature DOS-cohort NCR aligns cash directly to the encounters that generated it.',
        operationalFocus: [
          'Review non-contractual write-offs right alongside every NCR jump.',
          'Segment 91–120+ day AR by payer, specialty, and pending-appeal flag.',
        ],
      },
      expert: {
        heading: 'Liquidity Forecasting & Unbilled AR Visibility',
        body: 'Days in AR tracks billed (or total) AR—always pair with DNFB/unbilled hold balances so slow coding/note signing does not sit invisible outside billed-AR dashboards.',
        strategicConsiderations: [
          'Disclose exact lookback window (30, 60, or 90 days) for Average Daily Charges.',
          'Never quote fictional clinic aging shares or DAR numbers as universal US benchmarks.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-115-1',
        title: 'AR Aging Distribution & Collection Formulas',
        blocks: [
          { type: 'diagram', diagramId: 'diag-115-aging' },
          { type: 'formula', formulaId: 'frm-115-dar' },
          { type: 'formula', formulaId: 'frm-115-ncr' },
          { type: 'formula', formulaId: 'frm-115-gcr' },
          { type: 'glossary-ref', termIds: ['term-days-in-ar', 'term-ar-aging', 'term-net-collection-rate', 'term-gross-collection-rate'] },
          {
            type: 'key-takeaways',
            items: [
              'Always match AR and daily charge bases (Gross/Gross or Net/Net).',
              'Separate debit AR from credit balances and Insurance AR from Patient AR.',
              'Review write-offs alongside NCR so improper adjustments cannot inflate perceived performance.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-115-1',
        title: 'Reading the Fictional $200,000 AR Aging Sample',
        scenarioLabel: 'Fictional Outpatient Clinic Snapshot (DOS Basis)',
        context: '0–30 days = $100k (50%), 31–60 days = $48k (24%), 61–90 days = $28k (14%), 91–120+ days = $24k (12%).',
        steps: [
          { label: 'Share Calculation', detail: 'Each bucket ÷ $200,000 total AR × 100 equals 50% / 24% / 14% / 12%.' },
          { label: 'Operational Next Step', detail: 'Drills into the $24k (91–120+ day) bucket first to separate active appeals from neglected stalled claims.' },
        ],
        outcome: 'Directs follow-up capacity straight toward the oldest collectible dollars.',
        educationalNote: 'Fictional aging sample ONLY—NOT a universal benchmark distribution.',
      },
    ],
    tables: [],
    diagrams: [
      {
        id: 'diag-115-aging',
        kind: 'ar-aging-distribution-chart',
        title: 'Illustrative AR Aging Distribution Chart',
        description: 'Visualizes a strictly fictional $200,000 outpatient clinic AR snapshot across four standard aging buckets.',
        caption: 'Fictional illustrative sample ONLY — NOT an industry target or universal benchmark.',
        accessibleSummary: 'Bar chart of a fictional $200,000 outpatient AR snapshot: 0–30 days $100,000 (50%), 31–60 days $48,000 (24%), 61–90 days $28,000 (14%), and 91–120+ days $24,000 (12%).',
      },
    ],
    formulas: [
      {
        id: 'frm-115-dar',
        title: 'Days in Accounts Receivable (Days in AR)',
        expression: 'Days in AR = Total AR (Gross or Net) ÷ (Period Charges (same basis) ÷ Days in Period)',
        variables: [
          { symbol: 'Total AR', label: 'Numerator', description: 'Ending accounts receivable snapshot (specify credit-balance & unbilled handling; source: PM AR report).' },
          { symbol: 'Avg Daily Charges', label: 'Denominator', description: 'Total charges in lookback period (e.g., 90 days) ÷ days in period, matching Gross/Net basis.' },
        ],
        workedExample: {
          label: 'Fictional 90-Day Lookback Example (Gross/Gross Basis)',
          inputs: [
            { label: 'Total ending gross AR', value: '$180,000' },
            { label: 'Total 90-day gross charges', value: '$450,000' },
            { label: 'Average daily gross charges ($450,000 ÷ 90)', value: '$5,000/day' },
          ],
          calculationSteps: ['$180,000 ÷ $5,000 = 36.0 days'],
          result: '36.0 Days in AR (fictional)',
          interpretation: 'Estimates average collection velocity. Can drop artificially if credit balances are netted against debit AR or if recent charge volume temporarily surges.',
        },
        disclaimer: 'Illustrative fictional math ONLY—NOT an industry benchmark.',
      },
      {
        id: 'frm-115-ncr',
        title: 'Net Collection Rate (NCR)',
        expression: 'NCR (%) = (Payments Collected ÷ (Gross Charges − Contractual Adjustments)) × 100',
        variables: [
          { symbol: 'Payments Collected', label: 'Numerator', description: 'Insurance + patient payments received (net of refunds) from reconciled ERA/bank records.' },
          { symbol: 'Expected Collectible', label: 'Denominator', description: 'Gross charges minus legitimate contractual discounts for the matched period/cohort.' },
        ],
        workedExample: {
          label: 'Fictional Matched-Cohort Example',
          inputs: [
            { label: 'Gross charges', value: '$150,000' },
            { label: 'Contractual adjustments', value: '$50,000' },
            { label: 'Expected collectible ($150k − $50k)', value: '$100,000' },
            { label: 'Payments collected', value: '$95,000' },
          ],
          calculationSteps: ['$95,000 ÷ $100,000 = 0.95', '0.95 × 100 = 95.0%'],
          result: '95.0% Net Collection Rate (fictional)',
          interpretation: 'Shows share of allowed/collectible revenue recovered. Always verify write-offs & contractual posting accuracy so bad-debt errors do not distort NCR.',
        },
        disclaimer: 'Illustrative fictional math ONLY—NOT an industry benchmark.',
      },
      {
        id: 'frm-115-gcr',
        title: 'Gross Collection Rate (GCR)',
        expression: 'GCR (%) = (Total Payments Collected ÷ Total Gross Billed Charges) × 100',
        variables: [
          { symbol: 'Payments Collected', label: 'Numerator', description: 'Total insurance + patient cash posted/collected (net of refunds).' },
          { symbol: 'Gross Charges', label: 'Denominator', description: 'Total raw list-price charges billed during the same period (PM charge ledger).' },
        ],
        workedExample: {
          label: 'Fictional Monthly Sample',
          inputs: [
            { label: 'Payments collected', value: '$95,000' },
            { label: 'Total gross charges billed', value: '$200,000' },
          ],
          calculationSteps: ['$95,000 ÷ $200,000 = 0.475', '0.475 × 100 = 47.5%'],
          result: '47.5% Gross Collection Rate (fictional)',
          interpretation: 'Heavily driven by chargemaster pricing and contractual discounts. Raising list prices lowers GCR even if collected cash does not change.',
        },
        disclaimer: 'Illustrative fictional math ONLY—NOT an industry benchmark.',
      },
    ],
    glossaryReferences: ['term-days-in-ar', 'term-ar-aging', 'term-net-collection-rate', 'term-gross-collection-rate'],
    terminologyHighlights: [
      { abbr: 'NCR', term: 'Net Collection Rate', glossaryId: 'term-net-collection-rate', note: 'Payments collected divided by expected collectible revenue after contractual adjustments.' },
    ],
    relatedLessons: ['ule-113', 'ule-114', 'ule-117'],
    assessmentReferences: ['asmt-12-ops-analytics-kpis'],
    flashcards: [
      { id: 'fc-115-1', front: 'What happens to Gross Collection Rate if a clinic raises its chargemaster prices while payer contracts stay identical?', back: 'GCR drops mathematically even though real cash collected is unchanged.', category: 'KPIs' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-115-1',
        prompt: 'Why is mixing Total Gross AR ($180k) with Average Daily NET Revenue ($3k/day) an analytical error?',
        options: [
          'Mismatched bases remove contractual discounts from the denominator only, wildly overstating Days in AR.',
          'Gross AR is always smaller than Net AR.',
          'It produces exact Medicare benchmarks automatically.',
          'Days in AR never uses daily revenue or charges.',
        ],
        correctIndex: 0,
        explanation: 'Numerator and denominator must share the exact same basis (Gross/Gross or Net/Net).',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_HFMA_US, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH8_MD29,
  },
  {
    lessonId: 'ule-116',
    slug: 'denial-rejection-and-underpayment-analytics',
    title: 'Denial, Rejection and Underpayment Analytics',
    summary:
      'Supplies rigorous formulas and diagnostic segmentation for Claim Denial Rate, Appeal Success Rate, and Underpayment Rate—reinforcing separation of pre-adjudication rejections from adjudicated denials and contract verification.',
    lessonType: 'calculation',
    taxonomy: {
      domainId: 'md-29',
      domainSlug: 'rcm-analytics-kpis-reporting',
      domainTitle: 'RCM Analytics, KPIs, Reporting and Financial Performance',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-29-a',
      topicId: 'top-29-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 19,
    oneLineDefinition:
      'Denial and underpayment analytics quantify revenue friction during payer adjudication—pairing segmented rates with upstream root-cause tracking rather than counting rework volume alone.',
    learningObjectives: [
      'Calculate Claim Denial Rate, Appeal Success Rate, and Underpayment Rate cleanly from fictional datasets.',
      'Segment denial trends by payer, clinic, provider, reason category, and claim type.',
      'Explain why outdated fee schedules create false-positive underpayment alerts.',
    ],
    whatYouShouldStudyFirst: 'Review Accounts Receivable, Aging and Collection Performance Analysis (ule-115).',
    whatComesNext: 'Continue to Payment Posting, Reconciliation and Cash-Flow Monitoring (ule-117).',
    prerequisites: ['ule-115'],
    previousLessonId: 'ule-115',
    nextLessonId: 'ule-117',
    explanations: {
      simple: {
        heading: 'Count Why Claims Short-Pay or Deny—Not Just How Many',
        body: 'Knowing 6% of claims denied does not fix anything yet. Breaking that number down by insurer, clinic, and reason shows exactly which habit or rule to fix first.',
      },
      beginner: {
        heading: 'Keep Three Buckets Completely Separate',
        body: 'Front-end Rejections stop before adjudication. Adjudicated Denials reflect insurer determinations on ERA (835). Underpayments occur when a claim pays LESS than the verified contracted rate.',
        keyPoints: [
          'Do not lump rejections and denials together into one blurry metric.',
          'Exclude still-pending appeals from Appeal Success Rate denominators.',
        ],
      },
      intermediate: {
        heading: 'Preventable vs. Non-Preventable Segmentation',
        body: 'Segmenting denials helps leadership act realistically: duplicate submissions, missing PA, and inactive eligibility are often preventable upstream, while benefit exclusions or non-covered policies require patient education or policy review.',
        keyPoints: [
          'Verify fee schedules in the PM system before calling a variance an insurer underpayment.',
          'Never fabricate CARC/RARC numbers inside training dashboards.',
        ],
      },
      professional: {
        heading: 'Connecting Overturn Yield to Upstream Effort',
        body: 'Even a high Appeal Success Rate (e.g., winning repeated documentation appeals) can still signal expensive waste if the missing records should have accompanied the initial claim or PA packet.',
        operationalFocus: [
          'Track BOTH Initial Denial Rate (prevention signal) and Final Net Denial Write-Off (unrecovered loss).',
          'Group minor payer variances cleanly with contracting leads before mass disputing.',
        ],
      },
      expert: {
        heading: 'Payer Behavior & Contract Integrity Monitoring',
        body: 'Compare expected contracted yield against actual paid ERA line items across payer cohorts—controlling for patient deductible/coinsurance shifting so accurate member cost-sharing is never misclassified as payer underpayment.',
        strategicConsiderations: [
          'Verify official X12 CARC/RARC wording directly from authoritative registries before publishing reports.',
          'Keep all fictional rate examples clearly labeled non-benchmark.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-116-1',
        title: 'Denial Trend Loop & Key Formulas',
        blocks: [
          { type: 'diagram', diagramId: 'diag-116-denials' },
          { type: 'formula', formulaId: 'frm-116-denial' },
          { type: 'formula', formulaId: 'frm-116-appeal' },
          { type: 'formula', formulaId: 'frm-116-underpay' },
          { type: 'glossary-ref', termIds: ['term-denial-rate', 'term-appeal-success-rate', 'term-underpayment-rate', 'term-short-payment'] },
          {
            type: 'key-takeaways',
            items: [
              'Track Claim Denial Rate separately from pre-adjudication Rejection Rate.',
              'Exclude unresolved pending appeals from Appeal Success Rate denominators.',
              'Validate loaded contract fee schedules and patient cost-share before flagging underpayments.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-116-1',
        title: 'Avoiding a False Underpayment Alert',
        scenarioLabel: 'Fictional US Contract Check',
        context: 'Expected contract allowed = $120. Payer paid = $90. ERA assigns $30 to patient deductible.',
        steps: [
          { label: 'Check Total Allowed', detail: '$90 payer payment + $30 deductible = $120 total allowed.' },
          { label: 'Conclusion', detail: 'NOT a payer underpayment—the contract allowed amount was honored accurately; $30 shifts to patient balance.' },
        ],
        outcome: 'Prevents wasted payer dispute calls and protects accurate patient billing.',
        educationalNote: 'Fictional contract-variance verification example.',
      },
    ],
    tables: [],
    diagrams: [
      {
        id: 'diag-116-denials',
        kind: 'denial-trend-rca-loop',
        title: 'Denial Trend & Root-Cause Analysis Loop',
        description: 'Four-stage analytics loop connecting segmented denial trends to data QA, root-cause fixes, and cohort re-measurement.',
        caption: 'Educational US analytics framework. Never assume correlation proves causation without checking records.',
        accessibleSummary: 'Four loop nodes: 1. Segment Trend (payer, reason, clinic), 2. Validate Data (rejections ≠ denials), 3. Root Cause (trace upstream gap), and 4. Measure Fix (re-track cohort KPI), looping back to Segment Trend.',
      },
    ],
    formulas: [
      {
        id: 'frm-116-denial',
        title: 'Claim Denial Rate (Adjudicated)',
        expression: 'Denial Rate (%) = (Adjudicated Denied Claims ÷ Total Adjudicated Claims) × 100',
        variables: [
          { symbol: 'Denied Claims', label: 'Numerator', description: 'Unique claims (or lines—disclose clearly) receiving formal payer denial on ERA/835 during period.' },
          { symbol: 'Adjudicated Claims', label: 'Denominator', description: 'Total claims formally adjudicated (paid + denied) in same period—excluding pre-adjudication rejections.' },
        ],
        workedExample: {
          label: 'Fictional Monthly Sample (Claim-Level)',
          inputs: [
            { label: 'Total adjudicated claims', value: '800 claims' },
            { label: 'Adjudicated denied claims', value: '64 claims' },
          ],
          calculationSteps: ['64 ÷ 800 = 0.08', '0.08 × 100 = 8.0%'],
          result: '8.0% Claim Denial Rate (fictional)',
          interpretation: 'Measures initial denial pressure. Does NOT distinguish high-dollar vs. low-dollar denials unless paired with dollar-based denial rate.',
        },
        disclaimer: 'Illustrative fictional math ONLY—NOT an industry benchmark.',
      },
      {
        id: 'frm-116-appeal',
        title: 'Appeal Success (Overturn) Rate',
        expression: 'Appeal Success Rate (%) = (Appeals Overturned in Provider Favor ÷ Total Resolved Formal Appeals) × 100',
        variables: [
          { symbol: 'Overturned Appeals', label: 'Numerator', description: 'Resolved appeals resulting in payer reversal/payment during measurement window.' },
          { symbol: 'Resolved Appeals', label: 'Denominator', description: 'Total formal appeals with final determinations (excludes still-pending appeals).' },
        ],
        workedExample: {
          label: 'Fictional Quarterly Appeal Log',
          inputs: [
            { label: 'Total resolved appeals (20 pending excluded)', value: '70 appeals' },
            { label: 'Overturned & paid', value: '42 appeals' },
          ],
          calculationSteps: ['42 ÷ 70 = 0.6', '0.6 × 100 = 60.0%'],
          result: '60.0% Appeal Success Rate (fictional)',
          interpretation: 'Shows recovery effectiveness on decided appeals. Always report pending volume separately. Outcomes are never guaranteed.',
        },
        disclaimer: 'Illustrative fictional math ONLY—NOT an industry benchmark.',
      },
      {
        id: 'frm-116-underpay',
        title: 'Underpayment Rate (Claim-Level)',
        expression: 'Underpayment Rate (%) = (Claims Paid Below Verified Expected Allowed ÷ Total Adjudicated Paid Claims) × 100',
        variables: [
          { symbol: 'Underpaid Claims', label: 'Numerator', description: 'Paid claims where (payer paid + verified patient cost-share) < current contracted allowed rate.' },
          { symbol: 'Adjudicated Paid', label: 'Denominator', description: 'Total adjudicated paid claims evaluated against loaded active fee schedules.' },
        ],
        workedExample: {
          label: 'Fictional Contract Variance Sample',
          inputs: [
            { label: 'Evaluated paid claims', value: '600 claims' },
            { label: 'Verified underpaid claims', value: '30 claims' },
          ],
          calculationSteps: ['30 ÷ 600 = 0.05', '0.05 × 100 = 5.0%'],
          result: '5.0% Claim-Level Underpayment Rate (fictional)',
          interpretation: 'Highlights potential payer contract variances. Must verify fee schedules are current and patient deductibles are not miscounted as short payments.',
        },
        disclaimer: 'Illustrative fictional math ONLY—NOT an industry benchmark.',
      },
    ],
    glossaryReferences: ['term-denial-rate', 'term-appeal-success-rate', 'term-underpayment-rate', 'term-short-payment'],
    terminologyHighlights: [
      { abbr: 'Overturn', term: 'Appeal Overturn Rate', glossaryId: 'term-appeal-success-rate', note: 'Share of decided formal appeals reversed in the provider’s favor.' },
    ],
    relatedLessons: ['ule-114', 'ule-115', 'ule-118'],
    assessmentReferences: ['asmt-12-ops-analytics-kpis'],
    flashcards: [
      { id: 'fc-116-1', front: 'If contract allowed is $120, insurer paid $90, and $30 is patient deductible, is that an underpayment?', back: 'No—total allowed ($90 + $30 = $120) matches the contract accurately.', category: 'Analytics' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-116-1',
        prompt: 'Why should pending appeals still awaiting a payer decision be excluded from the Appeal Success Rate denominator?',
        options: [
          'Pending appeals have no outcome yet, so counting them unfairly deflates overturn rate.',
          'Pending appeals are illegal to track.',
          'They always overturn 100% of the time.',
          'Denominators never change across periods.',
        ],
        correctIndex: 0,
        explanation: 'Report resolved overturn yield separately from total pending appeal backlog.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_PI, CIT_HFMA_US, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH8_MD29,
  },
  {
    lessonId: 'ule-117',
    slug: 'payment-posting-reconciliation-cash-flow-monitoring',
    title: 'Payment Posting, Reconciliation and Cash-Flow Monitoring',
    summary:
      'Covers operational cash visibility metrics—Payment Posting Lag, Cash Collection Performance vs. Expected/Baseline, and Non-Contractual Write-Off Rate—tying bank deposits cleanly to ledger integrity.',
    lessonType: 'calculation',
    taxonomy: {
      domainId: 'md-29',
      domainSlug: 'rcm-analytics-kpis-reporting',
      domainTitle: 'RCM Analytics, KPIs, Reporting and Financial Performance',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-29-a',
      topicId: 'top-29-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'Cash-flow monitoring tracks how quickly cleared deposits post to ledgers (Posting Lag), how actual cash compares to expected collectible baselines, and how much revenue leaves via non-contractual write-offs.',
    learningObjectives: [
      'Calculate Payment Posting Lag, Cash Collection Performance %, and Non-Contractual Write-Off Rate accurately.',
      'Explain why slow posting lag creates phantom unpaid AR and unnecessary follow-up calls.',
      'Separate contractual allowances from preventable administrative write-offs inside management reports.',
    ],
    whatYouShouldStudyFirst: 'Review Denial, Rejection and Underpayment Analytics (ule-116).',
    whatComesNext: 'Continue to RCM Dashboards, Trend Analysis and Management Reporting (ule-118).',
    prerequisites: ['ule-116'],
    previousLessonId: 'ule-116',
    nextLessonId: 'ule-118',
    explanations: {
      simple: {
        heading: 'Cash in the Bank Must Match Posted Accounts Fast',
        body: 'Money landing in the bank does not help your billing queue until it is posted to patient accounts. Posting lag measures that wait; write-off rate checks how much money got permanently dropped.',
      },
      beginner: {
        heading: 'Three Core Cash & Integrity Indicators',
        body: 'Payment Posting Lag tracks days between deposit and posting. Cash Collection Performance compares actual cash collected against an internal forecast/expected baseline. Write-Off Rate isolates non-contractual adjustments separately from negotiated contract discounts.',
        keyPoints: [
          'Always state clearly whether Posting Lag uses business days or calendar days.',
          'Never hide unapplied suspense cash off-report.',
        ],
      },
      intermediate: {
        heading: 'Seasonality & Business-Day Effects',
        body: 'February has fewer clinic days than January, and holiday weeks delay payer EFT batches—always normalize cash-flow reviews by business days and clinic volume before blaming billing teams.',
        keyPoints: [
          'Reconcile bank deposits to PM ledger totals BEFORE sharing cash KPIs with executives.',
          'Track write-off reason codes separately (charity care vs. timely filing loss vs. small balance).',
        ],
      },
      professional: {
        heading: 'Exception-Driven Posting Oversight',
        body: 'Track auto-posted ERA share alongside manual exception aging so teams quickly clear mismatched remittances, duplicate payments, and patient credit balances.',
        operationalFocus: [
          'Separate charity/financial-assistance policy adjustments from preventable operational write-offs.',
          'Review unapplied cash aging > 15–30 days in weekly revenue-integrity huddles.',
        ],
      },
      expert: {
        heading: 'Cash Velocity vs. Revenue Integrity',
        body: 'Executive finance partners monitor cash conversion alongside adjustment controls—ensuring cash dashboards reconcile penny-for-penny with the general ledger while preserving full audit trails for every refund and write-off.',
        strategicConsiderations: [
          'Label any fictional expected cash target clearly as organization-specific and illustrative.',
          'Pair Cash Collection Performance with Charge/Volume trends to separate clinical slowdown from billing lag.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-117-1',
        title: 'Posting Lag, Cash Performance & Write-Off Formulas',
        blocks: [
          { type: 'formula', formulaId: 'frm-117-lag' },
          { type: 'formula', formulaId: 'frm-117-cash' },
          { type: 'formula', formulaId: 'frm-117-writeoff' },
          { type: 'glossary-ref', termIds: ['term-payment-posting-lag', 'term-write-off-rate', 'term-payment-reconciliation', 'term-contractual-adjustment'] },
          {
            type: 'key-takeaways',
            items: [
              'Always reconcile bank deposits to posted batches before reporting cash KPIs.',
              'Label business-day vs. calendar-day basis inside Payment Posting Lag.',
              'Never mix legitimate contractual discounts into Non-Contractual Write-Off Rate.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-117-1',
        title: 'Separating Volume Dip from Cash-Collection Dip',
        scenarioLabel: 'Fictional US Clinic Monthly Cash Review',
        context: 'Actual cash fell 8% versus a fictional baseline during a shorter holiday month.',
        steps: [
          { label: 'Check Volume & Days', detail: 'Notes two fewer clinic operating days and a 2-day EFT holiday lag.' },
          { label: 'Verify Bank vs. Ledger', detail: 'Confirms zero unreconciled bank variance—cash simply arrived on the 2nd business day of the next month.' },
        ],
        outcome: 'Prevents premature alarm over a normal calendar timing effect.',
        educationalNote: 'Fictional cash-monitoring scenario.',
      },
    ],
    tables: [],
    diagrams: [],
    formulas: [
      {
        id: 'frm-117-lag',
        title: 'Payment Posting Lag (Average)',
        expression: 'Posting Lag (Days) = Σ (Posting Date − Bank Deposit/EFT Date) ÷ Number of Posted Batches',
        variables: [
          { symbol: 'Σ Lag Days', label: 'Numerator', description: 'Sum of days elapsed between deposit/EFT receipt and completed PM posting (state calendar vs. business days).' },
          { symbol: 'Posted Batches', label: 'Denominator', description: 'Total deposit batches completed in the measurement period (or dollar-weighted basis—disclose clearly).' },
        ],
        workedExample: {
          label: 'Fictional Monthly Sample (Business Days)',
          inputs: [
            { label: 'Total batches posted', value: '30 batches' },
            { label: 'Sum of business-day posting lags', value: '60 batch-days' },
          ],
          calculationSteps: ['60 ÷ 30 = 2.0 business days'],
          result: '2.0 Business Days Average Posting Lag (fictional)',
          interpretation: 'Measures posting speed. Exclude/flag unapplied suspense separately so unresolved items do not disappear behind average posted batches.',
        },
        disclaimer: 'Illustrative fictional math ONLY—NOT an industry benchmark.',
      },
      {
        id: 'frm-117-cash',
        title: 'Cash Collection Performance vs. Expected Baseline',
        expression: 'Cash Performance (%) = (Actual Net Cash Collected ÷ Fictional/Org Expected Cash Baseline) × 100',
        variables: [
          { symbol: 'Actual Net Cash', label: 'Numerator', description: 'Bank-reconciled patient-service cash received minus refunds during period (source: GL/bank).' },
          { symbol: 'Expected Baseline', label: 'Denominator', description: 'Organization-specific forecast/expected collectible cash for the same period (not a universal benchmark).' },
        ],
        workedExample: {
          label: 'Fictional Monthly Clinic Forecast Check',
          inputs: [
            { label: 'Actual reconciled net cash', value: '$190,000' },
            { label: 'Fictional org expected baseline', value: '$200,000' },
          ],
          calculationSteps: ['$190,000 ÷ $200,000 = 0.95', '0.95 × 100 = 95.0%'],
          result: '95.0% of Fictional Baseline (shortfall = $10,000)',
          interpretation: 'Signals a $10,000 variance to investigate (timing lag, volume shift, posting delay, or denials). Does NOT automatically imply billing error.',
        },
        disclaimer: 'Illustrative fictional baseline ONLY—NOT an industry target.',
      },
      {
        id: 'frm-117-writeoff',
        title: 'Non-Contractual Write-Off Rate',
        expression: 'Write-Off Rate (%) = (Non-Contractual Write-Offs ÷ Gross Charges or Net Revenue) × 100',
        variables: [
          { symbol: 'Non-Contractual Write-Offs', label: 'Numerator', description: 'Bad debt, timely filing loss, small-balance, or admin write-offs—EXCLUDING legitimate contractual adjustments.' },
          { symbol: 'Charges / Net Rev', label: 'Denominator', description: 'Total gross charges OR expected net revenue for period (must disclose basis consistently!).' },
        ],
        workedExample: {
          label: 'Fictional Monthly Sample (Gross-Charge Basis)',
          inputs: [
            { label: 'Preventable/non-contractual write-offs', value: '$4,000' },
            { label: 'Total gross charges billed', value: '$200,000' },
          ],
          calculationSteps: ['$4,000 ÷ $200,000 = 0.02', '0.02 × 100 = 2.0%'],
          result: '2.0% Non-Contractual Write-Off Rate (fictional)',
          interpretation: 'Separates avoidable leakage & bad-debt adjustments from normal contract allowances. Always break down by reason code (e.g., charity vs. timely filing).',
        },
        disclaimer: 'Illustrative fictional math ONLY—NOT an industry benchmark.',
      },
    ],
    glossaryReferences: ['term-payment-posting-lag', 'term-write-off-rate', 'term-payment-reconciliation', 'term-contractual-adjustment'],
    terminologyHighlights: [
      { abbr: 'Lag', term: 'Payment Posting Lag', glossaryId: 'term-payment-posting-lag', note: 'Average days between deposit receipt and completed PM ledger posting.' },
    ],
    relatedLessons: ['ule-115', 'ule-116', 'ule-118'],
    assessmentReferences: ['asmt-12-ops-analytics-kpis'],
    flashcards: [
      { id: 'fc-117-1', front: 'Should legitimate insurer contractual adjustments be included inside Non-Contractual Write-Off Rate?', back: 'No—mix-ins hide avoidable leakage like timely-filing write-offs behind normal contract discounts.', category: 'Cash Flow' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-117-1',
        prompt: 'What operational problem does excessive Payment Posting Lag directly cause?',
        options: [
          'Already-paid claims appear unpaid, triggering wasted AR follow-up calls and delayed patient/secondary billing.',
          'It automatically increases payer contract rates.',
          'It eliminates bank reconciliation duties.',
          'It lowers denial rates permanently.',
        ],
        correctIndex: 0,
        explanation: 'Unposted cleared deposits distort AR balances and generate avoidable follow-up rework.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_HFMA_US, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH8_MD29,
  },
  {
    lessonId: 'ule-118',
    slug: 'rcm-dashboards-trend-analysis-management-reporting',
    title: 'RCM Dashboards, Trend Analysis and Management Reporting',
    summary:
      'Teaches how to design clear, honest management dashboards, read multi-period trends cleanly, segment anomalies across payer/clinic/provider cohorts, and spot misleading visual distortions.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-29',
      domainSlug: 'rcm-analytics-kpis-reporting',
      domainTitle: 'RCM Analytics, KPIs, Reporting and Financial Performance',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-29-a',
      topicId: 'top-29-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'An effective RCM dashboard organizes verified leading and lagging metrics with clear definitions, multi-period context, segmentation filters, and transparent data-quality notes to guide calm management decisions.',
    learningObjectives: [
      'Design audience-appropriate dashboard views (Frontline Team vs. Ops Manager vs. Executive Finance).',
      'Spot misleading chart practices (truncated axes, missing counts, unsegmented averages, mixed periods).',
      'Translate observed dashboard variances into structured investigative questions.',
    ],
    whatYouShouldStudyFirst: 'Review Payment Posting, Reconciliation and Cash-Flow Monitoring (ule-117).',
    whatComesNext: 'Continue to Root-Cause Analysis, Forecasting and Data-Driven Decision Support (ule-119).',
    prerequisites: ['ule-117'],
    previousLessonId: 'ule-117',
    nextLessonId: 'ule-119',
    explanations: {
      simple: {
        heading: 'Make Numbers Clear, Honest, and Easy to Act On',
        body: 'A good dashboard does not cram 40 tiny charts onto one crowded page. It highlights the few verified numbers that tell you what is working, what needs attention, and what data caveats apply.',
      },
      beginner: {
        heading: 'Match the View to the Audience',
        body: 'Frontline leads need daily workqueues, holds, and reject counts. Operations managers need weekly aging, top denial categories, and SLA trends. Executives need concise monthly cash, NCR, Days in AR, Cost to Collect, and risk/CAP highlights.',
        keyPoints: [
          'Always display measurement period, last refresh timestamp, and source system on every report.',
          'Show trend lines over multiple periods—one isolated month rarely tells the whole story.',
        ],
      },
      intermediate: {
        heading: 'Catching Misleading Charts & Averages',
        body: 'Be skeptical of: truncated Y-axes exaggerating tiny 0.5% wobbles, blended site totals hiding one struggling clinic, missing raw sample counts, and switching from Gross to Net without warning labels.',
        keyPoints: [
          'Segment any surprising variance by Payer → Clinic/Location → Provider → Claim Status → Aging Bucket.',
          'Clearly label fictional or illustrative targets rather than presenting them as universal truths.',
        ],
      },
      professional: {
        heading: 'Structuring Concise Executive Narrative',
        body: 'Pair every dashboard deck with a crisp three-part summary: (1) Verified headline trend, (2) Key driver/variance separated from noise, and (3) Active owner + next decision checkpoint.',
        operationalFocus: [
          'Prune ignored legacy charts every 6 months so dashboards stay sharp and trustworthy.',
          'Archive monthly report snapshots cleanly for audit traceability.',
        ],
      },
      expert: {
        heading: 'Self-Service Governance Without Metric Drift',
        body: 'Encourage analysts to explore data freely while locking certified official KPI calculations inside one governed semantic layer—preventing "dueling dashboards" showing three conflicting versions of Days in AR at the same meeting.',
        strategicConsiderations: [
          'Balance speed of insight against formal reconciliation sign-off on financial close metrics.',
          'Document chart methodology footnotes directly beneath visuals.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-118-1',
        title: 'Management Dashboard Decision Cycle',
        blocks: [
          { type: 'diagram', diagramId: 'diag-118-dash' },
          { type: 'comparison-table', tableId: 'tbl-118-views' },
          { type: 'glossary-ref', termIds: ['term-kpi-dashboard', 'term-variance-analysis'] },
          {
            type: 'key-takeaways',
            items: [
              'Tailor dashboard granularity to audience: daily queues, weekly ops trends, monthly finance outcomes.',
              'Always verify axes, raw counts, periods, definitions, and refresh dates before reacting.',
              'Pair visuals with concise narratives highlighting root drivers and accountable next steps.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-118-1',
        title: 'Uncovering a Hidden Clinic Variance Inside a Healthy Average',
        scenarioLabel: 'Fictional 4-Clinic US Group',
        context: 'Group-wide Denial Rate looks flat at 6.5%.',
        steps: [
          { label: 'Step 1', detail: 'Segments by clinic location instead of stopping at the blended average.' },
          { label: 'Step 2', detail: 'Sees Clinics A–C average 4.0%, while newly opened Clinic D spiked to 14.0% after missing a payer-enrollment gate.' },
        ],
        outcome: 'Pinpoints the exact clinic requiring immediate credentialing and intake support.',
        educationalNote: 'Fictional segmentation example—NOT an industry benchmark.',
      },
    ],
    tables: [
      {
        id: 'tbl-118-views',
        caption: 'Audience-Matched RCM Dashboard Views',
        headers: ['Audience', 'Cadence', 'Core Metrics Shown', 'Primary Decision'],
        rows: [
          ['Frontline / Queue Lead', 'Daily', 'Open rejects, holds, posting lag, unassigned items', 'Set today’s triage & backup cover'],
          ['Operations Manager', 'Weekly', 'Top denial themes, aging shifts, SLA compliance', 'Target upstream fixes & staffing'],
          ['Executive / Finance', 'Monthly', 'Cash vs. baseline, NCR, Days in AR, CTC, CAPs', 'Resource allocation & governance'],
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-118-dash',
        kind: 'management-dashboard-decision-cycle',
        title: 'Management Dashboard Decision Cycle',
        description: 'Four-stage loop moving from Collect & QA and Trend Monitoring through Variance Diagnosis to Act & Re-Measure.',
        caption: 'Educational US reporting workflow. Dashboards inform—never replace—evidence-based review.',
        accessibleSummary: 'Four connected nodes: Collect & QA (verify clean denominators), Monitor Trends (compare periods & cohorts), Diagnose Variance (separate noise vs. signal), and Act & Re-Measure (owner, milestone, check).',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-kpi-dashboard', 'term-variance-analysis'],
    terminologyHighlights: [
      { abbr: 'Cohort', term: 'Segmented Cohort', note: 'Subgroup sharing a common attribute (payer, clinic, DOS month, or specialty) analyzed separately.' },
    ],
    relatedLessons: ['ule-112', 'ule-117', 'ule-119'],
    assessmentReferences: ['asmt-12-ops-analytics-kpis'],
    flashcards: [
      { id: 'fc-118-1', front: 'Why can a flat group-wide average KPI hide serious clinic-level problems?', back: 'High performance at larger sites can mask sharp spikes at one smaller clinic or payer unless data is segmented.', category: 'Reporting' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-118-1',
        prompt: 'Which dashboard design flaw makes a tiny 0.4% change look like a dramatic crisis?',
        options: [
          'A heavily truncated Y-axis with missing raw counts and zero period context.',
          'Including clear labels, dates, source systems, and full baseline context.',
          'Segmenting results by payer and clinic.',
          'Noting incomplete current-month cohorts transparently.',
        ],
        correctIndex: 0,
        explanation: 'Distorted scales and omitted context visually exaggerate minor fluctuations.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_HFMA_US, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH8_MD29,
  },
  {
    lessonId: 'ule-119',
    slug: 'root-cause-analysis-forecasting-decision-support',
    title: 'Root-Cause Analysis, Forecasting and Data-Driven Decision Support',
    summary:
      'Culminates Batch 8 by connecting operational analytics to disciplined root-cause confirmation, transparent range-based cash/volume forecasting, correlation vs. causation discipline, and measurable action plans.',
    lessonType: 'case-study',
    taxonomy: {
      domainId: 'md-29',
      domainSlug: 'rcm-analytics-kpis-reporting',
      domainTitle: 'RCM Analytics, KPIs, Reporting and Financial Performance',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-29-a',
      topicId: 'top-29-1',
      conceptIds: [],
    },
    difficulty: 'Advanced',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'Data-driven RCM decision support pairs verified evidence with humble assumptions—separating correlation from causation, framing forecasts as scenario ranges, and measuring whether completed actions actually moved results.',
    learningObjectives: [
      'Separate observed correlation from verified causation using realistic RCM scenarios.',
      'Explain why range-based forecasting (conservative / expected / upside) beats single-point guesses.',
      'Translate an analytical finding into a complete, measurable operational decision brief.',
    ],
    whatYouShouldStudyFirst: 'Review RCM Dashboards, Trend Analysis and Management Reporting (ule-118).',
    whatComesNext: 'Practice these skills in Batch 8 Training Lab simulations (sim-25–27) and Assessment 12 (asmt-12).',
    prerequisites: ['ule-118'],
    previousLessonId: 'ule-118',
    nextLessonId: 'ule-120',
    explanations: {
      simple: {
        heading: 'Use Facts Carefully Before Making Big Promises',
        body: 'Data helps teams make smarter guesses—not perfect predictions. Always show what you actually proved, what you are still assuming, and a sensible range rather than one overconfident number.',
      },
      beginner: {
        heading: 'Correlation ≠ Causation',
        body: 'Just because denials rose the same week a clinic bought new chairs does not mean the chairs caused denials! Always check actual underlying claim records and recent rule changes before acting.',
        keyPoints: [
          'List explicit assumptions inside every cash or staffing forecast.',
          'Tie every recommended action to one owner, one milestone, and one follow-up check metric.',
        ],
      },
      intermediate: {
        heading: 'Simple Range-Based Forecasting',
        body: 'When estimating next quarter’s cash or workload, show three transparent cases—Conservative, Expected, and Upside—noting key sensitivities (clinic volume, deductible seasonality, payer turnaround, posting lag).',
        keyPoints: [
          'Forecasts lose credibility rapidly if presented as guaranteed promises.',
          'Revisit assumptions honestly whenever actual results diverge from expectations.',
        ],
      },
      professional: {
        heading: 'Writing an Executive Decision Brief',
        body: 'Structure recommendations tightly: (1) Evidence & exact verified data source, (2) Verified root cause vs. open assumptions, (3) Options & trade-offs, (4) Recommended action, owner, milestone, and (5) Measurement plan.',
        operationalFocus: [
          'Review closed initiatives 60–90 days later to verify sustained real-world improvement.',
          'Document external confounding factors (e.g., new payer contract or EHR release).',
        ],
      },
      expert: {
        heading: 'Decision Integrity Across Uncertain Environments',
        body: 'Great healthcare financial leaders cultivate intellectual honesty—communicating uncertainty openly, avoiding fabricated ROI claims, protecting compliance/quality guardrails, and uniting operational teams (md-28) with trustworthy analytics (md-29).',
        strategicConsiderations: [
          'Always separate fictional educational models from live provider financial projections.',
          'Keep analytical narratives strictly free of invented industry benchmarks or guaranteed payer outcomes.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-119-1',
        title: 'Evidence, Assumptions & Decision Cycle',
        blocks: [
          { type: 'diagram', diagramId: 'diag-119-cycle' },
          { type: 'comparison-table', tableId: 'tbl-119-evidence' },
          { type: 'glossary-ref', termIds: ['term-root-cause-analysis', 'term-variance-analysis', 'term-kpi-dashboard', 'term-cost-to-collect'] },
          {
            type: 'key-takeaways',
            items: [
              'Correlation between two trends never proves causation without record-level verification.',
              'Frame forecasts as transparent scenario ranges with explicitly stated assumptions.',
              'Close the loop by measuring actual post-change outcomes against baseline cohorts.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-119-1',
        title: 'Testing Correlation vs. Causation in Cash Forecasting',
        scenarioLabel: 'Fictional US Group Executive Review',
        context: 'Denials rose in March right after two new providers joined—team assumes the new providers caused all denials.',
        steps: [
          { label: 'Test Assumption', detail: 'Segments March denials by rendering provider AND payer: discovers 85% came from a commercial payer portal update affecting ALL providers.' },
          { label: 'Decision', detail: 'Fixes the payer claim mapping immediately instead of needlessly retraining new clinicians.' },
        ],
        outcome: 'Replaces a tempting assumption with verified evidence and faster recovery.',
        educationalNote: 'Fictional decision-support case study.',
      },
    ],
    tables: [
      {
        id: 'tbl-119-evidence',
        caption: 'Separating Verified Facts from Assumptions in Management Briefs',
        headers: ['Statement Type', 'Example', 'Safe Decision Usage'],
        rows: [
          ['Verified Fact', '32 of 40 sampled denials lacked updated plan ID in PM', 'Directly justifies fixing intake routing'],
          ['Reasonable Hypothesis', 'Higher winter volume may raise January hold backlog', 'Monitor weekly; prepare backup coverage'],
          ['Unsupported Assumption', '"New vendor will guarantee 99% collections automatically"', 'Reject—verify scope, evidence & contracts'],
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-119-cycle',
        kind: 'management-dashboard-decision-cycle',
        title: 'Data-Driven Decision Support Loop',
        description: 'Reinforces verifying data, diagnosing root causes honestly, taking accountable action, and re-measuring.',
        caption: 'Educational US analytics governance model. No invented financial projections implied.',
        accessibleSummary: 'Four connected stages: Collect & QA, Monitor Trends, Diagnose Variance, and Act & Re-Measure looping continuously.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-root-cause-analysis', 'term-variance-analysis', 'term-kpi-dashboard', 'term-cost-to-collect'],
    terminologyHighlights: [
      { abbr: 'Sensitivity', term: 'Forecast Assumption', note: 'Explicit driver (volume, payer lag, seasonality) that shifts projected ranges up or down.' },
    ],
    relatedLessons: ['ule-112', 'ule-113', 'ule-118'],
    assessmentReferences: ['asmt-12-ops-analytics-kpis'],
    flashcards: [
      { id: 'fc-119-1', front: 'Why are range-based forecasts (conservative / expected / upside) safer than single-number guarantees?', back: 'They communicate real uncertainty transparently and tie projections to explicit, testable assumptions.', category: 'Forecasting' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-119-1',
        prompt: 'Denials rose in the same month two new clinicians started. What is the safest analytical conclusion?',
        options: [
          'Treat it as a hypothesis only—segment the actual denied claims by provider, payer, and reason before concluding causation.',
          'Immediately conclude the two new clinicians caused 100% of denials.',
          'Hide the report until next quarter.',
          'Promise executives a guaranteed recovery dollar figure without checking records.',
        ],
        correctIndex: 0,
        explanation: 'Correlation does not prove causation—record-level segmentation prevents chasing the wrong root cause.',
        difficulty: 'Advanced',
      },
    ],
    downloadableResources: [],
    citations: [CIT_HFMA_US, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH8_MD29,
  },
];
