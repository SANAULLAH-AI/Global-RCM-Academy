import type { UniversalLessonRecord } from '../../types/lessonEngine';

/**
 * Curriculum Batch 1 — Part B (Domain C: Insurance Fundamentals — md-05):
 * - ule-010: Introduction to Health Insurance and Insurance Plans
 * - ule-011: Premiums, Deductibles, Copayments, Coinsurance and Out-of-Pocket Maximums
 * - ule-012: In-Network vs Out-of-Network Coverage and Provider Networks
 *
 * Existing preserved lesson in md-05: ule-005 (What Is a Health Insurance Payer?)
 */
export const LESSONS_BATCH1_INSURANCE: UniversalLessonRecord[] = [
  {
    lessonId: 'ule-010',
    slug: 'introduction-to-health-insurance-and-plans',
    title: 'Introduction to Health Insurance and Insurance Plans',
    summary:
      'Foundational guide to how health insurance pools financial risk, what a benefit plan defines, and how major US plan structures (HMO, PPO, EPO, POS, HDHP) differ.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-05',
      domainSlug: 'health-insurance-fundamentals',
      domainTitle: 'Health Insurance Fundamentals, Payers, Plans and Networks',
      departmentGroup: 'Patient Access & Coverage',
      conceptIds: [],
    },
    difficulty: 'Absolute Beginner',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'Health insurance is a contract under which a payer pools premiums across members and agrees to share covered healthcare costs according to defined plan rules, networks, exclusions, and benefit limits.',
    learningObjectives: [
      'Explain risk pooling and the core purpose of a health insurance contract.',
      'Compare HMO, PPO, EPO, POS, and HDHP plan designs conceptually.',
      'Identify why two patients with the same insurer can have completely different benefits.',
    ],
    whatYouShouldStudyFirst: 'Review What Is a Health Insurance Payer? (ule-005) and Professional vs Institutional Settings (ule-009).',
    whatComesNext: 'Continue to Premiums, Deductibles, Copayments, Coinsurance and Out-of-Pocket Maximums (ule-011).',
    prerequisites: ['ule-005'],
    previousLessonId: 'ule-009',
    nextLessonId: 'ule-011',
    explanations: {
      simple: {
        heading: 'Sharing Big Unexpected Bills Together',
        body: 'Paying for a major hospital stay alone could bankrupt a family. Health insurance collects regular contributions from many people into one pool so that when someone gets sick or injured, the plan helps cover their bills according to its rulebook.',
      },
      beginner: {
        heading: 'Payer vs. Plan: An Essential Distinction',
        body: 'The payer is the company or government agency (e.g., Blue Cross, Aetna, Medicare). The plan is the specific rulebook a patient enrolled in—listing covered services, referral rules, and out-of-pocket costs.',
        keyPoints: [
          'HMO: coordinated care through a Primary Care Physician (PCP), usually requiring referrals and staying in-network.',
          'PPO: flexible access to in-network and out-of-network providers without referrals, typically higher cost.',
          'EPO: in-network only (except emergencies), usually no referral required.',
          'POS: blends HMO referral structure with limited out-of-network option.',
          'HDHP: higher deductible paired with qualifying tax-advantaged savings options under US rules.',
        ],
      },
      intermediate: {
        heading: 'Fully Insured vs. Self-Funded Employer Plans',
        body: 'In a fully insured plan, the insurer bears financial risk. In a self-funded (self-insured) employer plan, the employer pays claims directly while an insurer acts as a Third-Party Administrator (TPA)—often creating distinct federal/state rule applicability.',
        keyPoints: [
          'Fully insured plans transfer claim payment risk to the licensed insurer.',
          'Self-funded employer plans fund claims directly and rely on a TPA for administration.',
          'Plan funding structure influences which federal or state benefit mandates apply.',
        ],
      },
      professional: {
        heading: 'Benefit Verification Accuracy Before Service',
        body: 'Billing teams must always verify plan-level benefits rather than assuming coverage from the payer logo alone. Policy effective dates, exclusions, annual visit caps, and referral mandates live inside the specific plan.',
        operationalFocus: [
          'Capture exact group number, plan type, effective dates, and referral status on every check.',
          'Confirm carve-out benefits (behavioral health, vision, pharmacy) when separately administered.',
        ],
      },
      expert: {
        heading: 'Benefit Design, Coordination & Regulatory Scope',
        body: 'Experienced RCM analysts evaluate plan funding type, Coordination of Benefits (COB) priority rules, and plan-year reset calendars (calendar year vs. contract year) to prevent surprise denials and forecast patient collections accurately.',
        strategicConsiderations: [
          'Re-verify active eligibility at the start of every plan year when deductibles reset.',
          'Identify primary vs. secondary COB order before scheduling high-cost procedures.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-10-plans',
        title: 'Comparing Common US Health Plan Types',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule010-plans' },
          {
            type: 'common-mistakes',
            items: [
              { mistake: 'Checking only the insurer name instead of the specific plan type.', reality: 'A single payer administers dozens of plans with totally different referral, network, and deductible rules.' },
              { mistake: 'Assuming insurance covers every medical service automatically.', reality: 'Plans apply covered benefits, medical necessity criteria, and exclusions.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-payer', 'term-eligibility', 'term-benefits-verification', 'term-prior-auth'] },
          {
            type: 'key-takeaways',
            items: [
              'Health insurance pools member contributions to protect against unpredictable medical costs.',
              'Plan type (HMO, PPO, EPO, POS, HDHP) determines network access and referral requirements.',
              'Always verify plan-specific benefits before assuming coverage.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule010-plans',
        caption: 'Conceptual Comparison of Common US Health Plan Types',
        headers: ['Plan Type', 'Referral Typically Required?', 'Out-of-Network Routine Care?', 'Key Operational Check'],
        rows: [
          ['HMO', 'Yes (via PCP)', 'Generally No (except emergencies)', 'Verify PCP assignment & referral on file'],
          ['PPO', 'No', 'Yes (higher patient cost share)', 'Confirm in-network vs. out-of-network benefits'],
          ['EPO', 'Generally No', 'Generally No (except emergencies)', 'Verify strict network participation'],
          ['POS', 'Often Yes', 'Limited / higher cost share', 'Confirm referral & out-of-network rules'],
          ['HDHP', 'Depends on network type', 'Depends on paired network', 'Check remaining annual deductible accumulator'],
        ],
        footnote: 'General plan characteristics; always confirm exact terms against the member active benefit response.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-payer', 'term-eligibility', 'term-benefits-verification', 'term-prior-auth'],
    terminologyHighlights: [
      { abbr: 'PCP', term: 'Primary Care Physician', note: 'Main doctor coordinating care and referrals in HMO/POS plans.' },
      { abbr: 'TPA', term: 'Third-Party Administrator', note: 'Entity processing claims for a self-funded employer plan.' },
    ],
    relatedLessons: ['ule-005', 'ule-011', 'ule-012'],
    assessmentReferences: ['asmt-03-insurance-benefits'],
    flashcards: [
      { id: 'fc-10-1', front: 'How does an HMO typically differ from a PPO?', back: 'HMOs generally require a PCP referral and stay in-network; PPOs offer broader network flexibility without referrals at higher cost-sharing.', category: 'Insurance Plans' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-10-1',
        prompt: 'Why is knowing the insurer name alone insufficient during eligibility verification?',
        options: ['Insurers do not issue ID cards', 'One insurer can manage many different plans with distinct rules and benefits', 'All US plans cover identical benefits', 'Providers do not verify plans'],
        correctIndex: 1,
        explanation: 'Referral requirements, deductibles, and network coverage depend on the specific enrolled plan, not just the payer brand.',
        difficulty: 'Absolute Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule010-1',
        title: 'HealthCare.gov Glossary & Plan Type Overview',
        publisher: 'U.S. Centers for Medicare & Medicaid Services',
        url: 'https://www.healthcare.gov/glossary/',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Pending human Source Registry review.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare Advantage'],
    unverifiedSampleNotice: 'Conceptual US plan overview; exact benefit rules must always be verified per active policy.',
    governance: {
      author: 'Global RCM Academy Curriculum Team',
      reviewer: 'Pending Technical Review',
      contentStatus: 'published',
      version: '1.0',
      lastVerified: '2026-12-23',
      nextReview: '2027-06-23',
      changeNote: 'Authored in Curriculum Batch 1.',
      reviewChecklistComplete: true,
    },
  },
  {
    lessonId: 'ule-011',
    slug: 'premiums-deductibles-copays-coinsurance-oop-max',
    title: 'Premiums, Deductibles, Copayments, Coinsurance and Out-of-Pocket Maximums',
    summary:
      'Step-by-step plain-language breakdown and illustrative math showing how the five core US patient cost-sharing terms work together across a plan year.',
    lessonType: 'calculation',
    taxonomy: {
      domainId: 'md-05',
      domainSlug: 'health-insurance-fundamentals',
      domainTitle: 'Health Insurance Fundamentals, Payers, Plans and Networks',
      departmentGroup: 'Patient Access & Coverage',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 22,
    oneLineDefinition:
      'Premiums keep coverage active, while deductibles, copayments, and coinsurance divide covered medical expenses between patient and payer up to the annual out-of-pocket maximum.',
    learningObjectives: [
      'Define premium, deductible, copayment, coinsurance, and out-of-pocket maximum accurately.',
      'Calculate an illustrative patient share given a fictional allowed amount and benefit terms.',
      'Distinguish billed charges from the payer-contracted allowed amount.',
    ],
    whatYouShouldStudyFirst: 'Complete Introduction to Health Insurance and Insurance Plans (ule-010).',
    whatComesNext: 'Continue to In-Network vs Out-of-Network Coverage and Provider Networks (ule-012) or practice in Benefits Verification simulation.',
    prerequisites: ['ule-010'],
    previousLessonId: 'ule-010',
    nextLessonId: 'ule-012',
    explanations: {
      simple: {
        heading: 'How Health Costs Are Shared During a Year',
        body: 'First, you pay a monthly membership fee (premium) to keep the plan active. When you visit a doctor, you might pay a flat fee (copay), or pay toward an initial yearly amount (deductible). After that deductible is met, you split costs by percentage (coinsurance) until hitting a yearly safety cap (out-of-pocket maximum).',
      },
      beginner: {
        heading: 'The Five Cost-Share Building Blocks',
        body: 'Almost every patient billing question centers on one of these five terms—plus the contracted allowed amount used as the calculation base.',
        keyPoints: [
          'Premium: regular payment to keep coverage active (does NOT count toward deductible or OOP max).',
          'Deductible: amount paid out-of-pocket for covered services before cost-sharing begins.',
          'Copayment: fixed flat amount per visit or service (e.g., fictional $30 office copay).',
          'Coinsurance: percentage split of allowed amount after deductible (e.g., 20% patient / 80% payer).',
          'Out-of-Pocket Maximum: annual cap on covered in-network cost sharing.',
        ],
      },
      intermediate: {
        heading: 'Allowed Amount Always Drives In-Network Math',
        body: 'A clinic may submit a $500 billed charge, yet the in-network contract may set the allowed amount at $200. Patient deductible and coinsurance apply strictly to the $200 allowed amount—the remaining $300 is a contractual write-off, never billed to the patient.',
        keyPoints: [
          'Billed charge reflects the provider fee schedule before payer contracting.',
          'Allowed amount is the maximum recognized amount under an in-network contract.',
          'The difference between billed charge and allowed amount is written off in-network.',
        ],
      },
      professional: {
        heading: 'Embedded vs. Aggregate Family Accumulators',
        body: 'Family plans track individual and family deductibles differently (embedded vs. non-embedded/aggregate). Billing teams verify live accumulator balances close to the date of service rather than estimating from old visits.',
        operationalFocus: [
          'Check whether deductibles and OOP maximums reset on a calendar or contract year.',
          'Distinguish individual embedded caps from combined family aggregate thresholds.',
        ],
      },
      expert: {
        heading: 'Transparency, Good-Faith Estimates & Revenue Leakage',
        body: 'Accurate front-end estimation improves point-of-service trust while lowering bad debt—provided staff account for pending claims in flight, separate medical vs. pharmacy accumulators, and confirm non-covered exclusions separately.',
        strategicConsiderations: [
          'Never quote final exact liability when unprocessed prior claims may shift accumulators.',
          'Document written financial counseling when communicating fictional or pre-service estimates.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-11-math',
        title: 'Worked Cost-Sharing Formula & Comparison Table',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule011-terms' },
          { type: 'formula', formulaId: 'frm-ule011-costshare' },
          {
            type: 'warning-compliance',
            title: 'Illustrative Numbers Disclaimer',
            body: 'All dollar amounts and percentages shown in this lesson are strictly fictional educational examples—not actual payer contracts, fee schedules, or patient estimates.',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-deductible', 'term-copayment', 'term-coinsurance', 'term-allowed-amount', 'term-benefits-verification'] },
          {
            type: 'related-links',
            items: [
              { label: 'Training Lab: Benefits Verification & Patient Estimate', description: 'Practice calculating fictional patient estimates interactively.', to: '/training-lab/benefits-verification-patient-estimate' },
              { label: 'Assessment 03: Insurance and Benefits', description: 'Test mastery of deductibles, copays, coinsurance, and coverage checks.', to: '/assessments/insurance-and-benefits' },
            ],
          },
          {
            type: 'key-takeaways',
            items: [
              'Premiums maintain coverage and do not reduce the deductible or OOP maximum.',
              'In-network cost-sharing applies strictly to the contracted allowed amount.',
              'Out-of-pocket maximums cap covered in-network patient spending for the plan year.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule011-terms',
        caption: 'Core Patient Cost-Sharing Terms',
        headers: ['Term', 'How It Works', 'Counts Toward OOP Max?'],
        rows: [
          ['Premium', 'Recurring fee to keep insurance active', 'No'],
          ['Deductible', 'Yearly threshold paid before coinsurance starts', 'Generally Yes (in-network)'],
          ['Copayment', 'Fixed dollar fee per eligible service', 'Generally Yes (in-network)'],
          ['Coinsurance', 'Percentage of allowed amount after deductible', 'Generally Yes (in-network)'],
          ['Out-of-Pocket Max', 'Annual cap on covered in-network spending', 'Defines the cap'],
        ],
      },
    ],
    diagrams: [],
    formulas: [
      {
        id: 'frm-ule011-costshare',
        title: 'Illustrative Patient Cost-Share After Deductible Portion',
        expression: 'Patient Share = Remaining Deductible Applied + ((Allowed − Deductible Applied) × Coinsurance Rate)',
        variables: [
          { symbol: 'Allowed', label: 'Allowed Amount', description: 'Contracted rate recognized by the payer.' },
          { symbol: 'Deductible Applied', label: 'Remaining Deductible', description: 'Unmet deductible applied to this service (capped at Allowed).' },
          { symbol: 'Coinsurance Rate', label: 'Patient %', description: 'Member percentage share after deductible.' },
        ],
        workedExample: {
          label: 'Fictional In-Network Outpatient Imaging Example',
          inputs: [
            { label: 'Billed Charge (ignored for split)', value: '$1,000' },
            { label: 'Allowed Amount', value: '$400' },
            { label: 'Remaining Deductible', value: '$150' },
            { label: 'Patient Coinsurance', value: '20%' },
          ],
          calculationSteps: [
            'Contractual write-off = $1,000 − $400 = $600 (not billed to patient).',
            'Remaining balance after $150 deductible = $400 − $150 = $250.',
            'Coinsurance share = $250 × 20% = $50.',
            'Total patient responsibility = $150 + $50 = $200 (payer pays $200).',
          ],
          result: '$200 Patient Share · $200 Payer Share · $600 Contractual Adjustment',
          interpretation: 'Notice the calculation uses the $400 allowed amount—never the $1,000 billed charge.',
        },
        disclaimer: 'Illustrative fictional math only; real claims depend on active benefits, OOP caps, and contract terms.',
      },
    ],
    glossaryReferences: ['term-deductible', 'term-copayment', 'term-coinsurance', 'term-allowed-amount', 'term-benefits-verification'],
    terminologyHighlights: [
      { abbr: 'OOP Max', term: 'Out-of-Pocket Maximum', note: 'Annual spending cap for covered in-network services.' },
      { abbr: 'CO', term: 'Contractual Obligation', note: 'Write-off difference between billed charge and allowed amount.' },
    ],
    relatedLessons: ['ule-010', 'ule-012'],
    assessmentReferences: ['asmt-03-insurance-benefits'],
    flashcards: [
      { id: 'fc-11-1', front: 'Does paying monthly insurance premiums reduce a patient’s deductible?', back: 'No. Premiums keep the plan active and are separate from deductibles and out-of-pocket maximums.', category: 'Cost Sharing' },
      { id: 'fc-11-2', front: 'Which dollar figure drives in-network coinsurance: billed charge or allowed amount?', back: 'The contracted allowed amount.', category: 'Cost Sharing' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-11-1',
        prompt: 'A fictional in-network allowed amount is $200, deductible is already met ($0 remaining), and patient coinsurance is 20%. What is the patient share?',
        options: ['$20', '$40', '$160', '$200'],
        correctIndex: 1,
        explanation: '20% of the $200 allowed amount equals $40; the payer covers the remaining 80% ($160).',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule011-1',
        title: 'HealthCare.gov Glossary (Cost-Sharing Terms)',
        publisher: 'U.S. Centers for Medicare & Medicaid Services',
        url: 'https://www.healthcare.gov/glossary/',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Pending human Source Registry review.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare', 'Medicare Advantage'],
    unverifiedSampleNotice: 'Educational illustration using fictional numbers; verify actual member benefits per active policy.',
    governance: {
      author: 'Global RCM Academy Curriculum Team',
      reviewer: 'Pending Technical Review',
      contentStatus: 'published',
      version: '1.0',
      lastVerified: '2026-12-23',
      nextReview: '2027-06-23',
      changeNote: 'Authored in Curriculum Batch 1.',
      reviewChecklistComplete: true,
    },
  },
  {
    lessonId: 'ule-012',
    slug: 'in-network-vs-out-of-network-provider-networks',
    title: 'In-Network vs Out-of-Network Coverage and Provider Networks',
    summary:
      'Clarifies how provider network contracts shape allowed amounts, patient cost-sharing, balance billing concepts, and front-end verification steps in US healthcare.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-05',
      domainSlug: 'health-insurance-fundamentals',
      domainTitle: 'Health Insurance Fundamentals, Payers, Plans and Networks',
      departmentGroup: 'Patient Access & Coverage',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'In-network providers sign contracts agreeing to negotiated allowed amounts and billing rules with a payer, whereas out-of-network providers have no active contract with that plan and often carry higher patient cost-sharing or balance-billing exposure.',
    learningObjectives: [
      'Compare contracted in-network participation with non-participating out-of-network care.',
      'Explain contractual adjustments and balance billing in clear plain language.',
      'Describe why credentialing status matters before scheduling new providers.',
    ],
    whatYouShouldStudyFirst: 'Review Premiums, Deductibles, Copayments, Coinsurance and OOP Maximums (ule-011).',
    whatComesNext: 'Continue to Assessment 03 (Insurance and Benefits) or explore Patient Registration (Domain 6).',
    prerequisites: ['ule-010', 'ule-011'],
    previousLessonId: 'ule-011',
    nextLessonId: 'ule-013',
    explanations: {
      simple: {
        heading: 'Member Discount Partners vs. Non-Partner Clinics',
        body: 'In-network doctors agreed to a preset price list with the insurance plan and promise not to charge extra above that agreed price. Out-of-network doctors have not signed that agreement, so the plan may pay less—or nothing for routine care—leaving the patient with a larger bill.',
      },
      beginner: {
        heading: 'Why Network Status Changes the Bill Completely',
        body: 'Two identical clinic visits can produce wildly different patient bills depending solely on whether the rendering provider participates in the patient’s specific plan network.',
        keyPoints: [
          'In-network = contracted rates + write-off of billed-to-allowed difference.',
          'Out-of-network = higher deductibles/coinsurance, limited coverage, or non-coverage (e.g., HMO/EPO).',
          'Balance billing occurs when a non-contracted provider bills the difference between billed charge and payer payment (where permitted by law).',
        ],
      },
      intermediate: {
        heading: 'Network Tiering & Rendering Provider Checks',
        body: 'Network status is tied to the specific rendering provider, tax ID, location, AND exact plan product—not merely the clinic building. A clinic may participate in one commercial plan tier while remaining out-of-network for another.',
        keyPoints: [
          'Verify network status at the individual rendering NPI and specific plan-tier level.',
          'Check location-specific participation when practices operate multiple clinics.',
          'Recognize narrower tiered networks that differentiate preferred vs. standard benefits.',
        ],
      },
      professional: {
        heading: 'Credentialing Alignment & Surprise Billing Awareness',
        body: 'RCM leaders coordinate provider credentialing/enrollment dates with scheduling templates so uncredentialed clinicians do not see in-network patients prematurely. Teams also stay aware of applicable federal and state surprise-billing protections for emergencies and ancillary care (verify current legal guidance).',
        operationalFocus: [
          'Block in-network scheduling until payer enrollment effective dates are confirmed in writing.',
          'Escalate potential balance-billing questions to compliance before sending patient statements.',
        ],
      },
      expert: {
        heading: 'Contract Strategy & Network Leakage Analytics',
        body: 'At the enterprise level, network management links payer contracting rates, denial trends tied to non-participating providers, and referral leakage patterns—making accurate provider enrollment governance a core revenue driver.',
        strategicConsiderations: [
          'Track out-of-network referral leakage and payer enrollment lag as leading revenue KPIs.',
          'Reconcile payer directory listings quarterly to reduce patient access confusion and disputes.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-12-compare',
        title: 'In-Network vs. Out-of-Network Comparison',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule012-network' },
          {
            type: 'warning-compliance',
            title: 'Legal & Surprise Billing Note',
            body: 'Balance-billing protections vary by US federal law, state statutes, emergency status, and plan type. This lesson provides general conceptual orientation only—not legal advice or payer-specific billing determinations.',
            jurisdictionNote: 'United States specific',
          },
          { type: 'glossary-ref', termIds: ['term-allowed-amount', 'term-provider', 'term-payer', 'term-benefits-verification', 'term-npi'] },
          {
            type: 'key-takeaways',
            items: [
              'In-network providers agree to contracted allowed amounts and write off the excess billed charge.',
              'Network participation must be verified at the specific rendering provider and plan level.',
              'Always verify emergency and state/federal surprise-billing regulations directly from official sources.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule012-network',
        caption: 'In-Network vs. Out-of-Network Overview',
        headers: ['Feature', 'In-Network (Participating)', 'Out-of-Network (Non-Participating)'],
        rows: [
          ['Signed Payer Contract', 'Yes', 'No'],
          ['Pricing Basis', 'Negotiated allowed amount', 'Plan benchmark / UCR or none'],
          ['Contractual Write-Off', 'Required under contract', 'Generally not contractually required*'],
          ['Patient Cost Share', 'Lower deductible / coinsurance', 'Higher share or no routine benefit'],
          ['Claim Filing', 'Provider submits directly', 'Often patient-submitted or limited'],
        ],
        footnote: '*Exceptions apply under federal/state surprise-billing protections for specific scenarios.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-allowed-amount', 'term-provider', 'term-payer', 'term-benefits-verification', 'term-npi'],
    terminologyHighlights: [
      { abbr: 'PAR / Non-PAR', term: 'Participating vs. Non-Participating Provider', note: 'Indicates whether a provider holds a contract with the payer.' },
      { abbr: 'INN / OON', term: 'In-Network / Out-of-Network', note: 'Common shorthand used during eligibility and benefits verification.' },
    ],
    relatedLessons: ['ule-010', 'ule-011'],
    assessmentReferences: ['asmt-03-insurance-benefits'],
    flashcards: [
      { id: 'fc-12-1', front: 'What happens to the difference between billed charge and allowed amount for an in-network provider?', back: 'It is written off as a contractual adjustment and is not billed to the patient.', category: 'Networks' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-12-1',
        prompt: 'What primarily distinguishes an in-network provider from an out-of-network provider?',
        options: ['The clinic building size', 'Whether the provider holds an active negotiated contract with the specific health plan', 'Whether the provider accepts credit cards', 'Whether the patient has an email address'],
        correctIndex: 1,
        explanation: 'Network status is defined by an active contractual agreement governing allowed amounts and billing rules.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule012-1',
        title: 'HealthCare.gov Glossary (Network & Balance Billing Overview)',
        publisher: 'U.S. Centers for Medicare & Medicaid Services',
        url: 'https://www.healthcare.gov/glossary/',
        classification: 'official-guidance',
        jurisdiction: 'United States',
        notes: 'Pending formal Source Registry review.',
      },
    ],
    jurisdiction: 'United States',
    payerApplicability: ['Commercial', 'Medicare Advantage'],
    unverifiedSampleNotice: 'General educational explanation; never legal guidance on surprise-billing statutes.',
    governance: {
      author: 'Global RCM Academy Curriculum Team',
      reviewer: 'Pending Technical Review',
      contentStatus: 'published',
      version: '1.0',
      lastVerified: '2026-12-23',
      nextReview: '2027-06-23',
      changeNote: 'Authored in Curriculum Batch 1.',
      reviewChecklistComplete: true,
    },
  },
];
