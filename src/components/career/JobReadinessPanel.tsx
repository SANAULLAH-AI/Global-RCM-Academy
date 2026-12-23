import { ArrowRight, CheckCircle2, Gauge } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProgressBar } from '../learning/ProgressBar';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { INITIAL_ASSESSMENTS } from '../../data/assessments';
import { PROFESSIONAL_SKILL_MODULES } from '../../data/career';
import { LEARNING_ENGINE_LESSONS } from '../../data/lessons';
import { TRAINING_SIMULATIONS } from '../../data/trainingLab';
import { useAssessmentStore } from '../../hooks/useAssessmentStore';
import { useCareerStore } from '../../hooks/useCareerStore';
import { useLabProgress } from '../../hooks/useLabProgress';
import { useProgress } from '../../hooks/useProgress';
import { calculateJobReadiness } from '../../utils/jobReadiness';

export function JobReadinessPanel({ initialRoleId }: { initialRoleId?: string }) {
  const { roles, state: careerState, recordReadinessResult } = useCareerStore();
  const { progress } = useProgress();
  const { labState } = useLabProgress();
  const { state: assessmentState } = useAssessmentStore();

  const [selectedRoleId, setSelectedRoleId] = useState<string>(
    initialRoleId || careerState.savedRoleIds[0] || roles[0].id
  );
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const selectedRole = roles.find((r) => r.id === selectedRoleId) ?? roles[0];

  const liveResult = useMemo(
    () =>
      calculateJobReadiness({
        role: selectedRole,
        completedLessonIds: progress.completedLessonIds,
        labState,
        completedAttempts: assessmentState.completedAttempts,
        careerState,
      }),
    [selectedRole, progress.completedLessonIds, labState, assessmentState.completedAttempts, careerState]
  );

  const handleSaveSnapshot = () => {
    recordReadinessResult(liveResult);
    setSavedNotice(`Saved ${liveResult.overallScore}% readiness snapshot for ${selectedRole.title}.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h2 className="text-xl font-semibold text-[#0B1F3A]">Job Readiness Self-Assessment</h2>
          <p className="mt-1 text-sm text-[#475569]">
            Live educational snapshot computed directly from your completed lessons, Training Lab simulations, Assessment Engine scores, Professional Skills, and practice logs.
          </p>
        </div>
        <div className="shrink-0 w-full sm:w-72">
          <label className="block text-xs font-medium text-[#475569] mb-1">Evaluate Target Role</label>
          <select
            value={selectedRole.id}
            onChange={(e) => {
              setSelectedRoleId(e.target.value);
              setSavedNotice(null);
            }}
            className="w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
          >
            {roles.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title} ({r.levelBand})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Overall Summary Card */}
      <Card tone="navy" padding="lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#5EEAD4] flex items-center gap-1.5">
              <Gauge className="h-4 w-4" aria-hidden="true" />
              <span>Educational Self-Assessment · Not a Hiring Guarantee</span>
            </p>
            <h3 className="text-2xl font-bold text-white">{selectedRole.title}</h3>
            <p className="text-sm text-[#CBD5E1]">
              Next recommended milestone: {liveResult.nextMilestone}
            </p>
          </div>
          <div className="shrink-0 text-left lg:text-right">
            <p className="font-display text-4xl font-bold text-white tabular-nums">
              {liveResult.overallScore}%
            </p>
            <p className="text-xs font-medium text-[#5EEAD4] mt-0.5">{liveResult.readinessBand}</p>
            <Button variant="teal" size="sm" className="mt-3" onClick={handleSaveSnapshot}>
              Save Snapshot to Workspace
            </Button>
          </div>
        </div>
        {savedNotice && (
          <p className="mt-4 text-xs text-[#99F6E4] flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{savedNotice}</span>
          </p>
        )}
      </Card>

      {/* Six Dimensions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {liveResult.dimensions.map((dim) => (
          <Card key={dim.key} className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-semibold text-[#0B1F3A]">{dim.label}</h4>
              <span
                className={`text-xs font-semibold ${
                  dim.status === 'Strong'
                    ? 'text-[#0F766E]'
                    : dim.status === 'Developing'
                      ? 'text-[#B45309]'
                      : 'text-[#64748B]'
                }`}
              >
                {dim.score}%
              </span>
            </div>
            <ProgressBar value={dim.score} showPercent={false} label={dim.label} />
            <p className="text-xs text-[#64748B] leading-relaxed">{dim.evidence}</p>
          </Card>
        ))}
      </div>

      {/* Strengths & Gaps */}
      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <h4 className="text-base font-semibold text-[#0B1F3A]">Skill Strengths</h4>
          <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-[#334155]">
            {liveResult.strengths.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </Card>
        <Card>
          <h4 className="text-base font-semibold text-[#0B1F3A]">Knowledge &amp; Practice Gaps</h4>
          <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-[#334155]">
            {liveResult.knowledgeGaps.map((g, i) => (
              <li key={i}>{g}</li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Recommended Next Learning Actions */}
      <Card padding="lg" className="space-y-4">
        <h4 className="text-base font-semibold text-[#0B1F3A]">
          Recommended Learning Activities for {selectedRole.title}
        </h4>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 text-sm">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#0F766E] mb-2">
              Lessons ({liveResult.completedTraining.lessonsCompleted}/{liveResult.completedTraining.lessonsTotalLinked})
            </p>
            <ul className="space-y-1.5">
              {selectedRole.relatedLessonIds.map((lid) => {
                const l = LEARNING_ENGINE_LESSONS.find((x) => x.lessonId === lid);
                return l ? (
                  <li key={lid}>
                    <Link to={`/lessons/${l.slug}`} className="inline-flex items-center gap-1 text-[#334155] hover:text-[#0F766E] hover:underline">
                      <span>{l.title}</span>
                      <ArrowRight className="h-3 w-3 shrink-0" />
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#0F766E] mb-2">
              Simulations ({liveResult.completedTraining.simulationsCompleted}/{liveResult.completedTraining.simulationsTotalLinked})
            </p>
            <ul className="space-y-1.5">
              {selectedRole.relatedSimulationIds.map((sid) => {
                const s = TRAINING_SIMULATIONS.find((x) => x.id === sid);
                return s ? (
                  <li key={sid}>
                    <Link to={`/training-lab/${s.slug}`} className="inline-flex items-center gap-1 text-[#334155] hover:text-[#0F766E] hover:underline">
                      <span>{s.title}</span>
                      <ArrowRight className="h-3 w-3 shrink-0" />
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#0F766E] mb-2">
              Assessments ({liveResult.completedTraining.assessmentsPassed}/{liveResult.completedTraining.assessmentsTotalLinked})
            </p>
            <ul className="space-y-1.5">
              {selectedRole.relatedAssessmentIds.map((aid) => {
                const a = INITIAL_ASSESSMENTS.find((x) => x.id === aid);
                return a ? (
                  <li key={aid}>
                    <Link to={`/assessments/${a.slug}`} className="inline-flex items-center gap-1 text-[#334155] hover:text-[#0F766E] hover:underline">
                      <span>{a.title}</span>
                      <ArrowRight className="h-3 w-3 shrink-0" />
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#0F766E] mb-2">
              Skill Modules ({liveResult.completedTraining.skillModulesCompleted}/{liveResult.completedTraining.skillModulesTotalLinked})
            </p>
            <ul className="space-y-1.5 text-xs text-[#334155]">
              {selectedRole.recommendedSkillModuleIds.map((mid) => {
                const m = PROFESSIONAL_SKILL_MODULES.find((x) => x.id === mid);
                const done = careerState.completedSkillModuleIds.includes(mid);
                return m ? (
                  <li key={mid}>
                    {done ? '✓ ' : '· '}
                    {m.title}
                  </li>
                ) : null;
              })}
            </ul>
          </div>
        </div>

        <p className="text-xs text-[#64748B] border-t border-[#E2E8F0] pt-3">
          {liveResult.disclaimer}
        </p>
      </Card>

      {/* Saved Snapshot History */}
      {careerState.readinessHistory.length > 0 && (
        <Card>
          <h4 className="text-base font-semibold text-[#0B1F3A] mb-3">
            Saved Readiness Snapshots ({careerState.readinessHistory.length})
          </h4>
          <div className="divide-y divide-[#E2E8F0] text-sm">
            {careerState.readinessHistory.slice(0, 6).map((snap) => (
              <div key={snap.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-semibold text-[#0B1F3A]">{snap.roleTitle}</span>
                  <span className="ml-2 text-xs text-[#64748B]">
                    {new Date(snap.computedAt).toLocaleDateString()}
                  </span>
                </div>
                <span className="text-xs font-semibold text-[#0F766E] tabular-nums">
                  {snap.overallScore}% · {snap.readinessBand}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
