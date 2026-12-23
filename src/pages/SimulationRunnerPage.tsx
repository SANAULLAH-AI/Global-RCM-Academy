import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  HelpCircle,
  Play,
  Save,
  ShieldCheck,
} from 'lucide-react';
import { getCategoryById, getSimulationBySlug } from '../data/trainingLab';
import { useLabProgress } from '../hooks/useLabProgress';
import {
  LAB_SKILL_LABELS,
  type SimulationAnswersMap,
  type SimulationAttemptReport,
  type StepScoreResult,
} from '../types/trainingLab';
import {
  isStepAnswered,
  scoreSimulationAttempt,
  scoreSimulationStep,
} from '../utils/trainingLabScoring';
import { ROUTES } from '../routes/routes';
import { LabWorkflowDiagram } from '../components/training-lab/LabWorkflowDiagrams';
import {
  FictionalRecordPanel,
  SimulationReportView,
  StepFeedbackBanner,
  StepTaskRenderer,
} from '../components/training-lab/SimulationBlocks';

type RunnerPhase = 'intro' | 'active' | 'report';

export function SimulationRunnerPage() {
  const { simSlug } = useParams<{ simSlug: string }>();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isLearnerContext = pathname.startsWith('/learner');
  const labBase = isLearnerContext ? ROUTES.learnerTrainingLab : ROUTES.trainingLab;

  const scenario = simSlug ? getSimulationBySlug(simSlug) : undefined;
  const { labState, saveInProgress, recordCompletedAttempt, clearInProgress } = useLabProgress();

  const saved = scenario ? labState.simulations[scenario.id] : undefined;

  const [phase, setPhase] = useState<RunnerPhase>('intro');
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<SimulationAnswersMap>({});
  const [checkedSteps, setCheckedSteps] = useState<Record<string, StepScoreResult>>({});
  const [showHint, setShowHint] = useState(false);
  const [showMobileRecord, setShowMobileRecord] = useState(false);
  const [report, setReport] = useState<SimulationAttemptReport | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setPhase('intro');
    setStepIndex(0);
    setAnswers({});
    setCheckedSteps({});
    setShowHint(false);
    setReport(null);
    setValidationError(null);
  }, [simSlug]);

  if (!scenario) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-navy-900">Simulation Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The requested Training Lab simulation could not be located.
        </p>
        <Link
          to={labBase}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-medium text-white hover:bg-navy-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return to Training Lab
        </Link>
      </div>
    );
  }

  const category = getCategoryById(scenario.categoryId);
  const currentStep = scenario.steps[stepIndex];
  const currentAnswer = currentStep ? answers[currentStep.id] : undefined;
  const currentCheck = currentStep ? checkedSteps[currentStep.id] : undefined;

  const seedInitialOrder = (nextAnswers: SimulationAnswersMap): SimulationAnswersMap => {
    const seeded = { ...nextAnswers };
    for (const s of scenario.steps) {
      if (s.task.kind === 'workflow-order' && !Array.isArray(seeded[s.id])) {
        seeded[s.id] = s.task.steps.map((item) => item.id);
      }
    }
    return seeded;
  };

  const handleStartFresh = () => {
    const initial = seedInitialOrder({});
    clearInProgress(scenario.id);
    setAnswers(initial);
    setCheckedSteps({});
    setStepIndex(0);
    setShowHint(false);
    setValidationError(null);
    setReport(null);
    setPhase('active');
    saveInProgress(scenario.id, 0, initial);
  };

  const handleResume = () => {
    const draft = saved?.inProgress;
    if (!draft) {
      handleStartFresh();
      return;
    }
    const seeded = seedInitialOrder(draft.answers);
    setAnswers(seeded);
    setStepIndex(Math.min(draft.currentStepIndex, scenario.steps.length - 1));
    setCheckedSteps({});
    setShowHint(false);
    setValidationError(null);
    setPhase('active');
  };

  const handleAnswerChange = (val: SimulationAnswersMap[string]) => {
    if (!currentStep) return;
    const next = { ...answers, [currentStep.id]: val };
    setAnswers(next);
    setValidationError(null);
    if (checkedSteps[currentStep.id]) {
      const updatedChecks = { ...checkedSteps };
      delete updatedChecks[currentStep.id];
      setCheckedSteps(updatedChecks);
    }
    saveInProgress(scenario.id, stepIndex, next);
  };

  const handleCheckStep = () => {
    if (!currentStep) return;
    if (!isStepAnswered(currentStep, answers[currentStep.id])) {
      setValidationError('Please complete your response for this step before checking.');
      return;
    }
    setValidationError(null);
    const result = scoreSimulationStep(currentStep, answers[currentStep.id]);
    setCheckedSteps((prev) => ({ ...prev, [currentStep.id]: result }));
  };

  const handleNextOrFinish = () => {
    if (!currentStep) return;
    if (!isStepAnswered(currentStep, answers[currentStep.id])) {
      setValidationError('Complete this step before advancing so your score reflects real work.');
      return;
    }
    setValidationError(null);

    if (stepIndex < scenario.steps.length - 1) {
      const nextIdx = stepIndex + 1;
      setStepIndex(nextIdx);
      setShowHint(false);
      saveInProgress(scenario.id, nextIdx, answers);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const finalReport = scoreSimulationAttempt(scenario, answers);
      recordCompletedAttempt(finalReport);
      setReport(finalReport);
      setPhase('report');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSaveAndExit = () => {
    saveInProgress(scenario.id, stepIndex, answers);
    navigate(labBase);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <Link to={labBase} className="inline-flex items-center gap-1 font-medium text-teal-800 hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Training Lab
        </Link>
        <span>/</span>
        <span>{category?.name}</span>
        <span>/</span>
        <span className="text-slate-800">Simulation {scenario.number}</span>
      </nav>

      {/* INTRO PHASE */}
      {phase === 'intro' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-mono font-semibold text-teal-700">
                SIM {scenario.number} · {scenario.difficulty}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {scenario.estimatedMinutes} min
              </span>
              <span className="text-slate-500">{scenario.steps.length} scored steps</span>
              {saved?.completed && (
                <span className="text-emerald-700 font-medium">
                  Best score: {saved.bestScore}% ({saved.attempts} attempt{saved.attempts === 1 ? '' : 's'})
                </span>
              )}
            </div>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              {scenario.title}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
              {scenario.introContext}
            </p>

            <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
              <p>{scenario.dataNotice}</p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <h2 className="text-sm font-semibold text-navy-900">Instructions</h2>
                <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-slate-600">
                  {scenario.instructions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </div>

              <div>
                <h2 className="text-sm font-semibold text-navy-900">Learning Objectives</h2>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                  {scenario.learningObjectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
              {saved?.inProgress ? (
                <>
                  <button
                    type="button"
                    onClick={handleResume}
                    className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800"
                  >
                    <Play className="h-4 w-4" aria-hidden="true" />
                    Resume at Step {saved.inProgress.currentStepIndex + 1}
                  </button>
                  <button
                    type="button"
                    onClick={handleStartFresh}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-navy-900 hover:bg-slate-50"
                  >
                    Restart Fresh
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleStartFresh}
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-navy-800"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  Start Simulation
                </button>
              )}

              {saved?.lastReport && (
                <button
                  type="button"
                  onClick={() => {
                    setReport(saved.lastReport ?? null);
                    setPhase('report');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  View Last Report ({saved.latestScore}%)
                </button>
              )}
            </div>
          </div>

          <LabWorkflowDiagram kind={scenario.workflowDiagram} />
        </div>
      )}

      {/* ACTIVE SIMULATION PHASE */}
      {phase === 'active' && currentStep && (
        <div className="space-y-5">
          {/* Progress header */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Simulation {scenario.number} · {scenario.title}
              </p>
              <p className="text-sm font-semibold text-navy-900">
                Step {stepIndex + 1} of {scenario.steps.length}: {currentStep.title}
              </p>
            </div>
            <button
              type="button"
              onClick={handleSaveAndExit}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              Save &amp; Exit
            </button>
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200" aria-label="Simulation progress">
            <div
              className="h-full rounded-full bg-teal-600 transition-all"
              style={{ width: `${((stepIndex + 1) / scenario.steps.length) * 100}%` }}
            />
          </div>

          {/* Mobile collapsible record */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setShowMobileRecord((prev) => !prev)}
              className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-navy-900"
            >
              <span>Reference Fictional Record</span>
              {showMobileRecord ? (
                <ChevronUp className="h-4 w-4 text-slate-500" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4 text-slate-500" aria-hidden="true" />
              )}
            </button>
            {showMobileRecord && (
              <div className="mt-2">
                <FictionalRecordPanel record={scenario.fictionalRecord} />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Desktop side panel */}
            <aside className="hidden lg:col-span-5 lg:block">
              <div className="sticky top-24">
                <FictionalRecordPanel record={scenario.fictionalRecord} />
              </div>
            </aside>

            {/* Task Panel */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <p className="text-xs font-medium text-teal-700">
                      Skill: {LAB_SKILL_LABELS[currentStep.skill]}
                    </p>
                    <h2 className="mt-0.5 text-lg font-semibold text-navy-900">
                      {currentStep.title}
                    </h2>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-slate-500">
                    {currentStep.points} pts
                  </span>
                </div>

                <StepTaskRenderer
                  step={currentStep}
                  value={currentAnswer}
                  onChange={handleAnswerChange}
                />

                {/* Hint toggle */}
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setShowHint((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-800 hover:underline"
                  >
                    <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {showHint ? 'Hide Hint' : 'Show Operational Hint'}
                  </button>
                  {showHint && (
                    <p className="mt-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
                      {currentStep.hint}
                    </p>
                  )}
                </div>

                {validationError && (
                  <p className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800" role="alert">
                    {validationError}
                  </p>
                )}

                {currentCheck && (
                  <div className="mt-4">
                    <StepFeedbackBanner result={currentCheck} />
                  </div>
                )}

                {/* Navigation Controls */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={stepIndex === 0}
                      onClick={() => {
                        setStepIndex((i) => Math.max(0, i - 1));
                        setShowHint(false);
                        setValidationError(null);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      Previous
                    </button>
                    <button
                      type="button"
                      onClick={handleCheckStep}
                      className="rounded-lg border border-teal-700 px-3.5 py-2 text-sm font-medium text-teal-800 hover:bg-teal-50"
                    >
                      Check Step
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleNextOrFinish}
                    className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-medium text-white hover:bg-navy-800"
                  >
                    {stepIndex === scenario.steps.length - 1 ? 'Submit & Score Report' : 'Next Step'}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* REPORT PHASE */}
      {phase === 'report' && report && (
        <SimulationReportView
          scenario={scenario}
          report={report}
          isLearnerContext={isLearnerContext}
          onRetry={handleStartFresh}
          backPath={labBase}
        />
      )}
    </div>
  );
}
