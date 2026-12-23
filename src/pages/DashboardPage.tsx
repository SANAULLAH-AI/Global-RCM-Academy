import { ArrowRight, BookOpen, MessageSquare, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CourseCard } from '../components/learning/CourseCard';
import { ProgressBar } from '../components/learning/ProgressBar';
import { ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MetaRow } from '../components/ui/MetaText';
import { PageContainer, SectionHeader } from '../components/ui/PageContainer';
import { COURSES, getCourseById, getLessonById, getLessonsForCourse, LESSONS } from '../data/courses';
import { PROFESSIONAL_SKILL_MODULES } from '../data/career';
import { TRAINING_SIMULATIONS } from '../data/trainingLab';
import { useAssessmentStore } from '../hooks/useAssessmentStore';
import { useCareerStore } from '../hooks/useCareerStore';
import { useLabProgress } from '../hooks/useLabProgress';
import { useProgress } from '../hooks/useProgress';
import { buildCoursePath, buildLessonPath, ROUTES } from '../routes/routes';

export function DashboardPage() {
  const { progress } = useProgress();
  const { labState } = useLabProgress();
  const { state: assessmentState, assessments } = useAssessmentStore();
  const { state: careerState } = useCareerStore();

  const completedLabs = Object.values(labState.simulations).filter((s) => s.completed).length;
  const resumeSim = TRAINING_SIMULATIONS.find((s) => Boolean(labState.simulations[s.id]?.inProgress));
  const passedAssessmentsCount = new Set(
    assessmentState.completedAttempts.filter((a) => a.result?.passed).map((a) => a.assessmentId)
  ).size;

  const enrolledCourses = progress.enrolledCourseIds
    .map((id) => getCourseById(id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const recommendedCourses = COURSES.filter(
    (c) => !progress.enrolledCourseIds.includes(c.id)
  ).slice(0, 3);

  const recommendedLessons = LESSONS.filter(
    (l) => !progress.completedLessonIds.includes(l.id)
  ).slice(0, 3);

  const continueCourse = progress.lastAccessed
    ? getCourseById(progress.lastAccessed.courseId)
    : enrolledCourses[0];
  const continueLesson = progress.lastAccessed
    ? getLessonById(progress.lastAccessed.lessonId)
    : continueCourse
      ? getLessonsForCourse(continueCourse)[0]
      : undefined;

  const totalLessons = LESSONS.length;
  const completedCount = progress.completedLessonIds.length;
  const overallPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
  const weeklyGoalPercent = Math.min(
    100,
    Math.round((progress.weeklyCompletedMinutes / Math.max(1, progress.weeklyGoalMinutes)) * 100)
  );

  return (
    <div className="py-10 lg:py-12">
      <PageContainer>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-[#E2E8F0] pb-6">
          <div>
            <p className="text-xs font-semibold text-[#0F766E]">Learner Workspace</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#0B1F3A]">
              Learner Dashboard
            </h1>
            <p className="mt-1.5 text-sm text-[#475569]">
              Progress is currently saved locally in your browser until authentication and Firestore are connected.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <ButtonLink to={ROUTES.assistant} variant="outline" size="sm">
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>AI Assistant Prototype</span>
            </ButtonLink>
            <ButtonLink to={ROUTES.explore} variant="primary" size="sm">
              Explore Courses
            </ButtonLink>
          </div>
        </div>

        {/* Learning Statistics Row */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <p className="text-xs text-[#64748B]">Overall sample completion</p>
            <p className="mt-2 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
              {overallPercent}%
            </p>
            <p className="mt-1 text-xs text-[#64748B] tabular-nums">
              {completedCount} of {totalLessons} sample lessons
            </p>
          </Card>

          <Card>
            <p className="text-xs text-[#64748B]">Enrolled courses</p>
            <p className="mt-2 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
              {enrolledCourses.length}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">Active tracks in workspace</p>
          </Card>

          <Card>
            <p className="text-xs text-[#64748B]">Weekly study progress</p>
            <p className="mt-2 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
              {progress.weeklyCompletedMinutes}m
            </p>
            <ProgressBar
              value={weeklyGoalPercent}
              showPercent={false}
              className="mt-2"
              label="Weekly study goal"
            />
          </Card>

          <Card>
            <p className="text-xs text-[#64748B]">Assessments passed</p>
            <p className="mt-2 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
              {passedAssessmentsCount}/{assessments.filter((a) => a.status === 'published').length}
            </p>
            <p className="mt-1 text-xs text-[#64748B] tabular-nums">
              {assessmentState.certificates.length} cert{assessmentState.certificates.length === 1 ? '' : 's'} · {progress.completedQuizIds.length} starter quiz{progress.completedQuizIds.length === 1 ? '' : 'zes'}
            </p>
          </Card>
        </div>

        {/* Continue Learning Spotlight */}
        {continueCourse && continueLesson && (
          <Card tone="navy" padding="lg" className="mt-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#5EEAD4]">Continue Learning</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">{continueLesson.title}</h2>
                <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">{continueLesson.summary}</p>
                <p className="mt-3 text-xs text-[#94A3B8]">
                  Course: {continueCourse.title} · {continueLesson.durationMinutes} min · {continueLesson.level}
                </p>
              </div>
              <div className="shrink-0">
                <ButtonLink
                  to={buildLessonPath(continueCourse.id, continueLesson.id)}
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

        {/* Enrolled Courses */}
        <section className="mt-12">
          <SectionHeader
            title="Enrolled courses"
            description="Sample courses currently pinned to your learner workspace."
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
                Open any sample course from Explore Learning to enroll and track progress.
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

        {/* Recommended Next Lessons & Courses */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <section className="lg:col-span-7">
            <h2 className="text-xl font-semibold text-[#0B1F3A]">Recommended lessons</h2>
            <p className="mt-1 text-sm text-[#64748B]">Suggested next reads based on incomplete sample modules.</p>
            <div className="mt-5 divide-y divide-[#E2E8F0] rounded-lg border border-[#E2E8F0] bg-white">
              {recommendedLessons.length === 0 ? (
                <div className="p-6 text-sm text-[#475569]">
                  You have completed every sample lesson currently available in this milestone.
                </div>
              ) : (
                recommendedLessons.map((lesson) => (
                  <Link
                    key={lesson.id}
                    to={buildLessonPath(lesson.courseId, lesson.id)}
                    className="flex items-start justify-between gap-4 p-5 hover:bg-[#F8FAFC] transition-colors"
                  >
                    <div>
                      <MetaRow
                        items={[lesson.jurisdiction, lesson.level, `${lesson.durationMinutes} min`]}
                        className="mb-1.5"
                      />
                      <h3 className="text-sm font-semibold text-[#0B1F3A]">{lesson.title}</h3>
                      <p className="mt-1 text-xs text-[#64748B] leading-relaxed">{lesson.summary}</p>
                    </div>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                  </Link>
                ))
              )}
            </div>
          </section>

          <section className="lg:col-span-5">
            <h2 className="text-xl font-semibold text-[#0B1F3A]">Quick study actions</h2>
            <p className="mt-1 text-sm text-[#64748B]">Reinforce concepts with reference tools and practice.</p>
            <div className="mt-5 space-y-3">
              <Link
                to={ROUTES.learnerCareers}
                className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-white p-4 hover:border-[#0F766E] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Target className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0B1F3A]">Career Center &amp; Readiness</p>
                    <p className="text-xs text-[#64748B] tabular-nums">
                      {careerState.savedRoleIds.length} saved role{careerState.savedRoleIds.length === 1 ? '' : 's'} · {careerState.completedSkillModuleIds.length}/{PROFESSIONAL_SKILL_MODULES.length} skills · {careerState.interviewHistory.length} interview Qs
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
              </Link>

              <Link
                to={ROUTES.learnerAssessments}
                className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-white p-4 hover:border-[#0F766E] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Target className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0B1F3A]">Assessment Engine</p>
                    <p className="text-xs text-[#64748B] tabular-nums">
                      {passedAssessmentsCount}/{assessments.filter((a) => a.status === 'published').length} passed · {assessmentState.completedAttempts.length} attempt{assessmentState.completedAttempts.length === 1 ? '' : 's'}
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
                      {resumeSim
                        ? resumeSim.title
                        : `${completedLabs} of ${TRAINING_SIMULATIONS.length} simulations completed`}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
              </Link>

              <Link
                to={ROUTES.practice}
                className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-white p-4 hover:border-[#94A3B8] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Target className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0B1F3A]">Practice &amp; Assessments</p>
                    <p className="text-xs text-[#64748B]">Quizzes, flashcards, and case studies</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
              </Link>

              <Link
                to={ROUTES.glossary}
                className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-white p-4 hover:border-[#94A3B8] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <BookOpen className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0B1F3A]">A–Z Billing Glossary</p>
                    <p className="text-xs text-[#64748B]">Quick definitions &amp; abbreviation index</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
              </Link>

              {recommendedCourses[0] && (
                <Link
                  to={buildCoursePath(recommendedCourses[0].id)}
                  className="block rounded-lg border border-[#E2E8F0] bg-[#F3F6FA] p-4 hover:border-[#94A3B8] transition-colors"
                >
                  <p className="text-xs font-semibold text-[#0F766E]">Suggested course</p>
                  <p className="mt-1 text-sm font-semibold text-[#0B1F3A]">
                    {recommendedCourses[0].title}
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">{recommendedCourses[0].durationLabel}</p>
                </Link>
              )}
            </div>
          </section>
        </div>
      </PageContainer>
    </div>
  );
}
