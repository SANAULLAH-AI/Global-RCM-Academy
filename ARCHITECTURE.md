# Global RCM Academy — Architecture Document

## 1. Three-Tier Shell Isolation

Routes in `src/App.tsx` are partitioned into three independent layout wrappers (`src/components/layout/AppShell.tsx`):

- **`PublicLayout`:** Visitor-facing navigation, dropdown menus (`Explore`, `Knowledge`), global search, Login/Get Started, footer sitemap, legal routes, and persistent Accessibility Controls.
- **`LearnerShell` (`LearnerLayout`):** Collapsible left sidebar (`248px` desktop / `68px` collapsed / slide-over mobile drawer) hosting all 14 learner workspace routes. Includes persistent top search trigger (`Ctrl+K`).
- **`AdminShell` (`AdminLayout`):** Isolated navy sidebar hosting 16 editorial management routes. Ordinary learners never see links to `/admin`; direct access renders a role-boundary gate until authorized staff access is verified (simulated via read-only preview toggle in Milestone 2; backed by Firebase Custom Claims & Express middleware in production).

## 2. 8-Level Knowledge Hierarchy (`src/data/hierarchy.ts`)

```text
Domain → Department → Category → Topic → Subtopic → Concept → Lesson → Learning Activity
```

Every `KnowledgeNode` stores `id`, `slug`, `level`, `parentId`, `jurisdiction`, `difficulty`, `status`, optional `relatedIds`, and optional `linkedRoute`. Helper functions (`getKnowledgeAncestors`, `getKnowledgeChildren`) compute breadcrumbs and child drill-downs dynamically so future datasets stored in Firestore or PostgreSQL can plug directly into the same explorer component.

## 3. Unified Search Abstraction (`src/utils/search.ts`)

Indexes 8 entity types: `course`, `lesson`, `hierarchy`, `glossary`, `domain`, `resource`, `assessment`, and `career`.

Entry points:
- Public Header search icon
- Hero inline search box
- Learner Workspace header search bar
- Dedicated `/search` results page with URL query parameters (`?q=...&type=...`)
- Footer search button & `Ctrl+K` / `Cmd+K` global shortcut modal

## 4. Permission, Progress & Accessibility Contexts

- **`AccessibilityProvider` (`src/hooks/useAccessibility.tsx`):** Persists `largeText`, `highContrast`, and `reduceMotion` in `localStorage` and applies scoped root classes on `<html>`.
- **`AuthRoleProvider` (`src/hooks/useAuthRole.tsx`):** Isolates `visitor`, `learner`, and `staff` UI states until Firebase Authentication is added.
- **`useProgress` (`src/hooks/useProgress.ts`):** Persists enrollments, lesson completions, bookmarks, personal study notes, and quiz completions locally in `localStorage`, shaped to swap cleanly for Firestore user subcollections.

## 5. Seven Supported User Journeys

Documented interactively on `/sitemap`:
1. First-time visitor discovering the platform
2. New learner choosing a learning path
3. Returning learner continuing a lesson
4. Learner searching a medical billing term
5. Learner practicing a claim scenario
6. Learner preparing for an assessment
7. Administrator managing educational content (role-gated)

## 6. Future Production Integration Seams

1. **Firebase Auth & Firestore:** Replace `AuthRoleProvider` with server-verified custom claims and migrate `useProgress` to `users/{uid}/progress`.
2. **Express API & Search:** Swap local `searchPlatform()` with `/api/search` backed by paginated server-side full-text indexing.
3. **Server-Side Gemini AI Tutor:** Replace local prompt matching in `src/data/assistant.ts` with a backend `/api/assistant` RAG route using `GEMINI_API_KEY` solely on the server.
4. **Content Licensing & Compliance:** Maintain original explanations, explicit jurisdiction scoping (`Global` / `United States` / `Comparative`), publication/review dates, and external official citations. Never accept real PHI in learner notes, contact forms, or AI chat inputs.

## 7. Master Taxonomy Data & Import/Export Architecture

- **Types:** `src/types/taxonomy.ts` defines `MasterDomain`, `TaxonomyCategory`, `TaxonomyTopic`, `TaxonomyConceptRecord`, `SpecialtyCategory`, `InternationalFramework`, and `TaxonomyValidationReport`.
- **Seed Files:** Split into `masterDomainsPart1.ts` (Domains 1–18), `masterDomainsPart2.ts` (Domains 19–37), `concepts.ts` (18 populated sample records), `specialties.ts` (20 clinical specialties), and `international.ts` (7 regional frameworks).
- **Validation (`validateTaxonomy`):** Verifies globally unique IDs & slugs, valid domain prerequisite/next links, valid concept prerequisite IDs, and parent domain/category/topic membership (`valid: true` with 0 issues).
- **Import/Export Strategy:** `exportTaxonomyJson()` emits a versioned schema (`1.0.0`) ready for backup, peer review, or ingestion into Firestore / PostgreSQL. `validateTaxonomyImportJson()` dry-runs bulk imports prior to persistence.
- **Verification Discipline:** Regulated, annually updated, and payer-specific topics carry explicit `verificationFlag` markers so editorial teams never publish unverified official code definitions or legal advice.

## 8. Universal Learning Engine Architecture

- **Lesson Data Separation:** Lesson records live under `src/data/lessons/` (`lessonsFoundations.ts`, `lessonsCycleAndPayers.ts`, `index.ts`), completely decoupled from UI rendering components.
- **Reusable Content Blocks (`src/components/lesson-engine/ContentBlocks.tsx`):** Definition panels, 5-level `ExplanationLevelSwitcher`, collapsible deep dives, professional notes, compliance caution panels, worked fictional scenarios, responsive comparison tables (table on desktop/tablet, stacked cards on mobile), numbered workflows, formula & worked calculation panels, linked glossary previews, active-recall flashcard decks, interactive knowledge checks, authoritative source citations, and study-summary copy/download placeholders.
- **Accessible SVG Diagrams (`src/components/lesson-engine/VisualDiagrams.tsx`):** Interactive/responsive `viewBox` SVGs with `role="img"`, `<title>`, and `<desc>` covering Claim Flow, Billing vs. Coding Pipeline, 3-Phase / 9-Step RCM Lifecycle, Payer Adjudication Decision Tree, and Illustrative Cost-Share Visualization.
- **Validation (`src/utils/lessonValidation.ts`):** Checks required fields, duplicate IDs/slugs, prerequisite/related IDs, glossary IDs, and internal block references (`worked-example`, `comparison-table`, `diagram`, `formula`, `download-placeholder`).
- **Admin & Cloud Sync Readiness:** Each lesson carries `EditorialGovernance` metadata (`author`, `reviewer`, `contentStatus`, `version`, `lastVerified`, `nextReview`, `effectiveDate`, `changeNote`). `ProgressSyncAdapter` in `src/types/lessonEngine.ts` defines the future Firestore / SQL sync interface while current progress, notes, and bookmarks persist locally in `localStorage`.

## 9. Global Search & Medical Glossary Engine

- **Data Separation:** Strongly typed `GlossaryRecord` definitions live in `src/types/glossary.ts` and sample records in `src/data/glossaryDataPart1.ts`, `glossaryDataPart2.ts`, unified via `src/data/glossary.ts` (preserving the backwards-compatible `GLOSSARY_TERMS` export).
- **Validation (`src/utils/glossaryValidation.ts`):** Automated checks ensure globally unique IDs, slugs, canonical titles, and aliases, required governance fields, and zero broken links to related terms, Learning Engine lessons, or Master Taxonomy domains (`valid: true`, 36/36 clean).
- **Search Adapter Boundary (`src/utils/search.ts`):** `SearchAdapter` (`localSearchAdapter`) isolates deterministic lexical + basic edit-distance ranking, snippet generation, grouping, and suggestions behind an async interface so a future server-side full-text index (`/api/search`) can replace the local engine without redesigning UI components.
- **Safe Highlighting & Preferences:** `src/components/search/HighlightedText.tsx` highlights matching tokens safely using React elements (never raw HTML injection). Only user preferences (recent search strings) persist locally via `src/utils/recentSearches.ts`.

## 10. Practical Training Lab Architecture

- **Types & Scoring:** `src/types/trainingLab.ts` defines the strongly typed `SimulationScenario`, 6-variant `SimulationStepTask`, `SimulationAttemptReport`, and `LabSyncAdapter` boundary. `src/utils/trainingLabScoring.ts` calculates step and attempt scores—penalizing missed defects and false flags (`-0.5` each) on checklists and multi-selects, checking numeric tolerance, enforcing exact positional sequence scoring, and tagging skills demonstrated (`>= 75%`) vs. needing improvement.
- **Data Separation:** `src/data/trainingLab/categories.ts` holds all 21 structured categories; `simulationsPart1.ts` and `simulationsPart2.ts` hold the 8 fictional simulations; `index.ts` exposes `validateTrainingLab()` enforcing unique IDs/slugs, valid category IDs, and valid cross-links to `LEARNING_ENGINE_LESSONS` and `GLOSSARY_RECORDS`.
- **Persistence Boundary:** `src/hooks/useLabProgress.ts` persists attempts, best/latest scores, skill reports, and resume drafts under `localStorage` key `'global-rcm-academy-lab-v1'` (leaving `'global-rcm-academy-progress-v1'` untouched) through the `LabSyncAdapter` async interface, ready for future authenticated Firestore / SQL sync.
- **UI Components:** `src/components/training-lab/LabWorkflowDiagrams.tsx` renders 5 accessible `role="img"` SVGs; `SimulationBlocks.tsx` renders responsive fictional records (desktop table + mobile stacked cards), all 6 interactive task controls, feedback banners, and scored reports with linked lessons/glossary entries.

## 11. Assessment Engine & Certificate Architecture

- **Types & Scoring (`src/types/assessment.ts`, `src/utils/assessmentScoring.ts`):** Pure TypeScript validation (`validateQuestionRecord`), deterministic seeded shuffling (`shuffleWithSeed`), partial-credit scoring across all 8 question types, category/difficulty/objective mastery aggregation, authoritative timestamp expiration (`isAttemptExpired`), and automated lesson/glossary/simulation recommendations.
- **Bank & Cross-Link Integrity (`src/data/assessments/`):** Decoupled data modules (`categories.ts`, `questionsA01_02.ts`, `questionsA03_04.ts`, `questionsA05.ts`, `assessments.ts`, `index.ts`). `validateAssessmentBank()` guarantees zero duplicate IDs/slugs, valid answer keys, matching total marks, and zero broken cross-references to Master Taxonomy, Learning Engine, Glossary, and Training Lab.
- **State & Sync Boundary (`src/hooks/useAssessmentStore.tsx`):** `AssessmentProvider` stores state separately under `'global-rcm-academy-assessments-v1'` through `AssessmentSyncAdapter` (`localAssessmentSyncAdapter`). Supports autosave, resume, idempotent submission (`submissionId` guard + ref lock), standard attempt limits, certificate issuing strictly on genuine pass, local verification lookup, and role-gated admin CRUD/overrides inside `AdminShell`.
- **Role-Gated Admin Console (`src/pages/AdminConsolePages.tsx`):** Enables staff preview editors to create validated draft questions (`QuestionEditorForm`), update review statuses (`draft`/`in-review`/`verified`/`published`), adjust passing thresholds/timers/max attempts, toggle published state, and monitor attempt/certificate counts without exposing controls to learner/public navigation.

## 12. Career Development & Job Readiness Architecture

- **Types & Readiness Calculator (`src/types/career.ts`, `src/utils/jobReadiness.ts`):** Strongly typed schemas for roles, pathways, professional skill modules, interview questions, AR calling scenarios, resume templates, and job readiness results. `calculateJobReadiness()` reads across Learning Engine lessons, Training Lab scores, Assessment Engine results, and Career Center practice logs to compute 6 transparent educational self-assessment dimensions. `evaluateInterviewAnswer()` provides deterministic concept-coverage feedback.
- **Data Separation (`src/data/career/`):** Modular files (`rolesPart1.ts`, `rolesPart2.ts`, `pathways.ts`, `professionalSkills.ts`, `interviews.ts`, `arCalling.ts`, `resumes.ts`, `index.ts`). `validateCareerCenter()` enforces zero duplicate IDs/slugs and validates all foreign keys against `MASTER_DOMAINS`, `LEARNING_ENGINE_LESSONS`, `GLOSSARY_RECORDS`, `TRAINING_SIMULATIONS`, and `INITIAL_ASSESSMENTS`.
- **Isolated Storage (`src/hooks/useCareerStore.tsx`):** `CareerProvider` persists saved roles, active pathway, skill completion notes, interview history, AR call logs, editable resume drafts, checklist items, readiness snapshots, and admin preview overrides under `localStorage` key `'global-rcm-academy-careers-v1'` via `CareerSyncAdapter`—leaving `'global-rcm-academy-progress-v1'`, `'global-rcm-academy-lab-v1'`, and `'global-rcm-academy-assessments-v1'` untouched.
- **Role-Gated Admin UI (`src/components/career/CareerAdminSection.tsx`):** Mounted strictly inside `AdminShell` at `/admin/careers` for managing roles, pathways, interview question drafts, skill modules, resume guides, and editorial review statuses.

## 13. Grounded AI Tutor Architecture

- **Types & Safety (`src/types/tutor.ts`, `src/utils/tutorSafety.ts`):** Defines 12 interaction modes, 5 depth levels, 10 `TutorSourceType` buckets, personalization preferences, admin config, health/ask payloads, and `TutorSyncAdapter`. `checkPromptSafety()` runs identically on both client and server to block potential PHI (SSN, DOB, MRN, member IDs, patient identifiers) and patient-specific medical advice requests.
- **Grounded Retrieval (`src/utils/tutorRetrieval.ts`):** Pure TypeScript lexical retrieval engine ranking chunks across all 10 Academy source types with verification-tier weighting (`verified` > `published` > `educational-sample` > `draft`), jurisdiction affinity boosts, and an explicit `hasSufficientEvidence` gate preventing unsupported answers.
- **Server-Side Service (`server.ts`, `server/tutorService.ts`):** Express mounts Vite dev middleware in development and serves `dist/` in production with `/api/*` API isolation. `TutorProvider` abstraction separates `GeminiTutorProvider` (`@google/genai` Interactions API with `store: false` and `GEMINI_API_KEY` read strictly server-side) from `DemoLocalTutorProvider` (explicitly labeled retrieval-only fallback). Enforces JSON size cap (`64kb`), input validation, per-IP rate limiting, character/request usage tracking, and sanitized error logs with zero secret exposure.
- **Isolated Storage (`src/hooks/useTutorStore.tsx`):** Stores conversations, helpful/not-helpful feedback, and granular learner personalization toggles under `localStorage` key `'global-rcm-academy-tutor-v1'`, preserving all 4 prior keys (`global-rcm-academy-progress-v1`, `global-rcm-academy-lab-v1`, `global-rcm-academy-assessments-v1`, `global-rcm-academy-careers-v1`) untouched.
- **Admin Console (`src/components/tutor/TutorAdminSection.tsx`):** Mounted strictly inside `AdminShell` at `/admin/ai-tutor` for provider/model selection, active source toggling, `verifiedOnly` mode, rate limits, editorial instructions, and sanitized error review.
- **Deferred Production Items:** Server-verified RBAC middleware on `/api/tutor/admin/*`, persistent database storage for conversations/config/audit logs, and semantic vector indexing.

## 14. Admin CMS & Content Governance Architecture

- **Types & RBAC (`src/types/cms.ts`):** Defines 6 staff roles (`super-admin`, `content-admin`, `author`, `editorial-reviewer`, `technical-verifier`, `publisher`), 13 granular permissions, 9 lifecycle stages, 16 typed content mappings across the 10 Academy groups, 8 Source Registry categories, version snapshots, approval events, and `CmsSyncAdapter`.
- **Workflow Engine (`src/utils/cmsWorkflow.ts`):** Pure TypeScript state machine (`canTransitionStage`, `WORKFLOW_ALLOWED_TRANSITIONS`) blocking illegal lifecycle jumps and unauthorized role actions. Dynamically generates unified governance wrappers directly over live seed arrays (`buildInitialCmsRecords`) without duplicating educational content stores. Imported references start honestly as `unclassified` / `pending-review`.
- **Validation Engine (`src/utils/cmsValidation.ts`):** Aggregates all 6 existing validators (`validateTaxonomy`, `validateAllEngineLessons`, `validateGlossaryRecords`, `validateTrainingLab`, `validateAssessmentBank`, `validateCareerCenter`) plus single-record and global CMS checks (duplicates, missing review/effective dates, broken/unverified source refs, invalid jurisdictions, malformed internal routes).
- **Isolated Store (`src/hooks/useCmsStore.tsx`):** Persists CMS state under `localStorage` key `'global-rcm-academy-cms-v1'` (preserving all 5 prior keys untouched). Provides draft creation, edit snapshots, workflow transitions, version restoration (returning to `draft`), Source Registry CRUD, review interval configuration, and local demo notifications.
- **Server Endpoints (`server.ts`, `server/tutorService.ts`):** `GET /api/cms/status`, `POST /api/cms/tutor-sync` (updates in-memory `governanceOverlay` applied inside `retrieveTutorKnowledge()`), and `POST /api/cms/verify-url` (safe HTTP HEAD reachability check with protocol and private/loopback host blocking). Role-header checks (`X-Academy-Staff-Role`) are explicitly marked development-stage until backed by server-verified auth claims.

## 15. Curriculum Expansion Engine Architecture

- **Types & Coverage Matrix (`src/types/curriculum.ts`, `src/data/curriculum.ts`):** Maps all 37 existing `MASTER_DOMAINS` (`md-01`..`md-37`) into the 7-stage learning sequence without modifying taxonomy IDs. `computeCurriculumCoverage()` computes live published vs. planned lesson counts, completion percentages, missing prerequisites, and pending source gaps straight from `LEARNING_ENGINE_LESSONS`.
- **Lesson Data Modules (`src/data/lessons/`):** Added `lessonsBatch1FoundationsAndSystem.ts` (`ule-006`..`ule-009`) and `lessonsBatch1Insurance.ts` (`ule-010`..`ule-012`), registered inside `src/data/lessons/index.ts`. Automatically indexed by Global Search (`src/utils/search.ts`), AI Tutor retrieval (`src/utils/tutorRetrieval.ts`), and Admin CMS (`src/utils/cmsWorkflow.ts`).
- **Validation (`src/utils/curriculumValidation.ts`):** Integrated as the 7th module validator inside `runUnifiedCmsValidation()`, checking domain coverage, stage completeness, duplicate lesson IDs/slugs, prerequisites, learning outcomes, glossary/assessment/simulation links, and malformed source URLs.
- **Isolated Store (`src/hooks/useCurriculumStore.tsx`):** Persists admin learning-plan overrides separately in `localStorage` under `'global-rcm-academy-curriculum-v1'`, preserving all 6 prior keys untouched.
- **UI Routes:** `/admin/curriculum` (`AdminCurriculumPage`), `/curriculum`, and `/learner/curriculum` (`CurriculumPage`).


