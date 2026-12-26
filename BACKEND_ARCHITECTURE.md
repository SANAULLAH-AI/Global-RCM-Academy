# Global RCM Academy — Backend Architecture & API Documentation

## 1. Overview
Global RCM Academy uses a hybrid architecture:
- **Public Open-Access Learning (No Login Required):** All 37 taxonomy domains, 183 lessons, 257 glossary terms, 36 Training Lab simulations, 15 assessments (251 questions), Global Search (942 entries), and the anonymous AI Tutor remain freely accessible without accounts. Learner progress persists in browser `localStorage`.
- **Protected Staff Administration (Firebase Auth + Firestore):** Administrative routes require a verified Google account authenticated through Firebase Authentication, verified server-side via `firebase-admin/auth` `verifyIdToken(token)` (no IAM service-account key required).

## 2. Firebase Configuration
- **Project ID:** `crucial-jetty-v9v0l`
- **Firestore Database ID:** `ai-studio-globalrcmacademy-9b930245-a9af-4b6a-8f08-83ca9dedb73d`
- **Client SDK Init:** `src/lib/firebase.ts` (loads `firebase-applet-config.json` and passes `firestoreDatabaseId` explicitly).
- **Security Rules:** `firestore.rules` (linted with `@firebase/eslint-plugin-security-rules`, deployed to Cloud Firestore).
- **Blueprint IR:** `firebase-blueprint.json` | **Security Spec:** `security_spec.md`.

## 3. Firestore Collections
- `/staffProfiles/{uid}` — Staff account metadata and RBAC role (`super-admin`, `content-admin`, `editor`, `reviewer`, `author`, `auditor`, `editorial-reviewer`, `technical-verifier`, `publisher`). Isolated PII; self-escalation denied.
- `/admins/{uid}` — Trusted administrator markers managed exclusively by the bootstrapped super-admin.
- `/cmsRecords/{recordId}` — Persistent CMS governance records with schema validation and publisher-only publish gate.
- `/cmsRecords/{recordId}/revisions/{revisionId}` — Immutable append-only revision history snapshots (Master Gate verifies parent record exists).
- `/sourceRegistry/{sourceId}` — Authoritative reference registry and human verification status.
- `/auditLogs/{logId}` — Immutable append-only administrative audit logs (update/delete denied).
- `/platformSettings/{settingId}` — AI Tutor and platform governance settings.
- `/test/connection` — Read-only startup connectivity probe.

## 4. Actual Implemented Express API Endpoints (`server.ts`)
| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| `GET` | `/api/tutor/health` | Public | Returns AI Tutor configuration status (booleans only, never secrets). |
| `POST` | `/api/tutor/ask` | Public (Rate-limited) | Grounded AI Tutor endpoint using Gemini server-side with `demo-local` retrieval fallback. |
| `GET` | `/api/cms/status` | Public | Returns governance counts, tutor health, and Firebase Auth mode. |
| `GET` | `/api/admin/me` | Firebase Bearer ID Token | Returns verified staff identity, role, and resolved permissions (`401`/`403`). |
| `GET` | `/api/admin/audit-logs` | Bearer Token (`audit:read`) | Returns bounded recent server-side security & admin audit events. |
| `GET` | `/api/admin/backup` | Bearer Token (`backup:manage`) | Exports non-destructive JSON metadata snapshot (domains, lessons, sources, assessments). |
| `POST` | `/api/admin/backup/validate` | Bearer Token (`backup:manage`) | Validates backup payload structure and duplicate IDs without overwriting live data. |
| `GET` | `/api/tutor/admin/state` | Bearer Token (`settings:manage`) | Returns AI Tutor runtime settings, usage, and sanitized error logs. |
| `PUT` | `/api/tutor/admin/config` | Bearer Token (`settings:manage`) | Updates server-side AI Tutor runtime configuration. |
| `POST` | `/api/cms/tutor-sync` | Bearer Token (`ai:sync`) | Applies CMS governance exclusion/verification overlay to AI Tutor retrieval. |
| `POST` | `/api/cms/verify-url` | Bearer Token (`source:verify`) | Runs SSRF-hardened `HEAD` check on public `http(s)` source URLs. |

## 5. Environment Variables (`.env.example`)
- `GEMINI_API_KEY` — Server-side Gemini API key (never prefixed with `VITE_`).
- `APP_URL` — Hosting origin URL.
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

## 7. Backup & Recovery
1. Sign in to `/admin` as a verified `super-admin` or `content-admin`.
2. Click **Export & Validate Backup** (calls `GET /api/admin/backup` and validates via `POST /api/admin/backup/validate`).
3. Store exported JSON snapshots outside the repository; restores are strictly manual and non-destructive after duplicate checks.

## 8. Local Development & Build
- Start dev server: `npm run dev` (Express + Vite middleware on port `3000`).
- TypeScript check: `npm run lint` (`tsc --noEmit`).
- Security rules lint: `npx eslint firestore.rules`.
- Production build: `npm run build` (`vite build`).
- Production server: `npm start` (`tsx server.ts` with `NODE_ENV=production`).

## 9. Known Honest Limitations
- Server-side **Admin SDK Firestore reads/writes and user management** require IAM privileges unavailable on Google-hosted Starter Tier projects; therefore server endpoints perform IAM-free `verifyIdToken()` only, and Firestore CRUD runs through the client Firebase SDK protected by hardened `firestore.rules`.
- Server audit buffer (`server/firebaseAuth.ts`) is bounded in memory per server instance; persistent cross-session audit logs are written to Firestore `/auditLogs/{logId}` by authenticated staff via `cmsRepository.ts`.
- Learner progress remains browser-local (`localStorage`) so learners can study anonymously without registration.
