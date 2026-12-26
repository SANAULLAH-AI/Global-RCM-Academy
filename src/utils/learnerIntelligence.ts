import { INITIAL_ASSESSMENTS, INITIAL_QUESTIONS } from '../data/assessments';
import { LEARNING_ENGINE_LESSONS } from '../data/lessons';
import { MASTER_DOMAINS } from '../data/taxonomy';
import { TRAINING_SIMULATIONS } from '../data/trainingLab';
import type { UserProgress } from '../types/models';
import type { AssessmentProgressState } from '../types/assessment';
import type { LabProgressState } from '../types/trainingLab';

export interface DomainCoverageSummary {
  domainId: string;
  domainSlug: string;
  number: number;
  title: string;
  publishedLessons: number;
  completedLessons: number;
  completionPercent: number;
}

export interface WeakTopicSignal {
  topic: string;
  domainId: string;
  domainTitle: string;
  domainSlug: string;
  incorrectCount: number;
  reason: string;
  recommendedLessonSlug?: string;
  recommendedLessonTitle?: string;
}

export interface LearningRecommendation {
  id: string;
  kind: 'lesson' | 'assessment' | 'simulation' | 'review';
  title: string;
  to: string;
  reason: string;
  priority: 'high' | 'medium' | 'low';
}

export interface LearnerIntelligenceReport {
  totalPublishedLessons: number;
  completedEngineLessons: number;
  overallCurriculumPercent: number;
  domainsStarted: number;
  domainsCompleted: number;
  totalDomains: number;
  domainCoverage: DomainCoverageSummary[];
  assessmentAveragePercent: number | null;
  passedAssessmentsCount: number;
  totalPublishedAssessments: number;
  simulationAveragePercent: number | null;
  completedSimulationsCount: number;
  totalSimulations: number;
  weakTopics: WeakTopicSignal[];
  recommendations: LearningRecommendation[];
}

/**
 * Computes transparent, strictly evidence-based learner analytics & recommendations.
 * Never fabricates proficiency scores or recommends unpublished lessons.
 */
export function buildLearnerIntelligence(
  progress: UserProgress,
  assessmentState: AssessmentProgressState,
  labState: LabProgressState
): LearnerIntelligenceReport {
  const completedSet = new Set(progress.completedLessonIds);
  const publishedLessons = LEARNING_ENGINE_LESSONS.filter(
    (l) => l.governance.contentStatus === 'published'
  );
  const lessonById = new Map(publishedLessons.map((l) => [l.lessonId, l]));
  const domainById = new Map(MASTER_DOMAINS.map((d) => [d.id, d]));

  // Domain coverage across all 37 taxonomy domains
  const lessonsByDomain = new Map<string, typeof publishedLessons>();
  for (const l of publishedLessons) {
    const arr = lessonsByDomain.get(l.taxonomy.domainId) ?? [];
    arr.push(l);
    lessonsByDomain.set(l.taxonomy.domainId, arr);
  }

  const domainCoverage: DomainCoverageSummary[] = MASTER_DOMAINS.map((d) => {
    const dLessons = lessonsByDomain.get(d.id) ?? [];
    const done = dLessons.filter((l) => completedSet.has(l.lessonId)).length;
    return {
      domainId: d.id,
      domainSlug: d.slug,
      number: d.number,
      title: d.title,
      publishedLessons: dLessons.length,
      completedLessons: done,
      completionPercent: dLessons.length > 0 ? Math.round((done / dLessons.length) * 100) : 0,
    };
  });

  const completedEngineLessons = publishedLessons.filter((l) => completedSet.has(l.lessonId)).length;
  const overallCurriculumPercent =
    publishedLessons.length > 0
      ? Math.round((completedEngineLessons / publishedLessons.length) * 100)
      : 0;
  const domainsStarted = domainCoverage.filter((d) => d.completedLessons > 0).length;
  const domainsCompleted = domainCoverage.filter(
    (d) => d.publishedLessons > 0 && d.completedLessons === d.publishedLessons
  ).length;

  // Assessment metrics strictly from actual completed attempts
  const scoredAttempts = assessmentState.completedAttempts.filter((a) => Boolean(a.result));
  const assessmentAveragePercent =
    scoredAttempts.length > 0
      ? Math.round(
          scoredAttempts.reduce((sum, a) => sum + (a.result?.percentage ?? 0), 0) /
            scoredAttempts.length
        )
      : null;
  const passedAssessmentsCount = new Set(
    scoredAttempts.filter((a) => a.result?.passed).map((a) => a.assessmentId)
  ).size;
  const totalPublishedAssessments = INITIAL_ASSESSMENTS.filter((a) => a.status === 'published').length;

  // Simulation metrics strictly from actual completed simulations
  const simRecords = Object.values(labState.simulations).filter((s) => s.completed && s.attempts > 0);
  const completedSimulationsCount = simRecords.length;
  const simulationAveragePercent =
    simRecords.length > 0
      ? Math.round(simRecords.reduce((sum, s) => sum + s.bestScore, 0) / simRecords.length)
      : null;

  // Weak topics computed transparently from actual missed assessment questions
  const qById = new Map(INITIAL_QUESTIONS.map((q) => [q.id, q]));
  const missedByDomain = new Map<string, { count: number; topics: Set<string>; lessonIds: string[] }>();
  for (const att of scoredAttempts) {
    for (const qBreak of att.result?.questionBreakdown ?? []) {
      if (qBreak.status === 'incorrect' || qBreak.status === 'unanswered' || qBreak.status === 'partial') {
        const q = qById.get(qBreak.questionId);
        if (!q) continue;
        const entry = missedByDomain.get(q.taxonomyDomainId) ?? {
          count: 0,
          topics: new Set<string>(),
          lessonIds: [],
        };
        entry.count += 1;
        entry.topics.add(q.topic);
        entry.lessonIds.push(...q.relatedLessonIds.filter((id) => lessonById.has(id)));
        missedByDomain.set(q.taxonomyDomainId, entry);
      }
    }
  }

  const weakTopics: WeakTopicSignal[] = Array.from(missedByDomain.entries())
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 5)
    .map(([domainId, info]) => {
      const dom = domainById.get(domainId);
      const firstLessonId = info.lessonIds[0];
      const recLesson =
        (firstLessonId ? lessonById.get(firstLessonId) : undefined) ??
        (lessonsByDomain.get(domainId) ?? []).find((l) => !completedSet.has(l.lessonId)) ??
        (lessonsByDomain.get(domainId) ?? [])[0];
      const topicLabel = Array.from(info.topics).slice(0, 2).join(', ');
      return {
        topic: topicLabel || (dom?.title ?? domainId),
        domainId,
        domainTitle: dom?.title ?? domainId,
        domainSlug: dom?.slug ?? '',
        incorrectCount: info.count,
        reason: `${info.count} missed or partial question${info.count === 1 ? '' : 's'} recorded in your completed assessments.`,
        recommendedLessonSlug: recLesson?.slug,
        recommendedLessonTitle: recLesson?.title,
      };
    });

  // Transparent recommendations strictly pointing to published routes
  const recommendations: LearningRecommendation[] = [];

  for (const w of weakTopics.slice(0, 2)) {
    if (w.recommendedLessonSlug && w.recommendedLessonTitle) {
      recommendations.push({
        id: `rec-weak-${w.domainId}`,
        kind: 'review',
        title: `Review: ${w.recommendedLessonTitle}`,
        to: `/lessons/${w.recommendedLessonSlug}`,
        reason: w.reason,
        priority: 'high',
      });
    }
  }

  // Recommend continuing partially completed domains first
  const inProgressDomain = domainCoverage.find(
    (d) => d.completedLessons > 0 && d.completedLessons < d.publishedLessons
  );
  if (inProgressDomain) {
    const nextInDomain = (lessonsByDomain.get(inProgressDomain.domainId) ?? []).find(
      (l) => !completedSet.has(l.lessonId)
    );
    if (nextInDomain) {
      recommendations.push({
        id: `rec-cont-${nextInDomain.lessonId}`,
        kind: 'lesson',
        title: nextInDomain.title,
        to: `/lessons/${nextInDomain.slug}`,
        reason: `Next unfinished lesson in ${inProgressDomain.title} (${inProgressDomain.completedLessons}/${inProgressDomain.publishedLessons} done).`,
        priority: 'medium',
      });
    }
  }

  // Suggest next unstarted published simulation
  const nextSim = TRAINING_SIMULATIONS.find((s) => !labState.simulations[s.id]?.completed);
  if (nextSim) {
    recommendations.push({
      id: `rec-sim-${nextSim.id}`,
      kind: 'simulation',
      title: `Training Lab: ${nextSim.title}`,
      to: `/training-lab/${nextSim.slug}`,
      reason: `Hands-on fictional scenario (${completedSimulationsCount}/${TRAINING_SIMULATIONS.length} simulations completed).`,
      priority: 'medium',
    });
  }

  // Suggest next unpassed published assessment
  const passedSet = new Set(scoredAttempts.filter((a) => a.result?.passed).map((a) => a.assessmentId));
  const nextAsmt = INITIAL_ASSESSMENTS.find((a) => a.status === 'published' && !passedSet.has(a.id));
  if (nextAsmt) {
    recommendations.push({
      id: `rec-asmt-${nextAsmt.id}`,
      kind: 'assessment',
      title: `Assessment ${nextAsmt.number}: ${nextAsmt.title}`,
      to: `/assessments/${nextAsmt.slug}`,
      reason: `Not yet passed (${passedAssessmentsCount}/${totalPublishedAssessments} published assessments passed).`,
      priority: 'low',
    });
  }

  // Always include a foundational next lesson if recommendations are still sparse
  if (recommendations.length < 4) {
    const nextLesson = publishedLessons.find((l) => !completedSet.has(l.lessonId));
    if (nextLesson && !recommendations.some((r) => r.to === `/lessons/${nextLesson.slug}`)) {
      recommendations.push({
        id: `rec-next-${nextLesson.lessonId}`,
        kind: 'lesson',
        title: nextLesson.title,
        to: `/lessons/${nextLesson.slug}`,
        reason: `Next sequential lesson in Domain ${String(nextLesson.taxonomy.domainId).replace('md-', '')} (${nextLesson.taxonomy.domainTitle}).`,
        priority: 'low',
      });
    }
  }

  return {
    totalPublishedLessons: publishedLessons.length,
    completedEngineLessons,
    overallCurriculumPercent,
    domainsStarted,
    domainsCompleted,
    totalDomains: MASTER_DOMAINS.length,
    domainCoverage,
    assessmentAveragePercent,
    passedAssessmentsCount,
    totalPublishedAssessments,
    simulationAveragePercent,
    completedSimulationsCount,
    totalSimulations: TRAINING_SIMULATIONS.length,
    weakTopics,
    recommendations: recommendations.slice(0, 5),
  };
}
