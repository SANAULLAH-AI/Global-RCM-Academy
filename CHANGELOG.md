# Changelog

All notable milestone changes to **Global RCM Academy** are summarized below.

## Day 13–14 — Final Release Hardening, Editorial Notices & Handover
- Added explicit `unverifiedSampleNotice` warnings to all 14 remaining `in-review` lessons (`ule-197`–`ule-210`) without altering their `in-review` status (now 27/27 `in-review` lessons carry explicit notices).
- Extended `tests/day11-12-regression.ts` to assert zero missing `unverifiedSampleNotice` entries across all `in-review` lessons.
- Updated `README.md`, `DEPLOYMENT.md`, `BACKEND_ARCHITECTURE.md`, and `CHANGELOG.md` with explicit two-option LICENSE guidance (no license applied yet), Google Cloud Console API key restriction steps for alert `7d858941`, GitHub branch protection recommendations, accidental status-change recovery, backup retention notes, and post-launch maintenance checklist.

## Day 11–12 — Auth Hardening, Operations, Editorial Audit & Automated Regression
- Moved Firebase Web API key loading to `VITE_FIREBASE_API_KEY` (`.env` locally, gitignored; cleared literal `apiKey` from `firebase-applet-config.json`) and guarded Firebase initialization so public routes remain available even when env config is absent.
- Extracted shared fail-closed `parseStaffAllowlist()` helper (`server/firebaseAuth.ts`), added mapped Google Sign-In error messages (`mapFirebaseAuthError`), single forced-refresh `401` retry in `authorizedAdminFetch()`, and safe relative return-path validator (`isSafeReturnPath`).
- Hardened `server.ts` with `X-Request-Id` correlation headers, `Cache-Control: no-store` on private/admin APIs, `/api/admin/*` rate limiting (60 req/min/IP), unified `GET /api/health` readiness endpoint, and a global sanitized error handler.
- Added 20-second timeout around live Gemini Interactions API calls in `server/tutorService.ts` and fixed strict `United States` vs `International` jurisdiction separation in `src/utils/tutorRetrieval.ts`.
- Hardened `src/lib/learnerSync.ts` against malformed JSON and non-array cloud payloads.
- Tightened `firestore.rules` to block reviewer-role authors from self-approving their own CMS records, passed ESLint, and deployed updated rules.
- Added automated regression suite (`tests/day11-12-regression.ts`) passing 17/17 checks and audited 27 `in-review` lessons, 176 `in-review` questions, and 36 pending sources without auto-approving.

## Day 9–10 — GitHub Readiness, SEO, Security Headers & Leak Closure
- Excluded `draft` and `in-review` lessons from public internal search (`src/utils/search.ts`) and AI Tutor retrieval (`src/utils/tutorRetrieval.ts`).
- Added dynamic `/sitemap.xml` (published educational routes only) and `/robots.txt` in `server.ts`, plus baseline iframe-safe HTTP security headers.
- Added `RouteMetadata` (`src/components/seo/RouteMetadata.tsx`) setting unique titles, descriptions, OpenGraph tags, canonical URLs, and `noindex, nofollow` on admin, learner, auth, and non-published routes.
- Updated `index.html` with accurate Organization/WebSite Schema.org JSON-LD (`SearchAction` targeting `/search?q={search_term_string}`).
- Added `.github/workflows/ci.yml`, PR/issue templates, hardened `.gitignore`, `CONTRIBUTING.md`, `SECURITY.md`, `DEPLOYMENT.md`, `API.md`, and `CHANGELOG.md`.

## Day 7–8 — Security Closure, Governance, Source Registry & Curriculum Expansion
- Authored 27 planned lessons (`ule-184`–`ule-210`) kept honestly in `in-review` status pending SME and licensed-codebook verification (total: 210 lessons).
- Completed the 3 empty Training Lab categories (`cat-cms1500`, `cat-ub04`, `cat-submission`) with 100-point fictional simulations (`sim-37`–`sim-39`; total: 39 simulations, 0 empty categories).
- Hardened `firestore.rules` (blocked author self-approval and audit-log role spoofing), deployed via `DeployRules`.
- Hardened `/api/cms/verify-url` with DNS resolution checks, IPv4/IPv6 private-range blocking, manual redirect hop checks, and per-user rate limiting.
- Added `/api/admin/staff-config`, `/api/admin/security-status`, `StaffAccessPanel`, `QuestionSmeReviewPanel`, and Source Registry search/filter UI.

## Day 5–6 — Learning Engine, Learner Intelligence & Certificate Verification
- Added owner-isolated `/learners/{uid}/syncState/{docId}` and non-enumerable `/publicCertificates/{certificateId}` Firestore rules and blueprint entries.
- Added non-destructive local/cloud merge utilities (`src/lib/learnerSync.ts`), evidence-based `buildLearnerIntelligence`, upgraded Dashboard, Learning Paths progress bars, Learner Settings privacy export/delete, and AI Tutor lesson-context linking.
- Fixed `tutorRetrieval.ts` to honor `effectiveStatus`.

## Prior Foundation Sprints (Days 1–4 / Batches 1–11)
- Built 37-domain Master Taxonomy, 183 published lessons, 257 glossary terms, 36 simulations, 15 assessments (251 questions), Career Center, Universal Learning Engine, CMS Governance Console, Source Registry, grounded Gemini AI Tutor, and Firebase Auth/Firestore integration.
