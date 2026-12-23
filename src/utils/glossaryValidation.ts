import { LEARNING_ENGINE_LESSONS } from '../data/lessons';
import { MASTER_DOMAINS } from '../data/taxonomy';
import type { GlossaryContentStatus, GlossaryRecord, GlossaryValidationReport } from '../types/glossary';

export function validateGlossaryRecords(records: GlossaryRecord[]): GlossaryValidationReport {
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  const seenTerms = new Set<string>();
  const aliasMap = new Map<string, string[]>();

  const duplicateIds: string[] = [];
  const duplicateSlugs: string[] = [];
  const duplicateTerms: string[] = [];
  const missingRequiredFields: { termId: string; field: string }[] = [];
  const brokenRelatedTerms: { termId: string; missingId: string }[] = [];
  const brokenLessonLinks: { termId: string; lessonId: string }[] = [];
  const brokenDomainLinks: { termId: string; domainId: string }[] = [];

  const statusCounts: Record<GlossaryContentStatus, number> = {
    draft: 0,
    review: 0,
    verified: 0,
    published: 0,
  };

  const allTermIds = new Set(records.map((r) => r.id));
  const allLessonIds = new Set(LEARNING_ENGINE_LESSONS.map((l) => l.lessonId));
  const allDomainIds = new Set(MASTER_DOMAINS.map((d) => d.id));

  for (const rec of records) {
    statusCounts[rec.contentStatus] = (statusCounts[rec.contentStatus] ?? 0) + 1;

    if (seenIds.has(rec.id)) duplicateIds.push(rec.id);
    seenIds.add(rec.id);

    if (seenSlugs.has(rec.slug)) duplicateSlugs.push(rec.slug);
    seenSlugs.add(rec.slug);

    const normalizedTitle = rec.term.trim().toLowerCase();
    if (seenTerms.has(normalizedTitle)) duplicateTerms.push(rec.term);
    seenTerms.add(normalizedTitle);

    const aliases = [
      ...rec.altNames,
    ];
    for (const rawAlias of aliases) {
      const a = rawAlias.trim().toLowerCase();
      if (!a) continue;
      const existing = aliasMap.get(a) ?? [];
      if (!existing.includes(rec.id)) {
        existing.push(rec.id);
      }
      aliasMap.set(a, existing);
    }

    const required: [string, unknown][] = [
      ['id', rec.id.trim()],
      ['slug', rec.slug.trim()],
      ['term', rec.term.trim()],
      ['oneLineDefinition', rec.oneLineDefinition.trim()],
      ['beginnerExplanation', rec.beginnerExplanation.trim()],
      ['detailedExplanation', rec.detailedExplanation.trim()],
      ['practicalExample', rec.practicalExample.trim()],
      ['taxonomyDomainIds', rec.taxonomyDomainIds.length ? 'ok' : ''],
      ['sources', rec.sources.length ? 'ok' : ''],
      ['author', rec.author.trim()],
      ['reviewer', rec.reviewer.trim()],
      ['lastVerifiedDate', rec.lastVerifiedDate.trim()],
      ['nextReviewDate', rec.nextReviewDate.trim()],
    ];
    for (const [field, val] of required) {
      if (!val) missingRequiredFields.push({ termId: rec.id, field });
    }

    for (const relId of rec.relatedTermIds) {
      if (!allTermIds.has(relId)) brokenRelatedTerms.push({ termId: rec.id, missingId: relId });
    }
    for (const lId of rec.linkedLessonIds) {
      if (!allLessonIds.has(lId)) brokenLessonLinks.push({ termId: rec.id, lessonId: lId });
    }
    for (const dId of rec.taxonomyDomainIds) {
      if (!allDomainIds.has(dId)) brokenDomainLinks.push({ termId: rec.id, domainId: dId });
    }
  }

  const duplicateAliases: { alias: string; termIds: string[] }[] = [];
  for (const [alias, termIds] of aliasMap.entries()) {
    if (termIds.length > 1) {
      duplicateAliases.push({ alias, termIds });
    }
  }

  const valid =
    duplicateIds.length === 0 &&
    duplicateSlugs.length === 0 &&
    duplicateTerms.length === 0 &&
    duplicateAliases.length === 0 &&
    missingRequiredFields.length === 0 &&
    brokenRelatedTerms.length === 0 &&
    brokenLessonLinks.length === 0 &&
    brokenDomainLinks.length === 0;

  return {
    valid,
    totalTerms: records.length,
    statusCounts,
    duplicateIds,
    duplicateSlugs,
    duplicateTerms,
    duplicateAliases,
    missingRequiredFields,
    brokenRelatedTerms,
    brokenLessonLinks,
    brokenDomainLinks,
  };
}
