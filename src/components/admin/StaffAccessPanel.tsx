import { KeyRound, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuthRole } from '../../hooks/useAuthRole';
import { authorizedAdminFetch } from '../../lib/firebase';
import {
  ROLE_PERMISSIONS,
  STAFF_ROLE_LABELS,
  type StaffRole,
} from '../../types/cms';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface StaffConfigResponse {
  ok: boolean;
  allowlist: {
    configured: boolean;
    validEntryCount: number;
    malformedEntryCount: number;
    parseError: boolean;
    roleCounts: Record<string, number>;
    schemaExample: string;
    validRoles: StaffRole[];
    note: string;
  };
  firebaseAuth: {
    configured: boolean;
    projectId: string | null;
    mode: string;
    legacyHeaderAuthDisabled: boolean;
    adminSdkFirestoreWritesAvailable: boolean;
    allowlistConfigured: boolean;
    note: string;
  };
}

const ALL_STAFF_ROLES = Object.keys(ROLE_PERMISSIONS) as StaffRole[];

export function StaffAccessPanel() {
  const { staff, firebaseUser, signInStaff, signOutAdmin, authError } = useAuthRole();
  const [config, setConfig] = useState<StaffConfigResponse | null>(null);
  const [configError, setConfigError] = useState<string | null>(null);

  useEffect(() => {
    if (!staff) {
      setConfig(null);
      setConfigError(null);
      return;
    }
    if (!staff.permissions.includes('settings:manage')) {
      setConfigError('Your role does not include "settings:manage" permission to inspect allowlist configuration.');
      return;
    }
    void authorizedAdminFetch('/api/admin/staff-config')
      .then(async (r) => {
        if (!r.ok) {
          setConfigError(`Unable to load staff config (HTTP ${r.status}).`);
          return;
        }
        const data = (await r.json()) as StaffConfigResponse;
        setConfig(data);
        setConfigError(null);
      })
      .catch(() => setConfigError('Unable to reach /api/admin/staff-config.'));
  }, [staff]);

  return (
    <div className="space-y-6">
      <Card padding="lg" className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-[#0B1F3A]">Active Staff Session &amp; Firebase Auth</h2>
            </div>
            <p className="text-xs text-[#475569]">
              Public learners never need to sign in. Administrative routes verify Firebase Auth Bearer ID tokens
              cryptographically on the server and ignore client-supplied role headers.
            </p>
          </div>
          {firebaseUser ? (
            <Button variant="outline" size="sm" onClick={() => void signOutAdmin()}>
              Sign Out
            </Button>
          ) : (
            <Button variant="primary" size="sm" onClick={() => void signInStaff()}>
              Sign In with Google
            </Button>
          )}
        </div>

        {authError && (
          <div className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-900">
            {authError}
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-3 text-xs">
          <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3">
            <p className="text-[#64748B]">Signed-in Account</p>
            <p className="mt-1 font-semibold text-[#0B1F3A] break-all">
              {firebaseUser?.email ?? 'None (anonymous session)'}
            </p>
          </div>
          <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3">
            <p className="text-[#64748B]">Server-Verified Role</p>
            <p className="mt-1 font-semibold text-[#0F766E]">
              {staff ? `${STAFF_ROLE_LABELS[staff.role]} (${staff.role})` : 'Public Learner'}
            </p>
          </div>
          <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3">
            <p className="text-[#64748B]">Email Verified</p>
            <p className="mt-1 font-semibold text-[#0B1F3A]">
              {firebaseUser ? (firebaseUser.emailVerified ? 'Yes' : 'No (blocked)') : '—'}
            </p>
          </div>
        </div>
      </Card>

      <Card padding="lg" className="space-y-4">
        <div className="flex items-center gap-2">
          <KeyRound className="h-4 w-4 text-[#0B1F3A]" aria-hidden="true" />
          <h2 className="text-sm font-semibold text-[#0B1F3A]">
            STAFF_ROLE_ALLOWLIST_JSON Configuration (Secret Manager Only)
          </h2>
        </div>
        <p className="text-xs text-[#475569] leading-relaxed">
          Additional staff accounts are provisioned through the environment secret{' '}
          <code className="rounded bg-[#F1F5F9] px-1 py-0.5 font-mono">STAFF_ROLE_ALLOWLIST_JSON</code>{' '}
          as a flat JSON object mapping verified lowercase Google email addresses to valid role keys.
          Never paste credentials or secrets in chat.
        </p>
        <div className="rounded-md border border-[#E2E8F0] bg-[#0B1F3A] p-3 font-mono text-[11px] text-[#E2E8F0] overflow-x-auto">
          {config?.allowlist.schemaExample ??
            '{"reviewer@organization.org":"editorial-reviewer","editor@organization.org":"editor"}'}
        </div>

        {configError && (
          <p className="text-xs text-amber-800">{configError}</p>
        )}

        {config && (
          <div className="grid gap-3 sm:grid-cols-3 text-xs">
            <div className="rounded-md border border-[#E2E8F0] p-3">
              <p className="text-[#64748B]">Allowlist Status</p>
              <p className="mt-1 font-semibold text-[#0B1F3A]">
                {config.allowlist.parseError
                  ? 'Parse Error (fail-closed)'
                  : config.allowlist.configured
                    ? 'Configured'
                    : 'Not Set (bootstrap admin only)'}
              </p>
            </div>
            <div className="rounded-md border border-[#E2E8F0] p-3">
              <p className="text-[#64748B]">Valid Staff Entries</p>
              <p className="mt-1 font-mono text-base font-bold text-[#0F766E]">
                {config.allowlist.validEntryCount}
              </p>
            </div>
            <div className="rounded-md border border-[#E2E8F0] p-3">
              <p className="text-[#64748B]">Malformed Entries Ignored</p>
              <p className="mt-1 font-mono text-base font-bold text-[#0B1F3A]">
                {config.allowlist.malformedEntryCount}
              </p>
            </div>
          </div>
        )}

        <div className="flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong>Platform Limitation:</strong> On the current Firebase Starter Tier, server-side Admin SDK
            user management and Firestore writes are unavailable. Account deactivation and custom-role updates
            must be handled by updating <code className="font-mono">STAFF_ROLE_ALLOWLIST_JSON</code> in the secret
            manager (and updating <code className="font-mono">staffProfiles.active</code> in Firestore rules).
          </p>
        </div>
      </Card>

      <Card padding="lg" className="space-y-3">
        <h2 className="text-sm font-semibold text-[#0B1F3A]">Least-Privilege RBAC Role Matrix</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E2E8F0] text-[#64748B]">
                <th className="py-2 pr-4 font-medium">Role Key</th>
                <th className="py-2 pr-4 font-medium">Label</th>
                <th className="py-2 font-medium">Granted Permissions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {ALL_STAFF_ROLES.map((r) => (
                <tr key={r}>
                  <td className="py-2 pr-4 font-mono text-[#0B1F3A]">{r}</td>
                  <td className="py-2 pr-4 text-[#334155] whitespace-nowrap">{STAFF_ROLE_LABELS[r]}</td>
                  <td className="py-2 font-mono text-[11px] text-[#475569]">
                    {ROLE_PERMISSIONS[r].join(', ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
