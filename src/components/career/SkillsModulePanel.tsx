import { CheckCircle2, ChevronDown, ChevronUp, Circle, Clock } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { PROFESSIONAL_SKILL_MODULES } from '../../data/career';
import { GLOSSARY_RECORDS } from '../../data/glossary';
import { LEARNING_ENGINE_LESSONS } from '../../data/lessons';
import { useCareerStore } from '../../hooks/useCareerStore';
import type { SkillModuleCategory } from '../../types/career';

const CATEGORIES: ('All' | SkillModuleCategory)[] = [
  'All',
  'Communication',
  'Operations & Execution',
  'Critical Thinking',
  'Ethics & Compliance',
  'Career & Interview',
];

export function SkillsModulePanel() {
  const { state, toggleSkillModuleComplete, saveSkillExerciseNote } = useCareerStore();
  const [category, setCategory] = useState<'All' | SkillModuleCategory>('All');
  const [openId, setOpenId] = useState<string>(PROFESSIONAL_SKILL_MODULES[0].id);

  const filtered = PROFESSIONAL_SKILL_MODULES.filter(
    (m) => category === 'All' || m.category === category
  );
  const completedCount = state.completedSkillModuleIds.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h2 className="text-xl font-semibold text-[#0B1F3A]">Professional Skills Academy</h2>
          <p className="mt-1 text-sm text-[#475569]">
            15 practical modules covering communication, documentation, critical thinking, ethics, privacy, remote work, and interviews.
          </p>
        </div>
        <div className="text-sm font-medium text-[#0F766E] tabular-nums shrink-0">
          {completedCount} / {PROFESSIONAL_SKILL_MODULES.length} completed
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
              category === cat
                ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                : 'border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F1F5F9]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((mod) => {
          const isOpen = openId === mod.id;
          const isDone = state.completedSkillModuleIds.includes(mod.id);
          const draft = state.skillExerciseNotes[mod.id] ?? '';

          return (
            <Card key={mod.id} padding="none" className="overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? '' : mod.id)}
                className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left hover:bg-[#F8FAFC] cursor-pointer"
                aria-expanded={isOpen}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span className="mt-0.5 shrink-0">
                    {isDone ? (
                      <CheckCircle2 className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                    ) : (
                      <Circle className="h-5 w-5 text-[#CBD5E1]" aria-hidden="true" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-[#64748B]">
                      Module {String(mod.number).padStart(2, '0')} · {mod.category} · {mod.difficulty}
                    </p>
                    <h3 className="text-base font-semibold text-[#0B1F3A]">{mod.title}</h3>
                    <p className="mt-1 text-sm text-[#475569]">{mod.summary}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0 text-xs text-[#64748B]">
                  <span className="hidden sm:inline-flex items-center gap-1 tabular-nums">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {mod.estimatedMinutes}m
                  </span>
                  {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-[#E2E8F0] bg-[#F8FAFC]/60 p-5 space-y-5">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-[#0F766E]">
                      Why It Matters in RCM
                    </h4>
                    <p className="mt-1 text-sm text-[#334155] leading-relaxed">{mod.whyItMatters}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-[#0B1F3A]">
                      Core Principles
                    </h4>
                    <ul className="mt-2 list-disc pl-5 space-y-1.5 text-sm text-[#334155]">
                      {mod.corePrinciples.map((p, idx) => (
                        <li key={idx}>{p}</li>
                      ))}
                    </ul>
                  </div>

                  {mod.practicalExamples.map((ex, idx) => (
                    <div key={idx} className="rounded-lg border border-[#E2E8F0] bg-white p-4 space-y-3">
                      <p className="text-xs font-semibold text-[#0B1F3A]">Example: {ex.context}</p>
                      <div className="grid gap-3 md:grid-cols-2 text-sm">
                        <div className="rounded-md border border-[#FECACA] bg-[#FEF2F2]/60 p-3">
                          <p className="text-xs font-semibold text-[#991B1B]">Avoid</p>
                          <p className="mt-1 text-[#7F1D1D]">{ex.weakExample}</p>
                        </div>
                        <div className="rounded-md border border-[#99F6E4] bg-[#F0FDFA] p-3">
                          <p className="text-xs font-semibold text-[#0F766E]">Stronger Approach</p>
                          <p className="mt-1 text-[#134E4A]">{ex.strongExample}</p>
                        </div>
                      </div>
                      <p className="text-xs text-[#475569]">
                        <span className="font-semibold text-[#0B1F3A]">Takeaway:</span> {ex.takeaway}
                      </p>
                    </div>
                  ))}

                  <div className="rounded-lg border border-[#CBD5E1] bg-white p-4 space-y-3">
                    <h4 className="text-sm font-semibold text-[#0B1F3A]">Practical Exercise</h4>
                    <p className="text-sm text-[#334155]">{mod.scenarioExercise.prompt}</p>
                    <textarea
                      value={draft}
                      onChange={(e) => saveSkillExerciseNote(mod.id, e.target.value)}
                      rows={3}
                      placeholder="Write your practice response here (auto-saved locally in your browser)..."
                      className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                    />
                    <details className="text-sm">
                      <summary className="cursor-pointer font-medium text-[#0F766E] hover:underline">
                        View sample strong response &amp; self-check list
                      </summary>
                      <div className="mt-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] p-3 space-y-2">
                        <p className="text-[#334155] whitespace-pre-line">
                          {mod.scenarioExercise.sampleStrongResponse}
                        </p>
                        <ul className="list-disc pl-5 text-xs text-[#475569] space-y-1">
                          {mod.scenarioExercise.selfCheckChecklist.map((c, i) => (
                            <li key={i}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    </details>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                      {mod.relatedLessonIds.map((lid) => {
                        const lesson = LEARNING_ENGINE_LESSONS.find((l) => l.lessonId === lid);
                        return lesson ? (
                          <Link
                            key={lid}
                            to={`/lessons/${lesson.slug}`}
                            className="text-[#0F766E] hover:underline font-medium"
                          >
                            Lesson: {lesson.title}
                          </Link>
                        ) : null;
                      })}
                      {mod.relatedGlossaryIds.slice(0, 2).map((gid) => {
                        const term = GLOSSARY_RECORDS.find((g) => g.id === gid);
                        return term ? (
                          <Link
                            key={gid}
                            to={`/glossary/${term.slug}`}
                            className="text-[#334155] hover:text-[#0B1F3A] hover:underline"
                          >
                            Glossary: {term.term}
                          </Link>
                        ) : null;
                      })}
                    </div>
                    <Button
                      variant={isDone ? 'outline' : 'teal'}
                      size="sm"
                      onClick={() => toggleSkillModuleComplete(mod.id)}
                    >
                      {isDone ? 'Mark Incomplete' : 'Mark Module Complete'}
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
