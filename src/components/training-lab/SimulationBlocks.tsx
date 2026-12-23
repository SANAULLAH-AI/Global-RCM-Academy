import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  FileWarning,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  LAB_SKILL_LABELS,
  type FictionalRecordData,
  type SimulationAttemptReport,
  type SimulationScenario,
  type SimulationStep,
  type StepAnswerValue,
  type StepScoreResult,
} from '../../types/trainingLab';
import { LEARNING_ENGINE_LESSONS } from '../../data/lessons';
import { GLOSSARY_RECORDS } from '../../data/glossary';
import { ROUTES } from '../../routes/routes';

export function FictionalRecordPanel({ record }: { record: FictionalRecordData }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-4 py-3 sm:px-5">
        <div className="flex items-start gap-2">
          <FileWarning className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-semibold text-navy-900">{record.title}</h3>
            <p className="mt-0.5 text-xs text-slate-500">{record.disclaimer}</p>
          </div>
        </div>
      </div>

      {record.fields && record.fields.length > 0 && (
        <dl className="divide-y divide-slate-100">
          {record.fields.map((field) => (
            <div key={field.label} className="grid grid-cols-1 gap-0.5 px-4 py-2.5 sm:grid-cols-12 sm:gap-3 sm:px-5">
              <dt className="text-xs font-medium text-slate-500 sm:col-span-5">{field.label}</dt>
              <dd
                className={`text-sm sm:col-span-7 ${
                  field.highlight === 'warning'
                    ? 'font-medium text-amber-800'
                    : 'text-slate-900'
                }`}
              >
                {field.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {record.table && (
        <div className="p-4 sm:p-5">
          <p className="mb-3 text-xs font-medium text-slate-600">{record.table.caption}</p>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  {record.table.headers.map((header) => (
                    <th key={header} className="px-3 py-2 text-xs font-semibold text-slate-700">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {record.table.rows.map((row, rowIdx) => (
                  <tr key={rowIdx} className="align-top">
                    {row.map((cell, cellIdx) => (
                      <td
                        key={cellIdx}
                        className={`px-3 py-2.5 ${
                          cellIdx === 0
                            ? 'font-medium text-navy-900'
                            : 'text-slate-700 font-normal'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="space-y-2.5 sm:hidden">
            {record.table.rows.map((row, rowIdx) => (
              <div key={rowIdx} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
                <p className="text-xs font-semibold text-navy-900">{row[0]}</p>
                <dl className="mt-1.5 space-y-1">
                  {row.slice(1).map((cell, cellIdx) => (
                    <div key={cellIdx}>
                      <dt className="text-[11px] text-slate-500">
                        {record.table!.headers[cellIdx + 1]}
                      </dt>
                      <dd className="text-sm text-slate-800">{cell}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface StepTaskRendererProps {
  step: SimulationStep;
  value: StepAnswerValue;
  onChange: (next: StepAnswerValue) => void;
  disabled?: boolean;
}

export function StepTaskRenderer({ step, value, onChange, disabled }: StepTaskRendererProps) {
  const { task } = step;

  if (task.kind === 'checklist-defects') {
    const selected = Array.isArray(value) ? value : [];
    const toggle = (id: string) => {
      if (disabled) return;
      onChange(
        selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]
      );
    };
    return (
      <div className="space-y-3">
        <p className="text-sm leading-relaxed text-slate-700">{task.instruction}</p>
        <div className="space-y-2">
          {task.options.map((opt) => {
            const checked = selected.includes(opt.id);
            return (
              <label
                key={opt.id}
                className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3.5 py-3 text-sm transition ${
                  checked
                    ? 'border-teal-600 bg-teal-50/60 text-navy-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                } ${disabled ? 'cursor-default opacity-80' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={disabled}
                  onChange={() => toggle(opt.id)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                />
                <span>{opt.label}</span>
              </label>
            );
          })}
        </div>
        <p className="text-xs text-slate-500">
          Scoring note: Flagging accurate fields carries a partial penalty to encourage careful verification.
        </p>
      </div>
    );
  }

  if (task.kind === 'multi-select') {
    const selected = Array.isArray(value) ? value : [];
    const toggle = (id: string) => {
      if (disabled) return;
      onChange(
        selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]
      );
    };
    return (
      <div className="space-y-3">
        <p className="text-sm leading-relaxed text-slate-700">{task.instruction}</p>
        <div className="space-y-2">
          {task.options.map((opt) => {
            const checked = selected.includes(opt.id);
            return (
              <label
                key={opt.id}
                className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3.5 py-3 text-sm transition ${
                  checked
                    ? 'border-teal-600 bg-teal-50/60 text-navy-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                } ${disabled ? 'cursor-default opacity-80' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={disabled}
                  onChange={() => toggle(opt.id)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                />
                <span>{opt.label}</span>
              </label>
            );
          })}
        </div>
      </div>
    );
  }

  if (task.kind === 'single-choice') {
    const current = typeof value === 'string' ? value : '';
    return (
      <div className="space-y-3">
        <p className="text-sm leading-relaxed text-slate-700">{task.instruction}</p>
        <div className="space-y-2" role="radiogroup" aria-label={step.title}>
          {task.options.map((opt) => {
            const selected = current === opt.id;
            return (
              <label
                key={opt.id}
                className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3.5 py-3 text-sm transition ${
                  selected
                    ? 'border-teal-600 bg-teal-50/60 text-navy-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                } ${disabled ? 'cursor-default opacity-80' : ''}`}
              >
                <input
                  type="radio"
                  name={step.id}
                  checked={selected}
                  disabled={disabled}
                  onChange={() => onChange(opt.id)}
                  className="mt-0.5 h-4 w-4 border-slate-300 text-teal-700 focus:ring-teal-600"
                />
                <span>{opt.label}</span>
              </label>
            );
          })}
        </div>
      </div>
    );
  }

  if (task.kind === 'form-fields') {
    const values = (typeof value === 'object' && value !== null && !Array.isArray(value)
      ? value
      : {}) as Record<string, string>;
    return (
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-slate-700">{task.instruction}</p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {task.fields.map((field) => (
            <div key={field.id}>
              <label
                htmlFor={`${step.id}-${field.id}`}
                className="mb-1 block text-xs font-semibold text-navy-900"
              >
                {field.label}
              </label>
              <input
                id={`${step.id}-${field.id}`}
                type="text"
                disabled={disabled}
                placeholder={field.placeholder}
                value={values[field.id] ?? ''}
                onChange={(e) =>
                  onChange({
                    ...values,
                    [field.id]: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 disabled:bg-slate-50"
              />
              {field.helper && <p className="mt-1 text-xs text-slate-500">{field.helper}</p>}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (task.kind === 'numeric-calc') {
    const raw = value === undefined ? '' : String(value);
    return (
      <div className="space-y-3">
        <p className="text-sm leading-relaxed text-slate-700">{task.instruction}</p>
        <div className="max-w-xs">
          <label
            htmlFor={`${step.id}-numeric`}
            className="mb-1 block text-xs font-semibold text-navy-900"
          >
            {task.prompt}
          </label>
          <div className="relative flex items-center">
            {task.unitPrefix && (
              <span className="pointer-events-none absolute left-3 text-sm font-medium text-slate-500">
                {task.unitPrefix}
              </span>
            )}
            <input
              id={`${step.id}-numeric`}
              type="text"
              inputMode="decimal"
              disabled={disabled}
              placeholder="0.00"
              value={raw}
              onChange={(e) => onChange(e.target.value)}
              className={`w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 font-mono text-sm tabular-nums text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 disabled:bg-slate-50 ${
                task.unitPrefix ? 'pl-7' : 'pl-3'
              }`}
            />
          </div>
          <p className="mt-1.5 text-xs text-slate-500">Formula pattern: {task.formulaHint}</p>
        </div>
      </div>
    );
  }

  // workflow-order
  const order = Array.isArray(value) && value.length === task.steps.length
    ? value
    : task.steps.map((s) => s.id);
  const stepMap = new Map(task.steps.map((s) => [s.id, s.label]));

  const move = (idx: number, delta: -1 | 1) => {
    if (disabled) return;
    const target = idx + delta;
    if (target < 0 || target >= order.length) return;
    const next = [...order];
    const tmp = next[idx];
    next[idx] = next[target];
    next[target] = tmp;
    onChange(next);
  };

  return (
    <div className="space-y-3">
      <p className="text-sm leading-relaxed text-slate-700">{task.instruction}</p>
      <ol className="space-y-2">
        {order.map((id, idx) => (
          <li
            key={id}
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-3"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-teal-700">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="text-sm text-slate-800">{stepMap.get(id) ?? id}</span>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                disabled={disabled || idx === 0}
                onClick={() => move(idx, -1)}
                aria-label={`Move step ${idx + 1} up`}
                className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={disabled || idx === order.length - 1}
                onClick={() => move(idx, 1)}
                aria-label={`Move step ${idx + 1} down`}
                className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </li>
        ))}
      </ol>
      <p className="text-xs text-slate-500">
        Use the up and down arrow buttons to place steps in operational sequence.
      </p>
    </div>
  );
}

export function StepFeedbackBanner({ result }: { result: StepScoreResult }) {
  const Icon =
    result.status === 'correct'
      ? CheckCircle2
      : result.status === 'partial'
        ? AlertCircle
        : XCircle;
  const tone =
    result.status === 'correct'
      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
      : result.status === 'partial'
        ? 'border-amber-200 bg-amber-50/70 text-amber-900'
        : 'border-rose-200 bg-rose-50/70 text-rose-900';

  return (
    <div className={`rounded-lg border p-3.5 text-sm ${tone}`} role="status">
      <div className="flex items-start gap-2.5">
        <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-semibold">
              {result.status === 'correct'
                ? 'Step Verified'
                : result.status === 'partial'
                  ? 'Partially Correct'
                  : 'Needs Revision'}
            </span>
            <span className="font-mono text-xs tabular-nums">
              {result.earned} / {result.max} pts
            </span>
          </div>
          <p className="mt-1 leading-relaxed">{result.feedback}</p>
        </div>
      </div>
    </div>
  );
}

interface SimulationReportViewProps {
  scenario: SimulationScenario;
  report: SimulationAttemptReport;
  isLearnerContext: boolean;
  onRetry: () => void;
  backPath: string;
}

export function SimulationReportView({
  scenario,
  report,
  isLearnerContext,
  onRetry,
  backPath,
}: SimulationReportViewProps) {
  const lessons = scenario.linkedLessonIds
    .map((id) => LEARNING_ENGINE_LESSONS.find((l) => l.lessonId === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const glossaryTerms = scenario.linkedGlossaryIds
    .map((id) => GLOSSARY_RECORDS.find((g) => g.id === id))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  const glossaryBase = isLearnerContext ? ROUTES.learnerGlossary : ROUTES.glossary;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <p className="text-xs font-medium text-teal-700">
              Simulation {scenario.number} · Performance Report
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-navy-900">
              {scenario.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {report.passed
                ? 'Passing threshold met (70%+). Review each step note below to strengthen operational accuracy.'
                : 'Below the 70% passing threshold. Review feedback carefully and retry the simulation.'}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <p className="font-mono text-4xl font-bold tabular-nums text-navy-900">
              {report.scorePercent}%
            </p>
            <p className="mt-0.5 text-xs font-medium tabular-nums text-slate-500">
              {report.earnedPoints} / {report.totalPoints} points ·{' '}
              <span className={report.passed ? 'text-emerald-700' : 'text-rose-700'}>
                {report.passed ? 'Passed' : 'Review Recommended'}
              </span>
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              Skills Demonstrated (75%+)
            </h3>
            {report.skillsDemonstrated.length > 0 ? (
              <ul className="mt-2 space-y-1.5 text-sm text-emerald-800">
                {report.skillsDemonstrated.map((skill) => (
                  <li key={skill} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {LAB_SKILL_LABELS[skill]}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-slate-500">No skills reached 75% on this attempt yet.</p>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              Areas to Strengthen
            </h3>
            {report.skillsNeedsImprovement.length > 0 ? (
              <ul className="mt-2 space-y-1.5 text-sm text-amber-900">
                {report.skillsNeedsImprovement.map((skill) => (
                  <li key={skill} className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {LAB_SKILL_LABELS[skill]}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-emerald-800">
                Strong performance across every evaluated skill in this scenario.
              </p>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Retry Simulation
          </button>
          <Link
            to={backPath}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-navy-900 hover:bg-slate-50"
          >
            Back to Training Lab
          </Link>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h3 className="text-base font-semibold text-navy-900">Step-by-Step Feedback</h3>
        <div className="mt-4 space-y-3">
          {report.stepResults.map((res, idx) => (
            <div key={res.stepId} className="space-y-1.5">
              <p className="text-xs font-medium text-slate-500">
                Step {idx + 1} · {res.title} · {LAB_SKILL_LABELS[res.skill]}
              </p>
              <StepFeedbackBanner result={res} />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-navy-900">Related Lessons</h3>
          </div>
          <ul className="mt-3 divide-y divide-slate-100">
            {lessons.map((lesson) => (
              <li key={lesson.lessonId} className="py-2.5 first:pt-0 last:pb-0">
                <Link
                  to={`${ROUTES.learningEngine}/${lesson.slug}`}
                  className="text-sm font-medium text-teal-800 hover:underline"
                >
                  {lesson.title}
                </Link>
                <p className="text-xs text-slate-500">{lesson.difficulty} · {lesson.estimatedDurationMinutes} min</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-navy-900">Linked Glossary Terms</h3>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            {glossaryTerms.map((term) => (
              <li key={term.id}>
                <Link
                  to={`${glossaryBase}/${term.slug}`}
                  className="text-sm font-medium text-teal-800 underline-offset-2 hover:underline"
                >
                  {term.term}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
