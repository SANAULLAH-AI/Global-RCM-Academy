import type { JurisdictionScope } from '../../types/models';

interface MetaRowProps {
  items: (string | undefined | null)[];
  className?: string;
}

/**
 * Zero-pill metadata display using clean unboxed text with typographic separators.
 */
export function MetaRow({ items, className = '' }: MetaRowProps) {
  const filtered = items.filter((item): item is string => Boolean(item && item.trim()));
  if (filtered.length === 0) return null;

  return (
    <div className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B] ${className}`}>
      {filtered.map((item, idx) => (
        <span key={`${item}-${idx}`} className="inline-flex items-center gap-2">
          {idx > 0 && <span aria-hidden="true" className="text-[#CBD5E1]">·</span>}
          <span>{item}</span>
        </span>
      ))}
    </div>
  );
}

interface JurisdictionLabelProps {
  scope: JurisdictionScope;
}

export function JurisdictionLabel({ scope }: JurisdictionLabelProps) {
  const colorClass =
    scope === 'United States'
      ? 'text-[#0B1F3A]'
      : scope === 'Comparative'
        ? 'text-[#0E7490]'
        : 'text-[#0F766E]';

  return (
    <span className={`text-xs font-medium tracking-tight ${colorClass}`}>
      {scope === 'United States' ? 'United States' : scope === 'Comparative' ? 'Comparative' : 'Global'}
    </span>
  );
}

export function StatusLabel({ status }: { status: 'sample' | 'planned' | 'draft' | 'published' }) {
  const map = {
    sample: { text: 'Sample Available', color: 'text-[#0F766E]' },
    published: { text: 'Published', color: 'text-[#0F766E]' },
    draft: { text: 'Draft', color: 'text-[#B45309]' },
    planned: { text: 'Planned Domain', color: 'text-[#64748B]' },
  };
  const info = map[status];
  return <span className={`text-xs font-medium ${info.color}`}>{info.text}</span>;
}
