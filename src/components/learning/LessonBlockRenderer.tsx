import { ArrowRight } from 'lucide-react';
import { ROUTES } from '../../routes/routes';
import type { LessonContentBlock } from '../../types/models';
import { ButtonLink } from '../ui/Button';
import { DataTable } from '../ui/DataTable';

export function LessonBlockRenderer({ block }: { block: LessonContentBlock }) {
  switch (block.type) {
    case 'one-line-definition':
      return (
        <section className="rounded-lg border border-[#E2E8F0] bg-[#F3F6FA] p-6">
          <p className="text-xs font-semibold text-[#0F766E] mb-2">Key Definition</p>
          <p className="text-base sm:text-lg text-[#0B1F3A] leading-relaxed">
            <strong className="font-semibold">{block.term}:</strong> {block.text}
          </p>
        </section>
      );

    case 'short-explanation':
      return (
        <section className="space-y-3">
          <h3 className="text-xl font-semibold tracking-tight text-[#0B1F3A]">{block.heading}</h3>
          {block.paragraphs.map((p, idx) => (
            <p key={idx} className="text-[15px] text-[#334155] leading-relaxed max-w-[70ch]">
              {p}
            </p>
          ))}
        </section>
      );

    case 'detailed-theory':
      return (
        <section className="space-y-5">
          <h3 className="text-xl font-semibold tracking-tight text-[#0B1F3A]">{block.heading}</h3>
          <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            {block.sections.map((sec, idx) => (
              <div key={idx} className="py-4">
                <h4 className="text-sm font-semibold text-[#0B1F3A]">{sec.subheading}</h4>
                <p className="mt-1.5 text-[15px] text-[#334155] leading-relaxed max-w-[70ch]">{sec.body}</p>
              </div>
            ))}
          </div>
        </section>
      );

    case 'comparison-table':
      return (
        <section className="space-y-3">
          <h3 className="text-xl font-semibold tracking-tight text-[#0B1F3A]">{block.heading}</h3>
          <DataTable
            caption={block.caption}
            columns={block.columns.map((col, idx) => ({
              key: `col-${idx}`,
              header: col,
              render: (row: string[]) => (
                <span className={idx === 0 ? 'font-medium text-[#0B1F3A]' : ''}>{row[idx]}</span>
              ),
            }))}
            rows={block.rows}
            rowKey={(row) => row.join('|')}
          />
        </section>
      );

    case 'workflow':
      return (
        <section className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight text-[#0B1F3A]">{block.heading}</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {block.steps.map((s) => (
              <div key={s.step} className="rounded-lg border border-[#E2E8F0] bg-white p-5">
                <p className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">{s.step}</p>
                <h4 className="mt-2 text-sm font-semibold text-[#0B1F3A]">{s.title}</h4>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </section>
      );

    case 'example':
      return (
        <section className="rounded-lg border border-[#E2E8F0] bg-white p-6 space-y-3">
          <p className="text-xs font-semibold text-[#0F766E]">Illustrative Example</p>
          <h3 className="text-lg font-semibold text-[#0B1F3A]">{block.heading}</h3>
          <p className="text-sm font-medium text-[#334155]">{block.scenario}</p>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-[#475569] leading-relaxed">
            {block.walkthrough.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>
      );

    case 'practical-exercise':
      return (
        <section className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-6 space-y-3">
          <p className="text-xs font-semibold text-[#0B1F3A]">Practical Reflection</p>
          <h3 className="text-lg font-semibold text-[#0B1F3A]">{block.heading}</h3>
          <p className="text-sm text-[#334155] leading-relaxed">{block.prompt}</p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#475569]">
            {block.checklist.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>
      );

    case 'assessment-link':
      return (
        <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-lg border border-[#E2E8F0] bg-white p-6">
          <div>
            <p className="text-xs font-semibold text-[#0F766E]">
              {block.format === 'quiz' ? 'Knowledge Check' : 'Applied Case Study'}
            </p>
            <h3 className="mt-1 text-base font-semibold text-[#0B1F3A]">{block.heading}</h3>
            <p className="mt-1 text-sm text-[#475569]">{block.description}</p>
          </div>
          <ButtonLink to={`${ROUTES.practice}?tab=${block.format === 'quiz' ? 'quizzes' : 'cases'}`} variant="outline">
            <span>{block.format === 'quiz' ? 'Open Practice Quiz' : 'View Case Study'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </section>
      );
  }
}
