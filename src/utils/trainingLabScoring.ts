import type {
  LabSkillKey,
  SimulationAnswersMap,
  SimulationAttemptReport,
  SimulationScenario,
  SimulationStep,
  StepAnswerValue,
  StepScoreResult,
} from '../types/trainingLab';

function normalizeText(value: unknown): string {
  return typeof value === 'string' ? value.trim().toLowerCase().replace(/\s+/g, ' ') : '';
}

export function isStepAnswered(step: SimulationStep, answer: StepAnswerValue): boolean {
  if (answer === undefined) return false;
  switch (step.task.kind) {
    case 'checklist-defects':
    case 'multi-select':
      return Array.isArray(answer) && answer.length > 0;
    case 'form-fields': {
      if (typeof answer !== 'object' || Array.isArray(answer)) return false;
      const obj = answer as Record<string, string>;
      return step.task.fields.every((f) => Boolean(obj[f.id]?.trim()));
    }
    case 'numeric-calc':
      return typeof answer === 'number' ? !Number.isNaN(answer) : typeof answer === 'string' && answer.trim() !== '' && !Number.isNaN(Number(answer));
    case 'single-choice':
      return typeof answer === 'string' && answer.trim().length > 0;
    case 'workflow-order':
      return Array.isArray(answer) && answer.length === step.task.steps.length;
    default:
      return false;
  }
}

export function scoreSimulationStep(step: SimulationStep, answer: StepAnswerValue): StepScoreResult {
  const max = step.points;

  if (!isStepAnswered(step, answer)) {
    return {
      stepId: step.id,
      title: step.title,
      skill: step.skill,
      earned: 0,
      max,
      status: 'incorrect',
      feedback: 'No valid response was submitted for this step. Complete the required fields or selection before scoring.',
    };
  }

  switch (step.task.kind) {
    case 'single-choice': {
      const correct = answer === step.task.correctOptionId;
      return {
        stepId: step.id,
        title: step.title,
        skill: step.skill,
        earned: correct ? max : 0,
        max,
        status: correct ? 'correct' : 'incorrect',
        feedback: step.task.explanation,
      };
    }

    case 'multi-select': {
      const picked = new Set(Array.isArray(answer) ? answer : []);
      const expected = new Set(step.task.correctOptionIds);
      let hits = 0;
      let falsePositives = 0;
      for (const id of picked) {
        if (expected.has(id)) hits += 1;
        else falsePositives += 1;
      }
      const rawRatio = (hits - falsePositives * 0.5) / Math.max(1, expected.size);
      const earned = Math.max(0, Math.round(max * Math.max(0, Math.min(1, rawRatio))));
      const status =
        hits === expected.size && falsePositives === 0
          ? 'correct'
          : earned > 0
            ? 'partial'
            : 'incorrect';
      return {
        stepId: step.id,
        title: step.title,
        skill: step.skill,
        earned,
        max,
        status,
        feedback: `${status === 'correct' ? 'All correct selections identified. ' : `Matched ${hits}/${expected.size} required items with ${falsePositives} extra selection(s). `}${step.task.explanation}`,
      };
    }

    case 'checklist-defects': {
      const picked = new Set(Array.isArray(answer) ? answer : []);
      const defects = step.task.options.filter((o) => o.isDefect);
      const defectIds = new Set(defects.map((d) => d.id));
      let hits = 0;
      let falsePositives = 0;
      for (const id of picked) {
        if (defectIds.has(id)) hits += 1;
        else falsePositives += 1;
      }
      const ratio = (hits - falsePositives * 0.5) / Math.max(1, defectIds.size);
      const earned = Math.max(0, Math.round(max * Math.max(0, Math.min(1, ratio))));
      const status =
        hits === defectIds.size && falsePositives === 0
          ? 'correct'
          : earned > 0
            ? 'partial'
            : 'incorrect';
      const summary = defects.map((d) => `${d.label}: ${d.detail}`).join(' ');
      return {
        stepId: step.id,
        title: step.title,
        skill: step.skill,
        earned,
        max,
        status,
        feedback: `Detected ${hits}/${defectIds.size} actual issues (${falsePositives} false flag${falsePositives === 1 ? '' : 's'}). ${summary}`,
      };
    }

    case 'form-fields': {
      const values = (answer as Record<string, string>) ?? {};
      let matched = 0;
      const mismatchedLabels: string[] = [];
      for (const f of step.task.fields) {
        if (normalizeText(values[f.id]) === normalizeText(f.expectedValue)) {
          matched += 1;
        } else {
          mismatchedLabels.push(`${f.label} (expected "${f.expectedValue}")`);
        }
      }
      const earned = Math.round((matched / Math.max(1, step.task.fields.length)) * max);
      const status =
        matched === step.task.fields.length ? 'correct' : matched > 0 ? 'partial' : 'incorrect';
      return {
        stepId: step.id,
        title: step.title,
        skill: step.skill,
        earned,
        max,
        status,
        feedback:
          status === 'correct'
            ? 'All required fictional fields matched the source intake record accurately.'
            : `Matched ${matched}/${step.task.fields.length} fields. Review: ${mismatchedLabels.join('; ')}.`,
      };
    }

    case 'numeric-calc': {
      const numeric = typeof answer === 'number' ? answer : Number(String(answer).replace(/[$,\s]/g, ''));
      const diff = Math.abs(numeric - step.task.expectedValue);
      const correct = !Number.isNaN(numeric) && diff <= step.task.tolerance;
      return {
        stepId: step.id,
        title: step.title,
        skill: step.skill,
        earned: correct ? max : 0,
        max,
        status: correct ? 'correct' : 'incorrect',
        feedback: `${correct ? 'Calculation accurate. ' : `Expected approximately ${step.task.unitPrefix ?? ''}${step.task.expectedValue}. `}${step.task.explanation}`,
      };
    }

    case 'workflow-order': {
      const submitted = Array.isArray(answer) ? answer : [];
      const expected = step.task.correctOrder;
      let exactPos = 0;
      for (let i = 0; i < expected.length; i++) {
        if (submitted[i] === expected[i]) exactPos += 1;
      }
      const earned = Math.round((exactPos / Math.max(1, expected.length)) * max);
      const status = exactPos === expected.length ? 'correct' : exactPos > 0 ? 'partial' : 'incorrect';
      return {
        stepId: step.id,
        title: step.title,
        skill: step.skill,
        earned,
        max,
        status,
        feedback: `${exactPos}/${expected.length} steps placed in the correct position. ${step.task.explanation}`,
      };
    }
  }
}

export function scoreSimulationAttempt(
  scenario: SimulationScenario,
  answers: SimulationAnswersMap
): SimulationAttemptReport {
  const stepResults = scenario.steps.map((step) => scoreSimulationStep(step, answers[step.id]));
  const earnedPoints = stepResults.reduce((acc, r) => acc + r.earned, 0);
  const totalPoints = stepResults.reduce((acc, r) => acc + r.max, 0);
  const scorePercent = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;

  // Aggregate points per skill
  const skillTotals = new Map<LabSkillKey, { earned: number; max: number }>();
  for (const r of stepResults) {
    const prev = skillTotals.get(r.skill) ?? { earned: 0, max: 0 };
    skillTotals.set(r.skill, { earned: prev.earned + r.earned, max: prev.max + r.max });
  }

  const skillsDemonstrated: LabSkillKey[] = [];
  const skillsNeedsImprovement: LabSkillKey[] = [];
  for (const [skill, stats] of skillTotals.entries()) {
    const pct = stats.max > 0 ? stats.earned / stats.max : 0;
    if (pct >= 0.75) skillsDemonstrated.push(skill);
    else skillsNeedsImprovement.push(skill);
  }

  return {
    simulationId: scenario.id,
    completedAt: new Date().toISOString(),
    earnedPoints,
    totalPoints,
    scorePercent,
    passed: scorePercent >= 70,
    stepResults,
    skillsDemonstrated,
    skillsNeedsImprovement,
  };
}
