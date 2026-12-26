import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH11_MD36 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending Career & Professional Readiness SME Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-24',
  nextReview: '2027-06-24',
  changeNote:
    'Authored in Curriculum Batch 11 (Prompt 21). Global career readiness, communication, remote teamwork, ethics, and continuing-education guidance for md-36. Zero fabricated salary ranges, job forecasts, hiring guarantees, exam fees, or accreditation claims.',
  reviewChecklistComplete: true,
};

const CIT_ACADEMY_CAREER = {
  id: 'cit-b11-academy-career',
  title: 'Global RCM Academy Original Career Framework',
  publisher: 'Global RCM Academy',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'Global',
  lastVerified: '2026-12-24',
  notes: 'Educational guidance only. Does not guarantee employment, compensation, or official third-party certification eligibility.',
};

/**
 * Curriculum Batch 11 — Part B:
 * Domain md-36 — Medical Billing Careers, Professional Communication and Job Readiness
 * Lessons: ule-168 through ule-175 (8 original global lessons).
 */
export const LESSONS_BATCH11_CAREER: UniversalLessonRecord[] = [
  // 9. ule-168
  {
    lessonId: 'ule-168',
    slug: 'medical-billing-coding-rcm-career-pathways',
    title: 'Medical Billing, Medical Coding and RCM Career Pathways',
    summary:
      'Maps the major career families across medical billing, medical coding, AR follow-up, payment posting, denial management, quality assurance, RCM analytics, and leadership—without fabricated salary claims or hiring guarantees.',
    lessonType: 'professional-skill',
    taxonomy: {
      domainId: 'md-36',
      domainSlug: 'medical-billing-careers-job-readiness',
      domainTitle: 'Medical Billing Careers, Professional Communication and Job Readiness',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-36-a',
      topicId: 'top-36-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Healthcare revenue cycle careers span patient access, coding, billing operations, payment posting, AR follow-up, denial resolution, QA auditing, analytics, and executive management—allowing professionals to specialize or grow across functions.',
    learningObjectives: [
      'Differentiate medical billing, coding, AR follow-up, payment posting, denial management, QA, and RCM analyst roles.',
      'Understand how professionals move across operational, technical, analytical, and leadership tracks.',
      'Evaluate career pathways honestly without relying on invented salary statistics or guaranteed job outcomes.',
    ],
    whatYouShouldStudyFirst: 'Review International Healthcare Comparisons and Professional Adaptability (ule-167).',
    whatComesNext: 'Continue to Entry-Level RCM Roles and Professional Responsibilities (ule-169).',
    prerequisites: ['ule-167'],
    previousLessonId: 'ule-167',
    nextLessonId: 'ule-169',
    explanations: {
      simple: {
        heading: 'Many Different Jobs Keep a Clinic Running',
        body: 'Medical billing is not just one job. Some people welcome patients and check insurance, some turn doctor notes into codes, some send claims, some record payments, some chase unpaid bills, and some check quality or lead teams.',
        analogy: 'Like a relay team—each teammate specializes in one leg, and passing the baton cleanly makes the whole team succeed.',
      },
      beginner: {
        heading: 'Core Functional Families in RCM',
        body: 'Front-end teams focus on access, registration, eligibility, and prior approvals. Mid-cycle teams focus on documentation review, charge capture, and coding. Back-end teams handle claims, payment posting, AR follow-up, and denials. Support tracks include QA, analytics, IT systems, and management.',
        keyPoints: [
          'Medical coding and medical billing are related but distinct specialties.',
          'Strong analytical thinkers often transition from operations into QA or RCM Analyst tracks.',
          'Actual job titles, compensation, and credential requirements vary widely by employer and country.',
        ],
      },
      intermediate: {
        heading: 'Comparing Role Responsibilities & Skill Mix',
        body: 'Coding emphasizes clinical documentation interpretation and code-set rules. Billing and AR emphasize payer workflows, communication, and follow-through. Payment posting demands mathematical reconciliation rigor. Analytics emphasizes KPI governance and root-cause discovery.',
        keyPoints: [
          'Cross-training across two adjacent functions (e.g., Posting + AR) strengthens judgment.',
          'Specialties (e.g., hospital vs. clinic, oncology vs. primary care) create distinct career niches.',
          'Career readiness requires practical accuracy, confidentiality habits, and reliable communication.',
        ],
      },
      professional: {
        heading: 'Lateral vs. Vertical Career Mobility',
        body: 'Many high-performing professionals grow laterally first—learning upstream causes before leading back-end teams. Building documented competence in SOP writing, root-cause analysis, and mentoring prepares specialists for QA Lead, Supervisor, or Analyst positions.',
        operationalFocus: [
          'Clarify whether a target role is client-facing, payer-facing, clinical-documentation-focused, or data-focused.',
          'Verify local employer credential preferences directly inside official job descriptions.',
          'Track transferable skills clearly rather than relying on buzzwords.',
        ],
      },
      expert: {
        heading: 'Workforce Strategy & Talent Architecture',
        body: 'Leaders design resilient RCM teams by pairing clear role definitions, career-ladder rubrics, cross-training matrices, and continuous education—reducing single-point-of-failure risk while giving motivated staff transparent advancement options.',
        strategicConsiderations: [
          'Distinguish transaction-processing roles from judgment-heavy exception and governance roles.',
          'Plan upskilling paths as routine edits automate across revenue cycle platforms.',
          'Communicate honestly about advancement criteria without promising fixed promotion timelines.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-168-1',
        title: 'Visualizing the Global RCM Career Pathway',
        blocks: [
          { type: 'diagram', diagramId: 'diag-168-career-path' },
          { type: 'comparison-table', tableId: 'tbl-168-roles' },
          {
            type: 'warning-compliance',
            title: 'No Fabricated Salaries or Guarantees',
            body: 'Global RCM Academy does not publish invented salary ranges, employment percentages, or guaranteed job placement claims. Compensation and demand vary significantly by country, employer, experience, and verified qualifications.',
            jurisdictionNote: 'Global — Educational Career Overview.',
          },
        ],
      },
      {
        id: 'sec-168-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'RCM spans distinct roles: access, coding, billing/claims, payment posting, AR follow-up, denials, QA, analytics, and leadership.',
              'Medical coding translates documentation into authorized codes; medical billing submits, tracks, reconciles, and resolves claims.',
              'Growth comes from accuracy, communication, ethics, continuous learning, and verified experience—not guaranteed timelines.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-rcm-career-pathway', 'term-ar-caller', 'term-rcm-analyst'] },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-168-roles',
        caption: 'Core RCM Role Comparison (Global Conceptual Overview)',
        headers: ['Role Family', 'Primary Focus', 'Key Daily Output', 'Core Strengths'],
        rows: [
          ['Medical Billing / Claims', 'Clean claim prep, edits, submission & tracking', 'Submitted & corrected claims', 'Attention to detail, payer rules'],
          ['Medical Coding', 'Translating clinical notes into approved code sets', 'Compliant coded encounters', 'Anatomy, terminology, coding guidelines'],
          ['Payment Posting', 'Recording payments, adjustments & patient balances', 'Reconciled batches & variance flags', 'Arithmetic accuracy, EOB/ERA reading'],
          ['AR Follow-Up / Calling', 'Investigating unpaid or delayed claims', 'Documented status & next actions', 'Communication, persistence, notes'],
          ['Denial Management', 'Root-cause classification, corrections & appeals', 'Resolved denials & trend feedback', 'Analytical triage, writing'],
          ['Quality Assurance (QA)', 'Auditing sample work & coaching accuracy', 'QA checklists & error-trend logs', 'Objectivity, coaching, standards'],
          ['RCM Analyst', 'KPI tracking, segmentation & bottleneck analysis', 'Verified dashboards & findings', 'Spreadsheets, definitions, RCA'],
        ],
        footnote: 'Exact titles and duties vary by employer, healthcare setting, and country.',
      },
    ],
    diagrams: [
      {
        id: 'diag-168-career-path',
        kind: 'global-rcm-career-pathway',
        title: 'Global RCM Career Pathway (Illustrative Progression)',
        description: 'Shows progression across Entry-Level, Operations Specialist, QA/Coding/Analyst, and Leadership/Advisory stages.',
        caption: 'Illustrative pathway only — actual progression depends on employer, jurisdiction, ethics, and verified experience.',
        accessibleSummary: 'Four connected stages progress left to right: Stage 1 Entry-Level (Patient Access, Posting), Stage 2 Operations Specialist (Claims, AR, Denials), Stage 3 QA, Coding & Analyst (Audits, KPIs, Coding), and Stage 4 Leadership & Advisory (Manager, Director, Consult).',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-rcm-career-pathway', 'term-ar-caller', 'term-rcm-analyst'],
    terminologyHighlights: [
      { abbr: 'Pathway', term: 'RCM Career Pathway', glossaryId: 'term-rcm-career-pathway', note: 'Structured progression across access, billing, coding, QA, analytics, and leadership.' },
    ],
    relatedLessons: ['ule-169', 'ule-170', 'ule-173', 'ule-175'],
    assessmentReferences: ['asmt-15-international-career-leadership'],
    flashcards: [
      { id: 'fc-168-1', front: 'How does medical coding differ from medical billing?', back: 'Coding translates documented clinical care into authorized classification codes; billing submits claims, posts payments, follows up unpaid balances, and resolves denials.', category: 'Roles' },
      { id: 'fc-168-2', front: 'What does an RCM Analyst primarily produce?', back: 'Verified KPI reports, segmented denial/AR trends, and evidence-based root-cause analyses.', category: 'Roles' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-168-1',
        prompt: 'Which role focuses primarily on reconciling posted payments, contractual adjustments, and deposit variances?',
        options: [
          'Payment Posting Specialist',
          'Surgical Scrub Technician',
          'Hospital Facility Architect',
          'Marketing Copywriter',
        ],
        correctIndex: 0,
        explanation: 'Payment posting records payments, adjustments, and patient responsibility while flagging deposit or line-item variances.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_CAREER],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Educational career overview; no salary claims, employment forecasts, or placement guarantees.',
    governance: GOV_BATCH11_MD36,
  },

  // 10. ule-169
  {
    lessonId: 'ule-169',
    slug: 'entry-level-rcm-roles-responsibilities',
    title: 'Entry-Level RCM Roles and Professional Responsibilities',
    summary:
      'Breaks down realistic day-to-day duties, quality expectations, confidentiality habits, and common beginner mistakes across Patient Access, Charge Entry, Payment Posting, Claim Rejection, and AR Follow-Up entry-level roles.',
    lessonType: 'professional-skill',
    taxonomy: {
      domainId: 'md-36',
      domainSlug: 'medical-billing-careers-job-readiness',
      domainTitle: 'Medical Billing Careers, Professional Communication and Job Readiness',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-36-a',
      topicId: 'top-36-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 15,
    oneLineDefinition:
      'Entry-level RCM roles build foundational operational habits—accurate data verification, respectful communication, careful reconciliation, clean documentation, and strict confidentiality—that power every downstream team.',
    learningObjectives: [
      'Describe daily tasks inside typical entry-level billing and patient access positions.',
      'Explain why accuracy in small routine steps prevents expensive downstream rework.',
      'Apply professional escalation habits whenever encountering unclear clinical or policy questions.',
    ],
    whatYouShouldStudyFirst: 'Review RCM Career Pathways (ule-168).',
    whatComesNext: 'Continue to Essential Technical Skills and Healthcare Terminology (ule-170).',
    prerequisites: ['ule-168'],
    previousLessonId: 'ule-168',
    nextLessonId: 'ule-170',
    explanations: {
      simple: {
        heading: 'Small Accurate Steps Make the Whole Billing Day Easier',
        body: 'New team members often verify patient details, enter visit info, check simple errors, post payments, or check claim status. Doing those basics carefully prevents big headaches later.',
        analogy: 'Checking spelling on an envelope before mailing a package saves days of lost delivery.',
      },
      beginner: {
        heading: 'Four Common Entry-Level Starting Points',
        body: 'Beginners frequently start in (1) Patient Registration / Eligibility Verification, (2) Charge Entry / Front-End Claim Editing, (3) Payment Posting, or (4) Junior AR / Claim Status Follow-Up.',
        keyPoints: [
          'Double-check names, dates of birth, IDs, and coverage dates every time.',
          'Never guess when documentation or payer guidance is ambiguous—ask a lead.',
          'Log factual, concise notes so the next teammate understands the exact status.',
        ],
      },
      intermediate: {
        heading: 'Balancing Accuracy, Speed & Documentation',
        body: 'New hires sometimes feel pressured to rush volume. Sustainable performance prioritizes accuracy first, builds consistent checklists, learns keyboard/system navigation, and steadily improves speed without introducing defects.',
        keyPoints: [
          'Re-read posted numbers and dates before clicking save.',
          'Track recurring blockers to share during team huddles.',
          'Protect sensitive data even in fast-paced daily queues.',
        ],
      },
      professional: {
        heading: 'Demonstrating Reliability & Escalation Judgment',
        body: 'Supervisors value entry-level professionals who distinguish solvable routine items from issues requiring clinical, coding, compliance, or payer-contract escalation—and who escalate with concise facts attached.',
        operationalFocus: [
          'State what was checked, what conflicted, and what decision is needed when escalating.',
          'Acknowledge mistakes promptly so teams can correct errors before timely limits expire.',
          'Follow authorized SOPs strictly instead of copying informal shortcuts.',
        ],
      },
      expert: {
        heading: 'Onboarding Design for High-Reliability Entry Roles',
        body: 'Organizations reduce early-tenure defects by pairing structured shadowing, sandbox fictional-data drills, graduated QA sampling, and clear escalation matrices before assigning live production queues.',
        strategicConsiderations: [
          'Measure accuracy and handoff quality alongside throughput during onboarding.',
          'Encourage psychological safety so new hires surface unclear rules immediately.',
          'Keep entry-level SOPs updated with current jurisdiction-specific checklists.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-169-1',
        title: 'Day-in-the-Life Comparison',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-169-entry' },
        ],
      },
      {
        id: 'sec-169-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Entry-level accuracy in registration, charge entry, posting, and status notes prevents major downstream denials.',
              'Accuracy comes before speed—build checklist habits first.',
              'Escalate unclear documentation, privacy concerns, or policy conflicts with clear facts instead of guessing.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-ar-caller', 'term-rcm-career-pathway', 'term-professional-ethics'] },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-169-entry',
        caption: 'Typical Entry-Level RCM Roles & Core Responsibilities',
        headers: ['Role', 'Daily Tasks', 'Quality Check', 'When to Escalate'],
        rows: [
          ['Patient Access / Eligibility', 'Verify demographics, ID & active coverage', 'Zero spelling/ID/date mismatches', 'Inactive coverage, possible work/auto injury'],
          ['Charge Entry Specialist', 'Enter verified charges from approved source docs', 'Unit, date & provider match', 'Missing signature, ambiguous service note'],
          ['Payment Posting Clerk', 'Post remittances, adjustments & patient share', 'Deposit total balances to penny', 'Unexplained variance or recoupment'],
          ['Junior AR Follow-Up', 'Check portals & routine claim status', 'Ref ID, date & next step logged', 'Complex denial, urgent deadline, appeal'],
        ],
        footnote: 'Exact duties depend on organization size, country, and electronic systems.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-ar-caller', 'term-rcm-career-pathway', 'term-professional-ethics'],
    terminologyHighlights: [
      { abbr: 'AR', term: 'AR Caller', glossaryId: 'term-ar-caller', note: 'Follows up unpaid/delayed claims via portals and respectful calls.' },
    ],
    relatedLessons: ['ule-168', 'ule-170', 'ule-172'],
    assessmentReferences: ['asmt-15-international-career-leadership'],
    flashcards: [
      { id: 'fc-169-1', front: 'Should a new RCM hire prioritize raw speed over accuracy?', back: 'No—accuracy first prevents costly rework, rejections, and denials; speed develops naturally with checklist mastery.', category: 'Habits' },
      { id: 'fc-169-2', front: 'What should be included when escalating a confusing claim?', back: 'What was already checked, the exact conflicting detail or error, supporting record IDs, and the specific question needing review.', category: 'Communication' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-169-1',
        prompt: 'An entry-level charge entry clerk notices a visit lacks a finalized signed provider note. What is the correct action?',
        options: [
          'Hold the charge and escalate through the authorized documentation review channel rather than guessing or submitting anyway',
          'Make up the missing clinical detail and submit immediately',
          'Delete the appointment permanently without telling anyone',
          'Ask a friend outside the company what to enter',
        ],
        correctIndex: 0,
        explanation: 'Never guess or invent clinical facts; hold incomplete items and escalate via authorized workflows.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_CAREER],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Educational role overview; exact job requirements vary by employer and jurisdiction.',
    governance: GOV_BATCH11_MD36,
  },

  // 11. ule-170
  {
    lessonId: 'ule-170',
    slug: 'essential-technical-skills-healthcare-terminology',
    title: 'Essential Technical Skills and Healthcare Terminology',
    summary:
      'Outlines the practical software, spreadsheet, typing, workflow navigation, data-literacy, and healthcare terminology competencies valued across modern medical billing, coding, and RCM roles.',
    lessonType: 'professional-skill',
    taxonomy: {
      domainId: 'md-36',
      domainSlug: 'medical-billing-careers-job-readiness',
      domainTitle: 'Medical Billing Careers, Professional Communication and Job Readiness',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-36-a',
      topicId: 'top-36-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 15,
    oneLineDefinition:
      'Technical readiness in RCM blends fluent healthcare terminology, confident use of EHR/PM/portal interfaces, accurate spreadsheet skills, and disciplined cybersecurity/data-handling habits.',
    learningObjectives: [
      'Identify foundational computer, spreadsheet, and EHR/PM navigation skills used daily in RCM.',
      'Explain why basic medical terminology and abbreviation safety prevent costly billing errors.',
      'Practice safe digital habits (strong auth, locked screens, zero personal-cloud PHI storage).',
    ],
    whatYouShouldStudyFirst: 'Review Entry-Level RCM Roles (ule-169).',
    whatComesNext: 'Continue to Professional Communication, Email Writing and Documentation (ule-171).',
    prerequisites: ['ule-169'],
    previousLessonId: 'ule-169',
    nextLessonId: 'ule-171',
    explanations: {
      simple: {
        heading: 'Tools and Words Every Billing Helper Needs',
        body: 'Working in RCM means being comfortable with computers, simple spreadsheets, clinic software, medical terms, and keeping passwords safe—so you can read records accurately and finish work smoothly.',
        analogy: 'Like a carpenter learning how to safely hold a tape measure and saw before building furniture.',
      },
      beginner: {
        heading: 'Four Core Technical Skill Pillars',
        body: 'Build steady comfort in: (1) Office tools & spreadsheets (sorting, filtering, basic sums/checks), (2) Practice Management / EHR concepts (patient chart, encounter, ledger, workqueue), (3) Healthcare & payer terminology, and (4) Everyday privacy/security hygiene.',
        keyPoints: [
          'Spreadsheet hygiene prevents formula errors and accidental duplicate rows.',
          'Always verify ambiguous abbreviations rather than guessing.',
          'Lock screens whenever stepping away; never email sensitive files to personal accounts.',
        ],
      },
      intermediate: {
        heading: 'Working Across Connected Platforms',
        body: 'Modern specialists often cross-reference a PM ledger, clearinghouse rejection view, payer web portal, and shared tracking workbook simultaneously—requiring disciplined window organization and exact patient/claim ID matching to avoid cross-patient mistakes.',
        keyPoints: [
          'Verify two identifiers whenever switching between tabs or patient records.',
          'Use pivot tables or filter views cleanly to segment aging or denial spreadsheets.',
          'Spot common phishing messages targeting billing logins and escalate promptly.',
        ],
      },
      professional: {
        heading: 'From Tool User to Problem-Solving Power User',
        body: 'Experienced specialists document reusable SOPs, validate exported CSV totals against system control sums, interpret simple audit logs, and test report filters before presenting summaries to managers.',
        operationalFocus: [
          'Reconcile row counts and dollar sums after every spreadsheet export.',
          'Separate working notes from official legal medical-record entries.',
          'Respect role-based access rules—never share login credentials.',
        ],
      },
      expert: {
        heading: 'Building Future-Ready Technical Fluency',
        body: 'As rule engines, EDI monitoring, interoperability APIs, and AI-assisted drafting expand, leaders value staff who understand *data lineage*—where fields originate, how edits fire, and how to validate automated outputs critically.',
        strategicConsiderations: [
          'Balance tool training with underlying process comprehension so staff catch system bugs.',
          'Avoid training teams solely on button clicks of one vendor interface.',
          'Reinforce security awareness continually alongside productivity coaching.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-170-1',
        title: 'Technical Readiness Checklist',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-170-skills' },
        ],
      },
      {
        id: 'sec-170-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Spreadsheet accuracy, PM/EHR navigation, terminology fluency, and security hygiene form the universal RCM toolkit.',
              'Always verify two identifiers when moving across browser tabs or patient charts.',
              'Never share passwords, disable locks, or place real patient data in personal tools or public AI apps.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-rcm-analyst', 'term-professional-ethics', 'term-remote-rcm-team'] },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-170-skills',
        caption: 'Core Technical Skills Matrix for RCM Readiness',
        headers: ['Skill Area', 'Starter Level', 'Growing / Specialist Level'],
        rows: [
          ['Spreadsheets', 'Sort, filter, SUM/COUNT, clean formatting', 'Pivot summaries, lookups, control-total checks'],
          ['RCM Software', 'Navigate charts, ledgers & workqueues', 'Trace interface rejects, batch reports & audit logs'],
          ['Terminology', 'Common prefixes/roots, core RCM acronyms', 'Abbreviation safety & cross-jurisdiction distinctions'],
          ['Cyber/Privacy Hygiene', 'MFA, locked screens, phishing caution', 'Incident escalation & least-privilege stewardship'],
        ],
        footnote: 'Exact software brands vary by employer; conceptual skills transfer universally.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-rcm-analyst', 'term-professional-ethics', 'term-remote-rcm-team'],
    terminologyHighlights: [
      { abbr: 'Analyst', term: 'RCM Analyst', glossaryId: 'term-rcm-analyst', note: 'Applies data checks and trend analysis to improve operations.' },
    ],
    relatedLessons: ['ule-168', 'ule-169', 'ule-171', 'ule-174'],
    assessmentReferences: ['asmt-15-international-career-leadership'],
    flashcards: [
      { id: 'fc-170-1', front: 'Why verify two patient identifiers when toggling between portals and EHR tabs?', back: 'To prevent accidentally logging notes, charges, or payments on the wrong patient record.', category: 'Safety' },
      { id: 'fc-170-2', front: 'What is the safest habit after exporting a spreadsheet report from a PM system?', back: 'Reconcile exported row counts and dollar totals against the source system summary before analyzing.', category: 'Data QA' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-170-1',
        prompt: 'Which digital habit protects patient confidentiality when working in RCM software?',
        options: [
          'Using unique login credentials with MFA, locking your screen when stepping away, and keeping data strictly inside authorized systems',
          'Sharing one team password over chat to save time',
          'Pasting real patient charts into unapproved public websites',
          'Saving unencrypted claim lists onto a personal USB drive',
        ],
        correctIndex: 0,
        explanation: 'Individual credentials, screen locking, and authorized storage protect privacy and audit accountability.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_CAREER],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Educational skill framework; specific software tools vary by employer.',
    governance: GOV_BATCH11_MD36,
  },

  // 12. ule-171
  {
    lessonId: 'ule-171',
    slug: 'professional-communication-email-writing-documentation',
    title: 'Professional Communication, Email Writing and Documentation',
    summary:
      'Teaches clear, respectful, privacy-safe written communication for internal handoffs, supervisor escalations, clinic queries, and professional emails—using practical fictional before-and-after examples.',
    lessonType: 'professional-skill',
    taxonomy: {
      domainId: 'md-36',
      domainSlug: 'medical-billing-careers-job-readiness',
      domainTitle: 'Medical Billing Careers, Professional Communication and Job Readiness',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-36-a',
      topicId: 'top-36-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 15,
    oneLineDefinition:
      'Professional RCM communication is concise, factual, neutral, polite, privacy-safe, and action-oriented—enabling readers to understand the issue and next step on the very first read.',
    learningObjectives: [
      'Structure clear workplace emails with specific subjects, facts, and requested actions.',
      'Write neutral, non-leading documentation and handoff notes free of blame or guesswork.',
      'Minimize sensitive personal details in internal messages and emails.',
    ],
    whatYouShouldStudyFirst: 'Review Essential Technical Skills (ule-170).',
    whatComesNext: 'Continue to Payer Calling, AR Follow-Up and Professional Call Etiquette (ule-172).',
    prerequisites: ['ule-170'],
    previousLessonId: 'ule-170',
    nextLessonId: 'ule-172',
    explanations: {
      simple: {
        heading: 'Write So Any Teammate Can Help Right Away',
        body: 'Good work messages tell the reader three things quickly: what is happening, what you already checked, and what you need next—in a calm, kind tone without sharing private info that does not need to be there.',
        analogy: 'Like a clear sticky note on a folder: short, neat, and easy to act on.',
      },
      beginner: {
        heading: 'The 4-Part Clear Work Email',
        body: 'Start with a clear subject line (no sensitive patient names in plain subjects), state the one-sentence purpose, give brief checked facts in bullets, and close with a specific action request plus target date if applicable.',
        keyPoints: [
          'Avoid ALL CAPS, sarcasm, blame, or emotional phrasing.',
          'Use authorized internal ticket/account IDs instead of unnecessary personal details.',
          'Proofread names, dates, amounts, and attachments before sending.',
        ],
      },
      intermediate: {
        heading: 'Factual, Non-Leading Documentation Notes',
        body: 'Whether logging a claim note or sending a clinical clarification request, stick strictly to observed facts, dates, reference numbers, and neutral phrasing. Never tell a clinician *which* diagnosis to pick or record opinions about a patient.',
        keyPoints: [
          'Record what actually happened—not assumptions about intent.',
          'End every handoff note with: Owner + Next Action + Follow-Up Date.',
          'Keep email threads single-topic to prevent lost requests.',
        ],
      },
      professional: {
        heading: 'Cross-Cultural & Asynchronous Written Clarity',
        body: 'On global remote teams, avoid region-specific slang, ambiguous numeric dates (use YYYY-MM-DD or month names like "12 Jan 2027" to prevent MM/DD vs. DD/MM confusion!), and vague urgency labels.',
        operationalFocus: [
          'Write explicit dates (e.g., "12 Jan 2027") across international teams.',
          'Summarize decisions concisely after live meetings so asynchronous teammates stay aligned.',
          'Protect confidentiality by using approved encrypted channels for sensitive attachments.',
        ],
      },
      expert: {
        heading: 'Communication Standards as an Audit & Culture Asset',
        body: 'In regulated healthcare organizations, emails and ledger notes frequently become audit evidence. Leaders establish tone guidelines, minimum-necessary messaging norms, and standardized templates for high-risk escalations.',
        strategicConsiderations: [
          'Train staff that every written record may later be reviewed by auditors, clients, or regulators.',
          'Provide pre-approved neutral templates for clinic clarification and escalation emails.',
          'Audit handoff-note quality periodically to eliminate "ping-pong" rework across shifts.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-171-1',
        title: 'Fictional Email Before & After',
        blocks: [
          { type: 'worked-example', exampleId: 'ex-171-email' },
        ],
      },
      {
        id: 'sec-171-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Clear emails include a privacy-safe subject, concise purpose, checked facts, and a specific next action.',
              'Use explicit date formats (e.g., "12 Jan 2027") on international teams to prevent MM/DD vs. DD/MM errors.',
              'Keep every ledger note factual, respectful, neutral, and free of blame or unnecessary sensitive identifiers.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-call-etiquette', 'term-payer-communication', 'term-professional-ethics'] },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-171-email',
        title: 'Internal Escalation Email (Fictional Case)',
        scenarioLabel: 'Before vs. After (Fictional ID Only)',
        context: 'An AR specialist needs supervisor guidance on a held fictional claim (Ref #FICT-8842).',
        steps: [
          { label: 'Weak Example (Avoid)', detail: 'Subject: URGENT!! fix this now — "Clinic messed up again and didn’t send info for John Doe, pls fix ASAP."' },
          { label: 'Strong Example (Use)', detail: 'Subject: Review Requested — Held Claim Ref #FICT-8842 (Missing Prior Approval Doc) · "Hello [Name], I checked the portal and folder for Ref #FICT-8842 (date of service: 14 Nov 2026) and could not locate the approved pre-service document. Could you please confirm whether the approval is stored under another department queue by 16 Nov 2026? Thank you."' },
        ],
        outcome: 'Removes patient name from subject, eliminates blame, states checked steps, avoids ambiguous date format, and asks a concrete question.',
        educationalNote: 'Fictional reference ID and scenario used strictly for communication training.',
      },
    ],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-call-etiquette', 'term-payer-communication', 'term-professional-ethics'],
    terminologyHighlights: [
      { abbr: 'Etiquette', term: 'Professional Payer Call Etiquette', glossaryId: 'term-call-etiquette', note: 'Respectful, accurate, privacy-safe communication standards.' },
    ],
    relatedLessons: ['ule-170', 'ule-172', 'ule-174'],
    assessmentReferences: ['asmt-15-international-career-leadership'],
    flashcards: [
      { id: 'fc-171-1', front: 'Why write "12 Jan 2027" instead of "01/12/2027" on an international RCM team?', back: 'Numeric dates swap month and day across countries (Jan 12 vs. Dec 1), creating billing and deadline errors.', category: 'Global Comm' },
      { id: 'fc-171-2', front: 'Should patient names go in plain email subject lines?', back: 'No—use minimum-necessary internal reference IDs inside authorized encrypted channels.', category: 'Privacy' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-171-1',
        prompt: 'Which email habit best supports clear, privacy-safe escalation inside a global RCM team?',
        options: [
          'Using a non-PHI reference ID in the subject, listing steps already checked, using explicit month names, and stating the exact action needed',
          'Putting patient names and ALL CAPS complaints in the subject line',
          'Sending numeric dates like 04/07/26 with zero context',
          'Blaming another department without checking available records first',
        ],
        correctIndex: 0,
        explanation: 'Privacy-safe subjects, verified facts, unambiguous dates, and polite action requests resolve issues faster and safer.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_CAREER],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Fictional communication example for educational training only.',
    governance: GOV_BATCH11_MD36,
  },

  // 13. ule-172
  {
    lessonId: 'ule-172',
    slug: 'payer-calling-ar-followup-call-etiquette',
    title: 'Payer Calling, AR Follow-Up and Professional Call Etiquette',
    summary:
      'Provides a complete practical playbook for preparing before payer calls, checking portals first, speaking politely and effectively, handling difficult conversations calmly, confirming reference IDs, and recording actionable follow-up notes.',
    lessonType: 'professional-skill',
    taxonomy: {
      domainId: 'md-36',
      domainSlug: 'medical-billing-careers-job-readiness',
      domainTitle: 'Medical Billing Careers, Professional Communication and Job Readiness',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-36-a',
      topicId: 'top-36-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Effective AR calling combines thorough pre-call preparation, portal-first checks, polite active listening, calm verification read-backs, and complete factual documentation of outcomes and call reference numbers.',
    learningObjectives: [
      'Execute a structured pre-call checklist before dialing any payer or insurer.',
      'Apply polite, clear, privacy-safe call etiquette and read-back verification techniques.',
      'Document complete call outcomes with reference ID, representative name, action taken, and follow-up date.',
    ],
    whatYouShouldStudyFirst: 'Review Professional Communication and Email Writing (ule-171).',
    whatComesNext: 'Continue to Resume Building, Portfolio Development and Interview Preparation (ule-173).',
    prerequisites: ['ule-171'],
    previousLessonId: 'ule-171',
    nextLessonId: 'ule-173',
    explanations: {
      simple: {
        heading: 'Be Ready, Be Polite, Write Everything Down',
        body: 'Before calling an insurance company about an unpaid claim, check the online portal and have all claim details ready. During the call, speak calmly and kindly, confirm every answer twice, and save the call reference number before hanging up.',
        analogy: 'Like bringing your receipt and order number before calling customer support—it saves everyone time and frustration.',
      },
      beginner: {
        heading: 'Pre-Call Preparation Checklist',
        body: 'Gather provider identifier, facility name/address, payer/policy info, patient identifiers required for verification, date of service, billed total, prior claim history, and the exact question you want answered—after confirming the online portal lacks the detail.',
        keyPoints: [
          'Check electronic portals or remittance advice first when available.',
          'State your role and purpose clearly at the start of the call.',
          'Always ask for the representative’s name/ID and the official call reference number.',
        ],
      },
      intermediate: {
        heading: 'Probing Beyond Vague Status Answers',
        body: 'If a representative says "still processing" or "denied," politely ask clarifying follow-ups: the exact processing/receipt date, standard review window, specific reason description, required supporting documents, approved submission channel, and applicable deadline to verify.',
        keyPoints: [
          'Use read-back verification for addresses, fax numbers, portals, dollar amounts, and reference IDs.',
          'Stay calm and respectful if a representative cannot share details—ask how to submit an authorized request.',
          'Never argue aggressively or make up missing clinical facts on the phone.',
        ],
      },
      professional: {
        heading: 'Call Quality as an Enterprise Revenue Safeguard',
        body: 'Incomplete AR call notes force repeat calls 30 days later—wasting staff capacity and risking timely filing or appeal windows. Consistent note templates protect institutional memory across team shifts and QA audits.',
        operationalFocus: [
          'Log: Date | Rep Name/ID | Call Ref # | Claim Status | Exact Reason | Action Taken | Next Follow-Up Date.',
          'Escalate systemic payer delays or repeated mis-processing patterns with batched factual examples.',
          'Verify caller identity authorization rules strictly before disclosing account details.',
        ],
      },
      expert: {
        heading: 'Balancing Human Calling With Digital Channels',
        body: 'Mature AR organizations reserve live calls for exceptions, complex denials, and relationship escalation—routing routine status checks to portals or automated status inquiries where accurate and authorized.',
        strategicConsiderations: [
          'Audit a sample of call notes monthly for completeness, politeness, and actionable next steps.',
          'Coach representatives on active listening and de-escalation rather than rigid robotic scripts.',
          'Never incentivize call-count volume at the expense of genuine first-call resolution.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-172-1',
        title: 'Four-Phase AR Call Structure',
        blocks: [
          { type: 'worked-example', exampleId: 'ex-172-call' },
        ],
      },
      {
        id: 'sec-172-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Check portals first, gather exact claim details, and write down the specific question before dialing.',
              'Speak respectfully, ask clarifying questions politely, and read back key numbers and addresses.',
              'Every finished call requires a rep name/ID, call reference number, factual summary, action taken, and next follow-up date.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-ar-caller', 'term-call-etiquette', 'term-payer-communication'] },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-172-call',
        title: 'Fictional Unpaid Claim Status Call',
        scenarioLabel: 'Illustrative Call Walkthrough (Fictional)',
        context: 'AR specialist calls fictional Harbor Health Plan regarding Claim #FICT-3019 unpaid past expected processing.',
        steps: [
          { label: '1. Opening & Verification', detail: 'Greet politely, provide authorized provider/caller verification details, and state the single claim you are checking.' },
          { label: '2. Clarifying Question', detail: 'Ask for exact receipt date, processing status, specific pending/denial reason, approved submission method, and deadline to verify.' },
          { label: '3. Read-Back & Reference ID', detail: 'Confirm any portal/mailing instructions by repeating them back; request representative name/ID and call reference number.' },
          { label: '4. Factual Note', detail: 'Record date, rep name, call ref #, status summary, exact next step (e.g., send requested doc via portal), and concrete follow-up date.' },
        ],
        outcome: 'Single productive call yielding complete audit-ready documentation with zero repeated follow-up ambiguity.',
        educationalNote: 'Fictional payer and claim ID used strictly for training etiquette.',
      },
    ],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-ar-caller', 'term-call-etiquette', 'term-payer-communication'],
    terminologyHighlights: [
      { abbr: 'Call Log', term: 'Professional Payer Call Etiquette', glossaryId: 'term-call-etiquette', note: 'Structured, respectful, well-documented phone follow-up.' },
    ],
    relatedLessons: ['ule-169', 'ule-171', 'ule-174'],
    assessmentReferences: ['asmt-15-international-career-leadership'],
    flashcards: [
      { id: 'fc-172-1', front: 'What should you check *before* picking up the phone to call a payer?', back: 'Check available electronic payer portals and remittance history first, and prepare all claim identifiers and your exact question.', category: 'AR Calling' },
      { id: 'fc-172-2', front: 'Which 3 items must always appear at the end of an AR call note?', back: 'Representative name/ID + Call Reference #, specific action taken/required, and concrete next follow-up date.', category: 'Documentation' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-172-1',
        prompt: 'A payer representative gives a verbal claim reference number and portal upload path. What is the best practice before ending the call?',
        options: [
          'Read both back clearly to verify accuracy, thank the representative, and log them with the action and next follow-up date',
          'Hang up quickly and rely on memory later in the week',
          'Skip logging the representative’s name because it is not important',
          'Record angry comments about the wait time in the official ledger',
        ],
        correctIndex: 0,
        explanation: 'Read-back verification and complete factual logging prevent rework and preserve auditability.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_CAREER],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Fictional scenario; specific verification rules vary by payer and jurisdiction.',
    governance: GOV_BATCH11_MD36,
  },

  // 14. ule-173
  {
    lessonId: 'ule-173',
    slug: 'resume-building-portfolio-interview-preparation',
    title: 'Resume Building, Portfolio Development and Interview Preparation',
    summary:
      'Guides learners in crafting honest, role-focused resumes, building strictly fictional RCM practice portfolios (zero PHI!), representing educational courses truthfully, and answering scenario-based interview questions.',
    lessonType: 'professional-skill',
    taxonomy: {
      domainId: 'md-36',
      domainSlug: 'medical-billing-careers-job-readiness',
      domainTitle: 'Medical Billing Careers, Professional Communication and Job Readiness',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-36-a',
      topicId: 'top-36-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Honest RCM job readiness showcases real skills, accurate credential labels, strictly fictional/sanitized portfolio samples, and structured interview stories—never exaggerated claims or real patient data.',
    learningObjectives: [
      'Structure an honest, readable RCM resume separating education/course completion from external certifications.',
      'Assemble a privacy-safe portfolio using strictly fictional or publicly permitted training exercises.',
      'Respond to behavioral and workflow interview questions using concise Situation–Action–Result logic.',
    ],
    whatYouShouldStudyFirst: 'Review Payer Calling and AR Follow-Up (ule-172).',
    whatComesNext: 'Continue to Remote RCM Careers, International Teams and Workplace Ethics (ule-174).',
    prerequisites: ['ule-168', 'ule-171'],
    previousLessonId: 'ule-172',
    nextLessonId: 'ule-174',
    explanations: {
      simple: {
        heading: 'Show What You Actually Know — Honestly and Safely',
        body: 'A great resume is neat, truthful, and easy to skim. A practice portfolio uses fake clinics and fake numbers—never real patient info! In interviews, share calm examples of how you solve problems step by step.',
        analogy: 'Like bringing clean sample sketches to an art interview—never someone else’s private photo album.',
      },
      beginner: {
        heading: 'Three Resume Essentials for RCM Roles',
        body: 'Highlight (1) clear target role summary, (2) concrete operational/technical skills (only tools you genuinely know), and (3) separate headings for "Education & Courses Completed" versus "Official Accredited Certifications" (only if genuinely held).',
        keyPoints: [
          'Never invent work experience, employer names, or certification credentials.',
          'Keep formatting clean, typo-free, and easy to read on screen and print.',
          'Check spelling of acronyms (RCM, EOB, ERA, AR, QA) carefully.',
        ],
      },
      intermediate: {
        heading: 'Building a Zero-PHI Fictional Portfolio',
        body: 'Strong starter portfolio items include a fictional workflow map, an illustrative denial root-cause table, a sanitized AR call note template, or a concise KPI definition sheet—explicitly labeled "Fictional Training Sample."',
        keyPoints: [
          'NEVER upload screenshots of live EHRs, employer spreadsheets, payer contracts, or real claims.',
          'Include a brief note explaining what problem each fictional sample demonstrates.',
          'Verify permissions before sharing any school or former-employer project.',
        ],
      },
      professional: {
        heading: 'Mastering Scenario-Based RCM Interviews',
        body: 'Interviewers routinely test judgment: "What do you check before calling a payer?", "How do you handle a discrepancy?", "What would you do if asked to alter a date?" Answer concisely using Situation → Task → Action → Result (STAR), highlighting ethics and escalation.',
        operationalFocus: [
          'If you do not know a specific country rule or code, state honestly how you would verify it officially.',
          'Prepare 2–3 truthful examples demonstrating accuracy, teamwork, or confidentiality.',
          'Ask thoughtful questions about training, QA processes, and team escalation norms.',
        ],
      },
      expert: {
        heading: 'Ethical Representation & Hiring Integrity',
        body: 'Hiring leaders look past memorized buzzwords toward reliability, coachability, ethical backbone, and verifiable workflow reasoning. Honest representation protects both candidate reputation and employer compliance trust.',
        strategicConsiderations: [
          'Align resume claims precisely with what you can demonstrate live during a skills check.',
          'Never list unverified online certificates as accredited national board credentials.',
          'Treat confidentiality discipline during job applications as a visible preview of workplace integrity.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-173-1',
        title: 'Resume & Portfolio Do / Do-Not Guide',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-173-guide' },
        ],
      },
      {
        id: 'sec-173-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'List Global RCM Academy courses strictly under "Education / Training Completed"—never as accredited external certifications.',
              'Use ONLY fictional or explicitly permitted sanitized work inside any portfolio.',
              'In interviews, admit when a rule must be verified rather than guessing or inventing facts.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-work-portfolio', 'term-course-completion-vs-certification', 'term-professional-ethics'] },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-173-guide',
        caption: 'Resume, Portfolio & Interview Integrity Checklist',
        headers: ['Area', 'Strong Practice (Do)', 'Red Flag (Avoid)'],
        rows: [
          ['Credentials', 'Separate academy courses from independent certifications', 'Implying unheld accreditation or licenses'],
          ['Portfolio', 'Label fictional training samples explicitly; zero PHI', 'Uploading real EHR screenshots or patient data'],
          ['Experience', 'Describe real tasks & verified skills truthfully', 'Fabricating titles, dates, or KPI outcomes'],
          ['Interviews', 'Use calm STAR examples; say how you verify unknown rules', 'Guessing legal/code answers or blaming others'],
        ],
        footnote: 'Ethical representation applies across all employers and countries.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-work-portfolio', 'term-course-completion-vs-certification', 'term-professional-ethics'],
    terminologyHighlights: [
      { abbr: 'Portfolio', term: 'Professional RCM Portfolio', glossaryId: 'term-work-portfolio', note: 'Curated, strictly fictional training samples showing applied skills.' },
    ],
    relatedLessons: ['ule-168', 'ule-172', 'ule-175'],
    assessmentReferences: ['asmt-15-international-career-leadership'],
    flashcards: [
      { id: 'fc-173-1', front: 'Is real patient data ever allowed inside a job-search portfolio?', back: 'Never—use strictly fictional clinics, names, and invented claim IDs labeled as training samples.', category: 'Privacy' },
      { id: 'fc-173-2', front: 'How should you list a Global RCM Academy completion certificate on a resume?', back: 'Accurately under "Education / Training Completed," never as an accredited external board certification.', category: 'Ethics' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-173-1',
        prompt: 'During an interview you are asked about a payer policy rule you have not memorized. What is the strongest professional answer?',
        options: [
          'Explain honestly that you would verify the active payer policy or official portal before taking action rather than guessing',
          'Invent a plausible-sounding deadline or rule confidently',
          'Say verification is unnecessary in billing',
          'Change the topic immediately without answering',
        ],
        correctIndex: 0,
        explanation: 'Verifying rules against official sources prevents costly errors and shows real compliance judgment.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_CAREER],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Educational career preparation guide; does not guarantee interviews or employment.',
    governance: GOV_BATCH11_MD36,
  },

  // 15. ule-174
  {
    lessonId: 'ule-174',
    slug: 'remote-rcm-careers-international-teams-ethics',
    title: 'Remote RCM Careers, International Teams and Workplace Ethics',
    summary:
      'Covers practical remote-work discipline, time-zone handoffs, cross-cultural collaboration, endpoint security, confidentiality, honest time/activity reporting, and workplace ethics for distributed global RCM teams.',
    lessonType: 'professional-skill',
    taxonomy: {
      domainId: 'md-36',
      domainSlug: 'medical-billing-careers-job-readiness',
      domainTitle: 'Medical Billing Careers, Professional Communication and Job Readiness',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-36-a',
      topicId: 'top-36-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Remote and international RCM work succeeds when teams combine secure workspaces, crystal-clear asynchronous handoffs, cultural respect, strict data confidentiality, and unwavering ethical integrity.',
    learningObjectives: [
      'Apply core physical and digital security expectations for remote healthcare administration workspaces.',
      'Manage time-zone differences and asynchronous handoffs cleanly across international teams.',
      'Recognize workplace ethics obligations covering confidentiality, honest productivity reporting, and zero data leakage.',
    ],
    whatYouShouldStudyFirst: 'Review Resume Building and Interview Preparation (ule-173).',
    whatComesNext: 'Continue to Continuing Education, Professional Certifications and Career Development (ule-175).',
    prerequisites: ['ule-171', 'ule-165'],
    previousLessonId: 'ule-173',
    nextLessonId: 'ule-175',
    explanations: {
      simple: {
        heading: 'Trust and Privacy Matter Even More When Working From Home',
        body: 'Remote billing teammates often work from different cities or countries. Keeping screens private, locking computers, leaving clear notes before signing off, and being honest about completed work builds lasting trust.',
        analogy: 'Like locking the clinic filing cabinet before leaving for the night—even when your desk is at home.',
      },
      beginner: {
        heading: 'Core Remote RCM Habits',
        body: 'Use only employer-approved devices and secure VPN/networks, keep sensitive screens out of family/public view, avoid printing patient records at home, communicate status clearly when online/away, and leave tidy handoff notes across time zones.',
        keyPoints: [
          'Never work on live sensitive healthcare records over open public café Wi-Fi.',
          'Never photograph work screens with a personal phone to "ask a question."',
          'Report security incidents or lost devices immediately—never hide them.',
        ],
      },
      intermediate: {
        heading: 'Effective Cross-Cultural Collaboration',
        body: 'Global teams bring diverse communication styles, holidays, and accents. Practice patience, confirm key instructions in writing, avoid idioms/slang, respect scheduled shift boundaries, and value clarity over speed.',
        keyPoints: [
          'Confirm time zones explicitly (e.g., "14:00 UTC" or dual city labels) when booking calls.',
          'Pair offshore exception flags with complete supporting evidence so onshore leads can act fast.',
          'Honor local data-transfer agreements specified in the client contract.',
        ],
      },
      professional: {
        heading: 'Workplace Ethics & Anti-Shortcut Accountability',
        body: 'Remote autonomy demands strong personal integrity: truthful work logging, refusing pressure to close claims falsely to hit quotas, escalating conflicting client requests to compliance, and zero unauthorized subcontracting or sharing of credentials.',
        operationalFocus: [
          'Never allow a colleague or family member to access an employer login.',
          'Escalate any request to backdate, alter, or fabricate notes through official compliance channels.',
          'Verify whether offshore access is legally and contractually permitted for each client payer.',
        ],
      },
      expert: {
        heading: 'Governing Distributed Global Revenue Cycle Operations',
        body: 'Leaders governing onshore-offshore or hybrid remote teams align zero-trust endpoint controls, documented business-associate/data-processing obligations, cross-cultural onboarding, balanced QA scorecards, and transparent escalation pathways.',
        strategicConsiderations: [
          'Audit contractual restrictions before routing specific government/payer work internationally.',
          'Include offshore staff in root-cause feedback loops rather than treating teams as isolated ticket mills.',
          'Review privacy/cyber incident drills across all time zones equally.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-174-1',
        title: 'Remote Security, Handoff & Ethics Pillars',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-174-remote' },
        ],
      },
      {
        id: 'sec-174-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Remote RCM requires private workspaces, approved encrypted networks/devices, and zero personal-phone photos of records.',
              'Clear time-zone labeling, written recaps, and respectful cross-cultural communication keep global teams aligned.',
              'Workplace ethics—honest reporting, confidentiality, and escalating improper requests—apply identically everywhere.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-remote-rcm-team', 'term-professional-ethics', 'term-call-etiquette'] },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-174-remote',
        caption: 'Remote & International RCM Expectations',
        headers: ['Pillar', 'Expected Standard', 'Unacceptable Risk'],
        rows: [
          ['Device & Network', 'Approved endpoint, MFA, VPN & locked screen', 'Open public Wi-Fi or shared family laptop'],
          ['Privacy', 'Screen away from bystanders; zero paper prints', 'Taking phone photos of claim screens'],
          ['Handoffs', 'Explicit UTC/time-zone dates + owner + next step', 'Closing shift with unexplained holds'],
          ['Ethics', 'Honest logging & escalating improper requests', 'Sharing logins or closing claims falsely'],
        ],
        footnote: 'Client contracts and national laws govern exact remote/offshore data permissions.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-remote-rcm-team', 'term-professional-ethics', 'term-call-etiquette'],
    terminologyHighlights: [
      { abbr: 'Remote', term: 'Remote RCM Team', glossaryId: 'term-remote-rcm-team', note: 'Distributed billing teams working securely across sites or borders.' },
    ],
    relatedLessons: ['ule-165', 'ule-171', 'ule-175'],
    assessmentReferences: ['asmt-15-international-career-leadership'],
    flashcards: [
      { id: 'fc-174-1', front: 'Is photographing a patient claim screen with a personal smartphone allowed to get help from a coworker?', back: 'No—personal devices create unauthorized copies and violate confidentiality and security controls.', category: 'Security' },
      { id: 'fc-174-2', front: 'How should international teams prevent meeting and deadline confusion?', back: 'Always include explicit time zones (e.g., UTC alongside local time) and unambiguous month-name dates.', category: 'Global Teams' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-174-1',
        prompt: 'A remote RCM specialist working on a tight quota is told by a peer to mark unresolved accounts "complete" just to improve numbers. What is the ethical action?',
        options: [
          'Refuse to falsify records, maintain truthful status documentation, and escalate the concern through proper supervisory/compliance channels',
          'Mark the accounts complete silently to match the peer',
          'Share your password so someone else marks them',
          'Delete the accounts from the queue',
        ],
        correctIndex: 0,
        explanation: 'Truthful status reporting and escalation protect patients, clients, and professional integrity.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_CAREER],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Educational remote-work ethics guidance; verify client-specific contracts and applicable privacy laws.',
    governance: GOV_BATCH11_MD36,
  },

  // 16. ule-175
  {
    lessonId: 'ule-175',
    slug: 'continuing-education-certifications-career-development',
    title: 'Continuing Education, Professional Certifications and Career Development',
    summary:
      'Explains lifelong learning in RCM, how to evaluate official credentialing bodies objectively without invented fees or validity claims, and the clear boundary between educational course completion and professional certification.',
    lessonType: 'professional-skill',
    taxonomy: {
      domainId: 'md-36',
      domainSlug: 'medical-billing-careers-job-readiness',
      domainTitle: 'Medical Billing Careers, Professional Communication and Job Readiness',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-36-a',
      topicId: 'top-36-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 15,
    oneLineDefinition:
      'Sustained career growth in healthcare revenue cycle requires continuous learning and clearly distinguishing informal educational course completion from independent, officially verified professional certifications.',
    learningObjectives: [
      'Explain clearly why educational course completion differs from accredited professional certification.',
      'List how to verify official eligibility, fees, renewal, and continuing education rules directly from awarding organizations.',
      'Build a realistic personal continuing-education plan aligned to your target role and jurisdiction.',
    ],
    whatYouShouldStudyFirst: 'Review Remote RCM Careers and Workplace Ethics (ule-174).',
    whatComesNext: 'Continue to Domain md-37: RCM Leadership Principles and Strategic Planning (ule-176).',
    prerequisites: ['ule-168', 'ule-173'],
    previousLessonId: 'ule-174',
    nextLessonId: 'ule-176',
    explanations: {
      simple: {
        heading: 'Rules Keep Changing — So Good Learners Keep Growing',
        body: 'Healthcare rules, software, and payer policies update every year. Keep learning bit by bit, and remember: finishing a study course shows you learned, while an official certification comes separately from an approved testing body.',
        analogy: 'Reading a driver’s handbook teaches you the rules; passing the official government road test grants the driver’s license.',
      },
      beginner: {
        heading: 'How to Verify Any Certification Safely',
        body: 'Before spending time or money on any credential, go directly to the awarding organization’s official website to confirm: exact eligibility rules, current exam fee, recognized jurisdictions, renewal/CEU requirements, and whether employers in your target market actually ask for it.',
        keyPoints: [
          'This academy does NOT invent exam fees, pass-rate claims, or accreditation status.',
          'Check whether a credential is country-specific (e.g., US-focused) or globally recognized by your target employers.',
          'Keep receipts, completion dates, and official renewal timelines organized.',
        ],
      },
      intermediate: {
        heading: 'Structuring a Practical Annual Learning Plan',
        body: 'Combine three habits: (1) track annual regulatory/code-set updates relevant to your jurisdiction, (2) strengthen one adjacent skill (e.g., spreadsheet QA or communication), and (3) review feedback from QA audits or mentors.',
        keyPoints: [
          'Consistent small study blocks outperform last-minute exam cramming.',
          'Beware misleading marketing promising "guaranteed jobs" or "instant accredited licenses."',
          'Revisit target job descriptions annually to spot shifting skill demands.',
        ],
      },
      professional: {
        heading: 'CEU Governance & Ethical Credential Claims',
        body: 'Only the awarding credential body determines whether an activity qualifies for formal CEUs. Professionals verify CEU approval status *before* assuming attendance counts toward renewal—and maintain accurate, auditable completion records.',
        operationalFocus: [
          'Represent pending credentials truthfully (e.g., "Preparing for..." vs. holding).',
          'Keep employer-sponsored training logs separate from personal credential renewal logs.',
          'Mentor junior colleagues by sharing reliable official public learning portals.',
        ],
      },
      expert: {
        heading: 'Cultivating Learning Organizations',
        body: 'Strong RCM leaders embed continuous education directly into operations—budgeting protected learning hours, rotating cross-functional exposure, rewarding accurate QA improvement, and validating external vendor training claims critically.',
        strategicConsiderations: [
          'Distinguish vendor-specific software badges from independent domain mastery.',
          'Support equitable professional-development pathways for both onshore and remote teams.',
          'Never tie unverified credentials to regulatory compliance sign-off.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-175-1',
        title: 'Course Completion vs. Independent Certification',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-175-cert' },
        ],
      },
      {
        id: 'sec-175-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Educational course completion demonstrates study participation—it is NOT an accredited certification, license, or job guarantee.',
              'Always verify exam fees, eligibility, CEUs, and credential validity directly on the awarding organization’s official website.',
              'Continuous, ethics-grounded learning keeps your skills accurate as regulations and technology evolve.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-continuing-education', 'term-course-completion-vs-certification', 'term-rcm-career-pathway'] },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-175-cert',
        caption: 'Comparing Educational Courses vs. Independent Professional Certifications',
        headers: ['Dimension', 'Educational Course Completion', 'Independent Professional Certification'],
        rows: [
          ['Issued By', 'Learning platform or training program', 'Independent credentialing / awarding body'],
          ['Purpose', 'Build foundational or practical understanding', 'Formally assess & credential defined competencies'],
          ['Accreditation / Validity', 'Educational record only (unless explicitly accredited)', 'Verify directly with awarding body & employers'],
          ['Fees & Renewal / CEUs', 'Varies by program (free on this academy)', 'Set solely by the official awarding organization'],
        ],
        footnote: 'Global RCM Academy issues educational completion records only — not accredited board certifications.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-continuing-education', 'term-course-completion-vs-certification', 'term-rcm-career-pathway'],
    terminologyHighlights: [
      { abbr: 'CEU', term: 'Continuing Education', glossaryId: 'term-continuing-education', note: 'Ongoing learning updates; official CEU credit rules vary by awarding body.' },
    ],
    relatedLessons: ['ule-168', 'ule-173', 'ule-174', 'ule-176'],
    assessmentReferences: ['asmt-15-international-career-leadership'],
    flashcards: [
      { id: 'fc-175-1', front: 'Who decides official eligibility, exam fees, and CEU renewal rules for a certification?', back: 'Solely the independent awarding organization—always verify directly on its official website.', category: 'Certifications' },
      { id: 'fc-175-2', front: 'Does completing Global RCM Academy modules grant an accredited professional license?', back: 'No—academy records reflect educational completion only.', category: 'Ethics' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-175-1',
        prompt: 'Which statement accurately describes continuing education and certifications in RCM?',
        options: [
          'Educational course completion differs from independent certification; always verify eligibility, fees, and CEU rules on the awarding body’s official site',
          'Any online completion certificate automatically grants government licensure worldwide',
          'Rules never change after finishing your first training course',
          'Informal training blogs define official CEU requirements',
        ],
        correctIndex: 0,
        explanation: 'Only independent awarding organizations define official certification requirements, fees, and CEU validity.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_CAREER],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Educational guidance only; no exam fees, accreditation claims, or CEU guarantees are stated.',
    governance: GOV_BATCH11_MD36,
  },
];
