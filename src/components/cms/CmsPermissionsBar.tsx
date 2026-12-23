import { ShieldAlert, UserCheck } from 'lucide-react';
import { useCmsStore } from '../../hooks/useCmsStore';
import {
  ROLE_PERMISSIONS,
  STAFF_ROLE_LABELS,
  type StaffRole,
} from '../../types/cms';

const ALL_STAFF_ROLES: StaffRole[] = [
  'super-admin',
  'content-admin',
  'author',
  'editorial-reviewer',
  'technical-verifier',
  'publisher',
];

export function CmsPermissionsBar() {
  const { state, setActiveStaffRole, setActorDisplayName } = useCmsStore();
  const perms = ROLE_PERMISSIONS[state.activeStaffRole];

  return (
    <div className="mb-6 rounded-lg border border-[#E2E8F0] bg-white p-4 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1F3A]">
            <UserCheck className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
            <span>Active Staff Role (Dev Preview):</span>
          </div>
          <select
            aria-label="Active staff role"
            value={state.activeStaffRole}
            onChange={(e) => setActiveStaffRole(e.target.value as StaffRole)}
            className="rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0B1F3A]"
          >
            {ALL_STAFF_ROLES.map((r) => (
              <option key={r} value={r}>
                {STAFF_ROLE_LABELS[r]}
              </option>
            ))}
          </select>
          <input
            type="text"
            aria-label="Operator display name"
            value={state.actorDisplayName}
            onChange={(e) => setActorDisplayName(e.target.value)}
            placeholder="Operator name"
            className="w-44 rounded-md border border-[#CBD5E1] px-2.5 py-1.5 text-xs text-[#0B1F3A]"
          />
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-900">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Local demo persistence · Dev-stage RBAC (not production auth)</span>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {perms.map((p) => (
          <span
            key={p}
            className="rounded bg-[#F1F5F9] px-2 py-0.5 font-mono text-[10px] font-medium text-[#334155]"
          >
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}
