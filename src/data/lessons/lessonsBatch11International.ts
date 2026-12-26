import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH11_MD35 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending International Healthcare Systems SME Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-24',
  nextReview: '2027-06-24',
  changeNote:
    'Authored in Curriculum Batch 11 (Prompt 21). Comparative international healthcare administration overviews for md-35. Country-specific sections are educational overviews requiring verification via official national/regional authorities. US CPT, ICD-10-CM, HCPCS, CMS, and HIPAA rules are NOT applied universally.',
  reviewChecklistComplete: true,
};

const CIT_ACADEMY_INTL = {
  id: 'cit-b11-academy-intl',
  title: 'Global RCM Academy Original Comparative Overview',
  publisher: 'Global RCM Academy',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'International Comparison',
  lastVerified: '2026-12-24',
  notes: 'Educational overview only — verify active country-specific regulations via official national or regional portals.',
};

const CIT_WHO_FIN = {
  id: 'cit-b11-who-financing',
  title: 'WHO Health Financing Overview Portal (Pending Verification)',
  publisher: 'World Health Organization (WHO)',
  url: 'https://www.who.int/health-topics/health-financing',
  classification: 'official-guidance' as const,
  jurisdiction: 'International Comparison',
  notes: 'General international health financing reference; pending manual verification and URL check.',
};

const CIT_UK_NHS = {
  id: 'cit-b11-uk-nhs',
  title: 'NHS England Official Portal (Pending Verification)',
  publisher: 'NHS England',
  url: 'https://www.england.nhs.uk/',
  classification: 'official-guidance' as const,
  jurisdiction: 'United Kingdom (Overview)',
  notes: 'Educational overview requiring verification; devolved nations (Scotland, Wales, Northern Ireland) maintain separate structures.',
};

const CIT_CANADA_HC = {
  id: 'cit-b11-canada-hc',
  title: 'Government of Canada — Canada’s Health Care System (Pending Verification)',
  publisher: 'Health Canada',
  url: 'https://www.canada.ca/en/health-canada/services/health-care-system.html',
  classification: 'official-guidance' as const,
  jurisdiction: 'Canada (Overview)',
  notes: 'Educational overview requiring verification; verify provincial and territorial ministries for specific plans.',
};

const CIT_AUS_HEALTH = {
  id: 'cit-b11-aus-health',
  title: 'Australian Government Department of Health & Aged Care (Pending Verification)',
  publisher: 'Australian Government',
  url: 'https://www.health.gov.au/',
  classification: 'official-guidance' as const,
  jurisdiction: 'Australia (Overview)',
  notes: 'Educational overview requiring verification; Australian Medicare is distinct from US Medicare.',
};

const CIT_PK_NHSRC = {
  id: 'cit-b11-pk-nhsrc',
  title: 'Pakistan Ministry of National Health Services, Regulations & Coordination (Pending Verification)',
  publisher: 'Government of Pakistan',
  url: 'https://www.nhsrc.gov.pk/',
  classification: 'official-guidance' as const,
  jurisdiction: 'Pakistan (Overview)',
  notes: 'Educational overview requiring verification; provincial health departments and programs differ operationally.',
};

/**
 * Curriculum Batch 11 — Part A:
 * Domain md-35 — International Healthcare Billing Systems and Comparisons
 * Lessons: ule-160 through ule-167 (8 original comparative lessons).
 */
export const LESSONS_BATCH11_INTERNATIONAL: UniversalLessonRecord[] = [
  // 1. ule-160
  {
    lessonId: 'ule-160',
    slug: 'introduction-to-international-healthcare-systems',
    title: 'Introduction to International Healthcare Systems',
    summary:
      'Establishes a disciplined global mindset for healthcare administration and revenue cycle professionals—explaining why every country structures financing, delivery, terminology, and billing differently and why US regulations are never universal.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-35',
      domainSlug: 'international-healthcare-billing-comparisons',
      domainTitle: 'International Healthcare Billing Systems and Comparisons',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-35-a',
      topicId: 'top-35-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'An international healthcare system perspective recognizes that how care is funded, delivered, coded, and reimbursed depends entirely on the laws and institutions of each country or sub-national jurisdiction.',
    learningObjectives: [
      'Identify the core functions shared by all health systems (funding, pooling, purchasing, delivery, and governance).',
      'Explain why US-specific frameworks (CMS, CPT, ICD-10-CM, HCPCS, HIPAA) cannot be applied globally.',
      'Approach unfamiliar country systems systematically without inventing local billing codes or reimbursement rules.',
    ],
    whatYouShouldStudyFirst: 'Review Ancillary Services Integration, Cross-Department Reconciliation and Quality Assurance (ule-159).',
    whatComesNext: 'Continue to Public, Private and Mixed Healthcare Financing Models (ule-161).',
    prerequisites: ['ule-159'],
    previousLessonId: 'ule-159',
    nextLessonId: 'ule-161',
    explanations: {
      simple: {
        heading: 'Every Country Runs Healthcare Like Its Own Neighborhood',
        body: 'Doctors treat sick patients everywhere in the world, yet countries pay for hospitals and clinics in very different ways. Some use taxes, some use paycheck health funds, some use private insurance, and many use a mix.',
        analogy: 'Just as driving on the left or right side of the road depends on the country you are visiting, medical billing rules depend on where care takes place.',
      },
      beginner: {
        heading: 'Separating Universal Principles From Country Rules',
        body: 'Universal administrative ideas include verifying patient identity, documenting care accurately, safeguarding privacy, tracking payments, and preventing errors. Country-specific elements include national payers, code sets, claim forms, privacy statutes, and fee rules.',
        keyPoints: [
          'Verify jurisdiction before assuming any form, deadline, or payer workflow.',
          'Words like "Medicare" mean completely different programs in the US and Australia.',
          'Treat all unfamiliar country overviews as educational context requiring official local verification.',
        ],
      },
      intermediate: {
        heading: 'Five Core Functions of Any Health System',
        body: 'Health policy frameworks compare systems across revenue collection, risk pooling, strategic purchasing, service delivery, and regulatory stewardship. Different arrangements produce very different administrative jobs inside hospitals.',
        keyPoints: [
          'Budget-funded public hospitals track activity and contracts rather than itemized commercial claims.',
          'Multi-payer insurance markets require intensive eligibility, authorization, and denial follow-up.',
          'Direct out-of-pocket environments emphasize transparent estimates, receipts, and financial counseling.',
        ],
      },
      professional: {
        heading: 'Operating Safely Across Global Healthcare Clients',
        body: 'Professionals working on offshore, multinational, or cross-border teams must map each client engagement to its exact national or sub-national regulator, privacy law, data-transfer rules, and approved coding/claim standard.',
        operationalFocus: [
          'Maintain strict separation between US client SOPs and non-US client SOPs.',
          'Flag unverified foreign rules for local legal or regulatory confirmation before acting.',
          'Avoid translating US denial acronyms or HIPAA breach deadlines onto non-US entities.',
        ],
      },
      expert: {
        heading: 'Comparative Stewardship & System Adaptability',
        body: 'Senior global RCM leaders design adaptable operating frameworks: invariant integrity controls (identity, accuracy, audit trails, ethics) wrapped in modular, jurisdiction-specific regulatory layers that evolve independently as countries reform financing.',
        strategicConsiderations: [
          'Assess health-financing trajectory and digital maturity when expanding into new regions.',
          'Never deploy AI or claim-edit rules trained on one country’s regulations into another jurisdiction.',
          'Establish local subject-matter verification partners before operationalizing cross-border workflows.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-160-1',
        title: 'Universal Principles vs. US-Specific Frameworks',
        blocks: [
          {
            type: 'paragraph',
            text: 'Much of the English-language medical billing literature focuses on the United States. While US concepts teach strong operational rigor, assuming they apply in the UK, Canada, Australia, Pakistan, or the GCC produces immediate compliance and communication mistakes.',
          },
          { type: 'diagram', diagramId: 'diag-160-intl-admin' },
          { type: 'comparison-table', tableId: 'tbl-160-us-vs-global' },
          {
            type: 'warning-compliance',
            title: 'Jurisdiction Boundary Rule',
            body: 'Country-specific lessons in Domain md-35 provide high-level educational overviews only. Always verify current statutes, code sets, forms, and payer manuals directly through each jurisdiction’s official authority before operational use.',
            jurisdictionNote: 'International Comparison — US rules do NOT apply globally.',
          },
        ],
      },
      {
        id: 'sec-160-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Clinical care goals are shared globally; health financing and billing administration are jurisdiction-specific.',
              'Universal RCM habits—identity checks, truthful documentation, privacy, and reconciliation—transfer everywhere.',
              'Never assume US CPT, ICD-10-CM, HCPCS, CMS, or HIPAA rules govern non-US healthcare organizations.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-universal-health-coverage', 'term-mixed-health-financing', 'term-cross-border-billing'] },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-160-us-vs-global',
        caption: 'Universal Concepts vs. Jurisdiction-Specific Rules (Educational Overview)',
        headers: ['Dimension', 'Universal Administrative Principle', 'US-Specific Example (Do Not Universalize)'],
        rows: [
          ['Privacy', 'Protect sensitive patient information securely', 'HIPAA Privacy/Security Rules'],
          ['Coding', 'Structured clinical classification where required', 'CPT, ICD-10-CM, HCPCS Level II'],
          ['Public Programs', 'Government-financed care for eligible populations', 'CMS Medicare Part A/B & Medicaid'],
          ['Claim Formats', 'Standardized billing/activity reporting per local payer', 'CMS-1500, UB-04, X12 837'],
          ['Financial Care', 'Clear cost transparency & honest receipts', 'US No Surprises / Good Faith Estimate rules'],
        ],
        footnote: 'Educational comparison only; non-US countries maintain independent laws and administrative standards.',
      },
    ],
    diagrams: [
      {
        id: 'diag-160-intl-admin',
        kind: 'intl-healthcare-admin-comparison',
        title: 'International Healthcare Administration Comparison (Overview)',
        description: 'Contrasts high-level administrative features across the UK, Canada, Australia, Pakistan, and GCC/UAE without applying US rules.',
        caption: 'Educational overview — verify current local regulations and payer rules directly inside each country.',
        accessibleSummary: 'Five side-by-side cards compare UK NHS (tax-funded trusts), Canada (provincial/territorial plans), Australia (Medicare plus private insurance), Pakistan (public/private mix with high OOP), and GCC/UAE (emirate and national regulators), above a dark banner stating not to apply US CPT, ICD-10-CM, HCPCS, CMS, or HIPAA outside the United States.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-universal-health-coverage', 'term-mixed-health-financing', 'term-cross-border-billing'],
    terminologyHighlights: [
      { abbr: 'UHC', term: 'Universal Health Coverage', glossaryId: 'term-universal-health-coverage', note: 'Global goal of equitable access without financial hardship.' },
    ],
    relatedLessons: ['ule-161', 'ule-162', 'ule-163', 'ule-164', 'ule-165', 'ule-166', 'ule-167'],
    assessmentReferences: ['asmt-15-international-career-leadership'],
    flashcards: [
      { id: 'fc-160-1', front: 'Which administrative principles transfer across all countries?', back: 'Accurate identity verification, truthful documentation, privacy protection, clear receipts/records, and payment reconciliation.', category: 'Global RCM' },
      { id: 'fc-160-2', front: 'Should US CPT or HIPAA rules be applied to hospitals in the UK or Pakistan?', back: 'No—each country enforces its own laws, privacy frameworks, and clinical/billing standards.', category: 'Jurisdiction' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-160-1',
        prompt: 'A new billing coordinator trained on US claims starts supporting a clinic outside the United States. What is the first safe step?',
        options: [
          'Verify the exact country/region regulator, financing structure, privacy law, and approved local administrative workflows without assuming US rules apply',
          'Send US CMS-1500 forms and cite HIPAA automatically',
          'Invent local billing codes based on US terminology',
          'Skip local verification because billing rules are identical everywhere',
        ],
        correctIndex: 0,
        explanation: 'Every jurisdiction governs financing, privacy, coding, and billing independently.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_WHO_FIN, CIT_ACADEMY_INTL],
    jurisdiction: 'International Comparison',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Educational comparative overview; verify country-specific rules via official authorities.',
    governance: GOV_BATCH11_MD35,
  },

  // 2. ule-161
  {
    lessonId: 'ule-161',
    slug: 'public-private-mixed-healthcare-financing-models',
    title: 'Public, Private and Mixed Healthcare Financing Models',
    summary:
      'Compares general taxation, social health insurance, private commercial insurance, targeted government programs, and direct out-of-pocket patient payments—explaining how each shapes hospital administration.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-35',
      domainSlug: 'international-healthcare-billing-comparisons',
      domainTitle: 'International Healthcare Billing Systems and Comparisons',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-35-a',
      topicId: 'top-35-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Healthcare financing models describe how money is collected, pooled, and paid to providers—typically blending public taxation, social health insurance, private insurance, and direct out-of-pocket payments.',
    learningObjectives: [
      'Distinguish public tax-funded, social health insurance, private insurance, and direct out-of-pocket financing.',
      'Explain why most countries operate mixed financing arrangements rather than pure single-model systems.',
      'Connect each financing model to the administrative records and payment workflows providers maintain.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to International Healthcare Systems (ule-160).',
    whatComesNext: 'Continue to United Kingdom Healthcare System — NHS Structure and Relevant Administrative Workflows (ule-162).',
    prerequisites: ['ule-160'],
    previousLessonId: 'ule-160',
    nextLessonId: 'ule-162',
    explanations: {
      simple: {
        heading: 'Four Main Ways Healthcare Bills Get Paid',
        body: 'Worldwide, medical care is paid through general taxes, paycheck health funds, private insurance policies, or cash directly from patients. Most countries mix more than one of these.',
        analogy: 'Like paying for roads through taxes, tolls, or private parking fees—each method needs a different system to collect money fairly.',
      },
      beginner: {
        heading: 'Matching Funding Model to Daily Administration',
        body: 'Tax-funded care relies on budgets and entitlement checks. Social insurance tracks fund membership. Private insurance relies on policies, benefits, and claims. Out-of-pocket care relies on clear upfront pricing and receipts.',
        keyPoints: [
          'Tax-funded (Beveridge-style): pooled through government budgets.',
          'Social Health Insurance (Bismarck-style): pooled through mandatory payroll contributions.',
          'Private commercial insurance: voluntary or employer-linked risk pools.',
          'Out-of-pocket (OOP): direct patient payment at point of service.',
        ],
      },
      intermediate: {
        heading: 'How Purchasing Methods Differ From Revenue Collection',
        body: 'Even after funds are collected, payers reimburse providers through global budgets, capitation (per person per period), case-based payments, per-diem rates, or fee-for-service. The purchasing mechanism dictates coding and claim complexity.',
        keyPoints: [
          'Global budgets simplify transaction-level billing but require strong capacity/cost reporting.',
          'Case-based funding relies on accurate diagnosis and procedure classification.',
          'Fee-for-service generates the highest volume of itemized line-item billing review.',
        ],
      },
      professional: {
        heading: 'Managing Multi-Stream Revenue in Mixed Hospitals',
        body: 'Many hospitals worldwide treat tax-funded, socially insured, privately insured, charitable, and self-pay patients inside the same building—requiring clean payer-stream tagging at intake to prevent misrouting and billing disputes.',
        operationalFocus: [
          'Separate entitlement/benefit verification checklists by funding stream.',
          'Maintain transparent self-pay fee schedules and documented receipt workflows.',
          'Reconcile government grant/budget settlements separately from insurer claim remittances.',
        ],
      },
      expert: {
        heading: 'Financial Protection & System Reform Trade-Offs',
        body: 'Policy leaders balance breadth (who is covered), depth (how much cost is shared), and height (which services are covered). Heavy reliance on OOP increases catastrophic expenditure risk, while fragmented pools raise administrative overhead.',
        strategicConsiderations: [
          'Evaluate administrative cost burden alongside access and equity goals.',
          'Prepare hospital IT systems to adapt when public-private purchasing blends shift.',
          'Never compare two countries’ spending or denial rates without adjusting for financing architecture.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-161-1',
        title: 'Comparing Major Financing Archetypes',
        blocks: [
          { type: 'diagram', diagramId: 'diag-161-financing' },
          { type: 'diagram', diagramId: 'diag-161-pub-priv' },
          { type: 'comparison-table', tableId: 'tbl-161-models' },
        ],
      },
      {
        id: 'sec-161-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Most national systems combine public, private, charitable, and direct patient payments.',
              'Purchasing mechanisms (budgets, capitation, case payment, fee-for-service) determine day-to-day billing tasks.',
              'Clear funding-stream identification at patient intake prevents downstream misbilling.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-beveridge-model', 'term-social-health-insurance', 'term-out-of-pocket-payment', 'term-mixed-health-financing'] },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-161-models',
        caption: 'Conceptual Comparison of Healthcare Financing Models',
        headers: ['Model', 'Primary Funding Source', 'Typical Pooling Body', 'Administrative Emphasis'],
        rows: [
          ['Tax-Funded (Public)', 'General government taxes', 'National/regional health ministry', 'Budgets, commissioning & entitlement checks'],
          ['Social Health Insurance', 'Mandatory payroll/earmarked fees', 'Statutory sickness/health funds', 'Member status, schedules & referral rules'],
          ['Private Commercial', 'Employer/individual premiums', 'Licensed private insurers', 'Policy benefits, auth, claims & denials'],
          ['Direct Out-of-Pocket', 'Patient/household funds', 'None (point-of-service payment)', 'Transparent estimates, receipts & counseling'],
        ],
        footnote: 'Pure models rarely exist in isolation; verify exact arrangements in each country.',
      },
    ],
    diagrams: [
      {
        id: 'diag-161-financing',
        kind: 'intl-healthcare-financing-comparison',
        title: 'International Healthcare Financing Models',
        description: 'Compares tax-funded, social health insurance, mixed public/private, and multi-payer/direct financing archetypes.',
        caption: 'Conceptual framework showing how financing designs vary internationally.',
        accessibleSummary: 'Four side-by-side cards present Tax-Funded (Public), Social Health Insurance, Mixed Public & Private, and Direct/Multi-Payer financing models with short descriptions and high-level examples.',
      },
      {
        id: 'diag-161-pub-priv',
        kind: 'public-vs-private-financing',
        title: 'Public vs. Private Healthcare Financing Flows',
        description: 'Illustrates how public taxes/contributions and private premiums/OOP flow through pooling/purchasing bodies to care providers.',
        caption: 'Educational flow diagram—actual purchasing rules differ by jurisdiction.',
        accessibleSummary: 'Two input boxes—Public Funding Sources (taxes, social contributions) and Private & Direct Sources (commercial plans, patient OOP)—connect to a central Pooling & Purchasing box (Health Authority / Payer), flowing onward to Care Providers paid via global budgets, capitation, case payment, or fee-for-service.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-beveridge-model', 'term-social-health-insurance', 'term-out-of-pocket-payment', 'term-mixed-health-financing'],
    terminologyHighlights: [
      { abbr: 'SHI', term: 'Social Health Insurance', glossaryId: 'term-social-health-insurance', note: 'Mandatory payroll-pooled statutory coverage.' },
      { abbr: 'OOP', term: 'Out-of-Pocket Payment', glossaryId: 'term-out-of-pocket-payment', note: 'Direct patient payment at point of service.' },
    ],
    relatedLessons: ['ule-160', 'ule-162', 'ule-163', 'ule-164', 'ule-165', 'ule-166'],
    assessmentReferences: ['asmt-15-international-career-leadership'],
    flashcards: [
      { id: 'fc-161-1', front: 'What separates tax-funded public healthcare from social health insurance?', back: 'Tax-funded systems draw mainly from general government taxation; social health insurance pools earmarked payroll contributions through statutory funds.', category: 'Financing' },
      { id: 'fc-161-2', front: 'What is out-of-pocket (OOP) healthcare payment?', back: 'Direct payment from a patient or household to a provider at the point of service outside prepaid insurance pools.', category: 'Financing' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-161-1',
        prompt: 'Why is a single universal billing checklist unsuitable across global financing models?',
        options: [
          'Because tax-funded budgets, statutory funds, commercial insurers, and OOP payments rely on fundamentally different documentation, purchasing, and payment workflows',
          'Because hospitals worldwide never keep financial records',
          'Because every country uses identical US commercial insurance claims',
          'Because patients never pay out-of-pocket anywhere',
        ],
        correctIndex: 0,
        explanation: 'Financing and purchasing designs directly shape administrative records, claim formats, and reconciliation workflows.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_WHO_FIN, CIT_ACADEMY_INTL],
    jurisdiction: 'International Comparison',
    payerApplicability: ['Public Programs', 'Private Payers', 'Self-Pay'],
    unverifiedSampleNotice: 'Conceptual global health financing overview; verify exact national rules via official sources.',
    governance: GOV_BATCH11_MD35,
  },

  // 3. ule-162
  {
    lessonId: 'ule-162',
    slug: 'uk-healthcare-system-nhs-administrative-workflows',
    title: 'United Kingdom Healthcare System — NHS Structure and Relevant Administrative Workflows',
    summary:
      'Educational overview of the UK National Health Service (NHS), devolved nation variation, NHS Trusts, commissioning concepts, parallel private care, and how NHS administration differs from US billing.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-35',
      domainSlug: 'international-healthcare-billing-comparisons',
      domainTitle: 'International Healthcare Billing Systems and Comparisons',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-35-a',
      topicId: 'top-35-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'The UK National Health Service (NHS) is a predominantly tax-funded public healthcare system whose commissioning, trust-level reporting, and devolved-nation structures operate very differently from US commercial medical billing.',
    learningObjectives: [
      'Summarize the tax-funded structure of the UK NHS and note differences across England, Scotland, Wales, and Northern Ireland.',
      'Explain the administrative role of NHS Trusts, clinical activity reporting, and parallel private insurance/self-pay care.',
      'Distinguish UK NHS administration cleanly from US CMS, CPT, HCPCS, and HIPAA workflows.',
    ],
    whatYouShouldStudyFirst: 'Review Public, Private and Mixed Healthcare Financing Models (ule-161).',
    whatComesNext: 'Continue to Canadian Healthcare System — Provincial and Territorial Responsibilities (ule-163).',
    prerequisites: ['ule-161'],
    previousLessonId: 'ule-161',
    nextLessonId: 'ule-163',
    explanations: {
      simple: {
        heading: 'Public Care Funded Mainly Through UK Taxes',
        body: 'In the United Kingdom, the NHS provides most hospital and family-doctor care paid mainly through taxes instead of sending individual insurance claims to lots of private companies. People can also choose private clinics or private insurance separately.',
        analogy: 'Like a public library network funded by taxes, with optional private bookstores operating alongside it.',
      },
      beginner: {
        heading: 'Core UK Administrative Differences',
        body: 'Most NHS services are managed through public bodies (such as NHS Trusts and regional commissioning organizations in England) rather than individual fee-for-service claim forms. Scotland, Wales, and Northern Ireland run their own devolved NHS structures.',
        keyPoints: [
          'Tax-funded public core; private healthcare operates in parallel.',
          'Devolved administrations differ operationally—never assume England rules cover the entire UK.',
          'Educational overview only: verify active NHS England or devolved-nation guidance before operational work.',
        ],
      },
      intermediate: {
        heading: 'Activity Reporting, Private Pay & Visitor Rules',
        body: 'Within the NHS, hospital administration centers on accurate clinical coding for national activity/costing, contract monitoring, referral management, and verifying overseas-visitor charging rules where applicable—while UK private hospitals use separate commercial insurer workflows.',
        keyPoints: [
          'NHS clinical activity feeds commissioning and funding allocations rather than US 837 claims.',
          'UK private medical insurers (PMIs) operate separate pre-authorization and invoicing processes.',
          'UK data protection laws govern patient privacy—not US HIPAA.',
        ],
      },
      professional: {
        heading: 'Avoiding Cross-Jurisdiction Confusion',
        body: 'Global teams supporting both UK and US clients must maintain completely separate SOPs, terminology glossaries, coding references, and privacy escalation rules. Never import US modifiers, CMS-1500 templates, or HIPAA breach clocks into UK work.',
        operationalFocus: [
          'Confirm whether an engagement serves NHS public trusts, devolved nations, or private UK clinics.',
          'Verify active UK privacy, data-residency, and clinical classification requirements directly from official UK bodies.',
          'Separate private UK insurer invoice handling from public NHS commissioning administration.',
        ],
      },
      expert: {
        heading: 'System Integration & Public Commissioning Evolution',
        body: 'UK health administration continues emphasizing integrated local commissioning, digital records, and value-oriented care pathways across regional systems. Leaders evaluate vendor tools against UK interoperability, procurement, and data-governance requirements.',
        strategicConsiderations: [
          'Do not assume US-built automated claim scrubbers provide fit inside public NHS funding contracts.',
          'Recognize devolved policy divergence when advising multi-nation UK healthcare providers.',
          'Confirm active official NHS and statutory regulator publications prior to designing operational workflows.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-162-1',
        title: 'UK NHS Overview vs. US Billing Assumptions',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-162-uk' },
          {
            type: 'warning-compliance',
            title: 'Educational Overview — Verification Required',
            body: 'This lesson presents a high-level educational overview of UK NHS administration. No UK-specific tariff rates, coding editions, or statutory visitor-charging rules are reproduced here. Verify active details directly via NHS England and devolved-nation authorities.',
            jurisdictionNote: 'United Kingdom (Educational Overview — Not US Rules).',
          },
        ],
      },
      {
        id: 'sec-162-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'The UK NHS is primarily tax-funded and organized via public bodies such as NHS Trusts, with parallel private care.',
              'England, Scotland, Wales, and Northern Ireland maintain distinct devolved NHS arrangements.',
              'US CMS-1500, CPT, HCPCS, and HIPAA rules do NOT apply in the United Kingdom.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-nhs-trust', 'term-beveridge-model', 'term-universal-health-coverage'] },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-162-uk',
        caption: 'UK NHS Administrative Overview vs. US Commercial Billing (Conceptual)',
        headers: ['Feature', 'United Kingdom (NHS Public Care)', 'United States (Multi-Payer Context)'],
        rows: [
          ['Primary Funding', 'General taxation', 'Employer/private plans, CMS Medicare, Medicaid, OOP'],
          ['Public Delivery Entities', 'NHS Trusts / devolved public boards', 'Independent, non-profit, for-profit & public providers'],
          ['Billing Mechanism', 'Commissioning & activity reporting (plus PMI separately)', 'Per-encounter claims (CMS-1500, UB-04, X12 837)'],
          ['Privacy Framework', 'UK data-protection law (verify official guidance)', 'HIPAA (US federal covered entities/BAs)'],
        ],
        footnote: 'Educational overview only — verify official UK NHS and UK privacy authorities.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-nhs-trust', 'term-beveridge-model', 'term-universal-health-coverage'],
    terminologyHighlights: [
      { abbr: 'NHS', term: 'NHS Trust', glossaryId: 'term-nhs-trust', note: 'Public UK organization delivering hospital/community NHS care.' },
    ],
    relatedLessons: ['ule-160', 'ule-161', 'ule-163'],
    assessmentReferences: ['asmt-15-international-career-leadership'],
    flashcards: [
      { id: 'fc-162-1', front: 'Does one identical NHS structure cover all four nations of the UK?', back: 'No—England, Scotland, Wales, and Northern Ireland manage devolved health systems with distinct structures.', category: 'UK NHS' },
      { id: 'fc-162-2', front: 'Does private healthcare exist alongside the UK NHS?', back: 'Yes—patients may separately use private clinics, self-pay care, or private medical insurance (PMI).', category: 'UK NHS' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-162-1',
        prompt: 'Which statement accurately describes UK NHS healthcare administration?',
        options: [
          'It is primarily tax-funded with devolved-nation differences and operates separately from US CMS-1500 and HIPAA rules',
          'All NHS hospitals submit US CMS-1500 claims to US Medicare',
          'NHS Trusts operate under one single global rulebook shared with the United States',
          'HIPAA regulates every UK clinic automatically',
        ],
        correctIndex: 0,
        explanation: 'The UK NHS uses tax-funded public delivery and UK legal frameworks, completely separate from US billing statutes.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_UK_NHS, CIT_ACADEMY_INTL],
    jurisdiction: 'United Kingdom (Educational Overview — Verification Required)',
    payerApplicability: ['UK Public System', 'UK Private Medical Insurance'],
    unverifiedSampleNotice: 'Educational overview requiring verification against official NHS England and devolved-nation portals.',
    governance: GOV_BATCH11_MD35,
  },

  // 4. ule-163
  {
    lessonId: 'ule-163',
    slug: 'canadian-healthcare-system-provincial-territorial',
    title: 'Canadian Healthcare System — Provincial and Territorial Responsibilities',
    summary:
      'Educational overview explaining how Canada’s publicly funded healthcare is administered separately by each province and territory, alongside supplemental private insurance for non-core benefits.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-35',
      domainSlug: 'international-healthcare-billing-comparisons',
      domainTitle: 'International Healthcare Billing Systems and Comparisons',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-35-a',
      topicId: 'top-35-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Canada’s publicly funded health system consists of decentralized provincial and territorial health insurance plans guided by broad national principles, supplemented by private plans and direct payment for certain services outside core coverage.',
    learningObjectives: [
      'Explain why Canadian healthcare administration varies across provinces and territories.',
      'Distinguish publicly funded core hospital/physician services from services often covered by private supplemental insurance or OOP.',
      'Avoid assuming US billing codes, commercial primary-payer logic, or federal HIPAA rules apply in Canada.',
    ],
    whatYouShouldStudyFirst: 'Review UK Healthcare System — NHS Structure (ule-162).',
    whatComesNext: 'Continue to Australian Healthcare System — Medicare and Private Healthcare (ule-164).',
    prerequisites: ['ule-161'],
    previousLessonId: 'ule-162',
    nextLessonId: 'ule-164',
    explanations: {
      simple: {
        heading: 'One Country, Many Provincial Health Plans',
        body: 'In Canada, each province and territory runs its own public health plan for core hospital and doctor care. Extra benefits like prescription drugs outside hospitals, dental, or vision often use private insurance or personal payment.',
        analogy: 'Like a national highway standard where each province manages its own road signs and licenses.',
      },
      beginner: {
        heading: 'Core vs. Supplemental Coverage in Canada',
        body: 'Core medically necessary hospital and physician care is generally financed publicly by the resident’s province or territory. Supplemental benefits vary by region, age, employer coverage, and targeted public programs.',
        keyPoints: [
          'Verify the specific province or territory—fee schedules and portals differ.',
          'Out-of-province care and non-residents follow distinct administrative rules.',
          'Do not confuse Canadian provincial plans with US Medicaid or US commercial plans.',
        ],
      },
      intermediate: {
        heading: 'Administrative Differences Across Jurisdictions',
        body: 'Physicians commonly submit electronic claims to their provincial/territorial plan under regional schedules, while hospitals receive global or activity-linked public funding. Supplemental benefits involve separate private insurer coordination.',
        keyPoints: [
          'Registration verifies provincial health card validity and residency status.',
          'Private supplemental insurers cover eligible non-core benefits (e.g., dental, optical, some drugs).',
          'Educational overview only—never invent provincial billing codes or fee amounts.',
        ],
      },
      professional: {
        heading: 'Multi-Province Governance & Privacy Awareness',
        body: 'Organizations operating across multiple Canadian provinces must manage distinct billing portals, rejection rules, and federal/provincial privacy laws—never defaulting to US HIPAA notices or US CPT manuals.',
        operationalFocus: [
          'Segregate billing rulebooks by province/territory.',
          'Verify active provincial ministry guidance before updating claim workflows.',
          'Keep supplemental private coordination cleanly separated from public core billing.',
        ],
      },
      expert: {
        heading: 'Inter-Provincial Coordination & System Modernization',
        body: 'Executive leaders serving cross-provincial networks balance decentralized regulatory compliance, digital interoperability initiatives, and sustainable public-private benefit boundaries.',
        strategicConsiderations: [
          'Plan software rollouts around province-specific claims interfaces and privacy mandates.',
          'Verify current reciprocal billing rules directly from official provincial health authorities.',
          'Monitor policy changes around supplemental services such as pharmacare or virtual care locally.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-163-1',
        title: 'Provincial Responsibilities & Supplemental Coverage',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-163-canada' },
          {
            type: 'warning-compliance',
            title: 'Educational Overview — Verify Province/Territory Directly',
            body: 'This overview avoids inventing Canadian provincial fee codes, billing numbers, or statutory deadlines. Confirm active rules directly with Health Canada and the applicable provincial or territorial ministry of health.',
            jurisdictionNote: 'Canada (Educational Overview — Decentralized Jurisdictions).',
          },
        ],
      },
      {
        id: 'sec-163-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Canada administers core public coverage at the provincial and territorial level—not through one single national claim form.',
              'Private supplemental plans and direct payments play important roles for non-core benefits depending on province.',
              'Always verify provincial health authorities and Canadian privacy laws rather than applying US rules.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-provincial-health-plan', 'term-mixed-health-financing'] },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-163-canada',
        caption: 'High-Level Canadian Coverage Layers (Educational Overview)',
        headers: ['Coverage Layer', 'Typical Administrator', 'Administrative Note'],
        rows: [
          ['Core Hospital & Physician Care', 'Provincial/Territorial health plan', 'Rules, portals & fee schedules vary by province/territory'],
          ['Supplemental Benefits (varies)', 'Employer/private insurers or targeted public programs', 'Separate benefit checks & invoicing/claims workflows'],
          ['Non-Resident / Visitor Care', 'Travel/private insurer or patient direct payment', 'Verify coverage & itemized receipt documentation'],
        ],
        footnote: 'Educational overview only — verify current rules with official Canadian authorities.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-provincial-health-plan', 'term-mixed-health-financing'],
    terminologyHighlights: [
      { abbr: 'P/T Plan', term: 'Provincial & Territorial Health Plan', glossaryId: 'term-provincial-health-plan', note: 'Decentralized public plans across Canada.' },
    ],
    relatedLessons: ['ule-161', 'ule-162', 'ule-164'],
    assessmentReferences: ['asmt-15-international-career-leadership'],
    flashcards: [
      { id: 'fc-163-1', front: 'Who administers core public health plans in Canada?', back: 'Individual Canadian provinces and territories under broad national principles.', category: 'Canada' },
      { id: 'fc-163-2', front: 'Do private insurance plans still exist in Canada?', back: 'Yes—typically as supplemental coverage for services outside core provincial public plans (depending on region/employer).', category: 'Canada' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-163-1',
        prompt: 'Why must a billing specialist confirm the specific Canadian province or territory before reviewing a rule?',
        options: [
          'Because each province and territory administers its own public health plan, portal, and regional schedule',
          'Because Canada uses the US CMS-1500 nationwide',
          'Because Canada has zero public health coverage',
          'Because US states process Canadian hospital claims',
        ],
        correctIndex: 0,
        explanation: 'Canada’s publicly funded system is decentralized across provinces and territories.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CANADA_HC, CIT_ACADEMY_INTL],
    jurisdiction: 'Canada (Educational Overview — Verification Required)',
    payerApplicability: ['Canada Public Plans', 'Supplemental Private Insurers'],
    unverifiedSampleNotice: 'Educational overview requiring verification against official Health Canada and provincial/territorial ministries.',
    governance: GOV_BATCH11_MD35,
  },

  // 5. ule-164
  {
    lessonId: 'ule-164',
    slug: 'australian-healthcare-system-medicare-and-private',
    title: 'Australian Healthcare System — Medicare and Private Healthcare',
    summary:
      'Educational overview of Australia’s universal public Medicare program, parallel private health insurance sector, public vs. private hospital workflows, and why Australian Medicare must never be confused with US Medicare.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-35',
      domainSlug: 'international-healthcare-billing-comparisons',
      domainTitle: 'International Healthcare Billing Systems and Comparisons',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-35-a',
      topicId: 'top-35-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Australia operates a mixed universal system pairing public Medicare coverage with optional private health insurance—completely distinct in eligibility, terminology, and rules from United States Medicare.',
    learningObjectives: [
      'Differentiate Australian Medicare from United States Medicare clearly.',
      'Explain how public Medicare and private health insurance interact for hospitals and outpatient services.',
      'Recognize that Australian schedules, subsidies, and privacy laws require verification from official Australian authorities.',
    ],
    whatYouShouldStudyFirst: 'Review Canadian Healthcare System (ule-163).',
    whatComesNext: 'Continue to Pakistan Healthcare System — Public, Private and Health Financing Overview (ule-165).',
    prerequisites: ['ule-161'],
    previousLessonId: 'ule-163',
    nextLessonId: 'ule-165',
    explanations: {
      simple: {
        heading: 'Same Word ("Medicare"), Completely Different Country',
        body: 'Australia calls its main public health program Medicare, and it covers eligible residents of all ages—not just older adults or certain disabilities like in the United States. Many Australians also buy private insurance for extra choices.',
        analogy: 'Like two different banks in two different countries that happen to share the same name—their accounts and rules are completely separate.',
      },
      beginner: {
        heading: 'Public Core + Optional Private Sector',
        body: 'Australian Medicare supports access to public hospitals and subsidized outpatient services for eligible people. Private health insurance can cover private hospital stays, choice of doctor, and ancillary ("extras") services such as dental or optical.',
        keyPoints: [
          'Australian Medicare ≠ US federal Medicare (CMS).',
          'Do not apply US CPT, HCPCS, or CMS-1500 forms to Australian clinics.',
          'Always verify active official Australian Department of Health / Services Australia resources.',
        ],
      },
      intermediate: {
        heading: 'Administrative Implications of Dual Public-Private Care',
        body: 'A single private hospital encounter in Australia may involve coordination across public subsidies, private health funds, and any patient out-of-pocket balance. Informed financial consent and clear cost communication are major operational priorities.',
        keyPoints: [
          'Public hospitals vs. private hospitals follow distinct revenue and reporting workflows.',
          'Private health fund rules and waiting periods differ from US commercial deductibles.',
          'Verify Australian privacy rules separately from US HIPAA.',
        ],
      },
      professional: {
        heading: 'Preventing Name-Collision Errors on Global Teams',
        body: 'Teams supporting both US and Australian clients should explicitly tag every document, ticket, and training slide with country code ("AU Medicare" vs. "US Medicare") so staff never misapply eligibility rules or claim forms.',
        operationalFocus: [
          'Enforce explicit country labels on internal SOPs and dashboards.',
          'Do not invent Australian schedule item numbers or rebate rates in training examples.',
          'Confirm current rules directly via official Australian government portals.',
        ],
      },
      expert: {
        heading: 'Balancing Public Access and Private Sustainability',
        body: 'Australian policy balances universal public safety-net access with incentives and governance surrounding private health insurance. Global executives studying mixed systems examine how informed financial consent reduces unexpected patient charges.',
        strategicConsiderations: [
          'Evaluate how patient cost transparency practices apply across both public-subsidized and private hospitals.',
          'Require verified local SMEs before configuring IT billing logic for Australian providers.',
          'Separate national subsidy updates from private fund contract negotiations.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-164-1',
        title: 'Australian Medicare vs. US Medicare (Critical Distinction)',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-164-aus' },
          {
            type: 'warning-compliance',
            title: 'Do Not Confuse Program Names',
            body: 'This lesson is an educational overview only and contains ZERO Australian item numbers, rebate rates, or statutory thresholds. Always verify active Australian requirements via official government portals.',
            jurisdictionNote: 'Australia (Educational Overview — Distinct from US Medicare).',
          },
        ],
      },
      {
        id: 'sec-164-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Australian Medicare is a universal public program distinct from US federal Medicare.',
              'Private health insurance runs alongside Medicare for private hospital care and extras.',
              'Always label workflows with explicit jurisdiction tags to prevent name-collision errors.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-medicare-australia', 'term-mixed-health-financing', 'term-out-of-pocket-payment'] },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-164-aus',
        caption: 'Australian Medicare vs. US Medicare (Conceptual Comparison)',
        headers: ['Dimension', 'Australia — Medicare', 'United States — Medicare'],
        rows: [
          ['Primary Audience', 'Universal coverage for eligible residents', 'Primarily older adults & certain qualifying groups'],
          ['Parallel Private Role', 'Optional private hospital & extras policies', 'Commercial plans, Medigap, or Medicare Advantage'],
          ['Oversight Body', 'Australian Government (verify official portals)', 'US CMS (Centers for Medicare & Medicaid Services)'],
          ['Coding / Claim Rules', 'Australian national frameworks (verify locally)', 'US CMS/CPT/HCPCS/ICD-10-CM frameworks'],
        ],
        footnote: 'Educational comparison only; verify active official publications in each country.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-medicare-australia', 'term-mixed-health-financing', 'term-out-of-pocket-payment'],
    terminologyHighlights: [
      { abbr: 'AU-Med', term: 'Medicare (Australia)', glossaryId: 'term-medicare-australia', note: 'Australia’s universal public program—NOT US Medicare.' },
    ],
    relatedLessons: ['ule-160', 'ule-161', 'ule-165'],
    assessmentReferences: ['asmt-15-international-career-leadership'],
    flashcards: [
      { id: 'fc-164-1', front: 'Is Australian Medicare the same program as US Medicare?', back: 'No—Australian Medicare is Australia’s universal public health program, completely distinct from US CMS Medicare.', category: 'Australia' },
      { id: 'fc-164-2', front: 'How can global teams avoid confusing US and Australian Medicare?', back: 'Tag every SOP, ticket, and dashboard explicitly with country labels ("AU Medicare" vs. "US Medicare").', category: 'Governance' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-164-1',
        prompt: 'A trainee applies US Medicare Part A/B rules to a clinic in Australia because both systems use the name "Medicare." What is the problem?',
        options: [
          'They are entirely separate national programs with different eligibility, financing, schedules, and privacy laws',
          'They share the exact same CMS claim forms',
          'Australia does not allow private health insurance',
          'US CPT manuals govern Australian hospitals automatically',
        ],
        correctIndex: 0,
        explanation: 'Sharing the label "Medicare" does not mean shared regulations, schedules, or oversight.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_AUS_HEALTH, CIT_ACADEMY_INTL],
    jurisdiction: 'Australia (Educational Overview — Verification Required)',
    payerApplicability: ['Australia Public & Private'],
    unverifiedSampleNotice: 'Educational overview requiring verification against official Australian Government portals.',
    governance: GOV_BATCH11_MD35,
  },

  // 6. ule-165
  {
    lessonId: 'ule-165',
    slug: 'pakistan-healthcare-system-public-private-financing',
    title: 'Pakistan Healthcare System — Public, Private and Health Financing Overview',
    summary:
      'Educational overview of Pakistan’s mixed public-private healthcare landscape, provincial governance responsibilities, direct out-of-pocket spending realities, targeted public protection programs, and the distinct role of Pakistan-based remote US RCM professionals.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-35',
      domainSlug: 'international-healthcare-billing-comparisons',
      domainTitle: 'International Healthcare Billing Systems and Comparisons',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-35-a',
      topicId: 'top-35-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Pakistan’s healthcare system combines provincially managed public facilities, a large private sector, targeted public health-protection programs, charitable trusts, and substantial direct out-of-pocket payments—distinct from Pakistan’s growing global remote RCM workforce serving US clients.',
    learningObjectives: [
      'Distinguish Pakistan’s domestic healthcare financing (public, private, targeted programs, charitable, OOP) from offshore US RCM service work.',
      'Recognize that health delivery and public programs vary across Pakistani provinces and federal territories.',
      'Avoid fabricating Pakistan-specific reimbursement rates, policy coverage caps, or local billing codes.',
    ],
    whatYouShouldStudyFirst: 'Review Public, Private and Mixed Healthcare Financing Models (ule-161).',
    whatComesNext: 'Continue to GCC and UAE Healthcare Administration — Jurisdiction-Specific Overview (ule-166).',
    prerequisites: ['ule-161'],
    previousLessonId: 'ule-164',
    nextLessonId: 'ule-166',
    explanations: {
      simple: {
        heading: 'Two Very Different Meanings of "RCM in Pakistan"',
        body: 'Inside Pakistan, care is provided by government hospitals, private clinics, charities, and special public health programs—and many families still pay cash directly. Separately, many professionals in Pakistan work remotely on US medical billing for US clinics.',
        analogy: 'Like an architect living in one city who designs buildings for clients in another country—local building rules and client building rules are completely separate.',
      },
      beginner: {
        heading: 'Domestic Healthcare Financing in Pakistan',
        body: 'Pakistan’s domestic system is decentralized primarily across provinces alongside federal coordination bodies. Patients navigate public hospitals, private hospitals/clinics, employer or private insurance panels, charitable/trust hospitals, and out-of-pocket payments.',
        keyPoints: [
          'Provincial health departments and targeted public programs differ across regions.',
          'Private facilities often handle direct OOP, corporate panels, and private insurers.',
          'Educational overview only—verify active official Pakistani government and provincial program announcements.',
        ],
      },
      intermediate: {
        heading: 'Administrative Workflows & Transparency',
        body: 'In private and panel-based Pakistani hospitals, administration focuses on clear fee estimates, patient/employer eligibility verification, package/panel approvals, itemized receipts, and transparent cash/charitable-waiver reconciliation—not US X12 837 claims.',
        keyPoints: [
          'Always separate domestic hospital billing processes from international outsourcing work.',
          'Charitable/welfare clinics require honest eligibility screening and transparent donor-fund reporting.',
          'Do not quote unverified program coverage limits or reimbursement tariffs.',
        ],
      },
      professional: {
        heading: 'Supporting Global Remote Careers Responsibly',
        body: 'Professionals in Pakistan supporting US RCM clients must follow US client privacy/security agreements, HIPAA safeguards when contractually applicable, and US documentation rules—without assuming those rules govern domestic Pakistani hospitals.',
        operationalFocus: [
          'Keep domestic hospital administration training clearly separate from US RCM client operations.',
          'Follow secure remote access, confidentiality, and zero-personal-device data policies strictly.',
          'Verify active provincial and national health regulations before advising domestic clinics.',
        ],
      },
      expert: {
        heading: 'Strengthening Local Health Financing & Digital Capacity',
        body: 'Across mixed lower-middle-income health systems, priorities include reducing financial hardship from out-of-pocket payments, strengthening public-program claim verification, modernizing hospital record accuracy, and building ethical administrative talent pipelines.',
        strategicConsiderations: [
          'Design scalable, transparent hospital billing controls suited to mixed OOP, corporate panel, and public-program care.',
          'Invest in verifiable QA, privacy ethics, and audit trails for both domestic and export-service RCM teams.',
          'Avoid importing US regulatory assumptions into domestic health-policy discussions.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-165-1',
        title: 'Domestic Pakistan Healthcare vs. Remote US RCM Work',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-165-pk' },
          {
            type: 'warning-compliance',
            title: 'Educational Overview — Verify Official National & Provincial Sources',
            body: 'No Pakistani public-program coverage amounts, insurance tariffs, or statutory rates are stated or invented here. Verify active details directly through federal and provincial health authorities.',
            jurisdictionNote: 'Pakistan (Educational Overview — Separate from US Remote RCM Services).',
          },
        ],
      },
      {
        id: 'sec-165-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Domestic Pakistani healthcare mixes provincial public facilities, private providers, corporate/insurer panels, charitable hospitals, and direct OOP payments.',
              'Remote US medical billing work performed from Pakistan follows US client rules—not domestic Pakistani hospital rules.',
              'Verify active provincial programs and hospital requirements directly from official Pakistani sources.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-mixed-health-financing', 'term-out-of-pocket-payment', 'term-remote-rcm-team'] },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-165-pk',
        caption: 'Separating Domestic Healthcare Administration vs. Export/Remote US RCM in Pakistan',
        headers: ['Context', 'Where Care Occurs', 'Primary Payer / Rules', 'Core Administrative Focus'],
        rows: [
          ['Domestic Hospital/Clinic', 'Pakistan (public, private, trust)', 'Provincial programs, corporate panels, private insurers, charity, OOP', 'Panel approvals, clear OOP receipts, program verification'],
          ['Remote/Offshore US RCM', 'United States (remote support from Pakistan)', 'US payers & US contractual client rules (e.g., HIPAA safeguards)', 'US eligibility, claims, AR follow-up, QA & secure remote work'],
        ],
        footnote: 'Educational distinction only; verify active regulations in each jurisdiction.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-mixed-health-financing', 'term-out-of-pocket-payment', 'term-remote-rcm-team'],
    terminologyHighlights: [
      { abbr: 'OOP', term: 'Out-of-Pocket Payment', glossaryId: 'term-out-of-pocket-payment', note: 'Significant funding stream in mixed domestic systems.' },
    ],
    relatedLessons: ['ule-161', 'ule-166', 'ule-174'],
    assessmentReferences: ['asmt-15-international-career-leadership'],
    flashcards: [
      { id: 'fc-165-1', front: 'Why distinguish domestic Pakistani healthcare from remote US RCM jobs in Pakistan?', back: 'Domestic hospitals follow Pakistani provincial/national financing, panels, and OOP practices; remote US RCM jobs support US clinics under US rules.', category: 'Pakistan' },
      { id: 'fc-165-2', front: 'Are provincial health structures identical across every province in Pakistan?', back: 'No—health delivery and targeted public programs involve decentralized provincial governance and must be verified locally.', category: 'Pakistan' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-165-1',
        prompt: 'What is the most accurate statement regarding healthcare administration in Pakistan?',
        options: [
          'Domestic care involves a mix of provincial public facilities, private providers, panels, charities, and OOP—separate from offshore teams supporting US clients',
          'Domestic Pakistani hospitals bill US Medicare exclusively',
          'All healthcare inside Pakistan is paid only through US commercial insurance',
          'Remote RCM workers may apply Pakistani hospital receipts as US CMS-1500 claims',
        ],
        correctIndex: 0,
        explanation: 'Domestic Pakistani healthcare financing and offshore US RCM outsourcing are distinct contexts with separate rules.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_PK_NHSRC, CIT_WHO_FIN, CIT_ACADEMY_INTL],
    jurisdiction: 'Pakistan (Educational Overview — Verification Required)',
    payerApplicability: ['Public Programs', 'Private Payers', 'Self-Pay'],
    unverifiedSampleNotice: 'Educational overview requiring verification against official federal and provincial health portals in Pakistan.',
    governance: GOV_BATCH11_MD35,
  },

  // 7. ule-166
  {
    lessonId: 'ule-166',
    slug: 'gcc-uae-healthcare-administration-overview',
    title: 'GCC and UAE Healthcare Administration — Jurisdiction-Specific Overview',
    summary:
      'High-level educational overview of Gulf Cooperation Council (GCC) and United Arab Emirates (UAE) healthcare financing and regulatory diversity—highlighting why national, emirate-level, and insurer-specific rules must always be verified locally.',
    lessonType: 'regulatory-overview',
    taxonomy: {
      domainId: 'md-35',
      domainSlug: 'international-healthcare-billing-comparisons',
      domainTitle: 'International Healthcare Billing Systems and Comparisons',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-35-a',
      topicId: 'top-35-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Healthcare administration across GCC states and the UAE operates under distinct national and emirate-level regulators, mandatory insurance frameworks, and electronic claim platforms that must be verified for each exact facility location.',
    learningObjectives: [
      'Explain why GCC countries do NOT share a single uniform billing manual or payer portal.',
      'Recognize that even within the UAE, healthcare oversight and insurance requirements can vary by emirate.',
      'Distinguish GCC/UAE digital claims and privacy frameworks cleanly from US CMS and HIPAA rules.',
    ],
    whatYouShouldStudyFirst: 'Review Pakistan Healthcare System Overview (ule-165).',
    whatComesNext: 'Continue to International Healthcare Comparisons, Cross-Border Billing and Professional Adaptability (ule-167).',
    prerequisites: ['ule-161'],
    previousLessonId: 'ule-165',
    nextLessonId: 'ule-167',
    explanations: {
      simple: {
        heading: 'Check the Exact Country and Emirate First',
        body: 'Countries across the Gulf (like the UAE and its neighbors) have modern hospitals and digital insurance systems, yet each country—and sometimes each emirate inside the UAE—has its own health regulator and rules.',
        analogy: 'Like different airports inside the same region—each has its own check-in desk, security authority, and boarding rules.',
      },
      beginner: {
        heading: 'Public Care, Mandatory Insurance & Private Delivery',
        body: 'Depending on the GCC country, emirate, and residency status, care may be financed through government facilities, employer-sponsored mandatory private insurance, expatriate/visitor coverage, or direct patient payments.',
        keyPoints: [
          'Verify the exact country and sub-national health authority overseeing the clinic or hospital.',
          'Electronic pre-authorization and claims portals differ across regulators and insurers.',
          'Educational overview only—no invented local regulatory codes, mandates, or rates are provided.',
        ],
      },
      intermediate: {
        heading: 'Operational Watch Points in GCC/UAE Revenue Cycle',
        body: 'Revenue cycle teams focus on accurate identity/residency verification, active policy checks, timely prior approvals, structured electronic claim submissions per local regulator rules, rejection remediation, and insurer reconciliation.',
        keyPoints: [
          'Do not assume one emirate’s e-claim rules apply automatically to another emirate.',
          'Review local medical-privacy and data-hosting obligations separately from US HIPAA.',
          'Cross-check active circulars directly on official health authority portals.',
        ],
      },
      professional: {
        heading: 'Configuring Multi-Jurisdiction GCC Operations',
        body: 'Hospital groups spanning multiple Gulf nations or emirates maintain separate regulator profiles for licensing, coding editions, pre-approval lists, claim submission formats, and resubmission windows.',
        operationalFocus: [
          'Tag every SOP and IT mapping rule to its exact country/emirate authority.',
          'Verify data-residency and cross-border transfer permissions before using offshore support.',
          'Audit rejection trends separately per authority and insurer.',
        ],
      },
      expert: {
        heading: 'Digital Health Maturity & Regulatory Change',
        body: 'Many GCC jurisdictions advance rapidly toward integrated health information exchanges, digital prior approvals, and value-based payment initiatives. Leaders treat regulatory agility and local compliance verification as strategic capabilities.',
        strategicConsiderations: [
          'Build modular claim-submission layers rather than hardcoding single-authority formats.',
          'Partner with verified local regulatory SMEs during new clinic launches.',
          'Never extrapolate US payer rules or unverified benchmarks to GCC markets.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-166-1',
        title: 'Jurisdiction Verification Checklist for GCC & UAE',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-166-gcc' },
          {
            type: 'warning-compliance',
            title: 'Educational Overview — Verify Exact Country / Emirate Regulator',
            body: 'No GCC or UAE-specific local claim codes, statutory fines, submission windows, or insurance mandates are reproduced or invented here. Verify all requirements directly with the active national or emirate health authority.',
            jurisdictionNote: 'GCC / UAE (Educational Overview — Multi-Authority Region).',
          },
        ],
      },
      {
        id: 'sec-166-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Each GCC state—and different emirates within the UAE—can enforce distinct regulators, portals, and insurance rules.',
              'Verify local privacy, data-residency, and electronic claim specifications directly before operational work.',
              'US CMS, CPT, HCPCS, and HIPAA rules do NOT govern GCC healthcare entities.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-gcc-health-regulation', 'term-mixed-health-financing', 'term-cross-border-billing'] },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-166-gcc',
        caption: 'Checklist Before Starting GCC / UAE Administrative Work (Conceptual)',
        headers: ['Check Area', 'What Must Be Verified Locally', 'Common Mistake to Avoid'],
        rows: [
          ['Regulator', 'Exact national or emirate health authority', 'Assuming one rulebook covers all GCC/UAE'],
          ['Coverage Basis', 'Citizen, resident, employer-mandated, or visitor policy', 'Mixing residency entitlement rules'],
          ['E-Claim Standards', 'Authorized local portal, coding version & auth rules', 'Applying US CMS-1500/X12 assumptions'],
          ['Privacy & Hosting', 'Local health-data privacy & residency rules', 'Assuming US HIPAA applies automatically'],
        ],
        footnote: 'Educational checklist only; verify active requirements on official regional portals.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-gcc-health-regulation', 'term-mixed-health-financing', 'term-cross-border-billing'],
    terminologyHighlights: [
      { abbr: 'GCC', term: 'GCC Health Authority Regulation', glossaryId: 'term-gcc-health-regulation', note: 'Country- and emirate-specific Gulf regulatory oversight.' },
    ],
    relatedLessons: ['ule-160', 'ule-161', 'ule-165', 'ule-167'],
    assessmentReferences: ['asmt-15-international-career-leadership'],
    flashcards: [
      { id: 'fc-166-1', front: 'Do all GCC countries—and all emirates in the UAE—share one single billing portal?', back: 'No—regulators, mandatory coverage schemes, and electronic claim requirements differ by country and emirate.', category: 'GCC/UAE' },
      { id: 'fc-166-2', front: 'Should US HIPAA data-handling rules be assumed sufficient in GCC jurisdictions?', back: 'No—local health-data privacy and hosting laws must always be verified directly.', category: 'Privacy' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-166-1',
        prompt: 'A healthcare group expanding across multiple Gulf locations wants one identical billing SOP copied from a US clinic. What is the safest guidance?',
        options: [
          'Keep universal QA/integrity principles, then verify and configure separate SOPs for each exact GCC country or emirate regulator',
          'Copy the US SOP unchanged because Gulf insurers use CMS rules',
          'Assume every emirate in the UAE shares identical insurer portals automatically',
          'Skip local privacy and data-residency checks',
        ],
        correctIndex: 0,
        explanation: 'GCC and UAE jurisdictions maintain distinct regulators, coverage mandates, portals, and data laws.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_WHO_FIN, CIT_ACADEMY_INTL],
    jurisdiction: 'GCC / UAE (Educational Overview — Verification Required)',
    payerApplicability: ['Regional Insurers', 'Public Programs'],
    unverifiedSampleNotice: 'Educational overview requiring verification against active national and emirate-level health authorities.',
    governance: GOV_BATCH11_MD35,
  },

  // 8. ule-167
  {
    lessonId: 'ule-167',
    slug: 'international-comparisons-cross-border-billing-adaptability',
    title: 'International Healthcare Comparisons, Cross-Border Billing and Professional Adaptability',
    summary:
      'Synthesizes all six comparative perspectives across UK, Canada, Australia, Pakistan, GCC/UAE, and the US—adding practical fundamentals for cross-border patient billing and cultivating adaptable global RCM expertise.',
    lessonType: 'case-study',
    taxonomy: {
      domainId: 'md-35',
      domainSlug: 'international-healthcare-billing-comparisons',
      domainTitle: 'International Healthcare Billing Systems and Comparisons',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-35-a',
      topicId: 'top-35-1',
      conceptIds: [],
    },
    difficulty: 'Advanced',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'Cross-border billing and international adaptability require combining transparent cost, currency, and guarantee-of-payment documentation with disciplined verification of whichever jurisdiction governs the patient’s care.',
    learningObjectives: [
      'Compare UK, Canada, Australia, Pakistan, GCC/UAE, and US systems side by side without conflating rules.',
      'Outline essential administrative controls for cross-border/international patient encounters (identity, GOP, currency, itemized receipts).',
      'Apply a repeatable onboarding framework whenever entering a new healthcare jurisdiction.',
    ],
    whatYouShouldStudyFirst: 'Review GCC and UAE Healthcare Administration (ule-166).',
    whatComesNext: 'Continue to Domain md-36: Medical Billing, Medical Coding and RCM Career Pathways (ule-168).',
    prerequisites: ['ule-160', 'ule-161'],
    previousLessonId: 'ule-166',
    nextLessonId: 'ule-168',
    explanations: {
      simple: {
        heading: 'Caring for Travelers and Working Across Borders Safely',
        body: 'When a patient visits a hospital in another country, staff need clear paperwork: who they are, written proof if travel insurance will pay, which currency the bill uses, and an itemized receipt they can keep.',
        analogy: 'Like international shipping—clear customs labels, right currency, and verified paperwork prevent delays at every border.',
      },
      beginner: {
        heading: 'Four Basics of Cross-Border Billing',
        body: 'Always verify (1) identity and travel/home coverage details, (2) written guarantee of payment (GOP) from international assistance companies when applicable, (3) currency and fee estimates before non-emergency care, and (4) clear itemized final invoices/receipts.',
        keyPoints: [
          'Emergency stabilization always comes before financial paperwork.',
          'Never promise a foreign insurer will reimburse a patient without written confirmation.',
          'Separate local privacy obligations from the patient’s home-country laws.',
        ],
      },
      intermediate: {
        heading: 'Side-by-Side System Comparison Discipline',
        body: 'Global professionals stay effective by maintaining clean mental buckets: tax-funded commissioning (UK), decentralized provincial plans (Canada), dual public/private universal (Australia), mixed public/private/high-OOP (Pakistan), multi-authority regional mandates (GCC/UAE), and multi-payer claims-heavy (US).',
        keyPoints: [
          'Adaptability means knowing *what questions to ask* in a new system—not memorizing unverified rates.',
          'Confirm exchange-rate policies, bank transfer fees, and translation needs upfront.',
          'Keep clinical documentation complete so patients can submit reimbursement claims safely at home.',
        ],
      },
      professional: {
        heading: 'Onboarding Into an Unfamiliar Healthcare Market',
        body: 'Use a 5-step intake checklist for any new country: (1) Regulator & laws, (2) Financing mix, (3) Provider payment mechanism, (4) Authorized coding/claim standards, and (5) Privacy, retention & data-transfer rules—verified by official sources.',
        operationalFocus: [
          'Document written GOP terms, validity dates, exclusions, and escalation contacts before elective admissions.',
          'Reconcile foreign wire/settlement receipts accounting explicitly for currency variance and fees.',
          'Maintain strict separation of client SOP libraries by jurisdiction.',
        ],
      },
      expert: {
        heading: 'Designing Portable, Jurisdiction-Aware Global Teams',
        body: 'Mature international RCM organizations train core transferable competencies—accuracy, QA auditing, communication, analytics, and ethics—once, then layer verified local regulatory modules on top so teams adapt safely as clients expand globally.',
        strategicConsiderations: [
          'Never deploy automated rules or analytics benchmarks across countries without normalizing definitions.',
          'Document cross-border tax, legal, and medical-privacy reviews with qualified local advisors.',
          'Treat professional humility ("verify first, never guess") as a hallmark of global leadership.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-167-1',
        title: 'Master Six-System Educational Comparison',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-167-matrix' },
          { type: 'worked-example', exampleId: 'ex-167-gop' },
        ],
      },
      {
        id: 'sec-167-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Every healthcare system reflects distinct public, private, and regulatory choices—avoid oversimplified comparisons.',
              'Cross-border billing relies on written guarantees of payment, clear currency/estimates, itemized documentation, and local privacy compliance.',
              'Professional adaptability means transferring strong RCM habits while verifying every country-specific rule from official sources.',
            ],
          },
          { type: 'glossary-ref', termIds: ['term-cross-border-billing', 'term-gcc-health-regulation', 'term-universal-health-coverage'] },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-167-gop',
        title: 'Fictional Cross-Border Elective Encounter',
        scenarioLabel: 'Illustrative International Case (Fictional)',
        context: 'A traveling resident requests a scheduled outpatient imaging procedure at fictional Harbor View Clinic outside their home country using an international assistance policy.',
        steps: [
          { label: 'Step 1 — Verify Identity & Policy', detail: 'Confirm passport/ID, active international policy details, and local privacy consent under the clinic’s country law.' },
          { label: 'Step 2 — Estimate & Currency', detail: 'Provide a written transparent cost estimate in the local billing currency, noting possible physician vs. facility charges.' },
          { label: 'Step 3 — Written Guarantee of Payment', detail: 'Obtain a written GOP from the insurer confirming covered scope, validity window, and direct-billing instructions—never rely on verbal assurances alone.' },
          { label: 'Step 4 — Itemized Documentation', detail: 'Deliver finalized signed reports and clear itemized invoices so both insurer settlement and any patient reimbursement follow cleanly.' },
        ],
        outcome: 'Transparent expectations, verified direct-billing terms, and zero cross-border surprise billing.',
        educationalNote: 'Fictional scenario illustrating general administrative controls only; actual cross-border rules depend on both countries and policy terms.',
      },
    ],
    tables: [
      {
        id: 'tbl-167-matrix',
        caption: 'High-Level Six-System Comparative Summary (Educational Overview — Verify Locally)',
        headers: ['Jurisdiction', 'Primary Financing Mix', 'Sub-National Variation', 'Key Caution'],
        rows: [
          ['United Kingdom', 'Tax-funded NHS + parallel private', 'England, Scotland, Wales, NI', 'Do not apply US CMS-1500 or HIPAA'],
          ['Canada', 'Public core + supplemental private', 'Provinces & territories differ', 'Verify provincial/territorial plan'],
          ['Australia', 'Public Medicare + private funds', 'National + state public hospitals', 'Distinct from US CMS Medicare'],
          ['Pakistan', 'Public, private, panels, charity, OOP', 'Provinces differ operationally', 'Separate domestic vs. remote US RCM'],
          ['GCC / UAE', 'Public, mandatory/private plans, OOP', 'Countries & emirates differ', 'Verify exact local authority portal'],
          ['United States', 'Commercial, CMS Medicare/Medicaid, OOP', 'Federal + state rules (e.g. Medicaid)', 'Do not generalize US rules globally'],
        ],
        footnote: 'Educational comparison only — verify active laws, schedules, and privacy rules via official authorities.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-cross-border-billing', 'term-gcc-health-regulation', 'term-universal-health-coverage'],
    terminologyHighlights: [
      { abbr: 'X-Border', term: 'Cross-Border Healthcare Billing', glossaryId: 'term-cross-border-billing', note: 'Administrative care coordination outside a patient’s home jurisdiction.' },
    ],
    relatedLessons: ['ule-160', 'ule-162', 'ule-163', 'ule-164', 'ule-165', 'ule-166', 'ule-168'],
    assessmentReferences: ['asmt-15-international-career-leadership'],
    flashcards: [
      { id: 'fc-167-1', front: 'What is a written Guarantee of Payment (GOP) in cross-border billing?', back: 'Written insurer confirmation specifying what services are covered, limits/validity dates, and how payment will be settled before elective care.', category: 'Cross-Border' },
      { id: 'fc-167-2', front: 'What always comes before financial verification in an international emergency?', back: 'Immediate clinical stabilization and patient safety according to local law.', category: 'Ethics' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-167-1',
        prompt: 'Which combination best supports ethical, accurate cross-border billing for scheduled non-emergency care?',
        options: [
          'Transparent local-currency estimates, written insurer Guarantee of Payment (when direct-billed), itemized receipts, and local privacy compliance',
          'Verbal guesses about foreign coverage with zero documentation',
          'Applying US commercial claim forms automatically to every foreign hospital',
          'Withholding receipts so patients cannot submit home reimbursement claims',
        ],
        correctIndex: 0,
        explanation: 'Clear estimates, written payment confirmations, itemized records, and local privacy compliance protect patients and providers alike.',
        difficulty: 'Advanced',
      },
    ],
    downloadableResources: [],
    citations: [CIT_WHO_FIN, CIT_ACADEMY_INTL],
    jurisdiction: 'International Comparison',
    payerApplicability: ['International Insurers', 'Public Programs', 'Private Payers', 'Self-Pay'],
    unverifiedSampleNotice: 'Educational synthesis only; verify active country-specific regulations and cross-border legal requirements directly.',
    governance: GOV_BATCH11_MD35,
  },
];
