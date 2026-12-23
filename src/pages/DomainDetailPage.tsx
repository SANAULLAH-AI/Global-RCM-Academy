import { ArrowRight, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MetaRow } from '../components/ui/MetaText';
import { PageContainer } from '../components/ui/PageContainer';
import { PageHeader } from '../components/ui/PageHeader';
import { EmptyState } from '../components/ui/States';
import { LEARNING_PATHS } from '../data/courses';
import { getGlossaryTermsForDomain } from '../data/glossary';
import { getEngineLessonForConcept } from '../data/lessons';
import {
  getConceptById,
  getConceptsForDomain,
  getMasterDomainBySlug,
  MASTER_DOMAINS,
} from '../data/taxonomy';
import { ROUTES } from '../routes/routes';

export function DomainDetailPage() {
  const { domainSlug } = useParams();
  const [searchParams] = useSearchParams();
  const domain = domainSlug ? getMasterDomainBySlug(domainSlug) : undefined;

  const domainConcepts = domain ? getConceptsForDomain(domain.id) : [];
  const requestedConceptId = searchParams.get('concept');
  const [selectedConceptId, setSelectedConceptId] = useState<string>(
    requestedConceptId ?? domainConcepts[0]?.id ?? ''
  );

  if (!domain) {
    return (
      <PageContainer className="py-16">
        <EmptyState
          title="Master domain not found"
          description="Return to the Knowledge Taxonomy Explorer to browse all 37 master domains."
          action={<ButtonLink to="/taxonomy" variant="primary">Open Knowledge Explorer</ButtonLink>}
        />
      </PageContainer>
    );
  }

  const prerequisites = domain.prerequisiteDomainIds
    .map((id) => MASTER_DOMAINS.find((d) => d.id === id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const nextDomains = domain.nextDomainIds
    .map((id) => MASTER_DOMAINS.find((d) => d.id === id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const activeConcept =
    domainConcepts.find((c) => c.id === selectedConceptId) ?? domainConcepts[0];

  const relatedPath = LEARNING_PATHS.find((p) => p.id === domain.relatedPathId);

  return (
    <div className="py-10 lg:py-12">
      <PageContainer width="wide">
        <PageHeader
          breadcrumbs={[
            { label: 'Home', to: ROUTES.home },
            { label: 'Knowledge Taxonomy', to: '/taxonomy' },
            { label: `Domain ${String(domain.number).padStart(2, '0')}: ${domain.title}` },
          ]}
          kicker={`${domain.departmentGroup} · ${domain.jurisdiction}`}
          title={domain.title}
          description={domain.summary}
          actions={
            relatedPath ? (
              <ButtonLink to={ROUTES.learningPaths} variant="teal" size="sm">
                <span>View Related Path</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            ) : undefined
          }
        />

        {/* Verification & Jurisdiction Notice */}
        {domain.verificationFlag !== 'standard' && (
          <Card tone="subtle" padding="sm" className="mb-8">
            <p className="text-xs text-[#334155]">
              <strong className="text-[#B45309]">Verification Notice ({domain.verificationFlag}):</strong>{' '}
              This domain covers regulated, annually updated, or payer-specific material. Always verify
              current official sources before applying operational rules. Payer applicability:{' '}
              {domain.payerApplicability.join(', ')}.
            </p>
          </Card>
        )}

        {/* Prerequisite & Progression Dependency Map */}
        {(() => {
          const domainGlossary = getGlossaryTermsForDomain(domain.id);
          if (domainGlossary.length === 0) return null;
          return (
            <section className="mb-8">
              <h2 className="text-sm font-semibold text-[#0B1F3A] mb-2.5">
                Linked glossary terms ({domainGlossary.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                {domainGlossary.map((g) => (
                  <Link
                    key={g.id}
                    to={`/glossary/${g.slug}`}
                    className="rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0B1F3A] hover:border-[#0F766E] hover:text-[#0F766E] transition-colors"
                  >
                    {g.abbreviation ? `${g.term} (${g.abbreviation})` : g.term}
                  </Link>
                ))}
              </div>
            </section>
          );
        })()}
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-[#0B1F3A] mb-3">Learning dependency map</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <Card padding="md">
              <p className="text-xs font-semibold text-[#64748B] mb-2">Prerequisites</p>
              {prerequisites.length === 0 ? (
                <p className="text-xs text-[#475569]">Entry-level domain — no prerequisites required.</p>
              ) : (
                <ul className="space-y-1.5">
                  {prerequisites.map((pre) => (
                    <li key={pre.id}>
                      <Link
                        to={`/taxonomy/${pre.slug}`}
                        className="text-xs font-medium text-[#0F766E] hover:underline"
                      >
                        {pre.number}. {pre.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </Card>

            <Card tone="navy" padding="md">
              <p className="text-xs font-medium text-[#5EEAD4]">Current Domain</p>
              <p className="mt-1 text-sm font-semibold text-white">
                {domain.number}. {domain.title}
              </p>
              <p className="mt-2 text-xs text-[#CBD5E1]">
                {domain.defaultDifficulty} · {domain.jurisdiction}
              </p>
            </Card>

            <Card padding="md">
              <p className="text-xs font-semibold text-[#64748B] mb-2">Recommended Next</p>
              {nextDomains.length === 0 ? (
                <p className="text-xs text-[#475569]">Capstone leadership domain.</p>
              ) : (
                <ul className="space-y-1.5">
                  {nextDomains.map((nxt) => (
                    <li key={nxt.id}>
                      <Link
                        to={`/taxonomy/${nxt.slug}`}
                        className="text-xs font-medium text-[#0F766E] hover:underline"
                      >
                        {nxt.number}. {nxt.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>
        </section>

        {/* Subcategories, Topics & Subtopics */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-[#0B1F3A] mb-4">
            Categories, topics &amp; subtopics
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {domain.categories.map((cat) => (
              <Card key={cat.id} padding="md">
                <h3 className="text-base font-semibold text-[#0B1F3A]">{cat.title}</h3>
                <p className="mt-1 text-xs text-[#64748B]">{cat.summary}</p>
                <div className="mt-4 divide-y divide-[#F1F5F9] border-t border-[#E2E8F0]">
                  {cat.topics.map((topic) => (
                    <div key={topic.id} className="py-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-medium text-[#0B1F3A]">{topic.title}</p>
                        <span className="text-[11px] font-medium text-[#0F766E]">{topic.classification}</span>
                      </div>
                      <ul className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#64748B]">
                        {topic.subtopics.map((st) => (
                          <li key={st} className="before:content-['·'] before:mr-1.5 before:text-[#CBD5E1]">
                            {st}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-1 text-[11px] text-[#94A3B8]">
                        Status: {topic.status} · {topic.verificationFlag}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Standard Concept Records */}
        <section>
          <h2 className="text-xl font-semibold text-[#0B1F3A] mb-4">
            Sample concept records ({domainConcepts.length})
          </h2>
          {domainConcepts.length === 0 ? (
            <EmptyState
              title="Structured outline only in this milestone"
              description="This domain's categories, topics, and subtopics are classified and ready for concept authoring in upcoming phases."
              action={<ButtonLink to="/taxonomy" variant="outline" size="sm">Browse all domains</ButtonLink>}
            />
          ) : (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4 space-y-2">
                {domainConcepts.map((con) => (
                  <button
                    key={con.id}
                    type="button"
                    onClick={() => setSelectedConceptId(con.id)}
                    className={`w-full rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                      activeConcept?.id === con.id
                        ? 'border-[#0F766E] bg-[#F0FDFA]'
                        : 'border-[#E2E8F0] bg-white hover:border-[#94A3B8]'
                    }`}
                  >
                    <p className="text-[11px] font-medium text-[#0F766E]">{con.classification}</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#0B1F3A]">{con.title}</p>
                    <p className="mt-1 text-xs text-[#64748B] line-clamp-2">{con.shortDefinition}</p>
                  </button>
                ))}
              </div>

              {activeConcept && (
                <div className="lg:col-span-8">
                  <Card padding="lg">
                    <MetaRow
                      items={[
                        activeConcept.id,
                        activeConcept.classification,
                        activeConcept.difficulty,
                        `${activeConcept.estimatedMinutes} min`,
                        activeConcept.status,
                      ]}
                      className="mb-2"
                    />
                    <h3 className="text-2xl font-bold text-[#0B1F3A]">{activeConcept.title}</h3>
                    {activeConcept.altNames.length > 0 && (
                      <p className="mt-1 font-mono text-xs text-[#64748B]">
                        Aliases / Abbreviations: {activeConcept.altNames.join(', ')}
                      </p>
                    )}

                    <div className="mt-5 rounded-md bg-[#F3F6FA] p-4">
                      <p className="text-xs font-semibold text-[#0F766E] mb-1">One-line definition</p>
                      <p className="text-sm text-[#0B1F3A] leading-relaxed">{activeConcept.shortDefinition}</p>
                    </div>

                    {(() => {
                      const linkedLesson = getEngineLessonForConcept(activeConcept.id);
                      if (!linkedLesson) return null;
                      return (
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#99F6E4] bg-[#F0FDFA] px-4 py-3 text-xs">
                          <div>
                            <p className="font-semibold text-[#115E59]">Full Learning Engine lesson available</p>
                            <p className="text-[#0F766E] mt-0.5">
                              {linkedLesson.title} · {linkedLesson.estimatedDurationMinutes} min · 5 explanation levels
                            </p>
                          </div>
                          <ButtonLink to={`/lessons/${linkedLesson.slug}`} variant="teal" size="sm">
                            <span>Open lesson</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </ButtonLink>
                        </div>
                      );
                    })()}

                    <div className="mt-5 space-y-4 text-sm text-[#334155]">
                      <div>
                        <h4 className="text-xs font-semibold text-[#0B1F3A]">Detailed explanation placeholder</h4>
                        <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                          {activeConcept.detailedExplanationPlaceholder}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-[#0B1F3A]">RCM workflow relevance</h4>
                        <p className="mt-1 text-xs text-[#475569]">{activeConcept.rcmWorkflowRelevance}</p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-[#0B1F3A]">Learning objectives</h4>
                        <ul className="mt-1 list-disc pl-4 space-y-1 text-xs text-[#475569]">
                          {activeConcept.learningObjectives.map((obj, i) => <li key={i}>{obj}</li>)}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2 border-t border-[#E2E8F0] pt-5 text-xs">
                      <div>
                        <p className="font-semibold text-[#0B1F3A]">Prerequisites</p>
                        <p className="mt-1 text-[#475569]">
                          {activeConcept.prerequisiteConceptIds.length === 0
                            ? 'None'
                            : activeConcept.prerequisiteConceptIds
                                .map((id) => getConceptById(id)?.title ?? id)
                                .join(', ')}
                        </p>
                      </div>
                      <div>
                        <p className="font-semibold text-[#0B1F3A]">Related concepts</p>
                        <p className="mt-1 text-[#475569]">
                          {activeConcept.relatedConceptIds.length === 0
                            ? 'None'
                            : activeConcept.relatedConceptIds
                                .map((id) => getConceptById(id)?.title ?? id)
                                .join(', ')}
                        </p>
                      </div>
                      <div>
                        <p className="font-semibold text-[#0B1F3A]">Payer applicability</p>
                        <p className="mt-1 text-[#475569]">{activeConcept.payerApplicability.join(', ')}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-[#0B1F3A]">Verification dates</p>
                        <p className="mt-1 font-mono text-[#475569]">
                          Verified {activeConcept.lastVerifiedDate ?? '—'} · Next {activeConcept.nextReviewDate ?? '—'}
                        </p>
                      </div>
                    </div>

                    {activeConcept.sources.length > 0 && (
                      <div className="mt-5 border-t border-[#E2E8F0] pt-4 text-xs">
                        <p className="font-semibold text-[#0B1F3A] mb-1.5">Official source references</p>
                        {activeConcept.sources.map((src) => (
                          <a
                            key={src.url}
                            href={src.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#0F766E] hover:underline mr-4"
                          >
                            <span>{src.title} ({src.publisher})</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                  </Card>
                </div>
              )}
            </div>
          )}
        </section>
      </PageContainer>
    </div>
  );
}
