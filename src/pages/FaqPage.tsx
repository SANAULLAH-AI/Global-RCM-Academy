import { useMemo, useState } from 'react';
import { SearchInput } from '../components/search/SearchInput';
import { Accordion } from '../components/ui/Accordion';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { PageContainer } from '../components/ui/PageContainer';
import { EmptyState } from '../components/ui/States';
import { FAQ_ITEMS } from '../data/support';
import { ROUTES } from '../routes/routes';

const CATEGORIES = ['All', 'Platform', 'Curriculum', 'Global Scope', 'Content & Legal', 'Technical'] as const;

export function FaqPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <div className="py-10 lg:py-12">
      <PageContainer width="narrow">
        <Breadcrumbs items={[{ label: 'Home', to: ROUTES.home }, { label: 'FAQ' }]} />

        <p className="text-xs font-semibold text-[#0F766E]">Common Questions</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
          Frequently Asked Questions
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
          Clear answers about our curriculum roadmap, global vs. US scope, citations, and current
          prototype boundaries.
        </p>

        <div className="mt-8 space-y-4">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search questions..."
            aria-label="Search FAQs"
          />
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#0B1F3A] text-white'
                    : 'bg-[#E2E8F0]/70 text-[#334155] hover:bg-[#CBD5E1]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          {filtered.length === 0 ? (
            <EmptyState
              title="No matching questions"
              description="Try a broader keyword or select All categories."
            />
          ) : (
            <Accordion
              items={filtered.map((item) => ({
                id: item.id,
                title: item.question,
                meta: item.category,
                content: item.answer,
              }))}
            />
          )}
        </div>
      </PageContainer>
    </div>
  );
}
