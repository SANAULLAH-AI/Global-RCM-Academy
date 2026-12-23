import { useState } from 'react';
import { QUESTION_CATEGORIES } from '../../data/assessments';
import {
  type DifficultyLevel,
  type Question,
  type QuestionType,
  type ReviewStatus,
} from '../../types/assessment';
import { validateQuestionRecord } from '../../utils/assessmentScoring';

interface QuestionEditorFormProps {
  onSave: (question: Question) => void;
  onCancel?: () => void;
}

export function QuestionEditorForm({ onSave, onCancel }: QuestionEditorFormProps) {
  const [type, setType] = useState<QuestionType>('multiple-choice');
  const [categoryId, setCategoryId] = useState<string>(QUESTION_CATEGORIES[0].id);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Beginner');
  const [marks, setMarks] = useState(1);
  const [topic, setTopic] = useState('Custom Draft');
  const [prompt, setPrompt] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [correctOpt, setCorrectOpt] = useState<'a' | 'b' | 'c'>('a');
  const [correctBool, setCorrectBool] = useState(true);
  const [acceptedText, setAcceptedText] = useState('');
  const [numericValue, setNumericValue] = useState('0');
  const [explanation, setExplanation] = useState('');
  const [commonMistake, setCommonMistake] = useState('');
  const [learningObjective, setLearningObjective] = useState('');
  const [reviewStatus, setReviewStatus] = useState<ReviewStatus>('draft');
  const [errors, setErrors] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cat = QUESTION_CATEGORIES.find((c) => c.id === categoryId) ?? QUESTION_CATEGORIES[0];
    const id = `q-custom-${Date.now()}`;

    const base: Question = {
      id,
      type,
      categoryId,
      taxonomyDomainId: cat.domainId,
      topic: topic.trim() || 'General',
      difficulty,
      marks: Math.max(1, Number(marks) || 1),
      prompt: prompt.trim(),
      explanation: explanation.trim(),
      commonMistake: commonMistake.trim(),
      learningObjective: learningObjective.trim() || 'Custom learning objective',
      relatedLessonIds: ['ule-001'],
      relatedGlossaryIds: ['term-rcm'],
      sourceType: 'educational-synthesis',
      sourceNote: 'Created inside Admin Question Bank (local demo draft).',
      reviewStatus,
      lastVerified: new Date().toISOString().slice(0, 10),
      answerKey: {},
    };

    if (type === 'true-false') {
      base.answerKey = { correctBoolean: correctBool };
    } else if (type === 'fill-in-blank') {
      base.answerKey = {
        acceptedTextAnswers: acceptedText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
    } else if (type === 'numeric-calculation') {
      base.answerKey = {
        numericValue: Number(numericValue),
        numericTolerance: 0.01,
        unitPrefix: '$',
      };
      base.isIllustrative = true;
    } else {
      base.options = [
        { id: 'a', label: optA.trim() },
        { id: 'b', label: optB.trim() },
        ...(optC.trim() ? [{ id: 'c', label: optC.trim() }] : []),
      ];
      base.answerKey =
        type === 'multiple-select'
          ? { correctOptionIds: ['a', 'b'].filter((k) => base.options?.some((o) => o.id === k)) }
          : type === 'workflow-sequencing'
            ? { correctOrder: base.options.map((o) => o.id) }
            : { correctOptionId: correctOpt };
    }

    const validationErrors = validateQuestionRecord(base);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors([]);
    onSave(base);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 className="text-base font-semibold text-navy-900">Create Validated Draft Question</h3>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="text-xs font-medium text-slate-600 hover:text-navy-900 cursor-pointer"
          >
            Cancel
          </button>
        )}
      </div>

      {errors.length > 0 && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800" role="alert">
          <p className="font-semibold">Fix validation issues before saving:</p>
          <ul className="mt-1 list-disc pl-4">
            {errors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as QuestionType)}
            className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-sm"
          >
            <option value="multiple-choice">Multiple Choice</option>
            <option value="scenario">Scenario-Based</option>
            <option value="true-false">True / False</option>
            <option value="fill-in-blank">Fill in the Blank</option>
            <option value="numeric-calculation">Numeric Calculation</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Category</label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-sm"
          >
            {QUESTION_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Difficulty</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
            className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-sm"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Marks</label>
          <input
            type="number"
            min={1}
            max={10}
            value={marks}
            onChange={(e) => setMarks(Number(e.target.value))}
            className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Topic</label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Review Status</label>
          <select
            value={reviewStatus}
            onChange={(e) => setReviewStatus(e.target.value as ReviewStatus)}
            className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-sm"
          >
            <option value="draft">Draft</option>
            <option value="in-review">In Review</option>
            <option value="verified">Verified</option>
            <option value="published">Published</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-700">Question Statement</label>
        <textarea
          rows={2}
          required
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Write a clear, original educational question..."
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
        />
      </div>

      {(type === 'multiple-choice' || type === 'scenario') && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input
            type="text"
            placeholder="Option A (required)"
            value={optA}
            onChange={(e) => setOptA(e.target.value)}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Option B (required)"
            value={optB}
            onChange={(e) => setOptB(e.target.value)}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Option C (optional)"
            value={optC}
            onChange={(e) => setOptC(e.target.value)}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
          <div className="sm:col-span-3">
            <label className="mr-2 text-xs font-semibold text-slate-700">Correct Option:</label>
            <select
              value={correctOpt}
              onChange={(e) => setCorrectOpt(e.target.value as 'a' | 'b' | 'c')}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
            >
              <option value="a">Option A</option>
              <option value="b">Option B</option>
              <option value="c">Option C</option>
            </select>
          </div>
        </div>
      )}

      {type === 'true-false' && (
        <div>
          <label className="mr-2 text-xs font-semibold text-slate-700">Correct Boolean:</label>
          <select
            value={String(correctBool)}
            onChange={(e) => setCorrectBool(e.target.value === 'true')}
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
          >
            <option value="true">True</option>
            <option value="false">False</option>
          </select>
        </div>
      )}

      {type === 'fill-in-blank' && (
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Accepted Answers (comma-separated)
          </label>
          <input
            type="text"
            value={acceptedText}
            onChange={(e) => setAcceptedText(e.target.value)}
            placeholder="e.g., PHI, protected health information"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
      )}

      {type === 'numeric-calculation' && (
        <div className="max-w-xs">
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Expected Numeric Value
          </label>
          <input
            type="number"
            step="0.01"
            value={numericValue}
            onChange={(e) => setNumericValue(e.target.value)}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm font-mono"
          />
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Explanation</label>
          <textarea
            rows={2}
            required
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            placeholder="Why the correct answer is right..."
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Common Mistake</label>
          <textarea
            rows={2}
            required
            value={commonMistake}
            onChange={(e) => setCommonMistake(e.target.value)}
            placeholder="Frequent misconception to avoid..."
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-700">Learning Objective</label>
        <input
          type="text"
          value={learningObjective}
          onChange={(e) => setLearningObjective(e.target.value)}
          placeholder="e.g., Distinguish rejections from adjudicated denials"
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-medium text-white hover:bg-[#132D52] cursor-pointer"
        >
          Validate &amp; Save Question
        </button>
      </div>
    </form>
  );
}
