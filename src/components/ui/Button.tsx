import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'teal';
type ButtonSize = 'sm' | 'md' | 'lg';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#0B1F3A] text-white hover:bg-[#132D52] border border-transparent shadow-xs',
  teal:
    'bg-[#0F766E] text-white hover:bg-[#115E59] border border-transparent shadow-xs',
  secondary:
    'bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0] border border-transparent',
  outline:
    'bg-white text-[#0B1F3A] border border-[#CBD5E1] hover:bg-[#F8FAFC] hover:border-[#94A3B8]',
  ghost:
    'bg-transparent text-[#334155] hover:bg-[#F1F5F9] hover:text-[#0B1F3A] border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-1.5 text-xs gap-1.5 min-h-[34px]',
  md: 'px-4 py-2 text-sm gap-2 min-h-[40px]',
  lg: 'px-6 py-2.5 text-sm gap-2 min-h-[44px]',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...rest
}: SharedProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: SharedProps & LinkProps) {
  return (
    <Link
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}
