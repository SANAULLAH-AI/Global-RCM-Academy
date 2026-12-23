import { CheckCircle2, PhoneCall } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { AR_CALLING_SCENARIOS } from '../../data/career';
import { TRAINING_SIMULATIONS } from '../../data/trainingLab';
import { useCareerStore } from '../../hooks/useCareerStore';

export function ARCallingPracticePanel() {
  const { state, addARCallLog } = useCareerStore();
  const [selectedId, setSelectedId] = useState<string>(AR_CALLING_SCENARIOS[0].id);
  const [selectedOutcome, setSelectedOutcome] = useState<string>('');
  const [notesByField, setNotesByField] = useState<Record<string, string>>({});
  const [nextActionNote, setNextActionNote] = useState('');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const scenario =
    AR_CALLING_SCENARIOS.find((s) => s.id === selectedId) ?? AR_CALLING_SCENARIOS[0];

  const handleSelectScenario = (id: string) => {
    setSelectedId(id);
    setSelectedOutcome('');
    setNotesByField({});
    setNextActionNote('');
    setSavedNotice(null);
  };

  const handleSaveLog = () => {
    addARCallLog({
      id: `call-${Date.now()}`,
      scenarioId: scenario.id,
      selectedOutcome: selectedOutcome || 'No outcome selected',
      notesByField: { ...notesByField },
      nextActionNote: nextActionNote.trim(),
      completedAt: new Date().toISOString(),
    });
    setSavedNotice(
      'Call documentation log saved to your Learner Workspace. Always double-check reference IDs and next follow-up dates.'
    );
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-[#E2E8F0] pb-4">
        <h2 className="text-xl font-semibold text-[#0B1F3A]">
          AR Calling &amp; Payer Communication Practice
        </h2>
        <p className="mt-1 text-sm text-[#475569]">
          7 fictional educational payer-call scenarios covering status checks, pending claims, missing info, denials, payments, appeals, and authorizations.
        </p>
        <p className="mt-2 text-xs text-[#64748B]">
          Educational script only — never a substitute for employer SOPs or payer-specific instructions. All claim IDs and names are synthetic.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Scenario Picker */}
        <div className="lg:col-span-4 space-y-2">
          {AR_CALLING_SCENARIOS.map((sc) => {
            const count = state.arCallLogs.filter((l) => l.scenarioId === sc.id).length;
            const active = sc.id === scenario.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleSelectScenario(sc.id)}
                className={`w-full text-left rounded-lg border p-3.5 transition-colors cursor-pointer ${
                  active
                    ? 'border-[#0F766E] bg-[#F0FDFA]'
                    : 'border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                  <span className="font-medium text-[#0F766E]">{sc.scenarioType}</span>
                  <span>{sc.difficulty}</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-[#0B1F3A]">{sc.title}</p>
                {count > 0 && (
                  <p className="mt-1 text-[11px] text-[#0F766E] font-medium">
                    Logged {count} practice session{count === 1 ? '' : 's'}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* Scenario Detail & Documentation Exercise */}
        <div className="lg:col-span-8 space-y-5">
          <Card padding="lg" className="space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#0F766E]">
                Scenario {String(scenario.number).padStart(2, '0')} · {scenario.scenarioType} · {scenario.difficulty}
              </p>
              <h3 className="mt-1 text-xl font-semibold text-[#0B1F3A]">{scenario.title}</h3>
              <div className="mt-3 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] p-3 text-sm text-[#334155]">
                {scenario.fictionalCaseSummary}
              </div>
              <p className="mt-2 text-xs text-[#64748B]">{scenario.educationalDisclaimer}</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-[#0B1F3A]">
                  Prepare Before Calling
                </h4>
                <ul className="mt-2 list-disc pl-4 space-y-1 text-sm text-[#334155]">
                  {scenario.prepChecklist.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-[#0B1F3A]">
                  Professional Question Structures
                </h4>
                <ul className="mt-2 list-disc pl-4 space-y-1 text-sm text-[#334155]">
                  {scenario.questionStructures.map((q, idx) => (
                    <li key={idx}>{q}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-[#0F766E]">
                Sample Opening Statement
              </h4>
              <p className="mt-1.5 rounded-md border border-[#99F6E4] bg-[#F0FDFA] p-3 text-sm text-[#134E4A] italic">
                “{scenario.sampleOpening}”
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-[#0B1F3A]">
                Sample Conversation Script (Fictional)
              </h4>
              <div className="mt-2 space-y-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                {scenario.sampleScript.map((line, i) => (
                  <div key={i} className="text-sm leading-relaxed">
                    <span
                      className={`font-semibold ${
                        line.speaker === 'Agent' ? 'text-[#0B1F3A]' : 'text-[#0F766E]'
                      }`}
                    >
                      {line.speaker}:{' '}
                    </span>
                    <span className="text-[#334155]">{line.line}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Outcome & Documentation Template */}
            <div className="border-t border-[#E2E8F0] pt-5 space-y-4">
              <h4 className="text-sm font-semibold text-[#0B1F3A] flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                <span>Call Documentation &amp; Outcome Exercise</span>
              </h4>

              <div className="grid gap-3 sm:grid-cols-2">
                {scenario.documentationTemplate.map((tmpl) => (
                  <div key={tmpl.field}>
                    <label className="block text-xs font-medium text-[#0B1F3A] mb-1">
                      {tmpl.field}
                    </label>
                    <input
                      type="text"
                      value={notesByField[tmpl.field] ?? ''}
                      onChange={(e) =>
                        setNotesByField((prev) => ({ ...prev, [tmpl.field]: e.target.value }))
                      }
                      placeholder={tmpl.placeholder}
                      className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                    />
                    <p className="mt-0.5 text-[11px] text-[#64748B]">{tmpl.guidance}</p>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-xs font-semibold text-[#0B1F3A] mb-2">
                  {scenario.outcomeExercisePrompt}
                </p>
                <div className="space-y-2">
                  {scenario.sampleOutcomeOptions.map((opt, idx) => (
                    <label
                      key={idx}
                      className="flex items-start gap-2.5 rounded-md border border-[#E2E8F0] p-2.5 text-sm text-[#334155] cursor-pointer hover:bg-[#F8FAFC]"
                    >
                      <input
                        type="radio"
                        name={`outcome-${scenario.id}`}
                        checked={selectedOutcome === opt}
                        onChange={() => setSelectedOutcome(opt)}
                        className="mt-1"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
                {selectedOutcome && (
                  <div className="mt-2 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-3 text-xs text-[#334155]">
                    <span className="font-semibold text-[#0B1F3A]">Best-Practice Check: </span>
                    {scenario.expectedNextAction}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#0B1F3A] mb-1">
                  Your Final Account Summary / Next Action Note
                </label>
                <textarea
                  rows={2}
                  value={nextActionNote}
                  onChange={(e) => setNextActionNote(e.target.value)}
                  placeholder="[Date] | Call | Rep Name (Ref #) | Verified Status | Next Action & Date"
                  className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-x-4 text-xs">
                  {scenario.relatedSimulationIds.map((sid) => {
                    const sim = TRAINING_SIMULATIONS.find((s) => s.id === sid);
                    return sim ? (
                      <Link
                        key={sid}
                        to={`/training-lab/${sim.slug}`}
                        className="font-medium text-[#0F766E] hover:underline"
                      >
                        Practice Lab: {sim.title}
                      </Link>
                    ) : null;
                  })}
                </div>
                <Button variant="teal" size="sm" onClick={handleSaveLog}>
                  Save Call Log
                </Button>
              </div>

              {savedNotice && (
                <div className="flex items-start gap-2 rounded-md border border-[#99F6E4] bg-[#F0FDFA] p-3 text-xs text-[#134E4A]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#0F766E]" aria-hidden="true" />
                  <span>{savedNotice}</span>
                </div>
              )}
            </div>

            <div className="border-t border-[#E2E8F0] pt-4">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-[#991B1B]">
                Common Communication Mistakes
              </h4>
              <ul className="mt-1.5 list-disc pl-5 text-sm text-[#475569] space-y-1">
                {scenario.commonMistakes.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
