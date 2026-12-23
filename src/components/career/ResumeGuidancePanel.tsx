import { CheckSquare, Download, FileText, Square } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import {
  INTERVIEW_PREPARATION_CHECKLIST,
  RESUME_GUIDE_TEMPLATES,
  RESUME_TIER_GUIDANCE,
} from '../../data/career';
import { useCareerStore } from '../../hooks/useCareerStore';

export function ResumeGuidancePanel() {
  const { state, saveResumeDraft, toggleInterviewChecklistItem } = useCareerStore();
  const [selectedId, setSelectedId] = useState<string>(RESUME_GUIDE_TEMPLATES[0].id);
  const [viewMode, setViewMode] = useState<'sample' | 'builder'>('builder');
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const template =
    RESUME_GUIDE_TEMPLATES.find((t) => t.id === selectedId) ?? RESUME_GUIDE_TEMPLATES[0];

  const existing = state.resumeDrafts[template.id] ?? {
    templateId: template.id,
    fullName: '',
    headline: '',
    contactLine: '',
    sectionValues: {},
    updatedAt: '',
  };

  const updateField = (field: 'fullName' | 'headline' | 'contactLine', value: string) => {
    saveResumeDraft({ ...existing, [field]: value, updatedAt: new Date().toISOString() });
    setSavedMsg('Saved locally in your browser.');
  };

  const updateSection = (heading: string, value: string) => {
    saveResumeDraft({
      ...existing,
      sectionValues: { ...existing.sectionValues, [heading]: value },
      updatedAt: new Date().toISOString(),
    });
    setSavedMsg('Saved locally in your browser.');
  };

  const handleDownloadTxt = () => {
    const lines = [
      existing.fullName || '[Your Real Full Name]',
      existing.headline || `[Target Role: ${template.title.replace(' Resume Structure', '')}]`,
      existing.contactLine || '[Email | Phone | City, Country]',
      '',
      ...template.sections.flatMap((sec) => [
        sec.heading.toUpperCase(),
        '-'.repeat(sec.heading.length),
        existing.sectionValues[sec.heading]?.trim() || `[Enter your genuine details here]`,
        '',
      ]),
      'Note: Created using Global RCM Academy educational resume builder. Verify all facts reflect your real history.',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${template.slug}-draft.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#E2E8F0] pb-4">
        <h2 className="text-xl font-semibold text-[#0B1F3A]">
          Resume &amp; Professional Portfolio Guidance
        </h2>
        <p className="mt-1 text-sm text-[#475569]">
          5 role-specific resume structures with fictional sample profiles and editable blank templates. This builder never invents your employment history, qualifications, certifications, or achievements.
        </p>
      </div>

      {/* Role Template Selector */}
      <div className="flex flex-wrap gap-2">
        {RESUME_GUIDE_TEMPLATES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setSelectedId(t.id);
              setSavedMsg(null);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${
              selectedId === t.id
                ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                : 'border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F1F5F9]'
            }`}
          >
            {t.title.replace(' Resume Structure', '')}
          </button>
        ))}
      </div>

      <Card padding="lg" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#0F766E]">{template.experienceTier}</p>
            <h3 className="text-xl font-semibold text-[#0B1F3A]">{template.title}</h3>
            <p className="mt-1 text-sm text-[#475569]">{template.summary}</p>
          </div>
          <div className="flex gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('builder')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${
                viewMode === 'builder'
                  ? 'border-[#0F766E] bg-[#0F766E] text-white'
                  : 'border-[#CBD5E1] bg-white text-[#334155]'
              }`}
            >
              Editable Template
            </button>
            <button
              type="button"
              onClick={() => setViewMode('sample')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${
                viewMode === 'sample'
                  ? 'border-[#0F766E] bg-[#0F766E] text-white'
                  : 'border-[#CBD5E1] bg-white text-[#334155]'
              }`}
            >
              Fictional Sample
            </button>
          </div>
        </div>

        {viewMode === 'sample' ? (
          <div className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-5 space-y-4">
            <div className="border-b border-[#E2E8F0] pb-3">
              <p className="text-xs font-medium text-[#92400E]">
                Illustrative Fictional Sample — Do Not Copy Unverified Claims
              </p>
              <h4 className="mt-1 text-lg font-bold text-[#0B1F3A]">
                {template.fictionalSampleProfile.displayName}
              </h4>
              <p className="text-sm text-[#0F766E]">{template.fictionalSampleProfile.headline}</p>
              <p className="text-xs text-[#64748B]">{template.fictionalSampleProfile.locationLabel}</p>
            </div>
            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wide text-[#0B1F3A]">Summary</h5>
              <p className="mt-1 text-sm text-[#334155] leading-relaxed">
                {template.fictionalSampleProfile.summary}
              </p>
            </div>
            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wide text-[#0B1F3A]">Skills</h5>
              <p className="mt-1 text-sm text-[#334155]">
                {template.fictionalSampleProfile.skills.join(' · ')}
              </p>
            </div>
            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wide text-[#0B1F3A]">
                Illustrative Experience / Training Bullets
              </h5>
              <ul className="mt-1.5 list-disc pl-5 text-sm text-[#334155] space-y-1">
                {template.fictionalSampleProfile.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
            <p className="text-xs text-[#64748B]">{template.fictionalSampleProfile.educationNote}</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">Your Full Name</label>
                <input
                  type="text"
                  value={existing.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="Enter your real name"
                  className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">Headline</label>
                <input
                  type="text"
                  value={existing.headline}
                  onChange={(e) => updateField('headline', e.target.value)}
                  placeholder="e.g., Healthcare Administration Graduate"
                  className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">Contact Line</label>
                <input
                  type="text"
                  value={existing.contactLine}
                  onChange={(e) => updateField('contactLine', e.target.value)}
                  placeholder="Email · Phone · City, Country"
                  className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
                />
              </div>
            </div>

            {template.sections.map((sec) => (
              <div key={sec.heading} className="space-y-1">
                <label className="block text-sm font-semibold text-[#0B1F3A]">{sec.heading}</label>
                <p className="text-xs text-[#64748B]">
                  {sec.purpose} {sec.guidance}
                </p>
                <textarea
                  rows={3}
                  value={existing.sectionValues[sec.heading] ?? ''}
                  onChange={(e) => updateSection(sec.heading, e.target.value)}
                  placeholder={sec.placeholder}
                  className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                />
              </div>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <p className="text-xs text-[#0F766E]">
                {savedMsg ?? 'Drafts auto-save privately in your browser only.'}
              </p>
              <Button variant="primary" size="sm" onClick={handleDownloadTxt}>
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Draft (.txt)</span>
              </Button>
            </div>
          </div>
        )}

        <div className="border-t border-[#E2E8F0] pt-4">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-[#0B1F3A] flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
            <span>Template Review Checklist</span>
          </h4>
          <ul className="mt-2 list-disc pl-5 text-sm text-[#475569] space-y-1">
            {template.reviewChecklist.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      </Card>

      {/* Tier & Portfolio Guidance */}
      <div className="grid gap-5 md:grid-cols-3">
        {RESUME_TIER_GUIDANCE.map((guide) => (
          <Card key={guide.tier} tone="subtle">
            <h3 className="text-base font-semibold text-[#0B1F3A]">{guide.tier}</h3>
            <ul className="mt-3 list-disc pl-4 space-y-1.5 text-sm text-[#334155]">
              {guide.points.map((p, idx) => (
                <li key={idx}>{p}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      {/* Interview Prep Checklist */}
      <Card padding="lg">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 className="text-lg font-semibold text-[#0B1F3A]">Interview Preparation Checklist</h3>
          <span className="text-xs font-semibold text-[#0F766E] tabular-nums">
            {state.interviewChecklistDone.length} / {INTERVIEW_PREPARATION_CHECKLIST.length} checked
          </span>
        </div>
        <div className="space-y-2">
          {INTERVIEW_PREPARATION_CHECKLIST.map((item) => {
            const done = state.interviewChecklistDone.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleInterviewChecklistItem(item)}
                className="w-full flex items-start gap-2.5 rounded-md border border-[#E2E8F0] px-3 py-2.5 text-left text-sm hover:bg-[#F8FAFC] cursor-pointer"
              >
                {done ? (
                  <CheckSquare className="h-4 w-4 shrink-0 mt-0.5 text-[#0F766E]" aria-hidden="true" />
                ) : (
                  <Square className="h-4 w-4 shrink-0 mt-0.5 text-[#94A3B8]" aria-hidden="true" />
                )}
                <span className={done ? 'text-[#64748B] line-through' : 'text-[#334155]'}>
                  {item}
                </span>
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
