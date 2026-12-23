import type { DifficultyLevel } from './models';

export type KnowledgeClassification =
  | 'definition'
  | 'terminology'
  | 'procedure'
  | 'coding-system'
  | 'regulation'
  | 'payer-policy'
  | 'workflow'
  | 'calculation'
  | 'financial-concept'
  | 'software-operation'
  | 'professional-skill'
  | 'scenario';

export type VerificationFlag =
  | 'standard'
  | 'regulated'
  | 'annually-updated'
  | 'payer-specific';

export type TaxonomyStatus = 'populated-sample' | 'structured-outline' | 'placeholder';

export type TaxonomyJurisdiction =
  | 'United States'
  | 'Global'
  | 'International Comparison';

export type PayerApplicability =
  | 'All Payers'
  | 'Medicare'
  | 'Medicaid'
  | 'Medicare Advantage'
  | 'Commercial'
  | 'Workers Comp'
  | 'Auto / Liability'
  | 'Self-Pay'
  | 'Non-US System';

export interface TaxonomySourceRef {
  title: string;
  publisher: string;
  url: string;
}

export interface TaxonomyTopic {
  id: string;
  slug: string;
  title: string;
  subtopics: string[];
  classification: KnowledgeClassification;
  verificationFlag: VerificationFlag;
  status: TaxonomyStatus;
}

export interface TaxonomyCategory {
  id: string;
  slug: string;
  title: string;
  summary: string;
  topics: TaxonomyTopic[];
}

export interface MasterDomain {
  id: string;
  number: number;
  slug: string;
  title: string;
  departmentGroup:
    | 'Foundations & Clinical Context'
    | 'Patient Access & Coverage'
    | 'Coding & Documentation'
    | 'Claims & Electronic Exchange'
    | 'Payments, AR & Denials'
    | 'Payers, Compliance & Quality'
    | 'Operations, Tech & Analytics'
    | 'Specialties, Global & Career';
  summary: string;
  defaultDifficulty: DifficultyLevel;
  jurisdiction: TaxonomyJurisdiction;
  payerApplicability: PayerApplicability[];
  verificationFlag: VerificationFlag;
  prerequisiteDomainIds: string[];
  nextDomainIds: string[];
  relatedPathId?: string;
  categories: TaxonomyCategory[];
}

export interface TaxonomyConceptRecord {
  id: string;
  slug: string;
  title: string;
  altNames: string[];
  domainId: string;
  departmentGroup: MasterDomain['departmentGroup'];
  categoryId: string;
  topicId: string;
  subtopic: string;
  difficulty: DifficultyLevel;
  classification: KnowledgeClassification;
  shortDefinition: string;
  detailedExplanationPlaceholder: string;
  learningObjectives: string[];
  prerequisiteConceptIds: string[];
  relatedConceptIds: string[];
  rcmWorkflowRelevance: string;
  lessonType: string;
  estimatedMinutes: number;
  sources: TaxonomySourceRef[];
  jurisdiction: TaxonomyJurisdiction;
  payerApplicability: PayerApplicability[];
  verificationFlag: VerificationFlag;
  status: TaxonomyStatus;
  lastVerifiedDate: string | null;
  nextReviewDate: string | null;
}

export interface SpecialtyCategory {
  id: string;
  slug: string;
  name: string;
  billingScope: 'Professional' | 'Facility & Professional' | 'Ancillary / Diagnostic' | 'Rehabilitation';
  billingDifferences: string[];
  keyFocusAreas: string[];
  verificationFlag: VerificationFlag;
  status: TaxonomyStatus;
}

export interface InternationalFramework {
  id: string;
  region: string;
  systemModel: string;
  primaryStandards: string[];
  distinctiveFeatures: string[];
  usComparisonNote: string;
  referenceUrl?: string;
  status: TaxonomyStatus;
}

export interface TaxonomyValidationReport {
  valid: boolean;
  totalDomains: number;
  totalCategories: number;
  totalTopics: number;
  totalSubtopics: number;
  totalConcepts: number;
  populatedConcepts: number;
  outlineConcepts: number;
  placeholderConcepts: number;
  duplicateIds: string[];
  duplicateSlugs: string[];
  brokenPrerequisites: string[];
  brokenDomainReferences: string[];
  orphanedConcepts: string[];
}
