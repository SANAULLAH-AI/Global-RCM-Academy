import type { GlossaryRecord } from '../types/glossary';
import type { GlossaryTerm } from '../types/models';
import { GLOSSARY_PART_1 } from './glossaryDataPart1';
import { GLOSSARY_PART_2 } from './glossaryDataPart2';

export const GLOSSARY_RECORDS: GlossaryRecord[] = [
  ...GLOSSARY_PART_1,
  ...GLOSSARY_PART_2,
];

/**
 * Backwards-compatible export matching Milestone 1/2 `GlossaryTerm` shape
 * so existing components (BookmarksPage, GlossaryReferenceBar, etc.) keep working seamlessly.
 */
export const GLOSSARY_TERMS: GlossaryTerm[] = GLOSSARY_RECORDS;

export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function getGlossaryRecordBySlug(slug: string): GlossaryRecord | undefined {
  return GLOSSARY_RECORDS.find((g) => g.slug === slug);
}

export function getGlossaryRecordById(id: string): GlossaryRecord | undefined {
  return GLOSSARY_RECORDS.find((g) => g.id === id);
}

export function getGlossaryTermsForLesson(lessonId: string): GlossaryRecord[] {
  return GLOSSARY_RECORDS.filter((g) => g.linkedLessonIds.includes(lessonId));
}

export function getGlossaryTermsForDomain(domainId: string): GlossaryRecord[] {
  return GLOSSARY_RECORDS.filter((g) => g.taxonomyDomainIds.includes(domainId));
}
