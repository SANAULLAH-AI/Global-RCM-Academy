import { ArrowLeft, CheckCircle2, ExternalLink } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MetaRow } from '../components/ui/MetaText';
import { PageContainer } from '../components/ui/PageContainer';
import { EmptyState } from '../components/ui/States';
import { getResourceById } from '../data/library';
import { ROUTES } from '../routes/routes';

export function ResourceDetailPage() {
  const { resourceId } = useParams();
  const resource = resourceId ? getResourceById(resourceId) : undefined;

  if (!resource) {
    return (
      <PageContainer className="py-16">
        <EmptyState
          title="Reference not found"
          description="This library reference could not be located in the current sample index."
          action={
            <ButtonLink to={ROUTES.library} variant="primary">
              Back to Knowledge Library
            </ButtonLink>
          }
        />
      </PageContainer>
    );
  }

  return (
    <div className="py-10 lg:py-12">
      <PageContainer width="narrow">
        <Breadcrumbs
          items={[
            { label: 'Home', to: ROUTES.home },
            { label: 'Knowledge Library', to: ROUTES.library },
            { label: resource.title },
          ]}
        />

        <Card padding="lg">
          <MetaRow
            items={[resource.category, resource.documentType, resource.jurisdiction]}
            className="mb-3"
          />
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
            {resource.title}
          </h1>
          <p className="mt-1.5 text-sm font-medium text-[#64748B]">Maintained by {resource.publisher}</p>

          <p className="mt-6 text-base text-[#334155] leading-relaxed">{resource.summary}</p>

          <section className="mt-8 border-t border-[#E2E8F0] pt-6">
            <h2 className="text-base font-semibold text-[#0B1F3A]">Key orientation notes</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#334155]">
              {resource.keyTakeaways.map((note, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8 grid gap-4 sm:grid-cols-3 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-xs">
            <div>
              <p className="text-[#64748B]">Jurisdiction scope</p>
              <p className="mt-1 font-semibold text-[#0B1F3A]">{resource.jurisdiction}</p>
            </div>
            <div>
              <p className="text-[#64748B]">Published date</p>
              <p className="mt-1 font-mono tabular-nums font-medium text-[#0B1F3A]">
                {resource.publishedDate}
              </p>
            </div>
            <div>
              <p className="text-[#64748B]">Last reviewed</p>
              <p className="mt-1 font-mono tabular-nums font-medium text-[#0B1F3A]">
                {resource.lastReviewedDate}
              </p>
            </div>
          </section>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6">
            <ButtonLink to={ROUTES.library} variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All References</span>
            </ButtonLink>
            <a
              href={resource.officialUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#0B1F3A] px-4 py-2 text-sm font-medium text-white hover:bg-[#132D52] transition-colors"
            >
              <span>Open Official Source</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Card>
      </PageContainer>
    </div>
  );
}
