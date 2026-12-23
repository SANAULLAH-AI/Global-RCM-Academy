import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export interface AccordionEntry {
  id: string;
  title: string;
  meta?: string;
  content: string;
}

export function Accordion({ items }: { items: AccordionEntry[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#E2E8F0] rounded-lg border border-[#E2E8F0] bg-white">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
            >
              <div>
                <p className="text-sm sm:text-base font-medium text-[#0B1F3A]">{item.title}</p>
                {item.meta && <p className="mt-0.5 text-xs text-[#64748B]">{item.meta}</p>}
              </div>
              <ChevronDown
                className={`h-4 w-4 text-[#64748B] shrink-0 transition-transform duration-150 ${
                  isOpen ? 'rotate-180 text-[#0F766E]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 text-sm text-[#334155] leading-relaxed border-t border-[#F1F5F9] pt-3">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
