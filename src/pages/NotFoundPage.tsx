import { ButtonLink } from '../components/ui/Button';
import { PageContainer } from '../components/ui/PageContainer';
import { ROUTES } from '../routes/routes';

export function NotFoundPage() {
  return (
    <PageContainer width="narrow" className="py-24 text-center">
      <p className="font-mono text-xs font-medium text-[#0F766E]">404</p>
      <h1 className="mt-2 text-3xl font-bold text-[#0B1F3A]">Page not found</h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-[#475569] leading-relaxed">
        The address you entered does not match any active route in Global RCM Academy.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <ButtonLink to={ROUTES.home} variant="primary">
          Return Home
        </ButtonLink>
        <ButtonLink to={ROUTES.explore} variant="outline">
          Explore Learning
        </ButtonLink>
      </div>
    </PageContainer>
  );
}
