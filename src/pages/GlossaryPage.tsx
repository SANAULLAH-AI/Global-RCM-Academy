import { ArrowLeft, ArrowRight, Bookmark, ExternalLink } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { HighlightedText } from '../components/search/HighlightedText';
import { SearchInput } from '../components/search/SearchInput';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button, ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MetaRow } from '../components/ui/MetaText';
import { PageContainer } from '../components/ui/PageContainer';
import { EmptyState } from '../components/ui/States';
import { ALPHABET, GLOSSARY_RECORDS } from '../data/glossary';
import { getEngineLessonById } from '../data/lessons';
import { MASTER_DOMAINS } from '../data/taxonomy';
import { useCmsStore } from '../hooks/useCmsStore';
import { useDebounce } from '../hooks/useDebounce';
import { useProgress } from '../hooks/useProgress';
import { ROUTES } from '../routes/routes';
import { GLOSSARY_STATUS_LABELS, type GlossaryRecord } from '../types/glossary';
import type { DifficultyLevel, JurisdictionScope } from '../types/models';
import { isRecordPubliclyVisible } from '../utils/cmsWorkflow';

const PAGE_SIZE = 12;

export function GlossaryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { progress, toggleBookmark } = useProgress();
  const { state: cmsState } = useCmsStore();
  const requestedTermId = searchParams.get('term');

  const publicTerms = useMemo(
    () =>
      GLOSSARY_RECORDS.filter(
        (term) =>
          (term.contentStatus === 'published' || term.contentStatus === 'verified') &&
          isRecordPubliclyVisible(term.id, cmsState.records)
      ),
    [cmsState.records]
  );

  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 150);
  const [activeLetter, setActiveLetter] = useState<string>('ALL');
  const [jurisdiction, setJurisdiction] = useState<JurisdictionScope | 'All'>('All');
  const [domainFilter, setDomainFilter] = useState<string>('all');
  const [levelFilter, setLevelFilter] = useState<DifficultyLevel | 'all'>('all');
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string>(
    requestedTermId ?? publicTerms[0]?.id ?? ''
  );

  useEffect(() => {
    if (requestedTermId && publicTerms.some((t) => t.id === requestedTermId)) {
      setSelectedId(requestedTermId);
      setActiveLetter('ALL');
    }
  }, [requestedTermId, publicTerms]);

  useEffect(() => {
    setPage(1);
  }, [debouncedQuery, activeLetter, jurisdiction, domainFilter, levelFilter]);

  const availableDomainOptions = useMemo(() => {
    const usedIds = new Set<string>();
    for (const rec of publicTerms) {
      rec.taxonomyDomainIds.forEach((id) => usedIds.add(id));
    }
    return MASTER_DOMAINS.filter((d) => usedIds.has(d.id)).sort((a, b) => a.number - b.number);
  }, [publicTerms]);

  const availableLetters = useMemo(() => {
    const map = new Map<string, number>();
    for (const t of publicTerms) {
      map.set(t.letter, (map.get(t.letter) ?? 0) + 1);
    }
    return map;
  }, [publicTerms]);

  const filteredTerms = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return publicTerms.filter((term) => {
      if (activeLetter !== 'ALL' && term.letter !== activeLetter) return false;
      if (jurisdiction !== 'All' && term.jurisdiction !== jurisdiction) return false;
      if (domainFilter !== 'all' && !term.taxonomyDomainIds.includes(domainFilter)) return false;
      if (levelFilter !== 'all' && term.level !== levelFilter) return false;
      if (!q) return true;
      return (
        term.term.toLowerCase().includes(q) ||
        (term.abbreviation?.toLowerCase().includes(q) ?? false) ||
        term.altNames.some((a) => a.toLowerCase().includes(q)) ||
        term.oneLineDefinition.toLowerCase().includes(q) ||
        term.beginnerExplanation.toLowerCase().includes(q) ||
        term.domain.toLowerCase().includes(q)
      );
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [publicTerms, debouncedQuery, activeLetter, jurisdiction, domainFilter, levelFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredTerms.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedTerms = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredTerms.slice(start, start + PAGE_SIZE);
  }, [filteredTerms, safePage]);

  const selectedTerm: GlossaryRecord | undefined = useMemo(() => {
    return (
      paginatedTerms.find((t) => t.id === selectedId) ??
      filteredTerms.find((t) => t.id === selectedId) ??
      publicTerms.find((t) => t.id === selectedId) ??
      filteredTerms[0]
    );
  }, [paginatedTerms, filteredTerms, publicTerms, selectedId]);

  const hasActiveFilters =
    Boolean(query.trim()) ||
    activeLetter !== 'ALL' ||
    jurisdiction !== 'All' ||
    domainFilter !== 'all' ||
    levelFilter !== 'all';

  const clearFilters = () => {
    setQuery('');
    setActiveLetter('ALL');
    setJurisdiction('All');
    setDomainFilter('all');
    setLevelFilter('all');
    setPage(1);
  };

  const handleSelectTerm = (id: string) => {
    setSelectedId(id);
    setSearchParams({ term: id }, { replace: true });
  };

  return (
    <div className="py-10 lg:py-12">
      <PageContainer width="wide">
        <Breadcrumbs items={[{ label: 'Home', to: ROUTES.home }, { label: 'Glossary' }]} />

        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0F766E]">Reference Directory</p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              Medical Billing &amp; RCM Glossary
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
              Structured A–Z directory of {GLOSSARY_RECORDS.length} original educational definitions,
              acronyms, synonyms, and jurisdiction-tagged references cross-linked with Learning Engine
              lessons and Master Taxonomy domains.
            </p>
          </div>
          <p className="font-mono text-xs text-[#64748B] tabular-nums shrink-0">
            Showing {filteredTerms.length} of {GLOSSARY_RECORDS.length} entries
          </p>
        </div>

        {/* Search, Filters & A-Z Controls */}
        <Card className="mt-8" padding="md">
          <div className="grid gap-3 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SearchInput
                value={query}
                onChange={(val) => {
                  setQuery(val);
                  if (val.trim()) setActiveLetter('ALL');
                }}
                placeholder="Search terms, acronyms, or synonyms (e.g. CARC, 835, copay)..."
                aria-label="Search glossary"
              />
            </div>

            <div className="lg:col-span-7 flex flex-wrap items-center gap-2">
              <select
                value={domainFilter}
                onChange={(e) => setDomainFilter(e.target.value)}
                aria-label="Filter by taxonomy domain"
                className="h-10 rounded-md border border-[#CBD5E1] bg-white px-2.5 text-xs font-medium text-[#0B1F3A] max-w-full sm:max-w-[220px]"
              >
                <option value="all">All domains</option>
                {availableDomainOptions.map((d) => (
                  <option key={d.id} value={d.id}>
                    {String(d.number).padStart(2, '0')}. {d.title}
                  </option>
                ))}
              </select>

              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value as DifficultyLevel | 'all')}
                aria-label="Filter by difficulty"
                className="h-10 rounded-md border border-[#CBD5E1] bg-white px-2.5 text-xs font-medium text-[#0B1F3A]"
              >
                <option value="all">All levels</option>
                <option value="Absolute Beginner">Absolute Beginner</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
              </select>

              <select
                value={jurisdiction}
                onChange={(e) => setJurisdiction(e.target.value as JurisdictionScope | 'All')}
                aria-label="Filter by jurisdiction"
                className="h-10 rounded-md border border-[#CBD5E1] bg-white px-2.5 text-xs font-medium text-[#0B1F3A]"
              >
                <option value="All">All jurisdictions</option>
                <option value="Global">Global</option>
                <option value="United States">United States</option>
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="px-2.5 py-2 text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer whitespace-nowrap"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* A–Z Alphabet Bar */}
          <div className="mt-4 flex flex-wrap gap-1 border-t border-[#F1F5F9] pt-4" aria-label="Alphabet index">
            <button
              type="button"
              onClick={() => setActiveLetter('ALL')}
              aria-pressed={activeLetter === 'ALL'}
              className={`h-8 min-w-[44px] rounded px-2 text-xs font-medium transition-colors cursor-pointer ${
                activeLetter === 'ALL'
                  ? 'bg-[#0B1F3A] text-white'
                  : 'bg-[#F8FAFC] text-[#334155] hover:bg-[#E2E8F0]'
              }`}
            >
              All
            </button>
            {ALPHABET.map((letter) => {
              const count = availableLetters.get(letter) ?? 0;
              const active = activeLetter === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => setActiveLetter(letter)}
                  aria-pressed={active}
                  title={count > 0 ? `${count} entries under ${letter}` : `No entries under ${letter}`}
                  className={`h-8 w-8 rounded text-xs font-mono font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0F766E] text-white'
                      : count > 0
                        ? 'bg-[#F8FAFC] text-[#0B1F3A] hover:bg-[#E2E8F0]'
                        : 'bg-transparent text-[#94A3B8] hover:bg-[#F1F5F9]'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Master-Detail Directory */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12 items-start">
          {/* Directory List */}
          <div className="lg:col-span-5 space-y-4">
            {filteredTerms.length === 0 ? (
              <EmptyState
                title={`No matching terms${activeLetter !== 'ALL' ? ` under "${activeLetter}"` : ''}`}
                description="Try clearing active filters or searching a related acronym such as RCM, EOB, EDI, or NPI."
                action={
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    Clear all filters
                  </Button>
                }
              />
            ) : (
              <>
                <div className="divide-y divide-[#E2E8F0] rounded-lg border border-[#E2E8F0] bg-white overflow-hidden">
                  {paginatedTerms.map((term) => {
                    const isActive = selectedTerm?.id === term.id;
                    return (
                      <div
                        key={term.id}
                        className={`px-5 py-4 transition-colors ${isActive ? 'bg-[#F0FDFA]' : 'hover:bg-[#F8FAFC]'}`}
                      >
                        {/* Desktop selection button */}
                        <button
                          type="button"
                          onClick={() => handleSelectTerm(term.id)}
                          className="hidden lg:block w-full text-left cursor-pointer"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-sm font-semibold text-[#0B1F3A]">
                              <HighlightedText text={term.term} query={debouncedQuery} />
                            </span>
                            {term.abbreviation && (
                              <span className="font-mono text-xs text-[#0F766E] shrink-0">
                                <HighlightedText text={term.abbreviation} query={debouncedQuery} />
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-[#64748B] line-clamp-2 leading-relaxed">
                            <HighlightedText text={term.oneLineDefinition} query={debouncedQuery} />
                          </p>
                          <p className="mt-1.5 text-[11px] text-[#94A3B8]">
                            {term.jurisdiction} · {term.level}
                          </p>
                        </button>

                        {/* Mobile / Tablet direct navigation to full dedicated term page */}
                        <Link to={`/glossary/${term.slug}`} className="lg:hidden block">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-sm font-semibold text-[#0B1F3A]">
                              <HighlightedText text={term.term} query={debouncedQuery} />
                            </span>
                            {term.abbreviation && (
                              <span className="font-mono text-xs text-[#0F766E] shrink-0">
                                {term.abbreviation}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-[#64748B] line-clamp-2 leading-relaxed">
                            <HighlightedText text={term.oneLineDefinition} query={debouncedQuery} />
                          </p>
                          <div className="mt-2 flex items-center justify-between text-[11px]">
                            <span className="text-[#94A3B8]">
                              {term.jurisdiction} · {term.level}
                            </span>
                            <span className="inline-flex items-center gap-1 font-semibold text-[#0F766E]">
                              Read full entry
                              <ArrowRight className="h-3 w-3" aria-hidden="true" />
                            </span>
                          </div>
                        </Link>
                      </div>
                    );
                  })}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={safePage <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Previous</span>
                    </Button>
                    <span className="font-mono text-[#64748B] tabular-nums">
                      Page {safePage} of {totalPages}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={safePage >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    >
                      <span>Next</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Desktop Quick Preview Panel */}
          <div className="hidden lg:block lg:col-span-7">
            {selectedTerm ? (
              <Card padding="lg" className="sticky top-24">
                <MetaRow
                  items={[
                    selectedTerm.domain,
                    selectedTerm.jurisdiction,
                    selectedTerm.level,
                    GLOSSARY_STATUS_LABELS[selectedTerm.contentStatus],
                  ]}
                  className="mb-3"
                />
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A] leading-snug">
                      {selectedTerm.term}
                    </h2>
                    {selectedTerm.abbreviation && (
                      <span className="font-mono text-base font-medium text-[#0F766E]">
                        {selectedTerm.abbreviation}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleBookmark(selectedTerm.id)}
                    >
                      <Bookmark
                        className={`h-3.5 w-3.5 ${
                          progress.bookmarkedIds.includes(selectedTerm.id)
                            ? 'fill-[#0F766E] text-[#0F766E]'
                            : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span>
                        {progress.bookmarkedIds.includes(selectedTerm.id) ? 'Saved' : 'Save'}
                      </span>
                    </Button>
                    <ButtonLink to={`/glossary/${selectedTerm.slug}`} variant="teal" size="sm">
                      <span>Full term page</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </div>

                {selectedTerm.altNames.length > 0 && (
                  <p className="mt-1.5 text-xs text-[#64748B]">
                    Also known as: {selectedTerm.altNames.join(', ')}
                    {selectedTerm.pronunciation ? ` · Pronounced: ${selectedTerm.pronunciation}` : ''}
                  </p>
                )}

                <div className="mt-5 rounded-md bg-[#F3F6FA] p-4">
                  <p className="text-xs font-semibold text-[#0F766E] mb-1">Short definition</p>
                  <p className="text-sm sm:text-base text-[#0B1F3A] leading-relaxed">
                    {selectedTerm.oneLineDefinition}
                  </p>
                </div>

                <div className="mt-5 space-y-4 text-sm text-[#334155] leading-relaxed">
                  <div>
                    <h3 className="text-xs font-semibold text-[#0B1F3A] mb-1">Beginner-friendly explanation</h3>
                    <p>{selectedTerm.beginnerExplanation}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-[#0B1F3A] mb-1">Professional detail</h3>
                    <p>{selectedTerm.detailedExplanation}</p>
                  </div>
                </div>

                {selectedTerm.linkedLessonIds.length > 0 && (
                  <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                    <h3 className="text-xs font-semibold text-[#0B1F3A] mb-2">Linked Learning Engine lessons</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedTerm.linkedLessonIds.map((lid) => {
                        const lesson = getEngineLessonById(lid);
                        if (!lesson) return null;
                        return (
                          <Link
                            key={lid}
                            to={`/lessons/${lesson.slug}`}
                            className="rounded-md border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1.5 text-xs font-medium text-[#115E59] hover:border-[#0F766E]"
                          >
                            {lesson.title}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                {selectedTerm.relatedTermIds.length > 0 && (
                  <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                    <h3 className="text-xs font-semibold text-[#0B1F3A] mb-2">Related terms</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedTerm.relatedTermIds.map((rid) => {
                        const rel = GLOSSARY_RECORDS.find((t) => t.id === rid);
                        if (!rel) return null;
                        return (
                          <Link
                            key={rid}
                            to={`/glossary/${rel.slug}`}
                            className="rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0B1F3A] hover:border-[#0F766E] hover:text-[#0F766E] transition-colors"
                          >
                            {rel.abbreviation ? `${rel.term} (${rel.abbreviation})` : rel.term}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="mt-5 border-t border-[#E2E8F0] pt-4 text-xs text-[#64748B] flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={selectedTerm.citation.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#0F766E] hover:underline"
                  >
                    <span>{selectedTerm.citation.title}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <span className="font-mono tabular-nums">
                    Verified {selectedTerm.lastVerifiedDate}
                  </span>
                </div>
              </Card>
            ) : (
              <EmptyState
                title="Select a glossary entry"
                description="Choose any term from the directory to preview its definition and linked resources."
              />
            )}
          </div>
        </div>
      </PageContainer>
    </div>
  );
}
