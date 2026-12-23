import { AlertCircle, SearchX } from 'lucide-react';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-white px-6 py-12 text-center">
      <SearchX className="mx-auto h-6 w-6 text-[#94A3B8]" aria-hidden="true" />
      <h3 className="mt-3 text-base font-semibold text-[#0B1F3A]">{title}</h3>
      <p className="mx-auto mt-1.5 max-w-md text-sm text-[#64748B] leading-relaxed">{description}</p>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

export function LoadingSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="space-y-3" role="status" aria-label="Loading content">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="h-12 w-full rounded-md bg-[#E2E8F0]/70 animate-pulse"
        />
      ))}
    </div>
  );
}

export function ErrorNotice({ title, message }: { title: string; message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-lg border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#991B1B]"
    >
      <AlertCircle className="h-5 w-5 shrink-0 text-[#DC2626] mt-0.5" aria-hidden="true" />
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-1 text-[#7F1D1D]">{message}</p>
      </div>
    </div>
  );
}
