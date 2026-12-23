# Global RCM Academy — Learning Engine Content Model

This document defines the canonical lesson schema, reusable content blocks, editorial lifecycle, and accuracy standards used by the Universal Learning Engine (`src/types/lessonEngine.ts`).

> **Scope Note:** Only **5 structured sample lessons** are populated in the current milestone (covering foundational orientation across 24 sections, 5 SVG diagrams, 5 comparison tables, 3 illustrative formulas, 11 flashcards, and 6 knowledge checks). The remaining domains in the 37-domain Master Taxonomy will be authored department by department in future verified phases.

## 1. Supported Lesson Types (`LessonType`)

Every lesson declares one of 11 structured types:
- `concept`
- `terminology`
- `process`
- `coding-system`
- `regulatory-overview`
- `payer-policy`
- `calculation`
- `software-tutorial`
- `case-study`
- `practical-exercise`
- `professional-skill`

## 2. Required Top-Level Fields (`UniversalLessonRecord`)

| Field | Purpose |
| :--- | :--- |
| `lessonId` | Globally unique immutable identifier (e.g., `ule-001`) |
| `slug` | Unique URL-safe route segment (`/lessons/:slug`) |
| `title`, `summary`, `oneLineDefinition` | Plain-language identity and quick revision anchor |
| `taxonomy` | Links directly to Master Taxonomy (`domainId`, `domainSlug`, `departmentGroup`, `categoryId`, `topicId`, `conceptIds`) |
| `difficulty` | `Absolute Beginner` through `Expert` |
| `estimatedDurationMinutes` | Reading estimate displayed in headers and library cards |
| `learningObjectives` | Measurable outcomes ("What you will know after this lesson") |
| `whatYouShouldStudyFirst` / `whatComesNext` | Beginner-friendly sequencing guidance |
| `prerequisites`, `previousLessonId`, `nextLessonId`, `relatedLessons` | Validated dependency and sequence links |
| `explanations` | Five genuinely distinct depths (`simple`, `beginner`, `intermediate`, `professional`, `expert`) preserving technical accuracy |
| `sections` | Ordered list of `LessonSection` objects composed of typed `LessonContentBlock` items |
| `examples`, `tables`, `diagrams`, `formulas`, `downloadableResources` | Strongly typed rich assets referenced by ID inside sections |
| `glossaryReferences`, `terminologyHighlights` | Direct links to `GLOSSARY_TERMS` entries |
| `flashcards`, `knowledgeChecks` | Active recall and formative self-check items |
| `citations` | Authoritative references classified by source type |
| `jurisdiction`, `payerApplicability` | Explicit geographic and payer boundaries |
| `governance` | Admin-ready editorial workflow metadata |

## 3. Reusable Typed Content Blocks (`LessonContentBlock`)

- `paragraph` / `list` (ordered or unordered)
- `definition` (with source classification)
- `explanation` (optional collapsible deep-dive)
- `professional-note`
- `warning-compliance` (with explicit caution icon/text and optional jurisdiction note)
- `worked-example` (references `examples[]`, labeled *Simplified Fictional Scenario*)
- `comparison-table` (references `tables[]`, responsive desktop table + mobile stacked cards)
- `numbered-workflow` (step number, owner, description, output)
- `diagram` (references `diagrams[]`, editable accessible SVG)
- `formula` (references `formulas[]`, monospace expression, variable definitions, worked illustrative example, disclaimer)
- `glossary-ref` (inline expandable term previews linking to `/glossary?term=...`)
- `related-links`
- `common-mistakes` (mistake vs. accurate view)
- `best-practices` (practice + operational rationale)
- `key-takeaways`
- `download-placeholder` (planned PDF worksheet notice + live copy-summary button)

## 4. Source Classification & Medical Billing Accuracy Rules

Every citation and definition distinguishes among:
- **`official-guidance`** — Public statutory, regulatory, or standards organizations (CMS, HealthCare.gov, WHO, X12, HHS).
- **`educational-interpretation`** — Original plain-language synthesis explaining general workflow concepts.
- **`illustrative-example`** — Simplified fictional scenarios or arithmetic calculations.

**Mandatory Accuracy Rules:**
1. Never fabricate CPT, ICD-10-CM, or HCPCS code descriptions, reimbursement fee schedules, payer policies, or legal requirements.
2. Clearly flag demonstration/unverified lessons via `unverifiedSampleNotice`.
3. Explicitly specify `jurisdiction` and `effectiveDate` / `lastVerified` / `nextReview` dates so US rules are never misapplied to non-US healthcare systems.
4. Never enter or accept real patient records or Protected Health Information (PHI) in notes, examples, or interactive controls.

## 5. Admin Authoring & Editorial Lifecycle (`EditorialGovernance`)

Every lesson stores:
- `author` and `reviewer`
- `contentStatus`: `draft` → `in-review` → `approved` → `published` (plus `needs-verification` and `archived`)
- `version`, `lastVerified`, `nextReview`, optional `effectiveDate`, `changeNote`, and `reviewChecklistComplete`

This prepares the Learning Engine directly for future Admin drafting, peer-review queues, publishing controls, and version histories in Firestore or PostgreSQL.

## 6. Validation Rules (`src/utils/lessonValidation.ts`)

Running `validateAllEngineLessons()` verifies:
- Zero duplicate `lessonId` or `slug` values
- Presence of all required fields and all 5 explanation depth levels
- Zero broken `prerequisites`, `relatedLessons`, or `glossaryReferences`
- Zero dangling block references (`exampleId`, `tableId`, `diagramId`, `formulaId`, `resourceId`)

## 7. Medical Glossary Record Schema (`src/types/glossary.ts`)

Every `GlossaryRecord` contains:
- Identity: `id`, `slug`, `term`, optional `abbreviation`, `letter`, `altNames[]` (synonyms), optional `pronunciation`
- Classification: `taxonomyDomainIds[]`, `taxonomyCategoryIds[]`, `level`, `jurisdiction`, `payerApplicability[]`
- Explanations: `oneLineDefinition`, `beginnerExplanation`, `detailedExplanation`, `operationalContext`, `practicalExample`
- Cross-links: `relatedTermIds[]`, `linkedLessonIds[]`, `linkedLearningPathIds[]`
- Governance & Citations: `sources[]` (classified as `official-regulatory`, `standards-organization`, `educational-synthesis`, or `payer-guidance`), `jurisdictionNote`, `contentStatus` (`draft` | `review` | `verified` | `published`), `author`, `reviewer`, `lastVerifiedDate`, `nextReviewDate`

Regulated code sets (`ICD-10-CM`, `CPT`, `HCPCS Level II`) describe high-level administrative purpose only—no licensed code descriptions, fee schedules, or official coding rules are reproduced. Running `validateGlossaryRecords()` verifies 36 unique records with zero duplicate terms/aliases and zero broken cross-links.

## 8. Practical Training Lab Simulation Schema (`src/types/trainingLab.ts`)

Every `SimulationScenario` stores:
- Identity & Routing: `id`, `slug`, `number`, `title`, `categoryId` (linked to 1 of 21 `LAB_CATEGORIES`), `difficulty`, `estimatedMinutes`
- Educational Framing: `summary`, `introContext`, `instructions[]`, `learningObjectives[]`, `prerequisites[]`, `dataNotice`, `workflowDiagram`
- Fictional Record: `fictionalRecord` containing `title`, `disclaimer`, and optional `fields[]` / `table`
- Interactive Steps (`steps[]`): each step binds to one of 5 `LabSkillKey` metrics (`accuracy`, `sequence`, `missing-info`, `decision-making`, `operational-concepts`), `points`, `hint`, and a typed `SimulationStepTask` (`checklist-defects`, `form-fields`, `numeric-calc`, `single-choice`, `multi-select`, or `workflow-order`)
- Cross-References: `linkedLessonIds[]` (validated against `LEARNING_ENGINE_LESSONS`), `linkedGlossaryIds[]` (validated against `GLOSSARY_RECORDS`)

**Simulation Safety Rules:** Educational simulator only—no live payer links, no real claim transmission, zero real PHI, and placeholder service labels instead of fabricated official CPT/ICD-10-CM/HCPCS code descriptions. Running `validateTrainingLab()` verifies all 21 categories, all 8 simulations, unique IDs/slugs, and zero broken cross-references.

## 9. Assessment Engine & Question Schema (`src/types/assessment.ts`)

- **`Question`:** `id`, `type` (8 supported variants), `categoryId`, `taxonomyDomainId`, `topic`, `difficulty`, `marks`, `prompt`, optional `scenarioContext`, `options[]`, `matchingPairs[]`, validated `answerKey`, `explanation`, `commonMistake`, `learningObjective`, `relatedLessonIds[]`, `relatedGlossaryIds[]`, optional `relatedSimulationIds[]`, `sourceType`, `sourceNote`, `reviewStatus`, `lastVerified`, optional `isIllustrative`.
- **`Assessment`:** `id`, `slug`, `number`, `title`, `description`, `instructions[]`, `format` (8 reusable formats), `taxonomyDomainId`, `difficulty`, `difficultyLabel`, `estimatedMinutes`, `passingPercentage`, `totalMarks`, `selectionRules`, optional `timeLimitMinutes`, optional `maxAttempts`, `randomizeQuestions`, `randomizeOptions`, `feedbackMode`, `allowPracticeImmediateFeedback`, `status`, optional `certificateEligible`/`certificateTitle`, `sourceNote`, `reviewStatus`, `lastReviewed`.
- **`Certificate`:** `certificateId`, `learnerDisplayName`, `assessmentId`, `title`, `issuedAt`, `scorePercentage`, `gradeLabel`, `academyName`, `verificationNote`, and mandatory non-accreditation `disclaimer`.

**Scoring Policy Summary:** Multiple-choice, scenario, true/false, fill-in-the-blank (case-insensitive normalized), and numeric (inclusive tolerance) award full or zero marks. Partial credit applies to `multiple-select` (`(hits − 0.5 × falsePositives) / totalExpected`, clamped `[0, 1]`), `matching` (`matched / totalPairs`), and `workflow-sequencing` (`exactPositions / totalSteps`). Running `validateAssessmentBank()` verifies all **75 questions** and **5 assessments**.

## 10. Career Development & Job Readiness Schema (`src/types/career.ts`)

- **`DetailedCareerRole`:** `id`, `slug`, `number`, `title`, `track`, `levelBand` (`Beginner` | `Entry-Level` | `Intermediate` | `Senior` | `Leadership`), `marketScopes[]`, `jurisdictionNote`, `overview`, `typicalResponsibilities[]`, `dailyWorkflow[]`, `technicalSkills[]`, `softSkills[]`, `foundationalKnowledge[]`, `commonSoftwareSystems[]`, `kpis[]`, `entryRequirementsNote`, `typicalEntryPaths[]`, `experienceProgression[]`, validated cross-links (`relatedDomainIds`, `relatedPathwayIds`, `relatedLessonIds`, `relatedGlossaryIds`, `relatedSimulationIds`, `relatedAssessmentIds`, `recommendedSkillModuleIds`), `interviewTopics[]`, `status`, and `lastReviewed`.
- **`DetailedCareerPathway`:** `id`, `slug`, `title`, `summary`, `marketNote`, `targetAudience`, mandatory illustrative `disclaimer`, and ordered `stages[]` linking roles, skills, lessons, simulations, assessments, and milestones.
- **`ProfessionalSkillModule`:** `id`, `slug`, `number`, `title`, `category`, `difficulty`, `estimatedMinutes`, `whyItMatters`, `corePrinciples[]`, `practicalExamples[]` (weak vs. strong), `scenarioExercise` (prompt, sample strong response, checklist), `keyTakeaways[]`, and validated cross-links.
- **`InterviewQuestion`:** `id`, `category` (12 supported topics), `difficulty`, `roleIds[]`, `question`, `whatItTests`, `keyConcepts[]`, `exampleAnswer`, `commonMistakes[]`, and lesson/glossary references.
- **`ARCallingScenario`:** fictional educational scripts across 7 inquiry types with `educationalDisclaimer`, `prepChecklist[]`, `sampleOpening`, `questionStructures[]`, `sampleScript[]`, `documentationTemplate[]`, `outcomeExercisePrompt`, `expectedNextAction`, and `commonMistakes[]`.
- **`ResumeGuideTemplate`:** role-specific resume guidance with `fictionalSampleProfile`, editable blank `sections[]` (never pre-populated with fabricated learner jobs), `reviewChecklist[]`, and review status.
- **Accuracy & Ethics Rules:** Never fabricate salary figures, active job counts, guaranteed promotions, universal degree/credential requirements, or learner employment history. Clearly distinguish US RCM from international systems and remote/outsourcing markets (including Pakistan). All readiness results carry an explicit educational self-assessment disclaimer.

## 11. Grounded AI Tutor Retrieval Schema (`src/types/tutor.ts`, `src/utils/tutorRetrieval.ts`)

Every indexed knowledge chunk exposed to the AI Tutor carries:
- `id`, `sourceType` (`lesson` | `lesson-section` | `glossary` | `taxonomy-domain` | `taxonomy-concept` | `learning-path` | `training-simulation` | `assessment` | `career-resource` | `library-reference`)
- `title`, `excerpt`, `route`
- `jurisdiction`, `difficulty` (optional), `verificationTier` (`verified` | `published` | `educational-sample` | `draft`), `lastVerifiedDate` (optional)
- Ranking score computed dynamically via query token/phrase matching, verification-tier weighting (`verified: 1.35`, `published: 1.2`, `educational-sample: 1.0`, `draft: 0.55`), and jurisdiction affinity boosts.

**Grounding & Refusal Rules:** Responses must cite returned Academy chunks, distinguish official/verified guidance from educational samples, refuse to invent CPT/ICD-10-CM/HCPCS code descriptions, fee schedules, payer policies, legal advice, or employment guarantees, and reject PHI or patient-specific medical advice prompts before invoking any language model.

## 12. Admin CMS Governance & Source Registry Schema (`src/types/cms.ts`)

- **`CmsGovernanceRecord`:** `id`, `slug`, `contentType`, `title`, `summary`, `body`, `route`, `isCustomRecord`, `author`, `assignedReviewer`, `stage` (`draft` | `editorial-review` | `technical-verification` | `approved` | `published` | `revision-requested` | `rejected` | `archived` | `scheduled-for-review`), `sensitivity` (`standard` | `time-sensitive` | `regulatory` | `payer-specific`), `jurisdiction` (`Global` | `United States` | `US Medicare` | `US Medicaid` | `US Commercial` | `US Professional & Institutional` | `Comparative` | `International` | `Pakistan / Remote Market`), `effectiveDate`, `createdAt`, `lastModifiedAt`, `lastVerifiedAt`, `nextReviewDate`, `version`, `changeSummary`, `reviewerComments`, `sourceIds[]`, `includeInAiTutor`, `approvalHistory[]`, `versions[]`.
- **`SourceRegistryRecord`:** `id`, `organization`, `title`, `officialUrl`, `category` (8 authoritative categories), `jurisdiction`, `publicationDate`, `effectiveDate`, `lastAccessedDate`, `lastVerifiedDate`, `urlCheckStatus` (`not-checked` | `reachable` | `unreachable` | `http-error`), `reliability` (starts `unclassified`), `verificationStatus` (starts `pending-review`), `assignedReviewer`, `reviewNotes`, `applicableRecordIds[]`, `active`.
- **Governance Rules:** Existing references imported from demo data are never automatically labeled `verified-by-human` or `authoritative-primary`. Restoring an older version always creates a new `draft` snapshot requiring approval before republishing. Regulatory/payer-specific items require explicit jurisdiction labeling, effective dates, and shorter review intervals.

## 13. Curriculum Coverage Matrix Schema (`src/types/curriculum.ts`)

- **`CurriculumDomainPlan`:** `domainId` (`md-01`..`md-37`), `sequenceOrder` (`1..37`), `stageId` (`stage-1`..`stage-7`), `displayLabel`, `description`, `learningPurpose`, `subdomains[]`, `prerequisiteDomainIds[]`, `plannedLearningOutcomes[]`, `plannedLessonCount`, `mappedLessonIds[]`, `mappedAssessmentIds[]`, `mappedSimulationIds[]`, optional `statusOverride`, `priority` (`P0-Foundational`..`P3-Specialized`), `jurisdiction`, `payerApplicability[]`, `sourceRequirements[]`, `editorialReviewStatus`, `technicalReviewStatus`, `lastReviewedDate`, `nextReviewDate`, `authorOwner`, `reviewerOwner`.
- **Coverage Status Definitions:** `not-started`, `planned`, `in-progress`, `draft`, `editorial-review`, `technical-verification`, `approved`, `published`, `needs-revision`. Planned or draft items are never counted inside `publishedLessonCount` or `completionPercent`.
- **Jurisdiction Separation:** US multi-payer rules, Medicare/Medicaid, commercial plans, and professional (`CMS-1500`) vs. institutional (`UB-04`) billing remain explicitly labeled United States-specific and never generalized globally or to Pakistan-specific markets.


