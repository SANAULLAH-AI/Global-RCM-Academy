import { GLOSSARY_TERMS } from '../data/glossary';
import type { LessonValidationResult, UniversalLessonRecord } from '../types/lessonEngine';

export function validateLessons(lessons: UniversalLessonRecord[]): LessonValidationResult {
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  const duplicateLessonIds: string[] = [];
  const duplicateSlugs: string[] = [];
  const missingRequiredFields: { lessonId: string; field: string }[] = [];
  const brokenPrerequisites: { lessonId: string; missingId: string }[] = [];
  const brokenRelatedLessons: { lessonId: string; missingId: string }[] = [];
  const brokenGlossaryRefs: { lessonId: string; termId: string }[] = [];
  const brokenBlockReferences: { lessonId: string; sectionId: string; refType: string; refId: string }[] = [];

  const allLessonIds = new Set(lessons.map((l) => l.lessonId));
  const allGlossaryIds = new Set(GLOSSARY_TERMS.map((t) => t.id));

  let totalSections = 0;
  let totalFlashcards = 0;
  let totalKnowledgeChecks = 0;
  let totalDiagrams = 0;
  let totalTables = 0;
  let totalFormulas = 0;

  for (const lesson of lessons) {
    if (seenIds.has(lesson.lessonId)) {
      duplicateLessonIds.push(lesson.lessonId);
    }
    seenIds.add(lesson.lessonId);

    if (seenSlugs.has(lesson.slug)) {
      duplicateSlugs.push(lesson.slug);
    }
    seenSlugs.add(lesson.slug);

    const requiredChecks: [string, unknown][] = [
      ['lessonId', lesson.lessonId.trim()],
      ['slug', lesson.slug.trim()],
      ['title', lesson.title.trim()],
      ['summary', lesson.summary.trim()],
      ['oneLineDefinition', lesson.oneLineDefinition.trim()],
      ['taxonomy.domainId', lesson.taxonomy?.domainId?.trim()],
      ['difficulty', lesson.difficulty],
      ['estimatedDurationMinutes', lesson.estimatedDurationMinutes > 0 ? lesson.estimatedDurationMinutes : ''],
      ['learningObjectives', lesson.learningObjectives?.length ? 'ok' : ''],
      ['explanations.simple', lesson.explanations?.simple?.body?.trim()],
      ['explanations.beginner', lesson.explanations?.beginner?.body?.trim()],
      ['explanations.intermediate', lesson.explanations?.intermediate?.body?.trim()],
      ['explanations.professional', lesson.explanations?.professional?.body?.trim()],
      ['explanations.expert', lesson.explanations?.expert?.body?.trim()],
      ['jurisdiction', lesson.jurisdiction?.trim()],
      ['governance.author', lesson.governance?.author?.trim()],
      ['governance.lastVerified', lesson.governance?.lastVerified?.trim()],
      ['governance.nextReview', lesson.governance?.nextReview?.trim()],
      ['citations', lesson.citations?.length ? 'ok' : ''],
    ];

    for (const [field, value] of requiredChecks) {
      if (!value) {
        missingRequiredFields.push({ lessonId: lesson.lessonId, field });
      }
    }

    for (const preId of lesson.prerequisites) {
      if (!allLessonIds.has(preId)) {
        brokenPrerequisites.push({ lessonId: lesson.lessonId, missingId: preId });
      }
    }

    for (const relId of lesson.relatedLessons) {
      if (!allLessonIds.has(relId)) {
        brokenRelatedLessons.push({ lessonId: lesson.lessonId, missingId: relId });
      }
    }

    for (const termId of lesson.glossaryReferences) {
      if (!allGlossaryIds.has(termId)) {
        brokenGlossaryRefs.push({ lessonId: lesson.lessonId, termId });
      }
    }

    const exampleIds = new Set(lesson.examples.map((e) => e.id));
    const tableIds = new Set(lesson.tables.map((t) => t.id));
    const diagramIds = new Set(lesson.diagrams.map((d) => d.id));
    const formulaIds = new Set(lesson.formulas.map((f) => f.id));
    const resourceIds = new Set(lesson.downloadableResources.map((r) => r.id));

    for (const section of lesson.sections) {
      totalSections += 1;
      for (const block of section.blocks) {
        if (block.type === 'worked-example' && !exampleIds.has(block.exampleId)) {
          brokenBlockReferences.push({
            lessonId: lesson.lessonId,
            sectionId: section.id,
            refType: 'worked-example',
            refId: block.exampleId,
          });
        }
        if (block.type === 'comparison-table' && !tableIds.has(block.tableId)) {
          brokenBlockReferences.push({
            lessonId: lesson.lessonId,
            sectionId: section.id,
            refType: 'comparison-table',
            refId: block.tableId,
          });
        }
        if (block.type === 'diagram' && !diagramIds.has(block.diagramId)) {
          brokenBlockReferences.push({
            lessonId: lesson.lessonId,
            sectionId: section.id,
            refType: 'diagram',
            refId: block.diagramId,
          });
        }
        if (block.type === 'formula' && !formulaIds.has(block.formulaId)) {
          brokenBlockReferences.push({
            lessonId: lesson.lessonId,
            sectionId: section.id,
            refType: 'formula',
            refId: block.formulaId,
          });
        }
        if (block.type === 'download-placeholder' && !resourceIds.has(block.resourceId)) {
          brokenBlockReferences.push({
            lessonId: lesson.lessonId,
            sectionId: section.id,
            refType: 'download-placeholder',
            refId: block.resourceId,
          });
        }
        if (block.type === 'glossary-ref') {
          for (const tId of block.termIds) {
            if (!allGlossaryIds.has(tId)) {
              brokenGlossaryRefs.push({ lessonId: lesson.lessonId, termId: tId });
            }
          }
        }
      }
    }

    totalFlashcards += lesson.flashcards.length;
    totalKnowledgeChecks += lesson.knowledgeChecks.length;
    totalDiagrams += lesson.diagrams.length;
    totalTables += lesson.tables.length;
    totalFormulas += lesson.formulas.length;
  }

  const valid =
    duplicateLessonIds.length === 0 &&
    duplicateSlugs.length === 0 &&
    missingRequiredFields.length === 0 &&
    brokenPrerequisites.length === 0 &&
    brokenRelatedLessons.length === 0 &&
    brokenGlossaryRefs.length === 0 &&
    brokenBlockReferences.length === 0;

  return {
    valid,
    totalLessons: lessons.length,
    totalSections,
    totalFlashcards,
    totalKnowledgeChecks,
    totalDiagrams,
    totalTables,
    totalFormulas,
    duplicateLessonIds,
    duplicateSlugs,
    missingRequiredFields,
    brokenPrerequisites,
    brokenRelatedLessons,
    brokenGlossaryRefs,
    brokenBlockReferences,
  };
}
