import type {
  Assessment,
  AssessmentAttempt,
  AssessmentResult,
  LearnerAnswerValue,
  LearnerResponse,
  PerformanceSlice,
  Question,
  QuestionCategory,
  ScoredQuestionBreakdown,
} from '../types/assessment';

function normalizeText(value: unknown): string {
  return typeof value === 'string' ? value.trim().toLowerCase().replace(/\s+/g, ' ') : '';
}

/** Deterministic string hash for stable reproducible shuffles when needed. */
function seededRandom(seedStr: string): () => number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += h << 13;
    h ^= h >>> 7;
    h += h << 3;
    h ^= h >>> 17;
    h += h << 5;
    return (h >>> 0) / 4294967296;
  };
}

export function shuffleWithSeed<T>(items: T[], seed: string): T[] {
  const arr = [...items];
  const rand = seededRandom(seed);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function isQuestionAnswered(question: Question, answer: LearnerAnswerValue): boolean {
  if (answer === undefined) return false;
  switch (question.type) {
    case 'multiple-choice':
    case 'scenario':
      return typeof answer === 'string' && answer.trim().length > 0;
    case 'true-false':
      return typeof answer === 'boolean';
    case 'multiple-select':
      return Array.isArray(answer) && answer.length > 0;
    case 'fill-in-blank':
      return typeof answer === 'string' && answer.trim().length > 0;
    case 'matching': {
      if (typeof answer !== 'object' || answer === null || Array.isArray(answer)) return false;
      const expectedKeys = Object.keys(question.answerKey.correctMatches ?? {});
      if (expectedKeys.length === 0) return false;
      const map = answer as Record<string, string>;
      return expectedKeys.every((k) => Boolean(map[k]?.trim()));
    }
    case 'workflow-sequencing':
      return Array.isArray(answer) && answer.length === (question.options?.length ?? 0);
    case 'numeric-calculation': {
      if (typeof answer === 'number') return !Number.isNaN(answer);
      if (typeof answer === 'string') {
        const cleaned = answer.replace(/[$,%\s]/g, '');
        return cleaned.length > 0 && !Number.isNaN(Number(cleaned));
      }
      return false;
    }
    default:
      return false;
  }
}

export function formatExpectedAnswer(question: Question): string {
  const key = question.answerKey;
  switch (question.type) {
    case 'multiple-choice':
    case 'scenario': {
      const opt = question.options?.find((o) => o.id === key.correctOptionId);
      return opt ? opt.label : String(key.correctOptionId ?? '');
    }
    case 'true-false':
      return key.correctBoolean ? 'True' : 'False';
    case 'multiple-select': {
      const ids = new Set(key.correctOptionIds ?? []);
      return (question.options ?? [])
        .filter((o) => ids.has(o.id))
        .map((o) => o.label)
        .join('; ');
    }
    case 'fill-in-blank':
      return key.acceptedTextAnswers?.[0] ?? '';
    case 'matching': {
      const pairs = question.matchingPairs ?? [];
      return pairs
        .map((p) => `${p.promptLabel} → ${p.matchLabel}`)
        .join('; ');
    }
    case 'workflow-sequencing': {
      const byId = new Map((question.options ?? []).map((o) => [o.id, o.label]));
      return (key.correctOrder ?? [])
        .map((id, idx) => `${idx + 1}. ${byId.get(id) ?? id}`)
        .join(' → ');
    }
    case 'numeric-calculation':
      return `${key.unitPrefix ?? ''}${key.numericValue ?? 0}`;
  }
}

export function scoreQuestion(
  question: Question,
  submittedAnswer: LearnerAnswerValue
): ScoredQuestionBreakdown {
  const maxMarks = question.marks;
  const expectedSummary = formatExpectedAnswer(question);

  if (!isQuestionAnswered(question, submittedAnswer)) {
    return {
      questionId: question.id,
      categoryId: question.categoryId,
      difficulty: question.difficulty,
      learningObjective: question.learningObjective,
      earnedMarks: 0,
      maxMarks,
      status: 'unanswered',
      submittedAnswer,
      expectedSummary,
      explanation: question.explanation,
      commonMistake: question.commonMistake,
    };
  }

  let ratio = 0;

  switch (question.type) {
    case 'multiple-choice':
    case 'scenario':
      ratio = submittedAnswer === question.answerKey.correctOptionId ? 1 : 0;
      break;

    case 'true-false':
      ratio = submittedAnswer === question.answerKey.correctBoolean ? 1 : 0;
      break;

    case 'multiple-select': {
      // Partial credit: (hits - 0.5 * falsePositives) / totalExpected, clamped [0, 1]
      const expected = new Set(question.answerKey.correctOptionIds ?? []);
      const picked = new Set(Array.isArray(submittedAnswer) ? submittedAnswer : []);
      let hits = 0;
      let falsePositives = 0;
      for (const id of picked) {
        if (expected.has(id)) hits += 1;
        else falsePositives += 1;
      }
      ratio = Math.max(0, Math.min(1, (hits - falsePositives * 0.5) / Math.max(1, expected.size)));
      break;
    }

    case 'matching': {
      const expected = question.answerKey.correctMatches ?? {};
      const keys = Object.keys(expected);
      const submitted = (submittedAnswer as Record<string, string>) ?? {};
      let matched = 0;
      for (const k of keys) {
        if (submitted[k] === expected[k]) matched += 1;
      }
      ratio = matched / Math.max(1, keys.length);
      break;
    }

    case 'fill-in-blank': {
      const norm = normalizeText(submittedAnswer);
      const accepted = (question.answerKey.acceptedTextAnswers ?? []).map(normalizeText);
      ratio = accepted.includes(norm) ? 1 : 0;
      break;
    }

    case 'workflow-sequencing': {
      const expected = question.answerKey.correctOrder ?? [];
      const submitted = Array.isArray(submittedAnswer) ? submittedAnswer : [];
      let exactPos = 0;
      for (let i = 0; i < expected.length; i++) {
        if (submitted[i] === expected[i]) exactPos += 1;
      }
      ratio = exactPos / Math.max(1, expected.length);
      break;
    }

    case 'numeric-calculation': {
      const numeric =
        typeof submittedAnswer === 'number'
          ? submittedAnswer
          : Number(String(submittedAnswer).replace(/[$,%\s]/g, ''));
      const target = question.answerKey.numericValue ?? 0;
      const tol = question.answerKey.numericTolerance ?? 0.01;
      ratio = !Number.isNaN(numeric) && Math.abs(numeric - target) <= tol ? 1 : 0;
      break;
    }
  }

  const earnedMarks = Math.round(maxMarks * ratio * 100) / 100;
  const status: ScoredQuestionBreakdown['status'] =
    ratio >= 0.999 ? 'correct' : ratio > 0 ? 'partial' : 'incorrect';

  return {
    questionId: question.id,
    categoryId: question.categoryId,
    difficulty: question.difficulty,
    learningObjective: question.learningObjective,
    earnedMarks,
    maxMarks,
    status,
    submittedAnswer,
    expectedSummary,
    explanation: question.explanation,
    commonMistake: question.commonMistake,
  };
}

function buildSlices(
  breakdown: ScoredQuestionBreakdown[],
  keyFn: (item: ScoredQuestionBreakdown) => string,
  labelFn: (key: string) => string
): PerformanceSlice[] {
  const map = new Map<string, { earned: number; max: number; correct: number; total: number }>();
  for (const item of breakdown) {
    const key = keyFn(item);
    const prev = map.get(key) ?? { earned: 0, max: 0, correct: 0, total: 0 };
    map.set(key, {
      earned: prev.earned + item.earnedMarks,
      max: prev.max + item.maxMarks,
      correct: prev.correct + (item.status === 'correct' ? 1 : 0),
      total: prev.total + 1,
    });
  }
  return Array.from(map.entries()).map(([key, stats]) => ({
    key,
    label: labelFn(key),
    earned: Math.round(stats.earned * 100) / 100,
    max: Math.round(stats.max * 100) / 100,
    percentage: stats.max > 0 ? Math.round((stats.earned / stats.max) * 100) : 0,
    correctCount: stats.correct,
    totalCount: stats.total,
  }));
}

export function evaluateAssessmentAttempt(
  assessment: Assessment,
  attempt: AssessmentAttempt,
  allQuestionsById: Map<string, Question>,
  categoriesById: Map<string, QuestionCategory>,
  nowMs: number = Date.now(),
  expiredAutoSubmit: boolean = false
): AssessmentResult {
  const orderedQuestions = attempt.questionOrder
    .map((id) => allQuestionsById.get(id))
    .filter((q): q is Question => Boolean(q));

  const breakdown = orderedQuestions.map((q) =>
    scoreQuestion(q, attempt.responses[q.id]?.answer)
  );

  const totalScore = Math.round(breakdown.reduce((acc, b) => acc + b.earnedMarks, 0) * 100) / 100;
  const maxScore = Math.round(breakdown.reduce((acc, b) => acc + b.maxMarks, 0) * 100) / 100;
  const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  const correctCount = breakdown.filter((b) => b.status === 'correct').length;
  const partialCount = breakdown.filter((b) => b.status === 'partial').length;
  const incorrectCount = breakdown.filter((b) => b.status === 'incorrect').length;
  const unansweredCount = breakdown.filter((b) => b.status === 'unanswered').length;

  const startedMs = Date.parse(attempt.startedAt);
  const rawElapsedSec = Number.isNaN(startedMs) ? 0 : Math.max(0, Math.round((nowMs - startedMs) / 1000));
  const limitSec = assessment.timeLimitMinutes ? assessment.timeLimitMinutes * 60 : undefined;
  const timeTakenSeconds = limitSec !== undefined ? Math.min(rawElapsedSec, limitSec) : rawElapsedSec;

  const weakQuestionIds = new Set(
    breakdown.filter((b) => b.status !== 'correct').map((b) => b.questionId)
  );
  const recLessons = new Set<string>();
  const recGlossary = new Set<string>();
  const recSims = new Set<string>();

  for (const q of orderedQuestions) {
    if (weakQuestionIds.has(q.id)) {
      q.relatedLessonIds.forEach((id) => recLessons.add(id));
      q.relatedGlossaryIds.forEach((id) => recGlossary.add(id));
      q.relatedSimulationIds?.forEach((id) => recSims.add(id));
    }
  }

  return {
    totalScore,
    maxScore,
    percentage,
    passed: percentage >= assessment.passingPercentage,
    correctCount,
    partialCount,
    incorrectCount,
    unansweredCount,
    timeTakenSeconds,
    expiredAutoSubmit,
    categoryBreakdown: buildSlices(
      breakdown,
      (b) => b.categoryId,
      (key) => categoriesById.get(key)?.name ?? key
    ),
    difficultyBreakdown: buildSlices(
      breakdown,
      (b) => b.difficulty,
      (key) => key
    ),
    objectiveMastery: buildSlices(
      breakdown,
      (b) => b.learningObjective,
      (key) => key
    ),
    questionBreakdown: breakdown,
    recommendedLessonIds: Array.from(recLessons),
    recommendedGlossaryIds: Array.from(recGlossary),
    recommendedSimulationIds: Array.from(recSims),
  };
}

export function computeGradeLabel(percentage: number): string {
  if (percentage >= 92) return 'Distinction';
  if (percentage >= 82) return 'Merit';
  if (percentage >= 70) return 'Pass';
  return 'Not Yet Met';
}

export function isAttemptExpired(attempt: AssessmentAttempt, nowMs: number = Date.now()): boolean {
  if (!attempt.expiresAt || attempt.status === 'submitted') return false;
  const exp = Date.parse(attempt.expiresAt);
  return !Number.isNaN(exp) && nowMs >= exp;
}

export function validateQuestionRecord(q: Question): string[] {
  const errors: string[] = [];
  if (!q.id.trim()) errors.push('Question is missing id');
  if (!q.prompt.trim()) errors.push(`Question ${q.id} is missing prompt`);
  if (!q.explanation.trim()) errors.push(`Question ${q.id} is missing explanation`);
  if (!q.commonMistake.trim()) errors.push(`Question ${q.id} is missing commonMistake`);
  if (q.marks <= 0) errors.push(`Question ${q.id} marks must be positive`);

  switch (q.type) {
    case 'multiple-choice':
    case 'scenario': {
      const opts = q.options ?? [];
      if (opts.length < 2) errors.push(`Question ${q.id} needs at least 2 options`);
      const optIds = new Set(opts.map((o) => o.id));
      if (!q.answerKey.correctOptionId || !optIds.has(q.answerKey.correctOptionId)) {
        errors.push(`Question ${q.id} has invalid correctOptionId`);
      }
      break;
    }
    case 'multiple-select': {
      const opts = q.options ?? [];
      if (opts.length < 3) errors.push(`Question ${q.id} needs at least 3 options`);
      const optIds = new Set(opts.map((o) => o.id));
      const correctIds = q.answerKey.correctOptionIds ?? [];
      if (correctIds.length < 2 || correctIds.some((id) => !optIds.has(id))) {
        errors.push(`Question ${q.id} has invalid correctOptionIds`);
      }
      break;
    }
    case 'true-false':
      if (typeof q.answerKey.correctBoolean !== 'boolean') {
        errors.push(`Question ${q.id} missing boolean answer key`);
      }
      break;
    case 'matching': {
      const pairs = q.matchingPairs ?? [];
      if (pairs.length < 2) errors.push(`Question ${q.id} needs at least 2 matching pairs`);
      const matches = q.answerKey.correctMatches ?? {};
      for (const p of pairs) {
        if (matches[p.promptId] !== p.matchId) {
          errors.push(`Question ${q.id} matching answerKey mismatch for ${p.promptId}`);
        }
      }
      break;
    }
    case 'fill-in-blank':
      if (!q.answerKey.acceptedTextAnswers || q.answerKey.acceptedTextAnswers.length === 0) {
        errors.push(`Question ${q.id} needs acceptedTextAnswers`);
      }
      break;
    case 'workflow-sequencing': {
      const opts = q.options ?? [];
      const order = q.answerKey.correctOrder ?? [];
      const optIds = new Set(opts.map((o) => o.id));
      if (opts.length < 3 || order.length !== opts.length || order.some((id) => !optIds.has(id))) {
        errors.push(`Question ${q.id} has invalid workflow-sequencing correctOrder`);
      }
      break;
    }
    case 'numeric-calculation':
      if (typeof q.answerKey.numericValue !== 'number' || Number.isNaN(q.answerKey.numericValue)) {
        errors.push(`Question ${q.id} has invalid numericValue`);
      }
      break;
  }

  return errors;
}

export function buildEmptyResponseMap(questionOrder: string[]): Record<string, LearnerResponse> {
  const map: Record<string, LearnerResponse> = {};
  for (const qId of questionOrder) {
    map[qId] = { questionId: qId, answer: undefined, flaggedForReview: false, updatedAt: '' };
  }
  return map;
}
