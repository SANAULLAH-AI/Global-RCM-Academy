# Global RCM Academy

**Global RCM Academy** is an open-access, no-login educational platform for Medical Billing, Medical Coding, Healthcare Administration, and Revenue Cycle Management (RCM)—serving beginners through experienced leaders worldwide.

> **Current Release (Day 13–14 — Final Handover):** 37 taxonomy domains · 210 total lessons (183 `published`, 27 `in-review` — all 27 with explicit `unverifiedSampleNotice`) · 257 glossary terms · 39 fictional zero-PHI Training Lab simulations across 21 categories (0 empty) · 15 assessments / 251 questions (75 `verified`, 176 `in-review`) · 937 CMS governance records · 36 pending Source Registry entries · 945 public search entries · 554 published sitemap URLs · grounded Gemini AI Tutor · automated regression suite (`tests/day11-12-regression.ts`) · Firebase Auth & Firestore security rules.
>
> **Important Notice:** Educational platform only. Not HIPAA-certified, not externally accredited (AAPC/AHIMA/government/university), and contains no real patient PHI or copied proprietary AMA CPT descriptors.
>
> **Documentation:** [ARCHITECTURE.md](ARCHITECTURE.md) · [BACKEND_ARCHITECTURE.md](BACKEND_ARCHITECTURE.md) · [API.md](API.md) · [DEPLOYMENT.md](DEPLOYMENT.md) · [SECURITY.md](SECURITY.md) · [CONTRIBUTING.md](CONTRIBUTING.md) · [CHANGELOG.md](CHANGELOG.md)
>
> **License Decision (Pending Owner Selection — No License File Applied):**
> - **Option A (All Rights Reserved):** Owner retains all rights; no reuse or redistribution permission is granted.
> - **Option B (Open Source):** Owner explicitly selects and adds an open-source license file (e.g., MIT or Apache-2.0) to the repository.

## Tech Stack

- **React 19** + **TypeScript** + **Vite 8** + **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Node.js / Express 4** backend (`server.ts`) with `@google/genai` server-side proxy
- **Firebase Auth & Cloud Firestore** (client SDK + hardened `firestore.rules` + server-side Bearer ID token verification)
- **React Router 7** (`react-router-dom`) + **Lucide React**
- **Package Manager:** Bun (`bun.lock`) / Node-compatible scripts

## Three-Tier Navigation Architecture

1. **Public Navigation (`PublicLayout` / `SiteHeader`):**
   Logo, Home, Explore Learning, Learning Paths, Knowledge Hierarchy, Medical Glossary, Knowledge Library, Practice Lab, Career Center, About, Global Search (`Ctrl+K`), Login, and Get Started—with keyboard-accessible desktop dropdowns and an accessible mobile drawer.
2. **Learner Workspace (`LearnerShell` / `LearnerLayout`):**
   Collapsible responsive sidebar + mobile slide-over drawer with 14 sections: Dashboard, My Learning, Explore Courses, Learning Paths, Glossary, Knowledge Library, Practice Lab, Assessments, Bookmarks, Notes, Certificates, AI Tutor, Career Center, and Settings.
3. **Isolated Admin Console (`AdminShell` / `AdminLayout`):**
   Completely separated from public and learner navigation behind a role-boundary gate (`AuthRoleProvider`). Contains 16 editorial sections: Overview, Content Management, Courses, Learning Paths, Departments, Modules, Lessons, Glossary, Resources, Assessments, Question Bank, Users, Reports, Content Reviews, Source Management, and Settings.

## 8-Level Knowledge Hierarchy

```text
Domain → Department → Category → Topic → Subtopic → Concept → Lesson → Learning Activity
```

Interactive explorer at `/knowledge` and `/knowledge/:level/:nodeId` featuring ancestor breadcrumbs, child drill-down navigation, expandable tree sidebar, and related-content links.

## Complete Sitemap & Key Routes

- **Public:** `/`, `/explore`, `/learning-paths`, `/knowledge`, `/knowledge/:level/:nodeId`, `/courses/:courseId`, `/courses/:courseId/lessons/:lessonId`, `/glossary`, `/library`, `/library/:resourceId`, `/practice`, `/careers`, `/search`, `/sitemap`, `/about`, `/contact`, `/help`, `/faq`, `/login`, `/get-started`, `/legal/:doc` (`privacy`, `terms`, `disclaimer`, `accessibility`), `/access-denied`, `*` (404)
- **Learner Workspace:** `/learner/dashboard`, `/learner/my-learning`, `/learner/courses`, `/learner/learning-paths`, `/learner/glossary`, `/learner/library`, `/learner/practice`, `/learner/assessments`, `/learner/bookmarks`, `/learner/notes`, `/learner/certificates`, `/learner/ai-tutor`, `/learner/careers`, `/learner/settings`
- **Legacy Aliases (Milestone 1 preserved):** `/dashboard` → `/learner/dashboard`, `/assistant` → `/learner/ai-tutor`
- **Admin Console (Role-Gated):** `/admin`, `/admin/content`, `/admin/courses`, `/admin/learning-paths`, `/admin/departments`, `/admin/modules`, `/admin/lessons`, `/admin/glossary`, `/admin/resources`, `/admin/assessments`, `/admin/question-bank`, `/admin/users`, `/admin/reports`, `/admin/reviews`, `/admin/sources`, `/admin/settings`

## Accessibility Controls

Persistent footer controls (and mirrored inside `/learner/settings`) allow users to toggle:
- **Larger Text**
- **High Contrast**
- **Reduce Motion**

Combined with skip-to-content links, semantic landmarks, `aria-expanded` / `aria-pressed` states, visible `focus-visible` outlines, and keyboard-navigable dropdowns/modals.

## Local Development

```bash
npm install
npm run dev      # Dev server on port 3000
npm run build    # Production build
npm run lint     # TypeScript check (tsc --noEmit)
```

## Master Knowledge Taxonomy (`/taxonomy`)

The expandable RCM Knowledge Taxonomy is structured under `src/types/taxonomy.ts` and `src/data/taxonomy/`:

- **37 Master Domains** across 8 department groups (US healthcare revenue cycle primary core + separate international comparison track)
- **47 Categories**, **68 Topics**, and **203 Subtopics**
- **18 Populated Sample Concept Records** following the full canonical record schema (with aliases, objectives, prerequisites, related concepts, payer applicability, verification flags, and review dates)
- **20 Clinical Specialty Categories** highlighting specialty-specific billing differences
- **7 Separate Regional / International Frameworks** preventing US rules from being misapplied globally
- **Live Validation & Export:** Duplicate ID/slug detection, prerequisite/parent verification, JSON export download, and dry-run JSON import validator inside `/taxonomy` → *Validation & Export*.

> Search across the taxonomy uses deterministic lexical matching (exact words, abbreviations, aliases, and partial phrases). Semantic/vector search is not yet implemented.

## Universal Learning Engine (`/lessons` & `/lessons/:lessonSlug`)

The Learning Engine converts Master Taxonomy concepts into structured, multi-depth educational lessons (`src/types/lessonEngine.ts`, `src/data/lessons/`, `src/components/lesson-engine/`):

- **5 Populated Sample Lessons** (demonstration milestone—not a full curriculum):
  1. *What Is Medical Billing?* (`/lessons/what-is-medical-billing`)
  2. *What Is Revenue Cycle Management?* (`/lessons/what-is-revenue-cycle-management`)
  3. *Medical Billing vs Medical Coding* (`/lessons/medical-billing-vs-medical-coding`)
  4. *Understanding the Healthcare Revenue Cycle* (`/lessons/understanding-the-healthcare-revenue-cycle`)
  5. *What Is a Health Insurance Payer?* (`/lessons/what-is-a-health-insurance-payer`)
- **Verified Counts:** 5 lessons, 24 structured sections, 5 accessible SVG diagrams, 5 responsive comparison tables, 3 illustrative worked formulas, 11 flashcards, and 6 interactive knowledge check questions (`validateAllEngineLessons()` → `valid: true`).
- **5 Explanation Depth Levels:** Simple, Beginner, Intermediate, Professional, and Expert Insights preserving technical accuracy.
- **Interactive Reading Tools:** Scroll progress bar, sticky desktop Table of Contents (collapsible on mobile), reading text size switcher, completion tracking, bookmarks, personal notes (local storage only; no PHI), print view, and copyable study summaries.
- **Content Model Documentation:** See [`CONTENT_MODEL.md`](./CONTENT_MODEL.md) for the full lesson schema, block types, editorial workflow states, and accuracy policy.

## Global Search & Medical Glossary Engine (`/glossary`, `/glossary/:termSlug`, `/search`)

- **36 Populated Sample Glossary Records** (`src/data/glossary.ts`, `glossaryDataPart1.ts`, `glossaryDataPart2.ts`) covering all requested foundational RCM terms—preserving all 18 earlier IDs and adding 18 new entries with zero duplicate IDs, slugs, terms, or aliases (`validateGlossaryRecords()` → `valid: true`).
- **Glossary Directory (`/glossary`):** A–Z alphabetical index with counts, debounced search, Master Taxonomy domain filter, difficulty filter, jurisdiction filter, Clear Filters button, pagination (12/page), desktop preview rail, and dedicated mobile-friendly term links.
- **Term Detail Pages (`/glossary/:termSlug`):** Pronunciation, acronyms, synonyms, short/beginner/professional explanations, practical fictional RCM example, source type classification, editorial governance metadata, bookmarks, copy definition, and cross-links to related terms, Learning Engine lessons, Master Taxonomy domains, and learning paths.
- **Global Search Engine (`src/utils/search.ts`):** Indexes **202 records** across glossary, lessons & lesson sections, courses, learning paths, Master Taxonomy domains, concepts, Knowledge Library, assessments, and careers. Supports exact matching, partial/prefix matching, acronyms, synonyms, quoted phrase search (`"clean claim"`), basic bounded Levenshtein typo tolerance, highlighted snippets (safe React rendering), keyboard-accessible `Ctrl+K` / `Cmd+K` modal with arrow navigation, recent searches (`localStorage`), and grouped results.
- **Scope Note:** Search is deterministic lexical + basic edit-distance matching (not semantic/AI vector search). Regulated code sets (ICD-10-CM, CPT, HCPCS) describe general purpose only with zero fabricated code values or fee schedules.

## Practical Training Lab (`/training-lab` & `/learner/training-lab`)

An interactive **educational workflow simulator** (never connected to real payer systems or real claims):

- **21 Structured Training Categories** covering the full end-to-end RCM lifecycle (8 live labs today, 13 marked as planned roadmap expansions).
- **8 Complete Fictional Simulations** (`src/data/trainingLab/`):
  1. *Patient Registration Intake Audit* (`/training-lab/patient-registration-intake-audit`)
  2. *Insurance Eligibility Verification Check* (`/training-lab/insurance-eligibility-verification`)
  3. *Benefits Verification & Estimate Check* (`/training-lab/benefits-verification-patient-estimate`)
  4. *Charge Entry Encounter Review* (`/training-lab/charge-entry-encounter-review`)
  5. *Claim Preparation & Format Check* (`/training-lab/claim-preparation-cms1500-vs-ub04`)
  6. *Payment Posting & EOB/ERA Reconciliation* (`/training-lab/payment-posting-eob-era-reconciliation`)
  7. *Denial Management & Root-Cause Review* (`/training-lab/denial-management-root-cause`)
  8. *AR Aging Triage & Follow-up Log* (`/training-lab/accounts-receivable-aging-followup`)
- **6 Interactive Task Types:** defect checklist (with false-flag penalties), structured form fields, numeric calculation with formula hint & tolerance, single-choice decisions, multi-select checklists, and keyboard/touch-accessible workflow sequencing.
- **5 Accessible SVG Workflow Diagrams:** End-to-End 10-Step RCM Workflow, Claim Lifecycle, Payment Lifecycle, Denial Management Workflow, and AR Follow-up Workflow.
- **Scoring & Persistence:** Evaluates accuracy, workflow sequencing, missing-info detection, decision-making, and operational concepts. Progress, attempts, scores, skill mastery, and resume drafts save locally in `localStorage` (`global-rcm-academy-lab-v1`) behind the `LabSyncAdapter` seam—preserving existing `global-rcm-academy-progress-v1` untouched.
- **Data Safety:** All names, member IDs, payers, dollar figures, and remittances are fictional placeholders with zero real PHI or fabricated code descriptions.

## Assessment Engine & Certificates (`/assessments`, `/learner/assessments`, `/certificates/verify`)

A reusable, validated **educational assessment system**—never claiming external AAPC, AHIMA, university, or government accreditation:

- **5 Populated Assessments / 75 Original Questions** (`src/data/assessments/`):
  1. *Assessment 01 — Medical Billing Fundamentals* (Beginner, 15 Qs, 18 marks, topic quiz)
  2. *Assessment 02 — Revenue Cycle Management* (Beginner–Intermediate, 15 Qs, 20 marks, domain assessment)
  3. *Assessment 03 — Insurance and Benefits* (Beginner–Intermediate, 15 Qs, 20 marks, learning path assessment)
  4. *Assessment 04 — Claims and Payment Processing* (Intermediate, 15 Qs, 20 marks, 20-min timed practice exam, max 5 attempts)
  5. *Assessment 05 — Denial and AR Management* (Intermediate, 15 Qs, 20 marks, 25-min final course assessment, max 3 attempts, certificate-eligible)
- **8 Supported Question Types:** Multiple Choice, Multiple Select, True / False, Matching, Fill in the Blank, Scenario-Based, Workflow Sequencing, and Numeric Calculation.
- **8 Reusable Assessment Formats:** Lesson Knowledge Check, Topic Quiz, Domain Assessment, Learning Path Assessment, Practical Training Lab Evaluation, Timed Practice Exam, Comprehensive Mock Exam, and Final Course Assessment.
- **Scoring & Partial Credit Policy:**
  - *Multiple choice / True-False / Scenario / Fill-in-the-blank / Numeric (within tolerance):* full or zero marks.
  - *Multiple select:* `(hits − 0.5 × falsePositives) / totalExpected`, clamped `[0, 1]`.
  - *Matching:* proportional exact pairs matched.
  - *Workflow sequencing:* proportional exact positions matched.
- **Timed Exam & Safety Guarantees:** Authoritative `expiresAt` timestamp (page refresh does not reset timer) with automatic expiration submission, continuous autosave/resume, duplicate-submission prevention (`submissionId`), attempt-limit enforcement, detailed answer review, and retry-missed-questions mode.
- **Certificates & Persistence:** Educational completion certificates issue only upon passing eligible assessments in standard mode and support print/PDF layout, downloadable summary, and local lookup by unique ID (`/certificates/verify`). Stored separately in `localStorage` under `global-rcm-academy-assessments-v1` (via `AssessmentSyncAdapter`), leaving `global-rcm-academy-progress-v1` and `global-rcm-academy-lab-v1` untouched.

## Career Development & Job Readiness Center (`/careers`, `/careers/roles/:roleSlug`, `/learner/careers`)

A globally aware educational career hub connecting curriculum progress directly to job readiness—never fabricating salary ranges, employer requirements, or hiring guarantees:

- **20 Detailed Career Role Profiles** (`src/data/career/rolesPart1.ts`, `rolesPart2.ts`) organized across **Beginner, Entry-Level, Intermediate, Senior, and Leadership** bands, covering overview, responsibilities, daily workflow, technical & soft skills, foundational knowledge, software systems, KPIs, market-dependent entry requirements, progression paths, interview topics, and validated cross-links to domains, lessons, glossary terms, simulations, and assessments.
- **5 Illustrative Career Pathways** (`pathways.ts`): Medical Billing to Team Lead, AR Follow-Up to AR Manager, Medical Coding to Coding Auditor, Denial Specialist to Manager, and RCM Analyst to Director—plus explicit **Global & Jurisdiction Awareness** separating US RCM, International Healthcare Administration, and Remote/Outsourcing-oriented markets (including Pakistan, without inventing salary or hiring statistics).
- **15 Professional Skills Academy Modules** (`professionalSkills.ts`) with weak-vs-strong examples, practical writing/scenario exercises, checklists, and local completion notes.
- **30 Interview Preparation Questions** (`interviews.ts`) across **12 topics** with interactive role/difficulty/topic practice mode, concept-coverage keyword feedback, self-rating, and saved history.
- **7 Fictional AR Calling & Payer Communication Scenarios** (`arCalling.ts`) covering claim status, pending follow-up, missing info, denial clarification, payment status, appeal status, and authorization inquiries with scripts, prep checklists, documentation templates, and outcome exercises.
- **5 Role-Specific Resume Guides & Editable Templates** (`resumes.ts`) with fictional sample profiles, blank user-controlled templates (`.txt` download; never invents user history), portfolio guidance, and interactive interview prep checklist.
- **Job Readiness Self-Assessment (`src/utils/jobReadiness.ts`):** Computes 6 dimensions (Domain Knowledge, Workflow Understanding, Practical Simulation Performance, Communication Skills, Problem-Solving, Professional Readiness) live from real Learning Engine, Training Lab, Assessment Engine, and Career Center records. Persisted separately under `localStorage` key `global-rcm-academy-careers-v1` via `CareerSyncAdapter`.

## Grounded AI Tutor & Personalized Learning Assistant (`/learner/ai-tutor` & `/admin/ai-tutor`)

A grounded educational assistant built on the Academy's own structured knowledge—not an unrestricted generic chatbot:

- **12 Educational Interaction Modes:** Concept Explanation, Step-by-Step Workflow, Beginner / Simple Explanation, Comparison Mode, Practical Fictional Example, Quiz Me, Flashcard Drill, Study Plan Recommendation, Career Guidance, Interview Prep, Weak-Area Review, and Source Verification Check.
- **5 Explanation Depth Levels:** Simple, Beginner, Intermediate, Professional, and Expert.
- **Multi-Source Retrieval (`src/utils/tutorRetrieval.ts`):** Searches across 10 Academy source types (`lesson`, `lesson-section`, `glossary`, `taxonomy-domain`, `taxonomy-concept`, `learning-path`, `training-simulation`, `assessment`, `career-resource`, `library-reference`) preserving IDs, titles, excerpts, routes, jurisdiction, verification tier, and last verified date. Verified and published content outranks draft records, and low-evidence questions explicitly refuse fabrication.
- **Server-Side AI Architecture (`server.ts`, `server/tutorService.ts`):** Express server exposes `GET /api/tutor/health`, `POST /api/tutor/ask`, `GET /api/tutor/admin/state`, and `PUT /api/tutor/admin/config`. Calls Gemini strictly on the server via the `@google/genai` Interactions API (`store: false`), with an explicitly labeled retrieval-only Demo Mode fallback (`DemoLocalTutorProvider`) when no API key is present or an admin selects Demo Mode.
- **Privacy & Safety Guardrails (`src/utils/tutorSafety.ts`):** Both client and server block prompts containing potential Protected Health Information (PHI) patterns or patient-specific medical advice requests before contacting any model provider. Rate limiting, request validation, sanitized error logs, and zero API-key exposure are enforced.
- **Isolated Local Persistence:** Conversations, feedback, and personalization toggles persist separately in `localStorage` under `global-rcm-academy-tutor-v1`—leaving all 4 prior keys untouched.
- **Role-Gated Admin Console (`/admin/ai-tutor`):** Manage active provider/model, rate limits, verified-only retrieval filter, active source buckets, editorial system instructions, and sanitized error logs without exposing secrets.
- **Deferred Production Hardening:** Server-verified RBAC authentication on `/api/tutor/admin/*`, database-backed conversation history and persistent audit logs, and semantic/vector embeddings remain planned for future production phases.

## Centralized Admin CMS & Content Governance (`/admin`, `/admin/content`, `/admin/sources`, `/admin/reviews`, `/admin/validation`)

A unified editorial governance layer mounted inside the isolated `AdminShell`, wrapping all existing Academy data modules without duplicating content stores:

- **10+ Managed Content Types:** Master Taxonomy domains & concepts, courses, learning paths, modules, lessons, glossary terms, Knowledge Library resources, Training Lab simulations, assessments & questions, career roles & pathways, interview questions, professional skills, and AI Tutor source controls.
- **Structured Editorial Workflow:** Enforces **Draft → Editorial Review → Technical Verification → Approved → Published**, plus `Revision Requested`, `Rejected`, `Archived`, and `Scheduled for Review`, with pre-publish validation blocking incomplete records and permanent approval history.
- **Centralized Source Registry (`/admin/sources`):** Supports 8 authoritative source categories, explicit jurisdiction scoping, human reliability tiers (imported references start `unclassified` / `pending-review`), and a manual server-side HEAD availability check (`POST /api/cms/verify-url` with private-IP/SSRF blocking).
- **Version Control & Restore:** Tracks snapshots on edits and publishes; authorized roles can restore any prior version as a new Draft requiring re-review before republishing.
- **Unified Quality & Validation (`/admin/validation`):** Combines all 6 existing module validators with duplicate ID/slug, broken internal link, source metadata, missing/overdue review date, and jurisdiction checks.
- **AI Tutor Governance Sync (`POST /api/cms/tutor-sync`):** Pushes archived, rejected, draft, and broken-source exclusions straight to the live Express retrieval overlay so the AI Tutor never treats unapproved or archived content as authoritative.
- **RBAC & Persistence Boundaries:** Defines 6 staff roles (`super-admin`, `content-admin`, `author`, `editorial-reviewer`, `technical-verifier`, `publisher`) enforced across UI controls and server endpoints via development-stage role headers (`X-Academy-Staff-Role`). State persists locally under `global-rcm-academy-cms-v1`, leaving all 5 prior `localStorage` keys untouched. Production authentication, multi-user persistence, email notifications, and automated background scheduling are deferred.

## Curriculum Expansion Engine (`/curriculum`, `/learner/curriculum`, `/admin/curriculum`)

Establishes the complete **37-domain Curriculum Coverage Matrix** linked directly to existing Master Taxonomy domain IDs (`md-01`..`md-37`), organized into the **7-stage recommended learning sequence**:

- **Stage 1 — Medical Billing Foundations:** `md-01`, `md-04`, `md-05`, `md-06`
- **Stage 2 — Front-End Revenue Cycle:** `md-07`, `md-22`, `md-23`, `md-02`, `md-03`
- **Stage 3 — Medical Coding:** `md-08`, `md-09`, `md-10`, `md-11`, `md-12`, `md-13`
- **Stage 4 — Claims and Billing Operations:** `md-14`, `md-15`, `md-16`, `md-17`, `md-18`
- **Stage 5 — Back-End RCM:** `md-19`, `md-20`, `md-21`
- **Stage 6 — Compliance and Advanced Operations:** `md-26`, `md-27`, `md-29`, `md-28`, `md-30`, `md-31`
- **Stage 7 — Specialization and Professional Development:** `md-32`, `md-33`, `md-34`, `md-24`, `md-25`, `md-35`, `md-36`, `md-37`

### First Complete Foundational Batch (12 Total Live Lessons, Zero Duplicates)
- Preserved existing lessons: `ule-001` (*What Is Medical Billing?*), `ule-002` (*What Is Revenue Cycle Management?*), `ule-003` (*Medical Billing vs Medical Coding*), `ule-004` (*Understanding the Healthcare Revenue Cycle*), `ule-005` (*What Is a Health Insurance Payer?*).
- Newly authored Batch 1 lessons (`ule-006`..`ule-012`):
  - **Domain A (`md-01`):** `ule-006` *Medical Billing Process: From Patient Registration to Final Payment* (completing all 4 foundational topics alongside `ule-001`, `ule-003`, `ule-004`).
  - **Domain B (`md-04`):** `ule-007` *Introduction to the US Healthcare System*, `ule-008` *Healthcare Providers, Payers and Other Key Organizations*, `ule-009` *Understanding Professional and Institutional Healthcare Settings*.
  - **Domain C (`md-05`):** `ule-010` *Introduction to Health Insurance and Insurance Plans*, `ule-011` *Premiums, Deductibles, Copayments, Coinsurance and Out-of-Pocket Maximums* (with worked illustrative formula), `ule-012` *In-Network vs Out-of-Network Coverage and Provider Networks*.
- Remaining 34 domains are accurately shown as `planned` or `not-started` without superficial placeholder articles.
- **Persistence:** Admin curriculum plan overrides persist separately under `localStorage` key `global-rcm-academy-curriculum-v1` (preserving all 6 prior keys untouched).


