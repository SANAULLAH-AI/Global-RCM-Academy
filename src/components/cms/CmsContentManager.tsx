import { Eye, History, Plus, RotateCcw, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useCmsStore } from '../../hooks/useCmsStore';
import { validateSingleCmsRecord } from '../../utils/cmsValidation';
import { canTransitionStage, WORKFLOW_ALLOWED_TRANSITIONS } from '../../utils/cmsWorkflow';
import {
  CMS_CONTENT_TYPE_LABELS,
  CMS_JURISDICTION_OPTIONS,
  hasCmsPermission,
  WORKFLOW_STAGE_LABELS,
  type CmsContentType,
  type CmsGovernanceRecord,
  type CmsJurisdictionScope,
  type CmsWorkflowStage,
  type ContentSensitivity,
} from '../../types/cms';
import { SearchInput } from '../search/SearchInput';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { WorkflowStageBadge } from './CmsStatusBadge';

const ALL_CONTENT_TYPES = Object.keys(CMS_CONTENT_TYPE_LABELS) as CmsContentType[];
const ALL_STAGES = Object.keys(WORKFLOW_STAGE_LABELS) as CmsWorkflowStage[];

export function CmsContentManager() {
  const {
    state,
    createRecord,
    updateRecord,
    transitionRecordStage,
    restoreRecordVersion,
  } = useCmsStore();

  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | CmsContentType>('all');
  const [stageFilter, setStageFilter] = useState<'all' | CmsWorkflowStage>('all');
  const [jurFilter, setJurFilter] = useState<'all' | CmsJurisdictionScope>('all');
  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailTab, setDetailTab] = useState<'workflow' | 'edit' | 'preview' | 'versions'>('workflow');
  const [comment, setComment] = useState('');
  const [editSummary, setEditSummary] = useState('');

  // Draft creation form state
  const [newTitle, setNewTitle] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [newType, setNewType] = useState<CmsContentType>('lesson');
  const [newJur, setNewJur] = useState<CmsJurisdictionScope>('United States');
  const [newSensitivity, setNewSensitivity] = useState<ContentSensitivity>('standard');
  const [newSummary, setNewSummary] = useState('');
  const [newBody, setNewBody] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.records.filter((r) => {
      if (typeFilter !== 'all' && r.contentType !== typeFilter) return false;
      if (stageFilter !== 'all' && r.stage !== stageFilter) return false;
      if (jurFilter !== 'all' && r.jurisdiction !== jurFilter) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q) ||
        r.slug.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q)
      );
    });
  }, [state.records, query, typeFilter, stageFilter, jurFilter]);

  const pageSize = 15;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const selected: CmsGovernanceRecord | null = selectedId
    ? state.records.find((r) => r.id === selectedId) ?? null
    : null;

  const selectedValidation = useMemo(() => {
    if (!selected) return [];
    return validateSingleCmsRecord(selected, state.records, state.sources);
  }, [selected, state.records, state.sources]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const res = createRecord({
      contentType: newType,
      title: newTitle,
      slug: newSlug,
      summary: newSummary,
      body: newBody,
      jurisdiction: newJur,
      sensitivity: newSensitivity,
      sourceIds: [],
      includeInAiTutor: false, // Drafts default to excluded from AI Tutor until approved/published
    });
    setNotice({ ok: res.ok, text: res.message });
    if (res.ok) {
      setNewTitle('');
      setNewSlug('');
      setNewSummary('');
      setNewBody('');
      setShowCreate(false);
    }
  };

  return (
    <div className="space-y-5">
      {notice && (
        <div
          className={`flex items-center justify-between gap-3 rounded-md border px-4 py-2.5 text-xs ${
            notice.ok
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-rose-200 bg-rose-50 text-rose-900'
          }`}
        >
          <span>{notice.text}</span>
          <button type="button" onClick={() => setNotice(null)} className="font-semibold underline cursor-pointer">
            Dismiss
          </button>
        </div>
      )}

      {/* Toolbar */}
      <Card className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="w-full max-w-sm">
            <SearchInput
              value={query}
              onChange={(val) => {
                setQuery(val);
                setPage(1);
              }}
              placeholder="Search title, ID, slug, or summary…"
            />
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowCreate((p) => !p)}
            disabled={!hasCmsPermission(state.activeStaffRole, 'content:create')}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{showCreate ? 'Close Form' : 'New Draft Record'}</span>
          </Button>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <select
            aria-label="Filter by content type"
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value as 'all' | CmsContentType);
              setPage(1);
            }}
            className="rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs"
          >
            <option value="all">All Content Types ({state.records.length})</option>
            {ALL_CONTENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {CMS_CONTENT_TYPE_LABELS[t]}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter by workflow stage"
            value={stageFilter}
            onChange={(e) => {
              setStageFilter(e.target.value as 'all' | CmsWorkflowStage);
              setPage(1);
            }}
            className="rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs"
          >
            <option value="all">All Lifecycle Stages</option>
            {ALL_STAGES.map((s) => (
              <option key={s} value={s}>
                {WORKFLOW_STAGE_LABELS[s]}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter by jurisdiction"
            value={jurFilter}
            onChange={(e) => {
              setJurFilter(e.target.value as 'all' | CmsJurisdictionScope);
              setPage(1);
            }}
            className="rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs"
          >
            <option value="all">All Jurisdictions</option>
            {CMS_JURISDICTION_OPTIONS.map((j) => (
              <option key={j} value={j}>
                {j}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Create Draft Form */}
      {showCreate && (
        <Card padding="lg">
          <h3 className="text-sm font-semibold text-[#0B1F3A] mb-3">Create New Draft Content Record</h3>
          <form onSubmit={handleCreate} className="grid gap-3 md:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">Title *</label>
              <input
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm"
                placeholder="e.g., Medicare Timely Filing Overview"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">URL Slug</label>
              <input
                value={newSlug}
                onChange={(e) => setNewSlug(e.target.value)}
                className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm"
                placeholder="medicare-timely-filing-overview"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">Content Type</label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as CmsContentType)}
                className="w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
              >
                {ALL_CONTENT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {CMS_CONTENT_TYPE_LABELS[t]}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">Jurisdiction</label>
                <select
                  value={newJur}
                  onChange={(e) => setNewJur(e.target.value as CmsJurisdictionScope)}
                  className="w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
                >
                  {CMS_JURISDICTION_OPTIONS.map((j) => (
                    <option key={j} value={j}>
                      {j}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">Sensitivity</label>
                <select
                  value={newSensitivity}
                  onChange={(e) => setNewSensitivity(e.target.value as ContentSensitivity)}
                  className="w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
                >
                  <option value="standard">Standard</option>
                  <option value="time-sensitive">Time-Sensitive</option>
                  <option value="regulatory">Regulatory</option>
                  <option value="payer-specific">Payer-Specific</option>
                </select>
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-[#334155] mb-1">Summary *</label>
              <input
                required
                value={newSummary}
                onChange={(e) => setNewSummary(e.target.value)}
                className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm"
                placeholder="Brief educational summary (no fabricated code descriptions or rates)"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-[#334155] mb-1">Draft Body / Notes</label>
              <textarea
                rows={3}
                value={newBody}
                onChange={(e) => setNewBody(e.target.value)}
                className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm"
                placeholder="Author draft content..."
              />
            </div>
            <div className="md:col-span-2 flex justify-end gap-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setShowCreate(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Save Draft (v0.1)
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Selected Record Inspector Panel */}
      {selected && (
        <Card padding="lg" className="border-2 border-[#0F766E]/30 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <WorkflowStageBadge stage={selected.stage} />
                <span className="font-mono text-[11px] text-[#64748B]">
                  {selected.id} · v{selected.version}
                </span>
                <span className="rounded bg-[#F1F5F9] px-2 py-0.5 text-[10px] font-medium text-[#334155]">
                  {CMS_CONTENT_TYPE_LABELS[selected.contentType]}
                </span>
              </div>
              <h3 className="mt-1.5 text-base font-bold text-[#0B1F3A]">{selected.title}</h3>
              <p className="text-xs text-[#64748B]">
                Author: {selected.author} · Jurisdiction: {selected.jurisdiction} · Next Review: {selected.nextReviewDate}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="Close inspector"
              className="rounded-md p-1.5 text-[#64748B] hover:bg-[#F1F5F9] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 border-b border-[#E2E8F0] pb-2">
            {(['workflow', 'edit', 'preview', 'versions'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setDetailTab(tab)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                  detailTab === tab
                    ? 'bg-[#0B1F3A] text-white'
                    : 'bg-[#F1F5F9] text-[#334155] hover:bg-[#E2E8F0]'
                }`}
              >
                {tab === 'versions' ? `Versions (${selected.versions.length})` : tab}
              </button>
            ))}
          </div>

          {detailTab === 'workflow' && (
            <div className="space-y-4">
              {selectedValidation.length > 0 && (
                <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 space-y-1">
                  <p className="font-semibold">Pre-Publish Validation Checks ({selectedValidation.length})</p>
                  {selectedValidation.map((v) => (
                    <p key={v.id}>
                      <strong>[{v.severity.toUpperCase()}]</strong> {v.message} — <em>{v.fixAction}</em>
                    </p>
                  ))}
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">
                  Reviewer Comment / Change Rationale
                </label>
                <input
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Optional note logged into permanent approval history..."
                  className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-xs"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {WORKFLOW_ALLOWED_TRANSITIONS[selected.stage].map((nextStage) => {
                  const gate = canTransitionStage(selected.stage, nextStage, state.activeStaffRole);
                  return (
                    <Button
                      key={nextStage}
                      size="sm"
                      variant={nextStage === 'published' ? 'primary' : 'outline'}
                      disabled={!gate.allowed}
                      title={gate.reason}
                      onClick={() => {
                        const res = transitionRecordStage(selected.id, nextStage, comment);
                        setNotice({ ok: res.ok, text: res.message });
                        if (res.ok) setComment('');
                      }}
                    >
                      Move → {WORKFLOW_STAGE_LABELS[nextStage]}
                    </Button>
                  );
                })}
              </div>
              <p className="text-[11px] text-[#64748B]">
                Lifecycle enforced: Draft → Editorial Review → Technical Verification → Approved → Published.
                Buttons are disabled when your active staff role lacks the required permission.
              </p>

              <div>
                <h4 className="text-xs font-semibold text-[#0B1F3A] mb-2">
                  Approval &amp; Audit History ({selected.approvalHistory.length})
                </h4>
                {selected.approvalHistory.length === 0 ? (
                  <p className="text-xs text-[#64748B]">No transitions logged yet.</p>
                ) : (
                  <div className="divide-y divide-[#E2E8F0] text-xs max-h-48 overflow-y-auto">
                    {selected.approvalHistory.map((h) => (
                      <div key={h.id} className="py-1.5">
                        <span className="font-medium text-[#0B1F3A]">{h.actorName}</span>{' '}
                        <span className="text-[#64748B]">({h.actorRole})</span>: {h.fromStage} →{' '}
                        <strong>{h.toStage}</strong> — {h.comment}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {detailTab === 'edit' && (
            <div className="space-y-3 text-xs">
              <div className="grid gap-3 md:grid-cols-2">
                <div>
                  <label className="block font-medium text-[#334155] mb-1">Title</label>
                  <input
                    id="cms-edit-title"
                    defaultValue={selected.title}
                    key={`${selected.id}-${selected.version}-t`}
                    className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-medium text-[#334155] mb-1">Jurisdiction</label>
                  <select
                    id="cms-edit-jur"
                    defaultValue={selected.jurisdiction}
                    key={`${selected.id}-${selected.version}-j`}
                    className="w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs"
                  >
                    {CMS_JURISDICTION_OPTIONS.map((j) => (
                      <option key={j} value={j}>
                        {j}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-[#334155] mb-1">Next Review Date</label>
                  <input
                    id="cms-edit-review"
                    type="date"
                    defaultValue={selected.nextReviewDate}
                    key={`${selected.id}-${selected.version}-r`}
                    className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-xs"
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      id="cms-edit-ai"
                      type="checkbox"
                      defaultChecked={selected.includeInAiTutor}
                      key={`${selected.id}-${selected.version}-a`}
                    />
                    <span>Eligible for AI Tutor retrieval (when Published)</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="block font-medium text-[#334155] mb-1">Summary</label>
                <textarea
                  id="cms-edit-summary"
                  rows={2}
                  defaultValue={selected.summary}
                  key={`${selected.id}-${selected.version}-s`}
                  className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block font-medium text-[#334155] mb-1">Change Summary *</label>
                <input
                  value={editSummary}
                  onChange={(e) => setEditSummary(e.target.value)}
                  placeholder="Describe what changed for version history..."
                  className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-xs"
                />
              </div>
              <Button
                variant="primary"
                size="sm"
                disabled={!hasCmsPermission(state.activeStaffRole, 'content:edit')}
                onClick={() => {
                  const titleEl = document.getElementById('cms-edit-title') as HTMLInputElement;
                  const jurEl = document.getElementById('cms-edit-jur') as HTMLSelectElement;
                  const revEl = document.getElementById('cms-edit-review') as HTMLInputElement;
                  const aiEl = document.getElementById('cms-edit-ai') as HTMLInputElement;
                  const sumEl = document.getElementById('cms-edit-summary') as HTMLTextAreaElement;
                  const res = updateRecord(
                    selected.id,
                    {
                      title: titleEl.value,
                      jurisdiction: jurEl.value as CmsJurisdictionScope,
                      nextReviewDate: revEl.value,
                      includeInAiTutor: aiEl.checked,
                      summary: sumEl.value,
                    },
                    editSummary || 'Updated metadata in Admin CMS.'
                  );
                  setNotice({ ok: res.ok, text: res.message });
                  if (res.ok) setEditSummary('');
                }}
              >
                Save New Version Snapshot
              </Button>
            </div>
          )}

          {detailTab === 'preview' && (
            <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-2 text-sm">
              <p className="text-[11px] font-mono text-[#0F766E]">
                PREVIEW · {selected.jurisdiction} · v{selected.version}
              </p>
              <h4 className="font-bold text-[#0B1F3A]">{selected.title}</h4>
              <p className="text-[#334155] leading-relaxed">{selected.body}</p>
              <p className="text-xs text-[#64748B]">
                Linked sources: {selected.sourceIds.length > 0 ? selected.sourceIds.join(', ') : 'None assigned'} ·
                Last verified: {selected.lastVerifiedAt ?? 'Not yet verified'}
              </p>
            </div>
          )}

          {detailTab === 'versions' && (
            <div className="divide-y divide-[#E2E8F0] text-xs">
              {selected.versions.map((v) => (
                <div key={`${v.version}-${v.savedAt}`} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">
                      v{v.version} — {v.changeSummary}
                    </p>
                    <p className="text-[11px] text-[#64748B]">
                      {v.editorName} ({v.editorRole}) · {v.stage} · {v.savedAt.slice(0, 10)}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={!hasCmsPermission(state.activeStaffRole, 'version:restore')}
                    onClick={() => {
                      const res = restoreRecordVersion(selected.id, v.version);
                      setNotice({ ok: res.ok, text: res.message });
                    }}
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Restore</span>
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* Unified Content Table */}
      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]">
              <tr>
                <th className="px-4 py-3 font-semibold">Record</th>
                <th className="px-3 py-3 font-semibold">Type</th>
                <th className="px-3 py-3 font-semibold">Stage</th>
                <th className="px-3 py-3 font-semibold">Jurisdiction</th>
                <th className="px-3 py-3 font-semibold">Ver / Review</th>
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {pageRows.map((r) => (
                <tr key={r.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-4 py-3 max-w-xs">
                    <p className="font-medium text-[#0B1F3A] truncate">{r.title}</p>
                    <p className="font-mono text-[10px] text-[#64748B] truncate">{r.id}</p>
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap text-[#475569]">
                    {CMS_CONTENT_TYPE_LABELS[r.contentType]}
                  </td>
                  <td className="px-3 py-3">
                    <WorkflowStageBadge stage={r.stage} />
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap text-[#475569]">{r.jurisdiction}</td>
                  <td className="px-3 py-3 whitespace-nowrap font-mono text-[11px] text-[#475569]">
                    v{r.version} · {r.nextReviewDate}
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <div className="inline-flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedId(r.id);
                          setDetailTab('workflow');
                        }}
                        className="rounded border border-[#CBD5E1] bg-white px-2 py-1 text-[11px] font-medium text-[#0B1F3A] hover:bg-[#F1F5F9] cursor-pointer"
                      >
                        Manage
                      </button>
                      <button
                        type="button"
                        aria-label={`Preview ${r.title}`}
                        onClick={() => {
                          setSelectedId(r.id);
                          setDetailTab('preview');
                        }}
                        className="rounded border border-[#CBD5E1] bg-white p-1 text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Versions for ${r.title}`}
                        onClick={() => {
                          setSelectedId(r.id);
                          setDetailTab('versions');
                        }}
                        className="rounded border border-[#CBD5E1] bg-white p-1 text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
                      >
                        <History className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-[#E2E8F0] px-4 py-3 text-xs text-[#64748B]">
          <span>
            Showing {(safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, filtered.length)} of{' '}
            {filtered.length} records
          </span>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" disabled={safePage <= 1} onClick={() => setPage((p) => p - 1)}>
              Prev
            </Button>
            <span className="font-mono">
              {safePage}/{totalPages}
            </span>
            <Button
              size="sm"
              variant="outline"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
