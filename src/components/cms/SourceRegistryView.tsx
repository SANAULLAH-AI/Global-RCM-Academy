import { ExternalLink, Globe, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useCmsStore } from '../../hooks/useCmsStore';
import {
  CMS_JURISDICTION_OPTIONS,
  hasCmsPermission,
  SOURCE_CATEGORY_LABELS,
  SOURCE_RELIABILITY_LABELS,
  SOURCE_VERIFICATION_LABELS,
  type CmsJurisdictionScope,
  type SourceRegistryCategory,
  type SourceRegistryRecord,
  type SourceReliabilityTier,
  type SourceVerificationStatus,
} from '../../types/cms';
import { SearchInput } from '../search/SearchInput';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { SourceReliabilityBadge, SourceStatusBadge } from './CmsStatusBadge';

const ALL_CATEGORIES = Object.keys(SOURCE_CATEGORY_LABELS) as SourceRegistryCategory[];
const ALL_TIERS = Object.keys(SOURCE_RELIABILITY_LABELS) as SourceReliabilityTier[];
const ALL_STATUSES = Object.keys(SOURCE_VERIFICATION_LABELS) as SourceVerificationStatus[];

export function SourceRegistryView() {
  const { state, saveSource, verifySourceUrlLive } = useCmsStore();
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [checkingId, setCheckingId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState<'all' | SourceRegistryCategory>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | SourceVerificationStatus>('all');
  const [jurFilter, setJurFilter] = useState<'all' | CmsJurisdictionScope>('all');

  const [org, setOrg] = useState('');
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState<SourceRegistryCategory>('government-regulatory');
  const [jur, setJur] = useState<CmsJurisdictionScope>('United States');
  const [notes, setNotes] = useState('');

  const summary = useMemo(() => {
    const pending = state.sources.filter((s) => s.verificationStatus === 'pending-review').length;
    const reachable = state.sources.filter((s) => s.urlCheckStatus === 'reachable').length;
    const humanVerified = state.sources.filter((s) => s.verificationStatus === 'verified-by-human').length;
    const broken = state.sources.filter((s) => s.urlCheckStatus === 'unreachable' || s.urlCheckStatus === 'http-error').length;
    return { pending, reachable, humanVerified, broken };
  }, [state.sources]);

  const filteredSources = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.sources.filter((s) => {
      if (catFilter !== 'all' && s.category !== catFilter) return false;
      if (statusFilter !== 'all' && s.verificationStatus !== statusFilter) return false;
      if (jurFilter !== 'all' && s.jurisdiction !== jurFilter) return false;
      if (!q) return true;
      return (
        s.organization.toLowerCase().includes(q) ||
        s.title.toLowerCase().includes(q) ||
        s.officialUrl.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q)
      );
    });
  }, [state.sources, query, catFilter, statusFilter, jurFilter]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const res = saveSource({
      id: `src-${Date.now()}`,
      organization: org,
      title,
      officialUrl: url,
      category,
      jurisdiction: jur,
      lastAccessedDate: null,
      lastVerifiedDate: null,
      urlCheckStatus: 'not-checked',
      reliability: 'unclassified',
      verificationStatus: 'pending-review',
      assignedReviewer: state.actorDisplayName,
      reviewNotes: notes || 'Added manually. Pending authority review and URL availability check.',
      applicableRecordIds: [],
      active: true,
    });
    setNotice({ ok: res.ok, text: res.message });
    if (res.ok) {
      setOrg('');
      setTitle('');
      setUrl('');
      setNotes('');
      setShowAdd(false);
    }
  };

  const handleUrlCheck = async (srcId: string) => {
    setCheckingId(srcId);
    const res = await verifySourceUrlLive(srcId);
    setNotice({ ok: res.ok, text: res.message });
    setCheckingId(null);
  };

  const handleUpdateSource = (src: SourceRegistryRecord, patch: Partial<SourceRegistryRecord>) => {
    const res = saveSource({
      ...src,
      ...patch,
      lastVerifiedDate:
        patch.verificationStatus === 'verified-by-human'
          ? new Date().toISOString().slice(0, 10)
          : src.lastVerifiedDate,
    });
    setNotice({ ok: res.ok, text: res.message });
  };

  return (
    <div className="space-y-5">
      <Card className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-[#0B1F3A]">Centralized Authoritative Source Registry</h2>
          <p className="text-xs text-[#64748B]">
            HTTP URL reachability checks never prove authority, accuracy, or reuse rights. Keep technical URL status separate from human authority approval.
          </p>
        </div>
        <Button
          variant="primary"
          size="sm"
          disabled={!hasCmsPermission(state.activeStaffRole, 'source:manage')}
          onClick={() => setShowAdd((p) => !p)}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{showAdd ? 'Close Form' : 'Add Source'}</span>
        </Button>
      </Card>

      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4 text-xs">
        <Card>
          <p className="text-[#64748B]">Pending Human Review</p>
          <p className="mt-1 font-display text-2xl font-bold text-amber-700 tabular-nums">{summary.pending}</p>
        </Card>
        <Card>
          <p className="text-[#64748B]">URL Reachable (Technical)</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">{summary.reachable}</p>
        </Card>
        <Card>
          <p className="text-[#64748B]">Human Authority Verified</p>
          <p className="mt-1 font-display text-2xl font-bold text-emerald-700 tabular-nums">{summary.humanVerified}</p>
        </Card>
        <Card>
          <p className="text-[#64748B]">Unreachable / Error</p>
          <p className="mt-1 font-display text-2xl font-bold text-rose-700 tabular-nums">{summary.broken}</p>
        </Card>
      </div>

      {notice && (
        <div
          className={`flex items-center justify-between gap-3 rounded-md border px-4 py-2.5 text-xs ${
            notice.ok
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-amber-200 bg-amber-50 text-amber-900'
          }`}
        >
          <span>{notice.text}</span>
          <button type="button" onClick={() => setNotice(null)} className="font-semibold underline cursor-pointer">
            Dismiss
          </button>
        </div>
      )}

      {showAdd && (
        <Card padding="lg">
          <form onSubmit={handleAdd} className="grid gap-3 md:grid-cols-2 text-xs">
            <div>
              <label className="block font-medium text-[#334155] mb-1">Organization / Publisher *</label>
              <input
                required
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                placeholder="e.g., Centers for Medicare & Medicaid Services"
                className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block font-medium text-[#334155] mb-1">Source Title *</label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Medicare Claims Processing Manual"
                className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block font-medium text-[#334155] mb-1">Official URL *</label>
              <input
                required
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://www.cms.gov/..."
                className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-medium text-[#334155] mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as SourceRegistryCategory)}
                  className="w-full rounded-md border border-[#CBD5E1] bg-white px-2 py-2 text-xs"
                >
                  {ALL_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {SOURCE_CATEGORY_LABELS[c]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-medium text-[#334155] mb-1">Jurisdiction</label>
                <select
                  value={jur}
                  onChange={(e) => setJur(e.target.value as CmsJurisdictionScope)}
                  className="w-full rounded-md border border-[#CBD5E1] bg-white px-2 py-2 text-xs"
                >
                  {CMS_JURISDICTION_OPTIONS.map((j) => (
                    <option key={j} value={j}>
                      {j}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block font-medium text-[#334155] mb-1">Review Notes &amp; Reuse Restrictions</label>
              <input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm"
                placeholder="Authority rationale, free access vs. licensed, link-only reuse note..."
              />
            </div>
            <div className="md:col-span-2 flex justify-end gap-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setShowAdd(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Register Source (Unverified)
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Search & Filters */}
      <div className="grid gap-3 md:grid-cols-4">
        <SearchInput value={query} onChange={setQuery} placeholder="Search organization, URL, title..." />
        <select
          aria-label="Filter by source category"
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value as 'all' | SourceRegistryCategory)}
          className="rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#0B1F3A]"
        >
          <option value="all">All Categories</option>
          {ALL_CATEGORIES.map((c) => (
            <option key={c} value={c}>{SOURCE_CATEGORY_LABELS[c]}</option>
          ))}
        </select>
        <select
          aria-label="Filter by jurisdiction"
          value={jurFilter}
          onChange={(e) => setJurFilter(e.target.value as 'all' | CmsJurisdictionScope)}
          className="rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#0B1F3A]"
        >
          <option value="all">All Jurisdictions</option>
          {CMS_JURISDICTION_OPTIONS.map((j) => (
            <option key={j} value={j}>{j}</option>
          ))}
        </select>
        <select
          aria-label="Filter by verification status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | SourceVerificationStatus)}
          className="rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#0B1F3A]"
        >
          <option value="all">All Verification Statuses</option>
          {ALL_STATUSES.map((s) => (
            <option key={s} value={s}>{SOURCE_VERIFICATION_LABELS[s]}</option>
          ))}
        </select>
      </div>

      <p className="text-xs text-[#64748B]">
        Showing <strong>{filteredSources.length}</strong> of <strong>{state.sources.length}</strong> registered sources.
      </p>

      {/* Registry Cards */}
      <div className="space-y-4">
        {filteredSources.map((src) => (
          <Card key={src.id} padding="lg" className="space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <SourceStatusBadge status={src.verificationStatus} />
                  <SourceReliabilityBadge tier={src.reliability} />
                  <span className="font-mono text-[10px] text-[#64748B]">{src.id}</span>
                </div>
                <h3 className="text-sm font-bold text-[#0B1F3A]">{src.title}</h3>
                <p className="text-xs text-[#475569]">
                  {src.organization} · {SOURCE_CATEGORY_LABELS[src.category]} · {src.jurisdiction}
                </p>
                <a
                  href={src.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#0F766E] hover:underline break-all"
                >
                  {src.officialUrl} <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
              </div>
              <Button
                size="sm"
                variant="outline"
                disabled={checkingId === src.id || !hasCmsPermission(state.activeStaffRole, 'source:verify')}
                onClick={() => void handleUrlCheck(src.id)}
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{checkingId === src.id ? 'Checking…' : 'Check URL (HEAD)'}</span>
              </Button>
            </div>

            <div className="grid gap-3 md:grid-cols-3 pt-2 border-t border-[#E2E8F0] text-xs">
              <div>
                <label className="block font-medium text-[#334155] mb-1">Authority Classification</label>
                <select
                  value={src.reliability}
                  disabled={!hasCmsPermission(state.activeStaffRole, 'source:verify')}
                  onChange={(e) =>
                    handleUpdateSource(src, { reliability: e.target.value as SourceReliabilityTier })
                  }
                  className="w-full rounded-md border border-[#CBD5E1] bg-white px-2 py-1.5 text-xs"
                >
                  {ALL_TIERS.map((t) => (
                    <option key={t} value={t}>
                      {SOURCE_RELIABILITY_LABELS[t]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-medium text-[#334155] mb-1">Human Verification Status</label>
                <select
                  value={src.verificationStatus}
                  disabled={!hasCmsPermission(state.activeStaffRole, 'source:verify')}
                  onChange={(e) =>
                    handleUpdateSource(src, {
                      verificationStatus: e.target.value as SourceVerificationStatus,
                      active: e.target.value !== 'retired',
                    })
                  }
                  className="w-full rounded-md border border-[#CBD5E1] bg-white px-2 py-1.5 text-xs"
                >
                  {ALL_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {SOURCE_VERIFICATION_LABELS[s]}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col justify-end text-[11px] text-[#64748B]">
                <span>
                  URL Check: <strong>{src.urlCheckStatus}</strong>
                  {src.urlCheckHttpCode ? ` (HTTP ${src.urlCheckHttpCode})` : ''}
                </span>
                <span>Last Human Verified: {src.lastVerifiedDate ?? 'Never verified'}</span>
              </div>
            </div>
            <p className="text-[11px] text-[#64748B]">{src.reviewNotes}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
