import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH4 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending EDI & Claims Operations Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-23',
  nextReview: '2027-06-23',
  changeNote:
    'Authored in Curriculum Batch 4 (Prompt 14). United States-specific conceptual overview; zero unverified X12 implementation specs or legal advice.',
  reviewChecklistComplete: true,
};

const CIT_HHS_HIPAA = {
  id: 'cit-b4-hhs-hipaa',
  title: 'HHS Administrative Simplification / HIPAA Overview',
  publisher: 'U.S. Department of Health & Human Services',
  url: 'https://www.hhs.gov/hipaa/index.html',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-23',
  notes: 'Educational reference only; NOT legal advice. Verify regulatory requirements via official HHS/CMS guidance.',
};

const CIT_CMS_EDI = {
  id: 'cit-b4-cms-edi',
  title: 'CMS Electronic Data Interchange & Administrative Simplification',
  publisher: 'Centers for Medicare & Medicaid Services',
  url: 'https://www.cms.gov/priorities/key-initiatives/burden-reduction/administrative-simplification',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-23',
  notes: 'Official CMS entry point. Technical implementation guides require authorized access.',
};

const CIT_ACADEMY_US = {
  id: 'cit-b4-academy-edi',
  title: 'Global RCM Academy Original Educational Synthesis',
  publisher: 'Global RCM Academy',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-23',
  notes: 'Original illustrative workflow synthesis; zero proprietary technical specifications reproduced.',
};

/**
 * Curriculum Batch 4 — Part B:
 * - md-16: EDI, HIPAA Transactions & Clearinghouses (ule-047..ule-051)
 * - md-17: Claim Scrubbing, Submission, Rejections & Corrections (ule-052..ule-055)
 * All lessons are United States-specific conceptual overviews.
 */
export const LESSONS_BATCH4_EDI_AND_SCRUBBING: UniversalLessonRecord[] = [
  // =========================================================================
  // DOMAIN md-16: EDI, HIPAA TRANSACTIONS & CLEARINGHOUSES (ule-047..ule-051)
  // =========================================================================
  {
    lessonId: 'ule-047',
    slug: 'introduction-to-edi-in-healthcare',
    title: 'Introduction to EDI in Healthcare',
    summary:
      'Explains what Electronic Data Interchange (EDI) is, why standardized digital exchange replaced most paper claims in the United States, and how software automates administrative messages.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-16',
      domainSlug: 'edi-hipaa-transactions-clearinghouses',
      domainTitle: 'Electronic Data Interchange, HIPAA Transactions and Clearinghouses',
      departmentGroup: 'Claims & Electronic Exchange',
      categoryId: 'cat-16-a',
      topicId: 'top-16-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 15,
    oneLineDefinition:
      'Electronic Data Interchange (EDI) is the computer-to-computer exchange of healthcare administrative data—such as claims, eligibility checks, and payment notices—in standardized machine-readable formats.',
    learningObjectives: [
      'Define EDI in plain language and compare it with paper/fax administrative workflows.',
      'List operational benefits of standardized electronic claims (speed, accuracy, tracking).',
      'Recognize that EDI formats carry structured data—never arbitrary emails or screenshots.',
    ],
    whatYouShouldStudyFirst: 'Review Professional vs. Institutional Billing and Claim Selection (ule-046).',
    whatComesNext: 'Continue to Healthcare Administrative Transactions and Purpose (ule-048).',
    prerequisites: ['ule-046'],
    previousLessonId: 'ule-046',
    nextLessonId: 'ule-048',
    explanations: {
      simple: {
        heading: 'A Shared Digital Language Between Computers',
        body: 'Instead of printing a claim, mailing it in an envelope, and waiting for a clerk to re-type it, EDI lets a clinic’s computer send a neatly packaged digital message straight to a payer’s computer.',
      },
      beginner: {
        heading: 'Why Healthcare Depends on EDI',
        body: 'US clinics and hospitals process millions of transactions every day. Standardized EDI lowers re-keying errors, shortens delivery time, and generates automatic digital receipts.',
        keyPoints: [
          'Replaces slow, error-prone manual mailing for routine claims and remittances.',
          'Uses strict standardized formats so different software vendors understand each field.',
          'Requires secure transmission and approved trading partner setup.',
        ],
      },
      intermediate: {
        heading: 'Structured Exchange & Error Detection',
        body: 'Because EDI enforces rigid structure, missing or malformed fields trigger fast automated rejections rather than vanishing quietly inside a paper mailroom.',
        keyPoints: [
          'Faster feedback helps teams fix issues well inside timely filing windows.',
          'Electronic attachments/documentation may still accompany specific exception claims.',
        ],
      },
      professional: {
        heading: 'EDI Reliability as an Operational Control',
        body: 'Billing teams rely on clean EDI pipelines for daily cash flow—monitoring rejected files, expired enrollments, and trading-partner downtime proactively.',
        operationalFocus: [
          'Confirm outbound electronic claim counts match daily clearinghouse receipts.',
          'Protect sensitive ePHI transmitted through EDI connections.',
        ],
      },
      expert: {
        heading: 'Coexistence of Legacy EDI and Modern APIs',
        body: 'While US healthcare administrative standards remain heavily grounded in X12 EDI, evolving interoperability APIs increasingly complement real-time eligibility and prior authorization workflows.',
        strategicConsiderations: [
          'Stay current with official CMS Administrative Simplification notices and adopted versions.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-47-compare',
        title: 'Paper Mail vs. Standardized EDI',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule047-paper-edi' },
          { type: 'glossary-ref', termIds: ['term-edi', 'term-electronic-claim', 'term-x12'] },
          {
            type: 'key-takeaways',
            items: [
              'EDI exchanges structured administrative data directly between computer systems.',
              'Standardization reduces manual re-keying errors and accelerates receipt tracking.',
              'Structured validation surfaces errors quickly—before payer adjudication begins.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule047-paper-edi',
        caption: 'Paper Mailing vs. Electronic Data Interchange (Conceptual)',
        headers: ['Dimension', 'Paper Claim Workflow', 'EDI Electronic Workflow'],
        rows: [
          ['Delivery Speed', 'Days in postal transit', 'Near-instant file transmission'],
          ['Data Accuracy', 'Re-keying/scanning risk at payer', 'Direct structured computer parsing'],
          ['Receipt Proof', 'Limited without certified mail', 'Automated layered acknowledgements'],
          ['Error Visibility', 'Weeks later via returned mail', 'Often within hours via front-end receipt'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-edi', 'term-electronic-claim', 'term-x12'],
    terminologyHighlights: [
      { abbr: 'EDI', term: 'Electronic Data Interchange', note: 'Standardized computer-to-computer exchange of business/healthcare transactions.' },
    ],
    relatedLessons: ['ule-048', 'ule-049', 'ule-050'],
    assessmentReferences: ['asmt-08-claims-edi-submission'],
    flashcards: [
      { id: 'fc-047-1', front: 'What is EDI in healthcare?', back: 'Computer-to-computer exchange of administrative data (claims, eligibility, remittances) in standardized formats.', category: 'EDI' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-047-1',
        prompt: 'Which advantage does standardized EDI most directly provide over mailing paper claims?',
        options: [
          'Faster transmission with automated receipt tracking and fewer manual re-keying errors',
          'Guaranteed approval of non-covered services',
          'Eliminating the need for clinical documentation',
          'Replacing payer contracts altogether',
        ],
        correctIndex: 0,
        explanation: 'EDI speeds delivery, eliminates manual re-typing, and returns structured acknowledgements.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_EDI, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH4,
  },
  {
    lessonId: 'ule-048',
    slug: 'healthcare-administrative-transactions-purpose',
    title: 'Healthcare Administrative Transactions and Purpose',
    summary:
      'High-level conceptual map of the primary US healthcare administrative transaction families (837, 835, 270/271, 276/277, 278) without inventing unverified X12 implementation specs.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-16',
      domainSlug: 'edi-hipaa-transactions-clearinghouses',
      domainTitle: 'Electronic Data Interchange, HIPAA Transactions and Clearinghouses',
      departmentGroup: 'Claims & Electronic Exchange',
      categoryId: 'cat-16-a',
      topicId: 'top-16-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'US healthcare administrative transactions group recurring messages—claims, payments, eligibility, claim status, and prior authorization—into standardized conceptual transaction numbers.',
    learningObjectives: [
      'Match major US administrative transaction numbers (837, 835, 270/271, 276/277, 278) to their plain-language purpose.',
      'Explain why 837P and 837I correspond to professional and institutional claims respectively.',
      'Distinguish conceptual knowledge from licensed technical X12 implementation guides.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to EDI in Healthcare (ule-047).',
    whatComesNext: 'Continue to HIPAA Administrative Transaction Standards (ule-049).',
    prerequisites: ['ule-047'],
    previousLessonId: 'ule-047',
    nextLessonId: 'ule-049',
    explanations: {
      simple: {
        heading: 'Different Form Numbers for Different Questions',
        body: 'In US healthcare computers, each common conversation has its own nickname: asking if insurance is active (270/271), sending a claim (837), checking claim status (276/277), asking for pre-approval (278), and receiving the payment explanation (835).',
      },
      beginner: {
        heading: 'The Five Everyday Transaction Families',
        body: 'Knowing the high-level purpose of these transaction labels helps billers read clearinghouse dashboards and talk accurately with vendors and payers.',
        keyPoints: [
          '837: Electronic claim (837P professional / 837I institutional).',
          '835: Electronic Remittance Advice (ERA) payment & adjustment details.',
          '270/271: Eligibility inquiry / response pair.',
          '276/277: Claim status inquiry / response pair.',
          '278: Health care services review / prior authorization concept.',
        ],
      },
      intermediate: {
        heading: 'Pairing Inquiries With Responses',
        body: 'Front-end and AR teams depend on paired transactions—sending an inquiry (270 or 276) and interpreting the corresponding response (271 or 277) inside Practice Management workflows.',
        keyPoints: [
          'Verify exact adopted technical specifications through official licensed X12 guides.',
          'Never invent segment codes, loop numbers, or proprietary field specs from memory.',
        ],
      },
      professional: {
        heading: 'Using Transaction Labels in Vendor Escalations',
        body: 'When troubleshooting a broken payer connection, specifying the exact transaction type (e.g., "835 ERA enrolled but not delivering") speeds technical resolution.',
        operationalFocus: [
          'Confirm each payer enrollment covers outbound claims AND inbound acknowledgements/ERA.',
        ],
      },
      expert: {
        heading: 'End-to-End Transaction Orchestration',
        body: 'Mature RCM operations automate real-time 270/271 checks pre-visit, nightly 837 claim releases, automated 276/277 status sweeps on aging AR, and auto-posted 835 remittances.',
        strategicConsiderations: [
          'Track EDI transaction adoption and payer response completeness quarterly.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-48-table',
        title: 'Conceptual Map of Core US Transaction Families',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule048-tx' },
          {
            type: 'warning-compliance',
            title: 'No Unverified Technical X12 Specifications',
            body: 'This overview explains transaction PURPOSE only. It does NOT reproduce licensed X12 implementation guides, loop/segment schemas, or unverified version rules.',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-x12', 'term-edi', 'term-era', 'term-electronic-claim'] },
          {
            type: 'key-takeaways',
            items: [
              '837 sends claims (837P professional, 837I institutional); 835 returns remittance details.',
              '270/271 checks eligibility; 276/277 checks claim status; 278 handles authorization review.',
              'Detailed file implementation specs must always come from authorized official standards guides.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule048-tx',
        caption: 'Core US Healthcare Administrative Transactions (Conceptual Purpose)',
        headers: ['Transaction Label', 'Direction', 'Plain-Language Purpose'],
        rows: [
          ['837P / 837I', 'Provider → Payer', 'Electronic claim submission (Professional / Institutional)'],
          ['835', 'Payer → Provider', 'Electronic Remittance Advice (payment & adjustment breakdown)'],
          ['270 / 271', 'Provider ↔ Payer', 'Eligibility & benefits inquiry (270) and response (271)'],
          ['276 / 277', 'Provider ↔ Payer', 'Claim status inquiry (276) and response (277)'],
          ['278', 'Provider ↔ Payer', 'Prior authorization / services review request & response'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-x12', 'term-edi', 'term-era', 'term-electronic-claim'],
    terminologyHighlights: [],
    relatedLessons: ['ule-047', 'ule-049', 'ule-051'],
    assessmentReferences: ['asmt-08-claims-edi-submission'],
    flashcards: [
      { id: 'fc-048-1', front: 'Which US transaction represents the Electronic Remittance Advice (ERA)?', back: '835 (payer-to-provider payment and adjustment notice).', category: 'EDI Transactions' },
      { id: 'fc-048-2', front: 'Which transaction pair handles eligibility inquiry and response?', back: '270 (inquiry) and 271 (response).', category: 'EDI Transactions' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-048-1',
        prompt: 'A billing team wants to send an automated claim status check to a payer. Which transaction pair conceptually applies?',
        options: ['276 / 277', '835 only', '270 / 271', 'Paper UB-04'],
        correctIndex: 0,
        explanation: '276 submits a claim status inquiry and 277 returns the payer’s claim status response.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_EDI, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH4,
  },
  {
    lessonId: 'ule-049',
    slug: 'hipaa-administrative-transaction-standards',
    title: 'HIPAA Administrative Transaction Standards',
    summary:
      'Explains conceptually how HIPAA Administrative Simplification establishes uniform US standards, code sets, identifiers, and security expectations—strictly educational, not legal advice.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-16',
      domainSlug: 'edi-hipaa-transactions-clearinghouses',
      domainTitle: 'Electronic Data Interchange, HIPAA Transactions and Clearinghouses',
      departmentGroup: 'Claims & Electronic Exchange',
      categoryId: 'cat-16-a',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'In the United States, HIPAA Administrative Simplification establishes uniform federal standards for electronic administrative transactions, code sets, unique identifiers, and privacy/security safeguards.',
    learningObjectives: [
      'Summarize the goals of HIPAA Administrative Simplification conceptually.',
      'Explain why standardized identifiers (like NPI) and adopted code sets matter in electronic exchange.',
      'Recognize the boundary between educational overviews and formal legal/compliance counsel.',
    ],
    whatYouShouldStudyFirst: 'Review Healthcare Administrative Transactions and Purpose (ule-048).',
    whatComesNext: 'Continue to Healthcare Clearinghouses and Claim Routing (ule-050).',
    prerequisites: ['ule-048'],
    previousLessonId: 'ule-048',
    nextLessonId: 'ule-050',
    explanations: {
      simple: {
        heading: 'One National Rulebook for Digital Healthcare Forms',
        body: 'Before uniform standards, every insurance company could demand a totally different digital layout. HIPAA’s administrative rules set one common rulebook so clinics do not have to build hundreds of incompatible claim formats.',
      },
      beginner: {
        heading: 'Four Pillars of Administrative Simplification',
        body: 'HIPAA administrative rules cover far more than privacy notices—they also standardize transactions, medical code sets, identifiers (such as NPI), and electronic safeguards.',
        keyPoints: [
          'Standard Transactions: uniform electronic claim, remittance, and inquiry formats.',
          'Standard Code Sets: adopted diagnosis and procedure/supply coding systems.',
          'Standard Identifiers: consistent provider identifiers (e.g., NPI).',
          'Privacy & Security Safeguards: protecting patient health information in transit and storage.',
        ],
      },
      intermediate: {
        heading: 'Trading Partners & Covered Entities',
        body: 'Covered entities (providers transmitting standard electronic transactions, health plans, and clearinghouses) must comply with adopted transaction rules and protect PHI during exchange.',
        keyPoints: [
          'Always verify current adopted rules and effective dates through HHS and CMS.',
          'Business Associate Agreements and Trading Partner setups support governed exchange.',
        ],
      },
      professional: {
        heading: 'Operational Compliance Awareness',
        body: 'Front-line staff help uphold standards by transmitting claims only through approved secure channels, never emailing unencrypted PHI or raw claim files externally.',
        operationalFocus: [
          'Escalate potential privacy or unapproved data-sharing events immediately to compliance.',
        ],
      },
      expert: {
        heading: 'Regulatory Change Readiness',
        body: 'Compliance and IT leaders track HHS/CMS rulemaking calendars, version transitions, and interoperability updates early so vendor upgrades and testing complete before deadlines.',
        strategicConsiderations: [
          'Coordinate legal, compliance, and IT sign-off—never interpret regulations solely from blog summaries.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-49-pillars',
        title: 'Administrative Simplification Scope (Educational Summary)',
        blocks: [
          {
            type: 'warning-compliance',
            title: 'Educational Overview — Not Legal Advice',
            body: 'This lesson provides general educational orientation only and is NOT legal, regulatory, or compliance advice. Consult official HHS/CMS publications and qualified legal counsel for binding obligations.',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-hipaa', 'term-x12', 'term-trading-partner', 'term-npi'] },
          {
            type: 'key-takeaways',
            items: [
              'HIPAA Administrative Simplification standardizes transactions, code sets, identifiers, and safeguards.',
              'Standardization lowers friction between providers, clearinghouses, and health plans.',
              'Always verify legal and compliance obligations directly through official HHS/CMS guidance.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-hipaa', 'term-x12', 'term-trading-partner', 'term-npi'],
    terminologyHighlights: [
      { abbr: 'HIPAA', term: 'Health Insurance Portability and Accountability Act', note: 'US federal framework covering privacy, security, and administrative transaction standards.' },
    ],
    relatedLessons: ['ule-048', 'ule-050', 'ule-051'],
    assessmentReferences: ['asmt-08-claims-edi-submission'],
    flashcards: [
      { id: 'fc-049-1', front: 'Does HIPAA cover only patient privacy?', back: 'No—HIPAA Administrative Simplification also covers standardized electronic transactions, code sets, identifiers, and security.', category: 'HIPAA' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-049-1',
        prompt: 'Which action violates basic HIPAA-aligned electronic claim hygiene?',
        options: [
          'Emailing an unencrypted spreadsheet of patient claim records to a personal account',
          'Transmitting claims via an approved encrypted clearinghouse connection',
          'Using a valid NPI on an electronic professional claim',
          'Escalating a suspected privacy issue to the compliance officer',
        ],
        correctIndex: 0,
        explanation: 'Unencrypted transmission of protected health information (PHI) outside approved secure channels creates serious privacy/security risk.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_HHS_HIPAA, CIT_CMS_EDI],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH4,
  },
  {
    lessonId: 'ule-050',
    slug: 'healthcare-clearinghouses-claim-routing',
    title: 'Healthcare Clearinghouses and Claim Routing',
    summary:
      'Explains how US clearinghouses translate nonstandard/standard files, scrub claim syntax, route outbound batches across hundreds of payer IDs, and return acknowledgements and ERAs.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-16',
      domainSlug: 'edi-hipaa-transactions-clearinghouses',
      domainTitle: 'Electronic Data Interchange, HIPAA Transactions and Clearinghouses',
      departmentGroup: 'Claims & Electronic Exchange',
      categoryId: 'cat-16-a',
      topicId: 'top-16-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'A healthcare clearinghouse is a specialized intermediary that validates, converts, and routes electronic administrative transactions between providers and multiple payers.',
    learningObjectives: [
      'Describe the hub role of a clearinghouse connecting one provider system to many payers.',
      'Explain key clearinghouse functions: translation, syntax scrubbing, payer ID routing, and return tracking.',
      'Recognize why clearinghouse acceptance does NOT guarantee payer payment.',
    ],
    whatYouShouldStudyFirst: 'Review HIPAA Administrative Transaction Standards (ule-049).',
    whatComesNext: 'Continue to EDI Files, Acknowledgements and Transaction Monitoring (ule-051).',
    prerequisites: ['ule-049'],
    previousLessonId: 'ule-049',
    nextLessonId: 'ule-051',
    explanations: {
      simple: {
        heading: 'A Smart Digital Post Office for Claims',
        body: 'Instead of a clinic building separate digital pipes to 50 different insurance companies, it sends one batch to a clearinghouse—which checks the envelopes, catches obvious typos, delivers each claim to the right payer, and brings back the receipts.',
      },
      beginner: {
        heading: 'What Clearinghouses Actually Do',
        body: 'Clearinghouses translate files, run front-end validation edits, route claims by payer ID, and forward acknowledgements and electronic remittances back to the clinic.',
        keyPoints: [
          'Reduces point-to-point technical connections between providers and payers.',
          'Catches missing fields and formatting mistakes BEFORE claims reach payer adjudication.',
          'Accepted at the clearinghouse ≠ approved or paid by the health plan.',
        ],
      },
      intermediate: {
        heading: 'Payer ID Accuracy & Enrollment Setup',
        body: 'Selecting the wrong payer routing ID sends a claim to the wrong destination even if the patient’s printed card name looks similar. Trading-partner enrollment must match the exact clearinghouse link.',
        keyPoints: [
          'Verify payer IDs directly on clearinghouse directories during insurance setup.',
          'Track both clearinghouse-level and downstream payer-level acknowledgements.',
        ],
      },
      professional: {
        heading: 'Daily Portal Monitoring',
        body: 'Effective billing teams review clearinghouse dashboards daily—never assuming "zero emails" means all claims arrived safely.',
        operationalFocus: [
          'Work front-end clearinghouse rejection queues every business day to protect timely filing.',
          'Save batch confirmation IDs for audit and dispute verification.',
        ],
      },
      expert: {
        heading: 'Clearinghouse Resilience & Secondary Connections',
        body: 'Larger health systems evaluate uptime SLAs, secondary routing pathways, audit logging, and ERA delivery reliability across clearinghouse agreements to guard cash flow against intermediary disruptions.',
        strategicConsiderations: [
          'Test fallback routing procedures and monitor mean time to acknowledgement by payer.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-50-routing',
        title: 'Provider → Clearinghouse → Payer Claim Routing',
        blocks: [
          { type: 'diagram', diagramId: 'diag-ule050-routing' },
          { type: 'glossary-ref', termIds: ['term-clearinghouse', 'term-trading-partner', 'term-edi', 'term-acknowledgement'] },
          {
            type: 'key-takeaways',
            items: [
              'Clearinghouses validate, translate, and route claims across multiple payers.',
              'Incorrect payer IDs misroute claims even when clinical coding is valid.',
              'Clearinghouse acceptance never guarantees adjudication approval or payment.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [
      {
        id: 'diag-ule050-routing',
        kind: 'clearinghouse-routing-flow',
        title: 'Provider → Clearinghouse → Payer Claim Routing',
        description: 'Shows outbound claim batch validation/routing and inbound return paths for acknowledgements and ERAs.',
        caption: 'Conceptual United States clearinghouse hub diagram.',
        accessibleSummary: 'Provider PM/EHR sends outbound batches to the Clearinghouse intermediary hub, which translates, scrubs, and routes claims to Medicare/Medicaid and commercial plans, returning acknowledgements, rejections, and ERAs.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-clearinghouse', 'term-trading-partner', 'term-edi', 'term-acknowledgement'],
    terminologyHighlights: [],
    relatedLessons: ['ule-049', 'ule-051', 'ule-053'],
    assessmentReferences: ['asmt-08-claims-edi-submission'],
    flashcards: [
      { id: 'fc-050-1', front: 'Does clearinghouse acceptance mean the claim will be paid?', back: 'No—it only means formatting/routing checks passed at the intermediary so the claim can advance toward payer adjudication.', category: 'Clearinghouse' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-050-1',
        prompt: 'Which role is performed by a healthcare clearinghouse?',
        options: [
          'Translating, validating, and routing electronic claims between providers and payers',
          'Deciding clinical medical necessity policies',
          'Treating patients during outpatient visits',
          'Replacing the provider’s signed progress notes',
        ],
        correctIndex: 0,
        explanation: 'Clearinghouses serve as administrative intermediaries that validate, convert, and route standardized transactions.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_EDI, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH4,
  },
  {
    lessonId: 'ule-051',
    slug: 'edi-files-acknowledgements-transaction-monitoring',
    title: 'EDI Files, Acknowledgements and Transaction Monitoring',
    summary:
      'Explains layered EDI acknowledgements conceptually (interchange arrival, syntax check, claim-level receipt—such as TA1, 999, 277CA references) and why missing receipts require follow-up.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-16',
      domainSlug: 'edi-hipaa-transactions-clearinghouses',
      domainTitle: 'Electronic Data Interchange, HIPAA Transactions and Clearinghouses',
      departmentGroup: 'Claims & Electronic Exchange',
      categoryId: 'cat-16-a',
      topicId: 'top-16-2',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'EDI acknowledgements are layered electronic receipts confirming whether a submitted file arrived intact, met structural formatting rules, and had individual claims accepted for adjudication.',
    learningObjectives: [
      'Differentiate interchange arrival, syntax acceptance, and claim-level receipt conceptually.',
      'Explain why a missing acknowledgement must never be assumed accepted.',
      'Reconcile outbound claim batch counts against returned acknowledgement counts.',
    ],
    whatYouShouldStudyFirst: 'Review Healthcare Clearinghouses and Claim Routing (ule-050).',
    whatComesNext: 'Continue to Introduction to Claim Scrubbing and Front-End Validation (ule-052).',
    prerequisites: ['ule-050'],
    previousLessonId: 'ule-050',
    nextLessonId: 'ule-052',
    explanations: {
      simple: {
        heading: 'Three Checkpoints Like Tracking a Package',
        body: 'Sending claims electronically produces stepped receipts: (1) the delivery truck dropped off the box, (2) the box was properly sealed and labeled, and (3) each item inside was checked in onto the receiver’s shelf.',
      },
      beginner: {
        heading: 'Understanding Layered Receipts',
        body: 'A batch can pass one checkpoint and still reject individual claims at the next. Monitoring ALL layers prevents silent claims from slipping through the cracks.',
        keyPoints: [
          'Interchange receipt (conceptual example: TA1): envelope arrived intact.',
          'Syntax/implementation check (conceptual example: 999): structural formatting rules.',
          'Claim-level receipt (conceptual example: 277CA): individual claim accepted or rejected.',
        ],
      },
      intermediate: {
        heading: 'Reconciling Batch Totals',
        body: 'Always compare total claims exported from the PM system against total claims acknowledged (accepted + rejected). Any unexplained gap demands investigation.',
        keyPoints: [
          'Missing acknowledgements after expected turnaround windows indicate stalled files.',
          'Do not blindly re-transmit a missing batch without confirming receipt status first.',
        ],
      },
      professional: {
        heading: 'Preventing "Black-Hole" Claims',
        body: 'A claim accepted in the PM software yet dropped before payer receipt never generates an EOB/ERA—often discovered only after timely filing expires unless monitored daily.',
        operationalFocus: [
          'Maintain a daily transmission reconciliation log recording batch ID, count, and ack status.',
        ],
      },
      expert: {
        heading: 'Automated Exception Alerting',
        body: 'High-performing teams configure automated alerts when any outbound batch lacks a claim-level receipt past a defined SLA (e.g., 24–48 business hours), stopping silent leakage rapidly.',
        strategicConsiderations: [
          'Verify official transaction acknowledgement guides through licensed X12/clearinghouse documentation.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-51-ack',
        title: 'Submission Acknowledgement Lifecycle',
        blocks: [
          { type: 'diagram', diagramId: 'diag-ule051-ack' },
          {
            type: 'warning-compliance',
            title: 'Conceptual Labels Only — No Unverified Specs',
            body: 'Mentions of TA1, 999, and 277CA identify common US industry receipt concepts only. Technical segment definitions require authorized X12 and trading-partner guides.',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-acknowledgement', 'term-claim-batching', 'term-rejection'] },
          {
            type: 'key-takeaways',
            items: [
              'Layered acknowledgements track file arrival, formatting structure, and claim-level status.',
              'Reconcile outbound batch counts against accepted + rejected acknowledgement counts.',
              'A missing receipt is never treated as silently accepted.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [
      {
        id: 'diag-ule051-ack',
        kind: 'edi-acknowledgement-lifecycle',
        title: 'EDI Submission & Acknowledgement Lifecycle',
        description: 'Layered receipts from outbound batch export through claim-level acceptance or rejection.',
        caption: 'Conceptual United States EDI monitoring overview.',
        accessibleSummary: 'Outbound batch moves through Layer 1 Interchange Receipt, Layer 2 Syntax/Structure Check, and Layer 3 Claim-Level Receipt. Missing acknowledgements must always be investigated.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-acknowledgement', 'term-claim-batching', 'term-rejection'],
    terminologyHighlights: [
      { abbr: 'TA1', term: 'Interchange Acknowledgement (Concept)', note: 'Reports receipt/validity of outer EDI transmission envelope.' },
      { abbr: '999', term: 'Implementation Acknowledgement (Concept)', note: 'Reports structural/formatting pass or fail of transaction sets.' },
      { abbr: '277CA', term: 'Claim Acknowledgement (Concept)', note: 'Reports individual claim acceptance or rejection before adjudication.' },
    ],
    relatedLessons: ['ule-050', 'ule-053', 'ule-054'],
    assessmentReferences: ['asmt-08-claims-edi-submission'],
    flashcards: [
      { id: 'fc-051-1', front: 'If a batch has no acknowledgement after two business days, should you assume it was accepted?', back: 'No—always investigate transmission status before assuming receipt or blindly resending.', category: 'EDI Monitoring' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-051-1',
        prompt: 'Which acknowledgement layer conceptually identifies whether INDIVIDUAL claims inside a batch were accepted or rejected?',
        options: [
          'Claim-level receipt (e.g., 277CA concept)',
          'Outer interchange envelope check only',
          'Clinic appointment reminder',
          'Patient intake clipboard',
        ],
        correctIndex: 0,
        explanation: 'A claim-level acknowledgement reports status for each individual claim inside a batch.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_EDI, CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH4,
  },

  // =========================================================================
  // DOMAIN md-17: CLAIM SCRUBBING, SUBMISSION & REJECTIONS (ule-052..ule-055)
  // =========================================================================
  {
    lessonId: 'ule-052',
    slug: 'introduction-to-claim-scrubbing-front-end-validation',
    title: 'Introduction to Claim Scrubbing and Front-End Validation',
    summary:
      'Covers how automated claim scrubbers inspect formatting, demographics, identifiers, dates, and basic coding links before transmission—plus ethical edit resolution.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-17',
      domainSlug: 'claim-scrubbing-submission-rejections',
      domainTitle: 'Claim Scrubbing, Submission, Rejections and Corrections',
      departmentGroup: 'Claims & Electronic Exchange',
      categoryId: 'cat-17-a',
      topicId: 'top-17-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Claim scrubbing is automated and manual pre-submission checking of draft claims to detect missing fields, formatting errors, and rule conflicts before transmission.',
    learningObjectives: [
      'Identify common front-end scrubber edit categories (demographics, IDs, dates, code links).',
      'Trace how flagged claims route through a correction workqueue before resubmission.',
      'Apply ethical boundaries: never blindly override edits or invent modifiers to force a claim out.',
    ],
    whatYouShouldStudyFirst: 'Review EDI Files, Acknowledgements and Transaction Monitoring (ule-051).',
    whatComesNext: 'Continue to Claim Submission Workflow and Tracking (ule-053).',
    prerequisites: ['ule-051', 'ule-041'],
    previousLessonId: 'ule-051',
    nextLessonId: 'ule-053',
    explanations: {
      simple: {
        heading: 'Pre-Flight Inspection Before Takeoff',
        body: 'Just like pilots run a checklist before leaving the runway, claim scrubbers check every draft bill for missing IDs, broken links, or bad dates before sending it to the insurer.',
      },
      beginner: {
        heading: 'What Scrubbers Commonly Catch',
        body: 'Scrubbers save huge rework by halting fixable administrative errors locally before they leave your building.',
        keyPoints: [
          'Missing or invalid patient DOB, gender, address, or subscriber member ID.',
          'Missing rendering/billing NPIs, Tax ID, or invalid place of service.',
          'Service dates outside expected ranges or missing diagnosis pointers.',
        ],
      },
      intermediate: {
        heading: 'Ethical Resolution vs. Edit Bypassing',
        body: 'Scrubber edits are prompts to verify source truth—never puzzles to cheat. Clinical or modifier edits return to coding/CDI review rather than getting guessed away.',
        keyPoints: [
          'Fix administrative typos using verified scanned cards/registration records.',
          'Escalate coding/documentation conflicts to certified coders.',
        ],
      },
      professional: {
        heading: 'Turning Scrubber Logs Into Upstream Prevention',
        body: 'Repeated scrubber flags from the same department or payer signal configuration gaps or front-desk training needs—high-value targets for root-cause prevention.',
        operationalFocus: [
          'Track top five scrubber edits weekly and assign clear departmental owners.',
        ],
      },
      expert: {
        heading: 'Layered Scrubber Architecture',
        body: 'Organizations align internal PM/EHR scrubbers with clearinghouse edits so fewer claims fail late—minimizing duplicate rule conflicts and rework handoffs.',
        strategicConsiderations: [
          'Review custom edit overrides quarterly to ensure compliance integrity.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-52-lifecycle',
        title: 'Claim Scrubbing & Correction Lifecycle',
        blocks: [
          { type: 'diagram', diagramId: 'diag-ule052-scrub' },
          { type: 'glossary-ref', termIds: ['term-claim-scrubbing', 'term-clean-claim', 'term-rejection', 'term-claim-correction'] },
          {
            type: 'key-takeaways',
            items: [
              'Claim scrubbing catches fixable defects before transmission.',
              'Administrative errors are corrected against verified source records; coding issues escalate.',
              'Never add unsupported modifiers or alter facts just to silence a scrubber edit.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [
      {
        id: 'diag-ule052-scrub',
        kind: 'claim-scrubbing-correction-lifecycle',
        title: 'Claim Scrubbing, Rejection & Correction Lifecycle',
        description: 'Shows draft claims passing through scrubber edits, clean transmission, and the correction workqueue loop.',
        caption: 'Conceptual United States front-end quality gate diagram.',
        accessibleSummary: 'Draft Claim enters Claim Scrubber; passing claims transmit to clearinghouse/payer for acceptance, while flagged/rejected claims route to the Correction Workqueue, get fixed against verified documentation, and return for rescrubbing.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-claim-scrubbing', 'term-clean-claim', 'term-rejection', 'term-claim-correction'],
    terminologyHighlights: [],
    relatedLessons: ['ule-053', 'ule-054', 'ule-055'],
    assessmentReferences: ['asmt-08-claims-edi-submission'],
    flashcards: [
      { id: 'fc-052-1', front: 'What is the ethical rule when a scrubber flags a coding/modifier edit?', back: 'Verify signed documentation and escalate to coding/CDI—never invent modifiers or bypass edits blindly.', category: 'Scrubbing' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-052-1',
        prompt: 'A claim scrubber flags a missing subscriber member ID before transmission. What is the best next step?',
        options: [
          'Hold the claim, verify the active card/eligibility record, update accurately, and rescrub',
          'Type random placeholder digits so the batch goes out',
          'Submit a paper claim with the ID left blank',
          'Write off the balance immediately',
        ],
        correctIndex: 0,
        explanation: 'Fix front-end edits using verified source information and rescrub before transmitting.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US, CIT_CMS_EDI],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH4,
  },
  {
    lessonId: 'ule-053',
    slug: 'claim-submission-workflow-tracking',
    title: 'Claim Submission Workflow and Tracking',
    summary:
      'Covers controlled claim batching, release checklists, transmission timestamps, control totals, acknowledgement tracking, and timely-filing discipline.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-17',
      domainSlug: 'claim-scrubbing-submission-rejections',
      domainTitle: 'Claim Scrubbing, Submission, Rejections and Corrections',
      departmentGroup: 'Claims & Electronic Exchange',
      categoryId: 'cat-17-a',
      topicId: 'top-17-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 15,
    oneLineDefinition:
      'Claim submission is the controlled release, transmission, and tracking of scrubbed claim batches through confirmed receipt acknowledgements inside payer timely-filing windows.',
    learningObjectives: [
      'Sequence the daily claim batch release and reconciliation checklist.',
      'Explain why saving transmission logs and control counts protects timely-filing proof.',
      'Recognize how unmonitored "sent" claims create silent timely-filing losses.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Claim Scrubbing and Front-End Validation (ule-052).',
    whatComesNext: 'Continue to Claim Rejections, Corrections and Resubmission (ule-054).',
    prerequisites: ['ule-052'],
    previousLessonId: 'ule-052',
    nextLessonId: 'ule-054',
    explanations: {
      simple: {
        heading: 'Pressing Send Is Only Half the Job',
        body: 'Submitting claims cleanly means checking your batch count before sending, saving the receipt number, and confirming every claim actually arrived at the payer.',
      },
      beginner: {
        heading: 'Batch Submission Control Steps',
        body: 'Group clean claims into scheduled batches, check total claim counts and dollar sums, transmit securely, and verify returned acknowledgements next business day.',
        keyPoints: [
          'Record batch ID, date/time sent, claim count, and gross dollar total.',
          'Compare exported count against clearinghouse accepted + rejected counts.',
          'Investigate any claim still "pending transmission" past SLA.',
        ],
      },
      intermediate: {
        heading: 'Timely Filing Discipline',
        body: 'Every US payer enforces deadlines for initial claim submission (varying widely by plan/contract). Clean submission logs serve as vital proof of timely filing if disputed later.',
        keyPoints: [
          'Always verify current payer-specific filing deadlines—never assume one universal number.',
          'Prioritize older unsubmitted dates of service first.',
        ],
      },
      professional: {
        heading: 'Closing the Transmission Loop',
        body: 'Reconciled submission logs prevent silent revenue gaps during holidays, software upgrades, or clearinghouse outages.',
        operationalFocus: [
          'Perform daily three-way count check: PM exported = Clearinghouse received = Accepted + Rejected.',
        ],
      },
      expert: {
        heading: 'Operational Telemetry & SLA Governance',
        body: 'RCM leaders monitor unbilled claims (DNFB / charge-to-claim lag) alongside acknowledgement turnaround trends to catch transmission stalls before cash flow dips.',
        strategicConsiderations: [
          'Retain archived batch control logs according to organizational retention policies.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-53-workflow',
        title: 'Controlled Submission Checklist',
        blocks: [
          {
            type: 'numbered-workflow',
            title: 'Daily Claim Batch Release & Tracking',
            steps: [
              { stepNumber: '01', title: 'Clear Scrubber Holds', owner: 'Billing Team', description: 'Confirm ready claims passed pre-submission edits; isolate exceptions in workqueues.' },
              { stepNumber: '02', title: 'Verify Batch Totals', owner: 'Billing Coordinator', description: 'Record exact claim count, total billed charges, and payer mix prior to release.' },
              { stepNumber: '03', title: 'Transmit Securely', owner: 'PM / Clearinghouse', description: 'Release batch through approved encrypted trading-partner channel.' },
              { stepNumber: '04', title: 'Reconcile Acknowledgements', owner: 'Billing Team', description: 'Match every claim to an accepted or rejected receipt—investigate any missing item.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-claim-submission', 'term-claim-batching', 'term-acknowledgement'] },
          {
            type: 'key-takeaways',
            items: [
              'Always reconcile exported claim counts against received acknowledgements.',
              'Batch timestamps and confirmation IDs protect proof of timely filing.',
              'Payer timely-filing limits vary—verify directly per plan contract.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-claim-submission', 'term-claim-batching', 'term-acknowledgement'],
    terminologyHighlights: [],
    relatedLessons: ['ule-052', 'ule-054', 'ule-055'],
    assessmentReferences: ['asmt-08-claims-edi-submission'],
    flashcards: [
      { id: 'fc-053-1', front: 'Why compare PM exported claim count to clearinghouse received count?', back: 'To catch dropped batches or silent transmission errors before timely-filing deadlines lapse.', category: 'Submission' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-053-1',
        prompt: 'What is the safest proof that a claim batch reached a trading partner on time?',
        options: [
          'Saved electronic transmission log and matched receipt acknowledgement with date/time',
          'A sticky note next to the monitor',
          'Assuming the batch sent because the computer stayed on',
          'Waiting 90 days for an EOB',
        ],
        correctIndex: 0,
        explanation: 'Documented transmission logs and matched electronic acknowledgements prove timely receipt.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US, CIT_CMS_EDI],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH4,
  },
  {
    lessonId: 'ule-054',
    slug: 'claim-rejections-corrections-resubmission',
    title: 'Claim Rejections, Corrections and Resubmission',
    summary:
      'Distinguishes front-end rejections from payer denials, teaches structured root-cause correction, documents changes, and prevents duplicate claim submissions.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-17',
      domainSlug: 'claim-scrubbing-submission-rejections',
      domainTitle: 'Claim Scrubbing, Submission, Rejections and Corrections',
      departmentGroup: 'Claims & Electronic Exchange',
      categoryId: 'cat-17-a',
      topicId: 'top-17-2',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'A front-end rejection stops a claim before adjudication so verified errors can be fixed and resubmitted cleanly—whereas a denial occurs after a payer adjudicates the claim.',
    learningObjectives: [
      'Differentiate front-end rejections from adjudicated payer denials clearly.',
      'Execute the safe correction workflow: read message → verify source → correct → log → rescrub → resubmit.',
      'Prevent duplicate claims by verifying whether a claim was truly rejected or is already in adjudication.',
    ],
    whatYouShouldStudyFirst: 'Review Claim Submission Workflow and Tracking (ule-053).',
    whatComesNext: 'Continue to Claim Quality Assurance and First-Pass Processing (ule-055).',
    prerequisites: ['ule-053'],
    previousLessonId: 'ule-053',
    nextLessonId: 'ule-055',
    explanations: {
      simple: {
        heading: 'Bounced at the Door vs. Reviewed and Turned Down',
        body: 'A rejection is like a letter returned at the post office for an incomplete ZIP code—it never reached the judge. A denial is a formal decision after the insurer actually opened and evaluated the claim.',
      },
      beginner: {
        heading: 'Why Rejections Must Be Worked Fast',
        body: 'Because rejected claims never enter adjudication, timely-filing clocks keep ticking until a clean claim is accepted.',
        keyPoints: [
          'Read the exact rejection message carefully before changing anything.',
          'Verify the true value against scanned cards, signed notes, or payer portals.',
          'Never re-send an unverified pending claim blindly—avoid duplicates!',
        ],
      },
      intermediate: {
        heading: 'Rejected Claim vs. Post-Adjudication Corrected Claim',
        body: 'A front-end rejected claim is usually corrected and sent as a fresh submission. A claim that already adjudicated and needs revision must follow payer-specific corrected/replacement claim rules (e.g., original claim control reference and proper frequency indicator).',
        keyPoints: [
          'Check payer status first whenever unsure whether a claim passed front-end intake.',
          'Log every edit clearly inside account notes with date, user, reason, and reference ID.',
        ],
      },
      professional: {
        heading: 'Duplicate-Submission Prevention Discipline',
        body: 'Duplicate claims bloat AR, trigger payer duplicate edits, and waste team capacity. Always confirm original disposition before triggering a resend.',
        operationalFocus: [
          'Verify institutional TOB frequency indicator or professional replacement marker per payer rules.',
          'Verify coding/documentation escalations return signed clarification before resubmitting.',
        ],
      },
      expert: {
        heading: 'Rejection Taxonomy & Root-Cause Elimination',
        body: 'Segmenting rejections into registration, provider enrollment, payer ID, charge/coding, and software mapping buckets enables targeted systemic fixes that cut rework volume permanently.',
        strategicConsiderations: [
          'Review repeat payer rejections monthly and escalate vendor/interface defects formally.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-54-compare',
        title: 'Rejection vs. Denial Comparison',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule054-rej-den' },
          { type: 'glossary-ref', termIds: ['term-rejection', 'term-denial', 'term-claim-correction', 'term-resubmission', 'term-type-of-bill'] },
          {
            type: 'key-takeaways',
            items: [
              'Front-end rejections occur BEFORE adjudication; denials occur AFTER adjudication.',
              'Always verify receipt status first to avoid duplicate claim submissions.',
              'Document every correction clearly before rescrubbing and resubmitting.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule054-rej-den',
        caption: 'Front-End Rejection vs. Adjudicated Payer Denial',
        headers: ['Attribute', 'Front-End Rejection', 'Adjudicated Denial'],
        rows: [
          ['Where It Occurs', 'Scrubber, clearinghouse, or payer front gate', 'Inside payer adjudication engine'],
          ['Adjudication Status', 'Never adjudicated; no remittance EOB/ERA', 'Processed with formal EOB/ERA & reason codes'],
          ['Typical Causes', 'Missing ID, bad syntax, invalid payer ID/format', 'Coverage, auth, policy, medical necessity, timely filing'],
          ['Typical Fix Path', 'Correct root cause, rescrub & resubmit cleanly', 'Review policy; corrected claim or formal appeal'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-rejection', 'term-denial', 'term-claim-correction', 'term-resubmission', 'term-type-of-bill'],
    terminologyHighlights: [],
    relatedLessons: ['ule-052', 'ule-053', 'ule-055'],
    assessmentReferences: ['asmt-08-claims-edi-submission'],
    flashcards: [
      { id: 'fc-054-1', front: 'Does a front-end rejected claim receive an adjudicated ERA payment decision?', back: 'No—rejections stop before adjudication; they appear on front-end acknowledgement/rejection reports.', category: 'Rejections' },
      { id: 'fc-054-2', front: 'How do you prevent duplicate claims during resubmission?', back: 'Verify whether the original claim was truly rejected or already entered adjudication before resending, and use payer replacement indicators when required.', category: 'Resubmission' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-054-1',
        prompt: 'A biller is unsure whether a claim was rejected or accepted by the payer. What is the safest action BEFORE resubmitting?',
        options: [
          'Check the clearinghouse acknowledgement and payer claim status first to confirm receipt',
          'Resubmit the claim three times immediately to be safe',
          'Delete the patient’s account record',
          'Change the date of service to today',
        ],
        correctIndex: 0,
        explanation: 'Confirming status first prevents accidental duplicate claims and preserves accurate AR records.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US, CIT_CMS_EDI],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH4,
  },
  {
    lessonId: 'ule-055',
    slug: 'claim-quality-assurance-first-pass-processing',
    title: 'Claim Quality Assurance and First-Pass Processing',
    summary:
      'Brings Domains md-14 through md-17 together around QA checklists, root-cause feedback loops, first-pass claim quality awareness, and honest KPI denominator cautions.',
    lessonType: 'professional-skill',
    taxonomy: {
      domainId: 'md-17',
      domainSlug: 'claim-scrubbing-submission-rejections',
      domainTitle: 'Claim Scrubbing, Submission, Rejections and Corrections',
      departmentGroup: 'Claims & Electronic Exchange',
      categoryId: 'cat-17-a',
      topicId: 'top-17-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Claim quality assurance applies structured pre-submission checks and root-cause trend reviews so more claims pass cleanly on their very first submission without rework.',
    learningObjectives: [
      'Explain what first-pass claim quality measures conceptually (without inventing industry guarantees).',
      'Design a lightweight upstream feedback loop linking recurring rejections to registration, coding, or IT fixes.',
      'Explain why KPI percentages always depend on clear, consistent denominator definitions.',
    ],
    whatYouShouldStudyFirst: 'Review Claim Rejections, Corrections and Resubmission (ule-054).',
    whatComesNext: 'Continue to Payment Posting, EOB/ERA, and Reconciliation modules as they expand.',
    prerequisites: ['ule-054'],
    previousLessonId: 'ule-054',
    nextLessonId: 'ule-056',
    explanations: {
      simple: {
        heading: 'Fixing the Leak Instead of Just Mopping the Floor',
        body: 'Working rejections one by one cleans up today’s mess. Tracking WHY those rejections happened fixes the front-desk checklist or software setting so the same mistake stops happening tomorrow.',
      },
      beginner: {
        heading: 'First-Pass Quality Basics',
        body: 'Every claim sent correctly the first time saves staff rework, speeds cash flow, and lowers late-filing risk.',
        keyPoints: [
          'Spot recurring patterns: same payer ID error, same clinic desk, same missing field.',
          'Share concise feedback with registration, coding, or IT rather than blaming individuals.',
          'Check sample claims periodically even when automation runs smoothly.',
        ],
      },
      intermediate: {
        heading: 'KPI Formula & Denominator Caution',
        body: 'Different clinics calculate "clean claim rate" differently—some count scrubber passes, others count clearinghouse acceptance, and others count zero-touch payer payment. Always state the exact denominator before comparing metrics.',
        keyPoints: [
          'Do not compare percentages across organizations without matching definitions.',
          'Pair overall rates with raw volume of top rejection categories.',
        ],
      },
      professional: {
        heading: 'Running a Practical Monthly QA Huddle',
        body: 'A 20-minute monthly review of the top three rejection reasons, one root-cause fix, and next month’s trend often yields higher ROI than expanding back-end rework teams.',
        operationalFocus: [
          'Assign one clear owner and due date to each recurring rejection defect.',
          'Re-measure defect counts 30 days after deploying a fix.',
        ],
      },
      expert: {
        heading: 'Closed-Loop Revenue Cycle Quality Governance',
        body: 'Mature RCM organizations embed QA feedback across patient access, HIM/coding, CDM/billing config, and EDI operations—creating measurable continuous improvement without compromising compliance.',
        strategicConsiderations: [
          'Keep audit findings constructive, documented, and strictly grounded in signed source records.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-55-best',
        title: 'Claim QA Best Practices',
        blocks: [
          {
            type: 'best-practices',
            items: [
              {
                practice: 'Categorize rejections by root cause (Access, Coding, Config, EDI, Payer).',
                reason: 'Turns scattered error codes into actionable departmental improvements.',
              },
              {
                practice: 'Always define the exact numerator and denominator for clean-claim metrics.',
                reason: 'Prevents misleading comparisons across clearinghouse vs. payer-level definitions.',
              },
              {
                practice: 'Re-audit after software upgrades or annual/quarterly code-set changes.',
                reason: 'Catches silent mapping drift before large batches reject.',
              },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-first-pass-claim-quality', 'term-clean-claim', 'term-claim-scrubbing'] },
          {
            type: 'key-takeaways',
            items: [
              'First-pass claim quality focuses on preventing recurring rework upstream.',
              'KPI interpretations always require clear, consistent denominator definitions.',
              'Short root-cause feedback loops outperform reactive claim-by-claim patching.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-first-pass-claim-quality', 'term-clean-claim', 'term-claim-scrubbing'],
    terminologyHighlights: [],
    relatedLessons: ['ule-040', 'ule-052', 'ule-054'],
    assessmentReferences: ['asmt-08-claims-edi-submission'],
    flashcards: [
      { id: 'fc-055-1', front: 'Why state the denominator when reporting clean-claim or first-pass rates?', back: 'Because organizations define "clean" at different gates (scrubber, clearinghouse, or payer), making unlabeled rates incomparable.', category: 'QA Metrics' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-055-1',
        prompt: 'A clinic sees 40 rejections this month caused by the same transposed payer routing ID. What is the strongest QA response?',
        options: [
          'Correct the payer ID table configuration, verify active claims, and monitor next month’s count',
          'Keep fixing each claim manually every month without changing the table',
          'Hide the rejection report from management',
          'Stop verifying insurance cards during check-in',
        ],
        correctIndex: 0,
        explanation: 'Fixing the root-cause configuration eliminates recurring rejections permanently.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_US],
    jurisdiction: 'United States',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH4,
  },
];
