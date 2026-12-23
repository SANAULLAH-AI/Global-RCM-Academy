import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Clock,
  FlaskConical,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { LAB_CATEGORIES, TRAINING_SIMULATIONS, getCategoryById } from '../data/trainingLab';
import { useLabProgress } from '../hooks/useLabProgress';
import { LAB_SKILL_LABELS, type LabDifficulty, type LabSkillKey } from '../types/trainingLab';
import { ROUTES } from '../routes/routes';
import { LabWorkflowDiagram } from '../components/training-lab/LabWorkflowDiagrams';

type StatusFilter = 'all' | 'not-started' | 'in-progress' | 'completed';

export function TrainingLabPage() {
  const { pathname } = useLocation();
  const isLearnerContext = pathname.startsWith('/learner');
  const labBase = isLearnerContext ? ROUTES.learnerTrainingLab : ROUTES.trainingLab;

  const { labState } = useLabProgress();

  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState<'all' | LabDifficulty>('all');
  const [categoryId, setCategoryId] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [showWorkflow, setShowWorkflow] = useState(false);

  const summary = useMemo(() => {
    const records = Object.values(labState.simulations);
    const completed = records.filter((r) => r.completed).length;
    const totalAttempts = records.reduce((acc, r) => acc + r.attempts, 0);
    const completedScores = records.filter((r) => r.completed).map((r) => r.bestScore);
    const averageBest =
      completedScores.length > 0
        ? Math.round(completedScores.reduce((a, b) => a + b, 0) / completedScores.length)
        : 0;

    // Aggregate skill mastery across latest reports
    const skillMap = new Map<LabSkillKey, { earned: number; max: number }>();
    for (const r of records) {
      if (!r.lastReport) continue;
      for (const s of r.lastReport.stepResults) {
        const prev = skillMap.get(s.skill) ?? { earned: 0, max: 0 };
        skillMap.set(s.skill, { earned: prev.earned + s.earned, max: prev.max + s.max });
      }
    }

    const skills = (Object.keys(LAB_SKILL_LABELS) as LabSkillKey[]).map((key) => {
      const stats = skillMap.get(key);
      const pct = stats && stats.max > 0 ? Math.round((stats.earned / stats.max) * 100) : null;
      return { key, label: LAB_SKILL_LABELS[key], pct };
    });

    const inProgressSim = TRAINING_SIMULATIONS.find((s) => Boolean(labState.simulations[s.id]?.inProgress));
    const recommendedSim =
      TRAINING_SIMULATIONS.find((s) => !labState.simulations[s.id]?.completed) ??
      TRAINING_SIMULATIONS.reduce((lowest, sim) => {
        const lowScore = labState.simulations[lowest.id]?.bestScore ?? 100;
        const currScore = labState.simulations[sim.id]?.bestScore ?? 100;
        return currScore < lowScore ? sim : lowest;
      }, TRAINING_SIMULATIONS[0]);

    return {
      completed,
      totalAttempts,
      averageBest,
      skills,
      inProgressSim,
      recommendedSim,
    };
  }, [labState]);

  const filteredSimulations = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TRAINING_SIMULATIONS.filter((sim) => {
      if (difficulty !== 'all' && sim.difficulty !== difficulty) return false;
      if (categoryId !== 'all' && sim.categoryId !== categoryId) return false;

      const saved = labState.simulations[sim.id];
      if (statusFilter === 'completed' && !saved?.completed) return false;
      if (statusFilter === 'in-progress' && !saved?.inProgress) return false;
      if (statusFilter === 'not-started' && (saved?.completed || saved?.inProgress)) return false;

      if (q) {
        const cat = getCategoryById(sim.categoryId);
        const hay = `${sim.title} ${sim.summary} ${cat?.name ?? ''} ${sim.difficulty}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, difficulty, categoryId, statusFilter, labState]);

  const liveCategoryIds = useMemo(
    () => new Set(TRAINING_SIMULATIONS.map((s) => s.categoryId)),
    []
  );

  const hasActiveFilters =
    query.trim() !== '' || difficulty !== 'all' || categoryId !== 'all' || statusFilter !== 'all';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
            <FlaskConical className="h-4 w-4" aria-hidden="true" />
            <span>Practical Training Lab</span>
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Interactive RCM Workflow Simulations
          </h1>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            Practice realistic medical billing workflows—from patient intake through AR follow-up—using
            100% fictional training records. Immediate scoring checks accuracy, missing-info detection,
            sequencing, and operational judgment.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowWorkflow((prev) => !prev)}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-navy-900 hover:bg-slate-50 md:self-auto"
        >
          <span>{showWorkflow ? 'Hide' : 'View'} 10-Step RCM Map</span>
          {showWorkflow ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Educational Notice */}
      <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
        <p>
          <strong className="font-semibold text-navy-900">Educational Simulator Only:</strong> All
          patient names, IDs, payers, balances, and remittances are fictional placeholders. This lab
          never connects to real payer systems or submits real claims. Progress saves locally in your
          browser for demo use.
        </p>
      </div>

      {showWorkflow && (
        <div className="mt-5">
          <LabWorkflowDiagram kind="end-to-end-rcm" />
        </div>
      )}

      {/* Overview Metrics */}
      <section aria-label="Training Lab metrics" className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Simulations Completed</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-navy-900">
            {summary.completed} / {TRAINING_SIMULATIONS.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Average Best Score</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-navy-900">
            {summary.completed > 0 ? `${summary.averageBest}%` : '—'}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Completed Attempts</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-navy-900">
            {summary.totalAttempts}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Training Categories</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-navy-900">
            {LAB_CATEGORIES.length}
          </p>
          <p className="text-xs text-slate-500">8 live labs · 13 planned</p>
        </div>
      </section>

      {/* Resume + Recommended Spotlights */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {summary.inProgressSim ? (
          <div className="flex flex-col justify-between rounded-xl border border-teal-200 bg-teal-50/40 p-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-teal-800">
                Resume Previous Simulation
              </p>
              <h2 className="mt-1 text-lg font-semibold text-navy-900">
                {summary.inProgressSim.number} · {summary.inProgressSim.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Saved at step{' '}
                {(labState.simulations[summary.inProgressSim.id]?.inProgress?.currentStepIndex ?? 0) + 1}{' '}
                of {summary.inProgressSim.steps.length}. Pick up right where you left off.
              </p>
            </div>
            <div className="mt-4">
              <Link
                to={`${labBase}/${summary.inProgressSim.slug}`}
                className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                Resume Simulation
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Recommended Next Exercise
              </p>
              <h2 className="mt-1 text-lg font-semibold text-navy-900">
                {summary.recommendedSim.number} · {summary.recommendedSim.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">{summary.recommendedSim.summary}</p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                {summary.recommendedSim.difficulty} · {summary.recommendedSim.estimatedMinutes} min
              </span>
              <Link
                to={`${labBase}/${summary.recommendedSim.slug}`}
                className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-medium text-white hover:bg-navy-800"
              >
                Start Exercise
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {/* Skill Progress */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-semibold text-navy-900">Skill Mastery Snapshot</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Calculated from your latest completed simulation reports.
          </p>
          <div className="mt-4 space-y-3">
            {summary.skills.map((skill) => (
              <div key={skill.key}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700">{skill.label}</span>
                  <span className="font-mono tabular-nums text-slate-600">
                    {skill.pct === null ? 'Not yet assessed' : `${skill.pct}%`}
                  </span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all ${
                      skill.pct !== null && skill.pct >= 75 ? 'bg-teal-600' : 'bg-navy-900/70'
                    }`}
                    style={{ width: `${skill.pct ?? 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters */}
      <section aria-label="Filter simulations" className="mt-8 rounded-xl border border-slate-200 bg-white p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-4">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search simulations or categories..."
              aria-label="Search simulations"
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              aria-label="Filter by category"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            >
              <option value="all">All 21 Categories</option>
              {LAB_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.order}. {cat.name}
                  {liveCategoryIds.has(cat.id) ? ' (Live)' : ' (Planned)'}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as 'all' | LabDifficulty)}
              aria-label="Filter by difficulty"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            >
              <option value="all">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              aria-label="Filter by status"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            >
              <option value="all">Any Status</option>
              <option value="not-started">Not Started</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="flex items-center md:col-span-1">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setDifficulty('all');
                  setCategoryId('all');
                  setStatusFilter('all');
                }}
                className="w-full rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Simulations Grid */}
      <section aria-labelledby="live-sims-heading" className="mt-8">
        <div className="mb-4 flex items-baseline justify-between gap-2">
          <h2 id="live-sims-heading" className="text-xl font-semibold text-navy-900">
            Interactive Training Simulations
          </h2>
          <span className="text-xs text-slate-500">
            Showing {filteredSimulations.length} of {TRAINING_SIMULATIONS.length}
          </span>
        </div>

        {filteredSimulations.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-sm font-medium text-navy-900">
              No live simulations match your current filter.
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Several categories in the 21-category roadmap below are planned for future lab expansions.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setDifficulty('all');
                setCategoryId('all');
                setStatusFilter('all');
              }}
              className="mt-4 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-navy-900 hover:bg-slate-50"
            >
              Show All 8 Simulations
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredSimulations.map((sim) => {
              const cat = getCategoryById(sim.categoryId);
              const saved = labState.simulations[sim.id];
              const statusText = saved?.inProgress
                ? 'In Progress'
                : saved?.completed
                  ? `Completed · Best ${saved.bestScore}%`
                  : 'Not Started';

              return (
                <article
                  key={sim.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-teal-700">
                        SIM {sim.number} · {sim.difficulty}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {sim.estimatedMinutes} min
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-semibold text-navy-900">{sim.title}</h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">{cat?.name}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{sim.summary}</p>

                    <div className="mt-3 text-xs text-slate-500">
                      <span className="font-medium text-slate-700">Objectives:</span>{' '}
                      {sim.learningObjectives[0]}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <div className="text-xs font-medium text-slate-600">
                      {statusText}
                      {saved && saved.attempts > 0 && (
                        <span className="text-slate-400"> · {saved.attempts} attempt{saved.attempts === 1 ? '' : 's'}</span>
                      )}
                    </div>
                    <Link
                      to={`${labBase}/${sim.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-900 hover:underline"
                    >
                      {saved?.inProgress ? (
                        <>
                          Resume <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        </>
                      ) : saved?.completed ? (
                        <>
                          Retry <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          Launch Lab <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </>
                      )}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Complete 21-Category Roadmap */}
      <section aria-labelledby="roadmap-heading" className="mt-12">
        <div className="mb-4">
          <h2 id="roadmap-heading" className="text-xl font-semibold text-navy-900">
            21-Category Practical Training Curriculum
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Eight interactive simulations are live today. The remaining categories define the structured
            expansion roadmap across the full U.S. medical billing and revenue cycle workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LAB_CATEGORIES.map((cat) => {
            const sim = TRAINING_SIMULATIONS.find((s) => s.categoryId === cat.id);
            return (
              <div
                key={cat.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-slate-500">
                      {String(cat.order).padStart(2, '0')}
                    </span>
                    <span className={sim ? 'font-medium text-teal-700' : 'text-slate-400'}>
                      {sim ? 'Interactive Lab Live' : 'Planned Expansion'}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold text-navy-900">{cat.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{cat.summary}</p>
                </div>

                {sim && (
                  <Link
                    to={`${labBase}/${sim.slug}`}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-teal-800 hover:underline"
                  >
                    Open Simulation {sim.number}
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
