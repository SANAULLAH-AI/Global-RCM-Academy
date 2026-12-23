import type {
  MasterDomain,
  TaxonomyConceptRecord,
  TaxonomyValidationReport,
} from '../../types/taxonomy';
import { TAXONOMY_CONCEPTS } from './concepts';
import { INTERNATIONAL_FRAMEWORKS } from './international';
import { MASTER_DOMAINS_PART_1 } from './masterDomainsPart1';
import { MASTER_DOMAINS_PART_2 } from './masterDomainsPart2';
import { SPECIALTY_CATEGORIES } from './specialties';

export const MASTER_DOMAINS: MasterDomain[] = [
  ...MASTER_DOMAINS_PART_1,
  ...MASTER_DOMAINS_PART_2,
].sort((a, b) => a.number - b.number);

export const DEPARTMENT_GROUPS: MasterDomain['departmentGroup'][] = [
  'Foundations & Clinical Context',
  'Patient Access & Coverage',
  'Coding & Documentation',
  'Claims & Electronic Exchange',
  'Payments, AR & Denials',
  'Payers, Compliance & Quality',
  'Operations, Tech & Analytics',
  'Specialties, Global & Career',
];

export { INTERNATIONAL_FRAMEWORKS, SPECIALTY_CATEGORIES, TAXONOMY_CONCEPTS };

export function getMasterDomainBySlug(slugOrId: string): MasterDomain | undefined {
  return MASTER_DOMAINS.find((d) => d.slug === slugOrId || d.id === slugOrId);
}

export function getConceptsForDomain(domainId: string): TaxonomyConceptRecord[] {
  return TAXONOMY_CONCEPTS.filter((c) => c.domainId === domainId);
}

export function getConceptById(conceptId: string): TaxonomyConceptRecord | undefined {
  return TAXONOMY_CONCEPTS.find((c) => c.id === conceptId || c.slug === conceptId);
}

/**
 * Validates structural integrity, uniqueness, prerequisite references,
 * and parent-child consistency across the entire taxonomy dataset.
 */
export function validateTaxonomy(
  domains: MasterDomain[] = MASTER_DOMAINS,
  concepts: TaxonomyConceptRecord[] = TAXONOMY_CONCEPTS
): TaxonomyValidationReport {
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  const duplicateIds: string[] = [];
  const duplicateSlugs: string[] = [];
  const brokenPrerequisites: string[] = [];
  const brokenDomainReferences: string[] = [];
  const orphanedConcepts: string[] = [];

  const domainIdSet = new Set(domains.map((d) => d.id));
  const categoryIdSet = new Set<string>();
  const topicIdSet = new Set<string>();
  const conceptIdSet = new Set(concepts.map((c) => c.id));

  let totalCategories = 0;
  let totalTopics = 0;
  let totalSubtopics = 0;

  const track = (id: string, slug?: string) => {
    if (seenIds.has(id)) duplicateIds.push(id);
    seenIds.add(id);
    if (slug) {
      if (seenSlugs.has(slug)) duplicateSlugs.push(slug);
      seenSlugs.add(slug);
    }
  };

  for (const domain of domains) {
    track(domain.id, domain.slug);
    for (const preId of domain.prerequisiteDomainIds) {
      if (!domainIdSet.has(preId)) brokenDomainReferences.push(`${domain.id}->pre:${preId}`);
    }
    for (const nextId of domain.nextDomainIds) {
      if (!domainIdSet.has(nextId)) brokenDomainReferences.push(`${domain.id}->next:${nextId}`);
    }
    for (const cat of domain.categories) {
      totalCategories += 1;
      categoryIdSet.add(cat.id);
      track(cat.id, cat.slug);
      for (const topic of cat.topics) {
        totalTopics += 1;
        totalSubtopics += topic.subtopics.length;
        topicIdSet.add(topic.id);
        track(topic.id, topic.slug);
      }
    }
  }

  let populatedConcepts = 0;
  let outlineConcepts = 0;
  let placeholderConcepts = 0;

  for (const con of concepts) {
    track(con.id, con.slug);
    if (con.status === 'populated-sample') populatedConcepts += 1;
    else if (con.status === 'structured-outline') outlineConcepts += 1;
    else placeholderConcepts += 1;

    if (!domainIdSet.has(con.domainId) || !categoryIdSet.has(con.categoryId) || !topicIdSet.has(con.topicId)) {
      orphanedConcepts.push(con.id);
    }
    for (const preId of con.prerequisiteConceptIds) {
      if (!conceptIdSet.has(preId)) brokenPrerequisites.push(`${con.id}->${preId}`);
    }
  }

  return {
    valid:
      duplicateIds.length === 0 &&
      duplicateSlugs.length === 0 &&
      brokenPrerequisites.length === 0 &&
      brokenDomainReferences.length === 0 &&
      orphanedConcepts.length === 0,
    totalDomains: domains.length,
    totalCategories,
    totalTopics,
    totalSubtopics,
    totalConcepts: concepts.length,
    populatedConcepts,
    outlineConcepts,
    placeholderConcepts,
    duplicateIds,
    duplicateSlugs,
    brokenPrerequisites,
    brokenDomainReferences,
    orphanedConcepts,
  };
}

/**
 * Generates portable JSON export matching the canonical schema for backup,
 * editorial review, or migration into Firestore / PostgreSQL.
 */
export function exportTaxonomyJson(): string {
  return JSON.stringify(
    {
      schemaVersion: '1.0.0',
      exportedAt: new Date().toISOString(),
      stats: validateTaxonomy(),
      domains: MASTER_DOMAINS,
      concepts: TAXONOMY_CONCEPTS,
      specialties: SPECIALTY_CATEGORIES,
      internationalFrameworks: INTERNATIONAL_FRAMEWORKS,
    },
    null,
    2
  );
}

/**
 * Lightweight client-side validator for future JSON bulk imports.
 */
export function validateTaxonomyImportJson(rawJson: string): {
  ok: boolean;
  message: string;
  report?: TaxonomyValidationReport;
} {
  try {
    const parsed = JSON.parse(rawJson) as {
      domains?: MasterDomain[];
      concepts?: TaxonomyConceptRecord[];
    };
    if (!Array.isArray(parsed.domains) || !Array.isArray(parsed.concepts)) {
      return { ok: false, message: 'JSON must include top-level "domains" and "concepts" arrays.' };
    }
    const report = validateTaxonomy(parsed.domains, parsed.concepts);
    return {
      ok: report.valid,
      message: report.valid
        ? `Valid import payload: ${report.totalDomains} domains, ${report.totalTopics} topics, ${report.totalConcepts} concepts.`
        : `Validation issues detected (${report.duplicateIds.length} duplicate IDs, ${report.orphanedConcepts.length} orphaned concepts).`,
      report,
    };
  } catch {
    return { ok: false, message: 'Invalid JSON syntax. Please verify formatting and try again.' };
  }
}
