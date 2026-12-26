# API Reference

All protected routes require a cryptographically verified Firebase Auth Bearer ID token (`Authorization: Bearer <ID_TOKEN>`) belonging to an email-verified authorized staff member. Legacy client-supplied role headers (such as `X-Academy-Staff-Role`) are rejected.

## Public Routes
| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Unified readiness summary across backend, Firebase Auth config, CMS overlay, AI Tutor health, and baseline counts (no secrets or emails). |
| `GET` | `/api/tutor/health` | Returns AI Tutor configuration booleans and rate-limit mode (no secrets). |
| `POST` | `/api/tutor/ask` | Anonymous grounded AI Tutor endpoint (`{ message, mode, level, jurisdiction, history, learnerContext }`), rate-limited and capped at 2,000-char messages. |
| `GET` | `/api/cms/status` | Returns CMS governance overlay summary, tutor health, and Firebase Auth configuration status. |
| `GET` | `/robots.txt` | Dynamic crawler directive referencing `/sitemap.xml`. |
| `GET` | `/sitemap.xml` | Valid XML sitemap containing published public educational routes only. |

## Protected Staff & Admin Routes (Rate-limited: 60 req/min/IP, `Cache-Control: no-store`)
| Method | Endpoint | Required Permission | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/admin/me` | Any verified staff | Returns verified staff profile and granted permissions. |
| `GET` | `/api/admin/audit-logs` | `audit:read` | Lists recent in-memory server security/audit events (`?limit=50`). |
| `GET` | `/api/admin/security-status` | `audit:read` | Reports active server security controls and Starter Tier limitation notice. |
| `GET` | `/api/admin/staff-config` | `settings:manage` | Returns `STAFF_ROLE_ALLOWLIST_JSON` schema and aggregate parse counts (never raw emails or secrets). |
| `GET` | `/api/admin/backup` | `backup:manage` | Exports non-destructive metadata/governance backup JSON. |
| `POST` | `/api/admin/backup/validate` | `backup:manage` | Validates backup JSON structure and duplicate IDs without overwriting data. |
| `GET` | `/api/tutor/admin/state` | `settings:manage` | Reads AI Tutor runtime config state (no secrets). |
| `PUT` | `/api/tutor/admin/config` | `settings:manage` | Updates server-side AI Tutor runtime config. |
| `POST` | `/api/cms/tutor-sync` | `ai:sync` | Applies CMS governance overlay to AI Tutor retrieval. |
| `POST` | `/api/cms/verify-url` | `source:verify` | Performs safe DNS-validated, redirect-checked HEAD reachability check on a public URL (20/min/user). |

## Headers & Error Codes
- Every response includes `X-Request-Id` for correlation (sanitized inbound value or generated UUID).
- `400`: Invalid payload, malformed JSON, malformed URL, or blocked internal/private URL target.
- `401`: Missing, invalid, or expired Bearer ID token.
- `403`: Authenticated user lacks verified staff status or required RBAC permission.
- `413`: Request payload exceeds `64kb` limit.
- `429`: Per-minute rate limit exceeded.
- `503`: Required server configuration unavailable.
