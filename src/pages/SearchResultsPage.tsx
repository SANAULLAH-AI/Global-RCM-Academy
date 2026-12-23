import { ArrowRight, Clock } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { HighlightedText } from '../components/search/HighlightedText';
import { SearchInput } from '../components/search/SearchInput';
import { Card } from '../components/ui/Card';
import { PageContainer } from '../components/ui/PageContainer';
import { PageHeader } from '../components/ui/PageHeader';
import { EmptyState } from '../components/ui/States';
import { useDebounce } from '../hooks/useDebounce';
import { ROUTES } from '../routes/routes';
import type { SearchResultType } from '../types/models';
import { clearRecentSearches, getRecentSearches, saveRecentSearch } from '../utils/recentSearches';
import {
  getSearchIndexStats,
  groupSearchResults,
  searchPlatformEnriched,
  SUGGESTED_SEARCH_TERMS,
} from '../utils/search';

const TYPE_FILTERS: { id: SearchResultType | 'all'; label: string }[] = [
  { id: 'all', label: 'All results' },
  { id: 'glossary', label: 'Glossary' },
  { id: 'lesson', label: 'Lessons & Sections' },
  { id: 'course', label: 'Courses & Paths' },
  { id: 'domain', label: 'Domains' },
  { id: 'hierarchy', label: 'Concepts' },
  { id: 'resource', label: 'Library' },
  { id: 'assessment', label: 'Assessments' },
  { id: 'career', label: 'Careers' },
];

export function SearchResultsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const debouncedQuery = useDebounce(query, 160);
  const initialType = (searchParams.get('type') as SearchResultType | 'all') || 'all';
  const [typeFilter, setTypeFilter] = useState<SearchResultType | 'all'>(initialType);
  const [viewMode, setViewMode] = useState<'grouped' | 'ranked'>('grouped');
  const [recent, setRecent] = useState<string[]>(() => getRecentSearches());

  const stats = useMemo(() => getSearchIndexStats(), []);

  const updateParams = (nextQ: string, nextType: SearchResultType | 'all') => {
    const p = new URLSearchParams();
    if (nextQ.trim()) p.set('q', nextQ.trim());
    if (nextType !== 'all') p.set('type', nextType);
    setSearchParams(p, { replace: true });
  };

  useEffect(() => {
    if (debouncedQuery.trim().length >= 2) {
      setRecent(saveRecentSearch(debouncedQuery));
    }
  }, [debouncedQuery]);

  const results = useMemo(
    () => searchPlatformEnriched(debouncedQuery, typeFilter),
    [debouncedQuery, typeFilter]
  );

  const grouped = useMemo(() => groupSearchResults(results), [results]);

  return (
    <div className="py-10 lg:py-12">
      <PageContainer width="default">
        <PageHeader
          breadcrumbs={[{ label: 'Home', to: ROUTES.home }, { label: 'Global Search' }]}
          kicker="Unified Lexical Discovery"
          title="Search Results"
          description={`Search across ${stats.glossaryCount} glossary records, ${stats.learningEngineLessonCount} Learning Engine lessons and sections, ${stats.masterDomainCount} Master Taxonomy domains, courses, learning paths, library references, and careers.`}
        />

        <Card padding="md">
          <SearchInput
            size="lg"
            value={query}
            onChange={(val) => {
              setQuery(val);
              updateParams(val, typeFilter);
            }}
            placeholder='Try acronyms (CARC), synonyms (remittance summary), typos (deductable), or "exact phrases"...'
            aria-label="Global search query"
          />

          <div className="mt-4 flex flex-wrap gap-1.5">
            {TYPE_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setTypeFilter(f.id);
                  updateParams(query, f.id);
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  typeFilter === f.id
                    ? 'bg-[#0B1F3A] text-white'
                    : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] hover:text-[#0B1F3A]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="mt-4 border-t border-[#F1F5F9] pt-3 space-y-2.5 text-xs">
            {recent.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[#64748B] inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  Recent:
                </span>
                {recent.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setQuery(r);
                      updateParams(r, typeFilter);
                    }}
                    className="text-[#0B1F3A] hover:text-[#0F766E] hover:underline cursor-pointer"
                  >
                    {r}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    clearRecentSearches();
                    setRecent([]);
                  }}
                  className="text-[#94A3B8] hover:text-[#334155] underline cursor-pointer ml-1"
                >
                  Clear
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-[#64748B]">Suggested:</span>
              {SUGGESTED_SEARCH_TERMS.slice(0, 8).map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setQuery(term);
                    updateParams(term, typeFilter);
                  }}
                  className="text-[#0F766E] hover:underline cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Results Meta & View Switcher */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B]">
          <span className="font-mono tabular-nums">
            {results.length} matches across {stats.totalEntries} indexed records
          </span>
          <div className="flex items-center gap-3">
            <span>Deterministic lexical search · API adapter ready</span>
            <div className="inline-flex rounded-md bg-[#F1F5F9] p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('grouped')}
                className={`rounded px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                  viewMode === 'grouped' ? 'bg-white text-[#0B1F3A] shadow-xs' : 'text-[#475569]'
                }`}
              >
                Grouped
              </button>
              <button
                type="button"
                onClick={() => setViewMode('ranked')}
                className={`rounded px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                  viewMode === 'ranked' ? 'bg-white text-[#0B1F3A] shadow-xs' : 'text-[#475569]'
                }`}
              >
                Ranked
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-6">
          {results.length === 0 ? (
            <EmptyState
              title={`No matching records for "${debouncedQuery.trim()}"`}
              description="Try shorter keywords, remove quotation marks, or clear the active content-type filter."
              action={
                <div className="flex flex-wrap justify-center gap-2">
                  {SUGGESTED_SEARCH_TERMS.slice(0, 4).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setQuery(t);
                        setTypeFilter('all');
                        updateParams(t, 'all');
                      }}
                      className="rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0F766E] hover:border-[#0F766E] cursor-pointer"
                    >
                      Try {t}
                    </button>
                  ))}
                </div>
              }
            />
          ) : viewMode === 'grouped' ? (
            grouped.map((group) => (
              <section key={group.type}>
                <div className="flex items-baseline justify-between mb-2">
                  <h2 className="text-sm font-semibold text-[#0B1F3A]">{group.label}</h2>
                  <span className="font-mono text-xs text-[#64748B] tabular-nums">
                    {group.items.length}
                  </span>
                </div>
                <div className="divide-y divide-[#E2E8F0] rounded-lg border border-[#E2E8F0] bg-white overflow-hidden">
                  {group.items.map((item) => (
                    <Link
                      key={item.id}
                      to={item.to}
                      className="flex items-start justify-between gap-4 p-4 sm:p-5 hover:bg-[#F8FAFC] transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-base font-semibold text-[#0B1F3A]">
                          <HighlightedText text={item.title} query={debouncedQuery} />
                        </p>
                        <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                          <HighlightedText text={item.snippet} query={debouncedQuery} />
                        </p>
                        <p className="mt-1.5 text-xs text-[#64748B]">
                          {item.meta}
                          {item.matchKind === 'typo' ? ' · similar spelling' : ''}
                          {item.matchKind === 'synonym' ? ' · synonym match' : ''}
                          {item.matchKind === 'acronym' ? ' · acronym match' : ''}
                          {item.matchKind === 'phrase' ? ' · phrase match' : ''}
                        </p>
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </section>
            ))
          ) : (
            <div className="divide-y divide-[#E2E8F0] rounded-lg border border-[#E2E8F0] bg-white overflow-hidden">
              {results.map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  className="flex items-start justify-between gap-4 p-4 sm:p-5 hover:bg-[#F8FAFC] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-base font-semibold text-[#0B1F3A]">
                      <HighlightedText text={item.title} query={debouncedQuery} />
                    </p>
                    <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                      <HighlightedText text={item.snippet} query={debouncedQuery} />
                    </p>
                    <p className="mt-1.5 text-xs text-[#64748B]">{item.meta}</p>
                  </div>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </PageContainer>
    </div>
  );
}
