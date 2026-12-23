import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CourseCard } from '../components/learning/CourseCard';
import { SearchInput } from '../components/search/SearchInput';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MetaRow, StatusLabel } from '../components/ui/MetaText';
import { PageContainer, SectionHeader } from '../components/ui/PageContainer';
import { EmptyState } from '../components/ui/States';
import { COURSES, LEARNING_PATHS } from '../data/courses';
import { DEPARTMENTS, DOMAINS, getDepartmentById } from '../data/domains';
import { buildCoursePath, ROUTES } from '../routes/routes';
import type { DifficultyLevel, JurisdictionScope } from '../types/models';

const LEVELS: (DifficultyLevel | 'All')[] = [
  'All',
  'Absolute Beginner',
  'Beginner',
  'Intermediate',
  'Advanced',
  'Professional',
];

const JURISDICTIONS: (JurisdictionScope | 'All')[] = [
  'All',
  'Global',
  'United States',
  'Comparative',
];

export function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const initialLevel = (searchParams.get('level') as DifficultyLevel) || 'All';
  const initialDomain = searchParams.get('domain') ?? '';

  const [query, setQuery] = useState(initialQuery);
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');
  const [levelFilter, setLevelFilter] = useState<DifficultyLevel | 'All'>(
    LEVELS.includes(initialLevel) ? initialLevel : 'All'
  );
  const [jurisdictionFilter, setJurisdictionFilter] = useState<JurisdictionScope | 'All'>('All');

  const clearFilters = () => {
    setQuery('');
    setDepartmentFilter('all');
    setLevelFilter('All');
    setJurisdictionFilter('All');
    setSearchParams({});
  };

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (departmentFilter !== 'all' && course.departmentId !== departmentFilter) return false;
      if (levelFilter !== 'All' && course.level !== levelFilter) return false;
      if (jurisdictionFilter !== 'All' && course.jurisdiction !== jurisdictionFilter) return false;
      if (initialDomain && course.domainSlug !== initialDomain && !q) {
        return course.domainSlug === initialDomain;
      }
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.subtitle.toLowerCase().includes(q) ||
        course.domainSlug.toLowerCase().includes(q) ||
        course.overview.toLowerCase().includes(q)
      );
    });
  }, [query, departmentFilter, levelFilter, jurisdictionFilter, initialDomain]);

  const filteredDomains = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOMAINS.filter((domain) => {
      if (departmentFilter !== 'all' && domain.departmentId !== departmentFilter) return false;
      if (levelFilter !== 'All' && domain.recommendedLevel !== levelFilter) return false;
      if (jurisdictionFilter !== 'All' && domain.jurisdiction !== jurisdictionFilter) return false;
      if (initialDomain && !q && domain.slug !== initialDomain) return false;
      if (!q) return true;
      return (
        domain.title.toLowerCase().includes(q) ||
        domain.summary.toLowerCase().includes(q) ||
        domain.slug.toLowerCase().includes(q)
      );
    });
  }, [query, departmentFilter, levelFilter, jurisdictionFilter, initialDomain]);

  const hasFilters =
    Boolean(query.trim()) ||
    departmentFilter !== 'all' ||
    levelFilter !== 'All' ||
    jurisdictionFilter !== 'All' ||
    Boolean(initialDomain);

  return (
    <div className="py-10 lg:py-12">
      <PageContainer>
        <Breadcrumbs items={[{ label: 'Home', to: ROUTES.home }, { label: 'Explore Learning' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0F766E]">Curriculum Catalog</p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
            Explore Learning
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
            Browse sample foundation courses, learning pathways, and all {DOMAINS.length} expandable
            knowledge domains mapped for Global RCM Academy. Placeholder domains indicate planned
            modules rather than completed lessons.
          </p>
        </div>

        {/* Filter Bar */}
        <Card className="mt-8" padding="md">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <label htmlFor="explore-search" className="block text-xs font-medium text-[#334155] mb-1.5">
                Search courses or domains
              </label>
              <SearchInput
                id="explore-search"
                value={query}
                onChange={setQuery}
                placeholder="e.g. ICD-10-CM, Denial, Eligibility, HIPAA..."
              />
            </div>
            <div className="lg:col-span-3">
              <label htmlFor="explore-dept" className="block text-xs font-medium text-[#334155] mb-1.5">
                Department
              </label>
              <select
                id="explore-dept"
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
              >
                <option value="all">All departments</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="lg:col-span-2">
              <label htmlFor="explore-level" className="block text-xs font-medium text-[#334155] mb-1.5">
                Difficulty
              </label>
              <select
                id="explore-level"
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value as DifficultyLevel | 'All')}
                className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
              >
                {LEVELS.map((l) => (
                  <option key={l} value={l}>
                    {l === 'All' ? 'All levels' : l}
                  </option>
                ))}
              </select>
            </div>
            <div className="lg:col-span-2">
              <label htmlFor="explore-scope" className="block text-xs font-medium text-[#334155] mb-1.5">
                Jurisdiction
              </label>
              <select
                id="explore-scope"
                value={jurisdictionFilter}
                onChange={(e) => setJurisdictionFilter(e.target.value as JurisdictionScope | 'All')}
                className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
              >
                {JURISDICTIONS.map((j) => (
                  <option key={j} value={j}>
                    {j === 'All' ? 'All regions' : j}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {hasFilters && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F1F5F9] pt-3 text-xs text-[#64748B]">
              <span className="tabular-nums">
                Showing {filteredCourses.length} sample courses and {filteredDomains.length} roadmap domains
              </span>
              <button
                type="button"
                onClick={clearFilters}
                className="font-medium text-[#0F766E] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </Card>

        {/* Sample Courses */}
        <section className="mt-12">
          <SectionHeader
            title="Sample courses"
            description="Interactive starter courses demonstrating our modular outline and multi-format lesson renderer."
          />
          <div className="mt-6">
            {filteredCourses.length === 0 ? (
              <EmptyState
                title="No sample courses match these filters"
                description="Most curriculum areas currently exist as planned roadmap domains below. Reset filters to inspect all starter courses."
                action={
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    Reset filters
                  </Button>
                }
              />
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Expandable Domain Roadmap */}
        <section className="mt-16">
          <SectionHeader
            title="Full knowledge domain roadmap"
            description="Expandable subject directory covering foundational, clinical coding, electronic claims, denial recovery, compliance, and leadership topics."
          />
          <div className="mt-6">
            {filteredDomains.length === 0 ? (
              <EmptyState
                title="No domains match your search"
                description="Try another keyword or clear active filters to view all planned knowledge domains."
                action={
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    View all domains
                  </Button>
                }
              />
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredDomains.map((dom) => {
                  const dept = getDepartmentById(dom.departmentId);
                  const linkedCourse = COURSES.find((c) => c.domainSlug === dom.slug);
                  return (
                    <Card key={dom.id} padding="md" className="flex flex-col">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs text-[#64748B] truncate">{dept?.name}</span>
                        <StatusLabel status={dom.status} />
                      </div>
                      <h3 className="text-base font-semibold text-[#0B1F3A]">{dom.title}</h3>
                      <p className="mt-1.5 flex-1 text-sm text-[#475569] leading-relaxed">
                        {dom.summary}
                      </p>
                      <MetaRow
                        items={[
                          dom.jurisdiction,
                          dom.recommendedLevel,
                          `${dom.plannedModuleCount} planned modules`,
                        ]}
                        className="mt-4"
                      />
                      {linkedCourse && (
                        <div className="mt-4 pt-3 border-t border-[#F1F5F9]">
                          <Link
                            to={buildCoursePath(linkedCourse.id)}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F766E] hover:underline"
                          >
                            <span>Open sample course</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      )}
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Learning Paths Strip */}
        <section className="mt-16 border-t border-[#E2E8F0] pt-12">
          <SectionHeader
            title="Curated learning paths"
            description="Role-aligned tracks grouping courses as the content library grows."
          />
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {LEARNING_PATHS.map((p) => (
              <Card key={p.id} tone="subtle">
                <MetaRow items={[p.level, p.jurisdiction]} className="mb-2" />
                <h3 className="text-base font-semibold text-[#0B1F3A]">{p.title}</h3>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">{p.summary}</p>
                <p className="mt-4 text-xs text-[#64748B]">Audience: {p.audience}</p>
              </Card>
            ))}
          </div>
        </section>
      </PageContainer>
    </div>
  );
}
