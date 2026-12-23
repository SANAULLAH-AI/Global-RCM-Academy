import type { DifficultyLevel, JurisdictionScope, SearchResult, SearchResultType } from './models';

export type GlossarySourceType =
  | 'official-regulatory'
  | 'standards-organization'
  | 'educational-synthesis'
  | 'payer-guidance';

export type GlossaryContentStatus = 'draft' | 'review' | 'verified' | 'published';

export interface GlossarySourceReference {
  id: string;
  title: string;
  publisher: string;
  url: string;
  sourceType: GlossarySourceType;
  jurisdiction: JurisdictionScope;
  publishedDate: string;
  lastReviewedDate: string;
  note?: string;
}

export interface GlossaryRecord {
  id: string;
  slug: string;
  term: string;
  abbreviation?: string;
  letter: string;
  altNames: string[];
  pronunciation?: string;
  domain: string; // legacy readable label for backwards compatibility
  taxonomyDomainIds: string[];
  taxonomyCategoryIds: string[];
  level: DifficultyLevel;
  jurisdiction: JurisdictionScope;
  payerApplicability: string[];
  oneLineDefinition: string; // canonical short definition
  beginnerExplanation: string;
  detailedExplanation: string; // detailed professional explanation
  operationalContext: string;
  practicalExample: string;
  relatedTermIds: string[];
  linkedLessonIds: string[]; // Universal Learning Engine lessonIds (e.g. ule-001)
  linkedLearningPathIds: string[];
  citation: {
    id: string;
    title: string;
    publisher: string;
    url: string;
    publishedDate: string;
    lastReviewedDate: string;
    jurisdiction: JurisdictionScope;
    licenseNote?: string;
  };
  sources: GlossarySourceReference[];
  jurisdictionNote?: string;
  contentStatus: GlossaryContentStatus;
  author: string;
  reviewer: string;
  lastVerifiedDate: string;
  nextReviewDate: string;
}

export interface GlossaryValidationReport {
  valid: boolean;
  totalTerms: number;
  statusCounts: Record<GlossaryContentStatus, number>;
  duplicateIds: string[];
  duplicateSlugs: string[];
  duplicateTerms: string[];
  duplicateAliases: { alias: string; termIds: string[] }[];
  missingRequiredFields: { termId: string; field: string }[];
  brokenRelatedTerms: { termId: string; missingId: string }[];
  brokenLessonLinks: { termId: string; lessonId: string }[];
  brokenDomainLinks: { termId: string; domainId: string }[];
}

export interface EnrichedSearchResult extends SearchResult {
  score: number;
  matchedFields: string[];
  matchKind: 'exact' | 'phrase' | 'acronym' | 'synonym' | 'partial' | 'typo' | 'browse';
  snippet: string;
}

export interface GroupedSearchResults {
  type: SearchResultType;
  label: string;
  items: EnrichedSearchResult[];
}

/**
 * Clean adapter seam allowing a future backend API (e.g. /api/search backed by
 * PostgreSQL FTS / Typesense / OpenSearch) to replace the local engine without
 * redesigning UI components.
 */
export interface SearchAdapter {
  readonly mode: 'local-lexical' | 'remote-api';
  search(query: string, typeFilter?: SearchResultType | 'all'): Promise<EnrichedSearchResult[]>;
}

export const GLOSSARY_SOURCE_TYPE_LABELS: Record<GlossarySourceType, string> = {
  'official-regulatory': 'Official Regulatory Guidance',
  'standards-organization': 'Standards Organization',
  'educational-synthesis': 'Original Educational Synthesis',
  'payer-guidance': 'General Payer Guidance',
};

export const GLOSSARY_STATUS_LABELS: Record<GlossaryContentStatus, string> = {
  draft: 'Draft',
  review: 'In Review',
  verified: 'Verified',
  published: 'Published (Sample)',
};
