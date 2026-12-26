export type ExplanationLevel =
  | 'simple'
  | 'beginner'
  | 'intermediate'
  | 'professional'
  | 'expert';

export type LessonType =
  | 'concept'
  | 'terminology'
  | 'process'
  | 'coding-system'
  | 'regulatory-overview'
  | 'payer-policy'
  | 'calculation'
  | 'software-tutorial'
  | 'case-study'
  | 'practical-exercise'
  | 'professional-skill';

export type LessonDifficulty =
  | 'Absolute Beginner'
  | 'Beginner'
  | 'Intermediate'
  | 'Advanced'
  | 'Expert';

export type ContentStatus =
  | 'draft'
  | 'in-review'
  | 'approved'
  | 'published'
  | 'needs-verification'
  | 'archived';

export type SourceClassification =
  | 'official-guidance'
  | 'educational-interpretation'
  | 'illustrative-example';

export type DiagramKind =
  | 'rcm-lifecycle'
  | 'billing-vs-coding'
  | 'claim-flow'
  | 'payer-decision-tree'
  | 'cost-share-comparison'
  | 'anatomical-planes-directions'
  | 'body-organization-levels'
  | 'charge-capture-to-entry'
  | 'documentation-to-claim'
  | 'professional-vs-institutional-claim'
  | 'clearinghouse-routing-flow'
  | 'claim-scrubbing-correction-lifecycle'
  | 'edi-acknowledgement-lifecycle'
  | 'payment-posting-lifecycle'
  | 'eob-vs-era-comparison'
  | 'payment-reconciliation-workflow'
  | 'ar-aging-followup-workflow'
  | 'denial-investigation-lifecycle'
  | 'appeal-reconsideration-workflow'
  | 'prior-auth-workflow'
  | 'credentialing-enrollment-lifecycle'
  | 'us-payer-landscape-comparison'
  | 'specialty-payer-pathway'
  | 'hipaa-cia-safeguards'
  | 'privacy-incident-vs-breach'
  | 'fwa-intent-spectrum'
  | 'audit-qa-remediation-loop'
  | 'rcm-ops-workflow-map'
  | 'handoff-workqueue-lifecycle'
  | 'kpi-data-source-map'
  | 'ar-aging-distribution-chart'
  | 'denial-trend-rca-loop'
  | 'management-dashboard-decision-cycle'
  | 'ehr-pm-billing-ecosystem'
  | 'encounter-to-claim-data-flow'
  | 'clearinghouse-payer-connectivity'
  | 'automation-rpa-ai-spectrum'
  | 'idp-document-lifecycle'
  | 'hitl-ai-decision-workflow'
  | 'rcm-automation-governance-cycle'
  | 'specialty-workflow-comparison'
  | 'professional-vs-facility-relationship'
  | 'cms1500-vs-ub04-conceptual'
  | 'inpatient-vs-outpatient-rcm'
  | 'telehealth-service-to-claim'
  | 'lab-order-result-billing-flow'
  | 'radiology-surgical-rcm-flow'
  | 'ancillary-service-integration-map'
  | 'intl-healthcare-financing-comparison'
  | 'public-vs-private-financing'
  | 'intl-healthcare-admin-comparison'
  | 'global-rcm-career-pathway'
  | 'rcm-department-org-structure'
  | 'rcm-leadership-dashboard-concept'
  | 'rcm-transformation-lifecycle'
  | 'rcm-consulting-workflow';

export interface LessonCitation {
  id: string;
  title: string;
  publisher: string;
  url?: string;
  classification: SourceClassification;
  jurisdiction: string;
  effectiveDate?: string;
  lastVerified?: string;
  notes?: string;
}

export interface ExplanationDepthSet {
  simple: {
    heading: string;
    body: string;
    analogy?: string;
  };
  beginner: {
    heading: string;
    body: string;
    keyPoints: string[];
  };
  intermediate: {
    heading: string;
    body: string;
    keyPoints: string[];
  };
  professional: {
    heading: string;
    body: string;
    operationalFocus: string[];
  };
  expert: {
    heading: string;
    body: string;
    strategicConsiderations: string[];
  };
}

export interface ComparisonTableData {
  id: string;
  caption: string;
  headers: string[];
  rows: string[][];
  footnote?: string;
}

export interface WorkflowStep {
  stepNumber: string;
  title: string;
  owner: string;
  description: string;
  output?: string;
}

export interface WorkedExampleData {
  id: string;
  title: string;
  scenarioLabel: string;
  context: string;
  steps: { label: string; detail: string }[];
  outcome: string;
  educationalNote: string;
}

export interface FormulaVariable {
  symbol: string;
  label: string;
  description: string;
}

export interface FormulaData {
  id: string;
  title: string;
  expression: string;
  variables: FormulaVariable[];
  workedExample: {
    label: string;
    inputs: { label: string; value: string }[];
    calculationSteps: string[];
    result: string;
    interpretation: string;
  };
  disclaimer: string;
}

export interface InteractiveCalculatorField {
  key: string;
  label: string;
  defaultValue: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
}

export interface DiagramData {
  id: string;
  kind: DiagramKind;
  title: string;
  description: string;
  caption: string;
  accessibleSummary: string;
}

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  category: string;
}

export interface KnowledgeCheckQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: LessonDifficulty;
}

export interface DownloadableResourcePlaceholder {
  id: string;
  title: string;
  format: string;
  description: string;
  plannedMilestone: string;
}

export type LessonContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; title?: string; items: string[]; ordered?: boolean }
  | { type: 'definition'; term: string; definition: string; sourceClassification: SourceClassification }
  | { type: 'explanation'; title: string; body: string; collapsible?: boolean; defaultOpen?: boolean }
  | { type: 'professional-note'; title: string; body: string }
  | { type: 'warning-compliance'; title: string; body: string; jurisdictionNote?: string }
  | { type: 'worked-example'; exampleId: string }
  | { type: 'comparison-table'; tableId: string }
  | { type: 'numbered-workflow'; title?: string; steps: WorkflowStep[] }
  | { type: 'diagram'; diagramId: string }
  | { type: 'formula'; formulaId: string }
  | { type: 'glossary-ref'; termIds: string[] }
  | { type: 'related-links'; items: { label: string; description: string; to: string }[] }
  | { type: 'common-mistakes'; items: { mistake: string; reality: string }[] }
  | { type: 'best-practices'; items: { practice: string; reason: string }[] }
  | { type: 'key-takeaways'; items: string[] }
  | { type: 'download-placeholder'; resourceId: string };

export interface LessonSection {
  id: string;
  title: string;
  subtitle?: string;
  blocks: LessonContentBlock[];
}

export interface EditorialGovernance {
  author: string;
  reviewer: string;
  contentStatus: ContentStatus;
  version: string;
  lastVerified: string;
  nextReview: string;
  effectiveDate?: string;
  changeNote: string;
  reviewChecklistComplete: boolean;
}

export interface UniversalLessonRecord {
  lessonId: string;
  slug: string;
  title: string;
  summary: string;
  lessonType: LessonType;
  taxonomy: {
    domainId: string;
    domainSlug: string;
    domainTitle: string;
    departmentGroup: string;
    categoryId?: string;
    topicId?: string;
    conceptIds: string[];
  };
  difficulty: LessonDifficulty;
  estimatedDurationMinutes: number;
  oneLineDefinition: string;
  learningObjectives: string[];
  whatYouShouldStudyFirst: string;
  whatComesNext: string;
  prerequisites: string[]; // lessonIds
  previousLessonId?: string;
  nextLessonId?: string;
  explanations: ExplanationDepthSet;
  sections: LessonSection[];
  examples: WorkedExampleData[];
  tables: ComparisonTableData[];
  diagrams: DiagramData[];
  formulas: FormulaData[];
  glossaryReferences: string[]; // term IDs from GLOSSARY_TERMS
  terminologyHighlights: { abbr: string; term: string; glossaryId?: string; note: string }[];
  relatedLessons: string[]; // lessonIds
  assessmentReferences: string[]; // quiz/case IDs
  flashcards: FlashcardItem[];
  knowledgeChecks: KnowledgeCheckQuestion[];
  downloadableResources: DownloadableResourcePlaceholder[];
  citations: LessonCitation[];
  jurisdiction: string;
  payerApplicability: string[];
  unverifiedSampleNotice?: string;
  governance: EditorialGovernance;
}

export interface LessonValidationResult {
  valid: boolean;
  totalLessons: number;
  totalSections: number;
  totalFlashcards: number;
  totalKnowledgeChecks: number;
  totalDiagrams: number;
  totalTables: number;
  totalFormulas: number;
  duplicateLessonIds: string[];
  duplicateSlugs: string[];
  missingRequiredFields: { lessonId: string; field: string }[];
  brokenPrerequisites: { lessonId: string; missingId: string }[];
  brokenRelatedLessons: { lessonId: string; missingId: string }[];
  brokenGlossaryRefs: { lessonId: string; termId: string }[];
  brokenBlockReferences: { lessonId: string; sectionId: string; refType: string; refId: string }[];
}

/**
 * Abstraction interface prepared for future authenticated cloud sync
 * (e.g., Firebase Firestore / PostgreSQL API) without changing UI components.
 */
export interface ProgressSyncAdapter {
  readonly mode: 'local-demo' | 'cloud-sync';
  loadState(): Promise<unknown | null>;
  saveState(state: unknown): Promise<void>;
}

export const LESSON_TYPE_LABELS: Record<LessonType, string> = {
  concept: 'Concept Lesson',
  terminology: 'Terminology Lesson',
  process: 'Process Lesson',
  'coding-system': 'Coding System Overview',
  'regulatory-overview': 'Regulatory Overview',
  'payer-policy': 'Payer Policy Overview',
  calculation: 'Calculation Lesson',
  'software-tutorial': 'Software Tutorial',
  'case-study': 'Case Study',
  'practical-exercise': 'Practical Exercise',
  'professional-skill': 'Professional Skill',
};

export const CONTENT_STATUS_LABELS: Record<ContentStatus, string> = {
  draft: 'Draft',
  'in-review': 'In Review',
  approved: 'Approved',
  published: 'Published (Sample)',
  'needs-verification': 'Needs Verification',
  archived: 'Archived',
};

export const SOURCE_CLASSIFICATION_LABELS: Record<SourceClassification, string> = {
  'official-guidance': 'Official Guidance',
  'educational-interpretation': 'Educational Interpretation',
  'illustrative-example': 'Illustrative Example',
};

export const EXPLANATION_LEVEL_META: {
  id: ExplanationLevel;
  label: string;
  shortLabel: string;
  audience: string;
}[] = [
  { id: 'simple', label: 'Simple Explanation', shortLabel: 'Simple', audience: 'Everyday analogy — zero jargon' },
  { id: 'beginner', label: 'Beginner Explanation', shortLabel: 'Beginner', audience: 'First-time learners & students' },
  { id: 'intermediate', label: 'Intermediate Explanation', shortLabel: 'Intermediate', audience: 'Billing coordinators & specialists' },
  { id: 'professional', label: 'Professional Explanation', shortLabel: 'Professional', audience: 'Active RCM & coding staff' },
  { id: 'expert', label: 'Expert Insights', shortLabel: 'Expert', audience: 'Auditors, leads & revenue directors' },
];
