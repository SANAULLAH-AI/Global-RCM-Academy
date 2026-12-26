# Security & Privacy Policy

## Scope & Honest Disclaimers
- Global RCM Academy is an **educational platform only**. It is **not** a HIPAA-certified clinical system, EHR, clearinghouse, or accredited licensing institution.
- Never enter real patient records or Protected Health Information (PHI) in notes, simulations, CMS drafts, or AI Tutor messages.

## Implemented Safeguards
- **Secret & Config Boundaries:** `GEMINI_API_KEY` and `STAFF_ROLE_ALLOWLIST_JSON` live exclusively in server-side environment variables and are never exposed in frontend bundles. The public Firebase Web API key is loaded via `VITE_FIREBASE_API_KEY` (`.env` locally, gitignored; host env at build time), leaving `firebase-applet-config.json` free of literal API key values. Public routes stay usable even if Firebase env config is absent.
- **Staff Authentication & RBAC:** Protected `/api/admin/*`, `/api/cms/*`, and `/api/tutor/admin/*` endpoints require a cryptographically verified Firebase Auth Bearer ID token with `email_verified === true`. Legacy client-supplied role headers are disabled. `STAFF_ROLE_ALLOWLIST_JSON` parses strictly fail-closed via `parseStaffAllowlist()`. Admin responses carry `Cache-Control: no-store`, correlation `X-Request-Id` headers, and per-IP rate limiting (60 req/min).
- **Firestore Security Rules:** Default-deny rules isolate `/learners/{uid}/syncState/{docId}` strictly to the authenticated owner, prevent public enumeration of `/publicCertificates/{certificateId}` (single-ID lookup only), block authors and reviewer-role authors from self-approving/self-publishing their own CMS records, make revisions and audit logs append-only, and enforce least-privilege RBAC across collections.
- **Safe Source URL Verification:** `/api/cms/verify-url` validates DNS resolutions against loopback, link-local, and private IPv4/IPv6 ranges, checks redirects manually (max 3 hops), and applies per-user rate limiting (20/min/user).
- **Draft / In-Review & Jurisdiction Isolation:** Public internal search (`src/utils/search.ts`), AI Tutor retrieval (`src/utils/tutorRetrieval.ts`), and `/sitemap.xml` strictly include `published` lessons only (`183` published; `27` `in-review` excluded). Explicit `United States` and `International` AI Tutor jurisdiction filters exclude opposite-scope excerpts.
- **HTTP Response Headers & Error Handling:** Express sends `X-Request-Id`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-XSS-Protection: 0`, and HSTS in production, plus a global sanitized error handler that never leaks stack traces.

## Known Platform Limitations
- On the Firebase Starter Tier, server-side Admin SDK Firestore writes, Auth user-management APIs, and `verifyIdToken(..., checkRevoked=true)` revocation checks are unavailable due to IAM restrictions. Privileged writes rely on the Firebase client SDK enforced by deployed `firestore.rules`.
- `robots.txt` is purely a crawler directive and is **never** relied upon for access control.

## Reporting a Vulnerability
Do **not** open public issues with exploit details, credentials, or personal data. Report suspected security vulnerabilities privately to the repository owner with clear reproduction steps and affected routes.
