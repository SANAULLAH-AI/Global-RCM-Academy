import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Play,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { QUESTION_CATEGORIES } from '../data/assessments';
import { useAssessmentStore } from '../hooks/useAssessmentStore';
import { useCmsStore } from '../hooks/useCmsStore';
import {
  ASSESSMENT_FORMAT_LABELS,
  QUESTION_TYPE_LABELS,
  type DifficultyLevel,
  type QuestionType,
} from '../types/assessment';
import { isRecordPubliclyVisible } from '../utils/cmsWorkflow';
import { ROUTES } from '../routes/routes';

type HubTab = 'assessments' | 'question-bank' | 'history';

export function AssessmentsHubPage() {
  const { pathname } = useLocation();
  const isLearnerContext = pathname.startsWith('/learner');
  const basePath = isLearnerContext ? ROUTES.learnerAssessments : ROUTES.assessments;

  const { state, assessments, questions, categoriesById, getStandardAttemptCount, getRemainingAttempts } =
    useAssessmentStore();

  const [tab, setTab] = useState<HubTab>('assessments');
  const [qSearch, setQSearch] = useState('');
  const [qCategory, setQCategory] = useState('all');
  const [qType, setQType] = useState<'all' | QuestionType>('all');
  const [qDifficulty, setQDifficulty] = useState<'all' | DifficultyLevel>('all');
  const { state: cmsState } = useCmsStore();
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [page, setPage] = useState(1);

  const publishedAssessments = useMemo(
    () =>
      assessments.filter(
        (a) => a.status === 'published' && isRecordPubliclyVisible(a.id, cmsState.records)
      ),
    [assessments, cmsState.records]
  );

  const analytics = useMemo(() => {
    const completedIds = new Set<string>();
    const bestByAssessment = new Map<string, number>();
    const latestByAssessment = new Map<string, number>();
    const passedIds = new Set<string>();

    for (const att of state.completedAttempts) {
      if (!att.result) continue;
      completedIds.add(att.assessmentId);
      if (!latestByAssessment.has(att.assessmentId)) {
        latestByAssessment.set(att.assessmentId, att.result.percentage);
      }
      const prevBest = bestByAssessment.get(att.assessmentId) ?? 0;
      if (att.result.percentage > prevBest) {
        bestByAssessment.set(att.assessmentId, att.result.percentage);
      }
      if (att.result.passed) passedIds.add(att.assessmentId);
    }

    // Domain/category mastery across all completed attempts
    const catTotals = new Map<string, { earned: number; max: number }>();
    for (const att of state.completedAttempts) {
      if (!att.result) continue;
      for (const slice of att.result.categoryBreakdown) {
        const prev = catTotals.get(slice.key) ?? { earned: 0, max: 0 };
        catTotals.set(slice.key, {
          earned: prev.earned + slice.earned,
          max: prev.max + slice.max,
        });
      }
    }

    const domainMastery = QUESTION_CATEGORIES.map((cat) => {
      const stats = catTotals.get(cat.id);
      return {
        id: cat.id,
        name: cat.name,
        pct: stats && stats.max > 0 ? Math.round((stats.earned / stats.max) * 100) : null,
      };
    });

    const pending = publishedAssessments.filter((a) => !passedIds.has(a.id));

    return {
      completedCount: completedIds.size,
      passedCount: passedIds.size,
      bestByAssessment,
      latestByAssessment,
      passedIds,
      domainMastery,
      pending,
    };
  }, [state.completedAttempts, publishedAssessments]);

  const filteredQuestions = useMemo(() => {
    const q = qSearch.trim().toLowerCase();
    return questions.filter((item) => {
      if (qCategory !== 'all' && item.categoryId !== qCategory) return false;
      if (qType !== 'all' && item.type !== qType) return false;
      if (qDifficulty !== 'all' && item.difficulty !== qDifficulty) return false;
      if (verifiedOnly && item.reviewStatus !== 'verified') return false;
      if (q) {
        const hay = `${item.prompt} ${item.topic} ${item.learningObjective} ${item.explanation}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [questions, qSearch, qCategory, qType, qDifficulty, verifiedOnly]);

  const pageSize = 15;
  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pagedQuestions = filteredQuestions.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>Assessment Engine</span>
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Assessments, Question Bank &amp; Certificates
          </h1>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            Verify understanding across 5 structured assessments and {questions.length} original
            validated questions with partial credit scoring, timed exam mode, detailed review, and
            educational completion certificates.
          </p>
        </div>

        <Link
          to={ROUTES.certificateVerify}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-navy-900 hover:bg-slate-50 md:self-auto"
        >
          <Award className="h-4 w-4 text-teal-700" aria-hidden="true" />
          Verify Certificate ID
        </Link>
      </div>

      {/* Notice */}
      <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
        <p>
          <strong className="font-semibold text-navy-900">Educational Assessment System:</strong>{' '}
          Original practice and completion evaluations only—not an AAPC, AHIMA, university, or
          government certification exam. Attempts, analytics, and certificates save locally under{' '}
          <code className="font-mono text-[11px]">global-rcm-academy-assessments-v1</code>.
        </p>
      </div>

      {/* Summary KPIs */}
      <section aria-label="Assessment metrics" className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Assessments Passed</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-navy-900">
            {analytics.passedCount} / {publishedAssessments.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Total Attempts Logged</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-navy-900">
            {state.completedAttempts.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Question Bank Items</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-navy-900">
            {questions.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Certificates Issued</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-navy-900">
            {state.certificates.length}
          </p>
        </div>
      </section>

      {/* Tabs */}
      <div className="mt-7 inline-flex rounded-lg bg-slate-200/70 p-1">
        {[
          { id: 'assessments' as HubTab, label: `Assessments (${publishedAssessments.length})` },
          { id: 'question-bank' as HubTab, label: `Question Bank (${questions.length})` },
          { id: 'history' as HubTab, label: 'History & Mastery' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-md px-4 py-2 text-sm font-medium transition cursor-pointer whitespace-nowrap ${
              tab === item.id ? 'bg-white text-navy-900 shadow-xs' : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Assessments */}
      {tab === 'assessments' && (
        <div className="mt-6 space-y-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {publishedAssessments.map((asmt) => {
              const active = state.activeAttempts[asmt.id];
              const used = getStandardAttemptCount(asmt.id);
              const remaining = getRemainingAttempts(asmt);
              const best = analytics.bestByAssessment.get(asmt.id);
              const passed = analytics.passedIds.has(asmt.id);

              return (
                <article
                  key={asmt.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-teal-700">
                        ASMT {asmt.number} · {ASSESSMENT_FORMAT_LABELS[asmt.format]}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {asmt.timeLimitMinutes
                          ? `${asmt.timeLimitMinutes} min timed`
                          : `${asmt.estimatedMinutes} min est.`}
                      </span>
                    </div>

                    <h2 className="mt-2 text-lg font-semibold text-navy-900">{asmt.title}</h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {asmt.difficultyLabel} · {asmt.selectionRules.questionIds.length} questions · Pass:{' '}
                      {asmt.passingPercentage}% · {asmt.totalMarks} marks
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{asmt.description}</p>

                    <div className="mt-3 text-xs text-slate-500">
                      {asmt.maxAttempts
                        ? `Standard attempts: ${used}/${asmt.maxAttempts} (${remaining} left)`
                        : `Attempts taken: ${used}`}
                      {asmt.certificateEligible && ' · Certificate eligible on pass'}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <div className="text-xs font-medium">
                      {active ? (
                        <span className="text-teal-800">
                          In progress (Q{active.currentQuestionIndex + 1}/{active.questionOrder.length})
                        </span>
                      ) : passed ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Passed · Best {best}%
                        </span>
                      ) : best !== undefined ? (
                        <span className="text-amber-800">Best score {best}% (Review recommended)</span>
                      ) : (
                        <span className="text-slate-500">Not yet attempted</span>
                      )}
                    </div>
                    <Link
                      to={`${basePath}/${asmt.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:underline"
                    >
                      {active ? (
                        <>
                          Resume <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          {best !== undefined ? 'Open / Retake' : 'Start Assessment'}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </>
                      )}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <h3 className="text-sm font-semibold text-navy-900">
              Supported Assessment Engine Formats (8 Reusable Templates)
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              New assessments can be configured without adding page components across: Lesson
              Knowledge Checks, Topic Quizzes, Domain Assessments, Learning Path Assessments,
              Practical Training Lab Evaluations, Timed Practice Exams, Comprehensive Mock Exams,
              and Final Course Assessments.
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: Question Bank */}
      {tab === 'question-bank' && (
        <div className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-12">
            <div className="relative md:col-span-4">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={qSearch}
                onChange={(e) => {
                  setQSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search question statements or objectives..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={qCategory}
                onChange={(e) => {
                  setQCategory(e.target.value);
                  setPage(1);
                }}
                aria-label="Filter by category"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="all">All Categories</option>
                {QUESTION_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={qType}
                onChange={(e) => {
                  setQType(e.target.value as 'all' | QuestionType);
                  setPage(1);
                }}
                aria-label="Filter by question type"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="all">All 8 Question Types</option>
                {(Object.keys(QUESTION_TYPE_LABELS) as QuestionType[]).map((t) => (
                  <option key={t} value={t}>
                    {QUESTION_TYPE_LABELS[t]}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={qDifficulty}
                onChange={(e) => {
                  setQDifficulty(e.target.value as 'all' | DifficultyLevel);
                  setPage(1);
                }}
                aria-label="Filter by difficulty"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="all">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <p>
              Showing {pagedQuestions.length} of {filteredQuestions.length} questions (Page {safePage} of {totalPages})
            </p>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(e) => {
                  setVerifiedOnly(e.target.checked);
                  setPage(1);
                }}
                className="rounded border-slate-300 text-[#0F766E] focus:ring-[#0F766E]"
              />
              <span>Show verified questions only</span>
            </label>
          </div>

          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {pagedQuestions.map((item) => (
              <div key={item.id} className="p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    <strong className="font-mono text-navy-900">{item.id}</strong> ·{' '}
                    {QUESTION_TYPE_LABELS[item.type]} · {item.difficulty} ·{' '}
                    {categoriesById.get(item.categoryId)?.name}
                  </span>
                  <span className="font-mono tabular-nums">
                    {item.marks} mark{item.marks === 1 ? '' : 's'} · {item.reviewStatus}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-navy-900">{item.prompt}</p>
                <p className="mt-1 text-xs text-slate-600">
                  <strong className="text-slate-700">Objective:</strong> {item.learningObjective}
                </p>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                Previous Page
              </button>
              <span className="font-mono text-xs text-slate-600">
                Page {safePage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                Next Page
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: History & Mastery */}
      {tab === 'history' && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="text-sm font-semibold text-navy-900">Category / Domain Mastery</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Aggregated across your completed local assessment attempts.
              </p>
              <div className="mt-4 space-y-3">
                {analytics.domainMastery.map((dom) => (
                  <div key={dom.id}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-700">{dom.name}</span>
                      <span className="font-mono tabular-nums text-slate-600">
                        {dom.pct === null ? '—' : `${dom.pct}%`}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${
                          dom.pct !== null && dom.pct >= 75 ? 'bg-teal-600' : 'bg-navy-900/70'
                        }`}
                        style={{ width: `${dom.pct ?? 0}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {analytics.pending.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h2 className="text-sm font-semibold text-navy-900">Recommended Next Assessments</h2>
                <ul className="mt-3 divide-y divide-slate-100">
                  {analytics.pending.slice(0, 3).map((a) => (
                    <li key={a.id} className="flex items-center justify-between gap-2 py-2.5 text-sm">
                      <span className="text-slate-800">{a.title}</span>
                      <Link
                        to={`${basePath}/${a.slug}`}
                        className="text-xs font-semibold text-teal-800 hover:underline shrink-0"
                      >
                        Start →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="text-sm font-semibold text-navy-900">Completed Attempt History</h2>
              {state.completedAttempts.length === 0 ? (
                <p className="mt-3 text-sm text-slate-500">
                  No attempts submitted yet. Complete any assessment to populate your analytics and
                  attempt history.
                </p>
              ) : (
                <div className="mt-4 divide-y divide-slate-100">
                  {state.completedAttempts.map((att) => {
                    const asmt = assessments.find((a) => a.id === att.assessmentId);
                    const res = att.result;
                    if (!res) return null;
                    return (
                      <div key={att.attemptId} className="flex flex-wrap items-center justify-between gap-3 py-3.5 text-sm">
                        <div>
                          <p className="font-semibold text-navy-900">
                            {asmt?.title ?? att.assessmentId}
                          </p>
                          <p className="text-xs text-slate-500">
                            {att.submittedAt?.slice(0, 10)} · {att.mode} mode ·{' '}
                            {res.correctCount}/{att.questionOrder.length} exact ·{' '}
                            {Math.round(res.timeTakenSeconds / 60)}m {res.timeTakenSeconds % 60}s
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-base font-bold tabular-nums text-navy-900">
                            {res.percentage}%
                          </p>
                          <p
                            className={`text-xs font-medium ${
                              res.passed ? 'text-emerald-700' : 'text-amber-800'
                            }`}
                          >
                            {res.passed ? 'Passed' : 'Needs Review'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
