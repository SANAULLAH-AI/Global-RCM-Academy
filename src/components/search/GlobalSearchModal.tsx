import { ArrowRight, Clock, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDebounce } from '../../hooks/useDebounce';
import { buildSearchPath } from '../../routes/routes';
import type { SearchResultType } from '../../types/models';
import { clearRecentSearches, getRecentSearches, saveRecentSearch } from '../../utils/recentSearches';
import {
  getSearchSuggestions,
  groupSearchResults,
  searchPlatformEnriched,
  SUGGESTED_SEARCH_TERMS,
} from '../../utils/search';
import { HighlightedText } from './HighlightedText';
import { SearchInput } from './SearchInput';

const FILTER_TABS: { id: SearchResultType | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'glossary', label: 'Glossary' },
  { id: 'lesson', label: 'Lessons' },
  { id: 'course', label: 'Paths & Courses' },
  { id: 'domain', label: 'Domains' },
  { id: 'hierarchy', label: 'Concepts' },
  { id: 'resource', label: 'Library' },
  { id: 'assessment', label: 'Assessments' },
  { id: 'career', label: 'Careers' },
];

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  initialQuery?: string;
}

export function GlobalSearchModal({ open, onClose, initialQuery = '' }: GlobalSearchModalProps) {
  const [query, setQuery] = useState(initialQuery);
  const debouncedQuery = useDebounce(query, 140);
  const [typeFilter, setTypeFilter] = useState<SearchResultType | 'all'>('all');
  const [recent, setRecent] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const navigate = useNavigate();
  const inputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setQuery(initialQuery);
      setRecent(getRecentSearches());
      setActiveIndex(0);
      setTimeout(() => {
        inputRef.current?.querySelector('input')?.focus();
      }, 40);
    }
  }, [open, initialQuery]);

  const flatResults = useMemo(
    () => searchPlatformEnriched(debouncedQuery, typeFilter),
    [debouncedQuery, typeFilter]
  );

  const grouped = useMemo(() => groupSearchResults(flatResults), [flatResults]);
  const orderedFlat = useMemo(() => grouped.flatMap((g) => g.items), [grouped]);
  const suggestions = useMemo(() => getSearchSuggestions(debouncedQuery), [debouncedQuery]);

  useEffect(() => {
    setActiveIndex(0);
  }, [debouncedQuery, typeFilter]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (orderedFlat.length ? (prev + 1) % orderedFlat.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          orderedFlat.length ? (prev - 1 + orderedFlat.length) % orderedFlat.length : 0
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose, orderedFlat.length]);

  if (!open) return null;

  const commitSearch = (q: string) => {
    if (q.trim().length >= 2) {
      setRecent(saveRecentSearch(q));
    }
  };

  const handleSelect = (to: string) => {
    commitSearch(query);
    onClose();
    navigate(to);
  };

  const handleOpenFullResults = () => {
    commitSearch(query);
    onClose();
    navigate(buildSearchPath(query, typeFilter));
  };

  const handleClearRecent = () => {
    clearRecentSearches();
    setRecent([]);
  };

  let runningIdx = -1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#071527]/55 px-4 pt-8 sm:pt-16 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Global curriculum and glossary search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-lg border border-[#CBD5E1] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center gap-3 border-b border-[#E2E8F0] p-4" ref={inputRef}>
          <SearchInput
            value={query}
            onChange={setQuery}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                if (orderedFlat[activeIndex] && query.trim()) {
                  handleSelect(orderedFlat[activeIndex].to);
                } else {
                  handleOpenFullResults();
                }
              }
            }}
            placeholder='Search terms, acronyms, synonyms, or "exact phrases"...'
            aria-label="Search platform content"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0B1F3A] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2">
          {FILTER_TABS.map((tab) => {
            const active = typeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTypeFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-[#475569] hover:bg-[#E2E8F0]/70 hover:text-[#0B1F3A]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Recent & Suggested Queries */}
        {!debouncedQuery.trim() && (
          <div className="border-b border-[#F1F5F9] px-5 py-3 space-y-3">
            {recent.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-[11px] font-semibold text-[#64748B]">Recent searches</p>
                  <button
                    type="button"
                    onClick={handleClearRecent}
                    className="text-[11px] text-[#64748B] hover:text-[#0B1F3A] underline cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {recent.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setQuery(r)}
                      className="inline-flex items-center gap-1 rounded border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs text-[#334155] hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer"
                    >
                      <Clock className="h-3 w-3 text-[#94A3B8]" aria-hidden="true" />
                      <span>{r}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <p className="text-[11px] font-semibold text-[#64748B] mb-1.5">Suggested searches</p>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTED_SEARCH_TERMS.slice(0, 8).map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs text-[#0B1F3A] hover:border-[#0F766E] hover:text-[#0F766E] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Grouped Results */}
        <div className="max-h-[52vh] overflow-y-auto">
          {flatResults.length === 0 ? (
            <div className="px-6 py-10 text-center space-y-3">
              <p className="text-sm font-semibold text-[#0B1F3A]">
                No matches found for &ldquo;{query.trim()}&rdquo;
              </p>
              <p className="text-xs text-[#64748B]">
                Check spelling, remove quote marks, or try one of these common terms:
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQuery(s.split(' (')[0])}
                    className="rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0F766E] hover:border-[#0F766E] cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            grouped.map((group) => (
              <div key={group.type}>
                <div className="sticky top-0 bg-[#F8FAFC] border-y border-[#E2E8F0] px-5 py-1.5 text-[11px] font-semibold text-[#475569] flex items-center justify-between">
                  <span>{group.label}</span>
                  <span className="font-mono tabular-nums">{group.items.length}</span>
                </div>
                <div className="divide-y divide-[#F1F5F9]">
                  {group.items.map((item) => {
                    runningIdx += 1;
                    const idxCopy = runningIdx;
                    const isFocused = idxCopy === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idxCopy)}
                        onClick={() => handleSelect(item.to)}
                        className={`flex w-full items-start justify-between gap-4 px-5 py-3 text-left transition-colors cursor-pointer ${
                          isFocused ? 'bg-[#F0FDFA]' : 'hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-[#0B1F3A] truncate">
                            <HighlightedText text={item.title} query={debouncedQuery} />
                          </p>
                          <p className="mt-0.5 text-xs text-[#475569] line-clamp-2 leading-relaxed">
                            <HighlightedText text={item.snippet} query={debouncedQuery} />
                          </p>
                          <p className="mt-1 text-[11px] text-[#64748B]">
                            {item.meta}
                            {item.matchKind === 'typo' ? ' · similar spelling' : ''}
                            {item.matchKind === 'synonym' ? ' · synonym match' : ''}
                            {item.matchKind === 'acronym' ? ' · acronym match' : ''}
                            {item.matchKind === 'phrase' ? ' · phrase match' : ''}
                          </p>
                        </div>
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-xs">
          <span className="text-[#64748B] font-mono tabular-nums">
            {flatResults.length} matches · Lexical &amp; typo-tolerant · Ctrl/⌘+K
          </span>
          <button
            type="button"
            onClick={handleOpenFullResults}
            className="font-semibold text-[#0F766E] hover:underline cursor-pointer"
          >
            Open full search results page →
          </button>
        </div>
      </div>
    </div>
  );
}
