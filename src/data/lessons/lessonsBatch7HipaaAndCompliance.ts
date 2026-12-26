import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH7_MD26 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending HIPAA, Privacy, Security & Compliance Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-24',
  nextReview: '2027-06-24',
  changeNote:
    'Authored in Curriculum Batch 7 (Prompt 17). United States-specific conceptual education ONLY—not legal advice, and Global RCM Academy is NOT HIPAA-compliant or certified. Zero real PHI, credentials, offensive cyber instructions, evasion guidance, or invented breach-reporting deadlines.',
  reviewChecklistComplete: true,
};

const CIT_ACADEMY_US = {
  id: 'cit-b7c-academy-us',
  title: 'Global RCM Academy Original Educational Synthesis',
  publisher: 'Global RCM Academy',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-24',
  notes: 'Original illustrative workflow synthesis strictly for educational purposes. Not legal advice.',
};

const CIT_HHS_HIPAA = {
  id: 'cit-b7c-hhs-hipaa',
  title: 'HHS OCR HIPAA for Professionals Portal (Pending Verification)',
  publisher: 'U.S. Department of Health & Human Services (OCR)',
  url: 'https://www.hhs.gov/hipaa/for-professionals/index.html',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-24',
  notes: 'Official US HIPAA reference link (pending CMS verification). Verify current regulatory text directly with HHS OCR.',
};

const CIT_HHS_SECURITY = {
  id: 'cit-b7c-hhs-security',
  title: 'HHS OCR HIPAA Security Rule Portal (Pending Verification)',
  publisher: 'U.S. Department of Health & Human Services (OCR)',
  url: 'https://www.hhs.gov/hipaa/for-professionals/security/index.html',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-24',
  notes: 'Official US Security Rule portal (pending verification). Educational overview only—not a compliance certification.',
};

const CIT_HHS_BREACH = {
  id: 'cit-b7c-hhs-breach',
  title: 'HHS OCR Breach Notification Rule Portal (Pending Verification)',
  publisher: 'U.S. Department of Health & Human Services (OCR)',
  url: 'https://www.hhs.gov/hipaa/for-professionals/breach-notification/index.html',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-24',
  notes: 'Official US Breach Notification portal (pending verification). Do not memorize or invent universal deadlines outside official current guidance.',
};

const CIT_OIG_FWA = {
  id: 'cit-b7c-oig-fwa',
  title: 'HHS OIG Compliance Resources Portal (Pending Verification)',
  publisher: 'HHS Office of Inspector General',
  url: 'https://oig.hhs.gov/compliance/',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-24',
  notes: 'Official US compliance and FWA educational guidance portal (pending verification). Not legal advice.',
};

/**
 * Curriculum Batch 7 — Part A:
 * Domain md-26 — HIPAA, Privacy, Security, Compliance, Fraud and Abuse Prevention
 * Lessons: ule-088 through ule-095 (8 original US-specific educational lessons).
 *
 * SAFETY & DISCLAIMER:
 * Global RCM Academy is an educational learning platform and is NOT HIPAA-compliant or certified.
 * Nothing in these lessons constitutes legal advice, official regulatory interpretation, or security certification.
 */
export const LESSONS_BATCH7_HIPAA_AND_COMPLIANCE: UniversalLessonRecord[] = [
  {
    lessonId: 'ule-088',
    slug: 'introduction-to-healthcare-compliance',
    title: 'Introduction to Healthcare Compliance',
    summary:
      'Establishes why ethical, accurate, and compliant operations underpin every stage of US healthcare revenue cycle management, distinguishing legal requirements from organizational policies and emphasizing escalation over silence.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-26',
      domainSlug: 'hipaa-privacy-security-compliance-fwa',
      domainTitle: 'HIPAA, Privacy, Security, Compliance, Fraud and Abuse Prevention',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-26-a',
      topicId: 'top-26-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Healthcare compliance is the ongoing organizational commitment to obey applicable laws, regulations, payer rules, and ethical standards across patient privacy, documentation, coding, and billing.',
    learningObjectives: [
      'Define healthcare compliance in the context of daily revenue cycle operations.',
      'Explain how laws/regulations differ from internal organizational policies and professional ethics.',
      'Identify why early, factual escalation protects patients, staff, and healthcare organizations.',
    ],
    whatYouShouldStudyFirst: 'Review Coordinating Multiple Coverages and Escalation (ule-087).',
    whatComesNext: 'Continue to HIPAA Fundamentals and the US Healthcare Environment (ule-089).',
    prerequisites: ['ule-087'],
    previousLessonId: 'ule-087',
    nextLessonId: 'ule-089',
    explanations: {
      simple: {
        heading: 'Playing by the Rules Every Day',
        body: 'In healthcare billing, compliance means protecting patient privacy, reporting only real documented services, and speaking up quickly whenever something looks wrong.',
        analogy: 'Like traffic laws and workplace safety checks working together—compliance protects everyone on the road before an accident happens.',
      },
      beginner: {
        heading: 'Compliance Across the Revenue Cycle',
        body: 'Every RCM step carries compliance responsibilities—from accurate registration and privacy checks at intake to honest claim submission, payment posting, and denial appeals.',
        keyPoints: [
          'Laws and regulations set mandatory legal boundaries; internal SOPs turn them into everyday steps.',
          'Educational courses build awareness—they do not make a person or website legally certified or compliant.',
          'When unsure about a rule, pause and ask a qualified supervisor or compliance officer.',
        ],
      },
      intermediate: {
        heading: 'Laws vs. Payer Contracts vs. Internal Policies',
        body: 'RCM teams operate under overlapping layers: federal/state statutes and regulations, specific payer contract terms, and internal organizational policies. Treating all three as interchangeable leads to avoidable mistakes.',
        keyPoints: [
          'Statutes and regulations apply broadly based on jurisdiction and covered status.',
          'Payer policies vary across Medicare, Medicaid states, and commercial plans.',
          'Internal SOPs often add stricter preventive safeguards than the bare legal minimum.',
        ],
      },
      professional: {
        heading: 'Operationalizing Everyday Compliance',
        body: 'High-integrity billing departments bake compliance checkpoints into normal handoffs: role-based access, documentation verification, clean adjustment approvals, and non-retaliatory issue reporting channels.',
        operationalFocus: [
          'Maintain accessible compliance escalation contacts inside every workqueue.',
          'Document factual observations objectively rather than speculating on legal intent or fault.',
        ],
      },
      expert: {
        heading: 'Compliance Governance & Culture',
        body: 'Mature organizations view compliance as a revenue-integrity enabler rather than a bureaucratic blocker, pairing proactive risk assessments with board-visible reporting and independent internal oversight.',
        strategicConsiderations: [
          'Align productivity incentives carefully so speed metrics never reward corner-cutting.',
          'Review regulatory guidance updates directly with qualified legal and compliance counsel.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-088-1',
        title: 'Why Compliance Belongs in Every RCM Role',
        blocks: [
          {
            type: 'professional-note',
            title: 'Educational Scope Disclaimer',
            body: 'This curriculum teaches foundational US compliance concepts for education only. It is NOT legal advice, and Global RCM Academy is NOT HIPAA-compliant or regulatory-certified.',
          },
          { type: 'comparison-table', tableId: 'tbl-088-layers' },
          { type: 'glossary-ref', termIds: ['term-healthcare-compliance', 'term-hipaa', 'term-fraud'] },
          {
            type: 'key-takeaways',
            items: [
              'Compliance protects patient trust, data privacy, financial integrity, and ethical operations.',
              'Front-desk, coding, billing, posting, and AR teams all share responsibility for accurate, honest records.',
              'Escalating uncertainties factually and early prevents minor errors from compounding into systemic failures.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-088-1',
        title: 'Escalating a Recurring Workflow Anomaly',
        scenarioLabel: 'Fictional US Outpatient Billing Office',
        context: 'A new billing specialist notices the same fictional clinic visit type accidentally generating two identical charge lines after a template update.',
        steps: [
          { label: 'Step 1', detail: 'Stops submitting the affected batch instead of pushing questionable duplicate claims forward.' },
          { label: 'Step 2', detail: 'Documents objective facts (affected encounter count, date, template name) with zero real PHI outside approved systems.' },
          { label: 'Step 3', detail: 'Escalates immediately to the billing manager and compliance lead so IT and QA can correct the root cause.' },
        ],
        outcome: 'Prevents avoidable duplicate submissions and strengthens pre-bill quality controls.',
        educationalNote: 'Fictional illustrative workflow only; not legal advice.',
      },
    ],
    tables: [
      {
        id: 'tbl-088-layers',
        caption: 'Three Complementary Layers Shaping US Healthcare Compliance',
        headers: ['Layer', 'Primary Source', 'Example Focus in RCM', 'Who Interprets Edge Cases'],
        rows: [
          ['Laws & Regulations', 'Federal & state governments', 'Patient privacy, security, false billing prohibitions', 'Legal counsel & compliance officer'],
          ['Payer Requirements', 'CMS, state Medicaid, commercial plans', 'Enrollment rules, authorization terms, claim standards', 'Payer policy lead / official manuals'],
          ['Internal Policies & Ethics', 'Healthcare organization', 'Checklist reviews, approval tiers, escalation channels', 'Department leadership & QA'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-healthcare-compliance', 'term-hipaa', 'term-fraud', 'term-waste', 'term-abuse'],
    terminologyHighlights: [
      { abbr: 'SOP', term: 'Standard Operating Procedure', note: 'Written step-by-step instructions translating rules into consistent daily work.' },
    ],
    relatedLessons: ['ule-089', 'ule-094', 'ule-095'],
    assessmentReferences: ['asmt-11-compliance-audit-risk'],
    flashcards: [
      { id: 'fc-088-1', front: 'Does teaching HIPAA concepts make an educational website HIPAA-compliant or certified?', back: 'No. Educational awareness content never confers legal compliance or certification status.', category: 'Compliance' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-088-1',
        prompt: 'What is the safest response when a billing specialist spots a recurring charge-entry anomaly that could cause improper claims?',
        options: [
          'Pause the affected submissions, document factual observations, and escalate through compliance/supervisory channels.',
          'Submit the claims quickly to meet daily productivity quotas and ignore the glitch.',
          'Delete the audit log so nobody sees the error.',
          'Guess what federal law says and give the clinic informal legal advice.',
        ],
        correctIndex: 0,
        explanation: 'Fact-based pausing and escalation protects accuracy, prevents improper billing, and supports root-cause correction.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_OIG_FWA, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH7_MD26,
  },
  {
    lessonId: 'ule-089',
    slug: 'hipaa-fundamentals-us-healthcare',
    title: 'HIPAA Fundamentals and the US Healthcare Environment',
    summary:
      'Introduces the Health Insurance Portability and Accountability Act (HIPAA) at a clear conceptual level, distinguishing covered entities, business associates, and the Privacy, Security, and Breach Notification Rules.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-26',
      domainSlug: 'hipaa-privacy-security-compliance-fwa',
      domainTitle: 'HIPAA, Privacy, Security, Compliance, Fraud and Abuse Prevention',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-26-a',
      topicId: 'top-26-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'HIPAA is a foundational US federal framework setting national standards for health information privacy, electronic data security, breach notification evaluation, and standardized electronic administrative transactions.',
    learningObjectives: [
      'Summarize the high-level purpose of HIPAA’s Privacy, Security, and Breach Notification Rules.',
      'Differentiate Covered Entities from Business Associates in everyday billing workflows.',
      'Recognize why state privacy laws and organizational rules may add stricter protections.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Healthcare Compliance (ule-088).',
    whatComesNext: 'Continue to Protected Health Information (PHI) and Patient Privacy (ule-090).',
    prerequisites: ['ule-088'],
    previousLessonId: 'ule-088',
    nextLessonId: 'ule-090',
    explanations: {
      simple: {
        heading: 'The US Rulebook for Protecting Health Records',
        body: 'HIPAA helps make sure clinics, insurers, and their billing vendors handle patient health details carefully—whether written on paper, spoken aloud, or saved on a computer.',
      },
      beginner: {
        heading: 'Three Core Rules & Two Key Roles',
        body: 'For billing learners, HIPAA centers on three protective rules (Privacy, Security, Breach Notification) applied across Covered Entities (providers, health plans, clearinghouses) and Business Associates (vendors handling PHI on their behalf).',
        keyPoints: [
          'Privacy Rule covers permitted uses, disclosures, and patient rights for PHI in any format.',
          'Security Rule covers safeguards for electronic PHI (ePHI).',
          'Breach Notification Rule guides evaluation and required notifications after qualifying breaches of unsecured PHI.',
        ],
      },
      intermediate: {
        heading: 'Covered Entities vs. Business Associates in RCM',
        body: 'Outsourced billing services, revenue-cycle software hosts, and coding vendors typically act as Business Associates when they create, receive, maintain, or transmit PHI for a Covered Entity—governed by written agreements often called BAAs.',
        keyPoints: [
          'Never assume an unapproved free web tool or personal email account may receive PHI.',
          'HIPAA establishes a federal baseline; stricter state laws may also apply.',
        ],
      },
      professional: {
        heading: 'Cross-Checking Vendor & Transaction Scope',
        body: 'Operations managers maintain accurate vendor inventories confirming which partners touch PHI, verifying approved data-transfer channels, and coordinating with privacy/legal officers whenever new tools are introduced.',
        operationalFocus: [
          'Confirm BAA status through legal/procurement before onboarding billing vendors.',
          'Separate HIPAA Administrative Simplification (electronic transactions) from Privacy/Security obligations.',
        ],
      },
      expert: {
        heading: 'Regulatory Baseline vs. State & International Context',
        body: 'Multi-state and remote-support organizations must map federal HIPAA baselines against stricter state health-privacy laws and applicable client contracts rather than relying on a single generalized checklist.',
        strategicConsiderations: [
          'Direct formal legal applicability questions to qualified healthcare privacy counsel.',
          'Remember: Global RCM Academy is strictly educational and is NOT HIPAA-compliant or certified.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-089-1',
        title: 'Key Roles and Core HIPAA Rules',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-089-rules' },
          { type: 'glossary-ref', termIds: ['term-hipaa', 'term-covered-entity', 'term-business-associate', 'term-privacy-rule', 'term-security-rule', 'term-breach-notification-rule'] },
          {
            type: 'key-takeaways',
            items: [
              'Covered Entities generally include health plans, clearinghouses, and healthcare providers conducting covered electronic transactions.',
              'Business Associates perform services involving PHI on behalf of a Covered Entity.',
              'Privacy protects PHI across formats; Security focuses on ePHI; Breach Notification addresses qualifying exposures of unsecured PHI.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-089-1',
        title: 'Identifying Covered Entity vs. Business Associate',
        scenarioLabel: 'Fictional US Clinic & Vendor Relationship',
        context: 'Maple Ridge Outpatient Clinic transmits electronic claims and hires Summit Billing Support LLC to handle follow-up calls using clinic portal access.',
        steps: [
          { label: 'Step 1', detail: 'Maple Ridge Clinic generally acts as a Covered Entity providing care and submitting electronic standard transactions.' },
          { label: 'Step 2', detail: 'Summit Billing Support LLC handles PHI on the clinic’s behalf and generally functions as a Business Associate requiring proper written agreements and safeguards.' },
        ],
        outcome: 'Both organizations maintain role-appropriate safeguards and clear oversight channels.',
        educationalNote: 'Conceptual educational example only; exact applicability depends on legal criteria.',
      },
    ],
    tables: [
      {
        id: 'tbl-089-rules',
        caption: 'High-Level Overview of Major HIPAA Privacy & Security Rules (US Educational Summary)',
        headers: ['Rule', 'Primary Format Scope', 'Core Focus', 'Official Reference'],
        rows: [
          ['Privacy Rule', 'All PHI (electronic, paper, oral)', 'Permitted uses/disclosures, minimum necessary, patient rights', 'Verify directly via HHS OCR'],
          ['Security Rule', 'Electronic PHI (ePHI)', 'Administrative, physical, and technical safeguards', 'Verify directly via HHS OCR'],
          ['Breach Notification Rule', 'Unsecured PHI', 'Assessment and notice framework for qualifying breaches', 'Verify directly via HHS OCR'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-hipaa', 'term-covered-entity', 'term-business-associate', 'term-privacy-rule', 'term-security-rule', 'term-breach-notification-rule'],
    terminologyHighlights: [
      { abbr: 'CE', term: 'Covered Entity', glossaryId: 'term-covered-entity', note: 'Health plan, clearinghouse, or covered healthcare provider.' },
      { abbr: 'BA', term: 'Business Associate', glossaryId: 'term-business-associate', note: 'External vendor handling PHI on behalf of a covered entity.' },
    ],
    relatedLessons: ['ule-088', 'ule-090', 'ule-091', 'ule-093'],
    assessmentReferences: ['asmt-11-compliance-audit-risk'],
    flashcards: [
      { id: 'fc-089-1', front: 'Which HIPAA rule specifically focuses on safeguards for electronic PHI (ePHI)?', back: 'The HIPAA Security Rule (administrative, physical, and technical safeguards).', category: 'HIPAA' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-089-1',
        prompt: 'A third-party medical billing company that accesses patient claim records on behalf of a US clinic generally acts as a:',
        options: [
          'Business Associate.',
          'Patient guarantor.',
          'State insurance commissioner.',
          'Unregulated casual visitor.',
        ],
        correctIndex: 0,
        explanation: 'Vendors performing functions involving PHI for a covered entity generally operate as business associates subject to written agreement and safeguard obligations.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_HHS_HIPAA, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH7_MD26,
  },
  {
    lessonId: 'ule-090',
    slug: 'phi-and-patient-privacy',
    title: 'Protected Health Information (PHI) and Patient Privacy',
    summary:
      'Explains what makes health information identifiable PHI, distinguishes everyday Treatment, Payment, and Healthcare Operations (TPO) uses from unauthorized disclosures, and applies the minimum-necessary principle to realistic billing tasks.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-26',
      domainSlug: 'hipaa-privacy-security-compliance-fwa',
      domainTitle: 'HIPAA, Privacy, Security, Compliance, Fraud and Abuse Prevention',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-26-a',
      topicId: 'top-26-1',
      conceptIds: ['con-hipaa-min-necessary'],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Protected Health Information (PHI) is individually identifiable health information held or transmitted by a covered entity or business associate—and staff must apply minimum-necessary restraint whenever handling it for billing tasks.',
    learningObjectives: [
      'Recognize common types of identifiers paired with health data that create PHI (without using real patient data).',
      'Explain Treatment, Payment, and Healthcare Operations (TPO) at a beginner-friendly level.',
      'Apply the minimum-necessary principle to phone calls, faxes, payer portals, and internal chats.',
    ],
    whatYouShouldStudyFirst: 'Review HIPAA Fundamentals and the US Healthcare Environment (ule-089).',
    whatComesNext: 'Continue to HIPAA Security and Administrative Safeguards (ule-091).',
    prerequisites: ['ule-089'],
    previousLessonId: 'ule-089',
    nextLessonId: 'ule-091',
    explanations: {
      simple: {
        heading: 'See Only What Your Job Needs',
        body: 'If a piece of health information can point to a real person—like a name paired with a visit date or claim number—treat it carefully and share only the exact details needed to finish the task.',
      },
      beginner: {
        heading: 'What Counts as PHI & Everyday Minimum Necessary',
        body: 'PHI combines health/payment context with identifying details (e.g., name, date of birth, member ID, address, phone, or encounter date). Under the minimum-necessary principle, staff avoid opening unrelated charts or sending extra pages.',
        keyPoints: [
          'Spoken conversations in lobbies or hallways can expose PHI just like paper or files.',
          'Never copy real patient data into personal notes, unapproved messaging apps, or public AI tools.',
          'Always verify caller identity before discussing account details.',
        ],
      },
      intermediate: {
        heading: 'TPO Concepts & Scope Limits',
        body: 'HIPAA permits certain uses and disclosures for Treatment, Payment, and Healthcare Operations without separate patient authorization in many routine scenarios, yet payment and operations tasks remain bounded by minimum-necessary expectations and organizational policies.',
        keyPoints: [
          'Checking eligibility or appealing a denied claim fits conceptually within Payment.',
          'Curiosity snooping into a neighbor’s or coworker’s record is NEVER permitted.',
        ],
      },
      professional: {
        heading: 'Privacy Habits in High-Volume RCM Operations',
        body: 'Build privacy into scripts and templates: confirm two identifiers on calls, trim attached documentation to the requested date of service, double-check fax/email recipients, and use role-based EHR/PM permissions.',
        operationalFocus: [
          'Configure EHR/PM role templates so billers see claim-relevant fields rather than unrestricted notes.',
          'Use secure approved portals instead of unencrypted email attachments.',
        ],
      },
      expert: {
        heading: 'De-Identification & Sensitive Record Caution',
        body: 'Training, analytics, and QA decks must use fully fictionalized or formally de-identified datasets—not casually edited screenshots—and sensitive record categories may carry stricter federal or state protections requiring legal review.',
        strategicConsiderations: [
          'Never assume removing only a patient name adequately de-identifies a record.',
          'Validate any cross-border or remote-team PHI handling rules with qualified privacy counsel.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-090-1',
        title: 'Minimum-Necessary Practice in Daily Billing',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-090-min-nec' },
          { type: 'glossary-ref', termIds: ['term-phi', 'term-minimum-necessary', 'term-privacy-rule', 'term-confidentiality'] },
          {
            type: 'key-takeaways',
            items: [
              'PHI covers oral, written, and electronic information tying a person to health care or payment.',
              'Minimum necessary means requesting, viewing, and sharing only the task-relevant facts.',
              'Never paste real patient data into personal devices, unapproved chat tools, or public websites.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-090-1',
        title: 'Right-Sizing a Payer Documentation Packet',
        scenarioLabel: 'Fictional US Clinic Appeals Desk',
        context: 'A payer requests the clinic’s office note for one fictional date of service (March 10) to resolve a claim review.',
        steps: [
          { label: 'Step 1', detail: 'Specialist confirms the exact member, claim reference, and date of service requested.' },
          { label: 'Step 2', detail: 'Attaches ONLY the March 10 supporting record via the approved secure portal—not five unrelated years of visits.' },
        ],
        outcome: 'Satisfies the payer request accurately while upholding minimum-necessary restraint.',
        educationalNote: 'Fictional illustrative scenario only.',
      },
    ],
    tables: [
      {
        id: 'tbl-090-min-nec',
        caption: 'Everyday Minimum-Necessary Habits vs. Privacy Risks',
        headers: ['Billing Task', 'Privacy-Safe Habit', 'Avoid This Risk'],
        rows: [
          ['Payer Status Call', 'Confirm payer rep & share only claim-relevant details', 'Reading unrelated diagnoses or history aloud'],
          ['Sending Records', 'Verify recipient & attach requested DOS only', 'Sending entire multi-year chart unnecessarily'],
          ['Team Messaging', 'Use approved secure channels with minimal IDs', 'Texting patient screenshots on personal apps'],
          ['Training Examples', 'Use 100% fictional placeholder records', 'Using real clinic screenshots with names blurred'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-phi', 'term-minimum-necessary', 'term-privacy-rule', 'term-confidentiality'],
    terminologyHighlights: [
      { abbr: 'TPO', term: 'Treatment, Payment, and Healthcare Operations', note: 'Core operational categories recognized under the HIPAA Privacy Rule.' },
      { abbr: 'PHI', term: 'Protected Health Information', glossaryId: 'term-phi', note: 'Individually identifiable health information in any format.' },
    ],
    relatedLessons: ['ule-089', 'ule-091', 'ule-093'],
    assessmentReferences: ['asmt-11-compliance-audit-risk'],
    flashcards: [
      { id: 'fc-090-1', front: 'Does the minimum-necessary principle apply to internal chart access as well as external disclosures?', back: 'Yes—staff should only access the PHI required for their assigned job role and active task.', category: 'Privacy' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-090-1',
        prompt: 'A billing specialist wants to look up a neighbor’s appointment out of concern, even though the neighbor is not assigned to their workqueue. Is this permitted?',
        options: [
          'No—accessing any patient record outside an authorized job duty violates privacy and minimum-necessary principles.',
          'Yes, as long as the specialist promises not to tell anyone else.',
          'Yes, because everyone in a clinic may browse any chart anytime.',
          'Yes, if the specialist is only curious about a visit date.',
        ],
        correctIndex: 0,
        explanation: 'Workforce curiosity access is strictly prohibited regardless of good personal intentions.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_HHS_HIPAA, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH7_MD26,
  },
  {
    lessonId: 'ule-091',
    slug: 'hipaa-security-and-administrative-safeguards',
    title: 'HIPAA Security and Administrative Safeguards',
    summary:
      'Breaks down Confidentiality, Integrity, and Availability (the CIA triad) alongside Administrative, Physical, and Technical safeguards so billing teams recognize how everyday habits protect electronic PHI.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-26',
      domainSlug: 'hipaa-privacy-security-compliance-fwa',
      domainTitle: 'HIPAA, Privacy, Security, Compliance, Fraud and Abuse Prevention',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-26-a',
      topicId: 'top-26-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'The HIPAA Security Rule protects electronic PHI through risk-informed Administrative, Physical, and Technical safeguards aimed at preserving Confidentiality, Integrity, and Availability.',
    learningObjectives: [
      'Define Confidentiality, Integrity, and Availability using realistic RCM examples.',
      'Differentiate Administrative, Physical, and Technical safeguards conceptually.',
      'Explain why unique logins, access removal during offboarding, and clean-desk habits protect ePHI.',
    ],
    whatYouShouldStudyFirst: 'Review Protected Health Information (PHI) and Patient Privacy (ule-090).',
    whatComesNext: 'Continue to Healthcare Data Security, Cybersecurity and Incident Awareness (ule-092).',
    prerequisites: ['ule-090'],
    previousLessonId: 'ule-090',
    nextLessonId: 'ule-092',
    explanations: {
      simple: {
        heading: 'Three Locks Keeping Electronic Records Safe',
        body: 'Keeping digital records safe takes rules & training (administrative), physical protection like locks and screen filters (physical), and software protections like passwords and activity logs (technical).',
      },
      beginner: {
        heading: 'CIA Triad & Three Safeguard Pillars',
        body: 'Security teams protect ePHI so it stays private (Confidentiality), accurate and unaltered (Integrity), and usable when needed (Availability)—by combining people/policies, physical locks, and technology controls.',
        keyPoints: [
          'Never share passwords or logins—every user needs a unique account so audit trails stay accurate.',
          'Lock your computer screen whenever stepping away from your workstation.',
          'Complete security training and follow offboarding access-removal procedures promptly.',
        ],
      },
      intermediate: {
        heading: 'Why Safeguards Depend on Risk Analysis',
        body: 'The Security Rule emphasizes flexible, scalable safeguards informed by an organization’s risk analysis rather than a one-size-fits-all gadget list. A solo clinic and a multi-hospital health system implement controls at different scales to meet similar goals.',
        keyPoints: [
          'Administrative: policies, risk analysis, training, sanction policies, vendor oversight.',
          'Physical: badge access, privacy screens, locked cabinets, workstation positioning, device media handling.',
          'Technical: unique user IDs, role-based access, audit logs, inactivity timeouts, transmission security.',
        ],
      },
      professional: {
        heading: 'Billing Manager Control Responsibilities',
        body: 'Managers partner with IT/security to review role-based permissions quarterly, revoke access immediately on role change or departure, enforce clean-desk routines for printed remittances, and verify approved remote-work standards.',
        operationalFocus: [
          'Audit shared-mailbox and portal users regularly to eliminate orphaned credentials.',
          'Track workstation privacy positioning in open billing pods and front desks.',
        ],
      },
      expert: {
        heading: 'Risk-Based Security Governance',
        body: 'Mature organizations link periodic security risk analyses directly to prioritized remediation registers, tabletop downtime drills (availability), and immutable audit-log reviews (integrity)—without conflating tool purchase with full compliance.',
        strategicConsiderations: [
          'Maintain formal documentation of security decisions and review cycles.',
          'Verify specific regulatory safeguard updates directly via HHS OCR and qualified security advisors.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-091-1',
        title: 'CIA Triad and the Three Safeguard Categories',
        blocks: [
          { type: 'diagram', diagramId: 'diag-091-cia' },
          { type: 'comparison-table', tableId: 'tbl-091-safeguards' },
          { type: 'glossary-ref', termIds: ['term-security-rule', 'term-confidentiality', 'term-integrity', 'term-availability', 'term-administrative-safeguard', 'term-physical-safeguard', 'term-technical-safeguard'] },
          {
            type: 'key-takeaways',
            items: [
              'Confidentiality prevents unauthorized viewing; Integrity prevents improper alteration; Availability preserves reliable access.',
              'Administrative, Physical, and Technical safeguards work together—no single lock is enough alone.',
              'Unique user IDs and immediate offboarding protect both privacy and audit accountability.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-091-1',
        title: 'Spot the Missing Safeguard After Staff Departure',
        scenarioLabel: 'Fictional US Billing Team',
        context: 'A former AR specialist leaves the clinic on Friday, yet their portal login stays active for weeks because HR did not notify IT.',
        steps: [
          { label: 'Step 1', detail: 'During a quarterly access review, the manager spots the orphaned active login (Administrative gap).' },
          { label: 'Step 2', detail: 'IT immediately disables the account (Technical action) and coordinates with HR to trigger automatic departure alerts in the future.' },
        ],
        outcome: 'Closes an unnecessary exposure window and strengthens offboarding safeguards.',
        educationalNote: 'Fictional defensive example only; contains zero real credentials.',
      },
    ],
    tables: [
      {
        id: 'tbl-091-safeguards',
        caption: 'Conceptual Comparison of HIPAA Security Rule Safeguard Categories',
        headers: ['Category', 'Core Idea', 'Illustrative Billing Examples', 'Primary Owners'],
        rows: [
          ['Administrative', 'Policies, people & risk decisions', 'Training, risk analysis, offboarding checklists, sanctions', 'Leadership, HR, Compliance'],
          ['Physical', 'Facilities, desks & devices', 'Badge doors, privacy filters, locked shred bins, clean desk', 'Facilities & Office Staff'],
          ['Technical', 'Software, accounts & logs', 'Unique logins, MFA, role permissions, auto-logoff, audit logs', 'IT / InfoSec & Authorized Users'],
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-091-cia',
        kind: 'hipaa-cia-safeguards',
        title: 'CIA Triad & Three Safeguard Pillars for ePHI',
        description: 'Visual matrix showing Confidentiality, Integrity, and Availability supported by Administrative, Physical, and Technical safeguards.',
        caption: 'Educational US conceptual overview. Does not represent security certification or legal advice.',
        accessibleSummary: 'Diagram pairing the CIA Triad (Confidentiality, Integrity, Availability) with the three HIPAA Security Rule safeguard pillars (Administrative, Physical, Technical).',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-security-rule', 'term-confidentiality', 'term-integrity', 'term-availability', 'term-administrative-safeguard', 'term-physical-safeguard', 'term-technical-safeguard'],
    terminologyHighlights: [
      { abbr: 'ePHI', term: 'Electronic Protected Health Information', note: 'PHI created, stored, transmitted, or received electronically.' },
      { abbr: 'CIA', term: 'Confidentiality, Integrity, Availability', note: 'Three foundational properties of information security.' },
    ],
    relatedLessons: ['ule-090', 'ule-092', 'ule-093'],
    assessmentReferences: ['asmt-11-compliance-audit-risk'],
    flashcards: [
      { id: 'fc-091-1', front: 'Which safeguard pillar includes policies, risk analyses, and employee security training?', back: 'Administrative safeguards.', category: 'Security' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-091-1',
        prompt: 'Why does sharing a single billing portal login across three staff members weaken BOTH Confidentiality and Integrity?',
        options: [
          'It breaks individual accountability, prevents accurate audit trails of who changed records, and widens exposure risk.',
          'It slows down the internet connection by half.',
          'It is required by payer contracts to save time.',
          'It has no effect if everyone works in the same room.',
        ],
        correctIndex: 0,
        explanation: 'Unique user authentication is essential for audit logs, least-privilege access, and accountability.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_HHS_SECURITY, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH7_MD26,
  },
  {
    lessonId: 'ule-092',
    slug: 'healthcare-data-security-cybersecurity-awareness',
    title: 'Healthcare Data Security, Cybersecurity and Incident Awareness',
    summary:
      'Builds purely defensive workplace cybersecurity awareness for RCM teams—covering phishing red flags, password hygiene, safe remote work, suspicious emails, and calm escalation—with zero offensive or exploitative content.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-26',
      domainSlug: 'hipaa-privacy-security-compliance-fwa',
      domainTitle: 'HIPAA, Privacy, Security, Compliance, Fraud and Abuse Prevention',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-26-a',
      topicId: 'top-26-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Defensive cybersecurity awareness equips billing staff to recognize phishing, suspicious messages, and unsafe device habits early—and report concerns promptly through approved IT/security channels.',
    learningObjectives: [
      'Spot common phishing and social-engineering warning signs without clicking suspicious links.',
      'Practice defensive account, device, and remote-work hygiene.',
      'Follow calm, immediate escalation steps after noticing a suspicious message or unexpected account alert.',
    ],
    whatYouShouldStudyFirst: 'Review HIPAA Security and Administrative Safeguards (ule-091).',
    whatComesNext: 'Continue to HIPAA Breaches, Privacy Incidents and Reporting Workflows (ule-093).',
    prerequisites: ['ule-091'],
    previousLessonId: 'ule-091',
    nextLessonId: 'ule-093',
    explanations: {
      simple: {
        heading: 'Pause Before You Click',
        body: 'Scammers often send fake urgent emails pretending to be a clinic manager, IT desk, or insurer. If a message rushes you for a password or unexpected payment, stop and verify using a trusted phone number or report it to IT.',
      },
      beginner: {
        heading: 'Common Workplace Warning Signs',
        body: 'Healthcare billing teams handle valuable financial and health records, making them frequent targets for deceptive emails, fake login pages, and phone impersonation.',
        keyPoints: [
          'Check for urgency threats, odd sender domains, unexpected attachments, and requests for credentials or wire changes.',
          'Never reuse personal passwords at work, and always use approved multi-factor authentication (MFA).',
          'Never plug unknown USB drives into work computers or use unsecured public Wi-Fi without approved VPN.',
        ],
      },
      intermediate: {
        heading: 'Safe Remote-Work & Device Habits',
        body: 'Remote billing professionals maintain clean physical workspaces, use only organization-approved devices and VPNs, lock screens around family/visitors, and keep operating systems patched via IT.',
        keyPoints: [
          'Separate personal email/browsing from work sessions containing ePHI.',
          'If you accidentally click a suspicious link, report immediately—fast containment limits damage.',
        ],
      },
      professional: {
        heading: 'Supporting Incident Readiness on the Floor',
        body: 'Leaders normalize blame-free reporting for suspicious texts, calls, or MFA fatigue prompts, run brief recurring phishing reminders, and verify approved downtime procedures so clinics remain operational during outages.',
        operationalFocus: [
          'Publish one unmistakable IT/security reporting button or hotline for every team member.',
          'Verify any sudden bank/remittance EFT change requests via independent known contact numbers.',
        ],
      },
      expert: {
        heading: 'Defensive Resilience & Third-Party Risk',
        body: 'Beyond workforce awareness, enterprise RCM leaders collaborate with InfoSec on backup testing, vendor incident-notification clauses, least-privilege segmentation, and tabletop downtime exercises—strictly defensive posture.',
        strategicConsiderations: [
          'Treat unexpected MFA approval prompts as active security signals—deny and alert IT immediately.',
          'Keep security education strictly defensive and never circulate live exploit artifacts to billing learners.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-092-1',
        title: 'Recognizing Phishing & Reporting Early',
        blocks: [
          {
            type: 'professional-note',
            title: 'Defensive Awareness Only',
            body: 'This lesson teaches defensive workplace habits only. It contains zero offensive security techniques, credentials, or real threat infrastructure.',
          },
          { type: 'comparison-table', tableId: 'tbl-092-phish' },
          { type: 'glossary-ref', termIds: ['term-security-incident', 'term-technical-safeguard', 'term-availability', 'term-confidentiality'] },
          {
            type: 'key-takeaways',
            items: [
              'Urgency + requests for passwords, MFA codes, or EFT changes are major warning signs.',
              'Never "test" a suspicious link or attachment—report it directly to IT/security.',
              'Prompt, honest reporting after an accidental click protects the whole organization.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-092-1',
        title: 'Suspicious "Urgent Portal Reset" Email',
        scenarioLabel: 'Fictional US Billing Desk Inbox',
        context: 'An email arrives from "portal-alert@example-invalid.test" warning that billing access will close in 20 minutes unless you type your password at an external link.',
        steps: [
          { label: 'Step 1', detail: 'Spot red flags: artificial urgency, unfamiliar sender domain, and request to enter credentials via an emailed link.' },
          { label: 'Step 2', detail: 'Do NOT click the link or reply; use the approved IT phishing-report button or contact the IT helpdesk directly.' },
        ],
        outcome: 'Blocks a deceptive credential-harvesting attempt without exposing accounts.',
        educationalNote: 'Fictional placeholder domain (.test) used safely for training.',
      },
    ],
    tables: [
      {
        id: 'tbl-092-phish',
        caption: 'Common Workplace Cybersecurity Red Flags & Defensive Actions',
        headers: ['Warning Sign', 'Safe Defensive Response', 'Unsafe Mistake'],
        rows: [
          ['Urgent password-reset email', 'Report to IT; navigate only via bookmarked portal', 'Clicking emailed link & typing password'],
          ['Unexpected MFA approval prompt', 'Deny prompt and notify IT security immediately', 'Tapping "Approve" to stop repeated notifications'],
          ['Sudden EFT/bank change email', 'Verify independently using a known trusted phone number', 'Updating payment routing from email alone'],
          ['Unsecured public Wi-Fi', 'Wait or use organization-approved VPN/device', 'Accessing billing portals over open café Wi-Fi'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-security-incident', 'term-technical-safeguard', 'term-confidentiality', 'term-availability'],
    terminologyHighlights: [
      { abbr: 'MFA', term: 'Multi-Factor Authentication', note: 'Requires two or more independent proofs of identity before granting access.' },
      { abbr: 'Phishing', term: 'Deceptive Social Engineering', note: 'Fake messages designed to trick people into sharing passwords, access, or money.' },
    ],
    relatedLessons: ['ule-091', 'ule-093'],
    assessmentReferences: ['asmt-11-compliance-audit-risk'],
    flashcards: [
      { id: 'fc-092-1', front: 'If you accidentally click a suspicious link at work, should you stay quiet out of embarrassment?', back: 'No—report it immediately to IT/security so they can contain any potential risk fast.', category: 'Cybersecurity' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-092-1',
        prompt: 'You receive an unexpected email asking you to urgently update a clinic’s remittance bank account using an attached form. What should you do?',
        options: [
          'Do not open the attachment or update anything; verify independently through known trusted contacts and notify IT/compliance.',
          'Immediately enter the new bank routing details to avoid delayed payments.',
          'Reply to the sender asking if they are a scammer.',
          'Forward the email to your personal account to inspect later.',
        ],
        correctIndex: 0,
        explanation: 'Independent out-of-band verification and reporting protect against payment-diversion fraud.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_HHS_SECURITY, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH7_MD26,
  },
  {
    lessonId: 'ule-093',
    slug: 'hipaa-breaches-privacy-incidents-reporting',
    title: 'HIPAA Breaches, Privacy Incidents and Reporting Workflows',
    summary:
      'Distinguishes everyday privacy/security incidents from formally determined reportable breaches, walks through factual internal escalation steps, and deliberately avoids inventing universal notification deadlines.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-26',
      domainSlug: 'hipaa-privacy-security-compliance-fwa',
      domainTitle: 'HIPAA, Privacy, Security, Compliance, Fraud and Abuse Prevention',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-26-a',
      topicId: 'top-26-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Not every privacy or security incident is automatically a reportable breach—front-line staff must contain facts safely and escalate immediately so qualified privacy officers can evaluate obligations under official current law.',
    learningObjectives: [
      'Differentiate a privacy incident, a security incident, and a formally determined breach.',
      'List the factual details staff should preserve when submitting an internal incident report.',
      'Explain why front-line staff never decide notification deadlines or hide events.',
    ],
    whatYouShouldStudyFirst: 'Review Healthcare Data Security, Cybersecurity and Incident Awareness (ule-092).',
    whatComesNext: 'Continue to Fraud, Waste and Abuse in Healthcare Billing (ule-094).',
    prerequisites: ['ule-092'],
    previousLessonId: 'ule-092',
    nextLessonId: 'ule-094',
    explanations: {
      simple: {
        heading: 'Report Quickly—Let Specialists Decide',
        body: 'If you send a fax to the wrong clinic or lose a printed sheet, tell the privacy team right away with just the facts. Do not try to hide it, and do not guess legal rules yourself.',
      },
      beginner: {
        heading: 'Incident vs. Breach Explained',
        body: 'An incident is any suspected slip-up or unwanted event (like a misrouted letter or suspicious login alert). A breach is a more serious determination made AFTER qualified privacy/security officers formally assess whether unsecured PHI was compromised.',
        keyPoints: [
          'Report facts immediately: who, what, when, where, and what containment step was taken.',
          'Keep incident reports inside approved internal systems—do not email full PHI around asking coworkers.',
          'Never invent or guess legal notification deadlines; consult official current HHS OCR guidance and counsel.',
        ],
      },
      intermediate: {
        heading: 'Factual Internal Escalation Workflow',
        body: 'A disciplined incident workflow moves smoothly: (1) Observe & contain safely, (2) Preserve objective facts, (3) Escalate promptly to Privacy/Security Officer, (4) Support formal risk assessment, and (5) Implement approved remediation/training.',
        keyPoints: [
          'Containment examples: politely ask an unintended fax recipient to destroy/return per Privacy Officer guidance.',
          'Do NOT independently notify patients or regulators unless formally authorized by Privacy/Legal.',
        ],
      },
      professional: {
        heading: 'Managing Incident Documentation & Non-Retaliation',
        body: 'Supervisors reinforce a blame-free, no-retaliation reporting culture so staff surface errors in minutes rather than days—critical because formal assessments and statutory reviews depend on accurate discovery dates.',
        operationalFocus: [
          'Log incident discovery timestamps accurately in the internal compliance tracker.',
          'Route external notifications strictly through the Privacy Officer and Legal Counsel.',
        ],
      },
      expert: {
        heading: 'Official Determination Boundaries',
        body: 'Federal Breach Notification assessments evaluate structured risk factors alongside any applicable stricter state notice statutes and vendor BAAs. Educational materials deliberately avoid quoting fixed universal deadlines to prevent stale or misapplied compliance advice.',
        strategicConsiderations: [
          'Verify all current federal and state breach-notification requirements directly via HHS OCR and qualified counsel.',
          'Track recurring minor incidents (e.g., wrong-fax events) as systemic QA signals before a major breach happens.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-093-1',
        title: 'Escalation Flow: Incident to Formal Review',
        blocks: [
          { type: 'diagram', diagramId: 'diag-093-incident' },
          { type: 'comparison-table', tableId: 'tbl-093-terms' },
          { type: 'glossary-ref', termIds: ['term-privacy-incident', 'term-security-incident', 'term-breach-notification-rule', 'term-phi'] },
          {
            type: 'key-takeaways',
            items: [
              'Report ALL suspected privacy or security incidents promptly and factually—never cover up mistakes.',
              'Only qualified privacy/security officers determine whether an event qualifies as a reportable breach.',
              'Verify current breach-notification rules and timelines directly with official federal/state guidance.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-093-1',
        title: 'Misdirected Fax Containing Fictional Claim Info',
        scenarioLabel: 'Fictional US Clinic Records Desk',
        context: 'A specialist realizes they keyed one wrong digit and faxed a fictional claim attachment to an unintended nearby office.',
        steps: [
          { label: 'Step 1', detail: 'Stops sending further pages and confirms the exact number dialed and document type (without copying PHI into chat).' },
          { label: 'Step 2', detail: 'Submits an immediate internal incident report to the Privacy Officer.' },
          { label: 'Step 3', detail: 'Follows the Privacy Officer’s approved steps for destruction confirmation and formal breach evaluation.' },
        ],
        outcome: 'Enables rapid containment, honest evaluation, and updated fax-verification habits.',
        educationalNote: 'Fictional workflow; contains no invented legal deadlines.',
      },
    ],
    tables: [
      {
        id: 'tbl-093-terms',
        caption: 'Distinguishing Incident Types from Formal Breach Determinations',
        headers: ['Term', 'Meaning', 'Front-Line Staff Role', 'Who Makes Final Legal Determination'],
        rows: [
          ['Privacy Incident', 'Unintended/suspected access, use, or disclosure of PHI', 'Contain safely & report objective facts immediately', 'Privacy Officer / Compliance'],
          ['Security Incident', 'Attempted or actual unauthorized system/login disruption', 'Avoid testing/deleting; alert IT security immediately', 'InfoSec / Security Officer'],
          ['Reportable Breach', 'Formally assessed qualifying compromise of unsecured PHI', 'Cooperate with approved follow-up & remediation', 'Privacy/Legal under official law'],
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-093-incident',
        kind: 'privacy-incident-vs-breach',
        title: 'Privacy Incident vs. Formal Breach Evaluation Flow',
        description: 'Four-stage conceptual workflow from observation/containment and internal reporting to formal assessment and approved remediation.',
        caption: 'Conceptual US workflow only. Consult official HHS OCR guidance and legal counsel—do not assume universal timelines.',
        accessibleSummary: 'Four connected stages showing: (1) Observe & Contain, (2) Internal Incident Report, (3) Formal Privacy/Security Officer Assessment (incident vs. reportable breach), and (4) Approved Notification & Remediation.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-privacy-incident', 'term-security-incident', 'term-breach-notification-rule', 'term-phi'],
    terminologyHighlights: [
      { abbr: 'PO', term: 'Privacy Officer', note: 'Designated official coordinating privacy policies, incident assessment, and authorized notices.' },
    ],
    relatedLessons: ['ule-091', 'ule-092', 'ule-095'],
    assessmentReferences: ['asmt-11-compliance-audit-risk'],
    flashcards: [
      { id: 'fc-093-1', front: 'Is every privacy incident automatically a reportable HIPAA breach?', back: 'No—qualified privacy/security officers formally assess the facts under current federal and state rules.', category: 'Incident Response' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-093-1',
        prompt: 'What should a billing coordinator do FIRST after noticing an accidental misdirected fax containing patient information?',
        options: [
          'Halt further transmission, note objective facts, and escalate immediately to the Privacy Officer.',
          'Wait a month to see if anyone complains.',
          'Send a personal apology message to the patient using an unapproved phone app.',
          'Delete the fax transmission log so there is no record.',
        ],
        correctIndex: 0,
        explanation: 'Immediate factual escalation enables proper containment, assessment, and compliant remediation.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_HHS_BREACH, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH7_MD26,
  },
  {
    lessonId: 'ule-094',
    slug: 'fraud-waste-abuse-healthcare-billing',
    title: 'Fraud, Waste and Abuse in Healthcare Billing',
    summary:
      'Explains the conceptual differences among honest clerical error, Waste, Abuse, and Fraud—highlighting common high-level red flags strictly for detection and compliance escalation, never evasion.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-26',
      domainSlug: 'hipaa-privacy-security-compliance-fwa',
      domainTitle: 'HIPAA, Privacy, Security, Compliance, Fraud and Abuse Prevention',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-26-b',
      topicId: 'top-26-2',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'Fraud involves intentional deception for improper gain, Abuse involves improper billing practices inconsistent with sound norms, Waste involves avoidable inefficiency—and billing teams escalate red flags factually without judging legal intent.',
    learningObjectives: [
      'Differentiate honest error, Waste, Abuse, and Fraud at a clear conceptual level.',
      'Recognize common billing red flags such as unsupported services, duplicate billing patterns, and upcoding concepts.',
      'Explain why billing specialists escalate patterns objectively rather than accusing coworkers or predicting legal penalties.',
    ],
    whatYouShouldStudyFirst: 'Review HIPAA Breaches, Privacy Incidents and Reporting Workflows (ule-093).',
    whatComesNext: 'Continue to Compliance Programs, Professional Ethics and Accountability (ule-095).',
    prerequisites: ['ule-093'],
    previousLessonId: 'ule-093',
    nextLessonId: 'ule-095',
    explanations: {
      simple: {
        heading: 'Mistake, Inefficiency, Bad Practice, or Intentional Deception',
        body: 'An honest typo happens by accident. Waste spends extra money or effort needlessly. Abuse uses careless or improper billing habits. Fraud crosses the line into lying on purpose to get paid unfairly.',
      },
      beginner: {
        heading: 'Recognizing Common FWA Concepts',
        body: 'Learning to spot red flags helps protect patients and clinics. Billing staff look for documentation matching billed services, watch for unintended duplicates, and avoid pressure to inflate charges.',
        keyPoints: [
          'Conceptually: upcoding means reporting a higher-paying level not supported by documentation.',
          'Duplicate billing means charging twice for the exact same service when only one occurred.',
          'Unbundling concepts involve improperly separating components intended to be reported together.',
        ],
      },
      intermediate: {
        heading: 'Why Billing Staff Focus on Facts—Not Legal Intent',
        body: 'A single unusual claim cannot prove fraud—intent is evaluated by qualified compliance, legal, or investigative authorities. Front-line specialists document objective anomalies (e.g., missing notes, repeated edits) and escalate safely.',
        keyPoints: [
          'Never invent code numbers, penalty dollar figures, or legal verdicts during reviews.',
          'Compare billing patterns against clinical documentation—never alter notes to fit a claim.',
        ],
      },
      professional: {
        heading: 'Preventive Billing Integrity Controls',
        body: 'RCM leaders combine pre-bill claim scrubbing, sample audits, clear coding-query channels, and transparent exception logs to catch waste, abuse, and potential intentional misconduct before claims leave the building.',
        operationalFocus: [
          'Investigate repetitive override reasons (e.g., bypassing duplicate warnings) routinely.',
          'Pair high-risk denial/refund spikes with independent compliance review.',
        ],
      },
      expert: {
        heading: 'FWA Prevention Governance',
        body: 'Effective US compliance programs map federal/state oversight themes (such as HHS OIG educational resources) directly into internal risk matrices while keeping legal conclusions strictly within counsel’s purview.',
        strategicConsiderations: [
          'Never share methods for evading payer edits or disguising unsupported claims.',
          'Track corrective repayments and root-cause remediation cleanly once validated by compliance leadership.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-094-1',
        title: 'Conceptual FWA Spectrum & Red Flags',
        blocks: [
          { type: 'diagram', diagramId: 'diag-094-fwa' },
          { type: 'comparison-table', tableId: 'tbl-094-fwa' },
          { type: 'glossary-ref', termIds: ['term-fraud', 'term-waste', 'term-abuse', 'term-upcoding', 'term-healthcare-compliance'] },
          {
            type: 'key-takeaways',
            items: [
              'Honest mistakes, Waste, Abuse, and Fraud sit on a spectrum separated conceptually by pattern and intent.',
              'Red flags include unsupported services, duplicate claims, missing documentation, and unexplained upcoding trends.',
              'Escalate objective facts to compliance—never judge legal guilt or alter clinical records.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-094-1',
        title: 'Escalating an Unsupported Billing Pattern',
        scenarioLabel: 'Fictional US Clinic Pre-Bill Review',
        context: 'A QA specialist checks five fictional draft claims and notices the billed level consistently appears higher than the attached brief clinical note supports.',
        steps: [
          { label: 'Step 1', detail: 'Holds the affected draft claims from submission—does not guess whether it was accidental or deliberate.' },
          { label: 'Step 2', detail: 'Documents the mismatch neutrally (encounter IDs, missing support) and escalates to coding leadership and compliance.' },
        ],
        outcome: 'Stops improper claims pre-submission and prompts objective coding/documentation review.',
        educationalNote: 'Fictional scenario; zero fabricated code assignments or legal penalties.',
      },
    ],
    tables: [
      {
        id: 'tbl-094-fwa',
        caption: 'Conceptual Comparison of Error, Waste, Abuse, and Fraud',
        headers: ['Category', 'Core Distinction', 'Illustrative Conceptual Example', 'Proper RCM Response'],
        rows: [
          ['Honest Error', 'Unintentional isolated mistake', 'One-time typo caught in review', 'Correct transparently & update checklist'],
          ['Waste', 'Avoidable inefficiency or overuse', 'Repeated unnecessary paper rework', 'Streamline workflow & eliminate duplication'],
          ['Abuse', 'Improper practice inconsistent with norms', 'Recurring unsupported service levels', 'Audit, retrain & escalate pattern to compliance'],
          ['Fraud', 'Intentional deception for improper gain', 'Knowingly billing fictitious visits', 'Preserve facts & escalate immediately to compliance'],
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-094-fwa',
        kind: 'fwa-intent-spectrum',
        title: 'Conceptual Spectrum: Error, Waste, Abuse & Fraud',
        description: 'Four-stage conceptual progression illustrating how operational practices differ from intentional deception—purely for educational recognition and escalation.',
        caption: 'Educational US concept only. Staff escalate facts; they do not adjudicate legal intent.',
        accessibleSummary: 'Four side-by-side stages progressing from Honest Error, to Waste, to Abuse, to Fraud, paired with a note that qualified authorities determine legal intent.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-fraud', 'term-waste', 'term-abuse', 'term-upcoding', 'term-healthcare-compliance'],
    terminologyHighlights: [
      { abbr: 'FWA', term: 'Fraud, Waste, and Abuse', note: 'Umbrella term for improper billing, inefficiency, and intentional deception risks.' },
    ],
    relatedLessons: ['ule-088', 'ule-095', 'ule-098'],
    assessmentReferences: ['asmt-11-compliance-audit-risk'],
    flashcards: [
      { id: 'fc-094-1', front: 'Which FWA category conceptually involves intentional deception to obtain an improper payment?', back: 'Fraud.', category: 'FWA' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-094-1',
        prompt: 'A billing specialist spots a repeated pattern of claims billed for services with no supporting clinical documentation. What is the right action?',
        options: [
          'Hold/flag the claims, document objective observations, and escalate through compliance/supervisory channels.',
          'Add invented clinical text to make the claim pass payer review.',
          'Accuse the physician of committing a felony in a public team chat.',
          'Ignore it because nobody else complained yet.',
        ],
        correctIndex: 0,
        explanation: 'Never falsify notes or make legal accusations—escalate factual findings so qualified compliance/coding leaders can review.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_OIG_FWA, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH7_MD26,
  },
  {
    lessonId: 'ule-095',
    slug: 'compliance-programs-ethics-accountability',
    title: 'Compliance Programs, Professional Ethics and Accountability',
    summary:
      'Summarizes core elements of an effective US healthcare compliance program at a conceptual level—policies, oversight, training, open communication, monitoring, response, and professional ethics—bridging directly into auditing and QA.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-26',
      domainSlug: 'hipaa-privacy-security-compliance-fwa',
      domainTitle: 'HIPAA, Privacy, Security, Compliance, Fraud and Abuse Prevention',
      departmentGroup: 'Payers, Compliance & Quality',
      categoryId: 'cat-26-b',
      topicId: 'top-26-2',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Structured healthcare compliance programs combine clear written standards, designated oversight, training, safe reporting lines, monitoring/auditing, fair accountability, and timely corrective action.',
    learningObjectives: [
      'Outline the core building blocks commonly recognized in effective US healthcare compliance programs.',
      'Connect everyday professional ethics—honesty, objectivity, and confidentiality—to RCM accountability.',
      'Explain why compliance depends on ongoing auditing and corrective action (transitioning to md-27).',
    ],
    whatYouShouldStudyFirst: 'Review Fraud, Waste and Abuse in Healthcare Billing (ule-094).',
    whatComesNext: 'Continue to Introduction to Healthcare Billing Audits (ule-096).',
    prerequisites: ['ule-094'],
    previousLessonId: 'ule-094',
    nextLessonId: 'ule-096',
    explanations: {
      simple: {
        heading: 'How Organizations Keep Integrity Strong',
        body: 'Good clinics do not wait for trouble. They write clear rules, pick a leader to oversee compliance, train staff regularly, make it safe to report concerns, check their work, and fix gaps promptly.',
      },
      beginner: {
        heading: 'Core Program Elements',
        body: 'At a high level, effective US compliance programs rely on seven widely cited themes (referencing official HHS OIG educational guidance—verify current wording directly): policies, oversight, training, communication, monitoring/auditing, consistent standards, and prompt corrective response.',
        keyPoints: [
          'Every employee should know how to ask a compliance question or report a concern safely.',
          'Training works best when paired with real everyday workflow examples.',
        ],
      },
      intermediate: {
        heading: 'Personal Accountability & Ethical Choices',
        body: 'Professional ethics guide choices when no supervisor is watching: refusing to alter dates, protecting patient dignity, acknowledging errors honestly, and resisting pressure to bypass review steps.',
        keyPoints: [
          'Confidentiality applies to coworkers and business records as well as patients.',
          'Consistent enforcement means standards apply fairly regardless of role or seniority.',
        ],
      },
      professional: {
        heading: 'Linking Compliance to QA & Auditing',
        body: 'A compliance binder sitting on a shelf is ineffective without evidence of ongoing execution: training logs, periodic billing audits, tracked issue logs, and closed-loop Corrective Action Plans (CAPs).',
        operationalFocus: [
          'Schedule recurring refresher huddles for high-risk areas (privacy, adjustments, duplicates).',
          'Keep audit findings constructive and anchored in documented criteria.',
        ],
      },
      expert: {
        heading: 'Sustainable Governance & Ethical Culture',
        body: 'Leadership tone sets the ceiling for compliance effectiveness. Measuring "speak-up safety," remediation timeliness, and recurring-error reduction signals maturity far better than passive checklist completion.',
        strategicConsiderations: [
          'Review organizational compliance program design directly against current HHS OIG General Compliance Program Guidance with counsel.',
          'Maintain strict separation between educational training portals and formal legal advice.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-095-1',
        title: 'Foundations of an Effective Compliance Program',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-095-elements' },
          { type: 'glossary-ref', termIds: ['term-healthcare-compliance', 'term-corrective-action', 'term-billing-audit', 'term-fraud'] },
          {
            type: 'key-takeaways',
            items: [
              'Effective programs pair written standards and leadership oversight with safe reporting, training, monitoring, and corrective action.',
              'Personal integrity and honest escalation matter at every career level.',
              'Compliance transitions directly into structured auditing, QA, and risk management (md-27).',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-095-1',
        title: 'Turning an Ethical Concern into Constructive Action',
        scenarioLabel: 'Fictional US Revenue Cycle Team',
        context: 'A newly hired specialist feels pressured by a peer to skip documentation checks before month-end close.',
        steps: [
          { label: 'Step 1', detail: 'Politely declines to bypass the required verification step and follows written SOP.' },
          { label: 'Step 2', detail: 'Raises the process-pressure concern calmly through the manager or anonymous compliance line.' },
        ],
        outcome: 'Protects claim integrity and encourages leadership to balance month-end workload safely.',
        educationalNote: 'Fictional ethical workplace scenario only.',
      },
    ],
    tables: [
      {
        id: 'tbl-095-elements',
        caption: 'High-Level Building Blocks of Healthcare Compliance Programs (Conceptual Summary)',
        headers: ['Element', 'Plain-English Purpose', 'Everyday RCM Example'],
        rows: [
          ['Written Standards', 'Set clear expectations & ethical rules', 'Code of conduct & billing SOPs'],
          ['Oversight & Leadership', 'Assign accountable ownership', 'Compliance officer & leadership committee'],
          ['Education & Training', 'Build practical role-based skills', 'Annual privacy & billing-integrity refreshers'],
          ['Safe Communication', 'Enable questions & concern reporting', 'Hotline & non-retaliatory escalation desk'],
          ['Monitoring & Auditing', 'Verify workflows match rules in practice', 'Sample pre-bill & post-bill audits (md-27)'],
          ['Consistent Accountability', 'Apply standards fairly across roles', 'Clear coaching & sanction policies'],
          ['Response & Remediation', 'Fix findings & prevent recurrence', 'Documented Corrective Action Plans (CAPs)'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-healthcare-compliance', 'term-corrective-action', 'term-billing-audit', 'term-fraud'],
    terminologyHighlights: [
      { abbr: 'CAP', term: 'Corrective Action Plan', glossaryId: 'term-corrective-action', note: 'Structured plan assigning owners, fixes, and re-audit verification to close findings.' },
    ],
    relatedLessons: ['ule-088', 'ule-094', 'ule-096'],
    assessmentReferences: ['asmt-11-compliance-audit-risk'],
    flashcards: [
      { id: 'fc-095-1', front: 'Why are non-retaliatory reporting lines essential inside a compliance program?', back: 'They encourage staff to surface errors and concerns early before minor issues grow into major harm.', category: 'Ethics' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-095-1',
        prompt: 'Which element ensures that a compliance program does NOT stop at writing a manual?',
        options: [
          'Ongoing monitoring, auditing, and documented corrective action when gaps are found.',
          'Locking the manual in a drawer forever.',
          'Skipping staff training to save time.',
          'Never tracking recurring billing errors.',
        ],
        correctIndex: 0,
        explanation: 'Active monitoring, auditing, and remediation verify real-world execution and drive continuous improvement.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_OIG_FWA, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH7_MD26,
  },
];
