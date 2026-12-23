import { Lock, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SearchInput } from '../components/search/SearchInput';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { DataTable } from '../components/ui/DataTable';
import { StatusLabel } from '../components/ui/MetaText';
import { PageContainer } from '../components/ui/PageContainer';
import { EmptyState } from '../components/ui/States';
import { COURSES, LESSONS } from '../data/courses';
import { DOMAINS } from '../data/domains';
import { GLOSSARY_TERMS } from '../data/glossary';
import { LIBRARY_RESOURCES } from '../data/library';
import { SAMPLE_QUIZZES } from '../data/practice';
import { ROUTES } from '../routes/routes';

type AdminTab = 'courses' | 'lessons' | 'glossary' | 'questions' | 'categories' | 'references';

const ADMIN_TABS: { id: AdminTab; label: string; count: number }[] = [
  { id: 'courses', label: 'Courses', count: COURSES.length },
  { id: 'lessons', label: 'Lessons', count: LESSONS.length },
  { id: 'glossary', label: 'Glossary', count: GLOSSARY_TERMS.length },
  { id: 'questions', label: 'Questions', count: SAMPLE_QUIZZES.reduce((s, q) => s + q.questions.length, 0) },
  { id: 'categories', label: 'Categories', count: DOMAINS.length },
  { id: 'references', label: 'References', count: LIBRARY_RESOURCES.length },
];

export function AdminPage() {
  const [staffPreviewUnlocked, setStaffPreviewUnlocked] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('courses');
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const q = query.trim().toLowerCase();

  const allQuestions = useMemo(
    () =>
      SAMPLE_QUIZZES.flatMap((quiz) =>
        quiz.questions.map((item) => ({
          id: item.id,
          prompt: item.prompt,
          domain: item.domain,
          jurisdiction: item.jurisdiction,
          quizTitle: quiz.title,
        }))
      ),
    []
  );

  // Role boundary gate so ordinary learners do not see administrative controls by default
  if (!staffPreviewUnlocked) {
    return (
      <div className="py-16">
        <PageContainer width="narrow">
          <Breadcrumbs items={[{ label: 'Home', to: ROUTES.home }, { label: 'Staff Portal' }]} />
          <Card padding="lg" className="text-center">
            <Lock className="mx-auto h-7 w-7 text-[#0B1F3A]" aria-hidden="true" />
            <h1 className="mt-4 text-2xl font-bold text-[#0B1F3A]">
              Restricted Administrative Console
            </h1>
            <p className="mx-auto mt-2.5 max-w-lg text-sm text-[#475569] leading-relaxed">
              Administrative controls for managing courses, lessons, glossary entries, questions,
              categories, and citations are not exposed to ordinary learners. In production, this
              route will enforce server-verified staff roles via Firebase Authentication and
              Firestore security rules.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button variant="primary" onClick={() => setStaffPreviewUnlocked(true)}>
                Preview Staff Console UI (Milestone Demo)
              </Button>
            </div>
            <p className="mt-4 text-xs text-[#64748B]">
              UI preview is read-only. No backend mutations are performed.
            </p>
          </Card>
        </PageContainer>
      </div>
    );
  }

  const handleComingSoon = (action: string) => {
    setNotice(`"${action}" is a UI placeholder in this milestone. Backend CRUD APIs and Firestore rules are planned next.`);
  };

  return (
    <div className="py-10 lg:py-12">
      <PageContainer width="wide">
        <Breadcrumbs items={[{ label: 'Home', to: ROUTES.home }, { label: 'Admin Console (Preview)' }]} />

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-[#E2E8F0] pb-6">
          <div>
            <p className="text-xs font-semibold text-[#B45309]">Staff UI Preview · Read-Only</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#0B1F3A]">
              Content Management Console
            </h1>
            <p className="mt-1.5 text-sm text-[#475569]">
              Foundation interface for future editorial review, citation tracking, and publishing workflows.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setStaffPreviewUnlocked(false)}
            >
              Lock Preview
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleComingSoon(`New ${activeTab.slice(0, -1)}`)}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Entry (Planned)</span>
            </Button>
          </div>
        </div>

        {notice && (
          <div className="mt-5 flex items-center justify-between gap-4 rounded-md border border-[#E2E8F0] bg-[#F3F6FA] px-4 py-3 text-xs text-[#0B1F3A]">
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

        {/* Summary Metrics */}
        <div className="mt-6 grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {ADMIN_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setActiveTab(t.id);
                setQuery('');
              }}
              className={`rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                activeTab === t.id
                  ? 'border-[#0F766E] bg-[#F0FDFA]'
                  : 'border-[#E2E8F0] bg-white hover:border-[#94A3B8]'
              }`}
            >
              <p className="text-xs text-[#64748B]">{t.label}</p>
              <p className="mt-1 font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">
                {t.count}
              </p>
            </button>
          ))}
        </div>

        {/* Search Toolbar */}
        <div className="mt-6 max-w-md">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder={`Filter ${activeTab}...`}
          />
        </div>

        {/* Active Table */}
        <div className="mt-5">
          {activeTab === 'courses' && (
            <DataTable
              rows={COURSES.filter(
                (c) => !q || c.title.toLowerCase().includes(q) || c.level.toLowerCase().includes(q)
              )}
              rowKey={(r) => r.id}
              emptyContent={<EmptyState title="No matching courses" description="Adjust your filter text." />}
              columns={[
                { key: 'title', header: 'Course Title', render: (r) => <span className="font-medium text-[#0B1F3A]">{r.title}</span> },
                { key: 'level', header: 'Level', render: (r) => r.level },
                { key: 'jurisdiction', header: 'Jurisdiction', render: (r) => r.jurisdiction },
                { key: 'status', header: 'Status', render: (r) => <StatusLabel status={r.status} /> },
                { key: 'reviewed', header: 'Last Reviewed', align: 'right', render: (r) => <span className="font-mono text-xs">{r.lastReviewedDate}</span> },
              ]}
            />
          )}

          {activeTab === 'lessons' && (
            <DataTable
              rows={LESSONS.filter(
                (l) => !q || l.title.toLowerCase().includes(q) || l.jurisdiction.toLowerCase().includes(q)
              )}
              rowKey={(r) => r.id}
              emptyContent={<EmptyState title="No matching lessons" description="Adjust your filter text." />}
              columns={[
                { key: 'title', header: 'Lesson Title', render: (r) => <span className="font-medium text-[#0B1F3A]">{r.title}</span> },
                { key: 'formats', header: 'Formats', render: (r) => <span className="text-xs">{r.formats.join(', ')}</span> },
                { key: 'jurisdiction', header: 'Scope', render: (r) => r.jurisdiction },
                { key: 'duration', header: 'Duration', align: 'right', render: (r) => `${r.durationMinutes} min` },
              ]}
            />
          )}

          {activeTab === 'glossary' && (
            <DataTable
              rows={GLOSSARY_TERMS.filter(
                (t) =>
                  !q ||
                  t.term.toLowerCase().includes(q) ||
                  (t.abbreviation?.toLowerCase().includes(q) ?? false)
              )}
              rowKey={(r) => r.id}
              emptyContent={<EmptyState title="No matching terms" description="Adjust your filter text." />}
              columns={[
                { key: 'term', header: 'Term', render: (r) => <span className="font-medium text-[#0B1F3A]">{r.term}</span> },
                { key: 'abbr', header: 'Abbreviation', render: (r) => <span className="font-mono text-xs">{r.abbreviation ?? '—'}</span> },
                { key: 'domain', header: 'Domain', render: (r) => r.domain },
                { key: 'scope', header: 'Jurisdiction', render: (r) => r.jurisdiction },
              ]}
            />
          )}

          {activeTab === 'questions' && (
            <DataTable
              rows={allQuestions.filter(
                (item) => !q || item.prompt.toLowerCase().includes(q) || item.domain.toLowerCase().includes(q)
              )}
              rowKey={(r) => r.id}
              emptyContent={<EmptyState title="No matching questions" description="Adjust your filter text." />}
              columns={[
                { key: 'prompt', header: 'Question Prompt', render: (r) => <span className="font-medium text-[#0B1F3A]">{r.prompt}</span> },
                { key: 'domain', header: 'Domain', render: (r) => r.domain },
                { key: 'quiz', header: 'Quiz', render: (r) => r.quizTitle },
              ]}
            />
          )}

          {activeTab === 'categories' && (
            <DataTable
              rows={DOMAINS.filter(
                (d) => !q || d.title.toLowerCase().includes(q) || d.summary.toLowerCase().includes(q)
              )}
              rowKey={(r) => r.id}
              emptyContent={<EmptyState title="No matching categories" description="Adjust your filter text." />}
              columns={[
                { key: 'title', header: 'Domain Name', render: (r) => <span className="font-medium text-[#0B1F3A]">{r.title}</span> },
                { key: 'level', header: 'Level', render: (r) => r.recommendedLevel },
                { key: 'scope', header: 'Jurisdiction', render: (r) => r.jurisdiction },
                { key: 'status', header: 'Status', render: (r) => <StatusLabel status={r.status} /> },
                { key: 'modules', header: 'Planned Modules', align: 'right', render: (r) => r.plannedModuleCount },
              ]}
            />
          )}

          {activeTab === 'references' && (
            <DataTable
              rows={LIBRARY_RESOURCES.filter(
                (res) => !q || res.title.toLowerCase().includes(q) || res.publisher.toLowerCase().includes(q)
              )}
              rowKey={(r) => r.id}
              emptyContent={<EmptyState title="No matching references" description="Adjust your filter text." />}
              columns={[
                { key: 'title', header: 'Reference', render: (r) => <span className="font-medium text-[#0B1F3A]">{r.title}</span> },
                { key: 'publisher', header: 'Publisher', render: (r) => r.publisher },
                { key: 'scope', header: 'Jurisdiction', render: (r) => r.jurisdiction },
                { key: 'reviewed', header: 'Reviewed', align: 'right', render: (r) => <span className="font-mono text-xs">{r.lastReviewedDate}</span> },
              ]}
            />
          )}
        </div>
      </PageContainer>
    </div>
  );
}
