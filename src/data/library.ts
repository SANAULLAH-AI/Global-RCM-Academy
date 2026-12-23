import type { Resource } from '../types/models';

export const LIBRARY_RESOURCES: Resource[] = [
  {
    id: 'res-cms-coding-billing',
    slug: 'cms-coding-billing-hub',
    title: 'CMS Coding & Billing Resource Portal',
    category: 'Regulatory Guidance',
    publisher: 'Centers for Medicare & Medicaid Services (CMS)',
    jurisdiction: 'United States',
    summary:
      'Official US federal hub covering Medicare billing guidelines, claims processing manuals, provider enrollment references, and coding policy updates.',
    keyTakeaways: [
      'Primary authoritative baseline for US Medicare claims administration.',
      'Publishes quarterly updates and public-domain program manuals.',
      'Applies strictly to US federal Medicare operations—verify separate commercial and state Medicaid guidance.',
    ],
    officialUrl: 'https://www.cms.gov/medicare/coding-billing',
    publishedDate: '2025-01-15',
    lastReviewedDate: '2026-11-01',
    documentType: 'Official Portal',
    status: 'sample',
  },
  {
    id: 'res-who-icd',
    slug: 'who-icd-classifications',
    title: 'WHO International Classification of Diseases (ICD)',
    category: 'Terminology & Coding',
    publisher: 'World Health Organization (WHO)',
    jurisdiction: 'Global',
    summary:
      'Authoritative international reference for global diagnostic classification standards used in mortality, morbidity, and health statistics reporting.',
    keyTakeaways: [
      'Establishes the international foundation underlying national clinical modifications such as ICD-10-CM.',
      'Supports global interoperability and comparative health analytics across countries.',
      'Adoption timelines vary by national ministry or health authority.',
    ],
    officialUrl: 'https://www.who.int/standards/classifications/classification-of-diseases',
    publishedDate: '2024-09-01',
    lastReviewedDate: '2026-11-12',
    documentType: 'International Standard',
    status: 'sample',
  },
  {
    id: 'res-hhs-hipaa',
    slug: 'hhs-hipaa-privacy-summary',
    title: 'HHS Summary of the HIPAA Privacy Rule',
    category: 'Privacy & Compliance',
    publisher: 'U.S. Department of Health & Human Services (HHS)',
    jurisdiction: 'United States',
    summary:
      'Plain-language federal overview outlining covered entities, permitted disclosures, minimum necessary standards, and individual privacy rights.',
    keyTakeaways: [
      'Essential baseline for US administrative teams handling protected health information.',
      'Clearly defines permitted operational uses including treatment, payment, and healthcare operations.',
      'Educational summaries do not replace institutional legal counsel.',
    ],
    officialUrl: 'https://www.hhs.gov/hipaa/for-professionals/privacy/laws-regulations/index.html',
    publishedDate: '2024-06-10',
    lastReviewedDate: '2026-10-18',
    documentType: 'Regulatory Summary',
    status: 'sample',
  },
  {
    id: 'res-x12-code-lists',
    slug: 'x12-remittance-code-lists',
    title: 'X12 Official CARC & RARC Code Lists',
    category: 'Standards & Specifications',
    publisher: 'X12',
    jurisdiction: 'United States',
    summary:
      'Official repository for Claim Adjustment Reason Codes and Remittance Advice Remark Codes referenced in US electronic remittance transactions.',
    keyTakeaways: [
      'Verify active, modified, or deactivated code statuses directly against the official maintainer.',
      'Global RCM Academy links externally rather than republishing restricted proprietary code tables.',
      'Used alongside payer-specific companion guides during denial analysis.',
    ],
    officialUrl: 'https://x12.org/codes',
    publishedDate: '2025-03-01',
    lastReviewedDate: '2026-11-08',
    documentType: 'Standards Registry',
    status: 'sample',
  },
  {
    id: 'res-nppes-registry',
    slug: 'nppes-npi-registry',
    title: 'NPPES National Provider Identifier Registry',
    category: 'Regulatory Guidance',
    publisher: 'Centers for Medicare & Medicaid Services (CMS)',
    jurisdiction: 'United States',
    summary:
      'Public directory and enumeration system for Type 1 (individual) and Type 2 (organizational) National Provider Identifiers.',
    keyTakeaways: [
      'Supports provider verification during credentialing and claim setup.',
      'Maintains enumeration dates, taxonomy classifications, and practice addresses.',
      'US-specific identifier framework.',
    ],
    officialUrl: 'https://npiregistry.cms.hhs.gov/',
    publishedDate: '2024-04-20',
    lastReviewedDate: '2026-10-25',
    documentType: 'Public Registry',
    status: 'sample',
  },
  {
    id: 'res-who-financing',
    slug: 'who-health-financing-policy',
    title: 'WHO Health Financing Principles',
    category: 'International Policy',
    publisher: 'World Health Organization (WHO)',
    jurisdiction: 'Global',
    summary:
      'Comparative overview of how countries pool funds, purchase health services, and balance universal coverage with financial sustainability.',
    keyTakeaways: [
      'Helpful context for learners comparing US multi-payer RCM with tax-funded or social health insurance systems.',
      'Explains strategic purchasing concepts relevant to global healthcare administration careers.',
    ],
    officialUrl: 'https://www.who.int/health-topics/health-financing',
    publishedDate: '2024-11-01',
    lastReviewedDate: '2026-11-01',
    documentType: 'Policy Framework',
    status: 'sample',
  },
];

export function getResourceById(resourceId: string): Resource | undefined {
  return LIBRARY_RESOURCES.find((r) => r.id === resourceId || r.slug === resourceId);
}
