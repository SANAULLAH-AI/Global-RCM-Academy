import type { ReactNode } from 'react';

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Safely highlights matched query tokens inside plain text using React elements.
 * Never uses dangerouslySetInnerHTML.
 */
export function HighlightedText({ text, query }: { text: string; query: string }): ReactNode {
  const raw = query.trim().replace(/^["']|["']$/g, '');
  if (!raw || raw.length < 2) return text;

  const tokens = Array.from(
    new Set(
      raw
        .split(/\s+/)
        .map((t) => t.replace(/^["']|["']$/g, '').trim())
        .filter((t) => t.length >= 2)
    )
  ).sort((a, b) => b.length - a.length);

  if (tokens.length === 0) return text;

  const regex = new RegExp(`(${tokens.map(escapeRegex).join('|')})`, 'gi');
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, idx) =>
        tokens.some((t) => part.toLowerCase() === t.toLowerCase()) ? (
          <mark
            key={idx}
            className="rounded-[2px] bg-[#CCFBF1] px-0.5 text-[#0B1F3A] font-semibold"
          >
            {part}
          </mark>
        ) : (
          <span key={idx}>{part}</span>
        )
      )}
    </>
  );
}
