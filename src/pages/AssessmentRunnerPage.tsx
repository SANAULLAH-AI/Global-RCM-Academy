import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flag,
  Play,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useAssessmentStore, type SubmitOutcome } from '../hooks/useAssessmentStore';
import {
  ASSESSMENT_FORMAT_LABELS,
  QUESTION_TYPE_LABELS,
  type AssessmentAttempt,
} from '../types/assessment';
import { isAttemptExpired, isQuestionAnswered, scoreQuestion } from '../utils/assessmentScoring';
import { QuestionRenderer } from '../components/assessment/QuestionRenderer';
import { CertificateCard } from '../components/assessment/CertificateCard';
import { LEARNING_ENGINE_LESSONS } from '../data/lessons';
import { GLOSSARY_RECORDS } from '../data/glossary';
import { TRAINING_SIMULATIONS } from '../data/trainingLab';
import { useCmsStore } from '../hooks/useCmsStore';
import { isRecordPubliclyVisible } from '../utils/cmsWorkflow';
import { ROUTES } from '../routes/routes';

function formatTimer(seconds: number): string {
  const s = Math.max(0, seconds);
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function AssessmentRunnerPage() {
  const { assessmentSlug } = useParams<{ assessmentSlug: string }>();
  const { pathname } = useLocation();
  const isLearnerContext = pathname.startsWith('/learner');
  const hubPath = isLearnerContext ? ROUTES.learnerAssessments : ROUTES.assessments;
  const glossaryBase = isLearnerContext ? ROUTES.learnerGlossary : ROUTES.glossary;
  const labBase = isLearnerContext ? ROUTES.learnerTrainingLab : ROUTES.trainingLab;

  const {
    state,
    assessments,
    questionsById,
    categoriesById,
    getStandardAttemptCount,
    getRemainingAttempts,
    startAttempt,
    saveResponse,
    toggleFlagForReview,
    setCurrentQuestionIndex,
    submitAttempt,
    discardActiveAttempt,
  } = useAssessmentStore();

  const { state: cmsState } = useCmsStore();
  const assessment = assessments.find((a) => a.slug === assessmentSlug);
  const isPublishedPublic = assessment
    ? assessment.status === 'published' && isRecordPubliclyVisible(assessment.id, cmsState.records)
    : false;
  const activeAttempt = assessment ? state.activeAttempts[assessment.id] : undefined;

  const [lastOutcome, setLastOutcome] = useState<SubmitOutcome | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [showPracticeFeedback, setShowPracticeFeedback] = useState(false);
  const autoSubmittedRef = useRef<string | null>(null);

  useEffect(() => {
    setLastOutcome(null);
    setConfirmOpen(false);
    setStartError(null);
    setShowPracticeFeedback(false);
  }, [assessmentSlug]);

  // Authoritative timer anchored to expiresAt timestamp
  useEffect(() => {
    if (!assessment || !activeAttempt || !activeAttempt.expiresAt || activeAttempt.status === 'submitted') {
      setSecondsLeft(null);
      return;
    }

    const tick = () => {
      const remainingMs = Date.parse(activeAttempt.expiresAt!) - Date.now();
      const secs = Math.max(0, Math.ceil(remainingMs / 1000));
      setSecondsLeft(secs);

      if (isAttemptExpired(activeAttempt, Date.now()) && autoSubmittedRef.current !== activeAttempt.attemptId) {
        autoSubmittedRef.current = activeAttempt.attemptId;
        const outcome = submitAttempt(assessment.id, `sub-${activeAttempt.attemptId}-exp`, true);
        if (outcome) {
          setConfirmOpen(false);
          setLastOutcome(outcome);
        }
      }
    };

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [assessment, activeAttempt, submitAttempt]);

  const currentQuestion = useMemo(() => {
    if (!activeAttempt) return undefined;
    const qid = activeAttempt.questionOrder[activeAttempt.currentQuestionIndex];
    return qid ? questionsById.get(qid) : undefined;
  }, [activeAttempt, questionsById]);

  if (!assessment || !isPublishedPublic) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-navy-900">
          {assessment ? 'Assessment Not Currently Published' : 'Assessment Not Found'}
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          {assessment
            ? 'This assessment is not currently available for public viewing while editorial review or maintenance is in progress.'
            : 'The requested assessment could not be located.'}
        </p>
        <Link
          to={hubPath}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-medium text-white hover:bg-[#132D52]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Assessments
        </Link>
      </div>
    );
  }

  const usedStandard = getStandardAttemptCount(assessment.id);
  const remainingStandard = getRemainingAttempts(assessment);
  const recentCompleted = state.completedAttempts.find((a) => a.assessmentId === assessment.id);

  const handleStart = (mode: 'standard' | 'practice' | 'retry-incorrect', subset?: string[]) => {
    setStartError(null);
    setLastOutcome(null);
    setShowPracticeFeedback(false);
    const res = startAttempt(assessment, mode, subset);
    if (!res.ok) {
      setStartError(res.reason ?? 'Unable to start assessment.');
    }
  };

  const handleConfirmedSubmit = () => {
    if (!activeAttempt) return;
    const outcome = submitAttempt(assessment.id, `sub-${activeAttempt.attemptId}`, false);
    setConfirmOpen(false);
    if (outcome) {
      setLastOutcome(outcome);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // RESULT & REVIEW VIEW
  if (lastOutcome) {
    const { attempt, result, certificateIssued } = lastOutcome;
    const incorrectIds = result.questionBreakdown
      .filter((b) => b.status !== 'correct')
      .map((b) => b.questionId);

    const recLessons = result.recommendedLessonIds
      .map((id) => LEARNING_ENGINE_LESSONS.find((l) => l.lessonId === id))
      .filter((l): l is NonNullable<typeof l> => Boolean(l));

    const recGlossary = result.recommendedGlossaryIds
      .map((id) => GLOSSARY_RECORDS.find((g) => g.id === id))
      .filter((g): g is NonNullable<typeof g> => Boolean(g));

    const recSims = result.recommendedSimulationIds
      .map((id) => TRAINING_SIMULATIONS.find((s) => s.id === id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));

    return (
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
          <Link to={hubPath} className="inline-flex items-center gap-1 font-medium text-teal-800 hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Assessments
          </Link>
          <span className="mx-2">/</span>
          <span className="text-slate-800">{assessment.title} — Results</span>
        </nav>

        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                {attempt.mode === 'standard' ? 'Official Attempt Result' : `${attempt.mode} Mode Result`}
                {result.expiredAutoSubmit ? ' · Auto-Submitted on Timer Expiration' : ''}
              </p>
              <h1 className="mt-1 text-2xl font-bold text-navy-900">{assessment.title}</h1>
              <p className="mt-1 text-sm text-slate-600">
                {result.passed
                  ? `Passing criterion met (${assessment.passingPercentage}% required).`
                  : `Below passing threshold (${assessment.passingPercentage}% required). Review explanations below and retry.`}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="font-mono text-4xl font-bold tabular-nums text-navy-900">
                {result.percentage}%
              </p>
              <p className="mt-0.5 text-xs tabular-nums text-slate-500">
                {result.totalScore} / {result.maxScore} marks ·{' '}
                <strong className={result.passed ? 'text-emerald-700' : 'text-rose-700'}>
                  {result.passed ? 'Passed' : 'Not Passed'}
                </strong>
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 text-center text-xs">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-slate-500">Correct</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-emerald-700">{result.correctCount}</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-slate-500">Partial</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-amber-700">{result.partialCount}</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-slate-500">Incorrect / Blank</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-rose-700">
                {result.incorrectCount + result.unansweredCount}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-slate-500">Time Taken</p>
              <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-navy-900">
                {formatTimer(result.timeTakenSeconds)}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {incorrectIds.length > 0 && (
              <button
                type="button"
                onClick={() => handleStart('retry-incorrect', incorrectIds)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-medium text-white hover:bg-[#132D52] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Retry {incorrectIds.length} Missed Question{incorrectIds.length === 1 ? '' : 's'}
              </button>
            )}
            <Link
              to={hubPath}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-navy-900 hover:bg-slate-50"
            >
              Back to Assessments
            </Link>
          </div>
        </div>

        {/* Newly Issued Certificate */}
        {certificateIssued && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-teal-800">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Educational Completion Certificate Issued!</span>
            </div>
            <CertificateCard certificate={certificateIssued} />
          </div>
        )}

        {/* Category & Difficulty Breakdown */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-navy-900">Category-Wise Performance</h2>
            <div className="mt-3 space-y-2.5">
              {result.categoryBreakdown.map((slice) => (
                <div key={slice.key}>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-700">{slice.label}</span>
                    <span className="font-mono tabular-nums text-slate-600">{slice.percentage}%</span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-teal-600" style={{ width: `${slice.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-navy-900">Difficulty-Wise Performance</h2>
            <div className="mt-3 space-y-2.5">
              {result.difficultyBreakdown.map((slice) => (
                <div key={slice.key}>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-700">{slice.label}</span>
                    <span className="font-mono tabular-nums text-slate-600">
                      {slice.percentage}% ({slice.correctCount}/{slice.totalCount} exact)
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-navy-900/75" style={{ width: `${slice.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommendations */}
        {(recLessons.length > 0 || recGlossary.length > 0 || recSims.length > 0) && (
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-navy-900">Recommended Study Next Steps</h2>
            <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3 text-xs">
              <div>
                <p className="font-semibold text-slate-700 mb-1.5">Lessons</p>
                {recLessons.length === 0 ? (
                  <p className="text-slate-400">None flagged</p>
                ) : (
                  <ul className="space-y-1">
                    {recLessons.map((l) => (
                      <li key={l.lessonId}>
                        <Link to={`${ROUTES.learningEngine}/${l.slug}`} className="text-teal-800 hover:underline">
                          {l.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div>
                <p className="font-semibold text-slate-700 mb-1.5">Glossary Terms</p>
                {recGlossary.length === 0 ? (
                  <p className="text-slate-400">None flagged</p>
                ) : (
                  <ul className="space-y-1">
                    {recGlossary.slice(0, 6).map((g) => (
                      <li key={g.id}>
                        <Link to={`${glossaryBase}/${g.slug}`} className="text-teal-800 hover:underline">
                          {g.term}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div>
                <p className="font-semibold text-slate-700 mb-1.5">Practical Simulations</p>
                {recSims.length === 0 ? (
                  <p className="text-slate-400">None flagged</p>
                ) : (
                  <ul className="space-y-1">
                    {recSims.map((s) => (
                      <li key={s.id}>
                        <Link to={`${labBase}/${s.slug}`} className="text-teal-800 hover:underline">
                          Sim {s.number}: {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Detailed Question Review */}
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-semibold text-navy-900">Detailed Answer Review</h2>
          <div className="mt-4 space-y-4">
            {result.questionBreakdown.map((item, idx) => {
              const q = questionsById.get(item.questionId);
              if (!q) return null;
              const Icon =
                item.status === 'correct'
                  ? CheckCircle2
                  : item.status === 'partial'
                    ? AlertCircle
                    : XCircle;
              const tone =
                item.status === 'correct'
                  ? 'border-emerald-200 bg-emerald-50/40'
                  : item.status === 'partial'
                    ? 'border-amber-200 bg-amber-50/40'
                    : 'border-rose-200 bg-rose-50/40';
              return (
                <div key={item.questionId} className={`rounded-lg border p-4 ${tone}`}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-start gap-2">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-slate-800" aria-hidden="true" />
                      <p className="text-sm font-semibold text-navy-900">
                        Q{idx + 1}. {q.prompt}
                      </p>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-slate-700">
                      {item.earnedMarks} / {item.maxMarks} marks
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-700">
                    <strong>Expected Answer:</strong> {item.expectedSummary}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    <strong>Explanation:</strong> {item.explanation}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    <strong>Common Mistake:</strong> {item.commonMistake}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // INTRO / START SCREEN
  if (!activeAttempt) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 text-xs text-slate-500">
          <Link to={hubPath} className="inline-flex items-center gap-1 font-medium text-teal-800 hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Assessments
          </Link>
          <span className="mx-2">/</span>
          <span className="text-slate-800">Assessment {assessment.number}</span>
        </nav>

        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <p className="font-mono text-xs font-semibold text-teal-700">
            ASMT {assessment.number} · {ASSESSMENT_FORMAT_LABELS[assessment.format]}
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
            {assessment.title}
          </h1>
          <p className="mt-2 text-base leading-relaxed text-slate-600">{assessment.description}</p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-slate-100 py-4 text-sm sm:grid-cols-4">
            <div>
              <dt className="text-xs text-slate-500">Questions / Marks</dt>
              <dd className="mt-0.5 font-mono font-semibold tabular-nums text-navy-900">
                {assessment.selectionRules.questionIds.length} / {assessment.totalMarks}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Passing Score</dt>
              <dd className="mt-0.5 font-mono font-semibold tabular-nums text-navy-900">
                {assessment.passingPercentage}%
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Time Limit</dt>
              <dd className="mt-0.5 font-semibold text-navy-900">
                {assessment.timeLimitMinutes ? `${assessment.timeLimitMinutes} min timed` : 'Untimed'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Attempts Left</dt>
              <dd className="mt-0.5 font-mono font-semibold tabular-nums text-navy-900">
                {remainingStandard === null ? 'Unlimited' : `${remainingStandard} / ${assessment.maxAttempts}`}
              </dd>
            </div>
          </dl>

          <div className="mt-5">
            <h2 className="text-sm font-semibold text-navy-900">Instructions</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-600">
              {assessment.instructions.map((ins) => (
                <li key={ins}>{ins}</li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
            <p>{assessment.sourceNote}</p>
          </div>

          {startError && (
            <p className="mt-4 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-800" role="alert">
              {startError}
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={remainingStandard === 0}
              onClick={() => handleStart('standard')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#132D52] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              {usedStandard > 0 ? 'Start New Attempt' : 'Start Assessment'}
            </button>

            {assessment.allowPracticeImmediateFeedback && (
              <button
                type="button"
                onClick={() => handleStart('practice')}
                className="inline-flex items-center gap-2 rounded-lg border border-teal-700 px-5 py-2.5 text-sm font-medium text-teal-800 hover:bg-teal-50 cursor-pointer"
              >
                Practice Mode (Instant Feedback)
              </button>
            )}

            {recentCompleted?.result && (
              <button
                type="button"
                onClick={() =>
                  setLastOutcome({
                    duplicateBlocked: false,
                    attempt: recentCompleted as AssessmentAttempt,
                    result: recentCompleted.result!,
                  })
                }
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Review Latest ({recentCompleted.result.percentage}%)
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ACTIVE EXAM RUNNER
  const totalQ = activeAttempt.questionOrder.length;
  const answeredCount = activeAttempt.questionOrder.filter((id) => {
    const q = questionsById.get(id);
    return q ? isQuestionAnswered(q, activeAttempt.responses[id]?.answer) : false;
  }).length;
  const flaggedCount = activeAttempt.questionOrder.filter(
    (id) => activeAttempt.responses[id]?.flaggedForReview
  ).length;
  const currentResp = currentQuestion ? activeAttempt.responses[currentQuestion.id] : undefined;
  const practiceResult =
    showPracticeFeedback && currentQuestion
      ? scoreQuestion(currentQuestion, currentResp?.answer)
      : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Top Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5">
        <div>
          <p className="text-xs font-medium text-slate-500">
            {assessment.title} · {activeAttempt.mode} mode
          </p>
          <p className="text-sm font-semibold text-navy-900 tabular-nums">
            Question {activeAttempt.currentQuestionIndex + 1} of {totalQ} · {answeredCount} answered
            {flaggedCount > 0 ? ` · ${flaggedCount} flagged` : ''}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {secondsLeft !== null && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-sm font-semibold tabular-nums ${
                secondsLeft < 180
                  ? 'border-rose-300 bg-rose-50 text-rose-800'
                  : 'border-slate-200 bg-slate-50 text-navy-900'
              }`}
              aria-live="polite"
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              {formatTimer(secondsLeft)}
            </span>
          )}
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132D52] cursor-pointer"
          >
            Submit Assessment
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Main Question Area */}
        <div className="lg:col-span-8">
          {currentQuestion && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs text-slate-500">
                <span>
                  {QUESTION_TYPE_LABELS[currentQuestion.type]} · {currentQuestion.difficulty} ·{' '}
                  {categoriesById.get(currentQuestion.categoryId)?.name}
                </span>
                <div className="flex items-center gap-3">
                  <span className="font-mono tabular-nums">
                    {currentQuestion.marks} mark{currentQuestion.marks === 1 ? '' : 's'}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleFlagForReview(assessment.id, currentQuestion.id)}
                    className={`inline-flex items-center gap-1 font-medium cursor-pointer ${
                      currentResp?.flaggedForReview ? 'text-amber-700' : 'text-slate-500 hover:text-navy-900'
                    }`}
                  >
                    <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                    {currentResp?.flaggedForReview ? 'Flagged' : 'Mark for Review'}
                  </button>
                </div>
              </div>

              <QuestionRenderer
                question={currentQuestion}
                value={currentResp?.answer}
                optionOrder={activeAttempt.optionOrders[currentQuestion.id]}
                onChange={(val) => {
                  saveResponse(assessment.id, currentQuestion.id, val);
                  setShowPracticeFeedback(false);
                }}
              />

              {practiceResult && (
                <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed">
                  <p className="font-semibold text-navy-900">
                    {practiceResult.status === 'correct'
                      ? 'Correct!'
                      : practiceResult.status === 'partial'
                        ? `Partially Correct (${practiceResult.earnedMarks}/${practiceResult.maxMarks})`
                        : 'Review Needed'}{' '}
                    — Expected: {practiceResult.expectedSummary}
                  </p>
                  <p className="mt-1 text-slate-700">{practiceResult.explanation}</p>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={activeAttempt.currentQuestionIndex === 0}
                    onClick={() => {
                      setCurrentQuestionIndex(assessment.id, activeAttempt.currentQuestionIndex - 1);
                      setShowPracticeFeedback(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Previous
                  </button>
                  {activeAttempt.mode === 'practice' && (
                    <button
                      type="button"
                      onClick={() => setShowPracticeFeedback((p) => !p)}
                      className="rounded-lg border border-teal-700 px-3.5 py-2 text-sm font-medium text-teal-800 hover:bg-teal-50 cursor-pointer"
                    >
                      Check Answer
                    </button>
                  )}
                </div>

                {activeAttempt.currentQuestionIndex < totalQ - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentQuestionIndex(assessment.id, activeAttempt.currentQuestionIndex + 1);
                      setShowPracticeFeedback(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-medium text-white hover:bg-[#132D52] cursor-pointer"
                  >
                    Next
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmOpen(true)}
                    className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 cursor-pointer"
                  >
                    Review &amp; Submit
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Question Palette Sidebar */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-navy-900">Question Palette</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Autosaved continuously to your browser. Jump to any question below.
            </p>
            <div className="mt-4 grid grid-cols-5 gap-2">
              {activeAttempt.questionOrder.map((qid, idx) => {
                const q = questionsById.get(qid);
                const resp = activeAttempt.responses[qid];
                const answered = q ? isQuestionAnswered(q, resp?.answer) : false;
                const flagged = Boolean(resp?.flaggedForReview);
                const isCurrent = idx === activeAttempt.currentQuestionIndex;
                return (
                  <button
                    key={qid}
                    type="button"
                    onClick={() => {
                      setCurrentQuestionIndex(assessment.id, idx);
                      setShowPracticeFeedback(false);
                    }}
                    aria-label={`Jump to question ${idx + 1}${answered ? ' (answered)' : ''}${flagged ? ' (flagged)' : ''}`}
                    className={`rounded-md border py-2 font-mono text-xs font-semibold tabular-nums transition cursor-pointer ${
                      isCurrent
                        ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                        : flagged
                          ? 'border-amber-400 bg-amber-50 text-amber-900'
                          : answered
                            ? 'border-teal-500 bg-teal-50 text-teal-900'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-3 text-[11px] text-slate-500">
              <span>■ Navy: Current</span>
              <span className="text-teal-800">■ Teal: Answered</span>
              <span className="text-amber-800">■ Amber: Flagged</span>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
              <Link to={hubPath} className="text-xs font-medium text-teal-800 hover:underline">
                Save &amp; Resume Later
              </Link>
              <button
                type="button"
                onClick={() => discardActiveAttempt(assessment.id)}
                className="text-xs font-medium text-slate-400 hover:text-rose-700 cursor-pointer"
              >
                Discard
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Confirmation Dialog */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm assessment submission"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <h2 className="text-lg font-bold text-navy-900">Submit Assessment?</h2>
            <p className="mt-2 text-sm text-slate-600">
              You have answered <strong>{answeredCount}</strong> of <strong>{totalQ}</strong>{' '}
              questions.
              {totalQ - answeredCount > 0 &&
                ` ${totalQ - answeredCount} unanswered question(s) will receive 0 marks.`}
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Keep Reviewing
              </button>
              <button
                type="button"
                onClick={handleConfirmedSubmit}
                className="rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-medium text-white hover:bg-[#132D52] cursor-pointer"
              >
                Confirm &amp; Score
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
