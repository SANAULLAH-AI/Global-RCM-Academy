import type { UniversalLessonRecord } from '../../types/lessonEngine';

export const LESSONS_FOUNDATIONS: UniversalLessonRecord[] = [
  {
    lessonId: 'ule-001',
    slug: 'what-is-medical-billing',
    title: 'What Is Medical Billing?',
    summary:
      'An accurate, beginner-to-professional introduction to how healthcare organizations prepare, transmit, track, and reconcile claims for clinical services.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-01',
      domainSlug: 'medical-billing-fundamentals',
      domainTitle: 'Medical Billing Fundamentals and Professional Foundations',
      departmentGroup: 'Foundations & Clinical Context',
      categoryId: 'cat-01-a',
      topicId: 'top-01-1',
      conceptIds: ['con-rcm-lifecycle', 'con-clean-claim'],
    },
    difficulty: 'Absolute Beginner',
    estimatedDurationMinutes: 12,
    oneLineDefinition:
      'Medical billing is the structured administrative process of translating completed healthcare services into standardized claims, submitting them to payers or responsible parties, and accurately reconciling payments and balances.',
    learningObjectives: [
      'Define medical billing in plain operational terms without confusing it with clinical care or coding.',
      'Explain the four core handoffs that move a completed visit to a reconciled account balance.',
      'Distinguish between a front-end clearinghouse rejection and a formal post-adjudication claim denial.',
      'Recognize why jurisdiction matters when applying US administrative billing rules.',
    ],
    whatYouShouldStudyFirst:
      'No prior healthcare background is required. This is the recommended entry lesson for absolute beginners.',
    whatComesNext:
      'Continue to "What Is Revenue Cycle Management?" to see how medical billing fits inside the broader patient-to-payment lifecycle.',
    prerequisites: [],
    nextLessonId: 'ule-002',
    explanations: {
      simple: {
        heading: 'The Restaurant Receipt Analogy (No Jargon)',
        body: 'Imagine visiting a clinic where someone else agrees to pay part of your bill. Medical billing is the work of writing an accurate itemized invoice, sending it to the right payer, checking that they answered correctly, and then letting you know if any small leftover amount belongs to you.',
        analogy:
          'Just like a careful accountant matches receipts to bank deposits, a medical biller matches services delivered to insurance replies and final ledger balances.',
      },
      beginner: {
        heading: 'How a Claim Connects Care to Payment',
        body: 'After a patient finishes an appointment, the clinic cannot simply ask an insurer to "pay for Tuesday’s visit." It must build a standardized electronic claim listing who gave the care, who received it, why care was needed, and what service occurred. Medical billers verify that information, transmit the claim, read the insurer’s reply, post payments, and resolve errors.',
        keyPoints: [
          'Medical billers handle financial communication between providers, payers, and patients.',
          'They rely on accurate registration details collected at check-in and clinical codes documented from the visit.',
          'When payment differs from the expected amount, billers investigate rather than guessing or writing off balances.',
        ],
      },
      intermediate: {
        heading: 'Operational Workflow Across Claim Creation and Reconciliation',
        body: 'At an operational level, medical billing spans charge review, claim scrubbing, electronic transmission (typically through a clearinghouse in the United States), acknowledgment tracking, remittance posting (ERA/EOB), denial triage, and patient statement cycles. A claim that passes initial formatting checks is often called a "clean claim."',
        keyPoints: [
          'Front-end rejections occur before adjudication due to syntax, formatting, or missing required fields.',
          'Formal denials occur after payer review and carry standardized adjustment reason codes explaining the outcome.',
          'Reconciliation separates payer disbursements, contractual adjustments, and verified patient responsibility.',
        ],
      },
      professional: {
        heading: 'Compliance, Ledger Integrity, and Contract Alignment',
        body: 'Professional medical billing ensures every claim accurately reflects documented services, active payer enrollment, applicable coverage rules, and contractual allowed amounts. Billers maintain dual-sided ledger integrity—ensuring provider accounts receivable balance against actual cash deposits while avoiding improper balance billing of protected member portions.',
        operationalFocus: [
          'Monitor clearinghouse acknowledgment windows daily to protect payer timely filing deadlines.',
          'Audit zero-pay and partial-pay remittance lines against contracted fee schedules before posting adjustments.',
          'Feed recurring front-end rejection patterns back to registration and intake teams to prevent rework.',
        ],
      },
      expert: {
        heading: 'Systemic Yield, Cost-to-Collect, and Cross-Jurisdiction Boundaries',
        body: 'At an executive or auditing level, medical billing is evaluated as a precision throughput engine rather than clerical data entry. First-pass claim acceptance, rework cost per claim, net cash conversion velocity, and compliance exposure all depend on upstream data discipline. Critically, US multi-payer claim mechanics (e.g., X12 837/835, CARC/RARC, CMS-1500/UB-04) cannot be ported blindly to single-payer, statutory social insurance, or regional billing regimes.',
        strategicConsiderations: [
          'Automate repetitive edit resolution and remittance posting only where exception governance flags underpayments accurately.',
          'Separate domestic US regulatory workflows from international revenue cycle models in multi-region education or operations.',
          'Prioritize root-cause prevention across scheduling, eligibility, and documentation over expanding back-end rework capacity.',
        ],
      },
    },
    sections: [
      {
        id: 'overview-definition',
        title: 'Core Definition & Purpose',
        subtitle: 'Why healthcare organizations need dedicated billing functions',
        blocks: [
          {
            type: 'definition',
            term: 'Medical Billing',
            definition:
              'The administrative and financial process of assembling accurate claims for completed healthcare services, submitting them to payers or responsible parties, monitoring adjudication outcomes, posting payments and adjustments, and resolving remaining balances.',
            sourceClassification: 'educational-interpretation',
          },
          {
            type: 'paragraph',
            text: 'Unlike retail transactions where payment occurs immediately at a counter, healthcare services are frequently paid days, weeks, or months after care is delivered—often split between one or more health plans and the patient. Medical billing bridges that timing and communication gap so clinical teams can focus on patient care while the organization maintains transparent, compliant financial records.',
          },
          {
            type: 'warning-compliance',
            title: 'Jurisdiction & Scope Notice',
            body: 'Examples referencing electronic claims, clearinghouses, Explanation of Benefits (EOB), or federal identifiers describe common United States administrative practices. Other countries use different public financing, invoice, and privacy rules. Never enter real patient records or Protected Health Information (PHI) into practice exercises.',
            jurisdictionNote: 'Global concepts with US operational examples',
          },
        ],
      },
      {
        id: 'rcm-relevance',
        title: 'Why Medical Billing Matters in Healthcare',
        blocks: [
          {
            type: 'list',
            title: 'Operational impact across stakeholders',
            items: [
              'For patients: Clear, accurate bills reduce confusion, surprise balances, and delayed dispute resolution.',
              'For providers: Timely, accurate claims sustain clinic payroll, equipment, and uninterrupted access to care.',
              'For payers: Standardized, complete claims lower manual review effort and speed accurate benefit adjudication.',
              'For compliance teams: Disciplined documentation alignment prevents accidental billing errors, duplicate submissions, and improper adjustments.',
            ],
          },
          {
            type: 'explanation',
            title: 'Is Medical Billing Only About Entering Charges?',
            collapsible: true,
            defaultOpen: false,
            body: 'No. Charge entry is only one early step. Skilled billers spend substantial time verifying that claims pass edit checks, interpreting remittance notices, identifying why a payer adjusted or denied a line, coordinating corrections with coders or front-desk staff, and reconciling deposits accurately.',
          },
        ],
      },
      {
        id: 'step-by-step-workflow',
        title: 'How It Works: Core Billing Workflow',
        subtitle: 'From completed clinical encounter to balanced ledger',
        blocks: [
          { type: 'diagram', diagramId: 'diag-claim-flow-1' },
          {
            type: 'numbered-workflow',
            title: 'Six Core Medical Billing Steps',
            steps: [
              {
                stepNumber: '01',
                title: 'Receive Encounter Charges & Codes',
                owner: 'Provider / Coder',
                description: 'Obtain verified demographics, active insurance details, and finalized service/diagnosis codes linked to the visit.',
                output: 'Draft encounter charge record',
              },
              {
                stepNumber: '02',
                title: 'Scrub the Claim for Errors',
                owner: 'Billing Software / Biller',
                description: 'Run automated edits checking required identifiers, member ID formatting, date alignment, and basic completeness rules.',
                output: 'Validated claim ready to send',
              },
              {
                stepNumber: '03',
                title: 'Submit Claim Electronically',
                owner: 'Biller / Clearinghouse',
                description: 'Transmit the standardized claim batch to the clearinghouse or payer gateway and monitor front-end acceptance reports.',
                output: 'Accepted claim acknowledgment',
              },
              {
                stepNumber: '04',
                title: 'Track Adjudication & Status',
                owner: 'Billing / AR Team',
                description: 'Confirm the payer received the claim into its processing queue and follow up if responses exceed expected windows.',
                output: 'Pending or adjudicated claim status',
              },
              {
                stepNumber: '05',
                title: 'Post Payments & Adjustments',
                owner: 'Payment Poster',
                description: 'Record payer payment, contractual write-offs, and verified patient cost-sharing using the remittance advice.',
                output: 'Balanced claim line and deposit match',
              },
              {
                stepNumber: '06',
                title: 'Resolve Denials or Bill Remaining Balance',
                owner: 'AR / Patient Billing',
                description: 'Investigate unpaid or denied lines for correction/appeal, or send a transparent statement for verified patient portions.',
                output: 'Zero resolved balance',
              },
            ],
          },
        ],
      },
      {
        id: 'worked-example-section',
        title: 'Realistic Simplified Scenario',
        blocks: [{ type: 'worked-example', exampleId: 'ex-clinic-visit-bill' }],
      },
      {
        id: 'comparison-section',
        title: 'Rejection vs. Denial Comparison',
        blocks: [{ type: 'comparison-table', tableId: 'tbl-rej-vs-den' }],
      },
      {
        id: 'formula-section',
        title: 'Key Billing Metric Formula (Illustrative)',
        blocks: [{ type: 'formula', formulaId: 'form-clean-claim-rate' }],
      },
      {
        id: 'mistakes-best-practices',
        title: 'Common Mistakes & Best Practices',
        blocks: [
          {
            type: 'common-mistakes',
            items: [
              {
                mistake: 'Assuming a transmitted claim is automatically paid or accepted.',
                reality: 'A claim can fail clearinghouse formatting checks silently unless acknowledgments are reviewed promptly.',
              },
              {
                mistake: 'Treating every unpaid line as a write-off.',
                reality: 'Many unpaid balances are recoverable administrative issues that simply need corrected data or timely documentation.',
              },
              {
                mistake: 'Sending a bill to the patient before insurance finishes processing.',
                reality: 'In-network contractual terms generally require adjudication first so patients are not overbilled before allowed amounts are determined.',
              },
            ],
          },
          {
            type: 'best-practices',
            items: [
              {
                practice: 'Confirm acceptance reports every business day.',
                reason: 'Catches missing identifiers and formatting stops while timely filing windows remain wide open.',
              },
              {
                practice: 'Document every follow-up action clearly.',
                reason: 'Clear timestamps, reference numbers, and next-step notes prevent duplicated calls and missed deadlines.',
              },
              {
                practice: 'Verify official rules externally when unsure.',
                reason: 'Coding guidelines, payer policies, and statutory rules change annually and vary by jurisdiction.',
              },
            ],
          },
        ],
      },
      {
        id: 'summary-and-glossary',
        title: 'Key Takeaways & Terminology',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Medical billing translates completed care into standardized claims, manages payer communication, and reconciles final balances.',
              'Clean, verified intake data dramatically reduces downstream rework and payment delays.',
              'Front-end rejections occur before payer review; denials occur after formal adjudication.',
              'Always separate general RCM principles from country- or payer-specific rules.',
            ],
          },
          {
            type: 'glossary-ref',
            termIds: ['term-clean-claim', 'term-clearinghouse', 'term-eob', 'term-era', 'term-denial'],
          },
          {
            type: 'professional-note',
            title: 'Educational Accuracy Reminder',
            body: 'This lesson presents conceptual workflow foundations only. It does not reproduce licensed CPT, ICD-10-CM, or HCPCS code sets, payer-specific fee schedules, or legal compliance determinations.',
          },
          {
            type: 'download-placeholder',
            resourceId: 'res-billing-checklist',
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-clinic-visit-bill',
        title: 'Primary Care Clinic Follow-Up Visit',
        scenarioLabel: 'Simplified Fictional Scenario (Illustrative Only)',
        context:
          'A fictional outpatient clinic completes a routine follow-up visit for an insured adult member ("Patient A"). No real patient data, code numbers, or contracted rates are used.',
        steps: [
          {
            label: 'Step 1 — Visit Completed',
            detail: 'The clinician documents the encounter and selects placeholder diagnostic and service descriptors inside the clinic EHR.',
          },
          {
            label: 'Step 2 — Pre-Bill Scrubbing',
            detail: 'The billing system catches a transposed digit in the subscriber member ID before submission. The biller corrects it using the verified intake record.',
          },
          {
            label: 'Step 3 — Submission & Acceptance',
            detail: 'The corrected electronic claim passes clearinghouse validation and enters the fictional health plan’s adjudication queue.',
          },
          {
            label: 'Step 4 — Remittance Received',
            detail: 'The payer returns an electronic remittance showing the plan’s allowed amount, plan payment, contractual adjustment, and remaining patient share.',
          },
          {
            label: 'Step 5 — Final Reconciliation',
            detail: 'The biller matches the payment deposit to the remittance, posts the adjustment, and queues an accurate statement for the patient’s verified balance.',
          },
        ],
        outcome:
          'Because the transposed ID was caught during scrubbing, the clinic avoided a front-end rejection and resolved the visit balance on the first submission cycle.',
        educationalNote:
          'Simplified fictional example designed to illustrate workflow sequence only—actual timelines, documentation requirements, and payment terms vary by payer and jurisdiction.',
      },
    ],
    tables: [
      {
        id: 'tbl-rej-vs-den',
        caption: 'Front-End Rejection vs. Post-Adjudication Denial',
        headers: ['Feature', 'Front-End Rejection', 'Formal Claim Denial'],
        rows: [
          ['When it occurs', 'Before the payer adjudicates the claim', 'After the payer reviews and adjudicates the claim'],
          ['Who issues it', 'Clearinghouse or payer front-end gateway', 'Health plan / payer adjudication engine'],
          ['Common cause', 'Missing field, invalid ID format, syntax error', 'Coverage limits, missing prior auth, medical necessity review'],
          ['Appears on remittance (ERA/EOB)?', 'No — appears on acknowledgment reports', 'Yes — explained using adjustment and remark codes'],
          ['Typical resolution', 'Correct the error and resubmit as a clean claim', 'Investigate root cause, submit corrected claim or formal appeal'],
        ],
        footnote: 'General US administrative distinction; verify specific acknowledgment file names with your clearinghouse or payer.',
      },
    ],
    diagrams: [
      {
        id: 'diag-claim-flow-1',
        kind: 'claim-flow',
        title: 'Standard Electronic Claim Flow (Conceptual)',
        description: 'Directional path moving a claim from the healthcare provider through a clearinghouse to the payer and back as a remittance.',
        caption: 'Figure 1.1 — Conceptual US electronic claim transmission and remittance loop. International systems may use direct regional portals or statutory agencies.',
        accessibleSummary:
          'Four-stage horizontal diagram: 1. Provider Clinic creates claim, 2. Clearinghouse validates format, 3. Health Plan adjudicates coverage, 4. Remittance and Reconciliation updates provider ledger and patient balance.',
      },
    ],
    formulas: [
      {
        id: 'form-clean-claim-rate',
        title: 'Clean Claim Rate (First-Pass Acceptance)',
        expression: 'Clean Claim Rate (%) = (Claims Accepted on First Submission ÷ Total Claims Submitted) × 100',
        variables: [
          { symbol: 'Accepted on First Submission', label: 'Clean Claims', description: 'Claims passing front-end edits without rejection or manual correction during the chosen period.' },
          { symbol: 'Total Claims Submitted', label: 'Submission Volume', description: 'All initial claims transmitted during the exact same reporting window.' },
        ],
        workedExample: {
          label: 'Illustrative Fictional Clinic Month',
          inputs: [
            { label: 'Total initial claims submitted', value: '500 claims' },
            { label: 'Claims accepted without rejection', value: '470 claims' },
          ],
          calculationSteps: [
            '470 ÷ 500 = 0.94',
            '0.94 × 100 = 94%',
          ],
          result: '94% Illustrative Clean Claim Rate',
          interpretation: 'Thirty claims (6%) required front-end correction before entering adjudication. Tracking the rejection reasons guides upstream intake training.',
        },
        disclaimer: 'Illustrative arithmetic using fictional counts only. Benchmark targets vary by specialty, payer mix, and how organizations define "clean."',
      },
    ],
    glossaryReferences: ['term-clean-claim', 'term-clearinghouse', 'term-eob', 'term-era', 'term-denial', 'term-ar'],
    terminologyHighlights: [
      { abbr: 'EOB', term: 'Explanation of Benefits', glossaryId: 'term-eob', note: 'Informational summary statement, not a patient bill.' },
      { abbr: 'ERA', term: 'Electronic Remittance Advice', glossaryId: 'term-era', note: 'Machine-readable payment notice matching bank deposits.' },
      { abbr: 'AR', term: 'Accounts Receivable', glossaryId: 'term-ar', note: 'Unpaid balances owed by payers or patients.' },
    ],
    relatedLessons: ['ule-002', 'ule-003', 'ule-004'],
    assessmentReferences: ['quiz-rcm-basics'],
    flashcards: [
      {
        id: 'fc-001-1',
        front: 'What is a "clean claim" in medical billing?',
        back: 'A complete, accurately formatted claim that contains all required information to pass initial checks without rejection or manual follow-up.',
        category: 'Core Concept',
      },
      {
        id: 'fc-001-2',
        front: 'Where does a front-end rejection happen compared to a denial?',
        back: 'A rejection happens before payer adjudication (at the clearinghouse or gateway). A denial happens after formal payer review and appears on the remittance.',
        category: 'Workflow Distinction',
      },
      {
        id: 'fc-001-3',
        front: 'Why is an EOB NOT a patient bill?',
        back: 'An Explanation of Benefits is an informational summary showing how the insurer processed a claim; only the provider issues a bill after adjudication.',
        category: 'Terminology',
      },
    ],
    knowledgeChecks: [
      {
        id: 'kc-001-1',
        prompt: 'A claim is stopped by the clearinghouse because the subscriber ID field is missing two characters. How is this classified?',
        options: [
          'A formal payer denial requiring an appeal letter',
          'A front-end rejection that should be corrected and resubmitted',
          'A contractual adjustment written off immediately',
          'A patient copayment balance',
        ],
        correctIndex: 1,
        explanation: 'Clearinghouse formatting or missing-field stops occur before adjudication and are front-end rejections, not formal denials.',
        difficulty: 'Absolute Beginner',
      },
      {
        id: 'kc-001-2',
        prompt: 'Which sequence accurately reflects the core medical billing order?',
        options: [
          'Post payment → Submit claim → Scrub edits → Resolve denials',
          'Receive verified encounter → Scrub claim → Submit → Post remittance → Resolve remaining balance',
          'Bill patient directly → Send claim later → Review acknowledgments',
          'Appeal denial → Verify insurance → Deliver care',
        ],
        correctIndex: 1,
        explanation: 'Accurate billing moves from verified encounter data through scrubbing and submission, followed by remittance posting and balance resolution.',
        difficulty: 'Absolute Beginner',
      },
    ],
    downloadableResources: [
      {
        id: 'res-billing-checklist',
        title: 'Pre-Submission Clean Claim Checklist (Worksheet)',
        format: 'PDF Worksheet (Planned)',
        description: 'Printable educational checklist outlining intake, identifier, and formatting checks prior to claim submission.',
        plannedMilestone: 'Phase 2 Curriculum Pack',
      },
    ],
    citations: [
      {
        id: 'cit-ule001-cms',
        title: 'CMS Medicare Coding & Billing Overview',
        publisher: 'Centers for Medicare & Medicaid Services',
        url: 'https://www.cms.gov/medicare/coding-billing',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        lastVerified: '2026-11-15',
      },
      {
        id: 'cit-ule001-who',
        title: 'WHO Health Financing Overview',
        publisher: 'World Health Organization',
        url: 'https://www.who.int/health-topics/health-financing',
        classification: 'official-guidance',
        jurisdiction: 'Global',
        lastVerified: '2026-11-01',
      },
      {
        id: 'cit-ule001-academy',
        title: 'Global RCM Academy Original Curriculum Synthesis',
        publisher: 'Global RCM Academy',
        classification: 'educational-interpretation',
        jurisdiction: 'Global',
        lastVerified: '2026-12-22',
        notes: 'Original beginner explanation and workflow summary.',
      },
    ],
    jurisdiction: 'Global (US examples noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice:
      'Demonstration sample lesson for platform architecture verification. Operational payer rules and coding standards must always be confirmed with current official sources.',
    governance: {
      author: 'Global RCM Academy Editorial Draft',
      reviewer: 'Pending Certified Subject-Matter Review',
      contentStatus: 'published',
      version: '1.0-sample',
      lastVerified: '2026-12-22',
      nextReview: '2027-06-22',
      effectiveDate: '2026-12-22',
      changeNote: 'Initial structured sample lesson authored for the Universal Learning Engine milestone.',
      reviewChecklistComplete: false,
    },
  },
  {
    lessonId: 'ule-002',
    slug: 'what-is-revenue-cycle-management',
    title: 'What Is Revenue Cycle Management?',
    summary:
      'Understand the end-to-end financial and administrative discipline connecting patient scheduling and care delivery to accurate reconciliation and operational insight.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-01',
      domainSlug: 'medical-billing-fundamentals',
      domainTitle: 'Medical Billing Fundamentals and Professional Foundations',
      departmentGroup: 'Foundations & Clinical Context',
      categoryId: 'cat-01-a',
      topicId: 'top-01-1',
      conceptIds: ['con-rcm-lifecycle'],
    },
    difficulty: 'Absolute Beginner',
    estimatedDurationMinutes: 13,
    oneLineDefinition:
      'Revenue Cycle Management (RCM) is the coordinated end-to-end administrative, clinical-documentation, and financial process that tracks patient care episodes from initial appointment scheduling through final balance resolution and performance reporting.',
    learningObjectives: [
      'Define RCM and explain why it is broader than medical billing alone.',
      'Group RCM activities into front-end, mid-cycle, and back-end stages.',
      'Explain how one upstream mistake compounds downstream across multiple teams.',
      'Distinguish global RCM goals from country-specific payer rules.',
    ],
    whatYouShouldStudyFirst:
      'Complete "What Is Medical Billing?" first for helpful context on claims and remittances.',
    whatComesNext:
      'Read "Medical Billing vs Medical Coding" to clarify two closely connected RCM roles.',
    prerequisites: ['ule-001'],
    previousLessonId: 'ule-001',
    nextLessonId: 'ule-003',
    explanations: {
      simple: {
        heading: 'From Booking the Appointment to Closing the Folder',
        body: 'Medical billing is one chapter in the book; Revenue Cycle Management is the whole book. It starts the moment a patient calls to book a visit, continues through the check-in desk, the doctor’s notes, coding, sending the bill, collecting payment, and checking the results so the next month runs even more smoothly.',
        analogy:
          'Think of a relay race: if the first runner drops the baton during check-in, the final runner at collections has to work twice as hard to finish.',
      },
      beginner: {
        heading: 'Three Easy-to-Remember Zones of RCM',
        body: 'Professionals organize RCM into three simple zones. Front-end happens before care (scheduling, registration, verifying coverage). Mid-cycle happens during and right after care (clinical notes, coding, capturing charges). Back-end happens after the claim leaves the clinic (submission tracking, payment posting, denials, and collections).',
        keyPoints: [
          'RCM connects scheduling desks, clinicians, coders, billers, and finance leaders.',
          'Strong front-end checks prevent most delays before a claim is ever built.',
          'Medical billing sits primarily inside the back-end—though it relies on accurate front-end and mid-cycle data.',
        ],
      },
      intermediate: {
        heading: 'Cross-Functional Handoffs and Feedback Loops',
        body: 'Modern RCM treats each department as both a supplier and a customer of data. Registration supplies clean subscriber identifiers; clinicians and coders supply complete documentation and code alignment; back-end teams analyze remittance patterns and send actionable feedback upstream to fix recurring root causes.',
        keyPoints: [
          'Closed-loop reporting turns back-end denials into front-end process improvements.',
          'Service delivery quality and patient financial transparency are core RCM outcomes alongside cash flow.',
          'Different care settings (clinics, hospitals, ambulatory surgery centers) weight each stage differently.',
        ],
      },
      professional: {
        heading: 'Operational Governance Across People, Process, and Technology',
        body: 'Experienced RCM professionals manage dependencies across EHR/PM platforms, clearinghouses, payer contracts, compliance controls, and workforce specialization. Success requires balancing throughput speed (Days in AR), quality (clean claim rate, denial rate), and regulatory accuracy (documentation integrity and privacy safeguards).',
        operationalFocus: [
          'Map explicit ownership and service-level expectations at every front-, mid-, and back-end handoff.',
          'Track rework cost alongside cash collected to identify hidden operational waste.',
          'Maintain strict version tracking when payer coverage policies or annual code sets change.',
        ],
      },
      expert: {
        heading: 'Enterprise Revenue Integrity and Financing Model Adaptation',
        body: 'At leadership levels, RCM spans enterprise revenue integrity, working-capital predictability, contract modeling, automation governance, and audit readiness. Leaders recognize that "revenue cycle" exists across every health system—even single-payer or tax-funded systems—though the administrative focus shifts from multi-payer adjudication to entitlement validation, DRG/case-mix accuracy, budget reporting, and transparency.',
        strategicConsiderations: [
          'Design KPI frameworks that align incentives across clinical access, CDI, coding accuracy, and patient satisfaction rather than optimizing collections in isolation.',
          'Apply intelligent automation only after stabilizing underlying master data and exception escalation workflows.',
          'Separate universal revenue-integrity controls from regional financing mechanics during global operations design.',
        ],
      },
    },
    sections: [
      {
        id: 'rcm-definition',
        title: 'Core Definition & Scope',
        blocks: [
          {
            type: 'definition',
            term: 'Revenue Cycle Management (RCM)',
            definition:
              'The end-to-end administrative, documentation, and financial management of a patient’s care journey—from appointment scheduling and eligibility verification through coding, billing, payment reconciliation, denial resolution, and reporting.',
            sourceClassification: 'educational-interpretation',
          },
          {
            type: 'comparison-table',
            tableId: 'tbl-billing-vs-rcm',
          },
        ],
      },
      {
        id: 'three-stages-rcm',
        title: 'The Three Pillars of RCM Operations',
        blocks: [
          {
            type: 'numbered-workflow',
            steps: [
              {
                stepNumber: '01',
                title: 'Front-End (Patient Access)',
                owner: 'Access & Registration Teams',
                description: 'Scheduling, demographic capture, identity matching, insurance verification, prior authorization, and transparent cost estimates.',
                output: 'Verified, financially cleared appointment',
              },
              {
                stepNumber: '02',
                title: 'Mid-Cycle (Documentation & Coding)',
                owner: 'Clinicians, CDI & Coders',
                description: 'Clinical documentation, documentation improvement queries, charge capture, and standardized diagnosis/procedure coding.',
                output: 'Coded, audit-ready encounter',
              },
              {
                stepNumber: '03',
                title: 'Back-End (Claims, Payments & AR)',
                owner: 'Billing, Posting & AR Teams',
                description: 'Claim scrubbing, submission, clearinghouse tracking, payment posting, denial analysis, appeals, patient statements, and KPI reporting.',
                output: 'Reconciled balance & prevention insights',
              },
            ],
          },
        ],
      },
      {
        id: 'cascade-example',
        title: 'Worked Scenario: How One Small Error Cascades',
        blocks: [{ type: 'worked-example', exampleId: 'ex-rcm-cascade' }],
      },
      {
        id: 'mistakes-tips',
        title: 'Common Misconceptions & Best Practices',
        blocks: [
          {
            type: 'common-mistakes',
            items: [
              {
                mistake: 'Using "Medical Billing" and "RCM" as exact synonyms.',
                reality: 'Billing focuses primarily on claims and balances, whereas RCM also covers scheduling, eligibility, documentation integrity, coding, compliance, and analytics.',
              },
              {
                mistake: 'Assuming only billing staff affect cash flow.',
                reality: 'Errors created during scheduling or incomplete clinical notes cause a substantial share of downstream claim delays and denials.',
              },
            ],
          },
          {
            type: 'best-practices',
            items: [
              {
                practice: 'Share denial trends back with intake and clinical leads monthly.',
                reason: 'Transforms expensive back-end rework into durable front-end prevention.',
              },
              {
                practice: 'Measure both speed and accuracy together.',
                reason: 'Submitting fast without quality checks simply creates faster rejections and denials.',
              },
            ],
          },
          {
            type: 'key-takeaways',
            items: [
              'RCM spans front-end access, mid-cycle documentation/coding, and back-end claims/reconciliation.',
              'Medical billing is one essential engine inside the wider RCM system.',
              'Preventing errors upstream is faster and lower-cost than fixing denials weeks later.',
            ],
          },
          {
            type: 'glossary-ref',
            termIds: ['term-rcm', 'term-prior-auth', 'term-ar', 'term-denial'],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-rcm-cascade',
        title: 'Downstream Effect of Skipping Eligibility Verification',
        scenarioLabel: 'Simplified Fictional Scenario (Illustrative Only)',
        context:
          'A fictional imaging center schedules an outpatient scan for "Patient B" in early January without re-checking whether the patient changed employers and health plans on January 1.',
        steps: [
          {
            label: 'Front-End Gap',
            detail: 'Last year’s inactive plan record remains in the scheduling system without an updated check.',
          },
          {
            label: 'Mid-Cycle Completion',
            detail: 'The clinician performs and documents the scan accurately; coders code the service properly.',
          },
          {
            label: 'Back-End Result',
            detail: 'Weeks later, the old payer denies the claim because coverage ended before the service date.',
          },
          {
            label: 'Avoidable Rework',
            detail: 'AR staff must call the patient, obtain the new plan details, check if the new plan required prior authorization, and resubmit under tighter deadlines.',
          },
        ],
        outcome:
          'One skipped 3-minute front-end check created weeks of delay and multi-team rework—illustrating why RCM links every stage together.',
        educationalNote: 'Fictional training illustration showing operational interdependency only.',
      },
    ],
    tables: [
      {
        id: 'tbl-billing-vs-rcm',
        caption: 'Medical Billing vs. Revenue Cycle Management',
        headers: ['Dimension', 'Medical Billing', 'Revenue Cycle Management (RCM)'],
        rows: [
          ['Primary focus', 'Claim creation, submission, posting, and follow-up', 'End-to-end care-to-cash operational ecosystem'],
          ['Where it starts', 'After clinical services and codes are ready', 'At initial appointment scheduling & intake'],
          ['Teams involved', 'Billing specialists, payment posters, AR reps', 'Access, clinicians, CDI, coders, billers, compliance, analytics'],
          ['Core goal', 'Submit accurate claims and reconcile balances', 'Optimize quality, patient experience, compliance, and financial health'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-rcm', 'term-prior-auth', 'term-ar', 'term-denial'],
    terminologyHighlights: [
      { abbr: 'RCM', term: 'Revenue Cycle Management', glossaryId: 'term-rcm', note: 'Umbrella discipline across the full care-to-payment cycle.' },
      { abbr: 'PA', term: 'Prior Authorization', glossaryId: 'term-prior-auth', note: 'Advance approval for designated services before delivery.' },
    ],
    relatedLessons: ['ule-001', 'ule-003', 'ule-004'],
    assessmentReferences: ['quiz-rcm-basics'],
    flashcards: [
      {
        id: 'fc-002-1',
        front: 'Name the three overarching phases of Revenue Cycle Management.',
        back: 'Front-End (patient access & verification), Mid-Cycle (documentation, charge capture & coding), and Back-End (claims, remittance, denials & reporting).',
        category: 'Core Model',
      },
      {
        id: 'fc-002-2',
        front: 'Why is RCM considered wider than medical billing?',
        back: 'Because RCM also governs pre-service access, clinical documentation integrity, coding, compliance governance, and financial analytics—not just claim submission.',
        category: 'Concept Distinction',
      },
    ],
    knowledgeChecks: [
      {
        id: 'kc-002-1',
        prompt: 'Which activity belongs to the MID-CYCLE stage of RCM?',
        options: [
          'Booking a patient appointment online',
          'Clinical documentation and assigning standardized medical codes',
          'Reconciling electronic bank deposits from payers',
          'Sending a final follow-up letter on an aged balance',
        ],
        correctIndex: 1,
        explanation: 'Mid-cycle encompasses clinical documentation, charge capture, and coding immediately tied to care delivery.',
        difficulty: 'Absolute Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule002-who',
        title: 'WHO Health Financing Systems',
        publisher: 'World Health Organization',
        url: 'https://www.who.int/health-topics/health-financing',
        classification: 'official-guidance',
        jurisdiction: 'Global',
        lastVerified: '2026-11-01',
      },
      {
        id: 'cit-ule002-cms',
        title: 'CMS Medicare Coding & Billing',
        publisher: 'Centers for Medicare & Medicaid Services',
        url: 'https://www.cms.gov/medicare/coding-billing',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        lastVerified: '2026-11-15',
      },
    ],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice:
      'Demonstration sample lesson. Intended for conceptual education; regional regulatory requirements vary.',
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
    lessonId: 'ule-003',
    slug: 'medical-billing-vs-medical-coding',
    title: 'Medical Billing vs Medical Coding',
    summary:
      'A clear side-by-side breakdown distinguishing clinical translation (coding) from claim administration and financial reconciliation (billing).',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-08',
      domainSlug: 'medical-coding-fundamentals',
      domainTitle: 'Medical Coding Fundamentals and Coding Guidelines',
      departmentGroup: 'Coding & Documentation',
      categoryId: 'cat-08-a',
      topicId: 'top-08-1',
      conceptIds: ['con-diag-vs-proc'],
    },
    difficulty: 'Absolute Beginner',
    estimatedDurationMinutes: 11,
    oneLineDefinition:
      'Medical coding converts clinical documentation into standardized alphanumeric diagnosis and procedure codes, while medical billing uses those verified codes to prepare claims, interact with payers, and reconcile payments.',
    learningObjectives: [
      'Differentiate the daily responsibilities of medical coders and medical billers.',
      'Explain why diagnosis codes ("why care occurred") and procedure codes ("what was performed") work together.',
      'Identify where coding and billing overlap in smaller outpatient clinics.',
      'Recognize the compliance rule that coders report only what is supported in the clinical record.',
    ],
    whatYouShouldStudyFirst:
      'Review "What Is Medical Billing?" and "What Is Revenue Cycle Management?" first.',
    whatComesNext:
      'Move on to "Understanding the Healthcare Revenue Cycle" to see both roles working across the complete end-to-end map.',
    prerequisites: ['ule-001', 'ule-002'],
    previousLessonId: 'ule-002',
    nextLessonId: 'ule-004',
    explanations: {
      simple: {
        heading: 'Translator vs. Financial Coordinator',
        body: 'Imagine a doctor writes a story about a patient’s visit. The medical coder reads the story and turns it into universal summary tags. The medical biller puts those tags onto the official invoice, sends it to the insurer, checks the reply, and makes sure the numbers balance.',
        analogy:
          'Coding is like assigning accurate catalog codes to items in a library; billing is managing the checkout, fees, and accounting notices.',
      },
      beginner: {
        heading: 'Two Specialties, One Shared Encounter',
        body: 'Beginners often assume medical billing and medical coding are the same job. In small clinics one person may handle both, yet they require distinct skills: coders study anatomy, medical terminology, and coding guidelines, whereas billers specialize in insurance rules, claim formats, clearinghouses, remittance reading, and AR follow-up.',
        keyPoints: [
          'Coders answer: "What clinical conditions and services are documented?"',
          'Billers answer: "Is the claim complete, accepted, adjudicated, and paid accurately?"',
          'Both rely on honest, accurate clinical documentation written by licensed providers.',
        ],
      },
      intermediate: {
        heading: 'Diagnosis Justification, Edit Checks, and Compliance Handshakes',
        body: 'A critical link between coders and billers is medical necessity alignment: diagnosis classifications explain the clinical reason a service was delivered. If a claim fails a coding-related edit or receives a medical-necessity denial, the biller never arbitrarily alters codes to "make it pay"—instead, the case is routed back to the coder or clinician for compliant review against the medical record.',
        keyPoints: [
          'Separating coding decisions from payment-collection pressure protects compliance integrity.',
          'Billers route ambiguous coding questions to certified coders rather than guessing.',
          'In hospitals, inpatient coding, outpatient coding, and billing operations are typically distinct departments.',
        ],
      },
      professional: {
        heading: 'Segregation of Duties and Audit Readiness',
        body: 'From an internal-controls perspective, maintaining clear boundaries between code assignment and billing adjustment authority reduces fraud, waste, and abuse risk. Coders apply annual official guidelines (referencing licensed external manuals directly), while billers verify modifier/payer-formatting compliance, timely filing, and remittance reconciliation.',
        operationalFocus: [
          'Establish formal escalation queues between AR analysts and coding auditors for suspected documentation gaps.',
          'Track coding-originated denials separately from access/registration denials for accurate root-cause training.',
          'Never pressure coders to select codes purely to maximize reimbursement or bypass payer edits.',
        ],
      },
      expert: {
        heading: 'Strategic Integration Without Compromising Independence',
        body: 'High-performing healthcare organizations balance close operational collaboration with independent compliance governance. As reimbursement models shift between fee-for-service and value-based/risk-adjusted frameworks, coding accuracy shapes both immediate claim adjudication and long-term quality/population metrics—demanding tighter CDI-coding-billing feedback loops audited by independent compliance leaders.',
        strategicConsiderations: [
          'Preserving coder independence avoids improper upcoding or unbundling exposure under federal and regional oversight.',
          'Align dual-track career ladders so experienced specialists can transition into auditing, CDI, or revenue-integrity leadership.',
        ],
      },
    },
    sections: [
      {
        id: 'visual-pipeline',
        title: 'Translation-to-Claim Visual Pipeline',
        blocks: [{ type: 'diagram', diagramId: 'diag-billing-vs-coding' }],
      },
      {
        id: 'side-by-side-table',
        title: 'Role Comparison Table',
        blocks: [{ type: 'comparison-table', tableId: 'tbl-coder-vs-biller' }],
      },
      {
        id: 'compliance-rule',
        title: 'Critical Compliance Boundary',
        blocks: [
          {
            type: 'warning-compliance',
            title: 'Never Change a Code Just to Get Paid',
            body: 'If a claim denies for missing support or a coding conflict, the biller must NOT swap or invent a code simply to force payment. The medical record must always support every reported diagnosis and service. Escalate coding denials to qualified coding staff and, when documentation is unclear, query the treating clinician compliantly.',
            jurisdictionNote: 'Universal healthcare documentation integrity principle',
          },
          {
            type: 'worked-example',
            exampleId: 'ex-escalation-handoff',
          },
        ],
      },
      {
        id: 'takeaways-terms',
        title: 'Common Mistakes & Key Takeaways',
        blocks: [
          {
            type: 'common-mistakes',
            items: [
              {
                mistake: 'Assuming one job title automatically requires doing both tasks everywhere.',
                reality: 'Small offices often combine them, while large health systems split inpatient coding, outpatient coding, charge entry, posting, and denials into separate specialized teams.',
              },
              {
                mistake: 'Thinking coders invent diagnoses or choose whatever code pays more.',
                reality: 'Coders translate strictly what is supported in the signed clinical record using official coding guidelines.',
              },
            ],
          },
          {
            type: 'key-takeaways',
            items: [
              'Medical coding transforms clinical records into standardized diagnosis and procedure classifications.',
              'Medical billing builds claims, transmits them to payers, reconciles payments, and resolves balances.',
              'In compliance-focused teams, coding judgment remains independent of revenue pressure.',
              'Diagnosis codes communicate "why" care occurred; procedure codes communicate "what" service was delivered.',
            ],
          },
          {
            type: 'glossary-ref',
            termIds: ['term-clean-claim', 'term-denial', 'term-carc', 'term-hipaa'],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-escalation-handoff',
        title: 'Proper Escalation on a Coding-Related Denial',
        scenarioLabel: 'Simplified Fictional Scenario (Illustrative Only)',
        context:
          'A billing analyst receives a fictional payer remittance indicating a denied service line citing a coding consistency conflict. No actual code numbers are referenced.',
        steps: [
          {
            label: '1. Analyst Reviews Remittance',
            detail: 'The biller checks the remittance explanation and confirms the issue is not a simple typo in the patient’s birth date or subscriber ID.',
          },
          {
            label: '2. Escalates to Coding Team',
            detail: 'Instead of editing the code to clear the edit, the biller routes the account to a certified coder with the payer’s remark details.',
          },
          {
            label: '3. Coder Audits Original Note',
            detail: 'The coder reviews the signed clinical record to determine whether the original coding matched the documented care or requires a compliant correction.',
          },
          {
            label: '4. Resolution Submitted',
            detail: 'If a documentation-supported correction is validated, the biller transmits a corrected claim. Otherwise, the team accepts the proper outcome or queries the provider.',
          },
        ],
        outcome:
          'Segregated review protects compliance accuracy while still recovering legitimate, documented revenue.',
        educationalNote: 'Fictional workflow example only; verify formal payer correction procedures externally.',
      },
    ],
    tables: [
      {
        id: 'tbl-coder-vs-biller',
        caption: 'Medical Coder vs. Medical Biller Responsibilities',
        headers: ['Category', 'Medical Coder', 'Medical Biller'],
        rows: [
          ['Core question', 'What conditions and services are documented?', 'Is the claim accepted, processed, and paid accurately?'],
          ['Primary inputs', 'Clinical notes, lab/imaging reports, operative notes', 'Verified codes, demographics, policy terms, fee schedules'],
          ['Key knowledge areas', 'Anatomy, terminology, official coding guidelines', 'Claim formats, EDI transactions, payers, remits, AR follow-up'],
          ['Primary outputs', 'Validated diagnosis & procedure classifications', 'Clean claims, payment postings, appeals, patient statements'],
          ['Compliance anchor', 'Accurate reflection of the clinical record', 'Honest claims, timely filing, no improper balance billing'],
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-billing-vs-coding',
        kind: 'billing-vs-coding',
        title: 'From Clinical Documentation to Adjudicated Claim',
        description: 'Visual comparison illustrating where Medical Coding ends and Medical Billing begins inside an outpatient workflow.',
        caption: 'Figure 3.1 — Handoff pipeline showing distinct ownership between clinical documentation, medical coding, medical billing, and payer adjudication.',
        accessibleSummary:
          'Four connected blocks: Clinical Note authored by Provider, passed to Medical Coding (translates "why" and "what" into standardized codes), passed to Medical Billing (builds, scrubs, submits claim and reconciles payment), reaching the Payer for adjudication.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-clean-claim', 'term-denial', 'term-carc', 'term-hipaa'],
    terminologyHighlights: [
      { abbr: 'CARC', term: 'Claim Adjustment Reason Code', glossaryId: 'term-carc', note: 'Explains why payment differed from billed charges.' },
      { abbr: 'HIPAA', term: 'Health Insurance Portability and Accountability Act', glossaryId: 'term-hipaa', note: 'US privacy & standard transaction law.' },
    ],
    relatedLessons: ['ule-001', 'ule-002', 'ule-004'],
    assessmentReferences: ['quiz-rcm-basics'],
    flashcards: [
      {
        id: 'fc-003-1',
        front: 'What is the core difference between medical coding and medical billing?',
        back: 'Coding translates clinical documentation into standardized codes ("why" and "what"); billing uses those codes to build claims, interact with payers, and reconcile balances.',
        category: 'Core Distinction',
      },
      {
        id: 'fc-003-2',
        front: 'Should a medical biller change a clinical code solely to bypass a payer denial?',
        back: 'No. Every reported code must reflect the documented clinical record. Coding-related denials must be escalated to qualified coding staff.',
        category: 'Compliance',
      },
    ],
    knowledgeChecks: [
      {
        id: 'kc-003-1',
        prompt: 'In general terms, what do diagnosis codes communicate on a healthcare claim?',
        options: [
          'The clinic’s mailing address',
          'The clinical reason why the patient needed care',
          'The patient’s annual deductible cap',
          'The clearinghouse routing number',
        ],
        correctIndex: 1,
        explanation: 'Diagnosis classifications describe the patient’s condition or reason for encounter, supporting medical necessity for reported services.',
        difficulty: 'Absolute Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule003-who',
        title: 'WHO International Classification of Diseases (ICD)',
        publisher: 'World Health Organization',
        url: 'https://www.who.int/standards/classifications/classification-of-diseases',
        classification: 'official-guidance',
        jurisdiction: 'Global',
        lastVerified: '2026-11-10',
      },
      {
        id: 'cit-ule003-cms',
        title: 'CMS Coding & Billing Standards',
        publisher: 'Centers for Medicare & Medicaid Services',
        url: 'https://www.cms.gov/medicare/coding-billing',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        lastVerified: '2026-11-15',
      },
    ],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice:
      'Demonstration sample lesson. Specific code manuals (e.g., ICD-10-CM, CPT, HCPCS) are licensed externally and not reproduced here.',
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
