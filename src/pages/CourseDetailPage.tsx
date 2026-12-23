import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ProgressBar } from '../components/learning/ProgressBar';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button, ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MetaRow } from '../components/ui/MetaText';
import { PageContainer } from '../components/ui/PageContainer';
import { EmptyState } from '../components/ui/States';
import { getCourseById, getLessonById, getLessonsForCourse } from '../data/courses';
import { useProgress } from '../hooks/useProgress';
import { buildLessonPath, ROUTES } from '../routes/routes';

export function CourseDetailPage() {
  const { courseId } = useParams();
  const { progress, toggleCourseEnrollment } = useProgress();
  const course = courseId ? getCourseById(courseId) : undefined;

  if (!course) {
    return (
      <PageContainer className="py-16">
        <EmptyState
          title="Course not found"
          description="The requested course outline could not be located in this milestone's sample catalog."
          action={
            <ButtonLink to={ROUTES.explore} variant="primary">
              Return to Explore Learning
            </ButtonLink>
          }
        />
      </PageContainer>
    );
  }

  const allLessons = getLessonsForCourse(course);
  const completedInCourse = allLessons.filter((l) =>
    progress.completedLessonIds.includes(l.id)
  ).length;
  const pct = allLessons.length > 0 ? Math.round((completedInCourse / allLessons.length) * 100) : 0;
  const isEnrolled = progress.enrolledCourseIds.includes(course.id);
  const nextLesson =
    allLessons.find((l) => !progress.completedLessonIds.includes(l.id)) ?? allLessons[0];

  return (
    <div className="py-10 lg:py-12">
      <PageContainer>
        <Breadcrumbs
          items={[
            { label: 'Home', to: ROUTES.home },
            { label: 'Explore Learning', to: ROUTES.explore },
            { label: course.title },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <MetaRow
              items={[course.jurisdiction, course.level, course.durationLabel, 'Sample Foundation Course']}
              className="mb-3"
            />
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              {course.title}
            </h1>
            <p className="mt-4 text-base text-[#334155] leading-relaxed max-w-[68ch]">
              {course.overview}
            </p>

            {/* Outcomes */}
            <section className="mt-10">
              <h2 className="text-xl font-semibold text-[#0B1F3A]">Learning outcomes</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#334155]">
                {course.outcomes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Course Outline */}
            <section className="mt-10">
              <h2 className="text-xl font-semibold text-[#0B1F3A]">Course outline</h2>
              <div className="mt-4 space-y-4">
                {course.modules.map((mod) => (
                  <div key={mod.id} className="rounded-lg border border-[#E2E8F0] bg-white overflow-hidden">
                    <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5">
                      <h3 className="text-sm font-semibold text-[#0B1F3A]">{mod.title}</h3>
                      <p className="mt-0.5 text-xs text-[#64748B]">{mod.description}</p>
                    </div>
                    <div className="divide-y divide-[#F1F5F9]">
                      {mod.lessonIds.map((lessonId) => {
                        const lesson = getLessonById(lessonId);
                        if (!lesson) return null;
                        const completed = progress.completedLessonIds.includes(lesson.id);
                        return (
                          <Link
                            key={lesson.id}
                            to={buildLessonPath(course.id, lesson.id)}
                            className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-[#F8FAFC] transition-colors"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-[#0B1F3A]">
                                  {lesson.order}. {lesson.title}
                                </span>
                                {completed && (
                                  <span className="text-xs font-medium text-[#0F766E]">Completed</span>
                                )}
                              </div>
                              <p className="mt-0.5 text-xs text-[#64748B] line-clamp-1">
                                {lesson.summary}
                              </p>
                            </div>
                            <span className="text-xs text-[#64748B] font-mono tabular-nums shrink-0">
                              {lesson.durationMinutes} min
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Citations */}
            <section className="mt-10 border-t border-[#E2E8F0] pt-8">
              <h2 className="text-base font-semibold text-[#0B1F3A]">Source attribution &amp; review dates</h2>
              <div className="mt-4 space-y-3">
                {course.citations.map((cit) => (
                  <div key={cit.id} className="text-sm text-[#475569]">
                    <a
                      href={cit.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#0F766E] hover:underline"
                    >
                      <span>{cit.title}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      {cit.publisher} · {cit.jurisdiction} · Published {cit.publishedDate} · Reviewed {cit.lastReviewedDate}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <Card className="lg:sticky lg:top-24">
              <p className="text-xs font-semibold text-[#0F766E]">Course Access</p>
              <ProgressBar
                value={pct}
                label={`${completedInCourse} of ${allLessons.length} sample lessons completed`}
                className="mt-4"
              />
              <div className="mt-5 space-y-2.5">
                {nextLesson && (
                  <ButtonLink
                    to={buildLessonPath(course.id, nextLesson.id)}
                    variant="primary"
                    size="lg"
                    className="w-full"
                  >
                    <span>{completedInCourse > 0 ? 'Continue Learning' : 'Start First Lesson'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                )}
                <Button
                  variant="outline"
                  size="md"
                  className="w-full"
                  onClick={() => toggleCourseEnrollment(course.id)}
                >
                  {isEnrolled ? 'Remove from Dashboard' : 'Add to Dashboard'}
                </Button>
              </div>

              <div className="mt-6 border-t border-[#E2E8F0] pt-5 space-y-3 text-xs text-[#475569]">
                <div>
                  <p className="font-semibold text-[#0B1F3A]">Prerequisites</p>
                  <ul className="mt-1 space-y-1">
                    {course.prerequisites.map((pre, i) => (
                      <li key={i}>{pre}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Published</span>
                  <span className="font-mono tabular-nums text-[#0B1F3A]">{course.publishedDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Last reviewed</span>
                  <span className="font-mono tabular-nums text-[#0B1F3A]">{course.lastReviewedDate}</span>
                </div>
              </div>
            </Card>
          </aside>
        </div>
      </PageContainer>
    </div>
  );
}
