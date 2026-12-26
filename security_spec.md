# Security Specification — Global RCM Academy Firestore Rules

## 1. Data Invariants
1. Public educational curriculum remains static/open-access without requiring Firestore reads or user accounts; Firestore strictly protects administrative governance data.
2. Only verified authenticated users (`request.auth != null && request.auth.token.email_verified == true`) holding a trusted staff profile or bootstrapped super-admin identity (`sanaullah786shah92@gmail.com`) can read or write administrative collections.
3. No user can self-assign or escalate their `role` inside `staffProfiles/{uid}` or create an `admins/{uid}` marker.
4. `auditLogs/{logId}` and `cmsRecords/{recordId}/revisions/{revisionId}` are append-only: updates and deletes are strictly denied for regular staff (`revisions` and `auditLogs` are never editable).
5. Every `cmsRecords/{recordId}/revisions/{revisionId}` document requires an existing parent `cmsRecords/{recordId}` document (Master Gate).
6. Every document ID matches `^[a-zA-Z0-9_\-]+$` and length `<= 128`.
7. Every string and array enforces explicit maximum size bounds.
8. Every `createdAt` / `updatedAt` timestamp must equal `request.time`.

## 2. The "Dirty Dozen" Attack Payloads (Must All Return `PERMISSION_DENIED`)
1. **Unauthenticated read of CMS:** `GET /cmsRecords/ule-001` with `auth = null`.
2. **Self-assigned super-admin:** `CREATE /staffProfiles/attacker` with `{ role: "super-admin", email: "attacker@example.com" }`.
3. **Role escalation update:** `UPDATE /staffProfiles/editorUid` changing `{ role: "super-admin" }`.
4. **Email spoofing without verification:** `GET /auditLogs/log-1` with `{ email: "sanaullah786shah92@gmail.com", email_verified: false }`.
5. **Shadow field injection:** `CREATE /cmsRecords/r1` adding `{ isVerified: true, extraAdminFlag: true }`.
6. **ID poisoning:** `CREATE /cmsRecords/<200-char string with spaces>` with invalid path ID.
7. **Author UID spoofing:** `CREATE /cmsRecords/r2` with `authorUid: "someone-else"`.
8. **Client-forged timestamp:** `CREATE /cmsRecords/r3` with `createdAt: "1999-01-01T00:00:00Z"`.
9. **Orphaned revision:** `CREATE /cmsRecords/nonexistent/revisions/rev-1`.
10. **Audit log tampering:** `UPDATE /auditLogs/log-1` modifying `summary` or `outcome`.
11. **Non-admin PII read:** `GET /staffProfiles/otherUid` as an `author` or non-staff signed-in user.
12. **Blanket list query scraping:** `LIST /staffProfiles` as a non-admin signed-in user.
