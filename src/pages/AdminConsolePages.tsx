import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SearchInput } from '../components/search/SearchInput';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { DataTable } from '../components/ui/DataTable';
import { StatusLabel } from '../components/ui/MetaText';
import { PageContainer } from '../components/ui/PageContainer';
import { PageHeader } from '../components/ui/PageHeader';
import { EmptyState } from '../components/ui/States';
import { COURSES, LEARNING_PATHS, LESSONS } from '../data/courses';
import { DEPARTMENTS, DOMAINS } from '../data/domains';
import { GLOSSARY_TERMS } from '../data/glossary';
import { LIBRARY_RESOURCES } from '../data/library';
import { SAMPLE_QUIZZES } from '../data/practice';
import { QUESTION_CATEGORIES } from '../data/assessments';
import { useAssessmentStore } from '../hooks/useAssessmentStore';
import { QuestionEditorForm } from '../components/assessment/QuestionEditorForm';
import { CareerAdminSection } from '../components/career/CareerAdminSection';
import { ASSESSMENT_FORMAT_LABELS, QUESTION_TYPE_LABELS, type ReviewStatus } from '../types/assessment';
import { ROUTES } from '../routes/routes';

export type AdminSection =
  | 'overview'
  | 'content'
  | 'courses'
  | 'learning-paths'
  | 'departments'
  | 'modules'
  | 'lessons'
  | 'glossary'
  | 'resources'
  | 'assessments'
  | 'question-bank'
  | 'careers'
  | 'users'
  | 'reports'
  | 'reviews'
  | 'sources'
  | 'settings';

const SECTION_META: Record<AdminSection, { title: string; description: string }> = {
  overview: {
    title: 'Admin Overview',
    description: 'High-level editorial inventory across demonstration content collections.',
  },
  content: {
    title: 'Content Management',
    description: 'Unified hub coordinating structured courses, modules, hierarchy nodes, and citations.',
  },
  courses: { title: 'Courses', description: 'Course records, levels, jurisdictions, and review dates.' },
  'learning-paths': { title: 'Learning Paths', description: 'Ordered tracks grouping courses by career stage.' },
  departments: { title: 'Departments', description: 'Top-level academic departments and expandable domain counts.' },
  modules: { title: 'Modules', description: 'Course module shells linking lessons sequentially.' },
  lessons: { title: 'Lessons', description: 'Multi-format lesson records with citation attribution.' },
  glossary: { title: 'Glossary', description: 'A–Z definitions and abbreviations mapped to official maintainers.' },
  resources: { title: 'Resources', description: 'Knowledge Library entries linking externally to public authorities.' },
  assessments: { title: 'Assessments', description: 'Sample quizzes and applied scenario configurations.' },
  'question-bank': { title: 'Question Bank', description: 'Original practice questions keyed by domain and jurisdiction.' },
  careers: {
    title: 'Career Center Management',
    description: 'Manage role profiles, pathways, interview questions, skill modules, and resume guides.',
  },
  users: { title: 'Users & Roles', description: 'Placeholder RBAC directory for future Firebase Authentication accounts.' },
  reports: { title: 'Reports', description: 'Planned editorial health and learner completion reporting views.' },
  reviews: { title: 'Content Reviews', description: 'Citation freshness and peer-review queue.' },
  sources: { title: 'Source Management', description: 'External authoritative publishers and verification URLs.' },
  settings: { title: 'Admin Settings', description: 'Platform governance, disclaimer copy, and review cadence rules.' },
};

export function AdminSectionPage({ section }: { section: AdminSection }) {
  const {
    state: assessmentState,
    questions,
    assessments,
    categoriesById,
    saveCustomQuestion,
    updateQuestionReviewStatus,
    updateAssessmentSettings,
  } = useAssessmentStore();
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState<string | null>(null);
  const [showCreateQuestion, setShowCreateQuestion] = useState(false);
  const meta = SECTION_META[section];
  const q = query.trim().toLowerCase();

  const modulesList = COURSES.flatMap((c) =>
    c.modules.map((m) => ({ ...m, courseTitle: c.title, jurisdiction: c.jurisdiction }))
  );

  const questionsList = SAMPLE_QUIZZES.flatMap((quiz) =>
    quiz.questions.map((item) => ({ ...item, quizTitle: quiz.title }))
  );

  const triggerPlaceholder = () => {
    setNotice(
      `Creating or modifying "${meta.title}" records is disabled in this read-only milestone preview. Connect Firestore + Express APIs in a future phase.`
    );
  };

  return (
    <div className="py-8 lg:py-10">
      <PageContainer width="wide">
        <PageHeader
          breadcrumbs={[
            { label: 'Admin Console', to: ROUTES.admin },
            ...(section !== 'overview' ? [{ label: meta.title }] : []),
          ]}
          kicker="Staff Console · Demonstration Data"
          title={meta.title}
          description={meta.description}
          actions={
            section === 'question-bank' ? (
              <Button variant="primary" size="sm" onClick={() => setShowCreateQuestion((p) => !p)}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{showCreateQuestion ? 'Close Form' : 'New Question'}</span>
              </Button>
            ) : section !== 'overview' && section !== 'careers' ? (
              <Button variant="primary" size="sm" onClick={triggerPlaceholder}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add Record (Planned)</span>
              </Button>
            ) : undefined
          }
        />

        {notice && (
          <div className="mb-6 flex items-center justify-between gap-4 rounded-md border border-[#E2E8F0] bg-[#F3F6FA] px-4 py-3 text-xs text-[#0B1F3A]">
            <span>{notice}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="font-semibold text-[#0F766E] hover:underline shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {section === 'overview' && (
          <div className="space-y-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card>
                <p className="text-xs text-[#64748B]">Sample Courses</p>
                <p className="mt-2 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
                  {COURSES.length}
                </p>
              </Card>
              <Card>
                <p className="text-xs text-[#64748B]">Roadmap Domains</p>
                <p className="mt-2 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
                  {DOMAINS.length}
                </p>
              </Card>
              <Card>
                <p className="text-xs text-[#64748B]">Glossary Entries</p>
                <p className="mt-2 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
                  {GLOSSARY_TERMS.length}
                </p>
              </Card>
              <Card>
                <p className="text-xs text-[#64748B]">Official Sources</p>
                <p className="mt-2 font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
                  {LIBRARY_RESOURCES.length}
                </p>
              </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <Link to={ROUTES.adminContent} className="block">
                <Card interactive>
                  <h2 className="text-base font-semibold text-[#0B1F3A]">Content Management</h2>
                  <p className="mt-1 text-xs text-[#64748B]">Jump to courses, modules, lessons, and glossary queues.</p>
                </Card>
              </Link>
              <Link to={ROUTES.adminReviews} className="block">
                <Card interactive>
                  <h2 className="text-base font-semibold text-[#0B1F3A]">Content Reviews</h2>
                  <p className="mt-1 text-xs text-[#64748B]">Audit last-reviewed dates and jurisdiction tags.</p>
                </Card>
              </Link>
              <Link to={ROUTES.adminSources} className="block">
                <Card interactive>
                  <h2 className="text-base font-semibold text-[#0B1F3A]">Source Management</h2>
                  <p className="mt-1 text-xs text-[#64748B]">Verify outbound links to CMS, HHS, WHO, and X12.</p>
                </Card>
              </Link>
            </div>
          </div>
        )}

        {section === 'content' && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: 'Courses', count: COURSES.length, to: ROUTES.adminCourses },
              { label: 'Learning Paths', count: LEARNING_PATHS.length, to: ROUTES.adminLearningPaths },
              { label: 'Departments', count: DEPARTMENTS.length, to: ROUTES.adminDepartments },
              { label: 'Modules', count: modulesList.length, to: ROUTES.adminModules },
              { label: 'Lessons', count: LESSONS.length, to: ROUTES.adminLessons },
              { label: 'Glossary Terms', count: GLOSSARY_TERMS.length, to: ROUTES.adminGlossary },
            ].map((card) => (
              <Link key={card.label} to={card.to}>
                <Card interactive>
                  <p className="text-xs text-[#64748B]">{card.label}</p>
                  <p className="mt-1.5 font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">
                    {card.count}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        )}

        {['courses', 'learning-paths', 'departments', 'modules', 'lessons', 'glossary', 'resources', 'assessments', 'question-bank', 'reviews', 'sources'].includes(section) && (
          <div className="mb-5 max-w-md">
            <SearchInput value={query} onChange={setQuery} placeholder={`Filter ${meta.title.toLowerCase()}...`} />
          </div>
        )}

        {section === 'courses' && (
          <DataTable
            rows={COURSES.filter((c) => !q || c.title.toLowerCase().includes(q))}
            rowKey={(r) => r.id}
            emptyContent={<EmptyState title="No courses match" description="Try another search term." />}
            columns={[
              { key: 'title', header: 'Course', render: (r) => <span className="font-medium text-[#0B1F3A]">{r.title}</span> },
              { key: 'level', header: 'Level', render: (r) => r.level },
              { key: 'scope', header: 'Jurisdiction', render: (r) => r.jurisdiction },
              { key: 'status', header: 'Status', render: (r) => <StatusLabel status={r.status} /> },
              { key: 'reviewed', header: 'Reviewed', align: 'right', render: (r) => <span className="font-mono text-xs">{r.lastReviewedDate}</span> },
            ]}
          />
        )}

        {section === 'learning-paths' && (
          <DataTable
            rows={LEARNING_PATHS.filter((p) => !q || p.title.toLowerCase().includes(q))}
            rowKey={(r) => r.id}
            columns={[
              { key: 'title', header: 'Pathway', render: (r) => <span className="font-medium text-[#0B1F3A]">{r.title}</span> },
              { key: 'level', header: 'Level', render: (r) => r.level },
              { key: 'scope', header: 'Jurisdiction', render: (r) => r.jurisdiction },
              { key: 'count', header: 'Courses', align: 'right', render: (r) => r.courseIds.length },
            ]}
          />
        )}

        {section === 'departments' && (
          <DataTable
            rows={DEPARTMENTS.filter((d) => !q || d.name.toLowerCase().includes(q))}
            rowKey={(r) => r.id}
            columns={[
              { key: 'order', header: '#', render: (r) => <span className="font-mono text-xs">{r.order}</span> },
              { key: 'name', header: 'Department', render: (r) => <span className="font-medium text-[#0B1F3A]">{r.name}</span> },
              { key: 'desc', header: 'Description', render: (r) => <span className="text-xs">{r.description}</span> },
              { key: 'domains', header: 'Domains', align: 'right', render: (r) => DOMAINS.filter((x) => x.departmentId === r.id).length },
            ]}
          />
        )}

        {section === 'modules' && (
          <DataTable
            rows={modulesList.filter((m) => !q || m.title.toLowerCase().includes(q) || m.courseTitle.toLowerCase().includes(q))}
            rowKey={(r) => r.id}
            columns={[
              { key: 'title', header: 'Module', render: (r) => <span className="font-medium text-[#0B1F3A]">{r.title}</span> },
              { key: 'course', header: 'Course', render: (r) => r.courseTitle },
              { key: 'scope', header: 'Jurisdiction', render: (r) => r.jurisdiction },
              { key: 'lessons', header: 'Lessons', align: 'right', render: (r) => r.lessonIds.length },
            ]}
          />
        )}

        {section === 'lessons' && (
          <DataTable
            rows={LESSONS.filter((l) => !q || l.title.toLowerCase().includes(q))}
            rowKey={(r) => r.id}
            columns={[
              { key: 'title', header: 'Lesson', render: (r) => <span className="font-medium text-[#0B1F3A]">{r.title}</span> },
              { key: 'formats', header: 'Formats', render: (r) => <span className="text-xs">{r.formats.join(', ')}</span> },
              { key: 'scope', header: 'Scope', render: (r) => r.jurisdiction },
              { key: 'dur', header: 'Duration', align: 'right', render: (r) => `${r.durationMinutes} min` },
            ]}
          />
        )}

        {section === 'glossary' && (
          <DataTable
            rows={GLOSSARY_TERMS.filter((t) => !q || t.term.toLowerCase().includes(q) || (t.abbreviation?.toLowerCase().includes(q) ?? false))}
            rowKey={(r) => r.id}
            columns={[
              { key: 'term', header: 'Term', render: (r) => <span className="font-medium text-[#0B1F3A]">{r.term}</span> },
              { key: 'abbr', header: 'Abbr.', render: (r) => <span className="font-mono text-xs">{r.abbreviation ?? '—'}</span> },
              { key: 'domain', header: 'Domain', render: (r) => r.domain },
              { key: 'scope', header: 'Jurisdiction', render: (r) => r.jurisdiction },
            ]}
          />
        )}

        {(section === 'resources' || section === 'sources') && (
          <DataTable
            rows={LIBRARY_RESOURCES.filter((r) => !q || r.title.toLowerCase().includes(q) || r.publisher.toLowerCase().includes(q))}
            rowKey={(r) => r.id}
            columns={[
              { key: 'title', header: 'Source / Resource', render: (r) => <span className="font-medium text-[#0B1F3A]">{r.title}</span> },
              { key: 'pub', header: 'Publisher', render: (r) => r.publisher },
              { key: 'scope', header: 'Jurisdiction', render: (r) => r.jurisdiction },
              { key: 'reviewed', header: 'Reviewed', align: 'right', render: (r) => <span className="font-mono text-xs">{r.lastReviewedDate}</span> },
            ]}
          />
        )}

        {section === 'assessments' && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <Card>
                <p className="text-xs text-[#64748B]">Configured Assessments</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">
                  {assessments.length}
                </p>
              </Card>
              <Card>
                <p className="text-xs text-[#64748B]">Local Attempts Logged</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">
                  {assessmentState.completedAttempts.length}
                </p>
              </Card>
              <Card>
                <p className="text-xs text-[#64748B]">Certificates Issued</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">
                  {assessmentState.certificates.length}
                </p>
              </Card>
            </div>

            <DataTable
              rows={assessments.filter((a) => !q || a.title.toLowerCase().includes(q))}
              rowKey={(r) => r.id}
              columns={[
                {
                  key: 'title',
                  header: 'Assessment',
                  render: (r) => (
                    <div>
                      <span className="font-medium text-[#0B1F3A]">{r.title}</span>
                      <p className="text-[11px] text-[#64748B]">{ASSESSMENT_FORMAT_LABELS[r.format]}</p>
                    </div>
                  ),
                },
                {
                  key: 'count',
                  header: 'Questions',
                  align: 'right',
                  render: (r) => r.selectionRules.questionIds.length,
                },
                {
                  key: 'pass',
                  header: 'Pass %',
                  render: (r) => (
                    <input
                      type="number"
                      min={50}
                      max={100}
                      aria-label={`Passing percentage for ${r.title}`}
                      value={r.passingPercentage}
                      onChange={(e) =>
                        updateAssessmentSettings(r.id, {
                          passingPercentage: Math.max(50, Math.min(100, Number(e.target.value) || 70)),
                        })
                      }
                      className="w-16 rounded border border-slate-300 px-2 py-1 font-mono text-xs"
                    />
                  ),
                },
                {
                  key: 'time',
                  header: 'Timer (min)',
                  render: (r) => (
                    <input
                      type="number"
                      min={0}
                      max={180}
                      aria-label={`Time limit for ${r.title}`}
                      value={r.timeLimitMinutes ?? 0}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        updateAssessmentSettings(r.id, {
                          timeLimitMinutes: v > 0 ? v : undefined,
                        });
                      }}
                      className="w-16 rounded border border-slate-300 px-2 py-1 font-mono text-xs"
                    />
                  ),
                },
                {
                  key: 'attempts',
                  header: 'Max Attempts',
                  render: (r) => (
                    <input
                      type="number"
                      min={0}
                      max={20}
                      aria-label={`Max attempts for ${r.title}`}
                      value={r.maxAttempts ?? 0}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        updateAssessmentSettings(r.id, {
                          maxAttempts: v > 0 ? v : undefined,
                        });
                      }}
                      className="w-16 rounded border border-slate-300 px-2 py-1 font-mono text-xs"
                    />
                  ),
                },
                {
                  key: 'status',
                  header: 'State',
                  render: (r) => (
                    <button
                      type="button"
                      onClick={() =>
                        updateAssessmentSettings(r.id, {
                          status: r.status === 'published' ? 'draft' : 'published',
                        })
                      }
                      className={`rounded border px-2.5 py-1 text-xs font-medium cursor-pointer ${
                        r.status === 'published'
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          : 'border-slate-300 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {r.status === 'published' ? 'Published' : 'Draft'}
                    </button>
                  ),
                },
              ]}
            />
            <p className="text-xs text-[#64748B]">
              Settings edits apply locally in this browser workspace (`global-rcm-academy-assessments-v1`). Enter 0 for untimed or unlimited attempts.
            </p>
          </div>
        )}

        {section === 'question-bank' && (
          <div className="space-y-5">
            {showCreateQuestion && (
              <QuestionEditorForm
                onSave={(newQ) => {
                  saveCustomQuestion(newQ);
                  setShowCreateQuestion(false);
                  setNotice(`Question "${newQ.id}" validated and saved to local Question Bank.`);
                }}
                onCancel={() => setShowCreateQuestion(false)}
              />
            )}

            <p className="text-xs text-[#64748B]">
              Total bank size: <strong>{questions.length}</strong> questions across {QUESTION_CATEGORIES.length} categories (legacy starter items: {questionsList.length}).
            </p>

            <DataTable
              rows={questions.filter(
                (item) =>
                  !q ||
                  item.prompt.toLowerCase().includes(q) ||
                  item.id.toLowerCase().includes(q) ||
                  item.topic.toLowerCase().includes(q)
              )}
              rowKey={(r) => r.id}
              columns={[
                {
                  key: 'prompt',
                  header: 'Question',
                  render: (r) => (
                    <div className="max-w-lg">
                      <span className="font-mono text-[11px] text-[#64748B]">{r.id}</span>
                      <p className="font-medium text-[#0B1F3A]">{r.prompt}</p>
                    </div>
                  ),
                },
                {
                  key: 'cat',
                  header: 'Category',
                  render: (r) => categoriesById.get(r.categoryId)?.name ?? r.categoryId,
                },
                {
                  key: 'type',
                  header: 'Type',
                  render: (r) => <span className="text-xs">{QUESTION_TYPE_LABELS[r.type]}</span>,
                },
                { key: 'diff', header: 'Level', render: (r) => r.difficulty },
                {
                  key: 'review',
                  header: 'Review Status',
                  render: (r) => (
                    <select
                      aria-label={`Review status for ${r.id}`}
                      value={r.reviewStatus}
                      onChange={(e) =>
                        updateQuestionReviewStatus(r.id, e.target.value as ReviewStatus)
                      }
                      className="rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                    >
                      <option value="draft">draft</option>
                      <option value="in-review">in-review</option>
                      <option value="verified">verified</option>
                      <option value="published">published</option>
                    </select>
                  ),
                },
              ]}
            />
          </div>
        )}

        {section === 'careers' && <CareerAdminSection />}

        {section === 'reviews' && (
          <DataTable
            rows={COURSES.filter((c) => !q || c.title.toLowerCase().includes(q))}
            rowKey={(r) => r.id}
            columns={[
              { key: 'title', header: 'Item', render: (r) => <span className="font-medium text-[#0B1F3A]">{r.title}</span> },
              { key: 'citations', header: 'Citations', align: 'right', render: (r) => r.citations.length },
              { key: 'reviewed', header: 'Last Review', align: 'right', render: (r) => <span className="font-mono text-xs">{r.lastReviewedDate}</span> },
              { key: 'status', header: 'Review State', render: () => <span className="text-xs font-medium text-[#0F766E]">Up to Date (Demo)</span> },
            ]}
          />
        )}

        {section === 'users' && (
          <DataTable
            rows={[
              { id: 'u1', name: 'Demo Learner Profile', role: 'learner', scope: 'Local Browser Session' },
              { id: 'u2', name: 'Editorial Reviewer (Planned)', role: 'editor', scope: 'Requires Firebase Custom Claims' },
              { id: 'u3', name: 'Platform Administrator (Planned)', role: 'admin', scope: 'Requires Server-Verified RBAC' },
            ]}
            rowKey={(r) => r.id}
            columns={[
              { key: 'name', header: 'Account Placeholder', render: (r) => <span className="font-medium text-[#0B1F3A]">{r.name}</span> },
              { key: 'role', header: 'Role', render: (r) => <span className="font-mono text-xs">{r.role}</span> },
              { key: 'scope', header: 'Auth Status', render: (r) => r.scope },
            ]}
          />
        )}

        {section === 'reports' && (
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <h2 className="text-base font-semibold text-[#0B1F3A]">Taxonomy Coverage</h2>
              <p className="mt-2 text-sm text-[#475569]">
                6 of {DOMAINS.length} domains currently host sample demonstration content; remaining
                domains serve as structured expansion placeholders.
              </p>
            </Card>
            <Card>
              <h2 className="text-base font-semibold text-[#0B1F3A]">Analytics Integration</h2>
              <p className="mt-2 text-sm text-[#475569]">
                Completion rates, assessment item difficulty, and learner retention charts will bind
                to Firestore / PostgreSQL aggregates in a later phase.
              </p>
            </Card>
          </div>
        )}

        {section === 'settings' && (
          <Card padding="lg" className="max-w-2xl space-y-4">
            <h2 className="text-base font-semibold text-[#0B1F3A]">Editorial &amp; Governance Policies</h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              Every published course, lesson, glossary term, and library entry must include an
              explicit jurisdiction scope (`Global`, `United States`, or `Comparative`), publisher
              attribution, publication date, and scheduled review date.
            </p>
            <p className="text-xs text-[#64748B]">
              Configuration writes will be enabled once server-side authorization is connected.
            </p>
          </Card>
        )}
      </PageContainer>
    </div>
  );
}
