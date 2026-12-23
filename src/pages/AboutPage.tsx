import { Globe2, Scale, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PageContainer } from '../components/ui/PageContainer';
import { ROUTES } from '../routes/routes';

export function AboutPage() {
  return (
    <div className="py-10 lg:py-12">
      <PageContainer width="narrow">
        <Breadcrumbs items={[{ label: 'Home', to: ROUTES.home }, { label: 'About' }]} />

        <p className="text-xs font-semibold text-[#0F766E]">About the Platform</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
          About Global RCM Academy
        </h1>
        <p className="mt-4 text-base text-[#334155] leading-relaxed">
          Global RCM Academy is designed to become a comprehensive, rigorous, and accessible
          international learning platform covering Medical Billing, Medical Coding, Healthcare
          Administration, and Revenue Cycle Management (RCM)—serving complete beginners through
          experienced leaders worldwide.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Card>
            <Globe2 className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-[#0B1F3A]">Global Perspective</h2>
            <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
              Every lesson distinguishes universal healthcare revenue cycle concepts from
              country-specific frameworks such as US Medicare, HIPAA, and commercial payer forms.
            </p>
          </Card>

          <Card>
            <ShieldCheck className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-[#0B1F3A]">Original &amp; Cited</h2>
            <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
              We do not copy proprietary courses, paid training manuals, or restricted coding books.
              Entries support source URLs, publishers, publication dates, and review schedules.
            </p>
          </Card>

          <Card>
            <Scale className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-[#0B1F3A]">Educational Scope</h2>
            <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
              Material is created solely for educational orientation and must never be interpreted as
              medical, legal, compliance, or payer-specific professional advice.
            </p>
          </Card>
        </div>

        <section className="mt-10 rounded-lg border border-[#E2E8F0] bg-white p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-semibold text-[#0B1F3A]">First Milestone Scope</h2>
          <p className="text-sm text-[#334155] leading-relaxed">
            This initial release establishes the application foundation: design system, modular
            component library, centralized routing, responsive page layouts, local sample search,
            and structured TypeScript content models ready for thousands of future records.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink to={ROUTES.explore} variant="primary" size="sm">
              Explore Curriculum Roadmap
            </ButtonLink>
            <ButtonLink to={ROUTES.library} variant="outline" size="sm">
              View Reference Library
            </ButtonLink>
          </div>
        </section>
      </PageContainer>
    </div>
  );
}
