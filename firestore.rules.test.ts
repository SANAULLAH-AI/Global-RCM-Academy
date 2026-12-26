/**
 * Security rules verification specification (manual emulator suite).
 * Documents the 12 "Dirty Dozen" attack payloads from security_spec.md.
 * Run with Firebase Emulator Suite (`@firebase/rules-unit-testing`) when configured locally.
 */
export const DIRTY_DOZEN_CASES = [
  { id: 1, name: 'Unauthenticated read of cmsRecords/ule-001', expectDenied: true },
  { id: 2, name: 'Self-assigned super-admin staffProfiles create', expectDenied: true },
  { id: 3, name: 'Non-admin role escalation on staffProfiles update', expectDenied: true },
  { id: 4, name: 'Admin email spoofing with email_verified: false', expectDenied: true },
  { id: 5, name: 'Shadow field injection on cmsRecords create', expectDenied: true },
  { id: 6, name: 'ID poisoning (>128 chars or spaces)', expectDenied: true },
  { id: 7, name: 'Author UID spoofing on cmsRecords create', expectDenied: true },
  { id: 8, name: 'Client-forged createdAt timestamp != request.time', expectDenied: true },
  { id: 9, name: 'Orphaned revision without parent cmsRecords doc', expectDenied: true },
  { id: 10, name: 'Audit log update/tampering attempt', expectDenied: true },
  { id: 11, name: 'Non-admin PII read of another user staffProfiles doc', expectDenied: true },
  { id: 12, name: 'Non-admin blanket list query of staffProfiles', expectDenied: true },
] as const;
