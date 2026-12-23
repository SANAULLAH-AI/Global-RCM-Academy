import type { CareerPathway, CareerRole, SkillCategory } from '../types/models';

export const CAREER_ROLES: CareerRole[] = [
  {
    id: 'role-patient-access',
    title: 'Patient Access / Registration Specialist',
    track: 'Front-End Operations',
    level: 'Absolute Beginner',
    jurisdiction: 'Global',
    summary: 'Serves as the first administrative touchpoint, ensuring accurate identity capture, insurance verification, and financial clarity before care delivery.',
    coreResponsibilities: [
      'Capture and verify patient demographics and guarantor details.',
      'Perform pre-service eligibility and benefit checks.',
      'Coordinate prior authorization documentation handoffs.',
    ],
    skillCategories: ['Communication & Patient Experience', 'Insurance & Access Operations'],
    recommendedDomains: ['Patient Registration', 'Eligibility & Benefits', 'Health Insurance'],
  },
  {
    id: 'role-billing-specialist',
    title: 'Medical Billing Specialist',
    track: 'Claims & Revenue Operations',
    level: 'Beginner',
    jurisdiction: 'United States',
    summary: 'Manages clean claim submission, clearinghouse exception clearing, remittance posting, and routine follow-up on pending insurer balances.',
    coreResponsibilities: [
      'Review charge capture accuracy and run pre-submission edits.',
      'Submit electronic claim batches and clear front-end rejections.',
      'Post payments and contractual adjustments accurately.',
    ],
    skillCategories: ['Claims & Remittance Fluency', 'Compliance & Attention to Detail'],
    recommendedDomains: ['Medical Billing Fundamentals', 'Claims Management', 'Payment Posting', 'CMS-1500'],
  },
  {
    id: 'role-medical-coder',
    title: 'Medical Coder',
    track: 'Health Information & Coding',
    level: 'Intermediate',
    jurisdiction: 'Comparative',
    summary: 'Translates clinical documentation into standardized diagnostic and procedural codes strictly aligned with official guidelines and ethics.',
    coreResponsibilities: [
      'Review provider notes for diagnostic and procedural specificity.',
      'Apply jurisdiction-appropriate classification guidelines accurately.',
      'Flag incomplete documentation through compliant query workflows.',
    ],
    skillCategories: ['Clinical & Classification Knowledge', 'Compliance & Attention to Detail'],
    recommendedDomains: ['Medical Terminology', 'Anatomy & Physiology', 'ICD-10-CM', 'CPT', 'HCPCS'],
  },
  {
    id: 'role-denial-analyst',
    title: 'Denial & AR Recovery Analyst',
    track: 'Revenue Integrity & Analytics',
    level: 'Advanced',
    jurisdiction: 'Global',
    summary: 'Investigates unpaid inventory, categorizes root-cause denial trends, prepares evidence-backed appeals, and recommends upstream fixes.',
    coreResponsibilities: [
      'Prioritize aged accounts receivable using dollar value and filing windows.',
      'Analyze CARC/RARC or equivalent rejection trends across payers.',
      'Collaborate with front-end and coding teams on denial prevention.',
    ],
    skillCategories: ['Analytics & Root-Cause Thinking', 'Claims & Remittance Fluency'],
    recommendedDomains: ['Accounts Receivable', 'Denial Management', 'Appeals', 'RCM Analytics'],
  },
  {
    id: 'role-rcm-manager',
    title: 'RCM Operations Manager',
    track: 'Leadership & Governance',
    level: 'Professional',
    jurisdiction: 'Global',
    summary: 'Oversees end-to-end financial operations, staffing models, compliance readiness, vendor performance, and executive KPI reporting.',
    coreResponsibilities: [
      'Track clean claim rate, net collection rate, and days in AR.',
      'Maintain cross-functional governance across clinics and vendors.',
      'Lead audit readiness, training standards, and process automation.',
    ],
    skillCategories: ['Leadership & Operations', 'Analytics & Root-Cause Thinking'],
    recommendedDomains: ['Practice Management', 'Compliance', 'Auditing', 'Advanced RCM'],
  },
];

export const CAREER_PATHWAYS: CareerPathway[] = [
  {
    id: 'cp-operations',
    title: 'Operations & Leadership Pathway',
    description: 'Progressive growth track for professionals advancing from front-end coordination to multi-site revenue cycle leadership.',
    stages: [
      { stage: 'Stage 01', roleTitle: 'Patient Access Specialist', focus: 'Demographics, eligibility, and front-end accuracy' },
      { stage: 'Stage 02', roleTitle: 'Medical Billing & AR Specialist', focus: 'Claims flow, remittances, and payer follow-up' },
      { stage: 'Stage 03', roleTitle: 'Denial & Revenue Integrity Analyst', focus: 'Root-cause analytics and cross-team prevention' },
      { stage: 'Stage 04', roleTitle: 'RCM Director / Practice Manager', focus: 'Executive KPIs, governance, and strategic planning' },
    ],
  },
  {
    id: 'cp-coding-compliance',
    title: 'Coding & Compliance Pathway',
    description: 'Specialist track emphasizing clinical documentation interpretation, classification standards, and regulatory auditing.',
    stages: [
      { stage: 'Stage 01', roleTitle: 'Health Information Trainee', focus: 'Medical terminology, anatomy, and privacy basics' },
      { stage: 'Stage 02', roleTitle: 'Outpatient / Facility Coder', focus: 'Accurate code assignment and documentation queries' },
      { stage: 'Stage 03', roleTitle: 'Coding Auditor & Educator', focus: 'Sampling reviews, accuracy benchmarks, and coaching' },
      { stage: 'Stage 04', roleTitle: 'Compliance Officer', focus: 'Policy governance, ethics, and regulatory oversight' },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'sk-ops',
    name: 'Insurance & Access Operations',
    description: 'Practical verification, authorization, and patient financial communication skills.',
    skills: ['Eligibility verification', 'Benefit breakdown', 'Cost-share estimation', 'Prior authorization tracking'],
  },
  {
    id: 'sk-claims',
    name: 'Claims & Remittance Fluency',
    description: 'Technical understanding of submission lifecycles, edits, and payment reconciliation.',
    skills: ['Claim scrubbing concepts', 'EDI transaction awareness', 'ERA/EOB reconciliation', 'Denial classification'],
  },
  {
    id: 'sk-clinical',
    name: 'Clinical & Classification Knowledge',
    description: 'Reading provider documentation accurately without practicing clinical judgment.',
    skills: ['Medical terminology', 'Anatomy orientation', 'Diagnosis vs. procedure logic', 'Query etiquette'],
  },
  {
    id: 'sk-compliance',
    name: 'Compliance & Attention to Detail',
    description: 'Consistent adherence to privacy laws, original documentation, and ethical billing.',
    skills: ['Privacy stewardship', 'Minimum necessary rule', 'Audit readiness', 'Source citation habits'],
  },
  {
    id: 'sk-analytics',
    name: 'Analytics & Root-Cause Thinking',
    description: 'Translating operational queues into measurable upstream process improvements.',
    skills: ['AR aging analysis', 'KPI monitoring', 'Trend categorization', 'Structured problem solving'],
  },
  {
    id: 'sk-leadership',
    name: 'Leadership & Operations',
    description: 'Guiding distributed teams across time zones and regulatory environments.',
    skills: ['Standard operating procedures', 'Cross-functional coaching', 'Vendor governance', 'Change management'],
  },
];
