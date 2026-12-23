import { ArrowRight, ExternalLink } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SearchInput } from '../components/search/SearchInput';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Card } from '../components/ui/Card';
import { MetaRow } from '../components/ui/MetaText';
import { PageContainer } from '../components/ui/PageContainer';
import { EmptyState } from '../components/ui/States';
import { LIBRARY_RESOURCES } from '../data/library';
import { buildResourcePath, ROUTES } from '../routes/routes';
import type { JurisdictionScope, Resource } from '../types/models';

const CATEGORIES: (Resource['category'] | 'All')[] = [
  'All',
  'Regulatory Guidance',
  'Standards & Specifications',
  'Terminology & Coding',
  'Privacy & Compliance',
  'International Policy',
];

export function LibraryPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Resource['category'] | 'All'>('All');
  const [jurisdiction, setJurisdiction] = useState<JurisdictionScope | 'All'>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LIBRARY_RESOURCES.filter((res) => {
      if (category !== 'All' && res.category !== category) return false;
      if (jurisdiction !== 'All' && res.jurisdiction !== jurisdiction) return false;
      if (!q) return true;
      return (
        res.title.toLowerCase().includes(q) ||
        res.publisher.toLowerCase().includes(q) ||
        res.summary.toLowerCase().includes(q) ||
        res.category.toLowerCase().includes(q)
      );
    });
  }, [query, category, jurisdiction]);

  return (
    <div className="py-10 lg:py-12">
      <PageContainer>
        <Breadcrumbs items={[{ label: 'Home', to: ROUTES.home }, { label: 'Knowledge Library' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0F766E]">Authoritative References</p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
            Knowledge Library
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
            Curated index of official public portals, standards organizations, and international
            policy references. Global RCM Academy links directly to authoritative maintainers
            instead of reproducing copyrighted manuals.
          </p>
        </div>

        <Card className="mt-8" padding="md">
          <div className="grid gap-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <label htmlFor="lib-search" className="block text-xs font-medium text-[#334155] mb-1.5">
                Search references
              </label>
              <SearchInput
                id="lib-search"
                value={query}
                onChange={setQuery}
                placeholder="Search CMS, WHO, X12, HIPAA, NPI..."
              />
            </div>
            <div className="md:col-span-3">
              <label htmlFor="lib-cat" className="block text-xs font-medium text-[#334155] mb-1.5">
                Category
              </label>
              <select
                id="lib-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as Resource['category'] | 'All')}
                className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-3">
              <label htmlFor="lib-scope" className="block text-xs font-medium text-[#334155] mb-1.5">
                Jurisdiction
              </label>
              <select
                id="lib-scope"
                value={jurisdiction}
                onChange={(e) => setJurisdiction(e.target.value as JurisdictionScope | 'All')}
                className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
              >
                <option value="All">All regions</option>
                <option value="Global">Global</option>
                <option value="United States">United States</option>
              </select>
            </div>
          </div>
        </Card>

        <div className="mt-8">
          {filtered.length === 0 ? (
            <EmptyState
              title="No matching reference records"
              description="Adjust your keyword or category filter to view available public reference links."
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((res) => (
                <Card key={res.id} className="flex flex-col" interactive>
                  <MetaRow items={[res.category, res.jurisdiction]} className="mb-2.5" />
                  <h2 className="text-lg font-semibold text-[#0B1F3A]">{res.title}</h2>
                  <p className="mt-1 text-xs font-medium text-[#64748B]">{res.publisher}</p>
                  <p className="mt-3 flex-1 text-sm text-[#475569] leading-relaxed">{res.summary}</p>
                  <p className="mt-4 text-[11px] font-mono text-[#64748B] tabular-nums">
                    Published {res.publishedDate} · Reviewed {res.lastReviewedDate}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#F1F5F9] pt-4">
                    <Link
                      to={buildResourcePath(res.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#0F766E]"
                    >
                      <span>View details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <a
                      href={res.officialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#0F766E] hover:underline"
                    >
                      <span>Official site</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </PageContainer>
    </div>
  );
}
