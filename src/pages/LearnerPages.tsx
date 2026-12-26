import { ArrowRight, Award, Bookmark, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CourseCard } from '../components/learning/CourseCard';
import { Button, ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MetaRow } from '../components/ui/MetaText';
import { PageContainer } from '../components/ui/PageContainer';
import { PageHeader } from '../components/ui/PageHeader';
import { EmptyState } from '../components/ui/States';
import { getCourseById, getLessonById, getLessonsForCourse } from '../data/courses';
import { getGlossaryRecordById, GLOSSARY_TERMS } from '../data/glossary';
import { getEngineLessonById } from '../data/lessons';
import { SAMPLE_CASE_STUDIES, SAMPLE_QUIZZES } from '../data/practice';
import { useAccessibility } from '../hooks/useAccessibility';
import { useAuthRole } from '../hooks/useAuthRole';
import { useProgress } from '../hooks/useProgress';
import { deleteLearnerCloudData } from '../lib/learnerSync';
import { buildGlossaryTermPath, buildLessonPath, ROUTES } from '../routes/routes';

export function MyLearningPage() {
  const { progress } = useProgress();
  const enrolled = progress.enrolledCourseIds
    .map((id) => getCourseById(id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="py-8 lg:py-10">
      <PageContainer>
        <PageHeader
          breadcrumbs={[
            { label: 'Learner Workspace', to: ROUTES.learnerDashboard },
            { label: 'My Learning' },
          ]}
          kicker="Active Enrollments"
          title="My Learning"
          description="Resume enrolled sample courses or browse additional tracks in the catalog."
          showSearchLink
          actions={
            <ButtonLink to={ROUTES.learnerCourses} variant="primary" size="sm">
              Explore Courses
            </ButtonLink>
          }
        />

        {enrolled.length === 0 ? (
          <EmptyState
            title="No courses enrolled yet"
            description="Select a sample course to track completion locally in this workspace."
            action={
              <ButtonLink to={ROUTES.learnerCourses} variant="primary" size="sm">
                Browse Catalog
              </ButtonLink>
            }
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {enrolled.map((course) => {
              const all = getLessonsForCourse(course);
              const done = all.filter((l) => progress.completedLessonIds.includes(l.id)).length;
              const pct = all.length > 0 ? Math.round((done / all.length) * 100) : 0;
              return <CourseCard key={course.id} course={course} progressPercent={pct} />;
            })}
          </div>
        )}
      </PageContainer>
    </div>
  );
}

export function AssessmentsPage() {
  const { progress } = useProgress();

  return (
    <div className="py-8 lg:py-10">
      <PageContainer>
        <PageHeader
          breadcrumbs={[
            { label: 'Learner Workspace', to: ROUTES.learnerDashboard },
            { label: 'Assessments' },
          ]}
          kicker="Knowledge Verification"
          title="Assessments"
          description="Demonstration quizzes and applied scenarios tracking completion locally. Full graded exam banks are planned for future milestones."
          actions={
            <ButtonLink to={ROUTES.learnerPractice} variant="primary" size="sm">
              Open Practice Lab
            </ButtonLink>
          }
        />

        <div className="grid gap-6 md:grid-cols-2">
          {SAMPLE_QUIZZES.map((quiz) => {
            const done = progress.completedQuizIds.includes(quiz.id);
            return (
              <Card key={quiz.id} className="flex flex-col">
                <MetaRow items={[quiz.level, quiz.jurisdiction, `${quiz.questions.length} questions`]} className="mb-2" />
                <h2 className="text-lg font-semibold text-[#0B1F3A]">{quiz.title}</h2>
                <p className="mt-1.5 flex-1 text-sm text-[#475569] leading-relaxed">{quiz.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-[#F1F5F9] pt-4 text-xs">
                  <span className={done ? 'font-semibold text-[#0F766E]' : 'text-[#64748B]'}>
                    {done ? 'Completed (local)' : 'Not yet attempted'}
                  </span>
                  <Link
                    to={`${ROUTES.learnerPractice}?tab=quizzes`}
                    className="inline-flex items-center gap-1 font-semibold text-[#0B1F3A] hover:text-[#0F766E]"
                  >
                    <span>{done ? 'Retake' : 'Start quiz'}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            );
          })}

          {SAMPLE_CASE_STUDIES.map((cs) => (
            <Card key={cs.id} tone="subtle" className="flex flex-col">
              <MetaRow items={['Applied Case Study', cs.level, `${cs.durationMinutes} min`]} className="mb-2" />
              <h2 className="text-lg font-semibold text-[#0B1F3A]">{cs.title}</h2>
              <p className="mt-1.5 flex-1 text-sm text-[#475569] leading-relaxed line-clamp-3">{cs.scenario}</p>
              <div className="mt-5 border-t border-[#E2E8F0] pt-4 text-right">
                <Link
                  to={`${ROUTES.learnerPractice}?tab=cases`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline"
                >
                  <span>Open case study</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </PageContainer>
    </div>
  );
}

export function BookmarksPage() {
  const { progress, toggleBookmark } = useProgress();

  const savedItems = progress.bookmarkedIds
    .map((id) => {
      const lesson = getLessonById(id);
      if (lesson) {
        return {
          id,
          type: 'Lesson',
          title: lesson.title,
          subtitle: lesson.summary,
          to: buildLessonPath(lesson.courseId, lesson.id),
        };
      }
      const engineLesson = getEngineLessonById(id);
      if (engineLesson) {
        return {
          id,
          type: 'Learning Engine Lesson',
          title: engineLesson.title,
          subtitle: engineLesson.oneLineDefinition,
          to: `/lessons/${engineLesson.slug}`,
        };
      }
      const term = GLOSSARY_TERMS.find((t) => t.id === id);
      if (term) {
        const rec = getGlossaryRecordById(term.id);
        return {
          id,
          type: 'Glossary Term',
          title: term.abbreviation ? `${term.term} (${term.abbreviation})` : term.term,
          subtitle: term.oneLineDefinition,
          to: rec ? `/glossary/${rec.slug}` : buildGlossaryTermPath(term.id),
        };
      }
      return null;
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="py-8 lg:py-10">
      <PageContainer>
        <PageHeader
          breadcrumbs={[
            { label: 'Learner Workspace', to: ROUTES.learnerDashboard },
            { label: 'Bookmarks' },
          ]}
          kicker="Saved Reading"
          title="Bookmarks"
          description="Quickly revisit saved lessons and glossary entries. Saved locally in this browser — bookmarks do not automatically sync across devices."
          showSearchLink
        />

        {savedItems.length === 0 ? (
          <EmptyState
            title="No bookmarks saved"
            description="Bookmark lessons or glossary entries to keep high-value references handy."
            action={
              <ButtonLink to={ROUTES.learnerGlossary} variant="outline" size="sm">
                Browse Glossary
              </ButtonLink>
            }
          />
        ) : (
          <div className="divide-y divide-[#E2E8F0] rounded-lg border border-[#E2E8F0] bg-white">
            {savedItems.map((item) => (
              <div key={item.id} className="flex items-start justify-between gap-4 p-5">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#0F766E]">{item.type}</p>
                  <Link to={item.to} className="mt-0.5 block text-base font-semibold text-[#0B1F3A] hover:underline">
                    {item.title}
                  </Link>
                  <p className="mt-1 text-sm text-[#475569]">{item.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleBookmark(item.id)}
                  aria-label={`Remove ${item.title} from bookmarks`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#DC2626] cursor-pointer"
                >
                  <Bookmark className="h-4 w-4 fill-current" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        )}
      </PageContainer>
    </div>
  );
}

export function NotesPage() {
  const { progress, addNote, deleteNote } = useProgress();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    addNote(title, body);
    setTitle('');
    setBody('');
  };

  return (
    <div className="py-8 lg:py-10">
      <PageContainer>
        <PageHeader
          breadcrumbs={[
            { label: 'Learner Workspace', to: ROUTES.learnerDashboard },
            { label: 'Notes' },
          ]}
          kicker="Personal Study Journal"
          title="Notes"
          description="Keep concise personal takeaways while studying. Do not enter patient records or Protected Health Information (PHI)."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Card>
              <h2 className="text-base font-semibold text-[#0B1F3A]">Create a study note</h2>
              <form onSubmit={handleAdd} className="mt-4 space-y-3">
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Note title (e.g. Clean claim edits)"
                  className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-3 text-sm focus:border-[#0F766E] focus:outline-none"
                />
                <textarea
                  rows={5}
                  required
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Write your takeaway..."
                  className="w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm focus:border-[#0F766E] focus:outline-none"
                />
                <Button type="submit" variant="primary" size="sm">
                  Save Note (Local)
                </Button>
              </form>
            </Card>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {progress.notes.length === 0 ? (
              <EmptyState
                title="No notes yet"
                description="Add your first study note using the form to track key terminology and workflows."
              />
            ) : (
              progress.notes.map((note) => (
                <Card key={note.id} padding="md">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold text-[#0B1F3A]">{note.title}</h3>
                      <p className="mt-1.5 text-sm text-[#334155] leading-relaxed whitespace-pre-line">
                        {note.body}
                      </p>
                      <p className="mt-2 text-[11px] font-mono text-[#94A3B8]">
                        Updated {note.updatedAt.slice(0, 10)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteNote(note.id)}
                      aria-label={`Delete note ${note.title}`}
                      className="p-2 text-[#64748B] hover:text-[#DC2626] rounded cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </PageContainer>
    </div>
  );
}

export function CertificatesPage() {
  const { progress } = useProgress();

  return (
    <div className="py-8 lg:py-10">
      <PageContainer>
        <PageHeader
          breadcrumbs={[
            { label: 'Learner Workspace', to: ROUTES.learnerDashboard },
            { label: 'Certificates' },
          ]}
          kicker="Completion Records (Planned)"
          title="Certificates"
          description="View educational completion records saved locally in this browser. No account is required to earn or review local records; they do not automatically sync across devices."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <Card padding="lg" tone="subtle">
            <Award className="h-6 w-6 text-[#0F766E]" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-semibold text-[#0B1F3A]">
              RCM Foundations Completion Record
            </h2>
            <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
              Planned credential awarded upon finishing all required modules and assessments in the
              RCM Foundations track. Currently showing demonstration eligibility.
            </p>
            <p className="mt-4 text-xs font-mono text-[#64748B] tabular-nums">
              Lessons completed so far: {progress.completedLessonIds.length}
            </p>
          </Card>

          <Card padding="lg" className="flex flex-col justify-center">
            <h2 className="text-base font-semibold text-[#0B1F3A]">Credential disclaimer</h2>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              Global RCM Academy completion certificates will document educational participation
              only and do not replace accredited national board certifications or statutory
              licenses.
            </p>
          </Card>
        </div>
      </PageContainer>
    </div>
  );
}

export function LearnerSettingsPage() {
  const { settings, toggleLargeText, toggleHighContrast, toggleReduceMotion, resetAccessibility } =
    useAccessibility();
  const { progress } = useProgress();
  const { firebaseUser } = useAuthRole();
  const [privacyMsg, setPrivacyMsg] = useState<string>('');

  const handleExportLocal = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      notice: 'Global RCM Academy local learner export (educational only; contains no patient PHI).',
      progress,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `global-rcm-academy-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setPrivacyMsg('Downloaded local progress export.');
  };

  const handleDeleteCloud = async () => {
    try {
      const removed = await deleteLearnerCloudData();
      setPrivacyMsg(`Removed ${removed} cloud sync record(s) from your account. Local browser data remains intact.`);
    } catch (err) {
      setPrivacyMsg(err instanceof Error ? err.message : 'Unable to delete cloud data.');
    }
  };

  return (
    <div className="py-8 lg:py-10">
      <PageContainer width="narrow" className="space-y-6">
        <PageHeader
          breadcrumbs={[
            { label: 'Learner Workspace', to: ROUTES.learnerDashboard },
            { label: 'Settings' },
          ]}
          kicker="Preferences & Privacy"
          title="Learner Settings"
          description="Manage reading comfort, accessibility, local data exports, and optional cloud sync privacy controls."
        />

        <Card padding="lg" className="space-y-5">
          <h2 className="text-base font-semibold text-[#0B1F3A]">Display &amp; Accessibility</h2>
          <div className="divide-y divide-[#E2E8F0]">
            <div className="flex items-center justify-between gap-4 py-3.5">
              <div>
                <p className="text-sm font-medium text-[#0B1F3A]">Larger Text</p>
                <p className="text-xs text-[#64748B]">Scales typography up for improved long-form reading comfort.</p>
              </div>
              <Button variant={settings.largeText ? 'teal' : 'outline'} size="sm" onClick={toggleLargeText}>
                {settings.largeText ? 'Enabled' : 'Enable'}
              </Button>
            </div>
            <div className="flex items-center justify-between gap-4 py-3.5">
              <div>
                <p className="text-sm font-medium text-[#0B1F3A]">High Contrast</p>
                <p className="text-xs text-[#64748B]">Sharpens borders, text ink, and focus ring contrast.</p>
              </div>
              <Button variant={settings.highContrast ? 'teal' : 'outline'} size="sm" onClick={toggleHighContrast}>
                {settings.highContrast ? 'Enabled' : 'Enable'}
              </Button>
            </div>
            <div className="flex items-center justify-between gap-4 py-3.5">
              <div>
                <p className="text-sm font-medium text-[#0B1F3A]">Reduce Motion</p>
                <p className="text-xs text-[#64748B]">Minimizes transitions across menus and sidebars.</p>
              </div>
              <Button variant={settings.reduceMotion ? 'teal' : 'outline'} size="sm" onClick={toggleReduceMotion}>
                {settings.reduceMotion ? 'Enabled' : 'Enable'}
              </Button>
            </div>
          </div>
          <div className="pt-2">
            <Button variant="ghost" size="sm" onClick={resetAccessibility}>
              Reset accessibility preferences
            </Button>
          </div>
        </Card>

        <Card padding="lg" className="space-y-4">
          <h2 className="text-base font-semibold text-[#0B1F3A]">Privacy &amp; Data Protection</h2>
          <p className="text-xs text-[#475569] leading-relaxed">
            Global RCM Academy stores anonymous learner progress locally inside your browser and
            does not collect unnecessary personal information. Never enter real patient records or
            Protected Health Information (PHI) in notes or AI Tutor messages. This educational
            platform is not a HIPAA-certified clinical system.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Button variant="outline" size="sm" onClick={handleExportLocal}>
              Export Local Progress JSON
            </Button>
            {firebaseUser && (
              <Button variant="ghost" size="sm" onClick={() => void handleDeleteCloud()}>
                Delete My Cloud Sync Data
              </Button>
            )}
          </div>
          {privacyMsg && <p className="text-xs font-medium text-[#0F766E]">{privacyMsg}</p>}
        </Card>
      </PageContainer>
    </div>
  );
}
