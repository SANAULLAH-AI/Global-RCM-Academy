import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  Cloud,
  CloudOff,
  Compass,
  Flame,
  History,
  MessageSquare,
  RefreshCw,
  Target,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CourseCard } from '../components/learning/CourseCard';
import { ProgressBar } from '../components/learning/ProgressBar';
import { Button, ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PageContainer, SectionHeader } from '../components/ui/PageContainer';
import { getCourseById, getLessonById, getLessonsForCourse } from '../data/courses';
import { PROFESSIONAL_SKILL_MODULES } from '../data/career';
import { TRAINING_SIMULATIONS } from '../data/trainingLab';
import { useAssessmentStore } from '../hooks/useAssessmentStore';
import { useAuthRole } from '../hooks/useAuthRole';
import { useCareerStore } from '../hooks/useCareerStore';
import { useLabProgress } from '../hooks/useLabProgress';
import { useProgress } from '../hooks/useProgress';
import { syncLearnerSnapshot, type CloudSyncStatus } from '../lib/learnerSync';
import { buildLessonPath, ROUTES } from '../routes/routes';
import { buildLearnerIntelligence } from '../utils/learnerIntelligence';

export function DashboardPage() {
  const { progress, replaceProgressFromMerge } = useProgress();
  const { labState, replaceLabStateFromMerge } = useLabProgress();
  const { state: assessmentState, replaceAssessmentStateFromMerge } = useAssessmentStore();
  const { state: careerState } = useCareerStore();
  const { firebaseUser, signInStaff } = useAuthRole();

  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>(
    firebaseUser ? 'synced' : 'local-only'
  );
  const [syncMessage, setSyncMessage] = useState<string>('');

  const intel = useMemo(
    () => buildLearnerIntelligence(progress, assessmentState, labState),
    [progress, assessmentState, labState]
  );

  const resumeSim = TRAINING_SIMULATIONS.find((s) => Boolean(labState.simulations[s.id]?.inProgress));
  const enrolledCourses = progress.enrolledCourseIds
    .map((id) => getCourseById(id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const recentEngine = (progress.recentlyViewed ?? []).slice(0, 5);
  const continueCourse = progress.lastAccessed
    ? getCourseById(progress.lastAccessed.courseId)
    : enrolledCourses[0];
  const continueLesson = progress.lastAccessed
    ? getLessonById(progress.lastAccessed.lessonId)
    : continueCourse
      ? getLessonsForCourse(continueCourse)[0]
      : undefined;

  const activeDomains = intel.domainCoverage.filter((d) => d.completedLessons > 0).slice(0, 8);

  const handleCloudSync = async () => {
    setSyncStatus('syncing');
    setSyncMessage('');
    try {
      const res = await syncLearnerSnapshot(progress, assessmentState, labState);
      if (res.ok) {
        replaceProgressFromMerge(res.mergedProgress);
        replaceAssessmentStateFromMerge(res.mergedAssessments);
        replaceLabStateFromMerge(res.mergedLab);
        setSyncStatus('synced');
        setSyncMessage(`Synced ${res.syncedAt?.slice(11, 19) ?? ''} UTC — local & cloud merged safely.`);
      } else {
        setSyncStatus('local-only');
        setSyncMessage(res.message);
      }
    } catch (err) {
      setSyncStatus('error');
      setSyncMessage(
        err instanceof Error ? err.message : 'Cloud sync failed; local progress remains safe.'
      );
    }
  };

  return (
    <div className="py-10 lg:py-12">
      <PageContainer>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-[#E2E8F0] pb-6">
          <div>
            <p className="text-xs font-semibold text-[#0F766E]">Learner Workspace &amp; Analytics</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#0B1F3A]">
              Learner Dashboard
            </h1>
            <p className="mt-1.5 text-sm text-[#475569]">
              No account required. All metrics reflect real stored progress across 183 published lessons and 37 taxonomy domains.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <ButtonLink to={ROUTES.learnerAiTutor} variant="outline" size="sm">
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Open AI Tutor</span>
            </ButtonLink>
            <ButtonLink to={ROUTES.learningEngine} variant="primary" size="sm">
              Browse 183 Lessons
            </ButtonLink>
          </div>
        </div>

        {/* Optional Cloud Sync Strip */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-xs">
          <div className="flex items-start sm:items-center gap-2.5 text-[#334155]">
            {firebaseUser ? (
              <Cloud className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
            ) : (
              <CloudOff className="h-4 w-4 shrink-0 text-[#64748B]" aria-hidden="true" />
            )}
            <span>
              {firebaseUser ? (
                <>
                  Optional cloud sync active for <strong>{firebaseUser.email}</strong>
                  {syncStatus === 'error' && <span className="text-[#991B1B]"> · Error</span>}
                  {syncMessage ? ` · ${syncMessage}` : ' · Local data preserved & safely merged.'}
                </>
              ) : (
                'Anonymous Local Mode — progress is saved privately in this browser. Optional sign-in enables cross-device sync without losing local progress.'
              )}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {firebaseUser ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => void handleCloudSync()}
                disabled={syncStatus === 'syncing'}
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>{syncStatus === 'syncing' ? 'Syncing…' : 'Sync Now'}</span>
              </Button>
            ) : (
              <Button variant="outline" size="sm" onClick={() => void signInStaff()}>
                Optional Google Sync
              </Button>
            )}
          </div>
        </div>

        {/* Real Learning Analytics KPI Row */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <p className="text-xs text-[#64748B]">Curriculum progress</p>
            <p className="mt-2 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
              {intel.overallCurriculumPercent}%
            </p>
            <p className="mt-1 text-xs text-[#64748B] tabular-nums">
              {intel.completedEngineLessons} of {intel.totalPublishedLessons} published lessons
            </p>
          </Card>

          <Card>
            <p className="text-xs text-[#64748B]">Domains covered</p>
            <p className="mt-2 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
              {intel.domainsStarted}/{intel.totalDomains}
            </p>
            <p className="mt-1 text-xs text-[#64748B] tabular-nums">
              {intel.domainsCompleted} fully completed
            </p>
          </Card>

          <Card>
            <p className="text-xs text-[#64748B]">Assessments &amp; Labs</p>
            <p className="mt-2 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
              {intel.assessmentAveragePercent !== null ? `${intel.assessmentAveragePercent}%` : '—'}
            </p>
            <p className="mt-1 text-xs text-[#64748B] tabular-nums">
              {intel.passedAssessmentsCount}/{intel.totalPublishedAssessments} passed · {intel.completedSimulationsCount}/{intel.totalSimulations} labs
            </p>
          </Card>

          <Card>
            <p className="text-xs text-[#64748B] flex items-center gap-1">
              <Flame className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
              <span>Daily streak &amp; certs</span>
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
              {progress.studyStreakDays}d
            </p>
            <p className="mt-1 text-xs text-[#64748B] tabular-nums">
              {assessmentState.certificates.length} cert{assessmentState.certificates.length === 1 ? '' : 's'} · {progress.bookmarkedIds.length} bookmark{progress.bookmarkedIds.length === 1 ? '' : 's'}
            </p>
          </Card>
        </div>

        {/* Continue Learning Spotlight */}
        {(recentEngine[0] || (continueCourse && continueLesson)) && (
          <Card tone="navy" padding="lg" className="mt-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#5EEAD4]">Resume Learning</p>
                {recentEngine[0] ? (
                  <>
                    <h2 className="mt-2 text-2xl font-semibold text-white">
                      {recentEngine[0].title ?? recentEngine[0].lessonId}
                    </h2>
                    <p className="mt-2 text-xs text-[#94A3B8]">
                      Last visited {recentEngine[0].viewedAt.slice(0, 10)} · Learning Engine Lesson
                    </p>
                  </>
                ) : (
                  <>
                    <h2 className="mt-2 text-2xl font-semibold text-white">{continueLesson?.title}</h2>
                    <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">{continueLesson?.summary}</p>
                    <p className="mt-3 text-xs text-[#94A3B8]">
                      Course: {continueCourse?.title} · {continueLesson?.durationMinutes} min · {continueLesson?.level}
                    </p>
                  </>
                )}
              </div>
              <div className="shrink-0">
                <ButtonLink
                  to={
                    recentEngine[0]?.slug
                      ? `/lessons/${recentEngine[0].slug}`
                      : continueCourse && continueLesson
                        ? buildLessonPath(continueCourse.id, continueLesson.id)
                        : ROUTES.learningEngine
                  }
                  variant="teal"
                  size="lg"
                >
                  <span>Resume Lesson</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </Card>
        )}

        {/* Personalized Recommendations & Weak Topics */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <section className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-[#0B1F3A] flex items-center gap-2">
                <Compass className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                <span>Recommended next steps</span>
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Evidence-based suggestions strictly derived from your real local/synced activity.
              </p>
              <div className="mt-4 divide-y divide-[#E2E8F0] rounded-lg border border-[#E2E8F0] bg-white">
                {intel.recommendations.map((rec) => (
                  <Link
                    key={rec.id}
                    to={rec.to}
                    className="flex items-start justify-between gap-4 p-4 hover:bg-[#F8FAFC] transition-colors"
                  >
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#0F766E]">
                        {rec.kind}
                      </p>
                      <h3 className="mt-0.5 text-sm font-semibold text-[#0B1F3A]">{rec.title}</h3>
                      <p className="mt-1 text-xs text-[#64748B] leading-relaxed">{rec.reason}</p>
                    </div>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            {intel.weakTopics.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-[#0B1F3A] flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                  <span>Topics to review (from assessment results)</span>
                </h2>
                <div className="mt-3 space-y-2.5">
                  {intel.weakTopics.map((w) => (
                    <div
                      key={w.domainId}
                      className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 text-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                    >
                      <div>
                        <p className="font-semibold text-[#92400E]">{w.domainTitle}</p>
                        <p className="text-[#78350F] mt-0.5">{w.reason}</p>
                      </div>
                      {w.recommendedLessonSlug && (
                        <Link
                          to={`/lessons/${w.recommendedLessonSlug}`}
                          className="font-semibold text-[#0B1F3A] hover:underline shrink-0"
                        >
                          Review lesson →
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recently viewed */}
            {recentEngine.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-[#0B1F3A] flex items-center gap-2">
                  <History className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                  <span>Recently viewed lessons</span>
                </h2>
                <div className="mt-3 divide-y divide-[#E2E8F0] rounded-lg border border-[#E2E8F0] bg-white">
                  {recentEngine.map((v) => (
                    <Link
                      key={v.lessonId}
                      to={v.slug ? `/lessons/${v.slug}` : ROUTES.learningEngine}
                      className="flex items-center justify-between px-4 py-3 text-sm hover:bg-[#F8FAFC]"
                    >
                      <span className="font-medium text-[#0B1F3A] truncate">
                        {v.title ?? v.lessonId}
                      </span>
                      <span className="text-xs font-mono text-[#94A3B8] shrink-0 ml-3">
                        {v.viewedAt.slice(0, 10)}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>

          <section className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-[#0B1F3A]">Quick study actions</h2>
              <div className="mt-4 space-y-3">
                <Link
                  to={ROUTES.learnerAssessments}
                  className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-white p-4 hover:border-[#0F766E] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Target className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-[#0B1F3A]">Assessment Engine</p>
                      <p className="text-xs text-[#64748B] tabular-nums">
                        {intel.passedAssessmentsCount}/{intel.totalPublishedAssessments} passed · {assessmentState.completedAttempts.length} attempt{assessmentState.completedAttempts.length === 1 ? '' : 's'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                </Link>

                <Link
                  to={resumeSim ? `${ROUTES.learnerTrainingLab}/${resumeSim.slug}` : ROUTES.learnerTrainingLab}
                  className="flex items-center justify-between rounded-lg border border-[#0F766E]/40 bg-[#F0FDFA]/50 p-4 hover:border-[#0F766E] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Target className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-[#0B1F3A]">
                        {resumeSim ? `Resume Sim ${resumeSim.number}` : 'Practical Training Lab'}
                      </p>
                      <p className="text-xs text-[#64748B] tabular-nums">
                        {intel.completedSimulationsCount}/{intel.totalSimulations} completed
                        {intel.simulationAveragePercent !== null ? ` · avg ${intel.simulationAveragePercent}%` : ''}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                </Link>

                <Link
                  to={ROUTES.learnerCertificates}
                  className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-white p-4 hover:border-[#0F766E] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Award className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-[#0B1F3A]">Certificates &amp; Verification</p>
                      <p className="text-xs text-[#64748B] tabular-nums">
                        {assessmentState.certificates.length} issued record{assessmentState.certificates.length === 1 ? '' : 's'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                </Link>

                <Link
                  to={ROUTES.learnerCareers}
                  className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-white p-4 hover:border-[#0F766E] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <BookOpen className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-[#0B1F3A]">Career Center</p>
                      <p className="text-xs text-[#64748B] tabular-nums">
                        {careerState.completedSkillModuleIds.length}/{PROFESSIONAL_SKILL_MODULES.length} skills · {careerState.savedRoleIds.length} saved role{careerState.savedRoleIds.length === 1 ? '' : 's'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {activeDomains.length > 0 && (
              <Card padding="md">
                <h3 className="text-sm font-semibold text-[#0B1F3A]">Active domain coverage</h3>
                <div className="mt-3 space-y-3">
                  {activeDomains.map((d) => (
                    <Link key={d.domainId} to={`/taxonomy/${d.domainSlug}`} className="block group">
                      <ProgressBar
                        value={d.completionPercent}
                        label={`${String(d.number).padStart(2, '0')}. ${d.title} (${d.completedLessons}/${d.publishedLessons})`}
                      />
                    </Link>
                  ))}
                </div>
              </Card>
            )}
          </section>
        </div>

        {/* Enrolled Courses */}
        <section className="mt-12">
          <SectionHeader
            title="Enrolled courses"
            description="Optional pinned courses in your learner workspace — no account required."
            action={
              <ButtonLink to={ROUTES.explore} variant="outline" size="sm">
                Add more courses
              </ButtonLink>
            }
          />
          {enrolledCourses.length === 0 ? (
            <Card className="mt-6 text-center py-10">
              <BookOpen className="mx-auto h-6 w-6 text-[#94A3B8]" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-[#0B1F3A]">No enrolled courses yet</p>
              <p className="mt-1 text-xs text-[#64748B]">
                Open any course from Explore Learning to track completion locally.
              </p>
              <ButtonLink to={ROUTES.explore} variant="primary" size="sm" className="mt-4">
                Browse Explore Learning
              </ButtonLink>
            </Card>
          ) : (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {enrolledCourses.map((course) => {
                const courseLessons = getLessonsForCourse(course);
                const done = courseLessons.filter((l) =>
                  progress.completedLessonIds.includes(l.id)
                ).length;
                const pct =
                  courseLessons.length > 0 ? Math.round((done / courseLessons.length) * 100) : 0;
                return <CourseCard key={course.id} course={course} progressPercent={pct} />;
              })}
            </div>
          )}
        </section>
      </PageContainer>
    </div>
  );
}
