import type { InternationalFramework } from '../../types/taxonomy';

/**
 * Separate regional healthcare financing & billing frameworks.
 * US regulations (HIPAA, CMS-1500, Medicare, Medicaid, ICD-10-CM) are strictly
 * confined to the United States entry and never applied internationally.
 */
export const INTERNATIONAL_FRAMEWORKS: InternationalFramework[] = [
  {
    id: 'intl-us',
    region: 'United States (Core Curriculum)',
    systemModel: 'Multi-payer hybrid: employer/commercial insurance, Medicare, Medicaid, and self-pay.',
    primaryStandards: ['CMS-1500 / UB-04', 'EDI X12 (837/835/270/271)', 'ICD-10-CM / CPT / HCPCS', 'HIPAA'],
    distinctiveFeatures: [
      'Claim-level adjudication with EOB/ERA remittance codes (CARC/RARC).',
      'Complex pre-service eligibility, deductible/coinsurance, and prior authorization workflows.',
    ],
    usComparisonNote: 'Primary regulatory baseline for Domains 4–34 of Global RCM Academy.',
    referenceUrl: 'https://www.cms.gov/medicare/coding-billing',
    status: 'populated-sample',
  },
  {
    id: 'intl-uk',
    region: 'United Kingdom (NHS & Private)',
    systemModel: 'Tax-funded universal National Health Service (NHS) alongside optional private insurance.',
    primaryStandards: ['WHO ICD classifications', 'OPCS procedure classifications', 'HRG casemix groups'],
    distinctiveFeatures: [
      'Hospital funding relies heavily on commissioning budgets and healthcare resource groups.',
      'Separate private-practice invoicing workflows operate outside NHS statutory billing.',
    ],
    usComparisonNote: 'Do not apply US HIPAA, NPI, or CMS-1500 requirements to UK operations.',
    referenceUrl: 'https://www.who.int/health-topics/health-financing',
    status: 'structured-outline',
  },
  {
    id: 'intl-canada',
    region: 'Canada (Provincial Single-Payer)',
    systemModel: 'Publicly funded provincial and territorial insurance plans for core services.',
    primaryStandards: ['ICD-10-CA', 'CCI intervention classification', 'Provincial physician billing schedules'],
    distinctiveFeatures: [
      'Fee schedules and electronic submission portals vary by province or territory.',
      'Private supplemental plans cover ancillary benefits like dental, vision, and prescriptions.',
    ],
    usComparisonNote: 'Distinct national modifications; US ICD-10-CM and CPT do not govern Canadian public claims.',
    status: 'structured-outline',
  },
  {
    id: 'intl-eu',
    region: 'European Union (Comparative Social Insurance / Tax Systems)',
    systemModel: 'Diverse national systems blending statutory social health insurance and tax-funded care.',
    primaryStandards: ['National DRG adaptations', 'WHO ICD standards', 'GDPR data protection framework'],
    distinctiveFeatures: [
      'Privacy and cross-border health data governance follow GDPR rather than US HIPAA.',
      'Reimbursement mixes statutory sickness-fund tariffs, budgets, and private insurers.',
    ],
    usComparisonNote: 'Separate national rulebooks; verify country-specific statutory requirements.',
    status: 'placeholder',
  },
  {
    id: 'intl-australia',
    region: 'Australia (Medicare Australia & Private Funds)',
    systemModel: 'Universal public financing (Medicare Australia) paired with private hospital/extras cover.',
    primaryStandards: ['ICD-10-AM', 'ACHI interventions', 'MBS item structures'],
    distinctiveFeatures: [
      'Public benefit schedule terminology differs entirely from US Medicare Parts A–D.',
      'Mixed bulk-billing and private gap-fee invoicing models.',
    ],
    usComparisonNote: 'Same name ("Medicare") refers to a completely different national program than US Medicare.',
    status: 'placeholder',
  },
  {
    id: 'intl-gcc',
    region: 'Middle East / GCC (Mandatory Private & Public Models)',
    systemModel: 'Rapidly modernizing mandatory employer health insurance and public health networks.',
    primaryStandards: ['Regional e-claims platforms', 'National clinical coding adaptations'],
    distinctiveFeatures: [
      'Increasing adoption of electronic prior authorization and DRG inpatient reimbursement.',
      'Strict local health data residency laws alongside multilingual patient access needs.',
    ],
    usComparisonNote: 'Some authorities license international code sets while operating independent payer rules.',
    status: 'placeholder',
  },
  {
    id: 'intl-asia',
    region: 'South & Southeast Asia (Mixed Public-Private)',
    systemModel: 'Public hospital networks alongside expanding private insurance and third-party administrators (TPAs).',
    primaryStandards: ['WHO ICD standards', 'National public scheme tariffs', 'TPA cashless pre-authorization'],
    distinctiveFeatures: [
      'Cashless TPA authorization workflows and packaged procedure tariffs in private hospitals.',
      'High volume of export RCM delivery teams supporting US-based providers from offshore centers.',
    ],
    usComparisonNote: 'Offshore teams serving US clinics must follow US client rules without conflating domestic systems.',
    status: 'placeholder',
  },
];
