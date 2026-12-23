import type { UniversalLessonRecord } from '../../types/lessonEngine';
import { validateLessons } from '../../utils/lessonValidation';
import { LESSONS_BATCH1_FOUNDATIONS_AND_SYSTEM } from './lessonsBatch1FoundationsAndSystem';
import { LESSONS_BATCH1_INSURANCE } from './lessonsBatch1Insurance';
import { LESSONS_BATCH2_ACCESS_AND_ELIGIBILITY } from './lessonsBatch2AccessAndEligibility';
import { LESSONS_BATCH2_TERM_AND_ANATOMY } from './lessonsBatch2TermAndAnatomy';
import { LESSONS_BATCH3_CODING_SYSTEMS } from './lessonsBatch3CodingSystems';
import { LESSONS_BATCH3_HCPCS_MODIFIERS_CDI } from './lessonsBatch3HcpcsModifiersCdi';
import { LESSONS_BATCH4_CHARGE_AND_CLAIMS } from './lessonsBatch4ChargeAndClaims';
import { LESSONS_BATCH4_EDI_AND_SCRUBBING } from './lessonsBatch4EdiAndScrubbing';
import { LESSONS_BATCH5_FOLLOWUP_AND_DENIALS } from './lessonsBatch5FollowupAndDenials';
import { LESSONS_BATCH5_PAYMENTS_AND_AR } from './lessonsBatch5PaymentsAndAr';
import { LESSONS_BATCH6_AUTH_AND_CRED } from './lessonsBatch6AuthAndCred';
import { LESSONS_BATCH6_PAYERS_AND_SPECIALTY } from './lessonsBatch6PayersAndSpecialty';
import { LESSONS_CYCLE_AND_PAYERS } from './lessonsCycleAndPayers';
import { LESSONS_FOUNDATIONS } from './lessonsFoundations';

export const LEARNING_ENGINE_LESSONS: UniversalLessonRecord[] = [
  ...LESSONS_FOUNDATIONS,
  ...LESSONS_CYCLE_AND_PAYERS,
  ...LESSONS_BATCH1_FOUNDATIONS_AND_SYSTEM,
  ...LESSONS_BATCH1_INSURANCE,
  ...LESSONS_BATCH2_TERM_AND_ANATOMY,
  ...LESSONS_BATCH2_ACCESS_AND_ELIGIBILITY,
  ...LESSONS_BATCH3_CODING_SYSTEMS,
  ...LESSONS_BATCH3_HCPCS_MODIFIERS_CDI,
  ...LESSONS_BATCH4_CHARGE_AND_CLAIMS,
  ...LESSONS_BATCH4_EDI_AND_SCRUBBING,
  ...LESSONS_BATCH5_PAYMENTS_AND_AR,
  ...LESSONS_BATCH5_FOLLOWUP_AND_DENIALS,
  ...LESSONS_BATCH6_AUTH_AND_CRED,
  ...LESSONS_BATCH6_PAYERS_AND_SPECIALTY,
];

export function getEngineLessonBySlug(slug: string): UniversalLessonRecord | undefined {
  return LEARNING_ENGINE_LESSONS.find((l) => l.slug === slug);
}

export function getEngineLessonById(id: string): UniversalLessonRecord | undefined {
  return LEARNING_ENGINE_LESSONS.find((l) => l.lessonId === id);
}

export function getEngineLessonForConcept(conceptId: string): UniversalLessonRecord | undefined {
  return LEARNING_ENGINE_LESSONS.find((l) => l.taxonomy.conceptIds.includes(conceptId));
}

export function validateAllEngineLessons() {
  return validateLessons(LEARNING_ENGINE_LESSONS);
}
