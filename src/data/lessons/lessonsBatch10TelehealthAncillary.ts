import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH10_MD34 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending Telehealth & Ancillary Billing Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-24',
  nextReview: '2027-06-24',
  changeNote:
    'Authored in Curriculum Batch 10 (Prompt 20). United States-focused conceptual telehealth, lab, radiology, surgery, ED, therapy, and ancillary RCM education. Policy-sensitive telehealth rules explicitly flagged as time-sensitive. Zero invented codes, modifiers, deadlines, or reimbursement rates.',
  reviewChecklistComplete: true,
};

const CIT_ACADEMY_MD34 = {
  id: 'cit-b10t-academy-us',
  title: 'Global RCM Academy Original Educational Synthesis',
  publisher: 'Global RCM Academy',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-24',
  notes: 'Original illustrative workflow synthesis strictly for educational use; not payer guidance or legal advice.',
};

const CIT_TELEHEALTH_HHS = {
  id: 'cit-b10t-telehealth-hhs',
  title: 'HHS Telehealth Policy & Flexibilities Portal (Time-Sensitive — Pending Verification)',
  publisher: 'U.S. Department of Health and Human Services (HHS)',
  url: 'https://telehealth.hhs.gov/',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  notes: 'Time-sensitive official US telehealth guidance portal; verify active eligibility, site, and audio-only rules directly before operational use.',
};

const CIT_CMS_CLIA = {
  id: 'cit-b10t-cms-clia',
  title: 'CMS CLIA Clinical Laboratory Portal (Pending Verification)',
  publisher: 'Centers for Medicare & Medicaid Services (CMS)',
  url: 'https://www.cms.gov/medicare/quality/clinical-laboratory-improvement-amendments',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  notes: 'Official US CMS portal for clinical laboratory oversight (CLIA); pending human verification and URL check.',
};

/**
 * Curriculum Batch 10 — Part C:
 * Domain md-34 — Telehealth, Laboratory, Radiology, Surgery and Ancillary Billing
 * Lessons: ule-152 through ule-159 (8 original US-primary, globally aware lessons).
 */
export const LESSONS_BATCH10_TELEHEALTH_ANCILLARY: UniversalLessonRecord[] = [
  // 17. ule-152
  {
    lessonId: 'ule-152',
    slug: 'telehealth-billing-fundamentals-policy-sensitive',
    title: 'Telehealth Billing Fundamentals and Policy-Sensitive Rules',
    summary:
      'Introduces virtual care / telehealth RCM fundamentals—explicitly distinguishing stable operational principles (consent, identity, documentation, security) from time-sensitive coverage, modality, and geographic rules that shift over time.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-34',
      domainSlug: 'telehealth-lab-radiology-surgery-ancillary',
      domainTitle: 'Telehealth, Laboratory, Radiology, Surgery and Ancillary Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-34-a',
      topicId: 'top-34-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Telehealth billing connects virtual healthcare delivery to compliant claim submission—requiring teams to pair permanent fundamentals (patient verification, consent, clinical notes, secure platforms) with active, regularly re-verified payer telehealth policies.',
    learningObjectives: [
      'Trace the end-to-end telehealth workflow from scheduling and consent through documentation, coding review, and claim submission.',
      'Separate durable telehealth operational practices from time-sensitive coverage, audio-only, and geographic rules.',
      'Verify why telehealth policies MUST be checked against active payer and federal guidance rather than assumed permanent.',
    ],
    whatYouShouldStudyFirst: 'Review Facility Payment Reconciliation, Denials and Operational Governance (ule-151).',
    whatComesNext: 'Continue to Telehealth Workflows: Originating Site, Distant Site and Documentation Essentials (ule-153).',
    prerequisites: ['ule-151'],
    previousLessonId: 'ule-151',
    nextLessonId: 'ule-153',
    explanations: {
      simple: {
        heading: 'Video or Phone Visits Need Real Check-Ins and Fresh Rules',
        body: 'Seeing a doctor by video or phone feels simpler than driving to a clinic, yet billing teams still verify who the patient is, confirm they agreed to the virtual visit, record the visit note clearly, and check whether today’s insurance rules cover that kind of call.',
        analogy: 'Like checking live flight rules before going to the airport—safety steps stay constant, while route rules can change season by season.',
      },
      beginner: {
        heading: 'Core Telehealth Fundamentals vs. Shifting Rules',
        body: 'Stable practices include verifying patient identity and physical location, documenting informed consent, using secure approved technology, keeping complete clinical notes, and checking benefits. Changing rules include which visit types qualify, whether audio-only is covered, geographic limits, and reimbursement parity.',
        keyPoints: [
          'Never assume temporary public-health-era telehealth flexibilities stay permanent for every payer.',
          'Check commercial, Medicare, and state Medicaid rules separately—they often diverge.',
        ],
      },
      intermediate: {
        heading: 'Modality, Platform & Licensure Checkpoints',
        body: 'Before a virtual appointment begins, staff confirm: real-time video vs. audio-only vs. asynchronous messaging, whether the patient’s physical state matches clinician licensure, and whether the payer requires specific setting or telehealth-indicator metadata on the claim.',
        keyPoints: [
          'Consumer apps lacking appropriate healthcare privacy safeguards should not substitute for approved telehealth platforms.',
          'If a video call drops mid-visit and switches to phone, document exactly what happened factually.',
        ],
      },
      professional: {
        heading: 'Operating a Time-Sensitive Telehealth Governance Log',
        body: 'Revenue-cycle teams serving virtual-care clinics maintain a dated Telehealth Policy Matrix tracking effective dates, expiration dates, payer-specific modality limits, and state licensure rules—re-checking authoritative portals before every quarter or policy deadline.',
        operationalFocus: [
          'Flag telehealth policies in internal SOPs with explicit "Last Verified" and "Next Check" dates.',
          'Educate schedulers never to promise virtual coverage based solely on "last year’s rule."',
        ],
      },
      expert: {
        heading: 'Cross-Border & Global Telehealth Realities',
        body: 'Cross-state US licensing and international cross-border telemedicine carry distinct legal, malpractice, privacy, and reimbursement boundaries. Operational programs should obtain qualified legal and compliance sign-off before delivering cross-jurisdiction care.',
        strategicConsiderations: [
          'Never state temporary statutory waivers as permanent law inside training content.',
          'Keep specific telehealth codes, place-of-service designations, and modifiers tied solely to current official manuals.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-152-1',
        title: 'Telehealth Service-to-Claim Workflow',
        blocks: [
          { type: 'diagram', diagramId: 'diag-152-telehealth' },
          {
            type: 'warning-compliance',
            title: 'TIME-SENSITIVE POLICY NOTICE — Telehealth Rules Change',
            body: 'Many US Medicare, Medicaid, and commercial telehealth rules—including originating-site flexibilities, audio-only coverage, home-location eligibility, and payment parity—are policy-sensitive and subject to legislative or payer updates. Always verify active rules via telehealth.hhs.gov, CMS.gov, state Medicaid agencies, and payer contracts before billing.',
          },
          { type: 'comparison-table', tableId: 'tbl-152-stable-vs-shifting' },
          { type: 'glossary-ref', termIds: ['term-telehealth', 'term-originating-distant-site', 'term-service-documentation', 'term-behavioral-health-billing'] },
        ],
      },
      {
        id: 'sec-152-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Stable fundamentals—identity, consent, secure platform, documentation—apply to every virtual encounter.',
              'Telehealth eligibility, modality, and geographic flexibilities are time-sensitive and must be verified continuously.',
              'Payer rules diverge across Medicare, Medicaid, commercial plans, and international systems.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-152-stable-vs-shifting',
        caption: 'Durable Telehealth Practices vs. Time-Sensitive Policy Items',
        headers: ['Category', 'Durable Operational Principles', 'Time-Sensitive / Verify Regularly'],
        rows: [
          ['Access & Location', 'Confirm patient identity & physical location each visit', 'Whether patient’s home qualifies under payer rules'],
          ['Consent & Privacy', 'Capture informed consent & use approved secure tools', 'Emergency/temporary waiver status of tech rules'],
          ['Modality', 'Record exact modality used (video vs. audio-only)', 'Whether audio-only visits are eligible & reimbursed'],
          ['Licensure & Claims', 'Match documented service to verified clinician notes', 'State licensure compacts, POS & modifier updates'],
        ],
        footnote: 'Educational synthesis only—NOT legal advice. Always check active official telehealth guidance.',
      },
    ],
    diagrams: [
      {
        id: 'diag-152-telehealth',
        kind: 'telehealth-service-to-claim',
        title: 'Telehealth Service-to-Claim Workflow',
        description: 'End-to-end conceptual telehealth workflow noting time-sensitive policy verification checkpoints.',
        caption: 'Operational telehealth flow highlighting consent, location, modality verification, and ongoing policy checks.',
        accessibleSummary: 'Six-stage telehealth flow: Active Policy & Eligibility Check -> Informed Consent & Patient Location -> Approved Secure Modality (Video/Audio) -> Complete Clinical Note -> Compliant Coding Review -> Clean Claim & Reconciliation. Policy badge flags rules as time-sensitive.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-telehealth', 'term-originating-distant-site', 'term-service-documentation', 'term-behavioral-health-billing'],
    terminologyHighlights: [
      { abbr: 'TH', term: 'Telehealth', glossaryId: 'term-telehealth', note: 'Virtual care delivery governed by time-sensitive payer rules.' },
    ],
    relatedLessons: ['ule-140', 'ule-153', 'ule-159'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-152-1', front: 'Why must telehealth coverage rules be labeled "time-sensitive"?', back: 'Temporary flexibilities, audio-only eligibility, geographic rules, and payer parity policies can expire or change.', category: 'Policy' },
      { id: 'fc-152-2', front: 'Which telehealth practices remain durable even when policies shift?', back: 'Verifying patient identity & location, obtaining consent, using approved secure platforms, and complete clinical documentation.', category: 'Fundamentals' },
      { id: 'fc-152-3', front: 'Do Medicare, Medicaid, and commercial plans all enforce identical telehealth rules?', back: 'No—each payer family and state program maintains distinct active policies.', category: 'Payers' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-152-1',
        prompt: 'Which statement accurately reflects responsible telehealth billing practice?',
        options: [
          'Confirm active payer-specific telehealth rules regularly while always documenting identity, patient location, consent, modality, and complete clinical findings',
          'Assume temporary pandemic-era telehealth rules apply permanently to every insurer worldwide',
          'Substitute any unapproved public consumer chat app without privacy safeguards',
          'Skip documenting whether a visit occurred by audio-only or interactive video',
        ],
        correctIndex: 0,
        explanation: 'Combining durable fundamentals with active policy verification prevents denials and compliance failures.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_TELEHEALTH_HHS, CIT_ACADEMY_MD34],
    jurisdiction: 'United States (Primary Context; Time-Sensitive; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'TIME-SENSITIVE: Verify active telehealth regulations and waivers directly via telehealth.hhs.gov and payer portals.',
    governance: GOV_BATCH10_MD34,
  },

  // 18. ule-153
  {
    lessonId: 'ule-153',
    slug: 'telehealth-originating-distant-site-documentation',
    title: 'Telehealth Workflows: Originating Site, Distant Site and Documentation Essentials',
    summary:
      'Clarifies originating site (patient location) versus distant site (clinician location), facility-fee nuances where applicable, structured telehealth documentation elements, and dropped-call recovery procedures.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-34',
      domainSlug: 'telehealth-lab-radiology-surgery-ancillary',
      domainTitle: 'Telehealth, Laboratory, Radiology, Surgery and Ancillary Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-34-a',
      topicId: 'top-34-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 15,
    oneLineDefinition:
      'The originating site is where the patient is physically located during a telehealth encounter, while the distant site is where the treating clinician is located—both must be documented accurately to verify licensure, eligibility, and claim routing.',
    learningObjectives: [
      'Distinguish originating site from distant site clearly across home-based and clinic-assisted telehealth scenarios.',
      'List essential telehealth encounter documentation items: modality, participants, physical locations, consent, clinical findings, and time when relevant.',
      'Describe compliant handling when technical glitches downgrade a video visit to audio-only or reschedule it.',
    ],
    whatYouShouldStudyFirst: 'Review Telehealth Billing Fundamentals and Policy-Sensitive Rules (ule-152).',
    whatComesNext: 'Continue to Laboratory and Pathology Billing Workflows (ule-154).',
    prerequisites: ['ule-152'],
    previousLessonId: 'ule-152',
    nextLessonId: 'ule-154',
    explanations: {
      simple: {
        heading: 'Where the Patient Sits vs. Where the Doctor Sits',
        body: 'During a video visit, the place where the patient is physically sitting is the originating site. The place where the doctor is connecting from is the distant site. Recording both helps make sure licensing and insurance rules are followed honestly.',
        analogy: 'Like a video call between two cities: one city is where the student studies, and the other is where the teacher leads the class.',
      },
      beginner: {
        heading: 'Two Distinct Locations on Every Virtual Visit',
        body: 'Sometimes a patient visits a small rural clinic (originating site) that connects them by video to a specialist in a major city hospital (distant site). Other times, the patient connects from home—subject to active payer policy rules.',
        keyPoints: [
          'Always ask where the patient is physically located RIGHT NOW—not just their mailing address on file.',
          'Some qualifying clinical originating sites may have distinct facility-support rules; verify payer guidelines first.',
        ],
      },
      intermediate: {
        heading: 'Complete Telehealth Encounter Documentation',
        body: 'A defensible virtual-visit note records: (1) patient consent to telehealth, (2) modality used (audio+video vs. audio-only), (3) patient physical location & clinician location, (4) attendees present, (5) clinical evaluation & plan, and (6) start/stop or total time if relevant to the documented service.',
        keyPoints: [
          'If a video connection fails halfway through and finishes by phone, record the actual modality mix truthfully.',
          'Never copy "in-person physical exam" template text onto a virtual visit note—that creates immediate documentation contradictions.',
        ],
      },
      professional: {
        heading: 'Preventing Template & Technical-Drop Audit Risks',
        body: 'Auditors routinely spot mismatched telehealth notes where an automated exam macro claims palpation or stethoscope findings impossible over video! Customize dedicated virtual EHR templates and train clinicians to document observable exam facts accurately.',
        operationalFocus: [
          'Audit a small sample of virtual notes quarterly for stale in-person template phrases.',
          'Establish simple rescheduling/escalation scripts when patient connectivity prevents completing a safe exam.',
        ],
      },
      expert: {
        heading: 'Multi-Site Governance & Licensing Integrity',
        body: 'As health systems scale remote specialist hubs, verifying clinician licensure against the patient’s physical state at appointment start becomes an automated pre-check requirement rather than a manual afterthought.',
        strategicConsiderations: [
          'Verify all originating-site eligibility rules and facility-fee eligibility directly through current official CMS/payer portals.',
          'Flag every geographic rule as time-sensitive.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-153-1',
        title: 'Originating Site vs. Distant Site Essentials',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-153-sites' },
          {
            type: 'warning-compliance',
            title: 'Avoid Stale In-Person Exam Templates',
            body: 'Never carry forward physical-exam macros describing hands-on exam steps that cannot occur during a virtual call. Record only observable, patient-reported, or device-captured findings accurately.',
          },
          { type: 'glossary-ref', termIds: ['term-originating-distant-site', 'term-telehealth', 'term-service-documentation', 'term-documentation-integrity'] },
        ],
      },
      {
        id: 'sec-153-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Originating site = patient’s physical location at visit time; distant site = clinician’s location.',
              'Record consent, modality, both locations, participants, clinical content, and any mid-visit tech switch truthfully.',
              'Use dedicated telehealth templates so in-person exam text never contradicts virtual care.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-153-sites',
        caption: 'Telehealth Site & Documentation Checklist (Conceptual)',
        headers: ['Element', 'Meaning', 'Why Verified'],
        rows: [
          ['Originating Site', 'Where patient is physically located during visit', 'Determines state jurisdiction & active site rules'],
          ['Distant Site', 'Where treating clinician is located during visit', 'Supports enrollment, licensure & claim routing'],
          ['Actual Modality', 'Interactive video, audio-only, or video->audio switch', 'Ensures accurate billing under time-sensitive rules'],
          ['Informed Consent', 'Patient agreement to virtual format & limits', 'Protects trust & regulatory expectations'],
          ['Observed Exam', 'Virtual-appropriate clinical observations only', 'Prevents contradictory copied template text'],
        ],
        footnote: 'General conceptual guide; originating-site reimbursement rules are policy-sensitive and time-sensitive.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-originating-distant-site', 'term-telehealth', 'term-service-documentation', 'term-documentation-integrity'],
    terminologyHighlights: [
      { abbr: 'OS / DS', term: 'Originating & Distant Site', glossaryId: 'term-originating-distant-site', note: 'Patient physical location vs. clinician location.' },
    ],
    relatedLessons: ['ule-152', 'ule-140'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-153-1', front: 'Which site is the "originating site" in telehealth?', back: 'The physical location where the PATIENT is located at the time of the service.', category: 'Terminology' },
      { id: 'fc-153-2', front: 'Why should staff confirm the patient’s current location rather than relying solely on their home address?', back: 'Patients may connect while traveling in another state, affecting licensure and payer rules.', category: 'Compliance' },
      { id: 'fc-153-3', front: 'What should a clinician record if a video visit drops and finishes by phone?', back: 'Document truthfully that the modality shifted to audio-only and record actual clinical details and time as needed.', category: 'Documentation' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-153-1',
        prompt: 'A patient connects from a rural community clinic by video to a neurologist sitting inside an urban hospital. Which is the distant site?',
        options: [
          'The urban hospital where the treating neurologist is located',
          'The rural community clinic where the patient is sitting',
          'The internet service provider’s billing office',
          'Neither location ever needs to be documented',
        ],
        correctIndex: 0,
        explanation: 'The distant site is where the treating clinician delivers the service; the originating site is where the patient is physically located.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_TELEHEALTH_HHS, CIT_ACADEMY_MD34],
    jurisdiction: 'United States (Primary Context; Time-Sensitive; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'TIME-SENSITIVE: Check current originating-site and licensure rules officially before operational deployment.',
    governance: GOV_BATCH10_MD34,
  },

  // 19. ule-154
  {
    lessonId: 'ule-154',
    slug: 'laboratory-and-pathology-billing-workflows',
    title: 'Laboratory and Pathology Billing Workflows',
    summary:
      'Covers the complete lab and pathology revenue cycle from clinician order and specimen tracking through diagnostic quality oversight (CLIA concept in US), result verification, reference-lab routing, and medical-necessity documentation.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-34',
      domainSlug: 'telehealth-lab-radiology-surgery-ancillary',
      domainTitle: 'Telehealth, Laboratory, Radiology, Surgery and Ancillary Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-34-a',
      topicId: 'top-34-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Laboratory and pathology billing links a documented clinical order and tracked specimen through validated testing and finalized results—ensuring only completed, clinically supported tests performed by appropriately certified labs are billed.',
    learningObjectives: [
      'Trace the specimen-to-claim lifecycle: order, indication, collection/chain-of-custody, processing lab, result verification, and billing.',
      'Explain conceptually how in-house clinic testing differs from sending specimens to an external reference laboratory.',
      'Recognize why quality oversight (such as US CLIA certification concepts) and accurate ordering-provider metadata prevent denials.',
    ],
    whatYouShouldStudyFirst: 'Review Telehealth Workflows: Originating Site, Distant Site and Documentation Essentials (ule-153).',
    whatComesNext: 'Continue to Radiology and Diagnostic Imaging Billing Workflows (ule-155).',
    prerequisites: ['ule-153'],
    previousLessonId: 'ule-153',
    nextLessonId: 'ule-155',
    explanations: {
      simple: {
        heading: 'From Order Slip and Sample Tube to Verified Result and Claim',
        body: 'When a doctor orders a blood test or tissue check, the sample is labeled carefully, tested either at the clinic or an outside lab, and checked for a finished result. Only then does the team that actually ran the test send the claim.',
        analogy: 'Like mailing a water sample to a certified testing lab—you track the label, wait for the written test report, and only pay the lab that performed the analysis.',
      },
      beginner: {
        heading: 'Who Bills When a Specimen Travels Outside?',
        body: 'If a clinic draws blood and ships it to an independent reference lab, the reference lab generally bills insurance directly for the lab analysis—preventing the clinic from double-billing the same test. Both sites must keep complete patient demographics, insurance IDs, and clinical indications traveling cleanly with the requisition.',
        keyPoints: [
          'Never transmit a lab claim solely because an order was written—confirm the specimen arrived and the test resulted.',
          'In the US, laboratory testing quality is overseen under federal CLIA certification frameworks (verify current status per site).',
        ],
      },
      intermediate: {
        heading: 'Medical Necessity & Pathology Components',
        body: 'Many payers apply strict diagnostic-indication policies linking ordered lab tests to documented symptoms or conditions. Tissue pathology commonly separates specimen handling/preparation (technical) from pathologist microscopic interpretation (professional) depending on facility ownership.',
        keyPoints: [
          'Missing ordering-provider NPI/details or missing insurance copies on reference-lab requisitions drive high avoidable denial rates.',
          'Confirm in-network reference-lab preferences before routing non-urgent samples to protect patients from surprise balances.',
        ],
      },
      professional: {
        heading: 'Reconciling Lab Requisitions Against Claims',
        body: 'High-volume clinics and hospital labs reconcile three logs daily: ordered requisitions, received/resulted specimens, and billed lines—catching rejected specimens, unresulted tests, and missing insurance transfers before filing limits expire.',
        operationalFocus: [
          'Monitor in-house rapid-test CLIA certificate renewals proactively to avoid claim holds.',
          'Keep electronic lab-interface fields mapped accurately for insurance policy IDs, ordering clinicians, and diagnoses.',
        ],
      },
      expert: {
        heading: 'Ethical Lab Stewardship & Anti-Waste Governance',
        body: 'Laboratory utilization attracts significant compliance scrutiny globally. Ethical governance opposes unnecessary standing-panel testing, unverified screening bundles, or improper billing arrangements—keeping every test anchored in individualized patient need.',
        strategicConsiderations: [
          'Do not invent lab CPT codes, panel lists, or CLIA certificate numbers in training content.',
          'Verify all pass-through vs. direct-billing lab rules strictly in current state and payer policies.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-154-1',
        title: 'Lab Order-to-Result-to-Billing Flow',
        blocks: [
          { type: 'diagram', diagramId: 'diag-154-lab' },
          { type: 'comparison-table', tableId: 'tbl-154-lab' },
          { type: 'glossary-ref', termIds: ['term-laboratory-services', 'term-service-documentation', 'term-ancillary-services', 'term-split-billing'] },
        ],
      },
      {
        id: 'sec-154-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Every billed lab test requires a valid clinical order, tracked specimen, medical indication, and verified completed result.',
              'Confirm who actually performed the test (in-house vs. reference lab) so tests are never billed twice.',
              'Sending complete insurance, ordering-provider, and diagnosis data with requisitions prevents avoidable lab denials.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-154-lab',
        caption: 'In-House Clinic Lab vs. External Reference Lab Workflows (Conceptual)',
        headers: ['Aspect', 'In-House Testing', 'External Reference Lab'],
        rows: [
          ['Where Analysis Occurs', 'Inside clinic/hospital lab space', 'At outside contracted/independent lab'],
          ['Who Bills Analysis', 'Clinic or hospital performing test', 'Reference lab (subject to contract/state law)'],
          ['Quality Oversight (US)', 'Site’s applicable CLIA certification', 'Reference lab’s CLIA certification'],
          ['Key Handoff Risk', 'Missing result/log reconciliation', 'Dropped insurance ID or ordering-provider data'],
        ],
        footnote: 'Conceptual overview only; verify specific direct-billing and CLIA rules through CMS and state regulations.',
      },
    ],
    diagrams: [
      {
        id: 'diag-154-lab',
        kind: 'lab-order-result-billing-flow',
        title: 'Laboratory Order, Result & Billing Flow',
        description: 'Visualizes specimen tracking, in-house vs. reference lab routing, quality oversight, and verified result gating before billing.',
        caption: 'Conceptual lab RCM flow emphasizing verified completed results and accurate entity attribution.',
        accessibleSummary: 'Flow begins with Clinician Order & Indication -> Specimen Collection & Patient/Coverage Check -> Decision Branch (In-House Certified Lab OR External Reference Lab) -> Finalized Verified Result -> Performing Entity Claim Build -> Reconciliation.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-laboratory-services', 'term-service-documentation', 'term-ancillary-services', 'term-split-billing'],
    terminologyHighlights: [
      { abbr: 'CLIA', term: 'Laboratory Services', glossaryId: 'term-laboratory-services', note: 'Order, specimen, certified testing, verified result & billing.' },
    ],
    relatedLessons: ['ule-149', 'ule-155', 'ule-159'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-154-1', front: 'Should a clinic bill a blood test if the specimen was damaged and never resulted?', back: 'No—only performed, validly resulted services should be billed.', category: 'Integrity' },
      { id: 'fc-154-2', front: 'What federal US oversight framework governs clinical laboratory testing quality?', back: 'CLIA (Clinical Laboratory Improvement Amendments)—verify active status per performing site.', category: 'Regulatory' },
      { id: 'fc-154-3', front: 'Why confirm in-network status when sending samples to an outside reference lab?', back: 'To protect patients from unexpected out-of-network laboratory balances.', category: 'Patient Access' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-154-1',
        prompt: 'A clinic draws a patient’s blood sample and transmits it with demographics and insurance to an external reference lab that runs the full analysis. What billing safeguard prevents duplicate billing?',
        options: [
          'The performing reference lab bills for the analysis according to payer rules, and the clinic does NOT bill for the lab analysis it did not perform',
          'Both the clinic and reference lab bill the exact same analysis to double check insurance',
          'Neither entity records the ordering clinician',
          'Bill before checking whether the specimen was actually tested',
        ],
        correctIndex: 0,
        explanation: 'Clear performing-entity attribution keeps reference-lab workflows compliant and free of duplicate claims.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_CLIA, CIT_ACADEMY_MD34],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Conceptual education only; official CMS CLIA portal link pending verification.',
    governance: GOV_BATCH10_MD34,
  },

  // 20. ule-155
  {
    lessonId: 'ule-155',
    slug: 'radiology-and-diagnostic-imaging-billing',
    title: 'Radiology and Diagnostic Imaging Billing Workflows',
    summary:
      'Explains diagnostic imaging billing from clinical indication and high-cost prior authorization through contrast/equipment logs, technical vs. professional interpretation ownership, signed reports, and image-archive handoffs.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-34',
      domainSlug: 'telehealth-lab-radiology-surgery-ancillary',
      domainTitle: 'Telehealth, Laboratory, Radiology, Surgery and Ancillary Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-34-a',
      topicId: 'top-34-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Radiology billing coordinates clinical orders, frequent advanced-imaging authorizations, equipment/technical performance, signed radiologist interpretation, and component-specific claim attribution.',
    learningObjectives: [
      'Explain why advanced imaging (such as MRI/CT concepts) often requires prior authorization and strong clinical indications before scheduling.',
      'Differentiate technical component (scanner, tech, room), professional component (radiologist read), and global billing cleanly.',
      'Identify the essential documentation gate: no completed image and finalized signed report, no diagnostic claim release.',
    ],
    whatYouShouldStudyFirst: 'Review Laboratory and Pathology Billing Workflows (ule-154).',
    whatComesNext: 'Continue to Surgical Billing, Perioperative Workflows and Global-Period Concepts (ule-156).',
    prerequisites: ['ule-154'],
    previousLessonId: 'ule-154',
    nextLessonId: 'ule-156',
    explanations: {
      simple: {
        heading: 'Running the Scanner vs. Reading the Pictures',
        body: 'An X-ray or MRI takes two separate skills: running the machine cleanly and having a specialist doctor examine the pictures to write a report. Billing teams track who owns the machine, who wrote the report, and whether insurance approved the scan beforehand.',
        analogy: 'Like separating the cost of owning and operating a movie camera from the film critic’s expert written review of the footage.',
      },
      beginner: {
        heading: 'High-Priority Checkpoints for Imaging Centers & Hospitals',
        body: 'Before a patient steps into an imaging suite, access teams verify: valid clinician order, specific body part/laterality, documented medical indication, contrast details if applicable, and whether the payer requires prior authorization (especially common for advanced imaging).',
        keyPoints: [
          'Technical component = scanner, room, technologist, facility supplies. Professional component = physician interpretation & signed report.',
          'Global billing applies only when the SAME entity genuinely performs and owns both components.',
        ],
      },
      intermediate: {
        heading: 'Preventing Contrast, Laterality & Report-Lag Denials',
        body: 'Three recurring imaging friction points are (1) incomplete exam orders forcing cancelled scans or denials, (2) missing signed radiologist interpretations (preliminary drafts do not finalize claims), and (3) unrecorded contrast materials or abandoned/incomplete scan documentation.',
        keyPoints: [
          'Reconcile PACS (imaging archive) completed studies against RIS/EHR orders and finalized reports daily.',
          'Never leave unapproved high-cost scans proceeding silently without verifying urgent-exception policies.',
        ],
      },
      professional: {
        heading: 'Coordinating Radiologist Groups & Hospital Partners',
        body: 'Independent radiology practices reading scans performed at hospitals depend on clean HL7/API feeds carrying patient demographics, active insurance, order indication, and exam timestamps—preventing lost professional reads and mismatched dates.',
        operationalFocus: [
          'Track report-turnaround times alongside DNFB holds on imaging encounters.',
          'Verify referring-provider information accurately on every diagnostic order.',
        ],
      },
      expert: {
        heading: 'Appropriateness & Utilization Management',
        body: 'Because imaging costs vary widely by setting (freestanding imaging center vs. HOPD), payers frequently apply site-of-care steerage and clinical-decision-support appropriateness tools. Ethical governance prioritizes timely patient safety alongside transparent authorization workflows.',
        strategicConsiderations: [
          'Never invent radiology CPT codes, contrast identifiers, modifiers, or site-of-care reimbursement figures.',
          'Verify current official payer imaging-authorization matrices directly.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-155-1',
        title: 'Radiology & Surgical Component Flow',
        blocks: [
          { type: 'diagram', diagramId: 'diag-155-rad-surg' },
          { type: 'comparison-table', tableId: 'tbl-155-rad' },
          { type: 'glossary-ref', termIds: ['term-diagnostic-imaging', 'term-split-billing', 'term-specialty-authorization', 'term-ancillary-services'] },
        ],
      },
      {
        id: 'sec-155-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Verify clinical indication, exact site/laterality, and authorization status prior to advanced imaging.',
              'Match technical, professional, and global billing strictly to actual equipment and interpretation ownership.',
              'Hold imaging claims until the finalized signed report confirms exam completion.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-155-rad',
        caption: 'Diagnostic Imaging Billing Components (Conceptual)',
        headers: ['Component', 'What It Represents', 'Required Ownership / Proof'],
        rows: [
          ['Technical Component', 'Scanner, room, technologist, supplies', 'Entity owning/operating imaging suite + exam log'],
          ['Professional Component', 'Radiologist/physician interpretation', 'Signed finalized written interpretation report'],
          ['Global Service', 'Both technical + professional together', 'Single entity performing & owning BOTH components'],
        ],
        footnote: 'Conceptual framework only; zero invented codes or modifiers.',
      },
    ],
    diagrams: [
      {
        id: 'diag-155-rad-surg',
        kind: 'radiology-surgical-rcm-flow',
        title: 'Radiology & Surgical RCM Workflow Map',
        description: 'Shows parallel high-scrutiny imaging and surgical pathways highlighting authorization, technical/professional splits, and perioperative checkpoints.',
        caption: 'Conceptual imaging and perioperative workflow illustrating key authorization, documentation, and component gates.',
        accessibleSummary: 'Two parallel lanes. Radiology lane: Order & Indication -> Prior Auth Check -> Exam Performed (Technical) -> Signed Interpretation (Professional) -> Component-Matched Claim. Surgical lane: Pre-Op Clearance & Auth -> Operative Procedure & Implant Log -> Anesthesia/Facility Sync -> Post-Op Global-Period Tracking -> Coordinated Billing.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-diagnostic-imaging', 'term-split-billing', 'term-specialty-authorization', 'term-ancillary-services'],
    terminologyHighlights: [
      { abbr: 'Rad', term: 'Diagnostic Imaging', glossaryId: 'term-diagnostic-imaging', note: 'Technical vs. professional imaging ownership & signed reports.' },
    ],
    relatedLessons: ['ule-138', 'ule-150', 'ule-156'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-155-1', front: 'When is "global" imaging billing appropriate?', back: 'Only when a single entity genuinely provides both the technical equipment/staff AND the signed professional interpretation.', category: 'Components' },
      { id: 'fc-155-2', front: 'Can a diagnostic imaging claim release on a preliminary unsigned draft note?', back: 'No—verify the finalized signed interpretation report exists before release.', category: 'Documentation' },
      { id: 'fc-155-3', front: 'Why verify insurance feeds between hospitals and outside radiology groups?', back: 'So the radiology group can submit accurate professional interpretation claims without missing reads or stale coverage.', category: 'Coordination' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-155-1',
        prompt: 'A freestanding imaging clinic owns an MRI scanner, employs the technologist, and contracts with an independent radiologist who reads the scan and bills separately. How should the imaging clinic bill?',
        options: [
          'Technical component only—matching the scanner, staff, and facility resources it actually provided',
          'Global service including the radiologist’s separate read',
          'Professional interpretation only',
          'Submit before the scan is performed',
        ],
        correctIndex: 0,
        explanation: 'Each entity bills only for the documented component it actually owns and performs.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_CLIA, CIT_ACADEMY_MD34],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Conceptual education only; zero invented imaging codes, modifiers, or payer policy rules.',
    governance: GOV_BATCH10_MD34,
  },

  // 21. ule-156
  {
    lessonId: 'ule-156',
    slug: 'surgical-billing-perioperative-global-period',
    title: 'Surgical Billing, Perioperative Workflows and Global-Period Concepts',
    summary:
      'Covers the full perioperative RCM lifecycle—pre-operative clearance and authorizations, operative notes and implant tracking, separate surgeon/anesthesia/facility roles, and conceptual global surgical package follow-up windows.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-34',
      domainSlug: 'telehealth-lab-radiology-surgery-ancillary',
      domainTitle: 'Telehealth, Laboratory, Radiology, Surgery and Ancillary Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-34-a',
      topicId: 'top-34-1',
      conceptIds: [],
    },
    difficulty: 'Advanced',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Surgical billing synchronizes pre-operative authorization, multi-team operative care (surgeon, anesthesia, assisting clinicians, facility), implant logs, and post-operative global-package concepts without duplicating bundled follow-up care.',
    learningObjectives: [
      'Identify the major parties typically involved in a surgical episode (facility/ASC, surgeon, anesthesia, pathology/lab, assisting clinicians).',
      'Explain conceptually what a global surgical package includes (routine pre-op, procedure, and normal post-op recovery care) without inventing day counts for specific codes.',
      'Spot recurring perioperative documentation checks including signed operative notes, start/stop times, laterality, and implant logs.',
    ],
    whatYouShouldStudyFirst: 'Review Radiology and Diagnostic Imaging Billing Workflows (ule-155).',
    whatComesNext: 'Continue to Emergency Department and Urgent Care Facility-Professional Workflows (ule-157).',
    prerequisites: ['ule-155'],
    previousLessonId: 'ule-155',
    nextLessonId: 'ule-157',
    explanations: {
      simple: {
        heading: 'Before, During, and After an Operation—Working as One Team',
        body: 'Surgery involves several experts at once: the surgeon, the anesthesia team, the operating-room nurses, and the hospital or surgery center. Insurance also treats normal checkups right after surgery as part of the same surgical package rather than separate new bills.',
        analogy: 'Like buying a new bicycle that includes the bike frame, assembly, and a routine first tune-up—separate upgrades or unrelated repairs are handled differently.',
      },
      beginner: {
        heading: 'Three Stages of Perioperative RCM',
        body: 'Pre-op: medical clearance, confirmed site (ASC vs. hospital), payer authorizations, and patient financial estimates. Intra-op: signed operative report, exact procedure details, laterality, anesthesia timestamps, and supply/implant records. Post-op: tracking routine recovery visits versus genuinely unrelated new problems.',
        keyPoints: [
          'Verify authorization covers BOTH the planned procedure AND the exact surgical facility.',
          'Never guess exact global-period day lengths for specific procedures—always verify inside current official CMS/payer schedules.',
        ],
      },
      intermediate: {
        heading: 'Multi-Team Billing & Anesthesia Time',
        body: 'One surgery can legitimately generate separate claims from the facility/ASC, primary surgeon, anesthesia provider, assistant/co-surgeon (where documented and allowed), and pathology lab for excised tissue. Anesthesia billing typically relies heavily on verified start/stop times and documented care role.',
        keyPoints: [
          'Preliminary brief op notes never substitute for finalized, signed operative reports during coding review.',
          'Check payer policies before scheduling outpatient surgeries with high-cost implants or assistant surgeons.',
        ],
      },
      professional: {
        heading: 'Reducing High-Dollar Surgical Denials & Leakage',
        body: 'Surgical denials carry large financial impact per case. Revenue-integrity teams run structured pre-op readiness huddles (confirming authorization, consent, site, and coverage days in advance) and post-op coding QA confirming operative narratives, laterality, and implant logs match.',
        operationalFocus: [
          'Maintain a surgical authorization tracker showing exact authorized procedures, facility, effective window, and pending add-on reviews.',
          'Flag unscheduled intraoperative procedure changes for post-op authorization review per payer policy.',
        ],
      },
      expert: {
        heading: 'Episode Governance & Global Variation',
        body: 'While the US relies heavily on conceptual global surgical packages under fee-for-service programs, other nations bundle entire surgical admissions or outpatient procedures into single institutional case tariffs. Documentation accuracy and clinical safety remain universal foundations.',
        strategicConsiderations: [
          'Never invent surgical CPT codes, modifiers, anesthesia conversion factors, or global-day lists in curriculum records.',
          'Verify assistant-surgeon, staged-procedure, and unrelated-visit rules strictly in official licensed manuals.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-156-1',
        title: 'Perioperative Roles & Records',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-156-surg' },
          { type: 'glossary-ref', termIds: ['term-surgical-services', 'term-perioperative-workflow', 'term-specialty-authorization', 'term-split-billing'] },
        ],
      },
      {
        id: 'sec-156-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Surgical episodes coordinate pre-op clearance, intra-op operative/implant/anesthesia logs, and post-op follow-up tracking.',
              'Multiple distinct entities (facility/ASC, surgeon, anesthesia, pathology) commonly bill separate authorized roles.',
              'Routine follow-up care within an active global surgical package is generally not billed separately—verify official rules per procedure.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-156-surg',
        caption: 'Perioperative Team Billing Roles (Conceptual)',
        headers: ['Role / Entity', 'Primary Contribution', 'Key Source Document'],
        rows: [
          ['Facility / ASC', 'OR suite, nursing, recovery, devices/implants', 'OR log, nursing notes, implant barcode record'],
          ['Primary Surgeon', 'Operative procedure & routine post-op care', 'Finalized signed operative report'],
          ['Anesthesia Team', 'Perioperative anesthesia care & monitoring', 'Anesthesia record with verified start/stop times'],
          ['Pathology / Lab', 'Analysis of excised tissue specimens', 'Specimen requisition & signed pathology report'],
        ],
        footnote: 'Conceptual overview only; exact assistant, global-period, and payer rules must be verified officially.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-surgical-services', 'term-perioperative-workflow', 'term-specialty-authorization', 'term-split-billing'],
    terminologyHighlights: [
      { abbr: 'Periop', term: 'Perioperative Workflow', glossaryId: 'term-perioperative-workflow', note: 'Pre-op, intra-op, and post-op revenue coordination.' },
    ],
    relatedLessons: ['ule-139', 'ule-148', 'ule-155'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-156-1', front: 'What is a "global surgical package" conceptually?', back: 'A billing concept bundling routine pre-operative work, the surgery itself, and normal post-operative follow-up care into one surgical allowance.', category: 'Concepts' },
      { id: 'fc-156-2', front: 'Which document is essential before finalized surgical coding can occur?', back: 'The finalized, signed operative report (not just a brief preliminary placeholder).', category: 'Documentation' },
      { id: 'fc-156-3', front: 'Why verify BOTH procedure and facility on a surgical authorization?', back: 'Authorizations are often tied strictly to a specific approved location (e.g., ASC vs. hospital outpatient).', category: 'Authorization' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-156-1',
        prompt: 'A patient returns two weeks after a procedure strictly for a routine scheduled check of the healing incision with no new unrelated problem. Conceptually, how is that handled under a global surgical package?',
        options: [
          'It is generally treated as part of the bundled routine post-operative follow-up care rather than billed as a separate new visit (verify specific payer/procedure rules officially)',
          'Double-bill it automatically as an unrelated emergency visit',
          'Skip documenting the recovery visit entirely',
          'Ask the anesthesia team to bill it instead',
        ],
        correctIndex: 0,
        explanation: 'Routine post-operative recovery visits are conceptually included within active surgical follow-up packages.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_CLIA, CIT_ACADEMY_MD34],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Conceptual education only; zero invented surgical codes, modifiers, or global-day tables.',
    governance: GOV_BATCH10_MD34,
  },

  // 22. ule-157
  {
    lessonId: 'ule-157',
    slug: 'emergency-department-urgent-care-workflows',
    title: 'Emergency Department and Urgent Care Facility-Professional Workflows',
    summary:
      'Contrasts hospital Emergency Department (ED) RCM—24/7 unscheduled stabilization, high-acuity facility + physician dual billing, and emergency protections—with lower-acuity freestanding urgent care clinics.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-34',
      domainSlug: 'telehealth-lab-radiology-surgery-ancillary',
      domainTitle: 'Telehealth, Laboratory, Radiology, Surgery and Ancillary Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-34-a',
      topicId: 'top-34-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 15,
    oneLineDefinition:
      'Emergency Department billing handles unscheduled, 24/7 emergency stabilization with coordinated hospital facility and ED physician claims—never delaying urgent triage for payment checks—while urgent care clinics handle lower-acuity walk-in visits.',
    learningObjectives: [
      'Explain why clinical screening and emergency stabilization always come BEFORE financial/insurance collection inside a US ED.',
      'Compare ED dual-entity billing (hospital facility + independent/employed ED physician group) with freestanding urgent care billing.',
      'Identify common ED billing complications: missing IDs, unknown unconscious patients, accident origin, and ED-to-inpatient conversion.',
    ],
    whatYouShouldStudyFirst: 'Review Surgical Billing, Perioperative Workflows and Global-Period Concepts (ule-156).',
    whatComesNext: 'Continue to Physical, Occupational and Speech Therapy Billing Fundamentals (ule-158).',
    prerequisites: ['ule-156'],
    previousLessonId: 'ule-156',
    nextLessonId: 'ule-158',
    explanations: {
      simple: {
        heading: 'Care First, Paperwork Safely After',
        body: 'In a hospital emergency room, doctors and nurses help the patient immediately—no one asks for an insurance card before checking if someone is safe. Later, registration staff politely gather details, and billing handles both the hospital’s care and the ER doctor’s work.',
        analogy: 'Like firefighters stopping a fire first and sorting out insurance paperwork once everyone is safely outside.',
      },
      beginner: {
        heading: 'Why ED Billing Has Unique Operational Challenges',
        body: 'Emergency departments run 24/7 with no appointments, meaning zero pre-visit clearance. Patients may arrive unconscious, without ID cards, or after car crashes or workplace injuries. Hospital staff complete registration safely alongside or after medical screening and stabilization.',
        keyPoints: [
          'In the US, federal emergency-care principles (such as EMTALA concepts) require stabilizing emergency care regardless of ability to pay.',
          'ED visits often generate separate hospital facility and ED clinician claims—plus radiology or lab reads if applicable.',
        ],
      },
      intermediate: {
        heading: 'ED-to-Inpatient Conversion & Urgent Care Distinction',
        body: 'When an ED patient is sick enough to be formally admitted inpatient to the SAME hospital, the hospital facility charges for the ED visit generally roll into the inpatient admission workflow—whereas outpatient ED visits release separately. Urgent care clinics differ in licensure, capabilities, and usually simpler single-claim billing.',
        keyPoints: [
          'Patients sometimes confuse freestanding ERs with urgent care clinics; clear signage and transparent explanations prevent major surprise-bill anger.',
          'Separate ED physician groups frequently use external billing vendors—making shared demographic feeds critical.',
        ],
      },
      professional: {
        heading: 'Post-Stabilization Financial Clearance & Charity Care',
        body: 'Because uncompensated and under-insured volume is higher in emergency care, ED access teams specialize in compassionate bedside registration, Medicaid eligibility screening, financial assistance notices, and careful trauma/accident payer discovery.',
        operationalFocus: [
          'Never hold up emergency clinical screening for upfront payment collection.',
          'Verify whether an ED visit transitioned to observation or inpatient admission before releasing standalone ED facility claims.',
        ],
      },
      expert: {
        heading: 'Emergency Billing Protections & Policy Sensitivity',
        body: 'Federal and state surprise-billing protections (such as US No Surprises Act concepts) restrict certain out-of-network emergency balance billing. Treat exact statutory details, dispute timelines, and arbitration rules as policy-sensitive legal areas verified with compliance counsel.',
        strategicConsiderations: [
          'Never provide legal interpretation of EMTALA or surprise-billing statutes inside billing scripts.',
          'Keep ED facility-level criteria anchored in documented resource consumption and internal compliant policies.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-157-1',
        title: 'Emergency Department vs. Urgent Care Comparison',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-157-ed-uc' },
          {
            type: 'warning-compliance',
            title: 'Clinical Safety Always Precedes Billing',
            body: 'In US hospital emergency departments, emergency screening and stabilization must NEVER be delayed to verify insurance or collect deposits. Financial registration occurs appropriately alongside or after stabilization in accordance with applicable law.',
          },
          { type: 'glossary-ref', termIds: ['term-emergency-department-billing', 'term-facility-charges', 'term-inpatient-services', 'term-outpatient-services'] },
        ],
      },
      {
        id: 'sec-157-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Emergency stabilization always comes before financial collection in US hospital EDs.',
              'ED encounters commonly generate separate hospital facility and ED clinician claims unless admitted inpatient (hospital side rolls in).',
              'Urgent care clinics handle lower-acuity walk-ins under distinct licensure and generally simpler billing.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-157-ed-uc',
        caption: 'Emergency Department vs. Urgent Care Overview (US Conceptual)',
        headers: ['Feature', 'Hospital Emergency Department (ED)', 'Freestanding Urgent Care Clinic'],
        rows: [
          ['Acuity & Hours', 'Life/limb emergencies, 24/7 hospital-backed', 'Minor acute illnesses/injuries, extended hours'],
          ['Financial Check Timing', 'Strictly after/alongside medical screening', 'At walk-in check-in for non-emergencies'],
          ['Typical Claim Pattern', 'Hospital facility + ED clinician (+ ancillary reads)', 'Usually single global professional/clinic claim'],
          ['Admission Link', 'If admitted same hospital, facility rolls into stay', 'Transfers patient externally if acute admission needed'],
        ],
        footnote: 'General conceptual overview—NOT legal advice on EMTALA or surprise-billing statutes.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-emergency-department-billing', 'term-facility-charges', 'term-inpatient-services', 'term-outpatient-services'],
    terminologyHighlights: [
      { abbr: 'ED', term: 'Emergency Department Billing', glossaryId: 'term-emergency-department-billing', note: '24/7 stabilization-first hospital and physician workflows.' },
    ],
    relatedLessons: ['ule-142', 'ule-147', 'ule-151'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-157-1', front: 'Should ED staff ever demand an insurance deposit before a patient receives emergency screening?', back: 'No—emergency screening and stabilization always come before financial collection under US emergency-care principles.', category: 'Ethics' },
      { id: 'fc-157-2', front: 'What generally happens to same-hospital ED facility charges if the patient is admitted as an inpatient?', back: 'They are typically rolled into the inpatient hospital stay institutional claim rather than billed as a separate outpatient ED claim.', category: 'Facility' },
      { id: 'fc-157-3', front: 'Why do patients sometimes get confused by freestanding ERs versus urgent care clinics?', back: 'Similar storefronts mask sharply different hospital-level licensure, acuity, and dual-billing structures.', category: 'Patient Trust' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-157-1',
        prompt: 'A patient arrives at a hospital Emergency Department with severe chest pain and has no wallet or insurance card. What is the required operational priority?',
        options: [
          'Proceed immediately with emergency medical screening and stabilization, then handle identification and financial registration safely afterward',
          'Turn the patient away until an insurance card arrives',
          'Require cash upfront before triage',
          'Send the patient home to upload portal photos first',
        ],
        correctIndex: 0,
        explanation: 'Patient safety and emergency stabilization always come strictly ahead of billing and financial registration.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_CLIA, CIT_ACADEMY_MD34],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Educational awareness ONLY—not legal advice regarding EMTALA or federal surprise-billing rules.',
    governance: GOV_BATCH10_MD34,
  },

  // 23. ule-158
  {
    lessonId: 'ule-158',
    slug: 'physical-occupational-speech-therapy-billing',
    title: 'Physical, Occupational and Speech Therapy Billing Fundamentals',
    summary:
      'Explores rehabilitation therapy RCM—covering Physical Therapy (PT), Occupational Therapy (OT), and Speech-Language Pathology (SLP)—with emphasis on plans of care, recurring visit limits, timed vs. untimed documentation, and progress re-evaluations.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-34',
      domainSlug: 'telehealth-lab-radiology-surgery-ancillary',
      domainTitle: 'Telehealth, Laboratory, Radiology, Surgery and Ancillary Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-34-a',
      topicId: 'top-34-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Rehabilitation therapy billing (PT, OT, SLP) tracks recurring treatment episodes anchored by signed plans of care, accurate timed/untimed treatment logs, visit/dollar benefit caps, and documented functional progress.',
    learningObjectives: [
      'Differentiate the clinical focus of PT, OT, and SLP while recognizing their shared recurring-episode RCM controls.',
      'Explain why signed plans of care, active authorizations, and remaining visit counts must be tracked continuously.',
      'Describe conceptually why timed therapy services demand exact documented minutes rather than rough schedule guesses.',
    ],
    whatYouShouldStudyFirst: 'Review Emergency Department and Urgent Care Facility-Professional Workflows (ule-157).',
    whatComesNext: 'Continue to Ancillary Services Integration, Cross-Department Reconciliation and Quality Assurance (ule-159).',
    prerequisites: ['ule-157'],
    previousLessonId: 'ule-157',
    nextLessonId: 'ule-159',
    explanations: {
      simple: {
        heading: 'Tracking Multi-Week Healing One Session at a Time',
        body: 'Physical, occupational, and speech therapy usually take many visits over several weeks. Billing teams keep track of the doctor’s approved care plan, count how many visits insurance allows, record exact minutes of each exercise or session, and show whether the patient is making real progress.',
        analogy: 'Like a multi-week coaching package where every session is logged, total remaining sessions are counted, and progress is checked every few weeks.',
      },
      beginner: {
        heading: 'Shared Pillars Across PT, OT & SLP',
        body: 'Physical Therapy (PT) restores strength, balance, and mobility. Occupational Therapy (OT) rebuilds daily-living skills (dressing, hand function, work tasks). Speech-Language Pathology (SLP) addresses speech, language, voice, cognitive communication, and swallowing. All three share recurring plans of care, authorization monitoring, and discipline-specific identification.',
        keyPoints: [
          'Always verify whether a patient’s plan combines PT + OT + SLP under one shared annual visit limit OR tracks them separately.',
          'Check whether a physician referral/order is required by the payer (distinct from state direct-access licensure rules).',
        ],
      },
      intermediate: {
        heading: 'Timed vs. Untimed Documentation Essentials',
        body: 'Some therapy activities are billed conceptually by documented time spent directly with the patient, while others are untimed session-based services. Exact documented direct-treatment minutes—never total building time or scheduled appointment length—govern accurate unit calculation under official rules.',
        keyPoints: [
          'Expired plans of care or missing clinician signatures silently stall entire weeks of recurring therapy claims.',
          'Group therapy vs. individual one-on-one therapy must be recorded accurately and never blended together.',
        ],
      },
      professional: {
        heading: 'Managing Recurring Episode Tracking & Audits',
        body: 'Rehab clinics prevent high denial rates with automated visit-counter alerts (flagging renewals several visits ahead of cap expiration), daily note-signature queues, and periodic progress-note/medical-necessity audits showing measurable functional improvement or skilled maintenance rationale.',
        operationalFocus: [
          'Never guess exact timed-unit rounding tables—verify current CMS/payer rules directly.',
          'Separate workers’ comp or auto-injury rehab cases cleanly from standard health-plan visit counters.',
        ],
      },
      expert: {
        heading: 'Skilled-Need Documentation & Value Alignment',
        body: 'Payers scrutinize therapy episodes heavily for whether services truly require a licensed therapist’s skill versus independent home exercises. Clear objective functional goals and measured progress notes protect patient access ethically.',
        strategicConsiderations: [
          'Never invent therapy CPT codes, minute-calculation tables, modifiers, or Medicare threshold dollar amounts.',
          'Verify all state direct-access rules separately from individual payer reimbursement requirements.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-158-1',
        title: 'Therapy Discipline & Control Matrix',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-158-therapy' },
          { type: 'glossary-ref', termIds: ['term-therapy-services', 'term-specialty-authorization', 'term-service-documentation', 'term-ancillary-services'] },
        ],
      },
      {
        id: 'sec-158-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'PT, OT, and SLP share recurring RCM controls: signed plans of care, visit/auth counters, and progress updates.',
              'Record exact direct treatment minutes and modality (individual vs. group)—never copy scheduled slot lengths.',
              'Check whether benefit visit caps are combined across disciplines or tracked individually.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-158-therapy',
        caption: 'PT, OT & SLP Billing Essentials (Conceptual)',
        headers: ['Discipline', 'Clinical Focus', 'Recurring RCM Watch Item'],
        rows: [
          ['Physical Therapy (PT)', 'Mobility, strength, gait, balance, pain', 'Exact timed minutes, injury cause, cap count'],
          ['Occupational Therapy (OT)', 'Daily-living tasks, fine motor, adaptive skills', 'Signed plan of care & combined vs. separate cap'],
          ['Speech-Language (SLP)', 'Speech, language, cognition, swallowing', 'Functional goals, evaluation vs. treatment split'],
        ],
        footnote: 'Conceptual overview only; exact timed-unit rules, modifiers, and threshold caps must be verified officially.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-therapy-services', 'term-specialty-authorization', 'term-service-documentation', 'term-ancillary-services'],
    terminologyHighlights: [
      { abbr: 'PT/OT/SLP', term: 'Therapy Services', glossaryId: 'term-therapy-services', note: 'Recurring rehab plans of care, visit limits & exact minutes.' },
    ],
    relatedLessons: ['ule-139', 'ule-159'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-158-1', front: 'Why check whether PT, OT, and SLP share a "combined" annual visit limit?', back: 'If combined, visits used in one discipline reduce remaining covered visits available in the others.', category: 'Benefits' },
      { id: 'fc-158-2', front: 'Should timed therapy minutes be copied from the scheduled calendar slot length?', back: 'No—document exact actual direct-treatment minutes delivered inside the clinical note.', category: 'Documentation' },
      { id: 'fc-158-3', front: 'What happens if a therapy clinic keeps treating past an expired plan of care or auth window?', back: 'Downstream claims face avoidable denials and potential patient-balance disputes.', category: 'Authorization' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-158-1',
        prompt: 'What is the most reliable way for a rehabilitation clinic to prevent surprise visit-limit denials across recurring PT/OT/SLP sessions?',
        options: [
          'Verify whether visit caps are combined or separate upfront, maintain signed active plans of care, track exact direct minutes, and trigger renewal alerts before caps run out',
          'Ignore remaining visit counts until claims deny months later',
          'Copy 60 minutes onto every note automatically even for shorter sessions',
          'Skip progress notes once the initial evaluation is complete',
        ],
        correctIndex: 0,
        explanation: 'Proactive episode tracking, accurate timed notes, and renewal alerts protect both clinic revenue and patient care continuity.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_CLIA, CIT_ACADEMY_MD34],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Conceptual education only; zero invented therapy codes, timed-unit tables, or payer dollar caps.',
    governance: GOV_BATCH10_MD34,
  },

  // 24. ule-159
  {
    lessonId: 'ule-159',
    slug: 'ancillary-services-integration-reconciliation-qa',
    title: 'Ancillary Services Integration, Cross-Department Reconciliation and Quality Assurance',
    summary:
      'Brings together Batch 10 (Domains md-32, md-33, and md-34) by mapping how telehealth, laboratory, radiology, surgery, ED, and therapy connect cleanly to core EHR/PM/billing platforms—enforced through cross-department reconciliation and ethical QA.',
    lessonType: 'professional-skill',
    taxonomy: {
      domainId: 'md-34',
      domainSlug: 'telehealth-lab-radiology-surgery-ancillary',
      domainTitle: 'Telehealth, Laboratory, Radiology, Surgery and Ancillary Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-34-a',
      topicId: 'top-34-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Ancillary service integration unites specialty clinics, hospitals, labs, imaging suites, operating rooms, telehealth platforms, and therapy departments around shared patient identity, verified orders, component ownership, and daily end-to-end reconciliation.',
    learningObjectives: [
      'Map how orders, results, authorizations, and charges flow between core clinical care and ancillary service lines.',
      'Build a repeatable daily cross-department reconciliation checklist catching lost, delayed, or duplicated ancillary charges.',
      'Summarize how ethical QA, transparent patient communication, and verified official references sustain accuracy across complex care networks.',
    ],
    whatYouShouldStudyFirst: 'Review Physical, Occupational and Speech Therapy Billing Fundamentals (ule-158).',
    whatComesNext: 'Return to the Curriculum Matrix to track remaining global and career domains (md-35–md-37).',
    prerequisites: ['ule-158'],
    previousLessonId: 'ule-158',
    nextLessonId: 'ule-160',
    explanations: {
      simple: {
        heading: 'Keeping Every Part of the Healthcare Team Connected',
        body: 'One patient might visit a clinic, talk by video later, get a blood test, take an X-ray, and go to physical therapy. Good billing keeps all those pieces linked to the right patient, confirms each job truly finished, and double-checks every bill fairly.',
        analogy: 'Like an air-traffic controller guiding different planes—cargo, passenger, and rescue—smoothly onto shared runways without collisions or lost flights.',
      },
      beginner: {
        heading: 'Why Ancillary Handoffs Leak Revenue',
        body: 'Whenever work crosses between two departments or two separate software tools (for example: EHR -> PACS imaging archive -> billing PM, or clinic -> external lab), data can drop silently. Unmapped test codes, missing signatures, stale insurance IDs, and unlinked authorizations account for most avoidable errors.',
        keyPoints: [
          'Keep one single accurate patient identity (MRN) and active insurance source synced across every department.',
          'Always reconcile ordered volume vs. completed/resulted volume vs. billed volume.',
        ],
      },
      intermediate: {
        heading: 'Three-Way Ancillary Control Loop',
        body: '1) Pre-Service Gate: valid order + medical indication + payer auth + network/site check. 2) Completion Gate: documented performance + signed report/MAR/minutes + accurate component owner. 3) Post-Service Gate: interface error review + PB/HB alignment + remittance/cash tie-out.',
        keyPoints: [
          'Sample high-complexity lines (surgery, infusions, advanced imaging, dual PB/HB) more heavily inside QA calendars.',
          'Keep time-sensitive policies (especially telehealth and site-of-service notices) on scheduled re-verification cycles.',
        ],
      },
      professional: {
        heading: 'Enterprise Cross-Department Revenue Integrity',
        body: 'Health-system RCM leaders connect Specialty Directors, Hospital Billing, Professional Billing, Lab/Imaging Managers, HIM/CDI, Pharmacy, Rehab, and Health IT in one concise monthly governance dashboard—measuring unbilled backlogs, component-split edits, and recurring root causes.',
        operationalFocus: [
          'Resolve broken interface queues daily rather than patching missing charges manually at month-end.',
          'Reward accurate, truthful, patient-friendly resolution—never volume-chasing shortcuts.',
        ],
      },
      expert: {
        heading: 'Completing the US Operational Picture Before Global Perspectives',
        body: 'With specialty billing (md-32), professional/facility billing (md-33), and telehealth/ancillary services (md-34) integrated conceptually, learners now hold a complete operational map of US healthcare delivery—ready for global financing comparisons (md-35), career pathways (md-36), and RCM leadership (md-37).',
        strategicConsiderations: [
          'Maintain strict jurisdiction boundaries: never extrapolate US dual-billing, CLIA, or CMS-1500/UB-04 rules onto foreign systems.',
          'Keep every authoritative source verified through human CMS review before citing specific regulations.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-159-1',
        title: 'Ancillary Service Integration Map',
        blocks: [
          { type: 'diagram', diagramId: 'diag-159-ancillary' },
          { type: 'comparison-table', tableId: 'tbl-159-recon' },
          { type: 'glossary-ref', termIds: ['term-ancillary-services', 'term-revenue-capture', 'term-claim-coordination', 'term-facility-reconciliation', 'term-documentation-integrity'] },
        ],
      },
      {
        id: 'sec-159-2',
        title: 'Key Takeaways Across Batch 10',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Orders, results, signatures, authorizations, and component ownership must travel intact across every ancillary interface.',
              'Volume reconciliation (ordered -> completed/resulted -> posted -> billed) catches both silent leakage and duplicates.',
              'Ethical revenue integrity, verified official sources, and clear patient explanations unite every specialty and setting.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-159-recon',
        caption: 'Cross-Department Ancillary Reconciliation Checklist (Conceptual)',
        headers: ['Service Line', 'Volume Source A', 'Billing Source B', 'Critical Release Gate'],
        rows: [
          ['Telehealth', 'Completed virtual schedule', 'Draft claim queue', 'Active policy + location + consent + modality'],
          ['Laboratory', 'Resulted specimen log', 'Performing lab charges', 'CLIA site + valid result + no duplicate'],
          ['Radiology', 'PACS completed exams', 'TC/PC draft claims', 'Signed report + component ownership match'],
          ['Surgery', 'OR/ASC case & implant log', 'Facility + surgeon/anesthesia', 'Op note + auth site + global-package check'],
          ['Therapy (PT/OT/SLP)', 'Signed session notes', 'Recurring claim batch', 'Active plan of care + exact minutes + cap check'],
        ],
        footnote: 'Conceptual enterprise QA checklist only; zero proprietary codes, payer deadlines, or benchmark rates.',
      },
    ],
    diagrams: [
      {
        id: 'diag-159-ancillary',
        kind: 'ancillary-service-integration-map',
        title: 'Ancillary Service Integration & Reconciliation Map',
        description: 'Shows Lab, Radiology, Pharmacy, Surgery, ED, Telehealth, and Therapy feeding unified EHR/PM, QA, and billing reconciliation controls.',
        caption: 'Conceptual integration map illustrating shared identity, verified orders, completion gates, and end-to-end reconciliation.',
        accessibleSummary: 'Central hub connects Core EHR/PM & Patient Identity to six ancillary spokes—Telehealth, Laboratory, Radiology, Surgery/OR, Emergency Dept, and Therapy (PT/OT/SLP)—all feeding three shared control layers: Pre-Service Auth & Policy Check, Completion/Signed-Report Gate, and Cross-Department Claim Reconciliation.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-ancillary-services', 'term-revenue-capture', 'term-claim-coordination', 'term-facility-reconciliation', 'term-documentation-integrity'],
    terminologyHighlights: [
      { abbr: 'QA', term: 'Ancillary Services', glossaryId: 'term-ancillary-services', note: 'Diagnostic, virtual, procedural, and rehab services integrated into RCM.' },
    ],
    relatedLessons: ['ule-143', 'ule-151', 'ule-152', 'ule-154', 'ule-155', 'ule-156', 'ule-158'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-159-1', front: 'What three quantities belong in a basic ancillary volume reconciliation?', back: 'Ordered volume, completed/resulted volume, and posted/billed claim volume.', category: 'Reconciliation' },
      { id: 'fc-159-2', front: 'Why monitor interface error queues daily across labs, PACS, and PM systems?', back: 'Dropped messages create silent unbilled care and delayed billing past timely limits.', category: 'Integration' },
      { id: 'fc-159-3', front: 'Should US dual-billing or CLIA rules be assumed valid in every country?', back: 'No—national health financing, facility billing, and lab regulations differ substantially worldwide.', category: 'Global' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-159-1',
        prompt: 'Which practice best prevents lost charges and duplicate claims across an integrated hospital network offering telehealth, lab, imaging, surgery, and therapy?',
        options: [
          'Maintaining shared patient identity/coverage feeds, enforcing completion/signed-report release gates, and reconciling departmental logs against posted claims daily',
          'Disabling interface validation so unmapped tests pass through silently',
          'Billing every ordered service immediately before it is performed or signed',
          'Treating every ancillary department as disconnected with zero QA review',
        ],
        correctIndex: 0,
        explanation: 'Unified identity, completion gating, and daily multi-source reconciliation safeguard revenue integrity and compliance across every service line.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_TELEHEALTH_HHS, CIT_CMS_CLIA, CIT_ACADEMY_MD34],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Conceptual integration synthesis; official HHS/CMS links pending human verification.',
    governance: GOV_BATCH10_MD34,
  },
];
