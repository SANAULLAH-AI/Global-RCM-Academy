# Deployment & Search Engine Visibility Guide

## Runtime Architecture
Global RCM Academy runs a **Node.js / Express** backend (`server.ts`) that:
- Serves the built Vite React SPA (`dist/`) with SPA fallback routing for nested paths.
- Provides server-side APIs (`/api/tutor/*`, `/api/cms/*`, `/api/admin/*`).
- Serves dynamic `/robots.txt` and `/sitemap.xml` (published educational routes only).

> **Important:** Do **not** deploy this project to static-only hosts like GitHub Pages—doing so breaks Express API routes, server-side Gemini calls, token verification, and dynamic sitemap generation.

## Required Environment Variables (Secret Manager Only)
| Variable | Required | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | For live AI Tutor | Server-side Gemini API key (never prefixed with `VITE_`) |
| `VITE_FIREBASE_API_KEY` | Required for Auth / Firestore | Firebase Web API key loaded from `.env` locally (gitignored) or host env at build time |
| `APP_URL` | Recommended | Canonical HTTPS origin used in `/sitemap.xml` and `/robots.txt` |
| `STAFF_ROLE_ALLOWLIST_JSON` | Optional | JSON object mapping verified staff emails to RBAC roles, e.g. `{"reviewer@org.com":"editorial-reviewer"}` |
| `GOOGLE_SITE_VERIFICATION` | Optional | Real token from Google Search Console (leave blank until obtained) |
| `BING_SITE_VERIFICATION` | Optional | Real token from Bing Webmaster Tools (leave blank until obtained) |

## Build & Start Commands
```bash
bun install --frozen-lockfile
bun run lint        # TypeScript check (tsc --noEmit)
bun run build       # Produces dist/
bun run start       # Runs server.ts on PORT (default 3000)
```

## Syncing to GitHub (AI Studio Workspace)
Inside Google AI Studio Build, open the **GitHub** panel (or use the inline button provided in chat) to commit and push changes to your connected repository branch. Confirm on GitHub that:
- No `.env` files, API keys, or service-account JSON files are committed.
- The **CI Validation & Security Checks** workflow (`.github/workflows/ci.yml`) runs green on pushes/PRs to `main`.

## Publishing Live & Custom Domain
1. Use the **Publish** panel in AI Studio (or your connected Node-capable host such as Cloud Run) targeting the `main` branch.
2. Verify HTTPS/SSL certificate and confirm direct browser refresh works on nested routes (e.g., `/lessons/what-is-medical-billing`, `/training-lab/cms-1500-professional-claim-form-workflow`, `/glossary/deductible`).
3. Confirm `/robots.txt`, `/sitemap.xml`, and `/api/tutor/health` return HTTP `200`, and `/api/admin/me` returns HTTP `401` when unauthenticated.

## Google Search Console & Bing Webmaster Setup (Manual Owner Actions)
1. Open [Google Search Console](https://search.google.com/search-console) and add your verified production HTTPS domain property.
2. Complete ownership verification (DNS TXT record or HTML verification token).
3. Submit `https://<YOUR_PRODUCTION_DOMAIN>/sitemap.xml`.
4. Open [Bing Webmaster Tools](https://www.bing.com/webmasters) and import from Search Console or verify separately, then submit the same sitemap URL.
5. Monitor excluded/indexed coverage after content updates. Indexing timing and rankings are controlled solely by search engines and are never guaranteed.

## Firebase Web API Key Restriction (Historical Alert `7d858941`)
1. Open Google Cloud Console for project `crucial-jetty-v9v0l` → **APIs & Services → Credentials** → select the Firebase Browser API key.
2. Under **Application restrictions → Websites (HTTP referrers)**, add only your exact dev, shared, and production origins (avoid broad wildcards).
3. Under **API restrictions**, allow only the Firebase client APIs required by this app (**Identity Toolkit API**, **Token Service API**, **Cloud Firestore API**, **Firebase Installations API**). Confirm Gemini / Generative Language API is **not** allowed on this key.
4. Confirm local dev and production Firebase Auth/Firestore continue working, then dismiss the historical alert for commit `7d858941` in GitHub Security.

## GitHub Branch Protection & Required Checks (Recommended)
In **Settings → Branches** on `SANAULLAH-AI/Global-RCM-Academy`, protect `main` with:
- Require pull request before merging.
- Require status check `Typecheck, Validators, Rules Lint & Build` (from `.github/workflows/ci.yml`) to pass before merge.
- Disable force pushes and branch deletions.

## Post-Launch Maintenance Checklist
- Export and validate a manual backup snapshot outside Git (`GET /api/admin/backup` → `POST /api/admin/backup/validate`) before major releases. Retain snapshots in private encrypted storage outside the repo and delete superseded exports per owner retention policy.
- Run `bun audit`, `bun run lint`, `npx eslint firestore.rules`, and `npx tsx tests/day11-12-regression.ts` on dependency or rule updates.
- Track SME review batches for the 27 `in-review` lessons, 176 `in-review` questions, and 36 pending Source Registry entries.
