import { INITIAL_ASSESSMENTS, INITIAL_QUESTIONS } from '../data/assessments';
import {
  DETAILED_CAREER_PATHWAYS,
  DETAILED_CAREER_ROLES,
  INTERVIEW_QUESTIONS,
  PROFESSIONAL_SKILL_MODULES,
} from '../data/career';
import { COURSES, LEARNING_PATHS, LESSONS } from '../data/courses';
import { GLOSSARY_RECORDS } from '../data/glossary';
import { LEARNING_ENGINE_LESSONS } from '../data/lessons';
import { LIBRARY_RESOURCES } from '../data/library';
import { MASTER_DOMAINS, TAXONOMY_CONCEPTS } from '../data/taxonomy';
import { TRAINING_SIMULATIONS } from '../data/trainingLab';
import { ALL_TUTOR_SOURCE_TYPES, TUTOR_SOURCE_LABELS } from './tutorRetrieval';
import {
  hasCmsPermission,
  type CmsContentType,
  type CmsGovernanceRecord,
  type CmsJurisdictionScope,
  type CmsPermission,
  type CmsWorkflowStage,
  type ContentSensitivity,
  type ReviewIntervalConfig,
  type SourceRegistryCategory,
  type SourceRegistryRecord,
  type StaffRole,
} from '../types/cms';

export const WORKFLOW_ALLOWED_TRANSITIONS: Record<CmsWorkflowStage, CmsWorkflowStage[]> = {
  draft: ['editorial-review', 'archived'],
  'editorial-review': ['technical-verification', 'revision-requested', 'rejected'],
  'technical-verification': ['approved', 'revision-requested', 'rejected'],
  approved: ['published', 'revision-requested', 'archived'],
  published: ['scheduled-for-review', 'revision-requested', 'archived'],
  'revision-requested': ['draft', 'editorial-review', 'archived'],
  rejected: ['draft', 'archived'],
  'scheduled-for-review': ['editorial-review', 'technical-verification', 'published', 'archived'],
  archived: ['draft'],
};

export function getRequiredPermissionForTransition(to: CmsWorkflowStage): CmsPermission {
  switch (to) {
    case 'draft':
      return 'content:edit';
    case 'editorial-review':
      return 'content:submit-review';
    case 'technical-verification':
      return 'content:editorial-review';
    case 'approved':
      return 'content:technical-verify';
    case 'published':
      return 'content:publish';
    case 'revision-requested':
    case 'rejected':
      return 'content:editorial-review';
    case 'scheduled-for-review':
      return 'content:editorial-review';
    case 'archived':
      return 'content:archive';
  }
}

export function canTransitionStage(
  from: CmsWorkflowStage,
  to: CmsWorkflowStage,
  role: StaffRole
): { allowed: boolean; reason?: string } {
  if (from === to) {
    return { allowed: false, reason: 'Record is already in this stage.' };
  }
  const legal = WORKFLOW_ALLOWED_TRANSITIONS[from] ?? [];
  if (!legal.includes(to)) {
    return {
      allowed: false,
      reason: `Cannot move directly from "${from}" to "${to}". Follow the approval lifecycle: Draft → Editorial Review → Technical Verification → Approved → Published.`,
    };
  }
  const perm = getRequiredPermissionForTransition(to);
  // Super Admin can perform any legal workflow step; others must hold the exact permission
  if (role !== 'super-admin' && !hasCmsPermission(role, perm)) {
    return {
      allowed: false,
      reason: `Role "${role}" lacks "${perm}" permission required to transition to "${to}".`,
    };
  }
  return { allowed: true };
}

export function bumpVersion(current: string, isMajorPublish = false): string {
  const parts = current.split('.').map((n) => Number(n));
  if (parts.length !== 2 || parts.some((n) => Number.isNaN(n))) return isMajorPublish ? '1.0' : '0.2';
  const [major, minor] = parts;
  if (isMajorPublish) {
    return major < 1 ? '1.0' : `${major + 1}.0`;
  }
  return `${major}.${minor + 1}`;
}

export function addDaysIso(baseIso: string, days: number): string {
  const d = new Date(baseIso);
  if (Number.isNaN(d.getTime())) return new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function isDateOverdue(dateStr: string | undefined | null, now = new Date()): boolean {
  if (!dateStr) return false;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return false;
  return parsed.getTime() < now.setHours(0, 0, 0, 0);
}

export function isDateUpcoming(
  dateStr: string | undefined | null,
  withinDays = 30,
  now = new Date()
): boolean {
  if (!dateStr) return false;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return false;
  const todayMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const diffDays = (parsed.getTime() - todayMs) / 86_400_000;
  return diffDays >= 0 && diffDays <= withinDays;
}

export function normalizeJurisdiction(input?: string): CmsJurisdictionScope {
  const s = (input ?? '').toLowerCase();
  if (s.includes('pakistan')) return 'Pakistan / Remote Market';
  if (s.includes('medicare')) return 'US Medicare';
  if (s.includes('medicaid')) return 'US Medicaid';
  if (s.includes('commercial')) return 'US Commercial';
  if (s.includes('international')) return 'International';
  if (s.includes('comparative')) return 'Comparative';
  if (s.includes('united states') || s === 'us') return 'United States';
  return 'Global';
}

export const DEFAULT_REVIEW_INTERVALS: ReviewIntervalConfig[] = [
  { contentType: 'taxonomy-domain', standardDays: 365, timeSensitiveDays: 180, regulatoryDays: 90, payerSpecificDays: 60 },
  { contentType: 'taxonomy-concept', standardDays: 365, timeSensitiveDays: 180, regulatoryDays: 90, payerSpecificDays: 60 },
  { contentType: 'course', standardDays: 365, timeSensitiveDays: 180, regulatoryDays: 120, payerSpecificDays: 90 },
  { contentType: 'learning-path', standardDays: 365, timeSensitiveDays: 180, regulatoryDays: 120, payerSpecificDays: 90 },
  { contentType: 'module', standardDays: 365, timeSensitiveDays: 180, regulatoryDays: 120, payerSpecificDays: 90 },
  { contentType: 'lesson', standardDays: 270, timeSensitiveDays: 120, regulatoryDays: 90, payerSpecificDays: 60 },
  { contentType: 'glossary', standardDays: 365, timeSensitiveDays: 180, regulatoryDays: 90, payerSpecificDays: 60 },
  { contentType: 'library-resource', standardDays: 180, timeSensitiveDays: 90, regulatoryDays: 60, payerSpecificDays: 45 },
  { contentType: 'training-simulation', standardDays: 270, timeSensitiveDays: 150, regulatoryDays: 90, payerSpecificDays: 60 },
  { contentType: 'assessment', standardDays: 270, timeSensitiveDays: 150, regulatoryDays: 90, payerSpecificDays: 60 },
  { contentType: 'assessment-question', standardDays: 270, timeSensitiveDays: 150, regulatoryDays: 90, payerSpecificDays: 60 },
  { contentType: 'career-role', standardDays: 365, timeSensitiveDays: 180, regulatoryDays: 120, payerSpecificDays: 90 },
  { contentType: 'career-pathway', standardDays: 365, timeSensitiveDays: 180, regulatoryDays: 120, payerSpecificDays: 90 },
  { contentType: 'interview-question', standardDays: 365, timeSensitiveDays: 180, regulatoryDays: 120, payerSpecificDays: 90 },
  { contentType: 'professional-skill', standardDays: 365, timeSensitiveDays: 180, regulatoryDays: 120, payerSpecificDays: 90 },
  { contentType: 'ai-tutor-source', standardDays: 180, timeSensitiveDays: 90, regulatoryDays: 60, payerSpecificDays: 45 },
];

export function computeNextReviewDate(
  contentType: CmsContentType,
  sensitivity: ContentSensitivity,
  intervals: ReviewIntervalConfig[],
  baseDateIso = new Date().toISOString().slice(0, 10)
): string {
  const cfg = intervals.find((i) => i.contentType === contentType) ?? DEFAULT_REVIEW_INTERVALS[0];
  const days =
    sensitivity === 'payer-specific'
      ? cfg.payerSpecificDays
      : sensitivity === 'regulatory'
        ? cfg.regulatoryDays
        : sensitivity === 'time-sensitive'
          ? cfg.timeSensitiveDays
          : cfg.standardDays;
  return addDaysIso(baseDateIso, days);
}

function guessSourceCategory(publisher: string): SourceRegistryCategory {
  const p = publisher.toLowerCase();
  if (p.includes('cms') || p.includes('hhs') || p.includes('cdc') || p.includes('medicare')) {
    return 'government-regulatory';
  }
  if (p.includes('x12') || p.includes('hl7') || p.includes('standards')) {
    return 'standards-organization';
  }
  if (p.includes('who') || p.includes('world health')) {
    return 'official-healthcare-org';
  }
  if (p.includes('ama') || p.includes('aapc') || p.includes('ahima') || p.includes('hfma')) {
    return 'professional-association';
  }
  return 'academic-educational';
}

/**
 * Seeds the centralized Source Registry WITHOUT automatically claiming authority
 * or verification simply because a source appeared in existing demo references.
 */
export function buildInitialSourceRegistry(): SourceRegistryRecord[] {
  const today = new Date().toISOString().slice(0, 10);
  const baseSources: SourceRegistryRecord[] = LIBRARY_RESOURCES.map((res) => ({
    id: `src-${res.id}`,
    organization: res.publisher,
    title: res.title,
    officialUrl: res.officialUrl,
    category: guessSourceCategory(res.publisher),
    jurisdiction: normalizeJurisdiction(res.jurisdiction),
    publicationDate: res.publishedDate,
    effectiveDate: res.publishedDate,
    lastAccessedDate: null,
    lastVerifiedDate: null, // Honest baseline: not yet human-verified inside CMS workflow
    urlCheckStatus: 'not-checked',
    reliability: 'unclassified', // Requires human authority review—never auto-classified
    verificationStatus: 'pending-review',
    assignedReviewer: 'Unassigned Reviewer',
    reviewNotes:
      'Imported from existing Knowledge Library sample list. Pending human authority classification and live URL verification.',
    applicableRecordIds: [],
    active: true,
    updatedAt: today,
  }));

  const codingAuthorities: SourceRegistryRecord[] = [
    {
      id: 'src-auth-cdc-icd10cm',
      organization: 'CDC / National Center for Health Statistics (NCHS)',
      title: 'ICD-10-CM Official Files & Guidelines Portal',
      officialUrl: 'https://www.cdc.gov/nchs/icd/icd-10-cm/index.html',
      category: 'government-regulatory',
      jurisdiction: 'United States',
      publicationDate: '2025-10-01',
      effectiveDate: '2025-10-01',
      lastAccessedDate: null,
      lastVerifiedDate: null,
      urlCheckStatus: 'not-checked',
      reliability: 'unclassified',
      verificationStatus: 'pending-review',
      assignedReviewer: 'Unassigned Reviewer',
      reviewNotes:
        'US federal fiscal-year annual update cycle (typically October 1). Verify current edition directly via CDC/NCHS before citing specific rules or codes.',
      applicableRecordIds: ['md-09', 'ule-028', 'ule-029', 'ule-030'],
      active: true,
      updatedAt: today,
    },
    {
      id: 'src-auth-ama-cpt',
      organization: 'American Medical Association (AMA)',
      title: 'CPT Official Code Set & Licensing Information',
      officialUrl: 'https://www.ama-assn.org/practice-management/cpt',
      category: 'standards-organization',
      jurisdiction: 'United States',
      publicationDate: '2025-01-01',
      effectiveDate: '2025-01-01',
      lastAccessedDate: null,
      lastVerifiedDate: null,
      urlCheckStatus: 'not-checked',
      reliability: 'unclassified',
      verificationStatus: 'pending-review',
      assignedReviewer: 'Unassigned Reviewer',
      reviewNotes:
        'CPT is proprietary copyrighted material owned by the AMA. Link-only reference; do not reproduce proprietary CPT descriptions or code tables without a license.',
      applicableRecordIds: ['md-10', 'ule-031', 'ule-032'],
      active: true,
      updatedAt: today,
    },
    {
      id: 'src-auth-cms-hcpcs',
      organization: 'Centers for Medicare & Medicaid Services (CMS)',
      title: 'HCPCS Level II Coding Files & Quarterly Updates',
      officialUrl: 'https://www.cms.gov/medicare/coding-billing/healthcare-common-procedure-system',
      category: 'government-regulatory',
      jurisdiction: 'United States',
      publicationDate: '2025-01-01',
      effectiveDate: '2025-01-01',
      lastAccessedDate: null,
      lastVerifiedDate: null,
      urlCheckStatus: 'not-checked',
      reliability: 'unclassified',
      verificationStatus: 'pending-review',
      assignedReviewer: 'Unassigned Reviewer',
      reviewNotes:
        'Updated on CMS annual/quarterly release cycles. Pending human review and link verification inside CMS governance.',
      applicableRecordIds: ['md-11', 'ule-033', 'ule-034'],
      active: true,
      updatedAt: today,
    },
    {
      id: 'src-auth-cms-admin-simplification',
      organization: 'Centers for Medicare & Medicaid Services (CMS)',
      title: 'Administrative Simplification & Electronic Transaction Standards',
      officialUrl: 'https://www.cms.gov/priorities/key-initiatives/burden-reduction/administrative-simplification',
      category: 'government-regulatory',
      jurisdiction: 'United States',
      publicationDate: '2025-01-01',
      effectiveDate: '2025-01-01',
      lastAccessedDate: null,
      lastVerifiedDate: null,
      urlCheckStatus: 'not-checked',
      reliability: 'unclassified',
      verificationStatus: 'pending-review',
      assignedReviewer: 'Unassigned Reviewer',
      reviewNotes:
        'Official CMS Administrative Simplification portal covering US HIPAA electronic transactions. Pending human review; not legal advice.',
      applicableRecordIds: ['md-16', 'md-17', 'ule-047', 'ule-048', 'ule-049', 'ule-050', 'ule-051'],
      active: true,
      updatedAt: today,
    },
    {
      id: 'src-auth-nucc-cms1500',
      organization: 'National Uniform Claim Committee (NUCC)',
      title: 'CMS-1500 Professional Claim Layout & Reference Manual',
      officialUrl: 'https://www.nucc.org/',
      category: 'standards-organization',
      jurisdiction: 'United States',
      publicationDate: '2025-01-01',
      effectiveDate: '2025-01-01',
      lastAccessedDate: null,
      lastVerifiedDate: null,
      urlCheckStatus: 'not-checked',
      reliability: 'unclassified',
      verificationStatus: 'pending-review',
      assignedReviewer: 'Unassigned Reviewer',
      reviewNotes:
        'Link-only official reference for US professional claims. Do not reproduce copyrighted form artwork or official instructions verbatim.',
      applicableRecordIds: ['md-15', 'ule-044', 'ule-046'],
      active: true,
      updatedAt: today,
    },
    {
      id: 'src-auth-nubc-ub04',
      organization: 'National Uniform Billing Committee (NUBC)',
      title: 'UB-04 (CMS-1450) Institutional Claim Reference',
      officialUrl: 'https://www.nubc.org/',
      category: 'standards-organization',
      jurisdiction: 'United States',
      publicationDate: '2025-01-01',
      effectiveDate: '2025-01-01',
      lastAccessedDate: null,
      lastVerifiedDate: null,
      urlCheckStatus: 'not-checked',
      reliability: 'unclassified',
      verificationStatus: 'pending-review',
      assignedReviewer: 'Unassigned Reviewer',
      reviewNotes:
        'Link-only official reference for US institutional claims. Do not reproduce copyrighted UB-04 artwork or proprietary code tables.',
      applicableRecordIds: ['md-15', 'ule-045', 'ule-046'],
      active: true,
      updatedAt: today,
    },
    {
      id: 'src-auth-cms-remit-era',
      organization: 'Centers for Medicare & Medicaid Services (CMS)',
      title: 'Electronic Remittance Advice / 835 & Medicare Remittance Guidance',
      officialUrl: 'https://www.cms.gov/medicare/coding-billing/electronic-billing-edi-transactions',
      category: 'government-regulatory',
      jurisdiction: 'United States',
      publicationDate: '2025-01-01',
      effectiveDate: '2025-01-01',
      lastAccessedDate: null,
      lastVerifiedDate: null,
      urlCheckStatus: 'not-checked',
      reliability: 'unclassified',
      verificationStatus: 'pending-review',
      assignedReviewer: 'Unassigned Reviewer',
      reviewNotes:
        'Official CMS portal covering US electronic remittance advice (835) and EDI billing transactions. Pending human review and link verification; not legal advice.',
      applicableRecordIds: ['md-18', 'ule-056', 'ule-057', 'ule-058', 'ule-060'],
      active: true,
      updatedAt: today,
    },
    {
      id: 'src-auth-cms-appeals',
      organization: 'Centers for Medicare & Medicaid Services (CMS)',
      title: 'Medicare Claims & Appeals Overview',
      officialUrl: 'https://www.cms.gov/medicare/appeals-grievances',
      category: 'government-regulatory',
      jurisdiction: 'United States',
      publicationDate: '2025-01-01',
      effectiveDate: '2025-01-01',
      lastAccessedDate: null,
      lastVerifiedDate: null,
      urlCheckStatus: 'not-checked',
      reliability: 'unclassified',
      verificationStatus: 'pending-review',
      assignedReviewer: 'Unassigned Reviewer',
      reviewNotes:
        'Official CMS overview of Medicare claim appeals and grievances. Verify payer-specific rules and filing deadlines independently; pending human review and not legal advice.',
      applicableRecordIds: ['md-21', 'ule-067', 'ule-069', 'ule-070'],
      active: true,
      updatedAt: today,
    },
    {
      id: 'src-auth-cms-pecos',
      organization: 'Centers for Medicare & Medicaid Services (CMS)',
      title: 'Medicare Provider Enrollment & PECOS Portal Overview',
      officialUrl: 'https://www.cms.gov/medicare/enrollment-renewal/providers-suppliers',
      category: 'government-regulatory',
      jurisdiction: 'United States',
      publicationDate: '2025-01-01',
      effectiveDate: '2025-01-01',
      lastAccessedDate: null,
      lastVerifiedDate: null,
      urlCheckStatus: 'not-checked',
      reliability: 'unclassified',
      verificationStatus: 'pending-review',
      assignedReviewer: 'Unassigned Reviewer',
      reviewNotes:
        'Official US Medicare provider enrollment portal (PECOS). Verify current instructions directly on CMS.gov; pending human review.',
      applicableRecordIds: ['md-23', 'ule-076', 'ule-078', 'ule-079'],
      active: true,
      updatedAt: today,
    },
    {
      id: 'src-auth-medicare-basics',
      organization: 'Centers for Medicare & Medicaid Services (CMS)',
      title: 'Medicare.gov Basics & Parts A–D Overview',
      officialUrl: 'https://www.medicare.gov/basics/get-started-with-medicare',
      category: 'government-regulatory',
      jurisdiction: 'United States',
      publicationDate: '2025-01-01',
      effectiveDate: '2025-01-01',
      lastAccessedDate: null,
      lastVerifiedDate: null,
      urlCheckStatus: 'not-checked',
      reliability: 'unclassified',
      verificationStatus: 'pending-review',
      assignedReviewer: 'Unassigned Reviewer',
      reviewNotes:
        'Official US Medicare overview covering Parts A, B, C (Medicare Advantage), and D. Pending human verification; educational reference only.',
      applicableRecordIds: ['md-24', 'ule-080', 'ule-081', 'ule-082'],
      active: true,
      updatedAt: today,
    },
    {
      id: 'src-auth-medicaid-gov',
      organization: 'Centers for Medicare & Medicaid Services (CMS)',
      title: 'Medicaid.gov Federal–State Program Portal',
      officialUrl: 'https://www.medicaid.gov/',
      category: 'government-regulatory',
      jurisdiction: 'United States',
      publicationDate: '2025-01-01',
      effectiveDate: '2025-01-01',
      lastAccessedDate: null,
      lastVerifiedDate: null,
      urlCheckStatus: 'not-checked',
      reliability: 'unclassified',
      verificationStatus: 'pending-review',
      assignedReviewer: 'Unassigned Reviewer',
      reviewNotes:
        'Official federal Medicaid portal. Individual state Medicaid rules and MCO workflows vary and must be verified with the applicable state agency; pending human review.',
      applicableRecordIds: ['md-24', 'ule-080', 'ule-082'],
      active: true,
      updatedAt: today,
    },
  ];

  return [...baseSources, ...codingAuthorities];
}

function makeWrapper(partial: {
  id: string;
  slug: string;
  contentType: CmsContentType;
  title: string;
  summary: string;
  route?: string;
  jurisdiction: CmsJurisdictionScope;
  stage: CmsWorkflowStage;
  sensitivity?: ContentSensitivity;
  lastVerifiedAt?: string | null;
  nextReviewDate?: string;
  sourceIds?: string[];
  author?: string;
}): CmsGovernanceRecord {
  const now = '2026-12-20';
  const sensitivity = partial.sensitivity ?? 'standard';
  const nextReview =
    partial.nextReviewDate ??
    computeNextReviewDate(partial.contentType, sensitivity, DEFAULT_REVIEW_INTERVALS, now);
  return {
    id: partial.id,
    slug: partial.slug,
    contentType: partial.contentType,
    title: partial.title,
    summary: partial.summary,
    body: partial.summary,
    route: partial.route,
    isCustomRecord: false,
    author: partial.author ?? 'Academy Editorial Team (Seed)',
    assignedReviewer: 'Unassigned Reviewer',
    stage: partial.stage,
    sensitivity,
    jurisdiction: partial.jurisdiction,
    createdAt: '2026-11-01',
    lastModifiedAt: now,
    lastVerifiedAt: partial.lastVerifiedAt ?? null,
    nextReviewDate: nextReview,
    version: partial.stage === 'published' ? '1.0' : '0.1',
    changeSummary: 'Baseline governance wrapper imported from live Academy data module.',
    reviewerComments: '',
    sourceIds: partial.sourceIds ?? [],
    includeInAiTutor: partial.stage !== 'archived' && partial.stage !== 'rejected',
    approvalHistory: [],
    versions: [
      {
        version: partial.stage === 'published' ? '1.0' : '0.1',
        savedAt: now,
        editorName: partial.author ?? 'Academy Editorial Team (Seed)',
        editorRole: 'content-admin',
        stage: partial.stage,
        changeSummary: 'Initial baseline snapshot imported into CMS.',
        snapshot: {
          title: partial.title,
          summary: partial.summary,
          body: partial.summary,
          jurisdiction: partial.jurisdiction,
          sourceIds: partial.sourceIds ?? [],
        },
      },
    ],
  };
}

/**
 * Generates unified CMS governance records pointing directly at existing live
 * data modules (zero duplicated educational text stores).
 */
export function buildInitialCmsRecords(): CmsGovernanceRecord[] {
  const records: CmsGovernanceRecord[] = [];

  // 1. Master Taxonomy Domains & Concepts
  for (const d of MASTER_DOMAINS) {
    records.push(
      makeWrapper({
        id: d.id,
        slug: d.slug,
        contentType: 'taxonomy-domain',
        title: `Domain ${String(d.number).padStart(2, '0')}: ${d.title}`,
        summary: d.summary,
        route: `/taxonomy/${d.slug}`,
        jurisdiction: normalizeJurisdiction(d.jurisdiction),
        stage: d.verificationFlag === 'regulated' ? 'scheduled-for-review' : 'published',
        sensitivity: d.verificationFlag === 'annually-updated' ? 'time-sensitive' : d.verificationFlag === 'regulated' ? 'regulatory' : 'standard',
      })
    );
  }
  for (const c of TAXONOMY_CONCEPTS) {
    const dom = MASTER_DOMAINS.find((d) => d.id === c.domainId);
    records.push(
      makeWrapper({
        id: c.id,
        slug: c.slug,
        contentType: 'taxonomy-concept',
        title: c.title,
        summary: c.shortDefinition,
        route: dom ? `/taxonomy/${dom.slug}?concept=${c.id}` : '/taxonomy',
        jurisdiction: normalizeJurisdiction(c.jurisdiction),
        stage: c.lastVerifiedDate ? 'published' : c.status === 'populated-sample' ? 'editorial-review' : 'draft',
        sensitivity: c.verificationFlag === 'payer-specific' ? 'payer-specific' : c.verificationFlag === 'regulated' ? 'regulatory' : 'standard',
        lastVerifiedAt: c.lastVerifiedDate,
        nextReviewDate: c.nextReviewDate ?? undefined,
      })
    );
  }

  // 2. Courses, Learning Paths & Modules
  for (const course of COURSES) {
    records.push(
      makeWrapper({
        id: course.id,
        slug: course.slug,
        contentType: 'course',
        title: course.title,
        summary: course.overview,
        route: `/courses/${course.id}`,
        jurisdiction: normalizeJurisdiction(course.jurisdiction),
        stage: course.status === 'published' ? 'published' : 'editorial-review',
        lastVerifiedAt: course.lastReviewedDate,
      })
    );
    for (const mod of course.modules) {
      records.push(
        makeWrapper({
          id: mod.id,
          slug: `${course.slug}-${mod.id}`,
          contentType: 'module',
          title: `${mod.title} (${course.title})`,
          summary: `Module belonging to ${course.title} containing ${mod.lessonIds.length} lesson(s).`,
          route: `/courses/${course.id}`,
          jurisdiction: normalizeJurisdiction(course.jurisdiction),
          stage: 'published',
        })
      );
    }
  }
  for (const lp of LEARNING_PATHS) {
    records.push(
      makeWrapper({
        id: lp.id,
        slug: lp.slug,
        contentType: 'learning-path',
        title: lp.title,
        summary: lp.summary,
        route: '/learning-paths',
        jurisdiction: normalizeJurisdiction(lp.jurisdiction),
        stage: 'published',
      })
    );
  }

  // 3. Universal Learning Engine & Core Lessons
  for (const l of LEARNING_ENGINE_LESSONS) {
    records.push(
      makeWrapper({
        id: l.lessonId,
        slug: l.slug,
        contentType: 'lesson',
        title: l.title,
        summary: l.summary,
        route: `/lessons/${l.slug}`,
        jurisdiction: normalizeJurisdiction(l.jurisdiction),
        stage: l.governance.contentStatus === 'published' ? 'published' : 'editorial-review',
        lastVerifiedAt: l.governance.lastVerified,
        nextReviewDate: l.governance.nextReview,
        author: l.governance.author,
        sourceIds: ['src-res-cms-coding-billing'],
      })
    );
  }
  for (const l of LESSONS) {
    records.push(
      makeWrapper({
        id: l.id,
        slug: `${l.courseId}-${l.id}`,
        contentType: 'lesson',
        title: l.title,
        summary: l.summary,
        route: `/courses/${l.courseId}/lessons/${l.id}`,
        jurisdiction: normalizeJurisdiction(l.jurisdiction),
        stage: 'published',
      })
    );
  }

  // 4. Glossary Terms
  for (const g of GLOSSARY_RECORDS) {
    records.push(
      makeWrapper({
        id: g.id,
        slug: g.slug,
        contentType: 'glossary',
        title: `${g.term}${g.abbreviation ? ` (${g.abbreviation})` : ''}`,
        summary: g.oneLineDefinition,
        route: `/glossary/${g.slug}`,
        jurisdiction: normalizeJurisdiction(g.jurisdiction),
        stage: g.contentStatus === 'verified' || g.contentStatus === 'published' ? 'published' : g.contentStatus === 'review' ? 'editorial-review' : 'draft',
        lastVerifiedAt: g.lastVerifiedDate,
        nextReviewDate: g.nextReviewDate,
        author: g.author,
      })
    );
  }

  // 5. Knowledge Library Resources
  for (const r of LIBRARY_RESOURCES) {
    records.push(
      makeWrapper({
        id: r.id,
        slug: r.slug,
        contentType: 'library-resource',
        title: r.title,
        summary: r.summary,
        route: `/library/${r.id}`,
        jurisdiction: normalizeJurisdiction(r.jurisdiction),
        stage: 'scheduled-for-review',
        sensitivity: 'regulatory',
        lastVerifiedAt: r.lastReviewedDate,
        sourceIds: [`src-${r.id}`],
      })
    );
  }

  // 6. Practical Training Lab Simulations
  for (const sim of TRAINING_SIMULATIONS) {
    records.push(
      makeWrapper({
        id: sim.id,
        slug: sim.slug,
        contentType: 'training-simulation',
        title: sim.title,
        summary: sim.summary,
        route: `/training-lab/${sim.slug}`,
        jurisdiction: 'United States',
        stage: 'published',
      })
    );
  }

  // 7. Assessments & Questions
  for (const a of INITIAL_ASSESSMENTS) {
    records.push(
      makeWrapper({
        id: a.id,
        slug: a.slug,
        contentType: 'assessment',
        title: a.title,
        summary: a.description,
        route: `/assessments/${a.slug}`,
        jurisdiction: 'United States',
        stage: a.status === 'published' ? 'published' : 'draft',
        lastVerifiedAt: a.lastReviewed,
      })
    );
  }
  for (const q of INITIAL_QUESTIONS) {
    records.push(
      makeWrapper({
        id: q.id,
        slug: `question-${q.id}`,
        contentType: 'assessment-question',
        title: `[${q.id}] ${q.topic}`,
        summary: q.prompt,
        route: '/admin/question-bank',
        jurisdiction: 'United States',
        stage: q.reviewStatus === 'verified' || q.reviewStatus === 'published' ? 'published' : q.reviewStatus === 'in-review' ? 'technical-verification' : 'draft',
        lastVerifiedAt: q.lastVerified,
      })
    );
  }

  // 8. Career Roles, Pathways, Interview Questions & Professional Skills
  for (const role of DETAILED_CAREER_ROLES) {
    records.push(
      makeWrapper({
        id: role.id,
        slug: role.slug,
        contentType: 'career-role',
        title: role.title,
        summary: role.overview,
        route: `/careers/roles/${role.slug}`,
        jurisdiction: normalizeJurisdiction(role.marketScopes.join(' ')),
        stage: role.status === 'published' ? 'published' : 'draft',
        lastVerifiedAt: role.lastReviewed,
      })
    );
  }
  for (const pw of DETAILED_CAREER_PATHWAYS) {
    records.push(
      makeWrapper({
        id: pw.id,
        slug: pw.slug,
        contentType: 'career-pathway',
        title: pw.title,
        summary: pw.summary,
        route: '/careers',
        jurisdiction: normalizeJurisdiction(pw.marketNote),
        stage: 'published',
      })
    );
  }
  for (const iq of INTERVIEW_QUESTIONS) {
    records.push(
      makeWrapper({
        id: iq.id,
        slug: `interview-${iq.id}`,
        contentType: 'interview-question',
        title: `Interview (${iq.category}): ${iq.question.slice(0, 65)}`,
        summary: iq.whatItTests,
        route: '/careers',
        jurisdiction: 'Global',
        stage: 'published',
      })
    );
  }
  for (const sk of PROFESSIONAL_SKILL_MODULES) {
    records.push(
      makeWrapper({
        id: sk.id,
        slug: sk.slug,
        contentType: 'professional-skill',
        title: sk.title,
        summary: sk.whyItMatters,
        route: '/careers',
        jurisdiction: 'Global',
        stage: 'published',
      })
    );
  }

  // 9. AI Tutor Knowledge Sources
  for (const srcType of ALL_TUTOR_SOURCE_TYPES) {
    records.push(
      makeWrapper({
        id: `ai-src-${srcType}`,
        slug: `ai-source-${srcType}`,
        contentType: 'ai-tutor-source',
        title: `AI Source: ${TUTOR_SOURCE_LABELS[srcType]}`,
        summary: `Controls inclusion of ${TUTOR_SOURCE_LABELS[srcType]} inside the grounded AI Tutor retrieval pipeline.`,
        route: '/admin/ai-tutor',
        jurisdiction: 'Global',
        stage: 'published',
        sensitivity: 'time-sensitive',
      })
    );
  }

  return records;
}
