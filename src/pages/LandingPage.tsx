import { ArrowRight, BookOpen, Compass, Globe2, Layers, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CourseCard } from '../components/learning/CourseCard';
import { SearchInput } from '../components/search/SearchInput';
import { Button, ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';
import { MetaRow } from '../components/ui/MetaText';
import { PageContainer, SectionHeader } from '../components/ui/PageContainer';
import { COURSES, HERO_IMAGE_URL, LEARNING_PATHS } from '../data/courses';
import { DEPARTMENTS, DOMAINS, getDomainsByDepartment } from '../data/domains';
import { GLOSSARY_RECORDS } from '../data/glossary';
import { LEARNING_ENGINE_LESSONS } from '../data/lessons';
import { MASTER_DOMAINS } from '../data/taxonomy';
import { TRAINING_SIMULATIONS } from '../data/trainingLab';
import { buildExploreDomainPath, ROUTES } from '../routes/routes';
import { searchPlatform } from '../utils/search';

const POPULAR_TOPICS = [
  'Medical Billing Fundamentals',
  'Claims Management',
  'ICD-10-CM',
  'CMS-1500',
  'Denial Management',
  'Accounts Receivable',
  'CARC',
  'HIPAA',
  'Prior Authorization',
  'RCM Analytics',
];

const PLATFORM_FEATURES = [
  {
    icon: Globe2,
    title: 'Clear Jurisdiction Labeling',
    description:
      'Universal revenue cycle principles are separated explicitly from US-specific regulations such as CMS-1500, Medicare, and HIPAA.',
  },
  {
    icon: Layers,
    title: 'Five Progressive Levels',
    description:
      'Structured pathways designed to serve Absolute Beginner, Beginner, Intermediate, Advanced, and Professional learners.',
  },
  {
    icon: BookOpen,
    title: 'Multi-Format Lesson Engine',
    description:
      'Combines concise definitions, structured explanations, comparison tables, visual workflows, examples, and citation blocks.',
  },
  {
    icon: ShieldCheck,
    title: 'Original & Properly Cited',
    description:
      'Built to cite authoritative public standards with publication and review dates—never reproducing proprietary manuals.',
  },
];

export function LandingPage() {
  const [heroQuery, setHeroQuery] = useState('');
  const navigate = useNavigate();

  const liveMatches = useMemo(() => {
    if (!heroQuery.trim()) return [];
    return searchPlatform(heroQuery).slice(0, 5);
  }, [heroQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`${ROUTES.explore}?q=${encodeURIComponent(heroQuery.trim())}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[#E2E8F0] bg-white">
        <PageContainer className="py-12 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wide text-[#0F766E] mb-3">
                100% Free &amp; Open Access · No Account Required · Progress Saved Locally
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0B1F3A] leading-[1.1]">
                Build lasting mastery in Medical Billing &amp; RCM
              </h1>
              <p className="mt-5 max-w-xl text-base sm:text-lg text-[#475569] leading-relaxed">
                A structured, citation-backed learning platform for Medical Billing, Medical Coding,
                Healthcare Administration, and Revenue Cycle Management—open to every visitor with
                zero registration required.
              </p>

              {/* Inline Working Hero Search */}
              <form onSubmit={handleSearchSubmit} className="relative mt-8 max-w-xl">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="flex-1">
                    <SearchInput
                      size="lg"
                      value={heroQuery}
                      onChange={setHeroQuery}
                      placeholder="Search courses, glossary terms, CARC, HIPAA..."
                      aria-label="Search Global RCM Academy"
                    />
                  </div>
                  <Button type="submit" variant="primary" size="lg" className="h-12 px-6">
                    Search
                  </Button>
                </div>

                {liveMatches.length > 0 && (
                  <div className="absolute left-0 right-0 top-14 z-20 rounded-lg border border-[#CBD5E1] bg-white shadow-lg divide-y divide-[#F1F5F9]">
                    {liveMatches.map((item) => (
                      <Link
                        key={item.id}
                        to={item.to}
                        className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F8FAFC] transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#0B1F3A] truncate">{item.title}</p>
                          <p className="text-xs text-[#64748B] truncate">{item.meta}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}
              </form>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <ButtonLink to={ROUTES.learningEngine} variant="teal" size="md">
                  <span>Start Learning — Free</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink to={ROUTES.explore} variant="outline" size="md">
                  Explore Courses
                </ButtonLink>
                <ButtonLink to={ROUTES.curriculum} variant="outline" size="md">
                  Browse Curriculum
                </ButtonLink>
              </div>
              <p className="mt-3 text-xs text-[#64748B]">
                No signup, login, or email verification needed. Progress saves locally in this browser and does not automatically sync across devices.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] w-full overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#0B1F3A]">
                <ImageWithFallback
                  src={HERO_IMAGE_URL}
                  alt="Modern international medical education atrium and research library with deep navy steel framing and natural daylight"
                  aspectClass="h-full w-full"
                  fallbackTitle="Global RCM Academy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071527]/85 via-[#071527]/40 to-transparent p-6">
                  <p className="text-xs font-medium text-[#5EEAD4]">Foundation Architecture</p>
                  <p className="mt-1 text-sm text-white/95 max-w-md leading-relaxed">
                    Designed for structured expansion into thousands of peer-reviewed lessons, glossary
                    entries, and authoritative public citations.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width structural overview strip below hero split */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-[#E2E8F0] pt-8">
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tabular-nums">
                {MASTER_DOMAINS.length}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#64748B]">Taxonomy curriculum domains</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tabular-nums">
                {LEARNING_ENGINE_LESSONS.filter((l) => l.governance.contentStatus === 'published').length}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#64748B]">Published free lessons</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tabular-nums">
                {GLOSSARY_RECORDS.filter((g) => g.contentStatus === 'published' || g.contentStatus === 'verified').length}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#64748B]">Glossary definitions &amp; codes</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tabular-nums">
                {TRAINING_SIMULATIONS.length}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#64748B]">Interactive training simulations</p>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Learning Pathways */}
      <section className="py-16 lg:py-20">
        <PageContainer>
          <SectionHeader
            kicker="Structured Tracks"
            title="Learning pathways for every career stage"
            description="Follow curated sequences organized from introductory terminology through advanced denial prevention and healthcare governance."
            action={
              <ButtonLink to={ROUTES.explore} variant="outline" size="sm">
                View all domains
              </ButtonLink>
            }
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {LEARNING_PATHS.map((path) => (
              <Card key={path.id} padding="none" interactive className="flex h-full flex-col overflow-hidden">
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#0B1F3A]">
                  <ImageWithFallback
                    src={path.imageUrl}
                    alt={path.imageAlt ?? path.title}
                    aspectClass="h-full w-full"
                    fallbackTitle={path.title}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <MetaRow items={[path.jurisdiction, path.level, path.durationLabel]} className="mb-3" />
                  <h3 className="text-lg font-semibold text-[#0B1F3A]">{path.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-[#475569] leading-relaxed">{path.summary}</p>
                  <p className="mt-4 text-xs text-[#64748B]">Audience: {path.audience}</p>
                  <div className="mt-5 pt-4 border-t border-[#F1F5F9]">
                    <Link
                      to={`${ROUTES.explore}?level=${encodeURIComponent(path.level)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F766E] hover:text-[#115E59]"
                    >
                      <span>Browse pathway</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Subject Departments */}
      <section className="border-y border-[#E2E8F0] bg-white py-16 lg:py-20">
        <PageContainer>
          <SectionHeader
            kicker="Curriculum Architecture"
            title="Six expandable subject departments"
            description="Every planned subject—from Medical Terminology and ICD-10-CM to EDI, AR Calling, Credentialing, and RCM Analytics—maps cleanly inside one navigable taxonomy."
          />

          <div className="mt-10 grid gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {DEPARTMENTS.map((dept) => {
              const domains = getDomainsByDepartment(dept.id);
              return (
                <div key={dept.id} className="border-t border-[#E2E8F0] pt-5 flex flex-col">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-xs text-[#0F766E] tabular-nums">
                      0{dept.order}
                    </span>
                    <span className="text-xs text-[#64748B] tabular-nums">
                      {domains.length} domains
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-[#0B1F3A]">{dept.name}</h3>
                  <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">{dept.description}</p>
                  <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-[#334155]">
                    {domains.slice(0, 4).map((dom) => (
                      <Link
                        key={dom.id}
                        to={buildExploreDomainPath(dom.slug)}
                        className="underline decoration-[#CBD5E1] underline-offset-4 hover:text-[#0F766E] hover:decoration-[#0F766E]"
                      >
                        {dom.title}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* Featured Sample Courses */}
      <section className="py-16 lg:py-20">
        <PageContainer>
          <SectionHeader
            kicker="Starter Content Preview"
            title="Explore sample foundation modules"
            description="These starter courses demonstrate our multi-format lesson layout, breadcrumbs, progress tracking, and source attribution structure."
            action={
              <ButtonLink to={ROUTES.explore} variant="outline" size="sm">
                Full catalog
              </ButtonLink>
            }
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COURSES.slice(0, 3).map((course) => (
              <CourseCard key={course.id} course={course} showImage={false} />
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Popular Topics */}
      <section className="border-y border-[#E2E8F0] bg-[#F3F6FA] py-14">
        <PageContainer>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-md">
              <p className="text-xs font-semibold text-[#0F766E]">Quick Navigation</p>
              <h2 className="mt-1.5 text-2xl font-semibold text-[#0B1F3A]">Popular topics in RCM</h2>
              <p className="mt-1.5 text-sm text-[#475569]">
                Jump directly into key domains across our expandable curriculum index.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 lg:max-w-2xl lg:justify-end">
              {POPULAR_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => navigate(`${ROUTES.explore}?q=${encodeURIComponent(topic)}`)}
                  className="rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-medium text-[#0B1F3A] hover:border-[#0F766E] hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Platform Features */}
      <section className="py-16 lg:py-20">
        <PageContainer>
          <SectionHeader
            kicker="Editorial & Technical Standards"
            title="Built as a serious long-term learning foundation"
            description="Designed to scale cleanly to future APIs, authentication, persistent user progress, and grounded AI tutoring without compromising clarity."
          />

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {PLATFORM_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="space-y-3">
                  <Icon className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-[#0B1F3A]">{feat.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{feat.description}</p>
                </div>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* Quiet CTA Band */}
      <section className="border-t border-[#E2E8F0] bg-white py-14">
        <PageContainer>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-2xl font-semibold text-[#0B1F3A]">
                Start learning immediately — no login required
              </h2>
              <p className="mt-1.5 text-sm text-[#475569] max-w-xl">
                Read published lessons, search the A–Z Medical Billing Glossary, practice in
                fictional simulations, browse official public references, or ask the AI Tutor.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink to={ROUTES.library} variant="outline">
                Open Learning Resources
              </ButtonLink>
              <ButtonLink to={ROUTES.learningEngine} variant="primary">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Start Learning — Free</span>
              </ButtonLink>
            </div>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
