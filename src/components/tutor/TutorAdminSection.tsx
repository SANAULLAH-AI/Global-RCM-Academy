import { RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { ALL_TUTOR_SOURCE_TYPES, TUTOR_SOURCE_LABELS } from '../../utils/tutorRetrieval';
import { useCmsStore } from '../../hooks/useCmsStore';
import { authorizedAdminFetch } from '../../lib/firebase';
import { hasCmsPermission } from '../../types/cms';
import type {
  AIProviderId,
  TutorAdminConfig,
  TutorErrorLogEntry,
  TutorHealthResponse,
  TutorSourceType,
  TutorUsageSummary,
} from '../../types/tutor';

interface AdminStatePayload {
  health: TutorHealthResponse;
  config: TutorAdminConfig;
  usage: TutorUsageSummary;
  errorLogs: TutorErrorLogEntry[];
}

export function TutorAdminSection() {
  const { state: cmsState, syncWithAiTutor } = useCmsStore();
  const [data, setData] = useState<AdminStatePayload | null>(null);
  const [saving, setSaving] = useState(false);
  const [syncingCms, setSyncingCms] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const loadState = async () => {
    try {
      const resp = await authorizedAdminFetch('/api/tutor/admin/state');
      if (resp.status === 401 || resp.status === 403) {
        setNotice('Verified staff account with "settings:manage" permission required to view AI Tutor admin state.');
        return;
      }
      if (!resp.ok) throw new Error('Unable to load AI Tutor status.');
      const json = (await resp.json()) as AdminStatePayload;
      setData(json);
    } catch {
      setNotice('Could not reach /api/tutor/admin/state. Ensure the Express server is running.');
    }
  };

  useEffect(() => {
    void loadState();
  }, [cmsState.activeStaffRole]);

  if (!data) {
    return (
      <Card>
        <p className="text-sm text-[#475569]">{notice ?? 'Loading AI Tutor configuration…'}</p>
      </Card>
    );
  }

  const toggleSource = (src: TutorSourceType) => {
    const exists = data.config.enabledSources.includes(src);
    const next = exists
      ? data.config.enabledSources.filter((s) => s !== src)
      : [...data.config.enabledSources, src];
    setData({ ...data, config: { ...data.config, enabledSources: next } });
  };

  const handleSave = async () => {
    setSaving(true);
    setNotice(null);
    try {
      const resp = await authorizedAdminFetch('/api/tutor/admin/config', {
        method: 'PUT',
        body: JSON.stringify(data.config),
      });
      if (resp.status === 401 || resp.status === 403) {
        setNotice('Verified staff account with "settings:manage" permission required to update AI Tutor configuration.');
        return;
      }
      if (!resp.ok) throw new Error('Save failed');
      await loadState();
      setNotice('AI Tutor configuration updated on the server runtime. No API secrets are exposed here.');
    } catch {
      setNotice('Failed to save configuration.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Provider Health */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <p className="text-xs text-[#64748B]">Effective Mode</p>
          <p className="mt-1 text-lg font-bold text-[#0B1F3A]">{data.health.effectiveMode}</p>
          <p className="mt-1 text-[11px] text-[#475569]">{data.health.statusMessage}</p>
        </Card>
        <Card>
          <p className="text-xs text-[#64748B]">Total Requests</p>
          <p className="mt-1 text-2xl font-bold text-[#0B1F3A] tabular-nums">{data.usage.totalRequests}</p>
          <p className="mt-1 text-[11px] text-[#64748B]">
            {data.usage.liveGeminiRequests} Gemini · {data.usage.demoRequests} Demo
          </p>
        </Card>
        <Card>
          <p className="text-xs text-[#64748B]">Safety Refusals</p>
          <p className="mt-1 text-2xl font-bold text-[#0B1F3A] tabular-nums">{data.usage.safetyRefusals}</p>
          <p className="mt-1 text-[11px] text-[#64748B]">
            {data.usage.rateLimitedCount} rate-limited
          </p>
        </Card>
        <Card>
          <p className="text-xs text-[#64748B]">Approx. Character Volume</p>
          <p className="mt-1 text-2xl font-bold text-[#0B1F3A] tabular-nums">
            {(data.usage.approxInputChars + data.usage.approxOutputChars).toLocaleString()}
          </p>
          <p className="mt-1 text-[11px] text-[#64748B]">
            In {data.usage.approxInputChars.toLocaleString()} · Out {data.usage.approxOutputChars.toLocaleString()}
          </p>
        </Card>
      </div>

      {notice && (
        <p className="rounded-md border border-[#99F6E4] bg-[#F0FDFA] px-3 py-2 text-xs text-[#134E4A]">
          {notice}
        </p>
      )}

      {/* Configuration Card */}
      <Card padding="lg" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#0B1F3A]">Provider &amp; Model Settings</h2>
            <p className="text-xs text-[#64748B]">
              API keys are managed strictly via server environment secrets (never displayed or edited here).
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => void loadState()}>
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Refresh</span>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="block text-xs font-medium text-[#334155] mb-1">Active Provider</label>
            <select
              value={data.config.activeProvider}
              onChange={(e) =>
                setData({
                  ...data,
                  config: { ...data.config, activeProvider: e.target.value as AIProviderId },
                })
              }
              className="w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
            >
              <option value="gemini">Gemini (Server-Side API)</option>
              <option value="demo-local">Demo Mode (Local Retrieval Only)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#334155] mb-1">Gemini Model</label>
            <select
              value={data.config.geminiModel}
              onChange={(e) =>
                setData({
                  ...data,
                  config: {
                    ...data.config,
                    geminiModel: e.target.value as 'gemini-helium' | 'gemini-3.5-flash-lite',
                  },
                })
              }
              className="w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
            >
              <option value="gemini-helium">gemini-helium (Recommended)</option>
              <option value="gemini-3.5-flash-lite">gemini-3.5-flash-lite (Fast Lite)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#334155] mb-1">
              Rate Limit (requests / min / IP)
            </label>
            <input
              type="number"
              min={5}
              max={120}
              value={data.config.rateLimitPerMinute}
              onChange={(e) =>
                setData({
                  ...data,
                  config: { ...data.config, rateLimitPerMinute: Number(e.target.value) || 20 },
                })
              }
              className="w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
            />
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm text-[#334155] cursor-pointer">
          <input
            type="checkbox"
            checked={data.config.verifiedOnly}
            onChange={(e) =>
              setData({ ...data, config: { ...data.config, verifiedOnly: e.target.checked } })
            }
          />
          <span>Restrict retrieval strictly to Verified &amp; Published Academy sources (exclude drafts/samples)</span>
        </label>

        <div>
          <p className="text-xs font-semibold text-[#0B1F3A] mb-2">Active Knowledge Sources</p>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_TUTOR_SOURCE_TYPES.map((src) => (
              <label key={src} className="flex items-center gap-2 text-xs text-[#334155] cursor-pointer">
                <input
                  type="checkbox"
                  checked={data.config.enabledSources.includes(src)}
                  onChange={() => toggleSource(src)}
                />
                <span>{TUTOR_SOURCE_LABELS[src]}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
            Additional Tutor Editorial Instructions (appended after mandatory safety rules)
          </label>
          <textarea
            rows={3}
            maxLength={1200}
            value={data.config.customTutorInstructions}
            onChange={(e) =>
              setData({
                ...data,
                config: { ...data.config, customTutorInstructions: e.target.value },
              })
            }
            placeholder="Optional tone or formatting guidance for learners..."
            className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E2E8F0]">
          <p className="text-[11px] text-[#64748B]">
            Server key detected: <strong>{data.health.geminiConfigured ? 'Yes (hidden)' : 'No'}</strong> · Production deployments must gate this endpoint behind verified server-side staff claims.
          </p>
          <Button variant="primary" size="sm" onClick={() => void handleSave()} disabled={saving}>
            {saving ? 'Saving…' : 'Save Configuration'}
          </Button>
        </div>
      </Card>

      {/* CMS Governance Sync Card */}
      <Card padding="lg" className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1 text-xs">
          <h3 className="text-sm font-semibold text-[#0B1F3A]">CMS Governance Index Synchronization</h3>
          <p className="text-[#475569]">{cmsState.lastAiSyncStatus}</p>
          <p className="text-[#64748B]">
            Archived, rejected, and draft records plus broken/retired sources are automatically excluded when synced.
          </p>
        </div>
        <Button
          size="sm"
          variant="outline"
          disabled={syncingCms || !hasCmsPermission(cmsState.activeStaffRole, 'ai:sync')}
          onClick={async () => {
            setSyncingCms(true);
            const res = await syncWithAiTutor();
            setNotice(res.message);
            setSyncingCms(false);
          }}
        >
          <RefreshCw className={`h-3.5 w-3.5 ${syncingCms ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>{syncingCms ? 'Re-indexing…' : 'Re-index from CMS'}</span>
        </Button>
      </Card>

      {/* Sanitized Error Log */}
      <Card padding="lg">
        <h3 className="text-sm font-semibold text-[#0B1F3A] mb-3">
          Sanitized Provider Error Log ({data.errorLogs.length})
        </h3>
        {data.errorLogs.length === 0 ? (
          <p className="text-xs text-[#64748B]">No provider errors recorded in the current server session.</p>
        ) : (
          <div className="divide-y divide-[#E2E8F0] text-xs">
            {data.errorLogs.map((log) => (
              <div key={log.id} className="py-2 flex flex-wrap justify-between gap-2">
                <div>
                  <span className="font-mono font-semibold text-[#991B1B]">{log.code}</span>
                  <span className="ml-2 text-[#334155]">{log.message}</span>
                </div>
                <span className="text-[#64748B]">{new Date(log.timestamp).toLocaleTimeString()}</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
