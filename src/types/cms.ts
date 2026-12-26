/**
 * Centralized Admin CMS, Editorial Workflow, Source Registry,
 * Version Control, and RBAC Governance types for Global RCM Academy.
 */

export type StaffRole =
  | 'super-admin'
  | 'content-admin'
  | 'editor'
  | 'reviewer'
  | 'author'
  | 'auditor'
  | 'editorial-reviewer'
  | 'technical-verifier'
  | 'publisher';

export const STAFF_ROLE_LABELS: Record<StaffRole, string> = {
  'super-admin': 'Super Admin',
  'content-admin': 'Content Administrator',
  editor: 'Editor',
  reviewer: 'Reviewer',
  author: 'Author',
  auditor: 'Auditor',
  'editorial-reviewer': 'Editorial Reviewer',
  'technical-verifier': 'Technical Verifier',
  publisher: 'Publisher',
};

export type CmsPermission =
  | 'content:create'
  | 'content:edit'
  | 'content:submit-review'
  | 'content:editorial-review'
  | 'content:technical-verify'
  | 'content:approve'
  | 'content:publish'
  | 'content:archive'
  | 'version:restore'
  | 'source:manage'
  | 'source:verify'
  | 'ai:sync'
  | 'settings:manage'
  | 'audit:read'
  | 'backup:manage';

export const ROLE_PERMISSIONS: Record<StaffRole, readonly CmsPermission[]> = {
  'super-admin': [
    'content:create',
    'content:edit',
    'content:submit-review',
    'content:editorial-review',
    'content:technical-verify',
    'content:approve',
    'content:publish',
    'content:archive',
    'version:restore',
    'source:manage',
    'source:verify',
    'ai:sync',
    'settings:manage',
    'audit:read',
    'backup:manage',
  ],
  'content-admin': [
    'content:create',
    'content:edit',
    'content:submit-review',
    'content:editorial-review',
    'content:approve',
    'content:archive',
    'version:restore',
    'source:manage',
    'ai:sync',
    'settings:manage',
    'audit:read',
    'backup:manage',
  ],
  editor: ['content:create', 'content:edit', 'content:submit-review', 'source:manage', 'version:restore'],
  reviewer: ['content:editorial-review', 'content:technical-verify', 'source:verify'],
  author: ['content:create', 'content:edit', 'content:submit-review', 'source:manage'],
  auditor: ['audit:read'],
  'editorial-reviewer': ['content:editorial-review', 'source:verify'],
  'technical-verifier': ['content:technical-verify', 'source:verify'],
  publisher: ['content:approve', 'content:publish', 'content:archive', 'version:restore', 'ai:sync'],
};

export function hasCmsPermission(role: StaffRole, permission: CmsPermission): boolean {
  return ROLE_PERMISSIONS[role].includes(permission);
}

export type CmsWorkflowStage =
  | 'draft'
  | 'editorial-review'
  | 'technical-verification'
  | 'approved'
  | 'published'
  | 'revision-requested'
  | 'rejected'
  | 'archived'
  | 'scheduled-for-review';

export const WORKFLOW_STAGE_LABELS: Record<CmsWorkflowStage, string> = {
  draft: 'Draft',
  'editorial-review': 'Editorial Review',
  'technical-verification': 'Technical Verification',
  approved: 'Approved',
  published: 'Published',
  'revision-requested': 'Revision Requested',
  rejected: 'Rejected',
  archived: 'Archived',
  'scheduled-for-review': 'Scheduled for Review',
};

export type CmsContentType =
  | 'taxonomy-domain'
  | 'taxonomy-concept'
  | 'course'
  | 'learning-path'
  | 'module'
  | 'lesson'
  | 'glossary'
  | 'library-resource'
  | 'training-simulation'
  | 'assessment'
  | 'assessment-question'
  | 'career-role'
  | 'career-pathway'
  | 'interview-question'
  | 'professional-skill'
  | 'ai-tutor-source';

export const CMS_CONTENT_TYPE_LABELS: Record<CmsContentType, string> = {
  'taxonomy-domain': 'Master Taxonomy Domain',
  'taxonomy-concept': 'Taxonomy Concept',
  course: 'Course',
  'learning-path': 'Learning Path',
  module: 'Course Module',
  lesson: 'Lesson',
  glossary: 'Glossary Term',
  'library-resource': 'Knowledge Library Resource',
  'training-simulation': 'Training Lab Simulation',
  assessment: 'Assessment',
  'assessment-question': 'Assessment Question',
  'career-role': 'Career Role',
  'career-pathway': 'Career Pathway',
  'interview-question': 'Interview Question',
  'professional-skill': 'Professional Skill Module',
  'ai-tutor-source': 'AI Tutor Knowledge Source',
};

export type CmsJurisdictionScope =
  | 'Global'
  | 'United States'
  | 'US Medicare'
  | 'US Medicaid'
  | 'US Commercial'
  | 'US Professional & Institutional'
  | 'Comparative'
  | 'International'
  | 'Pakistan / Remote Market';

export const CMS_JURISDICTION_OPTIONS: CmsJurisdictionScope[] = [
  'Global',
  'United States',
  'US Medicare',
  'US Medicaid',
  'US Commercial',
  'US Professional & Institutional',
  'Comparative',
  'International',
  'Pakistan / Remote Market',
];

export type ContentSensitivity = 'standard' | 'time-sensitive' | 'regulatory' | 'payer-specific';

export interface CmsApprovalEvent {
  id: string;
  timestamp: string;
  actorName: string;
  actorRole: StaffRole;
  fromStage: CmsWorkflowStage;
  toStage: CmsWorkflowStage;
  comment: string;
}

export interface CmsVersionSnapshot {
  version: string;
  savedAt: string;
  editorName: string;
  editorRole: StaffRole;
  reviewerName?: string;
  stage: CmsWorkflowStage;
  changeSummary: string;
  snapshot: {
    title: string;
    summary: string;
    body: string;
    jurisdiction: CmsJurisdictionScope;
    effectiveDate?: string;
    sourceIds: string[];
  };
}

export interface CmsGovernanceRecord {
  id: string; // matches underlying source record ID when wrapping existing content
  slug: string;
  contentType: CmsContentType;
  title: string;
  summary: string;
  body: string; // editable draft/override body for custom records or preview summary
  route?: string;
  isCustomRecord: boolean; // true for CMS-created records; false for governance wrappers on live seed data
  author: string;
  assignedReviewer: string;
  stage: CmsWorkflowStage;
  sensitivity: ContentSensitivity;
  jurisdiction: CmsJurisdictionScope;
  payerSpecificNote?: string;
  effectiveDate?: string;
  createdAt: string;
  lastModifiedAt: string;
  lastVerifiedAt: string | null;
  nextReviewDate: string;
  version: string;
  changeSummary: string;
  reviewerComments: string;
  sourceIds: string[];
  includeInAiTutor: boolean;
  approvalHistory: CmsApprovalEvent[];
  versions: CmsVersionSnapshot[];
}

export type SourceRegistryCategory =
  | 'government-regulatory'
  | 'official-healthcare-org'
  | 'professional-association'
  | 'official-coding-resource'
  | 'medicare-mac'
  | 'standards-organization'
  | 'academic-educational'
  | 'industry-publication';

export const SOURCE_CATEGORY_LABELS: Record<SourceRegistryCategory, string> = {
  'government-regulatory': 'Government & Regulatory Agency',
  'official-healthcare-org': 'Official Healthcare Organization',
  'professional-association': 'Professional Association',
  'official-coding-resource': 'Official Coding Resource',
  'medicare-mac': 'Medicare Administrative Contractor (MAC)',
  'standards-organization': 'Healthcare Standards Organization',
  'academic-educational': 'Academic & Educational Publication',
  'industry-publication': 'Industry Publication',
};

export type SourceReliabilityTier =
  | 'unclassified'
  | 'authoritative-primary'
  | 'recognized-standard'
  | 'educational-secondary'
  | 'needs-review';

export const SOURCE_RELIABILITY_LABELS: Record<SourceReliabilityTier, string> = {
  unclassified: 'Unclassified (Pending Human Review)',
  'authoritative-primary': 'Authoritative Primary Source',
  'recognized-standard': 'Recognized Standards / Association',
  'educational-secondary': 'Educational / Secondary Reference',
  'needs-review': 'Flagged — Needs Authority Review',
};

export type SourceVerificationStatus =
  | 'unverified'
  | 'pending-review'
  | 'verified-by-human'
  | 'needs-reverification'
  | 'broken-or-inaccessible'
  | 'retired';

export const SOURCE_VERIFICATION_LABELS: Record<SourceVerificationStatus, string> = {
  unverified: 'Unverified',
  'pending-review': 'Pending Review',
  'verified-by-human': 'Verified by Reviewer',
  'needs-reverification': 'Needs Re-verification',
  'broken-or-inaccessible': 'Broken / Inaccessible',
  retired: 'Retired',
};

export interface SourceRegistryRecord {
  id: string;
  organization: string;
  title: string;
  officialUrl: string;
  category: SourceRegistryCategory;
  jurisdiction: CmsJurisdictionScope;
  publicationDate?: string;
  effectiveDate?: string;
  lastAccessedDate: string | null;
  lastVerifiedDate: string | null;
  urlCheckStatus: 'not-checked' | 'reachable' | 'unreachable' | 'http-error';
  urlCheckHttpCode?: number;
  urlCheckedAt?: string;
  reliability: SourceReliabilityTier;
  verificationStatus: SourceVerificationStatus;
  assignedReviewer: string;
  reviewNotes: string;
  applicableRecordIds: string[];
  active: boolean;
  updatedAt: string;
}

export interface ReviewIntervalConfig {
  contentType: CmsContentType;
  standardDays: number;
  timeSensitiveDays: number;
  regulatoryDays: number;
  payerSpecificDays: number;
}

export interface CmsValidationIssue {
  id: string;
  severity: 'error' | 'warning';
  code: string;
  source: string;
  recordId?: string;
  field?: string;
  message: string;
  fixAction: string;
}

export interface CmsValidationReport {
  generatedAt: string;
  valid: boolean;
  errorCount: number;
  warningCount: number;
  issues: CmsValidationIssue[];
  validatorSummary: {
    name: string;
    valid: boolean;
    details: string;
  }[];
}

export interface CmsNotification {
  id: string;
  kind: 'review-overdue' | 'review-upcoming' | 'approval-pending' | 'broken-source' | 'ai-sync' | 'info';
  title: string;
  message: string;
  createdAt: string;
  linkedRecordId?: string;
  dismissed: boolean;
}

export interface CmsState {
  schemaVersion: string;
  activeStaffRole: StaffRole;
  actorDisplayName: string;
  records: CmsGovernanceRecord[];
  sources: SourceRegistryRecord[];
  reviewIntervals: ReviewIntervalConfig[];
  notifications: CmsNotification[];
  lastAiSyncAt: string | null;
  lastAiSyncStatus: string;
  updatedAt: string;
}

export interface TutorGovernanceOverlay {
  excludedRecordIds: string[];
  verifiedRecordIds: string[];
  archivedSourceIds: string[];
  lastReindexedAt: string;
  sourceNote: string;
}

export interface CmsSyncAdapter {
  loadState(): Promise<CmsState | null>;
  saveState(state: CmsState): Promise<void>;
}
