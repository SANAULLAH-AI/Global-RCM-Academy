import { ArrowLeft, ArrowRight, Bookmark, CheckCircle2, Circle, ExternalLink } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { LessonBlockRenderer } from '../components/learning/LessonBlockRenderer';
import { ProgressBar } from '../components/learning/ProgressBar';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button, ButtonLink } from '../components/ui/Button';
import { MetaRow } from '../components/ui/MetaText';
import { PageContainer } from '../components/ui/PageContainer';
import { EmptyState } from '../components/ui/States';
import { getCourseById, getLessonById, getLessonsForCourse } from '../data/courses';
import { useProgress } from '../hooks/useProgress';
import { buildCoursePath, buildLessonPath, ROUTES } from '../routes/routes';

export function LessonPlayerPage() {
  const { courseId, lessonId } = useParams();
  const { progress, toggleLessonComplete, toggleBookmark, markLessonAccessed } = useProgress();

  const course = courseId ? getCourseById(courseId) : undefined;
  const lesson = lessonId ? getLessonById(lessonId) : undefined;

  useEffect(() => {
    if (course && lesson) {
      markLessonAccessed(course.id, lesson.id);
    }
  }, [course, lesson, markLessonAccessed]);

  if (!course || !lesson) {
    return (
      <PageContainer className="py-16">
        <EmptyState
          title="Lesson not found"
          description="This lesson could not be found in the sample foundation catalog."
          action={
            <ButtonLink to={ROUTES.explore} variant="primary">
              Back to Explore Learning
            </ButtonLink>
          }
        />
      </PageContainer>
    );
  }

  const orderedLessons = getLessonsForCourse(course);
  const currentIdx = orderedLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIdx > 0 ? orderedLessons[currentIdx - 1] : undefined;
  const nextLesson =
    currentIdx >= 0 && currentIdx < orderedLessons.length - 1
      ? orderedLessons[currentIdx + 1]
      : undefined;

  const isComplete = progress.completedLessonIds.includes(lesson.id);
  const isBookmarked = progress.bookmarkedIds.includes(lesson.id);
  const completedCount = orderedLessons.filter((l) =>
    progress.completedLessonIds.includes(l.id)
  ).length;
  const pct =
    orderedLessons.length > 0 ? Math.round((completedCount / orderedLessons.length) * 100) : 0;

  return (
    <div className="py-8 lg:py-10">
      <PageContainer width="wide">
        <Breadcrumbs
          items={[
            { label: 'Home', to: ROUTES.home },
            { label: 'Explore', to: ROUTES.explore },
            { label: course.title, to: buildCoursePath(course.id) },
            { label: lesson.title },
          ]}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Course Outline Sidebar */}
          <aside className="lg:col-span-3 order-2 lg:order-1">
            <div className="rounded-lg border border-[#E2E8F0] bg-white lg:sticky lg:top-24 overflow-hidden">
              <div className="border-b border-[#E2E8F0] p-4 bg-[#F8FAFC]">
                <p className="text-xs font-semibold text-[#0B1F3A] truncate">{course.title}</p>
                <ProgressBar value={pct} label="Course progress" className="mt-3" />
              </div>
              <nav aria-label="Course lessons" className="divide-y divide-[#F1F5F9]">
                {orderedLessons.map((item) => {
                  const active = item.id === lesson.id;
                  const done = progress.completedLessonIds.includes(item.id);
                  return (
                    <Link
                      key={item.id}
                      to={buildLessonPath(course.id, item.id)}
                      className={`flex items-start gap-2.5 px-4 py-3 text-xs transition-colors ${
                        active
                          ? 'bg-[#F0FDFA] text-[#0B1F3A] font-semibold'
                          : 'text-[#475569] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="h-4 w-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <Circle className="h-4 w-4 text-[#CBD5E1] shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <span className="flex-1 leading-snug">{item.title}</span>
                      <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums shrink-0">
                        {item.durationMinutes}m
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Main Lesson Content */}
          <article className="lg:col-span-9 order-1 lg:order-2">
            <div className="rounded-lg border border-[#E2E8F0] bg-white p-6 sm:p-8 lg:p-10">
              <MetaRow
                items={[
                  lesson.jurisdiction,
                  lesson.level,
                  `${lesson.durationMinutes} min read`,
                  `Reviewed ${lesson.lastReviewedDate}`,
                ]}
                className="mb-3"
              />
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
                {lesson.title}
              </h1>
              <p className="mt-3 text-base text-[#475569] leading-relaxed max-w-[70ch]">
                {lesson.summary}
              </p>

              <div className="mt-8 space-y-8 border-t border-[#E2E8F0] pt-8">
                {lesson.blocks.map((block, idx) => (
                  <LessonBlockRenderer key={idx} block={block} />
                ))}
              </div>

              {/* Citations */}
              <section className="mt-10 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <p className="text-xs font-semibold text-[#0B1F3A]">References &amp; Educational Scope</p>
                <div className="mt-2.5 space-y-2">
                  {lesson.citations.map((c) => (
                    <div key={c.id} className="text-xs text-[#475569]">
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#0F766E] hover:underline"
                      >
                        <span>{c.title}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                      <span className="ml-2 text-[#64748B]">
                        ({c.publisher} · {c.jurisdiction})
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[11px] text-[#64748B]">
                  Educational orientation only—not legal, medical, coding, or payer-specific professional advice.
                </p>
              </section>

              {/* Completion & Next / Previous Navigation */}
              <div className="mt-8 flex flex-col gap-4 border-t border-[#E2E8F0] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Button
                    variant={isComplete ? 'secondary' : 'teal'}
                    onClick={() => toggleLessonComplete(lesson.id, lesson.durationMinutes)}
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>{isComplete ? 'Marked Complete' : 'Mark Lesson Complete'}</span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => toggleBookmark(lesson.id)}
                  >
                    <Bookmark
                      className={`h-4 w-4 ${isBookmarked ? 'fill-[#0F766E] text-[#0F766E]' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
                  </Button>
                </div>

                <div className="flex items-center gap-3">
                  {prevLesson ? (
                    <ButtonLink
                      to={buildLessonPath(course.id, prevLesson.id)}
                      variant="outline"
                      size="sm"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Previous</span>
                    </ButtonLink>
                  ) : (
                    <ButtonLink to={buildCoursePath(course.id)} variant="outline" size="sm">
                      Course Outline
                    </ButtonLink>
                  )}

                  {nextLesson ? (
                    <ButtonLink
                      to={buildLessonPath(course.id, nextLesson.id)}
                      variant="primary"
                      size="sm"
                    >
                      <span>Next Lesson</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  ) : (
                    <ButtonLink to={ROUTES.dashboard} variant="primary" size="sm">
                      <span>Finish to Dashboard</span>
                    </ButtonLink>
                  )}
                </div>
              </div>
            </div>
          </article>
        </div>
      </PageContainer>
    </div>
  );
}
