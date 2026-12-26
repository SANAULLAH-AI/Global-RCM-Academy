import { ArrowLeft, ArrowRight, Bookmark, Check, Copy, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MetaRow } from '../components/ui/MetaText';
import { PageContainer } from '../components/ui/PageContainer';
import { EmptyState } from '../components/ui/States';
import { LEARNING_PATHS } from '../data/courses';
import { getGlossaryRecordById, getGlossaryRecordBySlug } from '../data/glossary';
import { getEngineLessonById } from '../data/lessons';
import { MASTER_DOMAINS } from '../data/taxonomy';
import { useCmsStore } from '../hooks/useCmsStore';
import { useProgress } from '../hooks/useProgress';
import { ROUTES } from '../routes/routes';
import { GLOSSARY_SOURCE_TYPE_LABELS, GLOSSARY_STATUS_LABELS } from '../types/glossary';
import { isRecordPubliclyVisible } from '../utils/cmsWorkflow';

export function GlossaryTermDetailPage() {
  const { termSlug } = useParams();
  const { progress, toggleBookmark } = useProgress();
  const { state: cmsState } = useCmsStore();
  const [copied, setCopied] = useState(false);

  const record = termSlug ? getGlossaryRecordBySlug(termSlug) : undefined;
  const isPublishedPublic = record
    ? (record.contentStatus === 'published' || record.contentStatus === 'verified') &&
      isRecordPubliclyVisible(record.id, cmsState.records)
    : false;

  if (!record || !isPublishedPublic) {
    return (
      <PageContainer className="py-16">
        <EmptyState
          title={record ? 'Glossary term not currently published' : 'Glossary term not found'}
          description={
            record
              ? 'This glossary entry is currently under editorial review or archived and is not publicly displayed.'
              : 'This terminology entry may not be authored yet or the URL may have changed.'
          }
          action={
            <ButtonLink to={ROUTES.glossary} variant="primary" size="sm">
              Browse Glossary Directory
            </ButtonLink>
          }
        />
      </PageContainer>
    );
  }

  const isSaved = progress.bookmarkedIds.includes(record.id);
  const relatedTerms = record.relatedTermIds
    .map((id) => getGlossaryRecordById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const linkedLessons = record.linkedLessonIds
    .map((id) => getEngineLessonById(id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));
  const linkedDomains = record.taxonomyDomainIds
    .map((id) => MASTER_DOMAINS.find((d) => d.id === id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));
  const linkedPaths = record.linkedLearningPathIds
    .map((id) => LEARNING_PATHS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `${record.term}${record.abbreviation ? ` (${record.abbreviation})` : ''}: ${record.oneLineDefinition}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="py-10 lg:py-12">
      <PageContainer width="default">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-5 text-xs text-[#64748B] flex flex-wrap items-center gap-1.5">
          <Link to={ROUTES.home} className="hover:text-[#0B1F3A]">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to={ROUTES.glossary} className="hover:text-[#0B1F3A]">Glossary</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#0B1F3A] font-medium">{record.term}</span>
        </nav>

        <header className="pb-6 border-b border-[#E2E8F0]">
          <MetaRow
            items={[
              record.domain,
              record.jurisdiction,
              record.level,
              GLOSSARY_STATUS_LABELS[record.contentStatus],
            ]}
            className="mb-2.5"
          />
          <div className="flex flex-wrap items-baseline gap-3">
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              {record.term}
            </h1>
            {record.abbreviation && (
              <span className="font-mono text-xl font-semibold text-[#0F766E]">
                {record.abbreviation}
              </span>
            )}
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#64748B]">
            {record.pronunciation && <span>Pronunciation: {record.pronunciation}</span>}
            {record.altNames.length > 0 && (
              <span>Also known as: {record.altNames.join(', ')}</span>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Button variant={isSaved ? 'teal' : 'primary'} size="sm" onClick={() => toggleBookmark(record.id)}>
              <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
              <span>{isSaved ? 'Saved to bookmarks' : 'Save term'}</span>
            </Button>
            <Button variant="outline" size="sm" onClick={handleCopy}>
              {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
              <span>{copied ? 'Copied definition' : 'Copy definition'}</span>
            </Button>
            <ButtonLink to={ROUTES.glossary} variant="ghost" size="sm">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to directory</span>
            </ButtonLink>
          </div>
        </header>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 items-start">
          {/* Primary Reading Column */}
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-lg border border-[#CBD5E1] bg-[#F3F6FA] p-5 sm:p-6">
              <p className="text-xs font-semibold text-[#0F766E] mb-1.5">Short Definition</p>
              <p className="text-base sm:text-lg text-[#0B1F3A] leading-relaxed">
                {record.oneLineDefinition}
              </p>
            </div>

            {record.jurisdictionNote && (
              <Card tone="subtle" padding="sm">
                <p className="text-xs text-[#334155] leading-relaxed">
                  <strong className="text-[#B45309]">Jurisdiction &amp; scope notice:</strong>{' '}
                  {record.jurisdictionNote}
                </p>
              </Card>
            )}

            <Card padding="lg" className="space-y-6">
              <section>
                <h2 className="text-base font-semibold text-[#0B1F3A] mb-2">
                  Beginner-Friendly Explanation
                </h2>
                <p className="text-[15px] leading-relaxed text-[#1E293B]">
                  {record.beginnerExplanation}
                </p>
              </section>

              <section className="border-t border-[#F1F5F9] pt-5">
                <h2 className="text-base font-semibold text-[#0B1F3A] mb-2">
                  Detailed Professional Explanation
                </h2>
                <p className="text-[15px] leading-relaxed text-[#334155]">
                  {record.detailedExplanation}
                </p>
              </section>

              <section className="border-t border-[#F1F5F9] pt-5">
                <h2 className="text-base font-semibold text-[#0B1F3A] mb-2">
                  Practical RCM Example
                </h2>
                <p className="rounded-md bg-[#F0FDFA] border border-[#99F6E4] p-4 text-sm text-[#115E59] leading-relaxed">
                  {record.practicalExample}
                </p>
              </section>

              <section className="border-t border-[#F1F5F9] pt-5">
                <h2 className="text-base font-semibold text-[#0B1F3A] mb-1.5">
                  Operational Context
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {record.operationalContext}
                </p>
                <p className="mt-2 text-xs text-[#64748B]">
                  Payer applicability: {record.payerApplicability.join(', ')}
                </p>
              </section>
            </Card>

            {/* Sources & Governance */}
            <Card padding="md" className="space-y-4">
              <h2 className="text-base font-semibold text-[#0B1F3A]">Source References</h2>
              <ul className="divide-y divide-[#F1F5F9]">
                {record.sources.map((src) => (
                  <li key={src.id} className="py-3 text-sm">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#0F766E] hover:underline"
                      >
                        <span>{src.title}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <span className="text-xs text-[#64748B]">
                        {GLOSSARY_SOURCE_TYPE_LABELS[src.sourceType]} · {src.jurisdiction}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#475569]">
                      {src.publisher} · Verified {src.lastReviewedDate}
                      {src.note ? ` · ${src.note}` : ''}
                    </p>
                  </li>
                ))}
              </ul>

              <dl className="grid grid-cols-2 gap-4 border-t border-[#E2E8F0] pt-4 text-xs sm:grid-cols-4">
                <div>
                  <dt className="text-[#64748B]">Status</dt>
                  <dd className="font-medium text-[#0B1F3A]">{GLOSSARY_STATUS_LABELS[record.contentStatus]}</dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">Author</dt>
                  <dd className="font-medium text-[#0B1F3A]">{record.author}</dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">Last Verified</dt>
                  <dd className="font-mono text-[#0B1F3A] tabular-nums">{record.lastVerifiedDate}</dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">Next Review</dt>
                  <dd className="font-mono text-[#0B1F3A] tabular-nums">{record.nextReviewDate}</dd>
                </div>
              </dl>
            </Card>
          </div>

          {/* Right Rail Cross-Links */}
          <aside className="lg:col-span-4 space-y-5">
            {linkedLessons.length > 0 && (
              <Card padding="md">
                <h2 className="text-sm font-semibold text-[#0B1F3A] mb-3">
                  Related Learning Engine Lessons
                </h2>
                <ul className="space-y-2">
                  {linkedLessons.map((lesson) => (
                    <li key={lesson.lessonId}>
                      <Link
                        to={`/lessons/${lesson.slug}`}
                        className="flex items-start justify-between gap-2 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3 hover:border-[#0F766E] transition-colors"
                      >
                        <div>
                          <p className="text-xs font-semibold text-[#0B1F3A]">{lesson.title}</p>
                          <p className="mt-0.5 text-[11px] text-[#64748B]">
                            {lesson.difficulty} · {lesson.estimatedDurationMinutes} min
                          </p>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#0F766E] mt-0.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {linkedDomains.length > 0 && (
              <Card padding="md">
                <h2 className="text-sm font-semibold text-[#0B1F3A] mb-3">
                  Master Taxonomy Domains
                </h2>
                <ul className="space-y-2">
                  {linkedDomains.map((d) => (
                    <li key={d.id}>
                      <Link
                        to={`/taxonomy/${d.slug}`}
                        className="block rounded-md border border-[#E2E8F0] p-3 text-xs hover:border-[#0F766E] transition-colors"
                      >
                        <p className="font-semibold text-[#0B1F3A]">
                          {String(d.number).padStart(2, '0')}. {d.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#64748B]">{d.departmentGroup}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {linkedPaths.length > 0 && (
              <Card padding="md">
                <h2 className="text-sm font-semibold text-[#0B1F3A] mb-2.5">Learning Paths</h2>
                <ul className="space-y-1.5 text-xs">
                  {linkedPaths.map((p) => (
                    <li key={p.id}>
                      <Link to={ROUTES.learningPaths} className="font-medium text-[#0F766E] hover:underline">
                        {p.title} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {relatedTerms.length > 0 && (
              <Card padding="md">
                <h2 className="text-sm font-semibold text-[#0B1F3A] mb-3">Related Terms</h2>
                <div className="flex flex-wrap gap-2">
                  {relatedTerms.map((rel) => (
                    <Link
                      key={rel.id}
                      to={`/glossary/${rel.slug}`}
                      className="rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0B1F3A] hover:border-[#0F766E] hover:text-[#0F766E] transition-colors"
                    >
                      {rel.abbreviation ? `${rel.term} (${rel.abbreviation})` : rel.term}
                    </Link>
                  ))}
                </div>
              </Card>
            )}
          </aside>
        </div>
      </PageContainer>
    </div>
  );
}
