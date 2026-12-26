import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { MetaRow } from '../components/ui/MetaText';
import { PageContainer } from '../components/ui/PageContainer';
import { PageHeader } from '../components/ui/PageHeader';
import { EmptyState } from '../components/ui/States';
import { LEARNING_ENGINE_LESSONS, validateAllEngineLessons } from '../data/lessons';
import { useCmsStore } from '../hooks/useCmsStore';
import { useProgress } from '../hooks/useProgress';
import { ROUTES } from '../routes/routes';
import { LESSON_TYPE_LABELS, type LessonDifficulty, type LessonType } from '../types/lessonEngine';
import { isRecordPubliclyVisible } from '../utils/cmsWorkflow';

export function LearningEngineIndexPage() {
  const { progress } = useProgress();
  const { state: cmsState } = useCmsStore();
  const [typeFilter, setTypeFilter] = useState<LessonType | 'all'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<LessonDifficulty | 'all'>('all');

  const validation = useMemo(() => validateAllEngineLessons(), []);

  const publicLessons = useMemo(() => {
    return LEARNING_ENGINE_LESSONS.filter(
      (lesson) =>
        lesson.governance.contentStatus === 'published' &&
        isRecordPubliclyVisible(lesson.lessonId, cmsState.records)
    );
  }, [cmsState.records]);

  const filtered = useMemo(() => {
    return publicLessons.filter((lesson) => {
      if (typeFilter !== 'all' && lesson.lessonType !== typeFilter) return false;
      if (difficultyFilter !== 'all' && lesson.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [publicLessons, typeFilter, difficultyFilter]);

  const completedCount = publicLessons.filter((l) =>
    progress.completedLessonIds.includes(l.lessonId)
  ).length;

  return (
    <div className="py-10 lg:py-12">
      <PageContainer width="wide">
        <PageHeader
          breadcrumbs={[
            { label: 'Home', to: ROUTES.home },
            { label: 'Learning Engine' },
          ]}
          kicker="Universal Structured Lessons"
          title="Global RCM Learning Engine"
          description="Structured, multi-depth demonstration lessons converting taxonomy concepts into beginner-to-expert reading experiences with visual diagrams, formulas, flashcards, and knowledge checks."
          showSearchLink
        />

        {/* Scope Honesty Strip */}
        <Card tone="subtle" padding="sm" className="mb-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#334155]">
            <p>
              <strong className="text-[#0B1F3A]">Open-access library:</strong> {publicLessons.length} published
              lessons are available immediately without login. Draft, review, rejected, and archived items are hidden from public view.
            </p>
            <p className="font-mono text-[#0F766E] whitespace-nowrap shrink-0 tabular-nums">
              {completedCount}/{publicLessons.length} completed locally
            </p>
          </div>
        </Card>

        {/* Live Metrics Bar */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mb-8">
          <Card padding="sm">
            <p className="text-xs text-[#64748B]">Published Lessons</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">
              {publicLessons.length}
            </p>
          </Card>
          <Card padding="sm">
            <p className="text-xs text-[#64748B]">Explanation Depths / Lesson</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">5</p>
          </Card>
          <Card padding="sm">
            <p className="text-xs text-[#64748B]">SVG Diagrams &amp; Tables</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">
              {validation.totalDiagrams + validation.totalTables}
            </p>
          </Card>
          <Card padding="sm">
            <p className="text-xs text-[#64748B]">Schema Validation</p>
            <p className="mt-1 font-display text-xl font-bold text-[#0F766E]">
              {validation.valid ? 'Passed (0 errors)' : 'Issues found'}
            </p>
          </Card>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-[#475569]">
            <span>Lesson type</span>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as LessonType | 'all')}
              className="h-9 rounded-md border border-[#CBD5E1] bg-white px-2.5 text-xs font-medium text-[#0B1F3A]"
            >
              <option value="all">All types</option>
              <option value="concept">Concept</option>
              <option value="process">Process</option>
              <option value="payer-policy">Payer Policy</option>
            </select>
          </label>
          <label className="flex items-center gap-2 text-xs text-[#475569]">
            <span>Difficulty</span>
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as LessonDifficulty | 'all')}
              className="h-9 rounded-md border border-[#CBD5E1] bg-white px-2.5 text-xs font-medium text-[#0B1F3A]"
            >
              <option value="all">All levels</option>
              <option value="Absolute Beginner">Absolute Beginner</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
            </select>
          </label>
          {(typeFilter !== 'all' || difficultyFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setTypeFilter('all');
                setDifficultyFilter('all');
              }}
              className="text-xs font-medium text-[#0F766E] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Lesson List */}
        {filtered.length === 0 ? (
          <EmptyState
            title="No matching lessons"
            description="Adjust the lesson type or difficulty filters to view the available sample lessons."
            action={
              <button
                type="button"
                onClick={() => {
                  setTypeFilter('all');
                  setDifficultyFilter('all');
                }}
                className="rounded-md border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-medium text-[#0B1F3A] cursor-pointer"
              >
                Show all lessons
              </button>
            }
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((lesson, idx) => {
              const isDone = progress.completedLessonIds.includes(lesson.lessonId);
              return (
                <Card key={lesson.lessonId} interactive className="flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs text-[#64748B] tabular-nums">
                      Lesson {String(idx + 1).padStart(2, '0')}
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E]">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Completed
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-semibold text-[#0B1F3A] leading-snug">
                    <Link to={`/lessons/${lesson.slug}`} className="hover:text-[#0F766E] transition-colors">
                      {lesson.title}
                    </Link>
                  </h2>
                  <MetaRow
                    items={[
                      LESSON_TYPE_LABELS[lesson.lessonType],
                      lesson.difficulty,
                      `${lesson.estimatedDurationMinutes} min`,
                    ]}
                    className="mt-1.5"
                  />
                  <p className="mt-3 flex-1 text-sm text-[#475569] leading-relaxed">
                    {lesson.summary}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#F1F5F9] pt-4 text-xs">
                    <span className="text-[#64748B]">{lesson.jurisdiction}</span>
                    <Link
                      to={`/lessons/${lesson.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#0F766E] hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>Read lesson</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </PageContainer>
    </div>
  );
}
