import type { AssessmentAttempt } from '../types/assessment';
import type {
  DetailedCareerRole,
  JobReadinessDimension,
  JobReadinessResult,
  CareerState,
} from '../types/career';
import type { LabProgressState } from '../types/trainingLab';

export interface ReadinessInputs {
  role: DetailedCareerRole;
  completedLessonIds: string[];
  labState: LabProgressState;
  completedAttempts: AssessmentAttempt[];
  careerState: CareerState;
}

function bandFromScore(score: number): JobReadinessDimension['status'] {
  if (score >= 75) return 'Strong';
  if (score >= 45) return 'Developing';
  return 'Needs Focus';
}

function overallBand(score: number): JobReadinessResult['readinessBand'] {
  if (score >= 80) return 'Interview Ready (Self-Assessment)';
  if (score >= 60) return 'Developing Competence';
  if (score >= 35) return 'Building Readiness';
  return 'Exploring Foundations';
}

function avg(nums: number[]): number {
  if (nums.length === 0) return 0;
  return Math.round(nums.reduce((a, b) => a + b, 0) / nums.length);
}

/**
 * Computes an educational, role-specific job readiness self-assessment from
 * real learner records across Learning Engine, Training Lab, Assessments, and Career Center.
 * Never claims hiring probability or external accreditation.
 */
export function calculateJobReadiness(inputs: ReadinessInputs): JobReadinessResult {
  const { role, completedLessonIds, labState, completedAttempts, careerState } = inputs;

  // 1. Linked Lessons
  const linkedLessons = role.relatedLessonIds;
  const doneLessonSet = new Set(completedLessonIds);
  const lessonsCompleted = linkedLessons.filter((id) => doneLessonSet.has(id)).length;
  const lessonPct =
    linkedLessons.length > 0 ? Math.round((lessonsCompleted / linkedLessons.length) * 100) : 0;

  // 2. Linked Assessments
  const linkedAssessments = role.relatedAssessmentIds;
  const bestByAssessment = new Map<string, number>();
  let passedAssessments = 0;

  for (const att of completedAttempts) {
    if (!att.result) continue;
    const prev = bestByAssessment.get(att.assessmentId) ?? -1;
    if (att.result.percentage > prev) {
      bestByAssessment.set(att.assessmentId, att.result.percentage);
    }
  }

  const assessmentScores: number[] = [];
  for (const aid of linkedAssessments) {
    const best = bestByAssessment.get(aid);
    if (best !== undefined) {
      assessmentScores.push(best);
      if (best >= 70) passedAssessments += 1;
    }
  }
  const assessmentPct =
    linkedAssessments.length > 0
      ? Math.round(
          linkedAssessments.reduce((acc, aid) => acc + (bestByAssessment.get(aid) ?? 0), 0) /
            linkedAssessments.length
        )
      : avg(Array.from(bestByAssessment.values()));

  // 3. Linked Training Lab Simulations
  const linkedSims = role.relatedSimulationIds;
  let simsCompleted = 0;
  const simScores: number[] = [];
  for (const sid of linkedSims) {
    const record = labState.simulations[sid];
    if (record?.completed) {
      simsCompleted += 1;
      simScores.push(record.bestScore ?? 0);
    } else if (record?.bestScore) {
      simScores.push(record.bestScore);
    }
  }
  const simPct =
    linkedSims.length > 0
      ? Math.round(
          linkedSims.reduce((acc, sid) => acc + (labState.simulations[sid]?.bestScore ?? 0), 0) /
            linkedSims.length
        )
      : 0;

  // 4. Professional Skills & Communication
  const linkedSkills = role.recommendedSkillModuleIds;
  const doneSkillSet = new Set(careerState.completedSkillModuleIds);
  const skillsCompleted = linkedSkills.filter((id) => doneSkillSet.has(id)).length;
  const skillPct =
    linkedSkills.length > 0 ? Math.round((skillsCompleted / linkedSkills.length) * 100) : 0;
  const arBonus = Math.min(30, careerState.arCallLogs.length * 10);
  const communicationScore = Math.min(100, Math.round(skillPct * 0.7 + arBonus));

  // 5. Problem Solving (combination of assessment performance + simulation performance + interview practice)
  const roleInterviews = careerState.interviewHistory.filter(
    (item) => item.roleId === role.id || item.category === 'Situational' || item.category === 'Denial Management'
  );
  const interviewBonus = Math.min(
    25,
    roleInterviews.length > 0
      ? Math.round((avg(roleInterviews.map((i) => i.selfRating * 20)) * 0.25))
      : 0
  );
  const problemSolvingScore = Math.min(
    100,
    Math.round(assessmentPct * 0.45 + simPct * 0.35 + interviewBonus)
  );

  // 6. Professional Readiness (resume draft started, interview checklist, interview practice, pathway selected)
  const hasResumeDraft = Object.values(careerState.resumeDrafts).some(
    (d) => Boolean(d.fullName.trim()) || Object.values(d.sectionValues).some((v) => v.trim().length > 20)
  );
  const checklistScore = Math.min(30, careerState.interviewChecklistDone.length * 5);
  const interviewPracticeScore = Math.min(35, careerState.interviewHistory.length * 7);
  const resumeScore = hasResumeDraft ? 20 : 0;
  const pathwayScore = careerState.selectedPathwayId ? 15 : 0;
  const professionalReadinessScore = Math.min(
    100,
    checklistScore + interviewPracticeScore + resumeScore + pathwayScore
  );

  // Workflow Understanding blends lessons (50%) + simulations (50%)
  const workflowScore = Math.round(lessonPct * 0.5 + simPct * 0.5);

  // Domain Knowledge blends assessments (65%) + lessons (35%)
  const domainScore = Math.round(assessmentPct * 0.65 + lessonPct * 0.35);

  const dimensions: JobReadinessDimension[] = [
    {
      key: 'domain-knowledge',
      label: 'Domain Knowledge',
      score: domainScore,
      status: bandFromScore(domainScore),
      evidence: `${passedAssessments}/${linkedAssessments.length} linked assessments passed · ${lessonsCompleted}/${linkedLessons.length} linked lessons completed`,
    },
    {
      key: 'workflow-understanding',
      label: 'Workflow Understanding',
      score: workflowScore,
      status: bandFromScore(workflowScore),
      evidence: `${lessonsCompleted}/${linkedLessons.length} lessons · ${simsCompleted}/${linkedSims.length} practical simulations completed`,
    },
    {
      key: 'practical-simulation',
      label: 'Practical Simulation Performance',
      score: simPct,
      status: bandFromScore(simPct),
      evidence:
        simScores.length > 0
          ? `Best average across linked simulations: ${avg(simScores)}% (${simsCompleted}/${linkedSims.length} completed)`
          : `No linked training simulations completed yet (${linkedSims.length} recommended)`,
    },
    {
      key: 'communication-skills',
      label: 'Communication Skills',
      score: communicationScore,
      status: bandFromScore(communicationScore),
      evidence: `${skillsCompleted}/${linkedSkills.length} recommended skill modules · ${careerState.arCallLogs.length} AR call practice log${careerState.arCallLogs.length === 1 ? '' : 's'}`,
    },
    {
      key: 'problem-solving',
      label: 'Problem-Solving',
      score: problemSolvingScore,
      status: bandFromScore(problemSolvingScore),
      evidence: `Derived from assessments, simulations, and ${roleInterviews.length} scenario/role interview session${roleInterviews.length === 1 ? '' : 's'}`,
    },
    {
      key: 'professional-readiness',
      label: 'Professional Readiness',
      score: professionalReadinessScore,
      status: bandFromScore(professionalReadinessScore),
      evidence: `${careerState.interviewHistory.length} interview answers · ${careerState.interviewChecklistDone.length} checklist items · ${hasResumeDraft ? 'Resume draft started' : 'Resume draft not started'}`,
    },
  ];

  const overallScore = avg(dimensions.map((d) => d.score));
  const strengths = dimensions
    .filter((d) => d.score >= 60)
    .map((d) => `${d.label} (${d.score}%)`);
  const knowledgeGaps = dimensions
    .filter((d) => d.score < 60)
    .map((d) => `${d.label} (${d.score}%) — ${d.evidence}`);

  const recommendedLessonIds = linkedLessons.filter((id) => !doneLessonSet.has(id));
  const recommendedSimulationIds = linkedSims.filter((id) => !labState.simulations[id]?.completed);
  const recommendedAssessmentIds = linkedAssessments.filter((id) => (bestByAssessment.get(id) ?? 0) < 70);
  const recommendedSkillModuleIds = linkedSkills.filter((id) => !doneSkillSet.has(id));

  let nextMilestone = `Continue exploring core concepts for ${role.title}.`;
  if (recommendedLessonIds.length > 0) {
    nextMilestone = `Complete the next linked foundation lesson before attempting timed evaluations.`;
  } else if (recommendedSimulationIds.length > 0) {
    nextMilestone = `Finish ${recommendedSimulationIds.length} remaining practical Training Lab simulation${recommendedSimulationIds.length === 1 ? '' : 's'} to strengthen hands-on workflow fluency.`;
  } else if (recommendedAssessmentIds.length > 0) {
    nextMilestone = `Pass ${recommendedAssessmentIds.length} linked Assessment Engine test${recommendedAssessmentIds.length === 1 ? '' : 's'} (70%+ benchmark).`;
  } else if (recommendedSkillModuleIds.length > 0 || careerState.interviewHistory.length < 3) {
    nextMilestone = `Complete recommended Professional Skills modules and practice at least 3 role-specific interview questions.`;
  } else {
    nextMilestone = `Strong educational preparation across linked items. Review your resume draft and interview checklist prior to applying for real roles.`;
  }

  return {
    id: `ready-${role.id}-${Date.now()}`,
    roleId: role.id,
    roleTitle: role.title,
    computedAt: new Date().toISOString(),
    overallScore,
    readinessBand: overallBand(overallScore),
    dimensions,
    strengths:
      strengths.length > 0
        ? strengths
        : ['No dimension above 60% yet — completing your first linked lesson or simulation will populate strengths.'],
    knowledgeGaps:
      knowledgeGaps.length > 0
        ? knowledgeGaps
        : ['All six tracked self-assessment dimensions are currently at or above 60%.'],
    completedTraining: {
      lessonsCompleted,
      lessonsTotalLinked: linkedLessons.length,
      simulationsCompleted: simsCompleted,
      simulationsTotalLinked: linkedSims.length,
      assessmentsPassed: passedAssessments,
      assessmentsTotalLinked: linkedAssessments.length,
      skillModulesCompleted: skillsCompleted,
      skillModulesTotalLinked: linkedSkills.length,
    },
    recommendedLessonIds,
    recommendedSimulationIds,
    recommendedAssessmentIds,
    recommendedSkillModuleIds,
    nextMilestone,
    disclaimer:
      'Educational self-assessment only. Readiness scores reflect locally recorded learning progress and do not guarantee employment, interviews, compensation, or external professional credentials.',
  };
}

/**
 * Simple keyword-concept matching feedback for educational interview practice.
 * Clearly distinguishes automated keyword review from human recruiter evaluation.
 */
export function evaluateInterviewAnswer(
  answerText: string,
  keyConcepts: string[]
): { matchedConcepts: string[]; missedConcepts: string[]; feedbackSummary: string } {
  const lower = answerText.toLowerCase();
  const matched: string[] = [];
  const missed: string[] = [];

  for (const concept of keyConcepts) {
    // Extract meaningful tokens (len >= 4) to avoid brittle exact-phrase requirements
    const tokens = concept
      .toLowerCase()
      .split(/[^a-z0-9-]+/)
      .filter((t) => t.length >= 4 && !['with', 'that', 'this', 'from', 'into', 'when', 'your', 'they', 'have', 'such'].includes(t));
    const hit =
      lower.includes(concept.toLowerCase()) ||
      (tokens.length > 0 && tokens.some((tok) => lower.includes(tok)));
    if (hit) matched.push(concept);
    else missed.push(concept);
  }

  const wordCount = answerText.trim().split(/\s+/).filter(Boolean).length;
  let feedbackSummary = '';
  if (wordCount < 20) {
    feedbackSummary =
      'Your draft response is quite brief. Try structuring a fuller answer using context, the action you would take, and the outcome or verification step.';
  } else if (missed.length === 0) {
    feedbackSummary =
      'Strong conceptual coverage: your answer references all key concepts tracked for this practice question. Review pacing and clarity when speaking aloud.';
  } else if (matched.length >= Math.ceil(keyConcepts.length / 2)) {
    feedbackSummary = `Solid foundation covering ${matched.length} of ${keyConcepts.length} key concepts. Consider weaving in the remaining points below to strengthen completeness.`;
  } else {
    feedbackSummary = `Good start (${matched.length} of ${keyConcepts.length} tracked concepts mentioned). Review the example answer and key concepts below, then refine your response.`;
  }

  return { matchedConcepts: matched, missedConcepts: missed, feedbackSummary };
}
