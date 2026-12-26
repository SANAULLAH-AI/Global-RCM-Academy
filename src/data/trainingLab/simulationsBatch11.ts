import type { SimulationScenario } from '../../types/trainingLab';

/**
 * Curriculum Batch 11 (Prompt 21) — 3 original fictional Training Lab simulations
 * covering International Healthcare System Comparison (md-35), Career Communication &
 * Remote RCM Readiness (md-36), and RCM Leadership & Process Improvement (md-37).
 * Reuses existing LAB_CATEGORIES so total category count remains 21.
 */
export const SIMULATIONS_BATCH_11: SimulationScenario[] = [
  {
    id: 'sim-34-intl-healthcare-comparison',
    slug: 'international-healthcare-financing-and-admin-comparison',
    number: '34',
    title: 'International Healthcare Financing & Jurisdiction Boundary Review',
    categoryId: 'cat-billing-workflow',
    difficulty: 'Intermediate',
    estimatedMinutes: 12,
    summary:
      'Compare four fictional cross-country healthcare scenarios spanning tax-funded, social insurance, federal/provincial, and mixed private/public systems while preventing improper spillover of US billing rules outside the United States.',
    introContext:
      'You are preparing an educational briefing note for a fictional international operations team opening administrative support desks for clinics in four different countries. Your job is to classify each system accurately and flag every jurisdiction mistake.',
    instructions: [
      'Identify every statement that wrongly applies US billing rules (CMS-1500, CPT, HIPAA, CMS) outside the United States.',
      'Sequence the cross-border educational research workflow before drafting any country briefing.',
      'Select the accurate financing classification for a fictional tax-funded public hospital encounter.',
    ],
    learningObjectives: [
      'Keep country-specific administrative assumptions strictly inside their proper jurisdiction.',
      'Distinguish tax-funded, federal/provincial, social insurance, and out-of-pocket financing concepts.',
      'Recognize when official national health-authority verification is required before operationalizing rules.',
    ],
    prerequisites: ['ule-160', 'ule-161', 'ule-162', 'ule-163', 'ule-164', 'ule-165', 'ule-166', 'ule-167'],
    workflowDiagram: 'end-to-end-rcm',
    fictionalRecord: {
      title: 'Fictional Global Briefing Draft — Meridian International Desk',
      disclaimer:
        'Educational comparison ONLY. Fictional countries/clinics and conceptual summaries—zero real national billing codes, reimbursement rates, or legal advice.',
      table: {
        caption: '4 Draft Statements Submitted for Jurisdiction Review',
        headers: ['Draft ID', 'Country Context', 'Drafted Analyst Statement', 'Review Needed'],
        rows: [
          ['GL-401', 'United Kingdom (NHS)', 'Public NHS hospital trusts require US CMS-1500 claim forms for standard tax-funded care.', 'Jurisdiction check'],
          ['GL-402', 'Canada (Provincial Plan)', 'All Canadian provinces share one single national commercial insurer using US HIPAA rules.', 'Jurisdiction check'],
          ['GL-403', 'Australia (Mixed System)', 'Verify current official Australian public vs. private fund rules instead of copying US Medicare rules.', 'Jurisdiction check'],
          ['GL-404', 'Pakistan / GCC Desk', 'Apply US CPT modifiers and CMS timely-filing deadlines to local self-pay clinic receipts.', 'Jurisdiction check'],
        ],
      },
    },
    steps: [
      {
        id: 's34-flags',
        title: 'Flag Every Improper US-Rule Spillover',
        skill: 'missing-info',
        points: 35,
        hint: 'Look for statements forcing US forms, laws, or coding rules onto non-US health systems.',
        task: {
          kind: 'multi-select',
          instruction: 'Select EVERY draft statement that contains an improper jurisdiction assumption and MUST be corrected.',
          options: [
            { id: 'f1', label: 'GL-401 (UK): NHS public care does NOT use US CMS-1500 claim forms' },
            { id: 'f2', label: 'GL-402 (Canada): Health coverage is administered by provincial/territorial plans under Canadian law, not one US HIPAA insurer' },
            { id: 'f3', label: 'GL-403 (Australia): Recommends checking official Australian rules rather than copying US Medicare' },
            { id: 'f4', label: 'GL-404 (Pakistan/GCC): Applies US CPT modifiers and CMS deadlines improperly to non-US local receipts' },
          ],
          correctOptionIds: ['f1', 'f2', 'f4'],
          explanation: 'Statements GL-401, GL-402, and GL-404 erroneously project US regulations onto non-US countries. GL-403 properly honors jurisdiction boundaries.',
        },
      },
      {
        id: 's34-order',
        title: 'Order the Global Policy Comparison Workflow',
        skill: 'sequence',
        points: 35,
        hint: 'Begin by naming the exact jurisdiction and end with marking unverified areas pending official review.',
        task: {
          kind: 'workflow-order',
          instruction: 'Arrange these four comparative research steps in logical order.',
          steps: [
            { id: 'o1', label: 'Identify the exact country, province/emirate/state, and public vs. private care setting' },
            { id: 'o2', label: 'Classify the dominant financing mechanism (tax-funded, SHI, private, or out-of-pocket)' },
            { id: 'o3', label: 'Locate the active official national or regional health authority portal for authoritative rules' },
            { id: 'o4', label: 'Label educational summaries clearly and avoid inventing codes, fees, or legal mandates' },
          ],
          correctOrder: ['o1', 'o2', 'o3', 'o4'],
          explanation: 'Clean jurisdiction framing, financing classification, official authority lookup, and honest labeling prevent cross-border compliance errors.',
        },
      },
      {
        id: 's34-financing',
        title: 'Classify a Tax-Funded Public Encounter',
        skill: 'operational-concepts',
        points: 30,
        hint: 'Think of the core financing model funded mainly through general taxation.',
        task: {
          kind: 'single-choice',
          instruction: 'A resident receives routine emergency care at a publicly owned hospital funded mainly through general national taxes with minimal fee at point of service. Which conceptual financing model does this best illustrate?',
          options: [
            { id: 'a', label: 'Beveridge-style tax-funded public healthcare model (educational overview)' },
            { id: 'b', label: 'Pure out-of-pocket self-pay financing' },
            { id: 'c', label: 'US commercial fee-for-service dual billing' },
            { id: 'd', label: 'Unregulated cash-only concierge care' },
          ],
          correctOptionId: 'a',
          explanation: 'The Beveridge model illustrates general-taxation funding of public delivery, though real countries operate mixed adaptations requiring official verification.',
        },
      },
    ],
    linkedLessonIds: ['ule-160', 'ule-161', 'ule-162', 'ule-163', 'ule-164', 'ule-165', 'ule-166', 'ule-167'],
    linkedGlossaryIds: ['term-universal-health-coverage', 'term-beveridge-model', 'term-nhs-trust', 'term-provincial-health-plan', 'term-medicare-australia', 'term-mixed-health-financing', 'term-cross-border-billing', 'term-gcc-health-regulation'],
    skillsCovered: ['missing-info', 'sequence', 'operational-concepts'],
    dataNotice: 'Educational comparison simulation using fictional briefing drafts. Zero real patient data, national codes, or reimbursement rates.',
  },
  {
    id: 'sim-35-rcm-career-communication',
    slug: 'rcm-career-readiness-and-professional-communication',
    number: '35',
    title: 'RCM Career Readiness, Payer Call Etiquette & Remote Team Communication',
    categoryId: 'cat-payer-comm',
    difficulty: 'Beginner',
    estimatedMinutes: 10,
    summary:
      'Practice ethical resume/portfolio framing, professional payer follow-up call etiquette, and structured remote shift handoffs using fictional US-billing support desk records.',
    introContext:
      'You are mentoring a newly hired remote AR support associate joining a fictional healthcare billing team (Pakistan remote desk supporting a fictional US clinic). Review their call script, portfolio claim, and end-of-shift handoff note.',
    instructions: [
      'Spot every misleading credential claim, privacy slip, or incomplete communication item.',
      'Sequence a structured payer follow-up call from verification to documented reference.',
      'Choose the most accurate distinction between Academy course completion and formal certification.',
    ],
    learningObjectives: [
      'Communicate clearly and professionally during payer calls and remote shift handoffs.',
      'Protect fictional/real patient privacy by disclosing only minimum necessary information.',
      'Represent course completion honestly without claiming third-party professional certification.',
    ],
    prerequisites: ['ule-168', 'ule-169', 'ule-170', 'ule-171', 'ule-172', 'ule-173', 'ule-174', 'ule-175'],
    workflowDiagram: 'ar-followup-workflow',
    fictionalRecord: {
      title: 'Fictional Onboarding Review Packet — Remote RCM Desk',
      disclaimer:
        'Educational simulation ONLY. Fictional candidate, clinic, and call notes—zero real PHI, salaries, or job guarantees.',
      table: {
        caption: '3 Onboarding Items Pending Mentor Feedback',
        headers: ['Item ID', 'Category', 'Submitted Draft', 'Focus Area'],
        rows: [
          ['CR-201', 'Resume Bio', 'Lists "Official Certified Medical Coder" solely after finishing free self-study lessons.', 'Ethical accuracy'],
          ['CR-202', 'Shift Handoff', 'Writes "Called payer, still pending, check later" with zero claim ID, date, or call reference.', 'Documentation quality'],
          ['CR-203', 'Payer Call Prep', 'Lists provider ID, DOS, billed charge, minimum-necessary patient identifiers, and specific question.', 'Call readiness'],
        ],
      },
    },
    steps: [
      {
        id: 's35-defects',
        title: 'Flag Ethical & Communication Gaps',
        skill: 'accuracy',
        points: 35,
        hint: 'Check credential honesty and whether a colleague could pick up the handoff without re-calling from scratch.',
        task: {
          kind: 'multi-select',
          instruction: 'Select EVERY onboarding item that MUST be revised before approval.',
          options: [
            { id: 'c1', label: 'CR-201: Overstates self-study course completion as official professional certification' },
            { id: 'c2', label: 'CR-202: Shift handoff omits claim ID, representative name, call reference number, and next-step date' },
            { id: 'c3', label: 'CR-203: Structured payer call prep sheet containing minimum-necessary verification data' },
          ],
          correctOptionIds: ['c1', 'c2'],
          explanation: 'CR-201 misrepresents completion as certification and CR-202 lacks essential audit-trail handoff details. CR-203 follows good call-prep practice.',
        },
      },
      {
        id: 's35-order',
        title: 'Order a Professional Payer Follow-Up Call',
        skill: 'sequence',
        points: 35,
        hint: 'Prepare and verify identity before asking the specific claim status question; always record the reference before ending.',
        task: {
          kind: 'workflow-order',
          instruction: 'Arrange these four payer call steps in proper professional order.',
          steps: [
            { id: 'p1', label: 'Prepare claim facts, prior notes, and the single clearest status question before dialing' },
            { id: 'p2', label: 'Greet courteously, verify identity, and share only minimum-necessary identifiers' },
            { id: 'p3', label: 'Confirm exact adjudication/denial reason, missing item, and realistic next milestone' },
            { id: 'p4', label: 'Read back call reference number, rep name/ID, and log a structured handoff note' },
          ],
          correctOrder: ['p1', 'p2', 'p3', 'p4'],
          explanation: 'Preparation, respectful verification, clear fact confirmation, and documented reference tracking eliminate repeat calls.',
        },
      },
      {
        id: 's35-cert',
        title: 'Distinguish Course Completion vs. Certification',
        skill: 'decision-making',
        points: 30,
        hint: 'Check what an educational academy actually awards versus independent credentialing bodies.',
        task: {
          kind: 'single-choice',
          instruction: 'How should a learner accurately list finishing Global RCM Academy lessons on a resume?',
          options: [
            { id: 'a', label: 'List it accurately under "Education & Coursework" as completed foundational RCM modules (not as a regulated license or external certification)' },
            { id: 'b', label: 'Claim an official government-accredited medical coding license' },
            { id: 'c', label: 'Add an invented credential acronym after their name' },
            { id: 'd', label: 'State that the course legally guarantees hiring and a fixed salary' },
          ],
          correctOptionId: 'a',
          explanation: 'Honest resume labeling builds employer trust and preserves professional ethics.',
        },
      },
    ],
    linkedLessonIds: ['ule-168', 'ule-169', 'ule-170', 'ule-171', 'ule-172', 'ule-173', 'ule-174', 'ule-175'],
    linkedGlossaryIds: ['term-rcm-career-pathway', 'term-ar-caller', 'term-call-etiquette', 'term-work-portfolio', 'term-course-completion-vs-certification', 'term-remote-rcm-team', 'term-professional-ethics', 'term-payer-communication'],
    skillsCovered: ['accuracy', 'sequence', 'decision-making'],
    dataNotice: 'Educational career-readiness simulation using fictional records. No real PHI, salary promises, or job placement guarantees.',
  },
  {
    id: 'sim-36-rcm-leadership-improvement',
    slug: 'rcm-leadership-governance-and-process-improvement',
    number: '36',
    title: 'RCM Leadership, Operating Model & Process-Improvement Case',
    categoryId: 'cat-rcm-analysis',
    difficulty: 'Advanced',
    estimatedMinutes: 14,
    summary:
      'Analyze a fictional multi-clinic RCM backlog memo, calculate a simple illustrative gap between current and target turnaround time, prioritize root-cause fixes, and structure an honest leadership business case without fabricated ROI promises.',
    introContext:
      'You are stepping in as Interim RCM Operations Lead at fictional Valleycare Health Group (US). Leadership received complaints about rising rework and requested a structured, evidence-based improvement proposal—not hype or unverified savings percentages.',
    instructions: [
      'Identify the strongest root-cause governance gaps described in the fictional baseline memo.',
      'Calculate the illustrative gap in clean-claim volume from the fictional sample batch.',
      'Sequence the structured RCM consulting & transformation lifecycle cleanly.',
    ],
    learningObjectives: [
      'Diagnose operational bottlenecks before blaming frontline staff or buying new tools.',
      'Frame business-case assumptions transparently using fictional/verified internal baselines rather than guaranteed ROI.',
      'Lead multidisciplinary change through process mapping, governance, piloting, and post-launch monitoring.',
    ],
    prerequisites: ['ule-176', 'ule-177', 'ule-178', 'ule-179', 'ule-180', 'ule-181', 'ule-182', 'ule-183'],
    workflowDiagram: 'denial-workflow',
    fictionalRecord: {
      title: 'Fictional Executive Assessment Memo — Valleycare Health Group',
      disclaimer:
        'Educational simulation ONLY. Fictional operational numbers—NOT industry benchmarks, financial advice, or guaranteed ROI projections.',
      fields: [
        { label: 'Sample Weekly Claims Submitted', value: '500 fictional claims', highlight: 'neutral' },
        { label: 'Accepted Clean on First Pass', value: '410 claims (82%)', highlight: 'neutral' },
        { label: 'Illustrative Internal Pilot Goal', value: '450 claims (90%)', highlight: 'neutral' },
        { label: 'Key Observed Issue #1', value: 'No shared ownership between Front Desk, Coding & Billing', highlight: 'warning' },
        { label: 'Key Observed Issue #2', value: 'Denial reason codes tracked in separate spreadsheets with no RCA owner', highlight: 'warning' },
        { label: 'Vendor Pitch Warning', value: 'One vendor promised "guaranteed 40% cost elimination in 30 days" with zero pilot data', highlight: 'warning' },
      ],
    },
    steps: [
      {
        id: 's36-gap',
        title: 'Calculate the Illustrative Clean-Claim Volume Gap',
        skill: 'accuracy',
        points: 30,
        hint: 'Subtract current first-pass accepted claims (410) from the fictional internal goal (450).',
        task: {
          kind: 'numeric-calc',
          instruction: 'Enter the exact number of additional fictional claims per week needed to move from 410 to 450 accepted clean on first pass.',
          prompt: 'Additional clean claims needed per week (claims):',
          expectedValue: 40,
          tolerance: 0,
          formulaHint: 'Goal Claims − Current Clean Claims',
          explanation: '450 − 410 = 40 claims/week. Always frame sample gaps transparently as internal operational math—never as guaranteed ROI.',
        },
      },
      {
        id: 's36-order',
        title: 'Sequence the RCM Transformation & Consulting Lifecycle',
        skill: 'sequence',
        points: 35,
        hint: 'Start with current-state discovery before designing controls, piloting, and sustaining governance.',
        task: {
          kind: 'workflow-order',
          instruction: 'Order these five leadership improvement phases from first to last.',
          steps: [
            { id: 't1', label: 'Map current-state workflows, data baselines, and root-cause bottlenecks' },
            { id: 't2', label: 'Perform gap analysis and build an assumption-transparent business case' },
            { id: 't3', label: 'Co-design standardized SOPs, ownership RACI, and measurable controls' },
            { id: 't4', label: 'Run a scoped pilot with training, QA checks, and frontline feedback loops' },
            { id: 't5', label: 'Scale cautiously and monitor outcomes continuously under operational governance' },
          ],
          correctOrder: ['t1', 't2', 't3', 't4', 't5'],
          explanation: 'Structured discovery, gap analysis, co-design, piloting, and governance reduce disruption and protect revenue integrity.',
        },
      },
      {
        id: 's36-vendor',
        title: 'Evaluate the Unsubstantiated Vendor Promise',
        skill: 'decision-making',
        points: 35,
        hint: 'Leaders verify claims through structured RFPs, pilot testing, and documented risks rather than sales slogans.',
        task: {
          kind: 'single-choice',
          instruction: 'How should leadership respond to a vendor promising "guaranteed 40% cost elimination in 30 days" with zero supporting evidence?',
          options: [
            { id: 'a', label: 'Decline to rely on unverified guarantees; require structured RFP evaluation, security/compliance review, reference checks, and internal baseline modeling before any decision' },
            { id: 'b', label: 'Sign a multi-year contract immediately to avoid missing out' },
            { id: 'c', label: 'Lay off the entire internal QA team before testing the tool' },
            { id: 'd', label: 'Copy the vendor’s sales slide directly into the board budget as guaranteed cash' },
          ],
          correctOptionId: 'a',
          explanation: 'Disciplined vendor evaluation separates marketing promises from verifiable operational capability, risk, and total cost of ownership.',
        },
      },
    ],
    linkedLessonIds: ['ule-176', 'ule-177', 'ule-178', 'ule-179', 'ule-180', 'ule-181', 'ule-182', 'ule-183'],
    linkedGlossaryIds: ['term-revenue-integrity', 'term-rcm-operating-model', 'term-operational-governance', 'term-denial-prevention-strategy', 'term-vendor-evaluation-rfp', 'term-change-management', 'term-process-mapping', 'term-gap-analysis', 'term-rcm-business-case'],
    skillsCovered: ['accuracy', 'sequence', 'decision-making'],
    dataNotice: 'Educational leadership simulation using 100% fictional baseline math. Zero industry benchmarks, guaranteed ROI, or consulting/legal advice.',
  },
];
