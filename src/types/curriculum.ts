/**
 * Curriculum Expansion Engine types linking the 37-domain Master Knowledge
 * Taxonomy to the Universal Learning Engine, CMS workflow, and AI Tutor.
 */

export type CurriculumStatus =
  | 'not-started'
  | 'planned'
  | 'in-progress'
  | 'draft'
  | 'editorial-review'
  | 'technical-verification'
  | 'approved'
  | 'published'
  | 'needs-revision';

export const CURRICULUM_STATUS_LABELS: Record<CurriculumStatus, string> = {
  'not-started': 'Not Started',
  planned: 'Planned',
  'in-progress': 'In Progress',
  draft: 'Draft',
  'editorial-review': 'Editorial Review',
  'technical-verification': 'Technical Verification',
  approved: 'Approved',
  published: 'Published',
  'needs-revision': 'Needs Revision',
};

export type CurriculumStageId =
  | 'stage-1'
  | 'stage-2'
  | 'stage-3'
  | 'stage-4'
  | 'stage-5'
  | 'stage-6'
  | 'stage-7';

export interface CurriculumStageMeta {
  id: CurriculumStageId;
  order: number;
  title: string;
  description: string;
  domainIds: string[];
}

export type DevelopmentPriority = 'P0-Foundational' | 'P1-Core' | 'P2-Operational' | 'P3-Specialized';

export interface CurriculumDomainPlan {
  domainId: string; // matches MasterDomain.id (md-01..md-37) — never renamed or merged
  sequenceOrder: number; // 1..37 recommended learning order
  stageId: CurriculumStageId;
  displayLabel: string; // concise curriculum sequence label
  description: string;
  learningPurpose: string;
  subdomains: string[];
  prerequisiteDomainIds: string[];
  plannedLearningOutcomes: string[];
  plannedLessonCount: number;
  mappedLessonIds: string[]; // live UniversalLessonRecord IDs assigned to this domain curriculum track
  mappedAssessmentIds: string[];
  mappedSimulationIds: string[];
  statusOverride?: CurriculumStatus; // optional admin plan override (never inflates published lesson count)
  priority: DevelopmentPriority;
  jurisdiction: string;
  payerApplicability: string[];
  sourceRequirements: string[];
  editorialReviewStatus: 'not-started' | 'pending' | 'in-review' | 'approved';
  technicalReviewStatus: 'not-started' | 'pending' | 'in-review' | 'verified';
  lastReviewedDate: string | null;
  nextReviewDate: string | null;
  authorOwner: string;
  reviewerOwner: string;
}

export interface ComputedDomainCoverage {
  plan: CurriculumDomainPlan;
  domainTitle: string;
  domainSlug: string;
  departmentGroup: string;
  taxonomyConceptsCount: number;
  existingLessonCount: number; // published + draft + in-review
  publishedLessonCount: number;
  draftLessonCount: number;
  awaitingReviewLessonCount: number;
  completionPercent: number; // strictly published / planned
  derivedStatus: CurriculumStatus;
  missingPrerequisites: string[];
  hasSourceGap: boolean;
}

export interface CurriculumValidationIssue {
  id: string;
  severity: 'error' | 'warning';
  code: string;
  domainId?: string;
  lessonId?: string;
  message: string;
}

export interface CurriculumValidationReport {
  valid: boolean;
  totalDomains: number;
  totalStages: number;
  totalPlannedLessons: number;
  totalPublishedLessons: number;
  totalDraftOrReviewLessons: number;
  domainsWithPublishedContent: number;
  domainsNotStartedOrPlanned: number;
  errorCount: number;
  warningCount: number;
  issues: CurriculumValidationIssue[];
}

export interface CurriculumSyncAdapter {
  loadOverrides(): Promise<Record<string, Partial<CurriculumDomainPlan>> | null>;
  saveOverrides(overrides: Record<string, Partial<CurriculumDomainPlan>>): Promise<void>;
}
