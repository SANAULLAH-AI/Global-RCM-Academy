import { QUESTION_CATEGORIES } from './categories';
import { QUESTIONS_A01_A02 } from './questionsA01_02';
import { QUESTIONS_A03_A04 } from './questionsA03_04';
import { QUESTIONS_A05 } from './questionsA05';
import { QUESTIONS_BATCH_2 } from './questionsBatch2';
import { QUESTIONS_BATCH_3 } from './questionsBatch3';
import { QUESTIONS_BATCH_4 } from './questionsBatch4';
import { QUESTIONS_BATCH_5 } from './questionsBatch5';
import { QUESTIONS_BATCH_6 } from './questionsBatch6';
import { QUESTIONS_BATCH_7 } from './questionsBatch7';
import { QUESTIONS_BATCH_8 } from './questionsBatch8';
import { QUESTIONS_BATCH_9 } from './questionsBatch9';
import { QUESTIONS_BATCH_10 } from './questionsBatch10';
import { QUESTIONS_BATCH_11 } from './questionsBatch11';
import { INITIAL_ASSESSMENTS } from './assessments';
import { MASTER_DOMAINS } from '../taxonomy';
import { LEARNING_ENGINE_LESSONS } from '../lessons';
import { GLOSSARY_RECORDS } from '../glossary';
import { TRAINING_SIMULATIONS } from '../trainingLab';
import { validateQuestionRecord } from '../../utils/assessmentScoring';
import type { Assessment, Question, QuestionCategory } from '../../types/assessment';

export { QUESTION_CATEGORIES, INITIAL_ASSESSMENTS };

export const INITIAL_QUESTIONS: Question[] = [
  ...QUESTIONS_A01_A02,
  ...QUESTIONS_A03_A04,
  ...QUESTIONS_A05,
  ...QUESTIONS_BATCH_2,
  ...QUESTIONS_BATCH_3,
  ...QUESTIONS_BATCH_4,
  ...QUESTIONS_BATCH_5,
  ...QUESTIONS_BATCH_6,
  ...QUESTIONS_BATCH_7,
  ...QUESTIONS_BATCH_8,
  ...QUESTIONS_BATCH_9,
  ...QUESTIONS_BATCH_10,
  ...QUESTIONS_BATCH_11,
];

export function getAssessmentBySlug(
  slug: string,
  allAssessments: Assessment[] = INITIAL_ASSESSMENTS
): Assessment | undefined {
  return allAssessments.find((a) => a.slug === slug);
}

export function getCategoryMap(
  categories: QuestionCategory[] = QUESTION_CATEGORIES
): Map<string, QuestionCategory> {
  return new Map(categories.map((c) => [c.id, c]));
}

export function getQuestionMap(
  questions: Question[] = INITIAL_QUESTIONS
): Map<string, Question> {
  return new Map(questions.map((q) => [q.id, q]));
}

export interface AssessmentBankValidationReport {
  valid: boolean;
  questionCount: number;
  assessmentCount: number;
  errors: string[];
}

export function validateAssessmentBank(
  questions: Question[] = INITIAL_QUESTIONS,
  assessments: Assessment[] = INITIAL_ASSESSMENTS
): AssessmentBankValidationReport {
  const errors: string[] = [];
  const catIds = new Set(QUESTION_CATEGORIES.map((c) => c.id));
  const domainIds = new Set(MASTER_DOMAINS.map((d) => d.id));
  const lessonIds = new Set(LEARNING_ENGINE_LESSONS.map((l) => l.lessonId));
  const glossaryIds = new Set(GLOSSARY_RECORDS.map((g) => g.id));
  const simIds = new Set(TRAINING_SIMULATIONS.map((s) => s.id));

  const seenQ = new Set<string>();
  const qMap = new Map<string, Question>();

  for (const q of questions) {
    if (seenQ.has(q.id)) errors.push(`Duplicate question ID: ${q.id}`);
    seenQ.add(q.id);
    qMap.set(q.id, q);

    for (const err of validateQuestionRecord(q)) errors.push(err);

    if (!catIds.has(q.categoryId)) errors.push(`Question ${q.id} unknown categoryId: ${q.categoryId}`);
    if (!domainIds.has(q.taxonomyDomainId)) errors.push(`Question ${q.id} unknown domainId: ${q.taxonomyDomainId}`);
    for (const lid of q.relatedLessonIds) {
      if (!lessonIds.has(lid)) errors.push(`Question ${q.id} unknown lessonId: ${lid}`);
    }
    for (const gid of q.relatedGlossaryIds) {
      if (!glossaryIds.has(gid)) errors.push(`Question ${q.id} unknown glossaryId: ${gid}`);
    }
    for (const sid of q.relatedSimulationIds ?? []) {
      if (!simIds.has(sid)) errors.push(`Question ${q.id} unknown simulationId: ${sid}`);
    }
  }

  const seenA = new Set<string>();
  const seenSlugs = new Set<string>();

  for (const a of assessments) {
    if (seenA.has(a.id)) errors.push(`Duplicate assessment ID: ${a.id}`);
    seenA.add(a.id);
    if (seenSlugs.has(a.slug)) errors.push(`Duplicate assessment slug: ${a.slug}`);
    seenSlugs.add(a.slug);

    if (!domainIds.has(a.taxonomyDomainId)) {
      errors.push(`Assessment ${a.id} unknown domainId: ${a.taxonomyDomainId}`);
    }
    if (a.passingPercentage <= 0 || a.passingPercentage > 100) {
      errors.push(`Assessment ${a.id} invalid passingPercentage: ${a.passingPercentage}`);
    }
    if (a.selectionRules.questionIds.length === 0) {
      errors.push(`Assessment ${a.id} has no assigned questions`);
    }
    let calcTotal = 0;
    for (const qid of a.selectionRules.questionIds) {
      const q = qMap.get(qid);
      if (!q) {
        errors.push(`Assessment ${a.id} references missing questionId: ${qid}`);
      } else {
        calcTotal += q.marks;
      }
    }
    if (a.totalMarks !== calcTotal) {
      errors.push(`Assessment ${a.id} totalMarks=${a.totalMarks} does not match sum=${calcTotal}`);
    }
  }

  return {
    valid: errors.length === 0,
    questionCount: questions.length,
    assessmentCount: assessments.length,
    errors,
  };
}
