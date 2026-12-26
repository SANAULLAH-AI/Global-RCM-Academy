import type { GlossaryRecord } from '../types/glossary';
import type { GlossaryTerm } from '../types/models';
import { GLOSSARY_PART_1 } from './glossaryDataPart1';
import { GLOSSARY_PART_2 } from './glossaryDataPart2';
import { GLOSSARY_BATCH_2 } from './glossaryDataBatch2';
import { GLOSSARY_BATCH_3 } from './glossaryDataBatch3';
import { GLOSSARY_BATCH_4 } from './glossaryDataBatch4';
import { GLOSSARY_BATCH_5 } from './glossaryDataBatch5';
import { GLOSSARY_BATCH_6 } from './glossaryDataBatch6';
import { GLOSSARY_BATCH_7 } from './glossaryDataBatch7';
import { GLOSSARY_BATCH_8 } from './glossaryDataBatch8';
import { GLOSSARY_BATCH_9 } from './glossaryDataBatch9';
import { GLOSSARY_BATCH_10 } from './glossaryDataBatch10';
import { GLOSSARY_BATCH_11 } from './glossaryDataBatch11';

export const GLOSSARY_RECORDS: GlossaryRecord[] = [
  ...GLOSSARY_PART_1,
  ...GLOSSARY_PART_2,
  ...GLOSSARY_BATCH_2,
  ...GLOSSARY_BATCH_3,
  ...GLOSSARY_BATCH_4,
  ...GLOSSARY_BATCH_5,
  ...GLOSSARY_BATCH_6,
  ...GLOSSARY_BATCH_7,
  ...GLOSSARY_BATCH_8,
  ...GLOSSARY_BATCH_9,
  ...GLOSSARY_BATCH_10,
  ...GLOSSARY_BATCH_11,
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
