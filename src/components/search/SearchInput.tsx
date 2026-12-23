import { Search, X } from 'lucide-react';
import type { InputHTMLAttributes } from 'react';

interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'size'> {
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
  size?: 'md' | 'lg';
}

export function SearchInput({
  value,
  onChange,
  onClear,
  size = 'md',
  className = '',
  placeholder = 'Search courses, terms, or domains...',
  ...rest
}: SearchInputProps) {
  const heightClass = size === 'lg' ? 'h-12 text-base pl-11 pr-10' : 'h-10 text-sm pl-10 pr-9';
  const iconClass = size === 'lg' ? 'left-3.5 h-5 w-5' : 'left-3 h-4 w-4';

  return (
    <div className={`relative w-full ${className}`}>
      <Search
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#64748B] ${iconClass}`}
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full rounded-md border border-[#CBD5E1] bg-white text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/15 transition-colors ${heightClass}`}
        {...rest}
      />
      {value && (
        <button
          type="button"
          onClick={() => (onClear ? onClear() : onChange(''))}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#0B1F3A] rounded cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
