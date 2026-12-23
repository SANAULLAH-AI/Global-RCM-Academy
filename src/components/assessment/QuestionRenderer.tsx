import { ArrowDown, ArrowUp } from 'lucide-react';
import type { LearnerAnswerValue, Question } from '../../types/assessment';

interface QuestionRendererProps {
  question: Question;
  value: LearnerAnswerValue;
  optionOrder?: string[];
  onChange: (next: LearnerAnswerValue) => void;
  disabled?: boolean;
}

export function QuestionRenderer({
  question,
  value,
  optionOrder,
  onChange,
  disabled = false,
}: QuestionRendererProps) {
  const orderedOptions = (() => {
    const raw = question.options ?? [];
    if (!optionOrder || optionOrder.length === 0) return raw;
    const byId = new Map(raw.map((o) => [o.id, o]));
    const mapped = optionOrder.map((id) => byId.get(id)).filter((o): o is NonNullable<typeof o> => Boolean(o));
    return mapped.length === raw.length ? mapped : raw;
  })();

  if (question.type === 'multiple-choice' || question.type === 'scenario') {
    const current = typeof value === 'string' ? value : '';
    return (
      <div className="space-y-4">
        {question.scenarioContext && (
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 whitespace-pre-line">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-teal-800">
              Fictional Scenario Context
            </p>
            {question.scenarioContext}
          </div>
        )}
        <p className="text-base font-medium leading-relaxed text-navy-900">{question.prompt}</p>
        <div className="space-y-2.5" role="radiogroup" aria-label={question.prompt}>
          {orderedOptions.map((opt) => {
            const selected = current === opt.id;
            return (
              <label
                key={opt.id}
                className={`flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 text-sm transition ${
                  selected
                    ? 'border-teal-600 bg-teal-50/70 text-navy-900 font-medium'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                } ${disabled ? 'cursor-default opacity-85' : ''}`}
              >
                <input
                  type="radio"
                  name={question.id}
                  checked={selected}
                  disabled={disabled}
                  onChange={() => onChange(opt.id)}
                  className="mt-0.5 h-4 w-4 shrink-0 border-slate-300 text-teal-700 focus:ring-teal-600"
                />
                <span>{opt.label}</span>
              </label>
            );
          })}
        </div>
      </div>
    );
  }

  if (question.type === 'true-false') {
    return (
      <div className="space-y-4">
        <p className="text-base font-medium leading-relaxed text-navy-900">{question.prompt}</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" aria-label={question.prompt}>
          {[
            { label: 'True', val: true },
            { label: 'False', val: false },
          ].map((choice) => {
            const selected = value === choice.val;
            return (
              <button
                key={choice.label}
                type="button"
                role="radio"
                aria-checked={selected}
                disabled={disabled}
                onClick={() => onChange(choice.val)}
                className={`rounded-lg border px-4 py-3.5 text-sm font-semibold transition cursor-pointer ${
                  selected
                    ? 'border-teal-600 bg-teal-50/70 text-teal-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                } ${disabled ? 'cursor-default opacity-85' : ''}`}
              >
                {choice.label}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (question.type === 'multiple-select') {
    const selected = Array.isArray(value) ? value : [];
    const toggle = (id: string) => {
      if (disabled) return;
      onChange(
        selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]
      );
    };
    return (
      <div className="space-y-4">
        <p className="text-base font-medium leading-relaxed text-navy-900">{question.prompt}</p>
        <div className="space-y-2.5">
          {orderedOptions.map((opt) => {
            const checked = selected.includes(opt.id);
            return (
              <label
                key={opt.id}
                className={`flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 text-sm transition ${
                  checked
                    ? 'border-teal-600 bg-teal-50/70 text-navy-900 font-medium'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                } ${disabled ? 'cursor-default opacity-85' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={disabled}
                  onChange={() => toggle(opt.id)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                />
                <span>{opt.label}</span>
              </label>
            );
          })}
        </div>
        <p className="text-xs text-slate-500">
          Partial credit applies: accurate selections earn credit while incorrect extra selections carry a 0.5 penalty.
        </p>
      </div>
    );
  }

  if (question.type === 'matching') {
    const pairs = question.matchingPairs ?? [];
    const map =
      typeof value === 'object' && value !== null && !Array.isArray(value)
        ? (value as Record<string, string>)
        : {};
    return (
      <div className="space-y-4">
        <p className="text-base font-medium leading-relaxed text-navy-900">{question.prompt}</p>
        <div className="space-y-3">
          {pairs.map((pair) => (
            <div
              key={pair.promptId}
              className="grid grid-cols-1 gap-2 rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 sm:grid-cols-12 sm:items-center sm:gap-4"
            >
              <label
                htmlFor={`${question.id}-${pair.promptId}`}
                className="text-sm font-semibold text-navy-900 sm:col-span-4"
              >
                {pair.promptLabel}
              </label>
              <select
                id={`${question.id}-${pair.promptId}`}
                disabled={disabled}
                value={map[pair.promptId] ?? ''}
                onChange={(e) =>
                  onChange({
                    ...map,
                    [pair.promptId]: e.target.value,
                  })
                }
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 disabled:bg-slate-100 sm:col-span-8"
              >
                <option value="">Select matching definition...</option>
                {pairs.map((opt) => (
                  <option key={opt.matchId} value={opt.matchId}>
                    {opt.matchLabel}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500">Partial credit applies proportionally for each correctly matched pair.</p>
      </div>
    );
  }

  if (question.type === 'fill-in-blank') {
    const text = typeof value === 'string' ? value : '';
    return (
      <div className="space-y-4">
        <p className="text-base font-medium leading-relaxed text-navy-900">{question.prompt}</p>
        <div className="max-w-md">
          <label htmlFor={`${question.id}-blank`} className="sr-only">
            Your answer
          </label>
          <input
            id={`${question.id}-blank`}
            type="text"
            disabled={disabled}
            placeholder="Type your answer..."
            value={text}
            onChange={(e) => onChange(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 disabled:bg-slate-50"
          />
          <p className="mt-1.5 text-xs text-slate-500">Capitalization and extra spaces are ignored during grading.</p>
        </div>
      </div>
    );
  }

  if (question.type === 'numeric-calculation') {
    const raw = value === undefined ? '' : String(value);
    return (
      <div className="space-y-4">
        <p className="text-base font-medium leading-relaxed text-navy-900">{question.prompt}</p>
        <div className="max-w-xs">
          <label htmlFor={`${question.id}-num`} className="mb-1 block text-xs font-semibold text-slate-700">
            Numeric Answer
          </label>
          <div className="relative flex items-center">
            {question.answerKey.unitPrefix && (
              <span className="pointer-events-none absolute left-3 text-sm font-medium text-slate-500">
                {question.answerKey.unitPrefix}
              </span>
            )}
            <input
              id={`${question.id}-num`}
              type="text"
              inputMode="decimal"
              disabled={disabled}
              placeholder="0.00"
              value={raw}
              onChange={(e) => onChange(e.target.value)}
              className={`w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-3 font-mono text-sm tabular-nums text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 disabled:bg-slate-50 ${
                question.answerKey.unitPrefix ? 'pl-7' : 'pl-3'
              }`}
            />
          </div>
          {question.isIllustrative && (
            <p className="mt-1.5 text-xs text-slate-500">
              Illustrative fictional figures strictly for calculation practice.
            </p>
          )}
        </div>
      </div>
    );
  }

  // workflow-sequencing
  const order =
    Array.isArray(value) && value.length === orderedOptions.length
      ? value
      : orderedOptions.map((o) => o.id);
  const byId = new Map((question.options ?? []).map((o) => [o.id, o.label]));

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
    <div className="space-y-4">
      <p className="text-base font-medium leading-relaxed text-navy-900">{question.prompt}</p>
      <ol className="space-y-2">
        {order.map((id, idx) => (
          <li
            key={id}
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-teal-700">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="text-sm text-slate-800">{byId.get(id) ?? id}</span>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                disabled={disabled || idx === 0}
                onClick={() => move(idx, -1)}
                aria-label={`Move step ${idx + 1} up`}
                className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={disabled || idx === order.length - 1}
                onClick={() => move(idx, 1)}
                aria-label={`Move step ${idx + 1} down`}
                className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </li>
        ))}
      </ol>
      <p className="text-xs text-slate-500">
        Partial credit applies based on how many steps sit in the correct operational position.
      </p>
    </div>
  );
}
