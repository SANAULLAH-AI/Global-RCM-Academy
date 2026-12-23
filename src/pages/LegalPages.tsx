import { ShieldAlert } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PageContainer } from '../components/ui/PageContainer';
import { PageHeader } from '../components/ui/PageHeader';
import { ROUTES } from '../routes/routes';

const LEGAL_DOCS: Record<string, { title: string; summary: string; paragraphs: string[] }> = {
  privacy: {
    title: 'Privacy Policy (Foundation Draft)',
    summary: 'How Global RCM Academy handles local preferences and future account data.',
    paragraphs: [
      'In this demonstration milestone, no backend database or third-party analytics tracking is enabled. Learning progress, bookmarks, notes, and accessibility preferences are stored strictly inside your browser’s localStorage.',
      'Users must never submit real patient records, medical charts, or Protected Health Information (PHI) into forms, notes, or AI prototype chats.',
      'Production releases will publish a finalized privacy policy aligned with GDPR, applicable national health privacy statutes, and institutional governance.',
    ],
  },
  terms: {
    title: 'Terms of Use (Foundation Draft)',
    summary: 'Usage expectations for educational preview resources and architecture.',
    paragraphs: [
      'All content displayed in this milestone serves as original educational demonstration material and platform scaffolding.',
      'Users may not scrape, misrepresent, or rely on demonstration records as official payer rules, legal guidance, or active coding specifications.',
    ],
  },
  disclaimer: {
    title: 'Educational & Regulatory Disclaimer',
    summary: 'Important boundary distinguishing education from professional advice.',
    paragraphs: [
      'Global RCM Academy provides educational orientation only. Nothing on this website constitutes medical advice, legal counsel, billing authorization, coding certification guarantees, or payer-specific contract interpretation.',
      'US-specific healthcare regulations (such as Medicare, Medicaid, CMS-1500, UB-04, HIPAA, NPI, and ICD-10-CM) are explicitly labeled separately from global concepts so international learners do not confuse jurisdictions.',
    ],
  },
  accessibility: {
    title: 'Accessibility Statement',
    summary: 'Our commitment to readable, keyboard-friendly, inclusive education.',
    paragraphs: [
      'Global RCM Academy aims to meet WCAG AA contrast targets, semantic landmark structure, keyboard-accessible menus, visible focus indicators, skip-to-content navigation, and reduced-motion preferences.',
      'Use the persistent Accessibility Controls in the footer (Larger Text, High Contrast, Reduce Motion) to adjust reading comfort across all views.',
    ],
  },
};

export function LegalPage() {
  const { doc = 'disclaimer' } = useParams();
  const entry = LEGAL_DOCS[doc] ?? LEGAL_DOCS.disclaimer;

  return (
    <div className="py-10 lg:py-12">
      <PageContainer width="narrow">
        <PageHeader
          breadcrumbs={[
            { label: 'Home', to: ROUTES.home },
            { label: 'Legal' },
            { label: entry.title },
          ]}
          kicker="Policy & Governance"
          title={entry.title}
          description={entry.summary}
        />

        <Card padding="lg" className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
          {entry.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </Card>
      </PageContainer>
    </div>
  );
}

export function AccessDeniedPage() {
  return (
    <PageContainer width="narrow" className="py-20">
      <Card padding="lg" className="text-center">
        <ShieldAlert className="mx-auto h-8 w-8 text-[#B45309]" aria-hidden="true" />
        <p className="mt-3 font-mono text-xs font-medium text-[#B45309]">403</p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0B1F3A]">Access Denied</h1>
        <p className="mx-auto mt-2.5 max-w-md text-sm text-[#475569] leading-relaxed">
          Your current role does not have permission to view this section. Administrative controls
          are strictly separated from public and learner workspaces.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink to={ROUTES.home} variant="primary">
            Return Home
          </ButtonLink>
          <ButtonLink to={ROUTES.learnerDashboard} variant="outline">
            Learner Workspace
          </ButtonLink>
        </div>
      </Card>
    </PageContainer>
  );
}
