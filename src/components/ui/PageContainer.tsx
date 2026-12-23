import type { ReactNode } from 'react';

interface PageContainerProps {
  children: ReactNode;
  width?: 'default' | 'narrow' | 'wide';
  className?: string;
}

const WIDTH_CLASSES = {
  narrow: 'max-w-4xl',
  default: 'max-w-7xl',
  wide: 'max-w-[1440px]',
};

export function PageContainer({ children, width = 'default', className = '' }: PageContainerProps) {
  return (
    <div className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${WIDTH_CLASSES[width]} ${className}`}>
      {children}
    </div>
  );
}

interface SectionHeaderProps {
  kicker?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({ kicker, title, description, action, className = '' }: SectionHeaderProps) {
  return (
    <div className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${className}`}>
      <div className="max-w-2xl">
        {kicker && <p className="text-xs font-semibold tracking-wide text-[#0F766E] mb-2">{kicker}</p>}
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B1F3A]">{title}</h2>
        {description && <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
