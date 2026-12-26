import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_B12_OPS = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending SME & Official Source Verification',
  contentStatus: 'in-review' as const,
  version: '1.0',
  lastVerified: '2026-12-26',
  nextReview: '2027-03-26',
  changeNote:
    'Day 7–8 expansion slot (claims, AR, and payers). Original conceptual workflow education; zero fabricated reimbursement rates or payer deadlines. Remains in-review pending SME review.',
  reviewChecklistComplete: false,
};

const CIT_ACADEMY_OPS = {
  id: 'cit-b12-academy-ops',
  title: 'Global RCM Academy Claims, AR & Payers Synthesis',
  publisher: 'Global RCM Academy',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-26',
  notes: 'Original educational synthesis. Verify payer-specific rules and deadlines in active official contracts/manuals.',
};

interface OSpec {
  id: string;
  slug: string;
  title: string;
  summary: string;
  domainId: string;
  domainSlug: string;
  domainTitle: string;
  dept: string;
  categoryId: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  minutes: number;
  oneLine: string;
  objectives: string[];
  prevId: string;
  nextId?: string;
  simple: string;
  analogy: string;
  beginner: string;
  beginnerPts: string[];
  intermediate: string;
  interPts: string[];
  professional: string;
  profPts: string[];
  expert: string;
  expertPts: string[];
  exampleTitle: string;
  exampleContext: string;
  steps: { label: string; detail: string }[];
  outcome: string;
  takeaways: string[];
  gloss: string[];
  fc: [string, string, string][];
  kcPrompt: string;
  kcOptions: string[];
  kcCorrect: number;
  kcExplain: string;
}

function makeOpsLesson(s: OSpec): UniversalLessonRecord {
  const num = s.id.replace('ule-', '');
  return {
    lessonId: s.id,
    slug: s.slug,
    title: s.title,
    summary: s.summary,
    lessonType: 'process',
    taxonomy: {
      domainId: s.domainId,
      domainSlug: s.domainSlug,
      domainTitle: s.domainTitle,
      departmentGroup: s.dept,
      categoryId: s.categoryId,
      conceptIds: [],
    },
    difficulty: s.difficulty,
    estimatedDurationMinutes: s.minutes,
    oneLineDefinition: s.oneLine,
    learningObjectives: s.objectives,
    whatYouShouldStudyFirst: `Review the preceding module (${s.prevId}).`,
    whatComesNext: s.nextId ? `Continue to ${s.nextId}.` : 'Proceed to the Training Lab simulations to apply these concepts.',
    prerequisites: [s.prevId],
    previousLessonId: s.prevId,
    nextLessonId: s.nextId,
    explanations: {
      simple: { heading: 'Plain-English Idea', body: s.simple, analogy: s.analogy },
      beginner: { heading: 'Core Workflow', body: s.beginner, keyPoints: s.beginnerPts },
      intermediate: { heading: 'Operational Discipline', body: s.intermediate, keyPoints: s.interPts },
      professional: { heading: 'Quality & Controls', body: s.professional, operationalFocus: s.profPts },
      expert: { heading: 'Strategic Leadership View', body: s.expert, strategicConsiderations: s.expertPts },
    },
    sections: [
      {
        id: `sec-${num}-1`,
        title: 'Worked Operational Scenario (Fictional)',
        blocks: [{ type: 'worked-example', exampleId: `ex-${num}-1` }],
      },
      {
        id: `sec-${num}-2`,
        title: 'Key Takeaways',
        blocks: [
          { type: 'key-takeaways', items: s.takeaways },
          { type: 'glossary-ref', termIds: s.gloss },
        ],
      },
    ],
    examples: [
      {
        id: `ex-${num}-1`,
        title: s.exampleTitle,
        scenarioLabel: 'Illustrative Scenario (Fictional)',
        context: s.exampleContext,
        steps: s.steps,
        outcome: s.outcome,
        educationalNote: 'Fictional workflow example; verify live payer deadlines and policies separately.',
      },
    ],
    tables: [],
    diagrams: [],
    formulas: [],
    glossaryReferences: s.gloss,
    terminologyHighlights: [],
    relatedLessons: s.nextId ? [s.prevId, s.nextId] : [s.prevId],
    assessmentReferences: [],
    flashcards: s.fc.map(([front, back, category], idx) => ({
      id: `fc-${num}-${idx + 1}`,
      front,
      back,
      category,
    })),
    knowledgeChecks: [
      {
        id: `kc-${num}-1`,
        prompt: s.kcPrompt,
        options: s.kcOptions,
        correctIndex: s.kcCorrect,
        explanation: s.kcExplain,
        difficulty: s.difficulty,
      },
    ],
    downloadableResources: [],
    citations: [CIT_ACADEMY_OPS],
    jurisdiction: 'United States',
    payerApplicability: ['US Payers — Educational Workflow'],
    unverifiedSampleNotice:
      'In-review US educational draft containing illustrative fictional workflow scenarios. Does not represent official payer policy, actual reimbursement, timely-filing guarantees, or authoritative code guidance; verify current rules with official payer and regulatory references.',
    governance: GOV_B12_OPS,
  };
}

/**
 * Day 7–8 Curriculum Expansion — Claims, AR & Payers
 * (5 lessons: ule-206 through ule-210). Status: in-review.
 */
export const LESSONS_BATCH12_CLAIMS_AR_PAYERS: UniversalLessonRecord[] = [
  makeOpsLesson({
    id: 'ule-206', slug: 'charge-reconciliation-missing-late-charges',
    title: 'Charge Reconciliation, Missing Charges and Late-Charge Controls',
    summary: 'Covers daily schedule-to-charge reconciliation, catching unbilled encounters early, and preventing late-charge leaks before timely-filing risk grows.',
    domainId: 'md-14', domainSlug: 'charge-capture-entry-fee-schedules', domainTitle: 'Charge Capture, Charge Entry and Fee Schedules', dept: 'Claims & Electronic Exchange', categoryId: 'cat-14-a',
    difficulty: 'Intermediate', minutes: 14,
    oneLine: 'Charge reconciliation compares completed patient encounters against posted billing charges daily so missing, duplicate, or delayed charges are corrected quickly.',
    objectives: ['Explain the daily schedule-to-charge reconciliation loop.', 'Distinguish missing charges, late charges, and duplicate charge feeds.', 'Connect reconciliation delays to timely-filing and close-cycle risk.'],
    prevId: 'ule-042', nextId: 'ule-207',
    simple: 'At the end of every shift, a clinic checks: "Did every patient who completed a visit today have a matching bill record started?"',
    analogy: 'Like matching every signed restaurant order ticket against the register before closing.',
    beginner: 'Compare the appointment/OR log against the charge-posting queue daily.',
    beginnerPts: ['Account for cancellations and no-shows cleanly so lists balance.', 'Track unsigned notes that pause billing release.', 'Route duplicate interface replays for removal before billing.'],
    intermediate: 'Late charges arriving after initial claim submission create corrected-claim rework or risk missing payer timely-filing limits.',
    interPts: ['Monitor discharged-not-final-billed (DNFB) aging themes.', 'Separate true no-charge visits from forgotten charges.', 'Escalate recurring missing-charge departments for workflow fixes.'],
    professional: 'Mature reconciliation combines automated interface exception queues with human review of high-value ancillary orders.',
    profPts: ['Track lag days from service date to charge entry.', 'Review failed EHR-to-PM feed errors every business morning.', 'Keep audit trails whenever a charge is voided or adjusted.'],
    expert: 'Executive financial closes depend on predictable charge capture so revenue accruals reflect actual delivered services honestly.',
    expertPts: ['Link clinical supply logs to procedural charge capture audits.', 'Avoid blind auto-charging without verified clinical documentation.', 'Verify payer corrected-claim windows in official contracts.'],
    exampleTitle: 'Daily Clinic Reconciliation Check',
    exampleContext: 'Fictional Oak Creek Clinic shows 48 completed check-ins on Tuesday but only 45 posted encounter charges.',
    steps: [
      { label: 'Step 1 — Compare Logs', detail: 'Isolate the 3 completed visits missing from the billing queue.' },
      { label: 'Step 2 — Check Clinical Status', detail: 'Verify whether notes are still unsigned, pending pathology, or truly missed.' },
      { label: 'Step 3 — Resolve & Document', detail: 'Route unsigned notes to clinicians and fix interface failures safely.' },
    ],
    outcome: 'Eliminates silent revenue leakage before month-end close.',
    takeaways: ['Reconcile completed schedules to posted charges daily.', 'Missing documentation ≠ permission to fabricate charges.', 'Late charges increase corrected-claim rework and timely-filing risk.'],
    gloss: ['term-charge-capture', 'term-fee-schedule'],
    fc: [['What two logs are compared during daily charge reconciliation?', 'Completed encounters/schedules vs. posted charges in the billing queue.', 'Charge Capture'], ['What risk do late charges create?', 'Corrected-claim rework, delayed cash flow, and potential timely-filing exposure.', 'Operations']],
    kcPrompt: 'Which action addresses 3 completed clinic visits missing from the daily charge queue?',
    kcOptions: ['Check note-signing status and interface error queues to resolve each missing encounter honestly', 'Enter generic charges without reading any note', 'Wait until year-end tax filing', 'Delete the 3 appointments from the schedule'],
    kcCorrect: 0, kcExplain: 'Investigating documentation and interface status resolves missing charges accurately and compliantly.',
  }),
  makeOpsLesson({
    id: 'ule-207', slug: 'paper-vs-electronic-claim-data-mapping',
    title: 'Paper vs Electronic Claim Data Mapping and Clean Claim Checklists',
    summary: 'Walks through how core data elements map across professional (CMS-1500 / 837P) and institutional (UB-04 / 837I) formats plus a pre-submission clean-claim checklist.',
    domainId: 'md-15', domainSlug: 'claims-creation-cms1500-ub04', domainTitle: 'Claims Creation, CMS-1500 and UB-04', dept: 'Claims & Electronic Exchange', categoryId: 'cat-15-a',
    difficulty: 'Intermediate', minutes: 16,
    oneLine: 'Clean claims map verified patient, provider, payer, diagnosis, and service details accurately into the right format—professional (CMS-1500/837P) or institutional (UB-04/837I).',
    objectives: ['Distinguish professional vs. institutional claim format use cases.', 'Verify key provider identifiers (billing vs. rendering NPI, taxonomy, tax ID).', 'Run a pre-submission clean-claim checklist prior to clearinghouse release.'],
    prevId: 'ule-046', nextId: 'ule-208',
    simple: 'Doctors’ offices and hospitals use slightly different claim envelopes. Putting the right facts in the right boxes helps computers approve claims smoothly.',
    analogy: 'Like matching the right postal form before dropping a package off at the post office.',
    beginner: 'Electronic EDI claims carry the same core business facts as paper forms but move faster and return immediate structural checks.',
    beginnerPts: ['Confirm subscriber ID and exact legal spelling.', 'Confirm diagnosis pointers tie every service line to a reason.', 'Confirm place-of-service / bill-type matches the true care site.'],
    intermediate: 'Common clearinghouse rejections stem from missing rendering NPIs, invalid taxonomy pairings, or mismatched billing addresses.',
    interPts: ['Never confuse front-end structural rejections with payer clinical denials.', 'Keep paper forms reserved only for documented payer exceptions or attachments.', 'Verify EDI 837P vs. 837I routing cleanly.'],
    professional: 'High clean-claim rates rely on catching defects upstream in registration, coding, and scrubbing rather than patching rejects post-drop.',
    profPts: ['Track top rejection codes weekly by root-cause owner.', 'Re-verify rendering vs. supervising provider rules by payer.', 'Archive clearinghouse acknowledgement files cleanly (277CA/999).'],
    expert: 'Systemic data-mapping audits ensure EHR upgrades or clearinghouse migrations never silently drop loops or segments.',
    expertPts: ['Run parallel test batches when onboarding a new clearinghouse.', 'Document payer-specific loop expectations separately.', 'Never present simulated training claims as live payer transmissions.'],
    exampleTitle: 'Pre-Submission Clean-Claim Gate',
    exampleContext: 'Before releasing a fictional outpatient batch, an analyst validates five essential data blocks.',
    steps: [
      { label: 'Step 1 — Patient & Payer', detail: 'Verify legal name, DOB, member ID, and primary COB status.' },
      { label: 'Step 2 — Provider Identifiers', detail: 'Confirm active billing NPI, rendering NPI, Tax ID, and service location.' },
      { label: 'Step 3 — Clinical Alignment', detail: 'Verify diagnosis pointers, units, dates, and supported modifiers.' },
    ],
    outcome: 'Stops preventable clearinghouse rejections before transmission.',
    takeaways: ['CMS-1500/837P = professional; UB-04/837I = institutional.', 'Check billing vs. rendering NPI, taxonomy, and diagnosis pointers.', 'Fix rejections at their upstream root cause.'],
    gloss: ['term-professional-claim', 'term-clean-claim', 'term-clearinghouse'],
    fc: [['Which electronic standard corresponds to the CMS-1500 paper claim?', 'ANSI ASC X12 837P (Professional).', 'Claims'], ['Which electronic standard corresponds to the UB-04 institutional claim?', 'ANSI ASC X12 837I (Institutional).', 'Claims']],
    kcPrompt: 'Which check belongs in a clean-claim review BEFORE releasing a professional claim to a clearinghouse?',
    kcOptions: ['Confirming member ID, billing/rendering NPIs, dates, diagnosis pointers, and units', 'Skipping diagnosis pointers to save time', 'Submitting both primary and secondary simultaneously', 'Removing the service facility location'],
    kcCorrect: 0, kcExplain: 'Complete, aligned demographic, provider, and clinical data drives clean first-pass acceptance.',
  }),
  makeOpsLesson({
    id: 'ule-208', slug: 'ar-aging-bucket-prioritization-workqueues',
    title: 'Aging Bucket Prioritization and Workqueue Segmentation',
    summary: 'Teaches practical prioritization of unpaid accounts receivable using aging buckets, filing risk, payer patterns, and actionable workqueue rules—without inventing benchmarks.',
    domainId: 'md-19', domainSlug: 'accounts-receivable-aging', domainTitle: 'Accounts Receivable, Aging and AR Follow-up', dept: 'Payments, AR & Denials', categoryId: 'cat-19-a',
    difficulty: 'Intermediate', minutes: 15,
    oneLine: 'Effective AR prioritization works highest-risk and highest-impact unpaid claims first—combining aging buckets, filing deadlines, balance size, and repeat denial themes.',
    objectives: ['Explain standard 30-day aging bucket structure (0–30, 31–60, 61–90, 91–120, 120+).', 'Segment workqueues by payer/root cause instead of random alphabetical order.', 'Identify why chasing already-processed claims wastes capacity.'],
    prevId: 'ule-063', nextId: 'ule-209',
    simple: 'When you have a stack of unpaid bills to check, start with the ones closest to expiring or holding up big batches of similar problems—not just the top paper.',
    analogy: 'Like checking perishable items in a pantry before canned goods.',
    beginner: 'Aging buckets group unpaid balances by how many days have passed since service or claim submission.',
    beginnerPts: ['Always note whether aging is tracked from Date of Service or Date of Bill.', 'Work actionable unpaid claims—not claims still inside normal processing.', 'Group identical payer issues together to solve root causes once.'],
    intermediate: 'Smart workqueues rank accounts using timely-filing urgency, balance materiality, repeat denial patterns, and payer responsiveness.',
    interPts: ['Avoid cherry-picking easy small claims while old balances age out.', 'Escalate stale clearinghouse rejects immediately so they never sit in 90+ AR.', 'Document clear next-follow-up dates on every touched account.'],
    professional: 'AR managers balance total inventory reduction with root-cause feedback to Registration, Coding, and Charge Capture.',
    profPts: ['Measure touch quality (resolved/progressed) rather than raw call volume.', 'Review credit balances and unapplied cash separately from open AR.', 'Keep payer timely-filing rules verified in active contracts.'],
    expert: 'Executive AR governance tracks aging shifts alongside denial influx and cash-posting lag to avoid hiding bottlenecks behind write-offs.',
    expertPts: ['Audit large write-offs independently for authorization compliance.', 'Separate insurance AR from self-pay AR when reporting trends.', 'Avoid inventing generic industry target percentages without local context.'],
    exampleTitle: 'Triaging Three Fictional AR Accounts',
    exampleContext: 'An analyst receives three open claims: Claim A (14 days, no error), Claim B (88 days, missing auth denial), Claim C (40 days, clearinghouse reject).',
    steps: [
      { label: 'Step 1 — Fix Immediate Reject', detail: 'Work Claim C right away—rejected claims have never even reached the payer!' },
      { label: 'Step 2 — Address Aging Risk', detail: 'Prioritize Claim B next because it carries urgent appeal/filing deadline risk.' },
      { label: 'Step 3 — Leave Normal Pending Alone', detail: 'Do not waste a phone call on Claim A if it is still inside normal payer adjudication.' },
    ],
    outcome: 'Protects filing rights and accelerates cash resolution efficiently.',
    takeaways: ['Work rejected claims immediately—they are not pending at the payer.', 'Segment queues by payer, denial theme, and urgency rather than alphabetically.', 'Track aging basis consistently (service date vs. billed date).'],
    gloss: ['term-ar-aging', 'term-ar'],
    fc: [['Why are rejected claims often MORE urgent than aged pending claims?', 'Rejected claims never entered payer adjudication, so the timely-filing clock keeps running.', 'AR'], ['What happens when staff cherry-pick easy low-dollar claims?', 'Complex high-risk claims silently age past appeal and filing deadlines.', 'Operations']],
    kcPrompt: 'Which account should an AR analyst work FIRST among these three fictional items?',
    kcOptions: ['A claim rejected at the clearinghouse that never reached the payer', 'A clean claim submitted 5 days ago inside normal review', 'An already-paid account awaiting routine posting later today', 'A duplicate test note in training'],
    kcCorrect: 0, kcExplain: 'Rejected claims have not been accepted by the payer and require immediate correction.',
  }),
  makeOpsLesson({
    id: 'ule-209', slug: 'structured-payer-call-scripts-reference-numbers',
    title: 'Structured Payer Call Scripts, Reference Numbers and Escalation',
    summary: 'Equips learners with a repeatable pre-call checklist, HIPAA minimum-necessary verification discipline, audit-ready call notes, and clear escalation rules.',
    domainId: 'md-20', domainSlug: 'ar-calling-payer-communication', domainTitle: 'AR Calling, Payer Communication and Correspondence', dept: 'Payments, AR & Denials', categoryId: 'cat-20-a',
    difficulty: 'Beginner', minutes: 15,
    oneLine: 'Every payer call must start with complete claim facts, protect patient privacy, capture the representative’s name and reference number, and record an unambiguous next action.',
    objectives: ['Prepare essential claim/provider identifiers before dialing.', 'Capture complete audit-ready call documentation (who, when, what, ref #, next step).', 'Know when to check portals first and when to request a supervisor escalation.'],
    prevId: 'ule-066', nextId: 'ule-210',
    simple: 'Before calling an insurance company, lay out all your facts, write down the helper’s name and ticket number, and note exactly what happens next.',
    analogy: 'Like keeping the confirmation number and representative name when disputing a bank charge.',
    beginner: 'Use online payer portals for routine status checks first to save phone time for complex denials.',
    beginnerPts: ['Have Tax ID, NPI, member ID, DOS, billed amount, and prior claim # ready.', 'Share only the minimum information required to verify the claim.', 'Always record the call reference number BEFORE hanging up.'],
    intermediate: 'Weak notes like "called payer, reprocess" fail audits because the next teammate cannot prove what was promised or when to follow up.',
    interPts: ['Record exact rep name, date, reference #, denial/status code, and expected timeframe.', 'Ask for the exact payer mailing/portal destination if submitting records.', 'Request a supervisor politely when reps contradict documented policy.'],
    professional: 'High-performing AR teams batch multiple claims for the same payer in one session and log recurring systemic payer glitches for provider-relations escalation.',
    profPts: ['Confirm claim number assigned by the payer to prove timely receipt.', 'Verify exact check/EFT number and payment date if marked paid.', 'Protect patient privacy on open speakers or shared remote workspaces.'],
    expert: 'Escalation governance tracks unresolved payer trends formally rather than leaving staff trapped in repetitive 30-day call loops.',
    expertPts: ['Require manager review before escalating to formal provider-relations tickets.', 'Audit AR notes periodically for reference-number completeness.', 'Follow applicable privacy safeguards across remote support operations.'],
    exampleTitle: 'Writing an Audit-Ready Payer Call Note',
    exampleContext: 'An analyst confirms a fictional claim denied for missing attachment and learns the correct portal upload route.',
    steps: [
      { label: 'Step 1 — Verify Portal First', detail: 'Check status online before dialing; prepare NPI, Tax ID, DOS, and claim #.' },
      { label: 'Step 2 — Ask Targeted Questions', detail: 'Confirm denial reason, exact records requested, upload address, and resubmission window.' },
      { label: 'Step 3 — Log Complete Note', detail: 'Record date, rep name, call reference #, action needed, owner, and follow-up date.' },
    ],
    outcome: 'Turns one call into clear, auditable progress instead of repeated follow-up loops.',
    takeaways: ['Check portals before calling for routine status.', 'Always capture rep name, date, call reference #, and exact next step.', 'Share only minimum-necessary patient details during verification.'],
    gloss: ['term-ar-follow-up', 'term-denial'],
    fc: [['Which single detail proves a payer follow-up call occurred if a claim misses a deadline?', 'The date-stamped payer call reference number and representative name documented in the account note.', 'AR Calling'], ['Why is "called payer — will recheck" a poor AR note?', 'It lacks the rep name, reference number, claim status, specific action, and target follow-up date.', 'Quality']],
    kcPrompt: 'Which note meets professional AR calling standards?',
    kcOptions: ['"2026-12-26 | Rep: J. Doe | Ref# 88421 | Claim# C-991 denied for auth copy | Upload via portal by next week | Follow-up: 2027-01-12"', '"Called ins, ok"', '"Wait for check maybe"', '"Left voicemail no ref"'],
    kcCorrect: 0, kcExplain: 'Complete notes include date, rep, reference number, claim number, exact issue, action, and next follow-up date.',
  }),
  makeOpsLesson({
    id: 'ule-210', slug: 'dual-eligible-plan-transitions-payer-mix-risk',
    title: 'Dual-Eligible Patients, Plan Transitions and Payer Mix Risk',
    summary: 'Examines operational challenges when patients hold both Medicare and Medicaid, switch plans mid-year, or shift organizational payer mix—focusing on billing accuracy and protection.',
    domainId: 'md-24', domainSlug: 'medicare-medicaid-ma-commercial-insurance', domainTitle: 'Medicare, Medicaid, Medicare Advantage and Commercial Insurance', dept: 'Payers, Compliance & Quality', categoryId: 'cat-24-a',
    difficulty: 'Intermediate', minutes: 16,
    oneLine: 'Plan transitions and dual-eligible coverage require verifying active coverage dates on every date of service and honoring cost-share balance-billing protections.',
    objectives: ['Explain the primary/secondary relationship in dual-eligible scenarios.', 'Recognize operational risks during annual open enrollment or employer plan changes.', 'Describe how payer mix shifts affect cash flow predictability and administrative workload.'],
    prevId: 'ule-083',
    simple: 'Sometimes a person has both Medicare and Medicaid, or switches health plans in January. Staff must check which plan was active on the exact day of the visit.',
    analogy: 'Like checking which transit pass was valid on the exact day a trip took place.',
    beginner: 'In typical dual-eligible coverage, Medicare pays first (primary) and Medicaid acts as secondary payer.',
    beginnerPts: ['Verify cost-share billing protections before ever sending a statement to dual-eligible patients.', 'Re-verify coverage every January and after reported job changes.', 'Check Medicare Advantage vs. Traditional Medicare card details closely.'],
    intermediate: 'A common error is billing Traditional Medicare for a patient who switched to a Medicare Advantage plan—creating avoidable rejections and delayed filing.',
    interPts: ['Verify plan IDs electronically instead of trusting old photocopied cards.', 'Monitor mid-year Medicaid redetermination pauses/transitions carefully.', 'Coordinate financial counseling when patients lose coverage unexpectedly.'],
    professional: 'Finance leaders monitor payer mix shifts (commercial vs. Medicare vs. Medicaid vs. self-pay) because each mix alters denial patterns and administrative staffing needs.',
    profPts: ['Segment denial and AR aging dashboards by payer category.', 'Track Medicare Advantage prior-authorization volume separately.', 'Keep current state Medicaid balance-billing rules verified with compliance.'],
    expert: 'Strategic planning incorporates payer-mix concentration risk so clinics are resilient when a single major payer changes policy, contracts, or reimbursement timelines.',
    expertPts: ['Review contract renewal dates and escalation clauses well in advance.', 'Separate educational payer summaries from official legal/state regulatory guidance.', 'Never publish unverified reimbursement rates or deadlines.'],
    exampleTitle: 'Catching an Annual Medicare Plan Switch',
    exampleContext: 'A fictional returning patient hands over an older Traditional Medicare card, though they enrolled in a Medicare Advantage plan for the new year.',
    steps: [
      { label: 'Step 1 — Run Live Eligibility', detail: 'Check real-time eligibility for the exact date of service rather than relying on the saved card.' },
      { label: 'Step 2 — Update Active Payer', detail: 'Update insurance record to the active Medicare Advantage plan and check auth needs.' },
      { label: 'Step 3 — Protect Dual-Eligible Status', detail: 'Check secondary Medicaid status and honor applicable patient billing protections.' },
    ],
    outcome: 'Routes the claim cleanly to the right payer on the first try and protects vulnerable patients.',
    takeaways: ['Verify live eligibility on the exact date of service—especially during plan-switch months.', 'In dual-eligible scenarios, Medicare is typically primary and Medicaid secondary.', 'Respect state/federal balance-billing protections for eligible patients.'],
    gloss: ['term-commercial-payer', 'term-eligibility'],
    fc: [['In typical dual-eligible coverage, which plan is usually primary?', 'Medicare is generally primary and Medicaid acts as secondary payer of last resort.', 'Payers'], ['Why do January visits trigger elevated wrong-payer denials?', 'Annual open enrollment and employer benefit resets cause many patients to switch plans.', 'Access']],
    kcPrompt: 'Which habit best prevents billing the wrong plan after annual open enrollment?',
    kcOptions: ['Running real-time eligibility verification for the exact date of service instead of trusting saved cards', 'Reusing last year’s scanned card automatically', 'Submitting claims to every payer in the database', 'Skipping verification for established patients'],
    kcCorrect: 0, kcExplain: 'Live eligibility verification confirms active plan enrollment for that specific date of service.',
  }),
];
