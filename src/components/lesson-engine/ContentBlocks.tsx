import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  FileText,
  Info,
  RotateCw,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getGlossaryRecordById, GLOSSARY_TERMS } from '../../data/glossary';
import { buildGlossaryTermPath } from '../../routes/routes';
import {
  EXPLANATION_LEVEL_META,
  SOURCE_CLASSIFICATION_LABELS,
  type ComparisonTableData,
  type DownloadableResourcePlaceholder,
  type ExplanationDepthSet,
  type ExplanationLevel,
  type FlashcardItem,
  type FormulaData,
  type KnowledgeCheckQuestion,
  type LessonCitation,
  type SourceClassification,
  type WorkedExampleData,
  type WorkflowStep,
} from '../../types/lessonEngine';

export function DefinitionPanel({
  term,
  definition,
  sourceClassification,
}: {
  term: string;
  definition: string;
  sourceClassification: SourceClassification;
}) {
  return (
    <div className="my-5 rounded-lg border border-[#CBD5E1] bg-[#F3F6FA] p-5">
      <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] mb-2">
        <span className="font-semibold text-[#0F766E]">Core Definition</span>
        <span aria-hidden="true">·</span>
        <span>{SOURCE_CLASSIFICATION_LABELS[sourceClassification]}</span>
      </div>
      <p className="text-base font-semibold text-[#0B1F3A]">{term}</p>
      <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#1E293B]">{definition}</p>
    </div>
  );
}

export function ExplanationLevelSwitcher({
  explanations,
  level,
  onChangeLevel,
}: {
  explanations: ExplanationDepthSet;
  level: ExplanationLevel;
  onChangeLevel: (lvl: ExplanationLevel) => void;
}) {
  const currentMeta = EXPLANATION_LEVEL_META.find((m) => m.id === level) ?? EXPLANATION_LEVEL_META[0];
  const content = explanations[level];

  return (
    <section
      aria-labelledby="explanation-depth-heading"
      className="rounded-lg border border-[#E2E8F0] bg-white p-5 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-4">
        <div>
          <p className="text-xs font-medium text-[#0F766E]">Adaptive Reading Depth</p>
          <h2 id="explanation-depth-heading" className="text-lg font-semibold text-[#0B1F3A]">
            Choose your explanation level
          </h2>
        </div>
        <p className="text-xs text-[#64748B]">{currentMeta.audience}</p>
      </div>

      {/* Interactive segmented level buttons */}
      <div
        role="tablist"
        aria-label="Explanation depth levels"
        className="flex flex-wrap gap-1.5 rounded-lg bg-[#F1F5F9] p-1"
      >
        {EXPLANATION_LEVEL_META.map((item) => {
          const isActive = level === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChangeLevel(item.id)}
              className={`rounded-md px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                isActive
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-[#334155] hover:bg-white hover:text-[#0B1F3A]'
              }`}
            >
              <span className="hidden sm:inline">{item.label.replace(' Explanation', '')}</span>
              <span className="sm:hidden">{item.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Active level body */}
      <div role="tabpanel" className="mt-5 space-y-3">
        <h3 className="text-base font-semibold text-[#0B1F3A]">{content.heading}</h3>
        <p className="text-[15px] leading-relaxed text-[#1E293B]">{content.body}</p>

        {'analogy' in content && content.analogy && (
          <div className="rounded-md bg-[#F0FDFA] border border-[#99F6E4] px-4 py-3 text-sm text-[#115E59] leading-relaxed">
            <strong className="font-semibold">Everyday analogy:</strong> {content.analogy}
          </div>
        )}

        {'keyPoints' in content && content.keyPoints.length > 0 && (
          <ul className="space-y-2 pt-1 text-sm text-[#334155]">
            {content.keyPoints.map((pt, i) => (
              <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0F766E] shrink-0" aria-hidden="true" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        )}

        {'operationalFocus' in content && content.operationalFocus.length > 0 && (
          <div className="pt-2">
            <p className="text-xs font-semibold text-[#0B1F3A] mb-2">Operational focus areas</p>
            <ul className="space-y-2 text-sm text-[#334155]">
              {content.operationalFocus.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0B1F3A] shrink-0" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {'strategicConsiderations' in content && content.strategicConsiderations.length > 0 && (
          <div className="pt-2">
            <p className="text-xs font-semibold text-[#0B1F3A] mb-2">Executive &amp; audit considerations</p>
            <ul className="space-y-2 text-sm text-[#334155]">
              {content.strategicConsiderations.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0F766E] shrink-0" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export function CollapsibleExplanation({
  title,
  body,
  defaultOpen = false,
}: {
  title: string;
  body: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="my-5 rounded-lg border border-[#E2E8F0] bg-white">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left text-sm font-semibold text-[#0B1F3A] hover:bg-[#F8FAFC] rounded-lg cursor-pointer"
      >
        <span>{title}</span>
        <ChevronDown
          className={`h-4 w-4 text-[#64748B] shrink-0 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div className="border-t border-[#F1F5F9] px-5 py-4 text-sm leading-relaxed text-[#334155]">
          {body}
        </div>
      )}
    </div>
  );
}

export function ProfessionalNotePanel({ title, body }: { title: string; body: string }) {
  return (
    <div className="my-5 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-4 sm:p-5 flex gap-3">
      <Info className="h-4 w-4 text-[#0B1F3A] shrink-0 mt-0.5" aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-xs font-semibold text-[#0B1F3A]">{title}</p>
        <p className="mt-1 text-sm text-[#334155] leading-relaxed">{body}</p>
      </div>
    </div>
  );
}

export function ComplianceCautionPanel({
  title,
  body,
  jurisdictionNote,
}: {
  title: string;
  body: string;
  jurisdictionNote?: string;
}) {
  return (
    <div className="my-5 rounded-lg border border-[#F59E0B]/60 bg-[#FFFBEB] p-4 sm:p-5 flex gap-3">
      <AlertTriangle className="h-4 w-4 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-xs font-semibold text-[#92400E]">
          Caution · {title}
          {jurisdictionNote ? ` (${jurisdictionNote})` : ''}
        </p>
        <p className="mt-1 text-sm text-[#78350F] leading-relaxed">{body}</p>
      </div>
    </div>
  );
}

export function WorkedExampleCard({ example }: { example: WorkedExampleData }) {
  return (
    <div className="my-6 rounded-lg border border-[#E2E8F0] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
        <span className="font-semibold text-[#0F766E]">{example.scenarioLabel}</span>
      </div>
      <h3 className="mt-1.5 text-lg font-semibold text-[#0B1F3A]">{example.title}</h3>
      <p className="mt-2 text-sm text-[#334155] leading-relaxed">{example.context}</p>

      <ol className="mt-5 divide-y divide-[#F1F5F9] border-t border-b border-[#E2E8F0]">
        {example.steps.map((step, i) => (
          <li key={i} className="py-3 grid gap-1 sm:grid-cols-12 sm:gap-4">
            <p className="sm:col-span-4 text-xs font-semibold text-[#0B1F3A]">{step.label}</p>
            <p className="sm:col-span-8 text-sm text-[#334155] leading-relaxed">{step.detail}</p>
          </li>
        ))}
      </ol>

      <div className="mt-4 rounded-md bg-[#F0FDFA] border border-[#99F6E4] px-4 py-3 text-sm text-[#115E59]">
        <strong className="font-semibold">Outcome:</strong> {example.outcome}
      </div>
      <p className="mt-3 text-[11px] text-[#64748B] leading-relaxed">{example.educationalNote}</p>
    </div>
  );
}

export function ComparisonTableBlock({ table }: { table: ComparisonTableData }) {
  return (
    <div className="my-6">
      <p className="text-sm font-semibold text-[#0B1F3A] mb-2.5">{table.caption}</p>

      {/* Tablet / Desktop horizontal table */}
      <div className="hidden sm:block overflow-x-auto rounded-lg border border-[#E2E8F0] bg-white">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
              {table.headers.map((h) => (
                <th key={h} scope="col" className="px-4 py-3 text-xs font-semibold text-[#0B1F3A]">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {table.rows.map((row, rIdx) => (
              <tr key={rIdx} className="align-top">
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`px-4 py-3 leading-relaxed ${
                      cIdx === 0 ? 'font-medium text-[#0B1F3A] bg-[#FCFDFF]' : 'text-[#334155]'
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

      {/* Mobile stacked card rows (zero horizontal overflow at 320px-430px) */}
      <div className="sm:hidden space-y-3">
        {table.rows.map((row, rIdx) => (
          <div key={rIdx} className="rounded-lg border border-[#E2E8F0] bg-white p-4 space-y-2.5">
            <p className="text-sm font-semibold text-[#0B1F3A]">{row[0]}</p>
            {row.slice(1).map((cell, cIdx) => (
              <div key={cIdx} className="border-t border-[#F1F5F9] pt-2">
                <p className="text-[11px] font-medium text-[#64748B]">{table.headers[cIdx + 1]}</p>
                <p className="mt-0.5 text-sm text-[#334155] leading-relaxed">{cell}</p>
              </div>
            ))}
          </div>
        ))}
      </div>

      {table.footnote && <p className="mt-2 text-[11px] text-[#64748B]">{table.footnote}</p>}
    </div>
  );
}

export function NumberedWorkflowBlock({
  title,
  steps,
}: {
  title?: string;
  steps: WorkflowStep[];
}) {
  return (
    <div className="my-6">
      {title && <h3 className="text-base font-semibold text-[#0B1F3A] mb-3">{title}</h3>}
      <ol className="space-y-3">
        {steps.map((step) => (
          <li
            key={step.stepNumber}
            className="rounded-lg border border-[#E2E8F0] bg-white p-4 sm:p-5 flex gap-4"
          >
            <span className="font-mono text-sm font-semibold text-[#0F766E] tabular-nums shrink-0 pt-0.5">
              {step.stepNumber}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-[#0B1F3A]">{step.title}</p>
                <p className="text-xs text-[#64748B]">Owner: {step.owner}</p>
              </div>
              <p className="mt-1.5 text-sm text-[#334155] leading-relaxed">{step.description}</p>
              {step.output && (
                <p className="mt-2 text-xs text-[#0F766E]">
                  <span className="font-medium">Output:</span> {step.output}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function FormulaCalculationPanel({ formula }: { formula: FormulaData }) {
  return (
    <div className="my-6 rounded-lg border border-[#E2E8F0] bg-white p-5 sm:p-6 space-y-5">
      <div>
        <p className="text-xs font-medium text-[#0F766E]">Formula &amp; Worked Calculation (Illustrative)</p>
        <h3 className="mt-1 text-lg font-semibold text-[#0B1F3A]">{formula.title}</h3>
      </div>

      <div className="rounded-md bg-[#0B1F3A] px-4 py-3.5 text-white overflow-x-auto">
        <code className="font-mono text-xs sm:text-sm whitespace-nowrap tabular-nums">
          {formula.expression}
        </code>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {formula.variables.map((v) => (
          <div key={v.symbol} className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3">
            <p className="font-mono text-xs font-semibold text-[#0B1F3A]">{v.symbol}</p>
            <p className="mt-1 text-xs text-[#475569] leading-relaxed">{v.description}</p>
          </div>
        ))}
      </div>

      <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3">
        <p className="text-xs font-semibold text-[#0B1F3A]">{formula.workedExample.label}</p>
        <div className="grid gap-2 sm:grid-cols-2 text-xs">
          {formula.workedExample.inputs.map((inp) => (
            <div key={inp.label} className="flex justify-between gap-2 border-b border-[#E2E8F0] pb-1.5">
              <span className="text-[#475569]">{inp.label}</span>
              <span className="font-mono font-semibold text-[#0B1F3A] tabular-nums">{inp.value}</span>
            </div>
          ))}
        </div>
        <ol className="space-y-1 font-mono text-xs text-[#1E293B] tabular-nums pt-1">
          {formula.workedExample.calculationSteps.map((s, i) => (
            <li key={i}>{i + 1}. {s}</li>
          ))}
        </ol>
        <div className="pt-2 border-t border-[#E2E8F0]">
          <p className="text-sm font-bold text-[#0F766E] tabular-nums">{formula.workedExample.result}</p>
          <p className="mt-1 text-xs text-[#334155] leading-relaxed">
            {formula.workedExample.interpretation}
          </p>
        </div>
      </div>

      <p className="text-[11px] text-[#64748B]">{formula.disclaimer}</p>
    </div>
  );
}

export function GlossaryReferenceBar({ termIds }: { termIds: string[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const terms = termIds
    .map((id) => GLOSSARY_TERMS.find((t) => t.id === id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  if (terms.length === 0) return null;

  const activeTerm = terms.find((t) => t.id === expandedId);

  return (
    <div className="my-6 rounded-lg border border-[#E2E8F0] bg-white p-5">
      <div className="flex items-center gap-2 mb-3">
        <BookOpen className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
        <h3 className="text-sm font-semibold text-[#0B1F3A]">Linked Glossary Terms</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {terms.map((t) => {
          const isOpen = expandedId === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setExpandedId((prev) => (prev === t.id ? null : t.id))}
              aria-expanded={isOpen}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isOpen
                  ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                  : 'border-[#CBD5E1] bg-white text-[#0B1F3A] hover:border-[#0F766E]'
              }`}
            >
              {t.abbreviation ? `${t.term} (${t.abbreviation})` : t.term}
            </button>
          );
        })}
      </div>
      {activeTerm && (
        <div className="mt-4 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-sm">
          <p className="font-semibold text-[#0B1F3A]">
            {activeTerm.term}
            {activeTerm.abbreviation ? ` (${activeTerm.abbreviation})` : ''}
          </p>
          <p className="mt-1 text-[#334155] leading-relaxed">{activeTerm.oneLineDefinition}</p>
          <Link
            to={(() => {
              const rec = getGlossaryRecordById(activeTerm.id);
              return rec ? `/glossary/${rec.slug}` : buildGlossaryTermPath(activeTerm.id);
            })()}
            className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline"
          >
            <span>Open full glossary entry</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}

export function FlashcardDeckBlock({ flashcards }: { flashcards: FlashcardItem[] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (flashcards.length === 0) return null;
  const card = flashcards[index];

  const handleMove = (delta: number) => {
    setFlipped(false);
    setIndex((prev) => (prev + delta + flashcards.length) % flashcards.length);
  };

  return (
    <section className="rounded-lg border border-[#E2E8F0] bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <p className="text-xs font-medium text-[#0F766E]">Flashcard Revision</p>
          <h2 className="text-lg font-semibold text-[#0B1F3A]">Active recall cards</h2>
        </div>
        <p className="font-mono text-xs text-[#64748B] tabular-nums">
          {index + 1} / {flashcards.length}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className={`w-full min-h-[170px] rounded-lg border p-6 text-left flex flex-col justify-between transition-colors cursor-pointer ${
          flipped
            ? 'border-[#0F766E] bg-[#F0FDFA]'
            : 'border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#0B1F3A]'
        }`}
      >
        <div className="flex items-center justify-between text-xs text-[#64748B]">
          <span>{card.category}</span>
          <span className="inline-flex items-center gap-1 font-medium text-[#0F766E]">
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            {flipped ? 'Answer shown · Tap to flip back' : 'Tap to reveal answer'}
          </span>
        </div>
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${flipped ? 'text-[#0B1F3A]' : 'font-semibold text-[#0B1F3A]'}`}>
          {flipped ? card.back : card.front}
        </p>
      </button>

      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => handleMove(-1)}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-medium text-[#0B1F3A] hover:bg-[#F8FAFC] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Previous</span>
        </button>
        <button
          type="button"
          onClick={() => handleMove(1)}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-medium text-[#0B1F3A] hover:bg-[#F8FAFC] cursor-pointer"
        >
          <span>Next</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

export function KnowledgeCheckBlock({
  questions,
  onQuizCompleted,
  quizId,
}: {
  questions: KnowledgeCheckQuestion[];
  onQuizCompleted?: (quizId: string) => void;
  quizId: string;
}) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  if (questions.length === 0) return null;

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;

  const selectOption = (questionId: string, optionIdx: number) => {
    setAnswers((prev) => {
      const next = { ...prev, [questionId]: optionIdx };
      if (Object.keys(next).length === questions.length && onQuizCompleted) {
        onQuizCompleted(quizId);
      }
      return next;
    });
  };

  return (
    <section className="rounded-lg border border-[#E2E8F0] bg-white p-5 sm:p-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-[#0F766E]">Knowledge Check</p>
          <h2 className="text-lg font-semibold text-[#0B1F3A]">Check your understanding</h2>
        </div>
        {answeredCount > 0 && (
          <p className="font-mono text-xs text-[#334155] tabular-nums">
            {correctCount} / {questions.length} correct ({answeredCount} answered)
          </p>
        )}
      </div>

      {questions.map((q, qIdx) => {
        const picked = answers[q.id];
        const hasPicked = picked !== undefined;
        const isCorrect = picked === q.correctIndex;
        return (
          <div key={q.id} className="space-y-3 border-t border-[#F1F5F9] pt-5 first:border-t-0 first:pt-0">
            <p className="text-sm sm:text-[15px] font-semibold text-[#0B1F3A] leading-relaxed">
              {qIdx + 1}. {q.prompt}
            </p>
            <div className="space-y-2">
              {q.options.map((opt, oIdx) => {
                const selected = picked === oIdx;
                const isRightOption = oIdx === q.correctIndex;
                let style = 'border-[#CBD5E1] bg-white text-[#1E293B] hover:border-[#0B1F3A]';
                if (hasPicked && isRightOption) {
                  style = 'border-[#0F766E] bg-[#F0FDFA] text-[#115E59] font-medium';
                } else if (hasPicked && selected && !isRightOption) {
                  style = 'border-[#B45309] bg-[#FFFBEB] text-[#92400E]';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => selectOption(q.id, oIdx)}
                    className={`w-full rounded-md border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer min-h-[42px] ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {hasPicked && (
              <div
                className={`rounded-md px-4 py-3 text-xs leading-relaxed flex items-start gap-2 ${
                  isCorrect ? 'bg-[#F0FDFA] text-[#115E59]' : 'bg-[#FFFBEB] text-[#92400E]'
                }`}
              >
                {isCorrect ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span>
                  <strong>{isCorrect ? 'Correct.' : 'Not quite.'}</strong> {q.explanation}
                </span>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}

export function SourceCitationsBlock({ citations }: { citations: LessonCitation[] }) {
  return (
    <section className="rounded-lg border border-[#E2E8F0] bg-white p-5 sm:p-6">
      <h2 className="text-base font-semibold text-[#0B1F3A] mb-3">
        Authoritative sources &amp; classification
      </h2>
      <ul className="divide-y divide-[#F1F5F9]">
        {citations.map((cit) => (
          <li key={cit.id} className="py-3 text-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              {cit.url ? (
                <a
                  href={cit.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0F766E] hover:underline"
                >
                  <span>{cit.title}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <span className="font-semibold text-[#0B1F3A]">{cit.title}</span>
              )}
              <span className="text-xs text-[#64748B]">
                {SOURCE_CLASSIFICATION_LABELS[cit.classification]} · {cit.jurisdiction}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#475569]">
              {cit.publisher}
              {cit.lastVerified ? ` · Verified ${cit.lastVerified}` : ''}
              {cit.notes ? ` · ${cit.notes}` : ''}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function DownloadPlaceholderBlock({
  resource,
  summaryText,
}: {
  resource: DownloadableResourcePlaceholder;
  summaryText: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="my-5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <FileText className="h-5 w-5 text-[#0B1F3A] shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="text-sm font-semibold text-[#0B1F3A]">{resource.title}</p>
          <p className="mt-0.5 text-xs text-[#475569]">{resource.description}</p>
          <p className="mt-1 text-[11px] text-[#64748B]">
            {resource.format} · Planned for {resource.plannedMilestone}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={handleCopySummary}
        className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-medium text-[#0B1F3A] hover:bg-[#F1F5F9] whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{copied ? 'Summary copied' : 'Copy study summary'}</span>
      </button>
    </div>
  );
}
