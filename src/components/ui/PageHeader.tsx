import { Search } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { buildSearchPath } from '../../routes/routes';
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';

interface PageHeaderProps {
  breadcrumbs?: BreadcrumbItem[];
  kicker?: string;
  title: string;
  description?: string;
  showSearchLink?: boolean;
  actions?: ReactNode;
}

export function PageHeader({
  breadcrumbs,
  kicker,
  title,
  description,
  showSearchLink = false,
  actions,
}: PageHeaderProps) {
  return (
    <div className="border-b border-[#E2E8F0] pb-6 mb-8">
      {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          {kicker && <p className="text-xs font-semibold text-[#0F766E] mb-1.5">{kicker}</p>}
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">{title}</h1>
          {description && (
            <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">{description}</p>
          )}
        </div>
        {(showSearchLink || actions) && (
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {showSearchLink && (
              <Link
                to={buildSearchPath('')}
                className="inline-flex h-10 items-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-3.5 text-xs font-medium text-[#334155] hover:border-[#0F766E] hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0"
              >
                <Search className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                <span>Search site</span>
              </Link>
            )}
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
