import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  interactive?: boolean;
  tone?: 'default' | 'subtle' | 'navy';
}

const PADDING_CLASSES = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

const TONE_CLASSES = {
  default: 'bg-white border border-[#E2E8F0]',
  subtle: 'bg-[#F8FAFC] border border-[#E2E8F0]',
  navy: 'bg-[#0B1F3A] text-white border border-[#132D52]',
};

/**
 * Single-elevation flat surface container using hairline borders.
 */
export function Card({
  children,
  padding = 'md',
  interactive = false,
  tone = 'default',
  className = '',
  ...rest
}: CardProps) {
  const hoverClasses = interactive
    ? 'transition-colors duration-150 hover:border-[#94A3B8] hover:bg-white'
    : '';
  return (
    <div
      className={`rounded-lg ${TONE_CLASSES[tone]} ${PADDING_CLASSES[padding]} ${hoverClasses} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
