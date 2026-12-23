import type { QuestionCategory } from '../../types/assessment';

export const QUESTION_CATEGORIES: QuestionCategory[] = [
  {
    id: 'qcat-billing-basics',
    name: 'Medical Billing Foundations',
    description: 'Core billing roles, claim concepts, billing vs. coding boundaries, and documentation integrity.',
    domainId: 'md-01',
  },
  {
    id: 'qcat-terminology',
    name: 'Core RCM Terminology & Identifiers',
    description: 'Foundational acronyms, identifiers, privacy terms, and administrative abbreviations.',
    domainId: 'md-01',
  },
  {
    id: 'qcat-rcm-workflow',
    name: 'End-to-End Revenue Cycle Stages',
    description: 'Front-end, mid-cycle, and back-end RCM stage sequencing and team handoffs.',
    domainId: 'md-01',
  },
  {
    id: 'qcat-insurance-benefits',
    name: 'Insurance, Eligibility & Cost-Sharing',
    description: 'Payers, active eligibility, deductibles, copayments, coinsurance, OOP limits, and prior authorization.',
    domainId: 'md-05',
  },
  {
    id: 'qcat-claims-processing',
    name: 'Claims Lifecycle & Formats',
    description: 'Charge entry, clean claims, CMS-1500 vs. UB-04 purposes, scrubbing, clearinghouses, and EDI.',
    domainId: 'md-15',
  },
  {
    id: 'qcat-payments-remittance',
    name: 'Payment Posting, EOB & ERA',
    description: 'Remittance interpretation, allowed amounts, contractual adjustments, reconciliation, and patient balances.',
    domainId: 'md-17',
  },
  {
    id: 'qcat-denials-rejections',
    name: 'Denial & Rejection Management',
    description: 'Adjudicated denials vs. front-end rejections, root-cause review, CARC/RARC, and appeals.',
    domainId: 'md-19',
  },
  {
    id: 'qcat-ar-followup',
    name: 'Accounts Receivable & Follow-up',
    description: 'Aging buckets, risk-based prioritization, timely filing discipline, and payer call documentation.',
    domainId: 'md-18',
  },
];
