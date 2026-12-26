# Changelog

All notable milestone changes to **Global RCM Academy** are summarized below.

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
