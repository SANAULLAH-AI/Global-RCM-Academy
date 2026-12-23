import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PageContainer } from '../components/ui/PageContainer';
import { HELP_GUIDES } from '../data/support';
import { ROUTES } from '../routes/routes';

export function HelpPage() {
  return (
    <div className="py-10 lg:py-12">
      <PageContainer width="default">
        <Breadcrumbs items={[{ label: 'Home', to: ROUTES.home }, { label: 'Help Center' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0F766E]">Platform Orientation</p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
            Help Center
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
            Quick guidance for navigating courses, using global keyboard search, reviewing official
            citations, and understanding milestone limitations.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {HELP_GUIDES.map((guide) => (
            <Card key={guide.id} className="flex flex-col">
              <h2 className="text-lg font-semibold text-[#0B1F3A]">{guide.title}</h2>
              <p className="mt-2 flex-1 text-sm text-[#475569] leading-relaxed">{guide.summary}</p>
              <div className="mt-5 pt-4 border-t border-[#F1F5F9]">
                <Link
                  to={guide.to}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F766E] hover:underline"
                >
                  <span>{guide.actionLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          ))}
        </div>

        <Card tone="subtle" className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#0B1F3A]">Looking for a quick answer?</h2>
            <p className="mt-1 text-sm text-[#475569]">
              Browse frequently asked questions or reach out through the Contact page.
            </p>
          </div>
          <div className="flex gap-3">
            <ButtonLink to={ROUTES.faq} variant="outline" size="sm">
              View FAQ
            </ButtonLink>
            <ButtonLink to={ROUTES.contact} variant="primary" size="sm">
              Contact Support
            </ButtonLink>
          </div>
        </Card>
      </PageContainer>
    </div>
  );
}
