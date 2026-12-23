# Global RCM Academy

**Global RCM Academy** is a scalable, responsive educational web application foundation for Medical Billing, Medical Coding, Healthcare Administration, and Revenue Cycle Management (RCM)—serving complete beginners through experienced leaders worldwide.

> **Milestones 1 & 2 Scope:** Complete design system, **three-tier navigation architecture** (Public, Learner Workspace, and isolated Staff/Admin Console), **8-level Knowledge Hierarchy**, full sitemap, 7 guided User Journeys, global search page & modal, accessibility controls, and reusable page templates. Backend APIs, live Firebase auth/Firestore, and live AI responses are intentionally deferred to future milestones.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router (`react-router-dom`)**
- **Lucide React** icons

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


