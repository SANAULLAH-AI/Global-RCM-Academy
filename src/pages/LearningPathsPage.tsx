import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ProgressBar } from '../components/learning/ProgressBar';
import { Card } from '../components/ui/Card';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';
import { MetaRow } from '../components/ui/MetaText';
import { PageContainer } from '../components/ui/PageContainer';
import { PageHeader } from '../components/ui/PageHeader';
import { COURSES, getLessonsForCourse, LEARNING_PATHS } from '../data/courses';
import { useProgress } from '../hooks/useProgress';
import { buildCoursePath, ROUTES } from '../routes/routes';
import type { JurisdictionScope } from '../types/models';

export function LearningPathsPage() {
  const [scope, setScope] = useState<JurisdictionScope | 'All'>('All');
  const { progress } = useProgress();
  const filtered = LEARNING_PATHS.filter((p) => scope === 'All' || p.jurisdiction === scope);

  return (
    <div className="py-10 lg:py-12">
      <PageContainer>
        <PageHeader
          breadcrumbs={[{ label: 'Home', to: ROUTES.home }, { label: 'Learning Paths' }]}
          kicker="Structured Progression"
          title="Learning Paths"
          description="Follow curated multi-course tracks designed around real healthcare revenue cycle roles and proficiency levels. No account or mandatory enrollment is required — open any course directly."
          showSearchLink
        />

        <div className="mb-8 inline-flex rounded-lg bg-[#E2E8F0]/70 p-1">
          {(['All', 'Global', 'United States', 'Comparative'] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setScope(item)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scope === item ? 'bg-white text-[#0B1F3A] shadow-xs' : 'text-[#475569] hover:text-[#0B1F3A]'
              }`}
            >
              {item === 'All' ? 'All jurisdictions' : item}
            </button>
          ))}
        </div>

        <div className="space-y-8">
          {filtered.map((path) => {
            const pathCourses = path.courseIds
              .map((id) => COURSES.find((c) => c.id === id))
              .filter((c): c is NonNullable<typeof c> => Boolean(c));

            const allPathLessons = pathCourses.flatMap((c) => getLessonsForCourse(c));
            const pathDone = allPathLessons.filter((l) =>
              progress.completedLessonIds.includes(l.id)
            ).length;
            const pathPct =
              allPathLessons.length > 0 ? Math.round((pathDone / allPathLessons.length) * 100) : 0;

            return (
              <Card key={path.id} padding="none" className="overflow-hidden">
                <div className="grid lg:grid-cols-12">
                  <div className="lg:col-span-4 aspect-[4/3] lg:aspect-auto bg-[#0B1F3A]">
                    <ImageWithFallback
                      src={path.imageUrl}
                      alt={path.imageAlt ?? path.title}
                      aspectClass="h-full w-full"
                      fallbackTitle={path.title}
                    />
                  </div>
                  <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <MetaRow items={[path.jurisdiction, path.level, path.durationLabel]} className="mb-2" />
                      <h2 className="text-2xl font-semibold text-[#0B1F3A]">{path.title}</h2>
                      <p className="mt-2 text-sm text-[#475569] leading-relaxed">{path.summary}</p>
                      <p className="mt-2 text-xs text-[#64748B]">Target audience: {path.audience}</p>
                      <div className="mt-4 max-w-md">
                        <ProgressBar
                          value={pathPct}
                          label={`Path progress (${pathDone}/${allPathLessons.length} lessons)`}
                        />
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[#E2E8F0] pt-5">
                      <p className="text-xs font-semibold text-[#0B1F3A] mb-3">Included courses</p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {pathCourses.map((course) => {
                          const cLessons = getLessonsForCourse(course);
                          const cDone = cLessons.filter((l) =>
                            progress.completedLessonIds.includes(l.id)
                          ).length;
                          const cPct =
                            cLessons.length > 0 ? Math.round((cDone / cLessons.length) * 100) : 0;
                          return (
                            <Link
                              key={course.id}
                              to={buildCoursePath(course.id)}
                              className="flex items-center justify-between gap-3 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm hover:border-[#0F766E] transition-colors"
                            >
                              <div className="min-w-0 flex-1">
                                <p className="font-medium text-[#0B1F3A] truncate flex items-center gap-1.5">
                                  {cPct === 100 && (
                                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0F766E]" aria-hidden="true" />
                                  )}
                                  <span className="truncate">{course.title}</span>
                                </p>
                                <p className="text-xs text-[#64748B] tabular-nums">
                                  {course.durationLabel} · {cDone}/{cLessons.length} done ({cPct}%)
                                </p>
                              </div>
                              <ArrowRight className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </PageContainer>
    </div>
  );
}
