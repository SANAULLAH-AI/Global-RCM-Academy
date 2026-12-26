# Global RCM Academy — Backend Architecture, Operational Runbook & API Reference

## 1. Overview
Global RCM Academy uses a hybrid architecture:
- **Public Open-Access Learning (No Login Required):** All 37 taxonomy domains, 183 published lessons (27 additional lessons remain `in-review` and isolated from search, AI Tutor, and sitemap), 257 glossary terms, 39 Training Lab simulations across 21 categories, 15 assessments (251 questions: 75 `verified`, 176 `in-review`), 945 public search entries, and the anonymous AI Tutor remain freely accessible without accounts. Learner progress persists in browser `localStorage` with optional authenticated Firestore cloud sync.
- **Protected Staff Administration (Firebase Auth + Firestore):** Administrative routes require a verified Google account authenticated through Firebase Authentication, verified server-side via `firebase-admin/auth` `verifyIdToken(token)` (no IAM service-account key required).

## 2. Firebase Configuration
- **Project ID:** `crucial-jetty-v9v0l`
- **Firestore Database ID:** `ai-studio-globalrcmacademy-9b930245-a9af-4b6a-8f08-83ca9dedb73d`
- **Client SDK Init:** `src/lib/firebase.ts` (loads non-secret identifiers from `firebase-applet-config.json`, loads browser API key from `VITE_FIREBASE_API_KEY`, passes `firestoreDatabaseId` explicitly, and degrades gracefully so public learning stays live if env config is unset).
- **Security Rules:** `firestore.rules` (linted with `@firebase/eslint-plugin-security-rules`, deployed to Cloud Firestore).
- **Blueprint IR:** `firebase-blueprint.json` | **Security Spec:** `security_spec.md`.

## 3. Firestore Collections
- `/staffProfiles/{uid}` — Staff account metadata and RBAC role (`super-admin`, `content-admin`, `editor`, `reviewer`, `author`, `auditor`, `editorial-reviewer`, `technical-verifier`, `publisher`). Isolated PII; self-escalation denied.
- `/admins/{uid}` — Trusted administrator markers managed exclusively by the bootstrapped super-admin.
- `/cmsRecords/{recordId}` — Persistent CMS governance records with schema validation, non-self-approval checks for authors and reviewer-role authors, and publisher-only publish gate.
- `/cmsRecords/{recordId}/revisions/{revisionId}` — Immutable append-only revision history snapshots (Master Gate verifies parent record exists).
- `/sourceRegistry/{sourceId}` — Authoritative reference registry and human verification status.
- `/auditLogs/{logId}` — Immutable append-only administrative audit logs (update/delete denied).
- `/platformSettings/{settingId}` — AI Tutor and platform governance settings.
- `/learners/{uid}/syncState/{docId}` — Owner-only optional learner cloud sync (`progress`, `assessments`, `lab`, `career`).
- `/publicCertificates/{certificateId}` — Non-enumerable single-ID public educational certificate lookup.
- `/test/connection` — Read-only startup connectivity probe.

## 4. Implemented Express API Endpoints (`server.ts`)
| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| `GET` | `/api/health` | Public | Unified readiness summary across backend, Firebase Auth config, CMS overlay, tutor health, and baseline counts (no secrets). |
| `GET` | `/api/tutor/health` | Public | Returns AI Tutor configuration status (booleans only, never secrets). |
| `POST` | `/api/tutor/ask` | Public (Rate-limited) | Grounded AI Tutor endpoint using Gemini server-side (20s timeout) with `demo-local` retrieval fallback. |
| `GET` | `/api/cms/status` | Public | Returns governance counts, tutor health, and Firebase Auth mode. |
| `GET` | `/api/admin/me` | Firebase Bearer ID Token | Returns verified staff identity, role, and resolved permissions (`401`/`403`). |
| `GET` | `/api/admin/audit-logs` | Bearer Token (`audit:read`) | Returns bounded recent server-side security & admin audit events. |
| `GET` | `/api/admin/security-status` | Bearer Token (`audit:read`) | Reports active server security controls and Starter Tier limits. |
| `GET` | `/api/admin/staff-config` | Bearer Token (`settings:manage`) | Reports `STAFF_ROLE_ALLOWLIST_JSON` schema and aggregate parse counts (no emails). |
| `GET` | `/api/admin/backup` | Bearer Token (`backup:manage`) | Exports non-destructive JSON metadata snapshot (domains, lessons, sources, assessments). |
| `POST` | `/api/admin/backup/validate` | Bearer Token (`backup:manage`) | Validates backup payload structure and duplicate IDs without overwriting live data. |
| `GET` | `/api/tutor/admin/state` | Bearer Token (`settings:manage`) | Returns AI Tutor runtime settings, usage, and sanitized error logs. |
| `PUT` | `/api/tutor/admin/config` | Bearer Token (`settings:manage`) | Updates server-side AI Tutor runtime configuration. |
| `POST` | `/api/cms/tutor-sync` | Bearer Token (`ai:sync`) | Applies CMS governance overlay to AI Tutor retrieval. |
| `POST` | `/api/cms/verify-url` | Bearer Token (`source:verify`) | Runs DNS-validated, redirect-checked `HEAD` check on public `http(s)` source URLs (20/min/user). |

## 5. Environment Variables (`.env.example`)
- `GEMINI_API_KEY` — Server-side Gemini API key (never prefixed with `VITE_`).
- `VITE_FIREBASE_API_KEY` — Firebase Web API key (stored in gitignored `.env` locally or host env at build time).
- `APP_URL` — Hosting origin URL used for `/sitemap.xml` and `/robots.txt`.
- `STAFF_ROLE_ALLOWLIST_JSON` — Optional server-side JSON map assigning RBAC roles to additional verified staff emails (e.g. `{"editor@example.com":"editor"}`). Never commit real secrets.

## 6. Legacy `localStorage` Keys Preserved (Public/Learner Experience)
- `global-rcm-academy-progress-v1`
- `global-rcm-academy-lab-v1`
- `global-rcm-academy-assessments-v1`
- `global-rcm-academy-careers-v1`
- `global-rcm-academy-curriculum-v1`
- `global-rcm-academy-cms-v1` (local offline cache alongside Firestore repository)
- `global-rcm-academy-tutor-v1`
- `global-rcm-academy-a11y-v1`
- `global-rcm-academy-recent-searches-v1`

## 7. Backup, Recovery & Operational Runbook
1. **Export & Validate Backup (Manual Local Export — Not a Server Snapshot):** Sign in to `/admin` as `super-admin` or `content-admin`, export via `GET /api/admin/backup`, and verify structure/duplicates via `POST /api/admin/backup/validate`. Store snapshots outside the repository. Restores are strictly manual and non-destructive after duplicate checks. No automated server-side Firestore backup has been executed yet.
2. **Firebase Authentication Failure:** Check `GET /api/health` (`firebaseAuthConfigured`), verify `VITE_FIREBASE_API_KEY` is set in the build host, confirm domain is in Firebase Auth Authorized Domains, and check browser popup blockers.
3. **Firestore Permission Error:** Confirm the signed-in account has `email_verified === true` and matching role in `/staffProfiles/{uid}` or `/admins/{uid}`, re-run `npx eslint firestore.rules`, and confirm latest `firestore.rules` are deployed.
4. **Gemini Outage / Timeout:** Calls time out after 20s and automatically return grounded `demo-local` retrieval-only excerpts with no retry loops. Check `GET /api/tutor/health` and server `GEMINI_API_KEY`.
5. **Broken Sitemap / Broken Public Route / Deployment Failure:** Verify `APP_URL` is set to the canonical HTTPS origin, verify `bun run lint && bun run build` pass, and confirm `/sitemap.xml` returns HTTP `200` with `application/xml` and SPA fallback serves nested routes. Roll back by redeploying the previous known-good Git commit or Cloud Run revision.
6. **Unauthorized Admin Access Attempt:** Inspect `GET /api/admin/audit-logs` with correlation `X-Request-Id`, update `STAFF_ROLE_ALLOWLIST_JSON` in secret manager, and restart the server.
7. **Accidental Content Status Change:** Check immutable `/cmsRecords/{recordId}/revisions` and `/auditLogs`, restore the prior snapshot as a new `draft` via the CMS Version History UI (never auto-publish), and re-run review/approval.
8. **Backup Retention:** Keep exported JSON snapshots outside Git in private encrypted storage with explicit owner retention/deletion dates; no automated server-side Firestore backup schedule is configured on Starter Tier.

## 8. Local Development, Testing & Build
- Start dev server: `bun run dev` (Express + Vite middleware on port `3000`).
- TypeScript check: `bun run lint` (`tsc --noEmit`).
- Regression suite: `npx tsx tests/day11-12-regression.ts`.
- Security rules lint: `npx eslint firestore.rules`.
- Production build: `bun run build` (`vite build`).
- Production server: `bun run start` (`tsx server.ts` with `NODE_ENV=production`).

## 9. Known Honest Limitations
- Server-side **Admin SDK Firestore reads/writes, token revocation checks, and user management** require IAM privileges unavailable on Google-hosted Starter Tier projects; therefore server endpoints perform IAM-free `verifyIdToken()` only, and Firestore CRUD runs through the client Firebase SDK protected by hardened `firestore.rules`.
- Server audit buffer (`server/firebaseAuth.ts`) is bounded in memory per server instance (max 300 entries); persistent cross-session audit logs are written to Firestore `/auditLogs/{logId}` by authenticated staff via `cmsRepository.ts`.
- Learner progress remains browser-local (`localStorage`) so learners can study anonymously without registration, with optional authenticated cloud sync.
