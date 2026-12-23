import { MASTER_DOMAINS, TAXONOMY_CONCEPTS } from '../data/taxonomy';
import type {
  KnowledgeClassification,
  MasterDomain,
  TaxonomyConceptRecord,
  TaxonomyJurisdiction,
} from '../types/taxonomy';
import type { DifficultyLevel } from '../types/models';

export interface TaxonomyFilterOptions {
  query?: string;
  departmentGroup?: MasterDomain['departmentGroup'] | 'All';
  difficulty?: DifficultyLevel | 'All';
  classification?: KnowledgeClassification | 'All';
  jurisdiction?: TaxonomyJurisdiction | 'All';
  letter?: string; // 'ALL' or 'A'..'Z'
}

/**
 * Deterministic lexical search over domains, categories, topics, subtopics,
 * canonical titles, abbreviations, and alternative names.
 * Note: Semantic/vector search is NOT implemented in this milestone.
 */
export function filterMasterDomains(opts: TaxonomyFilterOptions): MasterDomain[] {
  const q = (opts.query ?? '').trim().toLowerCase();
  const tokens = q.split(/\s+/).filter(Boolean);

  return MASTER_DOMAINS.filter((domain) => {
    if (opts.departmentGroup && opts.departmentGroup !== 'All' && domain.departmentGroup !== opts.departmentGroup) {
      return false;
    }
    if (opts.difficulty && opts.difficulty !== 'All' && domain.defaultDifficulty !== opts.difficulty) {
      return false;
    }
    if (opts.jurisdiction && opts.jurisdiction !== 'All' && domain.jurisdiction !== opts.jurisdiction) {
      return false;
    }
    if (opts.letter && opts.letter !== 'ALL' && !domain.title.toUpperCase().startsWith(opts.letter)) {
      return false;
    }
    if (opts.classification && opts.classification !== 'All') {
      const hasMatch = domain.categories.some((c) =>
        c.topics.some((t) => t.classification === opts.classification)
      );
      if (!hasMatch) return false;
    }
    if (tokens.length === 0) return true;

    const haystack = [
      domain.title,
      domain.summary,
      domain.departmentGroup,
      ...domain.categories.flatMap((c) => [
        c.title,
        c.summary,
        ...c.topics.flatMap((t) => [t.title, ...t.subtopics]),
      ]),
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((tok) => haystack.includes(tok));
  });
}

export function filterTaxonomyConcepts(opts: TaxonomyFilterOptions): TaxonomyConceptRecord[] {
  const q = (opts.query ?? '').trim().toLowerCase();
  const tokens = q.split(/\s+/).filter(Boolean);

  return TAXONOMY_CONCEPTS.filter((con) => {
    if (opts.departmentGroup && opts.departmentGroup !== 'All' && con.departmentGroup !== opts.departmentGroup) {
      return false;
    }
    if (opts.difficulty && opts.difficulty !== 'All' && con.difficulty !== opts.difficulty) {
      return false;
    }
    if (opts.classification && opts.classification !== 'All' && con.classification !== opts.classification) {
      return false;
    }
    if (opts.jurisdiction && opts.jurisdiction !== 'All' && con.jurisdiction !== opts.jurisdiction) {
      return false;
    }
    if (opts.letter && opts.letter !== 'ALL' && !con.title.toUpperCase().startsWith(opts.letter)) {
      return false;
    }
    if (tokens.length === 0) return true;

    const haystack = [
      con.title,
      ...con.altNames,
      con.shortDefinition,
      con.subtopic,
      con.rcmWorkflowRelevance,
      ...con.payerApplicability,
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((tok) => haystack.includes(tok));
  });
}
