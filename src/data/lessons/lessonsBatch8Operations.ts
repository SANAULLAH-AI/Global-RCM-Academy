import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH8_MD28 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending RCM Operations & Optimization Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-24',
  nextReview: '2027-06-24',
  changeNote:
    'Authored in Curriculum Batch 8 (Prompt 18). United States-focused conceptual RCM operations education. Zero invented industry benchmarks, real PHI, or unverified staffing ratios.',
  reviewChecklistComplete: true,
};

const CIT_ACADEMY_US = {
  id: 'cit-b8o-academy-us',
  title: 'Global RCM Academy Original Educational Synthesis',
  publisher: 'Global RCM Academy',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-24',
  notes: 'Original illustrative operational workflow synthesis strictly for educational purposes.',
};

const CIT_HFMA_US = {
  id: 'cit-b8o-hfma',
  title: 'HFMA Revenue Cycle Educational Resources (Pending Verification)',
  publisher: 'Healthcare Financial Management Association',
  url: 'https://www.hfma.org/',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-24',
  notes: 'External educational reference portal (pending CMS human verification). Proprietary materials are NOT reproduced.',
};

/**
 * Curriculum Batch 8 — Part A:
 * Domain md-28 — Revenue Cycle Management Operations and Optimization
 * Lessons: ule-104 through ule-111 (8 original US-specific lessons).
 */
export const LESSONS_BATCH8_OPERATIONS: UniversalLessonRecord[] = [
  {
    lessonId: 'ule-104',
    slug: 'introduction-to-rcm-operations-workflow',
    title: 'Introduction to RCM Operations and Organizational Workflow',
    summary:
      'Explains how US healthcare organizations structure end-to-end RCM operations across front-end, mid-cycle, claims processing, and back-end teams—contrasting centralized, decentralized, hybrid, and outsourced operating models.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-28',
      domainSlug: 'rcm-operations-optimization',
      domainTitle: 'Revenue Cycle Management Operations and Optimization',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-28-a',
      topicId: 'top-28-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'RCM operations is the coordinated execution of people, processes, policies, and technology across front-end, mid-cycle, and back-end stages to deliver accurate, compliant, and timely patient-to-payment workflows.',
    learningObjectives: [
      'Summarize the four operational lanes of the US revenue cycle: front-end, mid-cycle, claims engine, and back-end.',
      'Compare centralized, decentralized, hybrid, and outsourced RCM operating models objectively.',
      'Explain why operating design must vary by organization size, specialty, payer mix, and system footprint.',
    ],
    whatYouShouldStudyFirst: 'Review Continuous Improvement and Healthcare Quality Culture (ule-103).',
    whatComesNext: 'Continue to Revenue Cycle Workflow Mapping and Departmental Handoffs (ule-105).',
    prerequisites: ['ule-103'],
    previousLessonId: 'ule-103',
    nextLessonId: 'ule-105',
    explanations: {
      simple: {
        heading: 'Turning Individual Billing Steps into One Smooth System',
        body: 'Good RCM operations makes sure scheduling, check-in, coding, claim sending, payment posting, and follow-up work together like one coordinated relay team instead of disconnected islands.',
        analogy: 'Like an orchestra following one sheet of music—even skilled musicians create noise if everyone plays at a different tempo.',
      },
      beginner: {
        heading: 'Four Operational Lanes & Core Models',
        body: 'Most US clinics and health systems organize tasks into Front-End (access, registration, eligibility, PA), Mid-Cycle (charge capture, docs, coding), Claims Engine (scrubbing, EDI, clearinghouse), and Back-End (posting, AR, denials, reconciliation).',
        keyPoints: [
          'Small practices often combine roles under one billing office; large health systems specialize deeply.',
          'Outsourced vendor partners still require clear internal oversight, QA checks, and compliance governance.',
        ],
      },
      intermediate: {
        heading: 'Centralized vs. Decentralized vs. Hybrid Operations',
        body: 'Centralized business offices (CBOs) promote standard processes and specialization, while decentralized clinic desks stay closer to clinicians and patients. Hybrid models blend local patient access with centralized coding, claims, and AR teams.',
        keyPoints: [
          'Every operating model trades off proximity, standardization, cost structure, and handoff complexity.',
          'Never copy a hospital operating chart blindly onto a 4-provider outpatient clinic.',
        ],
      },
      professional: {
        heading: 'Connecting Operational Governance to Quality',
        body: 'Operational directors establish clear role charters, escalation matrices, daily/weekly operating cadences, and upstream feedback loops so back-end denial insights actively improve front-end registration and authorization habits.',
        operationalFocus: [
          'Define explicit ownership for shared cross-functional friction points (e.g., charge lag or missing PA).',
          'Keep vendor oversight anchored in documented SLAs, data-security controls, and independent sample audits.',
        ],
      },
      expert: {
        heading: 'Enterprise Operating Model Alignment',
        body: 'Multi-entity organizations periodically evaluate insource/outsource mixes, specialty pod structures, and technology consolidation against actual total cost, compliance exposure, patient experience, and adaptability to payer policy shifts.',
        strategicConsiderations: [
          'Separate execution ownership from quality/compliance audit independence.',
          'Tie organizational design decisions to verified internal data rather than vendor slogans.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-104-1',
        title: 'End-to-End Operational Lanes & Models',
        blocks: [
          { type: 'diagram', diagramId: 'diag-104-ops-map' },
          { type: 'comparison-table', tableId: 'tbl-104-models' },
          { type: 'glossary-ref', termIds: ['term-rcm-operations', 'term-rcm', 'term-departmental-handoff'] },
          {
            type: 'key-takeaways',
            items: [
              'RCM operations aligns front-end, mid-cycle, claims, and back-end stages around clean handoffs.',
              'Operating models (centralized, decentralized, hybrid, outsourced) carry distinct trade-offs.',
              'Feedback from back-end denials and QA should continuously refine upstream workflows.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-104-1',
        title: 'Transitioning to a Hybrid Pod Structure',
        scenarioLabel: 'Fictional 5-Clinic US Group',
        context: 'A growing outpatient group struggles with inconsistent payer routing across five separate clinic desks.',
        steps: [
          { label: 'Step 1', detail: 'Keeps patient-facing scheduling, check-in, and card scanning locally at each clinic.' },
          { label: 'Step 2', detail: 'Centralizes claim scrubbing, ERA posting, and denial trend tracking into one shared billing team.' },
        ],
        outcome: 'Improves routing consistency without removing personal local patient service.',
        educationalNote: 'Fictional organizational illustration—no universal model fits every clinic.',
      },
    ],
    tables: [
      {
        id: 'tbl-104-models',
        caption: 'High-Level Comparison of Common RCM Operating Models',
        headers: ['Model', 'Structure', 'Common Strength', 'Primary Risk to Manage'],
        rows: [
          ['Centralized (CBO)', 'Shared billing office serving all sites', 'Standard SOPs & specialized expertise', 'Distance from local clinical teams'],
          ['Decentralized', 'Site-based billing staff at each clinic', 'Close clinician & patient proximity', 'Inconsistent habits across locations'],
          ['Hybrid', 'Local access + centralized mid/back-end', 'Balances patient warmth & standardization', 'Requires crisp cross-site handoffs'],
          ['Outsourced / Co-Sourced', 'Contracted vendor handles selected lanes', 'Flexible scale & specialty capacity', 'Governance, privacy & SLA oversight needed'],
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-104-ops-map',
        kind: 'rcm-ops-workflow-map',
        title: 'End-to-End RCM Operational Workflow Map',
        description: 'Four connected operational lanes linked by an upstream denial and QA feedback loop.',
        caption: 'Conceptual US operational map. Team boundaries vary by organization size, specialty, and EHR/PM platform.',
        accessibleSummary: 'Four sequential lanes: Front-End (Access, Reg, Elig, PA), Mid-Cycle (Charge, Docs, Coding), Claims Engine (Scrub, EDI, Clearinghouse), and Back-End (Post, AR, Denials, Cash), with a dashed feedback loop returning denial and QA insights to Front-End.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-rcm-operations', 'term-rcm', 'term-departmental-handoff'],
    terminologyHighlights: [
      { abbr: 'CBO', term: 'Central Business Office', note: 'Centralized team handling shared billing, posting, AR, or follow-up across multiple clinic sites.' },
    ],
    relatedLessons: ['ule-105', 'ule-106', 'ule-112'],
    assessmentReferences: ['asmt-12-ops-analytics-kpis'],
    flashcards: [
      { id: 'fc-104-1', front: 'Why does a back-end denial feedback loop belong on an RCM operations map?', back: 'Because patterns spotted in denials and AR often originate upstream in registration, PA, or charge capture.', category: 'Operations' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-104-1',
        prompt: 'Which operating model keeps scheduling/check-in local at clinics while centralizing claim scrubbing, posting, and AR follow-up?',
        options: [
          'Hybrid model.',
          'Purely uncoordinated site silos.',
          'Unmonitored ad-hoc billing.',
          'Paper-only decentralized billing.',
        ],
        correctIndex: 0,
        explanation: 'Hybrid models preserve local patient access while standardizing back-end processes centrally.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_HFMA_US, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH8_MD28,
  },
  {
    lessonId: 'ule-105',
    slug: 'rcm-workflow-mapping-departmental-handoffs',
    title: 'Revenue Cycle Workflow Mapping and Departmental Handoffs',
    summary:
      'Teaches how to map real ("as-is") workflows separately from ideal SOPs, spot invisible rework loops, and engineer clean departmental handoffs backed by clear owners, inputs, and Service Level Agreements (SLAs).',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-28',
      domainSlug: 'rcm-operations-optimization',
      domainTitle: 'Revenue Cycle Management Operations and Optimization',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-28-a',
      topicId: 'top-28-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Workflow mapping visualizes actual steps, decisions, and handoffs across teams—exposing where accounts stall, loop backward, or lose clear ownership between departments.',
    learningObjectives: [
      'Distinguish "as-is" (current reality) workflow maps from "to-be" (desired future) maps.',
      'List the four essential data elements of a clean departmental handoff.',
      'Identify hidden rework loops and ambiguous ownership at inter-department boundaries.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to RCM Operations and Organizational Workflow (ule-104).',
    whatComesNext: 'Continue to RCM Work Queues, Task Prioritization and Productivity (ule-106).',
    prerequisites: ['ule-104'],
    previousLessonId: 'ule-104',
    nextLessonId: 'ule-106',
    explanations: {
      simple: {
        heading: 'Draw the Real Road Before Fixing Traffic',
        body: 'Most billing delays happen when work switches desks—like moving from front desk to coding. Mapping every real step shows exactly where accounts get stuck waiting.',
      },
      beginner: {
        heading: 'The Four-Part Clean Handoff',
        body: 'Every time an account moves to another team, include: (1) Clear reason for transfer, (2) Completed checks so far, (3) Next required action and named owner, and (4) Target follow-up date.',
        keyPoints: [
          'Observe real work directly—manuals often leave out informal workarounds and spreadsheets.',
          'Never mark an account "Sent to Coding" with zero context on what needs review.',
        ],
      },
      intermediate: {
        heading: 'Swimlane Mapping & Rework Loops',
        body: 'Grouping steps into horizontal swimlanes (Front Desk, Clinician, Coder, Biller, AR) instantly reveals ping-pong loops where claims bounce back and forth multiple times before resolving.',
        keyPoints: [
          'Each handoff carries risk of queue delay, lost notes, or duplicated effort.',
          'Map decision gates (e.g., PA Required? Yes/No) explicitly.',
        ],
      },
      professional: {
        heading: 'Pairing Handoffs with Realistic SLAs',
        body: 'Define mutually agreed turnaround expectations (SLAs) between sending and receiving teams—measured transparently and paired with escalation triggers when prerequisites stall past agreed thresholds.',
        operationalFocus: [
          'Consolidate scattered sticky-note/email handoffs inside trackable EHR/PM queues.',
          'Audit "ping-pong count" on stalled claims quarterly to simplify noisy transfers.',
        ],
      },
      expert: {
        heading: 'Cross-Department Value-Stream Visibility',
        body: 'Leaders map end-to-end elapsed wait time versus actual hands-on touch time across lanes—often discovering that the bulk of claim cycle time sits idle waiting between handoffs rather than active specialist work.',
        strategicConsiderations: [
          'Fix structural handoff gaps before buying automation tools that merely accelerate broken routing.',
          'Re-map workflows after EHR upgrades, acquisitions, or payer-mix expansions.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-105-1',
        title: 'Clean Handoffs & Work Queue Flow',
        blocks: [
          { type: 'diagram', diagramId: 'diag-105-handoff' },
          { type: 'comparison-table', tableId: 'tbl-105-handoff' },
          { type: 'glossary-ref', termIds: ['term-workflow-mapping', 'term-departmental-handoff', 'term-sla-target'] },
          {
            type: 'key-takeaways',
            items: [
              'Always map actual "as-is" practice—not just what the old binder claims happens.',
              'Clean handoffs require Reason + Prior Checks + Next Action/Owner + Follow-Up Date.',
              'Unstructured transfers across email or chat create invisible aging backlogs.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-105-1',
        title: 'Fixing a Noisy Coding-to-Billing Handoff',
        scenarioLabel: 'Fictional US Clinic Mid-Cycle',
        context: 'Claims held for missing modifiers bounce between billing and coding with one-word notes like "Check."',
        steps: [
          { label: 'Step 1', detail: 'Maps the real transfer path and spots average 3 round-trip bounces per held claim.' },
          { label: 'Step 2', detail: 'Introduces a structured hold template capturing exact missing item, DOS, payer rule note, owner, and follow-up date.' },
        ],
        outcome: 'Cuts back-and-forth bouncing and keeps holds visible inside one trackable queue.',
        educationalNote: 'Fictional operational illustration only.',
      },
    ],
    tables: [
      {
        id: 'tbl-105-handoff',
        caption: 'Weak vs. Clean Departmental Handoff Note',
        headers: ['Element', 'Weak Handoff', 'Clean Structured Handoff'],
        rows: [
          ['Reason', '"Please fix claim"', 'Hold: missing clinician addendum on DOS 04/12'],
          ['Checks Completed', 'None listed', 'Verified active eligibility & PA approval on file'],
          ['Owner / Next Action', 'Unassigned email', 'Assigned to Coding Lead for neutral CDI query'],
          ['Follow-Up Timing', 'No date set', 'Re-check queue in 3 business days (fictional SLA)'],
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-105-handoff',
        kind: 'handoff-workqueue-lifecycle',
        title: 'Departmental Handoff & Work Queue Lifecycle',
        description: 'Four-stage lifecycle emphasizing prioritized execution and structured handoff documentation.',
        caption: 'Conceptual workflow lifecycle. Adjust SLA intervals to match local staffing and payer requirements.',
        accessibleSummary: 'Four sequential steps: 1. Entry (event triggers queue item), 2. Prioritize (age, value, deadline, block), 3. Execute / Block (owner acts or flags hold), and 4. Handoff / Close (documented outcome and SLA), supported by the Clean Handoff Rule banner.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-workflow-mapping', 'term-departmental-handoff', 'term-sla-target'],
    terminologyHighlights: [
      { abbr: 'SLA', term: 'Service Level Agreement', glossaryId: 'term-sla-target', note: 'Agreed turnaround and quality expectation between teams or vendors.' },
    ],
    relatedLessons: ['ule-104', 'ule-106', 'ule-108'],
    assessmentReferences: ['asmt-12-ops-analytics-kpis'],
    flashcards: [
      { id: 'fc-105-1', front: 'Why should teams map the "as-is" workflow before redesigning a "to-be" process?', back: 'To expose real workarounds, bottlenecks, and rework loops that outdated SOP manuals often miss.', category: 'Workflow' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-105-1',
        prompt: 'Which handoff note best supports clean cross-team resolution?',
        options: [
          'Includes exact hold reason, completed checks, named next owner/action, and follow-up date.',
          'Says only "FYI — look at this" with no date.',
          'Sends a cropped screenshot in a personal chat app.',
          'Leaves the account unassigned in a general inbox.',
        ],
        correctIndex: 0,
        explanation: 'Structured context eliminates guesswork, duplicate checking, and dropped accountability.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH8_MD28,
  },
  {
    lessonId: 'ule-106',
    slug: 'rcm-work-queues-prioritization-productivity',
    title: 'RCM Work Queues, Task Prioritization and Productivity',
    summary:
      'Shows how disciplined work queue design, transparent rule-based prioritization, separation of blocked vs. actionable work, and outcome-balanced productivity tracking keep billing teams focused on high-impact tasks.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-28',
      domainSlug: 'rcm-operations-optimization',
      domainTitle: 'Revenue Cycle Management Operations and Optimization',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-28-a',
      topicId: 'top-28-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Effective RCM work queues route tasks cleanly by type and urgency, separate actionable work from blocked holds, and guide daily prioritization using documented risk and value rules—not random picking.',
    learningObjectives: [
      'Design clear entry rules, hold flags, and exit criteria for billing work queues.',
      'Prioritize fictional queue items logically using filing risk, aging, dollar value, and blockers.',
      'Explain why raw "touch count" productivity metrics must be balanced with quality and resolution outcomes.',
    ],
    whatYouShouldStudyFirst: 'Review Revenue Cycle Workflow Mapping and Departmental Handoffs (ule-105).',
    whatComesNext: 'Continue to RCM Staffing, Capacity Planning and Operational Management (ule-107).',
    prerequisites: ['ule-105'],
    previousLessonId: 'ule-105',
    nextLessonId: 'ule-107',
    explanations: {
      simple: {
        heading: 'Do the Most Important Items First',
        body: 'Imagine a desk with 200 sticky notes—you would never grab them blindly. Work queues sort tasks clearly so urgent, high-risk, and unblocked claims get handled before routine items.',
      },
      beginner: {
        heading: 'Core Prioritization Factors',
        body: 'Common rule-based priority drivers include: (1) Verified deadline risk (e.g., payer timely filing or appeal window), (2) Aging bucket (older balances first), (3) Dollar value at risk, (4) Actionability (ready now vs. blocked awaiting clinic), and (5) Systemic impact (one bug affecting 40 claims).',
        keyPoints: [
          'Always verify exact timely-filing/appeal dates directly from the payer—never assume universal windows.',
          'Park blocked items in dedicated hold/pending queues with re-check dates so actionable queues stay clean.',
        ],
      },
      intermediate: {
        heading: 'Avoiding Productivity Gaming',
        body: 'Measuring only "accounts touched per hour" encourages cherry-picking easy balances and ignoring complex denials. Balanced oversight tracks completed valid resolutions, accuracy/QA pass rate, and repeat-touch counts.',
        keyPoints: [
          'One systemic payer-edit fix resolving 30 claims beats 30 hurried band-aid notes.',
          'Separate task complexity tiers (e.g., syntax rejection vs. formal medical appeal).',
        ],
      },
      professional: {
        heading: 'Daily Queue Hygiene & Health Checks',
        body: 'Queue leads inspect four quick signals every morning: total backlog count, oldest item age, % blocked/pending external response, and unassigned items—rebalancing workload proactively before backlogs snowball.',
        operationalFocus: [
          'Retire obsolete queue rules quarterly so dead alerts do not clog analyst screens.',
          'Require documented next-step status before any analyst releases an account back to queue.',
        ],
      },
      expert: {
        heading: 'Dynamic Routing & Exception Analytics',
        body: 'Mature operations pair automated rule-based routing (separating payer portals, EDI rejects, and high-dollar claims) with weekly root-cause audits of the highest-inflow queues so automation continuously trims avoidable manual volume.',
        strategicConsiderations: [
          'Never enforce a single rigid daily count target across unlike specialties or claim complexities.',
          'Distinguish queue inflow spikes (upstream issue) from queue outflow drops (capacity issue).',
        ],
      },
    },
    sections: [
      {
        id: 'sec-106-1',
        title: 'Work Queue Design & Priority Matrix',
        blocks: [
          { type: 'diagram', diagramId: 'diag-106-wq' },
          { type: 'comparison-table', tableId: 'tbl-106-priority' },
          { type: 'glossary-ref', termIds: ['term-work-queue', 'term-task-prioritization', 'term-staff-productivity'] },
          {
            type: 'key-takeaways',
            items: [
              'Prioritize using documented rules—deadline risk, age, value, actionability, and systemic scope.',
              'Separate blocked items awaiting external action from ready-to-work queues.',
              'Pair productivity volume with quality, complexity, and verified resolution outcomes.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-106-1',
        title: 'Ranking Four Fictional Work Queue Items',
        scenarioLabel: 'Fictional US AR Desk Morning Triage',
        context: 'Queue contains: (A) $1,800 claim nearing verified payer deadline, (B) $95 routine balance aged 18 days, (C) $600 claim blocked awaiting clinician signature, (D) systemic edit blocking 25 draft claims.',
        steps: [
          { label: 'Tier 1', detail: 'Item A (deadline risk) and Item D (systemic hold affecting 25 claims) receive immediate priority.' },
          { label: 'Tier 2', detail: 'Item C stays flagged Pending Clinician with an active SLA follow-up date (not buried).' },
          { label: 'Tier 3', detail: 'Item B remains in routine current aging workflow.' },
        ],
        outcome: 'Protects revenue at risk and clears a 25-claim bottleneck before tackling routine items.',
        educationalNote: 'Fictional prioritization exercise—no universal dollar cutoffs implied.',
      },
    ],
    tables: [
      {
        id: 'tbl-106-priority',
        caption: 'Illustrative Rule-Based Work Queue Priority Factors',
        headers: ['Priority Factor', 'Operational Question', 'Queue Action'],
        rows: [
          ['Verified Deadline Risk', 'Is a confirmed payer limit approaching?', 'Escalate to immediate Tier 1 action'],
          ['Systemic Impact', 'Does one edit/bug block multiple claims?', 'Fix root cause once before single-claim touches'],
          ['Balance & Aging', 'Is a high-value balance aging past 60–90+ days?', 'Assign focused specialist follow-up'],
          ['Blocker Status', 'Waiting on clinician, payer, or patient?', 'Route to Pending/Blocked with check date'],
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-106-wq',
        kind: 'handoff-workqueue-lifecycle',
        title: 'Work Queue Entry, Triage & Resolution Cycle',
        description: 'Reinforces separating active prioritization from blocked holds and structured handoff closes.',
        caption: 'Conceptual US queue workflow. Adapt priority thresholds to your organization’s payer mix.',
        accessibleSummary: 'Four stages: Entry, Prioritize (age, value, deadline, block), Execute / Block, and Handoff / Close.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-work-queue', 'term-task-prioritization', 'term-staff-productivity'],
    terminologyHighlights: [
      { abbr: 'WQ', term: 'Work Queue', glossaryId: 'term-work-queue', note: 'Rule-organized list of pending billing accounts, edits, or exceptions.' },
    ],
    relatedLessons: ['ule-105', 'ule-107', 'ule-113'],
    assessmentReferences: ['asmt-12-ops-analytics-kpis'],
    flashcards: [
      { id: 'fc-106-1', front: 'Why is raw "accounts touched per day" risky as a standalone staff productivity KPI?', back: 'It encourages cherry-picking easy items and rushing complex appeals while ignoring accuracy and true resolution.', category: 'Queues' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-106-1',
        prompt: 'Which work queue habit prevents urgent items from hiding behind routine tasks?',
        options: [
          'Using documented rules (deadline risk, systemic impact, age, value) and separating blocked holds into dedicated pending queues.',
          'Working strictly alphabetically by patient last name forever.',
          'Hiding overdue accounts inside unassigned folders.',
          'Rewarding fast clicks even when errors repeat.',
        ],
        correctIndex: 0,
        explanation: 'Rule-based triage and clean hold separation keep high-risk and actionable items visible and prioritized.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH8_MD28,
  },
  {
    lessonId: 'ule-107',
    slug: 'rcm-staffing-capacity-planning-management',
    title: 'RCM Staffing, Capacity Planning and Operational Management',
    summary:
      'Explains how managers realistically balance skilled staffing capacity, non-production overhead (training, QA, PTO), seasonal workload swings, and cross-training coverage without inventing rigid universal staffing ratios.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-28',
      domainSlug: 'rcm-operations-optimization',
      domainTitle: 'Revenue Cycle Management Operations and Optimization',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-28-a',
      topicId: 'top-28-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'RCM capacity planning aligns available net productive staff hours—after subtracting training, meetings, QA, and leave—against expected workload volume and complexity across each billing function.',
    learningObjectives: [
      'Calculate simple illustrative net capacity versus expected workload hours using fictional assumptions.',
      'Explain why non-production time (QA, training, huddles, leave) must be factored into realistic plans.',
      'Identify how cross-training and surge protocols reduce single-point-of-failure risk.',
    ],
    whatYouShouldStudyFirst: 'Review RCM Work Queues, Task Prioritization and Productivity (ule-106).',
    whatComesNext: 'Continue to Operational Bottlenecks, Process Delays and Workflow Improvement (ule-108).',
    prerequisites: ['ule-106'],
    previousLessonId: 'ule-106',
    nextLessonId: 'ule-107'.replace('107', '108'),
    explanations: {
      simple: {
        heading: 'Right Number of Trained Hands for the Real Workload',
        body: 'Nobody works nonstop every second of an 8-hour shift—people need breaks, training, team huddles, and time off. Capacity planning counts real usable work hours so queues stay manageable.',
      },
      beginner: {
        heading: 'No Universal Staffing Ratio Exists',
        body: 'A surgical center with complex prior authorizations needs different staffing than a simple primary-care clinic with high auto-posted ERAs. Plan from actual measured workload, payer complexity, and automation maturity.',
        keyPoints: [
          'Account for January deductible/plan-switch surges and clinic vacation coverage.',
          'Cross-train backups for single-person functions like daily deposit reconciliation.',
        ],
      },
      intermediate: {
        heading: 'Inflow vs. Outflow Balance',
        body: 'Whenever incoming queue items exceed net completed capacity week after week, backlogs automatically grow—even with diligent staff. Managers resolve gaps via upstream error reduction, automation, or capacity expansion.',
        keyPoints: [
          'Track BOTH backlog volume and staff overtime/burnout indicators.',
          'Protect QA and training time rather than cutting them during temporary crunches.',
        ],
      },
      professional: {
        heading: 'Forecasting Staffing Needs Honestly',
        body: 'Pair historical monthly encounter/claim growth with realistic task-duration samples and known payer changes (e.g., new commercial plan contract or EHR upgrade) to build transparent budget requests.',
        operationalFocus: [
          'Maintain a skills-coverage matrix showing primary and backup staff per critical queue.',
          'Review vendor capacity commitments ahead of anticipated peak periods.',
        ],
      },
      expert: {
        heading: 'Resilient Workforce Portfolio',
        body: 'Mature leaders blend stable core specialists (complex appeals, QA, payer relations) with flexible surge support and automated routine editing—balancing retention, institutional knowledge, and sustainable unit cost.',
        strategicConsiderations: [
          'Always label sample capacity math as fictional planning assumptions, never universal standards.',
          'Factor turnover onboarding ramp time explicitly into multi-quarter capacity forecasts.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-107-1',
        title: 'Illustrative Capacity Balance & Cross-Training',
        blocks: [
          { type: 'formula', formulaId: 'frm-107-capacity' },
          { type: 'comparison-table', tableId: 'tbl-107-factors' },
          { type: 'glossary-ref', termIds: ['term-capacity-planning', 'term-staff-productivity', 'term-work-queue'] },
          {
            type: 'key-takeaways',
            items: [
              'Always subtract non-production time (training, QA, PTO, meetings) from gross shift hours.',
              'Staffing needs depend on payer mix, specialty complexity, and automation—never universal ratios.',
              'Cross-training protects critical functions from single-person absence risk.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-107-1',
        title: 'Spotting a Hidden January Capacity Gap',
        scenarioLabel: 'Fictional US Clinic Access Team',
        context: 'During annual benefit resets, eligibility verification time temporarily rises while staffing stays flat.',
        steps: [
          { label: 'Step 1', detail: 'Measures net productive hours available vs. surged verification workload.' },
          { label: 'Step 2', detail: 'Activates cross-trained backup support for peak weeks and uses automated batch eligibility checks.' },
        ],
        outcome: 'Prevents check-in bottlenecks and avoids burnout without permanent overstaffing.',
        educationalNote: 'Fictional capacity-planning scenario.',
      },
    ],
    tables: [
      {
        id: 'tbl-107-factors',
        caption: 'Factors That Shift RCM Staffing Capacity (Avoid Fixed Universal Ratios)',
        headers: ['Factor', 'Increases Capacity Need', 'Reduces Manual Effort'],
        rows: [
          ['Automation Level', 'Manual EOB keying & spreadsheet logs', 'Clean auto-posting ERAs & automated edits'],
          ['Specialty & Payer Mix', 'Heavy PA, multi-payer, or complex appeals', 'Straightforward routine outpatient claims'],
          ['Upstream Quality', 'Frequent missing notes or eligibility errors', 'High first-pass accuracy & clean intake'],
          ['Staff Tenure & Training', 'New hires ramping up / single-skill silos', 'Cross-trained teams with clear SOPs'],
        ],
      },
    ],
    diagrams: [],
    formulas: [
      {
        id: 'frm-107-capacity',
        title: 'Illustrative Net Productive Capacity Utilization',
        expression: 'Utilization (%) = (Expected Workload Hours ÷ Net Productive Hours Available) × 100',
        variables: [
          { symbol: 'Workload Hours', label: 'Expected Workload Hours', description: 'Estimated hours required for incoming volume × average task duration (fictional sample).' },
          { symbol: 'Net Productive Hours', label: 'Net Productive Hours', description: 'Scheduled shift hours minus PTO, holidays, training, meetings, and QA review time.' },
        ],
        workedExample: {
          label: 'Fictional Weekly AR Team Planning Example',
          inputs: [
            { label: 'Scheduled Team Hours (4 staff × 40 hrs)', value: '160 hrs' },
            { label: 'Leave, Training, Huddles & QA Allowance', value: '32 hrs' },
            { label: 'Net Productive Hours Available', value: '128 hrs' },
            { label: 'Expected Weekly Queue Workload', value: '140 hrs' },
          ],
          calculationSteps: ['140 ÷ 128 = 1.09375', '1.09375 × 100 = 109.4%'],
          result: '109.4% illustrative utilization (12-hour weekly shortfall)',
          interpretation: 'Indicates expected inflow exceeds net weekly capacity—backlog will likely grow unless workload drops (upstream fix/automation) or temporary coverage is added.',
        },
        disclaimer: 'Illustrative fictional planning math ONLY. Do not treat as a universal staffing benchmark or guaranteed target.',
      },
    ],
    glossaryReferences: ['term-capacity-planning', 'term-staff-productivity', 'term-work-queue'],
    terminologyHighlights: [
      { abbr: 'FTE', term: 'Full-Time Equivalent', note: 'Standardized unit representing one full-time scheduled workload (varies by org policy).' },
    ],
    relatedLessons: ['ule-106', 'ule-108', 'ule-111'],
    assessmentReferences: ['asmt-12-ops-analytics-kpis'],
    flashcards: [
      { id: 'fc-107-1', front: 'Why should capacity models exclude training, QA, and PTO from net productive hours?', back: 'Assuming 100% continuous production produces unrealistic workloads, growing backlogs, and burnout.', category: 'Capacity' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-107-1',
        prompt: 'If incoming queue workload consistently equals 140 hours while net productive team hours equal 128 hours, what will happen without change?',
        options: [
          'The backlog will steadily grow because weekly inflow exceeds net capacity.',
          'The backlog will vanish automatically on its own.',
          'Every claim will pay faster automatically.',
          'No action or review is ever needed.',
        ],
        correctIndex: 0,
        explanation: 'Persistent shortfalls between inflow and net capacity build aging queues until upstream volume, automation, or staffing adjusts.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH8_MD28,
  },
  {
    lessonId: 'ule-108',
    slug: 'operational-bottlenecks-delays-workflow-improvement',
    title: 'Operational Bottlenecks, Process Delays and Workflow Improvement',
    summary:
      'Teaches how to diagnose true operational bottlenecks using queue age, wait time vs. touch time, and upstream prerequisites—so improvement efforts unclog real constraints instead of speeding up non-bottleneck steps.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-28',
      domainSlug: 'rcm-operations-optimization',
      domainTitle: 'Revenue Cycle Management Operations and Optimization',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-28-a',
      topicId: 'top-28-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'An operational bottleneck is the single constrained step where work piles up or stalls longest, setting the pace for the entire revenue cycle—making it the highest-leverage place to improve first.',
    learningObjectives: [
      'Spot bottleneck symptoms (rising queue age, downstream starvation, chronic workarounds).',
      'Distinguish actual hands-on touch time from idle waiting time between steps.',
      'Explain why speeding up a step BEFORE a bottleneck only enlarges the pile-up.',
    ],
    whatYouShouldStudyFirst: 'Review RCM Staffing, Capacity Planning and Operational Management (ule-107).',
    whatComesNext: 'Continue to Standard Operating Procedures and RCM Process Standardization (ule-109).',
    prerequisites: ['ule-107'],
    previousLessonId: 'ule-107',
    nextLessonId: 'ule-109',
    explanations: {
      simple: {
        heading: 'Find the Narrowest Part of the Pipe',
        body: 'If a water pipe narrows in the middle, pouring water in faster at the top does not speed up the flow—it just overflows. Fix the narrowest spot first.',
      },
      beginner: {
        heading: 'Common RCM Bottlenecks',
        body: 'Frequent US billing constraints include unsigned encounter notes delaying charge entry, incomplete prior-auth packets, credentialing go-live holds, manual EOB keying backlogs, and unapplied cash queues.',
        keyPoints: [
          'Idle waiting time between desks often dwarfs actual task work time.',
          'Listen closely to frontline staff—they usually feel bottlenecks weeks before executive dashboards show them.',
        ],
      },
      intermediate: {
        heading: 'Diagnostic Signals for Constraints',
        body: 'Look for three classic clues simultaneously: (1) Growing pile of pending items BEFORE one step, (2) Downstream team sitting short on ready work, and (3) Informal "urgent expedite" emails bypassing normal queues.',
        keyPoints: [
          'Track queue age trend, not just raw item count.',
          'Validate data first—sometimes a "spike" is only an un-cleared test batch.',
        ],
      },
      professional: {
        heading: 'Sequencing Constraint Relief',
        body: 'Apply a disciplined four-step improvement sequence: Isolate the constraint → Protect its quality (stop feeding incomplete work into it) → Expand or simplify its throughput → Re-measure where the next constraint moves.',
        operationalFocus: [
          'Keep incomplete drafts OUT of specialized coder or PA queues until required inputs arrive.',
          'Measure elapsed calendar days from encounter to clean claim release to expose silent waits.',
        ],
      },
      expert: {
        heading: 'Systems Thinking Over Local Optimization',
        body: 'Departmental silos often celebrate local speed (e.g., rapid registration check-in) while creating severe downstream rework (wrong payer selection causing denials). True optimization prioritizes end-to-end flow and net outcome integrity.',
        strategicConsiderations: [
          'Pair bottleneck elimination with compliance checks—never strip mandatory controls just to move faster.',
          'Monitor shifting bottlenecks after major EHR updates or clinic expansions.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-108-1',
        title: 'Diagnosing Common RCM Constraints',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-108-bottlenecks' },
          { type: 'glossary-ref', termIds: ['term-operational-bottleneck', 'term-workflow-mapping', 'term-lean-healthcare'] },
          {
            type: 'key-takeaways',
            items: [
              'Improving a non-bottleneck step upstream only pushes larger piles into the real constraint.',
              'Track idle waiting time vs. hands-on touch time to locate true process delays.',
              'Stop feeding incomplete packets into specialist queues so high-skill teams stay focused.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-108-1',
        title: 'Unsigned Notes Delaying Claim Release',
        scenarioLabel: 'Fictional US Multi-Specialty Clinic',
        context: 'Billing staff keep rushing charge review, yet claims still leave late every week.',
        steps: [
          { label: 'Step 1', detail: 'Measures elapsed time and sees 80% of delay occurs waiting for clinician note authentication—not billing keying.' },
          { label: 'Step 2', detail: 'Partners respectfully with clinic leadership to add concise EHR reminders and escalation cadence for aged drafts.' },
        ],
        outcome: 'Eliminates the real upstream wait instead of pressuring already-fast billing clerks.',
        educationalNote: 'Fictional bottleneck diagnosis example.',
      },
    ],
    tables: [
      {
        id: 'tbl-108-bottlenecks',
        caption: 'Common RCM Bottlenecks, Clues, and Constructive Relief Ideas',
        headers: ['Constraint Point', 'Visible Symptom', 'Constructive Improvement'],
        rows: [
          ['Unsigned Clinical Notes', 'High "Unbilled — Pending Doc" aging', 'Clear escalation cadence & streamlined note templates'],
          ['Incomplete PA Packets', 'Back-and-forth rework with ordering office', 'Standardized minimum packet checklist upfront'],
          ['Manual Remittance Posting', 'Rising posting lag & unapplied cash', 'Adopt/tune ERA auto-posting with exception queues'],
          ['Ad-Hoc Expedite Emails', 'Queue discipline breaks down constantly', 'Formal triage rules & transparent SLA routing'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-operational-bottleneck', 'term-workflow-mapping', 'term-lean-healthcare'],
    terminologyHighlights: [
      { abbr: 'Wait vs. Touch', term: 'Wait Time vs. Touch Time', note: 'Calendar time sitting idle in queues versus actual active work minutes.' },
    ],
    relatedLessons: ['ule-105', 'ule-107', 'ule-110'],
    assessmentReferences: ['asmt-12-ops-analytics-kpis'],
    flashcards: [
      { id: 'fc-108-1', front: 'What happens if you speed up an upstream step right before an unfixed bottleneck?', back: 'Work simply piles up even faster in front of the bottleneck without speeding end-to-end delivery.', category: 'Bottlenecks' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-108-1',
        prompt: 'Which clue most reliably signals an operational bottleneck inside RCM?',
        options: [
          'A steadily growing, aging pile of work waiting BEFORE one specific step while downstream desks wait for ready items.',
          'Every queue clearing calmly on schedule with balanced capacity.',
          'A clean SOP updated last week.',
          'Zero error rates and short wait times.',
        ],
        correctIndex: 0,
        explanation: 'Upstream accumulation paired with downstream starvation directly pinpoints a constrained process step.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH8_MD28,
  },
  {
    lessonId: 'ule-109',
    slug: 'standard-operating-procedures-rcm-standardization',
    title: 'Standard Operating Procedures and RCM Process Standardization',
    summary:
      'Explains how to write clear, usable, version-controlled Standard Operating Procedures (SOPs) that eliminate tribal knowledge, protect compliance boundaries, and stay alive through scheduled reviews.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-28',
      domainSlug: 'rcm-operations-optimization',
      domainTitle: 'Revenue Cycle Management Operations and Optimization',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-28-a',
      topicId: 'top-28-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'A strong RCM Standard Operating Procedure (SOP) translates policies into clear, repeatable, version-controlled steps with named owners, exception handling, and scheduled updates—eliminating reliance on tribal knowledge.',
    learningObjectives: [
      'List the essential sections of a practical, auditable RCM SOP.',
      'Explain why version control, owner assignment, and review dates prevent stale instructions.',
      'Distinguish mandatory regulatory/payer rules from adaptable local operational preferences inside an SOP.',
    ],
    whatYouShouldStudyFirst: 'Review Operational Bottlenecks, Process Delays and Workflow Improvement (ule-108).',
    whatComesNext: 'Continue to Continuous Improvement, Lean Concepts and Operational Efficiency (ule-110).',
    prerequisites: ['ule-108'],
    previousLessonId: 'ule-108',
    nextLessonId: 'ule-110',
    explanations: {
      simple: {
        heading: 'Write the Playbook So Anyone Can Follow It',
        body: 'If only one person knows how to post a tricky payment, the whole team freezes when they take vacation. Clear SOPs put the proven steps in one easy-to-find place.',
      },
      beginner: {
        heading: 'Essential SOP Anatomy',
        body: 'Every good SOP answers: Purpose & Scope, Role Owner, Required Inputs/Systems, Numbered Steps, Exception/Escalation Path, Quality Check, Version/Effective Date, and Next Review Date.',
        keyPoints: [
          'Keep language crisp and scannable—avoid giant walls of text nobody reads during busy shifts.',
          'Always archive superseded versions cleanly so old steps do not circulate accidentally.',
        ],
      },
      intermediate: {
        heading: 'Standardization Without Blind Rigidity',
        body: 'Standardize core high-risk controls (identity checks, deposit matching, privacy rules, adjustment approvals), while noting clearly where payer- or specialty-specific exceptions apply.',
        keyPoints: [
          'Label external regulatory notes with verification pointers rather than hardcoding stale deadlines.',
          'Involve frontline specialists when drafting SOPs so steps reflect real screens.',
        ],
      },
      professional: {
        heading: 'SOP Lifecycle Governance',
        body: 'Tie SOP reviews directly to trigger events (EHR upgrade, payer manual revision, audit CAP, or recurring error trend) in addition to routine annual review calendars—tracking staff acknowledgment logs for critical policy updates.',
        operationalFocus: [
          'Maintain one single authoritative SOP repository—eliminate duplicate local desktop copies.',
          'Include a concise "Quick Change Log" at the top whenever updating a procedure.',
        ],
      },
      expert: {
        heading: 'SOPs as the Foundation for Training, QA & Automation',
        body: 'Consistent standard work is a prerequisite for meaningful KPI comparison, fair onboarding, safe vendor outsourcing, and reliable automation—automating unstandardized chaos only scales exceptions faster.',
        strategicConsiderations: [
          'Audit adherence periodically against the written SOP to distinguish training gaps from outdated docs.',
          'Separate legal/compliance mandates clearly from operational best-practice tips.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-109-1',
        title: 'Anatomy of an Auditable RCM SOP',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-109-sop' },
          { type: 'glossary-ref', termIds: ['term-standard-operating-procedure', 'term-sla-target', 'term-rcm-operations'] },
          {
            type: 'key-takeaways',
            items: [
              'Clear SOPs replace tribal knowledge and stabilize quality across shifts, sites, and turnover.',
              'Include version, owner, effective/review dates, steps, exceptions, and escalation contacts.',
              'Archive outdated versions promptly so staff never follow conflicting PDFs.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-109-1',
        title: 'Converting Tribal Knowledge into Versioned Standard Work',
        scenarioLabel: 'Fictional US Posting Team',
        context: 'Only one senior specialist knows how to clear unapplied suspense batches; errors spike during her leave.',
        steps: [
          { label: 'Step 1', detail: 'Co-authors a 2-page SOP covering ERA check, variance log, escalation contact, and sign-off.' },
          { label: 'Step 2', detail: 'Walks a backup specialist through the SOP live, refines unclear wording, and publishes v1.0 in the central library.' },
        ],
        outcome: 'Removes single-point-of-failure risk and ensures consistent daily balancing.',
        educationalNote: 'Fictional documentation example.',
      },
    ],
    tables: [
      {
        id: 'tbl-109-sop',
        caption: 'Checklist of Essential Elements in a Version-Controlled RCM SOP',
        headers: ['Section', 'Question Answered', 'Why It Matters'],
        rows: [
          ['Title, ID & Version', 'Which exact current version is this?', 'Prevents using stale desktop copies'],
          ['Owner & Review Date', 'Who maintains it & when is next check?', 'Keeps content accurate over time'],
          ['Scope & Prerequisites', 'When does it apply & what inputs are needed?', 'Avoids misapplying rules to wrong payer'],
          ['Step-by-Step Procedure', 'What exact actions happen in order?', 'Ensures repeatable, consistent quality'],
          ['Exceptions & Escalation', 'What if something unusual occurs?', 'Stops guessing & supports compliance'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-standard-operating-procedure', 'term-sla-target', 'term-rcm-operations'],
    terminologyHighlights: [
      { abbr: 'SOP', term: 'Standard Operating Procedure', glossaryId: 'term-standard-operating-procedure', note: 'Versioned written guide describing repeatable steps, exceptions, and ownership.' },
    ],
    relatedLessons: ['ule-105', 'ule-110', 'ule-111'],
    assessmentReferences: ['asmt-12-ops-analytics-kpis'],
    flashcards: [
      { id: 'fc-109-1', front: 'Why must outdated SOP versions be archived promptly when a new version publishes?', back: 'To prevent staff from accidentally following conflicting or superseded instructions.', category: 'SOPs' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-109-1',
        prompt: 'Which element makes an SOP genuinely resilient against unexpected edge cases?',
        options: [
          'A clear Exceptions & Escalation section naming who to contact and when to hold work.',
          'Leaving out all exceptions so the page looks shorter.',
          'Keeping three conflicting versions saved on different laptops.',
          'Omitting owner and review date permanently.',
        ],
        correctIndex: 0,
        explanation: 'Explicit exception and escalation guidance stops guesswork and keeps unusual accounts safe and compliant.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH8_MD28,
  },
  {
    lessonId: 'ule-110',
    slug: 'continuous-improvement-lean-rcm-efficiency',
    title: 'Continuous Improvement, Lean Concepts and Operational Efficiency',
    summary:
      'Applies practical Lean principles—identifying non-value-added rework, waiting, duplicate steps, and overprocessing—to US revenue cycle teams using disciplined small-batch Plan–Do–Study–Act (PDSA) experiments.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-28',
      domainSlug: 'rcm-operations-optimization',
      domainTitle: 'Revenue Cycle Management Operations and Optimization',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-28-a',
      topicId: 'top-28-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Lean RCM streamlines operations by systematically removing avoidable rework, waiting, duplicate tracking, and overprocessing—never by removing required compliance, privacy, or clinical accuracy checks.',
    learningObjectives: [
      'Spot classic Lean waste categories (rework, waiting, duplicate entry, unused reports) inside billing offices.',
      'Explain why "cutting steps" must never remove mandatory compliance or quality controls.',
      'Structure a small, testable Plan–Do–Study–Act (PDSA) operational pilot.',
    ],
    whatYouShouldStudyFirst: 'Review Standard Operating Procedures and RCM Process Standardization (ule-109).',
    whatComesNext: 'Continue to RCM Team Management, Communication and Performance Oversight (ule-111).',
    prerequisites: ['ule-109'],
    previousLessonId: 'ule-109',
    nextLessonId: 'ule-111',
    explanations: {
      simple: {
        heading: 'Work Smarter Without Cutting Corners',
        body: 'Lean means cutting out silly extra steps—like typing the exact same number into three spreadsheets—so staff spend their time solving real problems accurately.',
      },
      beginner: {
        heading: 'Everyday RCM Waste Examples',
        body: 'Common waste includes fixing avoidable rejections caused by missing card scans (rework), waiting weeks for a clinic signature (waiting), re-keying PM data into shadow trackers (duplicate motion), and printing reports nobody reads (overproduction).',
        keyPoints: [
          'True efficiency reduces rework AND protects compliance simultaneously.',
          'Test small improvements first before changing every clinic on day one.',
        ],
      },
      intermediate: {
        heading: 'Running a Practical PDSA Pilot',
        body: 'Plan one focused change + baseline metric → Do the short controlled trial → Study real before/after results honestly → Act (standardize in SOP, refine, or retire if unhelpful).',
        keyPoints: [
          'If a pilot adds hidden burden onto another team, refine it before scaling.',
          'Frontline specialists generate the best practical waste-removal ideas.',
        ],
      },
      professional: {
        heading: 'Visual Management & Daily Huddles',
        body: 'Brief, focused visual huddles tracking top 3 blockers, yesterday’s queue health, and one active pilot keep momentum steady without creating marathon status meetings.',
        operationalFocus: [
          'Retire legacy shadow spreadsheets once validated EHR/PM views replace them.',
          'Verify whether an apparent time-saver increases downstream denial or rejection rework.',
        ],
      },
      expert: {
        heading: 'Sustainable Efficiency vs. Short-Term Cost Cutting',
        body: 'True Lean prioritizes long-term value delivery and defect elimination—never hollowing out QA, credentialing, or compliance oversight simply to shave headcount at the cost of hidden revenue leakage.',
        strategicConsiderations: [
          'Evaluate net end-to-end cost-and-quality effect before scaling automation or process cuts.',
          'Preserve documentation of retired vs. updated processes inside governance logs.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-110-1',
        title: 'Spotting Lean Waste in RCM Workflows',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-110-lean' },
          { type: 'glossary-ref', termIds: ['term-lean-healthcare', 'term-operational-bottleneck', 'term-standard-operating-procedure'] },
          {
            type: 'key-takeaways',
            items: [
              'Lean targets rework, waiting, duplicate tracking, and unnecessary handoffs—never compliance controls.',
              'Small, measured PDSA pilots test ideas safely before organization-wide rollout.',
              'Always measure downstream impact so speeding up Desk A does not flood Desk B.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-110-1',
        title: 'Eliminating a Duplicate Shadow Spreadsheet',
        scenarioLabel: 'Fictional US Follow-Up Team',
        context: 'AR specialists manually re-type completed call notes into both the PM system AND a separate Excel file nobody trusts.',
        steps: [
          { label: 'Plan & Do', detail: 'Pilot structured PM call-note templates for one team for two weeks and verify dashboard extraction.' },
          { label: 'Study & Act', detail: 'Confirms complete reporting directly from PM; retires the duplicate spreadsheet cleanly.' },
        ],
        outcome: 'Eliminates double entry and reduces conflicting version errors.',
        educationalNote: 'Fictional Lean improvement example.',
      },
    ],
    tables: [
      {
        id: 'tbl-110-lean',
        caption: 'Common Non-Value-Added Waste Patterns in RCM Operations',
        headers: ['Waste Type', 'RCM Example', 'Safer Lean Alternative'],
        rows: [
          ['Rework / Defects', 'Fixing preventable missing-card rejections', 'Capture verified card & active plan at intake'],
          ['Waiting', 'Held claims sitting unsigned for weeks', 'Clear reminder cadence & SLA escalation'],
          ['Duplicate Entry', 'Typing notes into both PM & shadow Excel', 'Single structured source of truth in PM'],
          ['Overprocessing', 'Printing & filing ignored weekly PDFs', 'Concise digital exception report with owner'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-lean-healthcare', 'term-operational-bottleneck', 'term-standard-operating-procedure'],
    terminologyHighlights: [
      { abbr: 'PDSA', term: 'Plan–Do–Study–Act', note: 'Four-step iterative pilot cycle used to test operational improvements safely.' },
    ],
    relatedLessons: ['ule-108', 'ule-109', 'ule-111'],
    assessmentReferences: ['asmt-12-ops-analytics-kpis'],
    flashcards: [
      { id: 'fc-110-1', front: 'Does Lean process improvement recommend skipping compliance checks to save minutes?', back: 'Never. Lean eliminates avoidable waste, rework, and waiting while preserving essential quality and compliance safeguards.', category: 'Lean' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-110-1',
        prompt: 'Which action best reflects genuine Lean improvement inside a billing office?',
        options: [
          'Piloting a single structured PM template to eliminate double entry into an unused shadow spreadsheet.',
          'Skipping eligibility verification to shorten check-in time.',
          'Turning off duplicate-claim edits permanently.',
          'Deleting audit trails to reduce storage.',
        ],
        correctIndex: 0,
        explanation: 'Removing redundant manual duplication improves accuracy and saves staff effort without compromising controls.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_HFMA_US, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH8_MD28,
  },
  {
    lessonId: 'ule-111',
    slug: 'rcm-team-management-communication-oversight',
    title: 'RCM Team Management, Communication and Performance Oversight',
    summary:
      'Brings operations together around healthy team leadership: structured daily/weekly/monthly cadences, constructive coaching, cross-departmental communication, fair vendor oversight, and balanced performance reviews.',
    lessonType: 'professional-skill',
    taxonomy: {
      domainId: 'md-28',
      domainSlug: 'rcm-operations-optimization',
      domainTitle: 'Revenue Cycle Management Operations and Optimization',
      departmentGroup: 'Operations, Tech & Analytics',
      categoryId: 'cat-28-a',
      topicId: 'top-28-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Effective RCM leadership aligns people around clear expectations, blame-free communication cadences, fair vendor/team accountability, and balanced metrics pairing throughput with quality and ethics.',
    learningObjectives: [
      'Design a practical daily, weekly, and monthly RCM management cadence.',
      'Communicate revenue cycle findings constructively to clinicians, leadership, and staff without jargon overload.',
      'Apply balanced oversight combining queue outcomes, QA accuracy, compliance habits, and staff sustainability.',
    ],
    whatYouShouldStudyFirst: 'Review Continuous Improvement, Lean Concepts and Operational Efficiency (ule-110).',
    whatComesNext: 'Continue to Introduction to RCM Analytics and Performance Measurement (ule-112).',
    prerequisites: ['ule-110'],
    previousLessonId: 'ule-110',
    nextLessonId: 'ule-112',
    explanations: {
      simple: {
        heading: 'Clear Communication Keeps Every Team Moving Together',
        body: 'Good billing managers keep meetings short and useful, listen to frontline problems, coach respectfully when errors happen, and share plain-English updates with doctors and executives.',
      },
      beginner: {
        heading: 'A Simple Three-Tier Operating Cadence',
        body: 'Daily (10–15 min): immediate blockers, high-risk queues, today’s staffing cover. Weekly (30 min): aging shifts, top rejection/denial trends, active pilots. Monthly (60 min): KPI scorecard review, audit/CAP status, cross-team alignment.',
        keyPoints: [
          'Always end meetings with named action owners and target check dates.',
          'Coach privately on individual gaps; celebrate team-wide wins openly.',
        ],
      },
      intermediate: {
        heading: 'Translating RCM Issues for Non-Billing Partners',
        body: 'Clinicians respond better to practical patient-impact framing ("unsigned notes delay billing and trigger confusing patient questions") than raw billing acronyms.',
        keyPoints: [
          'Pair vendor performance reviews with internal sample audits—never rely solely on vendor self-reports.',
          'Encourage calm escalation rather than defensive finger-pointing.',
        ],
      },
      professional: {
        heading: 'Balanced Performance Coaching',
        body: 'Review individual and team performance across four balanced pillars: (1) Output & queue health, (2) Accuracy & QA results, (3) Compliance & privacy habits, and (4) Collaboration & reliability.',
        operationalFocus: [
          'Track recurring onboarding confusion to refine training before assuming poor effort.',
          'Document SLA expectations and escalation paths transparently for both in-house and outsourced teams.',
        ],
      },
      expert: {
        heading: 'Stewarding People & Analytics Together',
        body: 'Operational excellence bridges human leadership (md-28) directly into trustworthy performance analytics (md-29)—building teams that trust metrics because numbers are defined fairly, verified honestly, and used for problem-solving rather than punishment.',
        strategicConsiderations: [
          'Retain top specialists through clear skill-growth ladders, reasonable workloads, and respectful recognition.',
          'Transition smoothly into KPI definitions and dashboard interpretation in domain md-29.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-111-1',
        title: 'Operating Cadence & Communication Habits',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-111-cadence' },
          { type: 'glossary-ref', termIds: ['term-rcm-operations', 'term-sla-target', 'term-staff-productivity'] },
          {
            type: 'key-takeaways',
            items: [
              'Short, rhythmic daily/weekly/monthly cadences catch drift early without meeting fatigue.',
              'Balanced oversight pairs throughput with quality, compliance, and collaboration.',
              'Clear, plain-English communication unites billing, clinical, IT, and vendor teams.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-111-1',
        title: 'Framing an Unsigned-Note Update for Physicians',
        scenarioLabel: 'Fictional US Clinic Leadership Briefing',
        context: 'Billing manager prepares a 2-minute update for a monthly physician meeting.',
        steps: [
          { label: 'Avoids', detail: 'Dumping a dense spreadsheet of uncontextualized AR acronyms and assigning blame.' },
          { label: 'Presents', detail: 'One concise slide showing held-claim count, patient-experience impact, and a quick EHR tip that saves clinicians time.' },
        ],
        outcome: 'Builds respectful collaboration and faster documentation turnaround.',
        educationalNote: 'Fictional communication example.',
      },
    ],
    tables: [
      {
        id: 'tbl-111-cadence',
        caption: 'Illustrative RCM Operating Review Cadence',
        headers: ['Cadence', 'Typical Focus', 'Key Participants', 'Primary Output'],
        rows: [
          ['Daily (Brief Huddle)', 'Blockers, urgent filing risks, posting status', 'Team leads & queue staff', 'Cleared daily priorities & backup cover'],
          ['Weekly', 'Top rejection/denial themes, queue age, pilots', 'Ops managers & QA/coding leads', 'Targeted upstream action items'],
          ['Monthly', 'KPI dashboard, reconciliation, audit/CAPs, SLAs', 'Director, finance, compliance, clinic ops', 'Verified trends & strategic decisions'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-rcm-operations', 'term-sla-target', 'term-staff-productivity'],
    terminologyHighlights: [
      { abbr: 'Cadence', term: 'Operating Cadence', note: 'Regular rhythm of brief, action-focused team reviews.' },
    ],
    relatedLessons: ['ule-104', 'ule-110', 'ule-112'],
    assessmentReferences: ['asmt-12-ops-analytics-kpis'],
    flashcards: [
      { id: 'fc-111-1', front: 'Why should vendor performance reviews include independent internal sample audits?', back: 'Self-reported vendor summaries alone cannot verify claim accuracy, compliance adherence, or root-cause quality.', category: 'Oversight' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-111-1',
        prompt: 'Which four pillars create fair, balanced RCM performance oversight?',
        options: [
          'Throughput/queue health, QA accuracy, compliance/privacy habits, and collaboration/reliability.',
          'Raw clicks per hour alone.',
          'Guessing effort from email volume.',
          'Comparing unrelated specialties using a single rigid number.',
        ],
        correctIndex: 0,
        explanation: 'Balanced oversight protects quality, ethics, and sustainability alongside operational speed.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_HFMA_US, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH8_MD28,
  },
];
