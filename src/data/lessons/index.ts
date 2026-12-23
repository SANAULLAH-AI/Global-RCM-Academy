import type { UniversalLessonRecord } from '../../types/lessonEngine';
import { validateLessons } from '../../utils/lessonValidation';
import { LESSONS_CYCLE_AND_PAYERS } from './lessonsCycleAndPayers';
import { LESSONS_FOUNDATIONS } from './lessonsFoundations';

export const LEARNING_ENGINE_LESSONS: UniversalLessonRecord[] = [
  ...LESSONS_FOUNDATIONS,
  ...LESSONS_CYCLE_AND_PAYERS,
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
