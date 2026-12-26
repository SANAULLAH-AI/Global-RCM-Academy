# Security & Privacy Policy

## Scope & Honest Disclaimers
- Global RCM Academy is an **educational platform only**. It is **not** a HIPAA-certified clinical system, EHR, clearinghouse, or accredited licensing institution.
- Never enter real patient records or Protected Health Information (PHI) in notes, simulations, CMS drafts, or AI Tutor messages.

## Implemented Safeguards
- **Server-Side Secret Boundaries:** `GEMINI_API_KEY` and `STAFF_ROLE_ALLOWLIST_JSON` live exclusively in server-side environment variables and are never exposed in frontend bundles.
- **Staff Authentication:** Protected `/api/admin/*`, `/api/cms/*`, and `/api/tutor/admin/*` endpoints require a cryptographically verified Firebase Auth Bearer ID token with `email_verified === true`. Legacy client-supplied role headers are disabled.
- **Firestore Security Rules:** Default-deny rules isolate `/learners/{uid}/syncState/{docId}` strictly to the authenticated owner, prevent public enumeration of `/publicCertificates/{certificateId}` (single-ID lookup only), make revisions and audit logs append-only, and enforce least-privilege RBAC on CMS collections.
- **Safe Source URL Verification:** `/api/cms/verify-url` validates DNS resolutions against loopback, link-local, and private IPv4/IPv6 ranges, checks redirects manually (max 3 hops), and applies per-user rate limiting.
- **Draft / In-Review Isolation:** Public internal search (`src/utils/search.ts`), AI Tutor retrieval (`src/utils/tutorRetrieval.ts`), and `/sitemap.xml` strictly include `published` lessons only.
- **HTTP Response Headers:** Express sends `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-XSS-Protection: 0`, and HSTS in production.

## Known Platform Limitations
- On the Firebase Starter Tier, server-side Admin SDK Firestore writes and Auth user-management APIs are unavailable due to IAM restrictions. Privileged writes rely on the Firebase client SDK enforced by deployed `firestore.rules`.
- `robots.txt` is purely a crawler directive and is **never** relied upon for access control.

## Reporting a Vulnerability
Do **not** open public issues with exploit details, credentials, or personal data. Report suspected security vulnerabilities privately to the repository owner with clear reproduction steps and affected routes.
