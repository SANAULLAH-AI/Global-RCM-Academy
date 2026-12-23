import { validateAssessmentBank } from '../data/assessments';
import { validateCareerCenter } from '../data/career';
import { GLOSSARY_RECORDS } from '../data/glossary';
import { LEARNING_ENGINE_LESSONS, validateAllEngineLessons } from '../data/lessons';
import { validateTaxonomy } from '../data/taxonomy';
import { validateTrainingLab } from '../data/trainingLab';
import { validateGlossaryRecords } from './glossaryValidation';
import { validateCurriculumCoverage } from './curriculumValidation';
import { isDateOverdue } from './cmsWorkflow';
import {
  CMS_JURISDICTION_OPTIONS,
  type CmsGovernanceRecord,
  type CmsValidationIssue,
  type CmsValidationReport,
  type SourceRegistryRecord,
} from '../types/cms';

const VALID_JURISDICTIONS = new Set<string>(CMS_JURISDICTION_OPTIONS);

/**
 * Validates a single CMS record before publishing or editing.
 * Returns actionable, specific errors rather than generic messages.
 */
export function validateSingleCmsRecord(
  record: CmsGovernanceRecord,
  allRecords: CmsGovernanceRecord[],
  sources: SourceRegistryRecord[]
): CmsValidationIssue[] {
  const issues: CmsValidationIssue[] = [];
  const sourceMap = new Map(sources.map((s) => [s.id, s]));

  if (!record.title.trim()) {
    issues.push({
      id: `req-title-${record.id}`,
      severity: 'error',
      code: 'MISSING_TITLE',
      source: 'CMS Record',
      recordId: record.id,
      field: 'title',
      message: `Record "${record.id}" is missing a title.`,
      fixAction: 'Open Edit and enter a descriptive canonical title.',
    });
  }
  if (!record.summary.trim()) {
    issues.push({
      id: `req-summary-${record.id}`,
      severity: 'error',
      code: 'MISSING_SUMMARY',
      source: 'CMS Record',
      recordId: record.id,
      field: 'summary',
      message: `"${record.title || record.id}" is missing a summary description.`,
      fixAction: 'Provide a clear 1–2 sentence educational summary.',
    });
  }
  if (!record.author.trim()) {
    issues.push({
      id: `req-author-${record.id}`,
      severity: 'error',
      code: 'MISSING_AUTHOR',
      source: 'CMS Record',
      recordId: record.id,
      field: 'author',
      message: `"${record.title}" has no author recorded.`,
      fixAction: 'Assign an author or editorial owner before approval.',
    });
  }
  if (!VALID_JURISDICTIONS.has(record.jurisdiction)) {
    issues.push({
      id: `bad-jur-${record.id}`,
      severity: 'error',
      code: 'INVALID_JURISDICTION',
      source: 'Governance',
      recordId: record.id,
      field: 'jurisdiction',
      message: `"${record.title}" uses an unsupported jurisdiction label ("${record.jurisdiction}").`,
      fixAction: 'Select an approved scope (e.g., United States, US Medicare, Global, or Pakistan / Remote Market).',
    });
  }
  if (!record.nextReviewDate) {
    issues.push({
      id: `miss-rev-${record.id}`,
      severity: 'error',
      code: 'MISSING_REVIEW_DATE',
      source: 'Governance',
      recordId: record.id,
      field: 'nextReviewDate',
      message: `"${record.title}" is missing a scheduled next review date.`,
      fixAction: 'Set a next review date based on content sensitivity.',
    });
  } else if (isDateOverdue(record.nextReviewDate) && record.stage === 'published') {
    issues.push({
      id: `overdue-rev-${record.id}`,
      severity: 'warning',
      code: 'OVERDUE_REVIEW',
      source: 'Review Schedule',
      recordId: record.id,
      field: 'nextReviewDate',
      message: `"${record.title}" is past its scheduled review date (${record.nextReviewDate}).`,
      fixAction: 'Move to Scheduled for Review and assign a technical verifier.',
    });
  }

  // Time-sensitive / payer-specific records should carry an effective date
  if (
    (record.sensitivity === 'regulatory' || record.sensitivity === 'payer-specific') &&
    !record.effectiveDate &&
    record.contentType === 'library-resource'
  ) {
    issues.push({
      id: `miss-eff-${record.id}`,
      severity: 'warning',
      code: 'MISSING_EFFECTIVE_DATE',
      source: 'Regulatory Governance',
      recordId: record.id,
      field: 'effectiveDate',
      message: `Regulatory/payer-specific record "${record.title}" has no effective date recorded.`,
      fixAction: 'Add an effective date or note that it provides general orientation only.',
    });
  }

  // Duplicate IDs / Slugs
  const dupIds = allRecords.filter((r) => r.id === record.id);
  if (dupIds.length > 1) {
    issues.push({
      id: `dup-id-${record.id}`,
      severity: 'error',
      code: 'DUPLICATE_ID',
      source: 'CMS Integrity',
      recordId: record.id,
      field: 'id',
      message: `Duplicate record ID "${record.id}" appears ${dupIds.length} times.`,
      fixAction: 'Rename or remove the duplicate CMS record ID.',
    });
  }
  const dupSlugs = allRecords.filter((r) => r.slug === record.slug);
  if (dupSlugs.length > 1) {
    issues.push({
      id: `dup-slug-${record.slug}`,
      severity: 'error',
      code: 'DUPLICATE_SLUG',
      source: 'CMS Integrity',
      recordId: record.id,
      field: 'slug',
      message: `Duplicate slug "${record.slug}" is shared by ${dupSlugs.length} records.`,
      fixAction: 'Update the slug to a unique URL-safe identifier.',
    });
  }

  // Source registry checks
  for (const sid of record.sourceIds) {
    const src = sourceMap.get(sid);
    if (!src) {
      issues.push({
        id: `broken-src-${record.id}-${sid}`,
        severity: 'error',
        code: 'BROKEN_SOURCE_REF',
        source: 'Source Registry',
        recordId: record.id,
        field: 'sourceIds',
        message: `"${record.title}" references missing Source Registry ID "${sid}".`,
        fixAction: 'Remove the dangling source ID or add the source to the Source Registry.',
      });
    } else if (src.verificationStatus === 'broken-or-inaccessible') {
      issues.push({
        id: `dead-src-${record.id}-${sid}`,
        severity: 'warning',
        code: 'BROKEN_SOURCE_URL',
        source: 'Source Registry',
        recordId: record.id,
        message: `Linked source "${src.title}" is flagged as broken or inaccessible.`,
        fixAction: 'Update or replace the source URL inside Source Registry.',
      });
    } else if (src.verificationStatus !== 'verified-by-human' && record.stage === 'published') {
      issues.push({
        id: `unver-src-${record.id}-${sid}`,
        severity: 'warning',
        code: 'UNVERIFIED_SOURCE',
        source: 'Source Verification',
        recordId: record.id,
        message: `Published record "${record.title}" cites "${src.title}" which is still "${src.verificationStatus}".`,
        fixAction: 'Complete human source verification in Source Registry.',
      });
    }
  }

  return issues;
}

/**
 * Full Academy validation report combining ALL 6 existing data validators
 * plus CMS governance metadata, duplicate, source, and jurisdiction checks.
 */
export function runUnifiedCmsValidation(
  records: CmsGovernanceRecord[],
  sources: SourceRegistryRecord[]
): CmsValidationReport {
  const issues: CmsValidationIssue[] = [];
  const validatorSummary: CmsValidationReport['validatorSummary'] = [];

  // 1. Existing Taxonomy validator
  const tax = validateTaxonomy();
  validatorSummary.push({
    name: 'Master Taxonomy (37 Domains / 18 Concepts)',
    valid: tax.valid,
    details: tax.valid
      ? `${tax.totalDomains} domains, ${tax.totalConcepts} concepts verified`
      : `${tax.duplicateIds.length} dup IDs, ${tax.brokenPrerequisites.length} broken prereqs, ${tax.orphanedConcepts.length} orphans`,
  });
  if (!tax.valid) {
    issues.push({
      id: 'val-tax-fail',
      severity: 'error',
      code: 'TAXONOMY_VALIDATION',
      source: 'validateTaxonomy()',
      message: 'Master Taxonomy reported structural link or duplicate errors.',
      fixAction: 'Inspect /taxonomy Validation & Export report to repair broken IDs.',
    });
  }

  // 2. Existing Learning Engine Lessons validator
  const les = validateAllEngineLessons();
  validatorSummary.push({
    name: 'Universal Learning Engine Lessons',
    valid: les.valid,
    details: les.valid
      ? `${les.totalLessons} lessons, ${les.totalSections} sections verified clean`
      : `${les.missingRequiredFields.length} missing fields, ${les.brokenGlossaryRefs.length} broken glossary refs`,
  });
  if (!les.valid) {
    issues.push({
      id: 'val-les-fail',
      severity: 'error',
      code: 'LESSON_VALIDATION',
      source: 'validateAllEngineLessons()',
      message: `Learning Engine validation found ${les.missingRequiredFields.length} missing field(s) or broken references.`,
      fixAction: 'Repair missing lesson fields, glossary references, or block IDs.',
    });
  }

  // 3. Existing Glossary validator
  const gl = validateGlossaryRecords(GLOSSARY_RECORDS);
  validatorSummary.push({
    name: 'Medical Glossary Engine',
    valid: gl.valid,
    details: gl.valid
      ? `${gl.totalTerms} terms clean (0 broken lesson/domain links)`
      : `${gl.brokenLessonLinks.length} broken lesson links, ${gl.brokenRelatedTerms.length} broken terms`,
  });
  if (!gl.valid) {
    issues.push({
      id: 'val-glossary-fail',
      severity: 'error',
      code: 'GLOSSARY_VALIDATION',
      source: 'validateGlossaryRecords()',
      message: 'Medical Glossary reported missing fields or broken cross-references.',
      fixAction: 'Repair glossary term links in /admin/glossary.',
    });
  }

  // 4. Existing Training Lab validator
  const lab = validateTrainingLab();
  validatorSummary.push({
    name: 'Practical Training Lab',
    valid: lab.valid,
    details: lab.valid
      ? '21 categories, 8 simulations verified clean'
      : `${lab.errors.length} error(s) found`,
  });
  for (const err of lab.errors) {
    issues.push({
      id: `val-lab-${err.slice(0, 20)}`,
      severity: 'error',
      code: 'LAB_VALIDATION',
      source: 'validateTrainingLab()',
      message: err,
      fixAction: 'Fix the simulation category or cross-link reference.',
    });
  }

  // 5. Existing Assessment Bank validator
  const asm = validateAssessmentBank();
  validatorSummary.push({
    name: 'Assessment Engine & Question Bank',
    valid: asm.valid,
    details: asm.valid
      ? `${asm.assessmentCount} assessments, ${asm.questionCount} questions & answer keys valid`
      : `${asm.errors.length} error(s) found`,
  });
  if (!asm.valid) {
    issues.push({
      id: 'val-asm-fail',
      severity: 'error',
      code: 'ASSESSMENT_VALIDATION',
      source: 'validateAssessmentBank()',
      message: `Assessment validation found ${asm.errors.length} invalid answer key or cross-link error(s).`,
      fixAction: 'Review flagged items inside /admin/question-bank.',
    });
  }

  // 6. Existing Career Center validator
  const car = validateCareerCenter();
  validatorSummary.push({
    name: 'Career Center & Job Readiness',
    valid: car.valid,
    details: car.valid
      ? `${car.roleCount} roles, ${car.pathwayCount} pathways, ${car.interviewQuestionCount} interview Qs valid`
      : `${car.errors.length} error(s) found`,
  });
  if (!car.valid) {
    issues.push({
      id: 'val-career-fail',
      severity: 'error',
      code: 'CAREER_VALIDATION',
      source: 'validateCareerCenter()',
      message: `Career Center reported ${car.errors.length} cross-reference error(s).`,
      fixAction: 'Fix links in /admin/careers.',
    });
  }

  // 7. Curriculum Expansion Engine validator
  const cur = validateCurriculumCoverage();
  validatorSummary.push({
    name: '37-Domain Curriculum Coverage Matrix',
    valid: cur.valid,
    details: cur.valid
      ? `${cur.totalDomains} domains, ${cur.totalStages} stages, ${cur.totalPublishedLessons}/${cur.totalPlannedLessons} published`
      : `${cur.errorCount} error(s) found`,
  });
  if (!cur.valid) {
    issues.push({
      id: 'val-curriculum-fail',
      severity: 'error',
      code: 'CURRICULUM_VALIDATION',
      source: 'validateCurriculumCoverage()',
      message: `Curriculum validation reported ${cur.errorCount} structural error(s).`,
      fixAction: 'Inspect /admin/curriculum to resolve missing domains or broken mappings.',
    });
  }

  // 7. CMS Metadata, Duplicate, Source & Jurisdiction Checks
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  for (const rec of records) {
    if (seenIds.has(rec.id)) {
      issues.push({
        id: `cms-dup-id-${rec.id}`,
        severity: 'error',
        code: 'DUPLICATE_ID',
        source: 'CMS Governance',
        recordId: rec.id,
        message: `Duplicate CMS record ID "${rec.id}".`,
        fixAction: 'Ensure every CMS record carries a unique identifier.',
      });
    }
    seenIds.add(rec.id);

    if (seenSlugs.has(rec.slug)) {
      issues.push({
        id: `cms-dup-slug-${rec.slug}`,
        severity: 'warning',
        code: 'DUPLICATE_SLUG',
        source: 'CMS Governance',
        recordId: rec.id,
        message: `Duplicate CMS slug "${rec.slug}".`,
        fixAction: 'Give each record a unique URL slug.',
      });
    }
    seenSlugs.add(rec.slug);

    // Check internal route sanity when provided
    if (rec.route && !rec.route.startsWith('/') && !rec.route.startsWith('http')) {
      issues.push({
        id: `cms-bad-route-${rec.id}`,
        severity: 'error',
        code: 'INVALID_INTERNAL_LINK',
        source: 'CMS Link Checker',
        recordId: rec.id,
        field: 'route',
        message: `"${rec.title}" has malformed internal route "${rec.route}".`,
        fixAction: 'Start internal routes with "/".',
      });
    }

    // Check single record governance constraints (limit noisy repeating warnings to published items)
    const recIssues = validateSingleCmsRecord(rec, [rec], sources);
    issues.push(...recIssues);
  }

  // 8. Source Registry integrity & verification status
  for (const src of sources) {
    if (!src.officialUrl.startsWith('https://') && !src.officialUrl.startsWith('http://')) {
      issues.push({
        id: `src-bad-url-${src.id}`,
        severity: 'error',
        code: 'INVALID_SOURCE_URL',
        source: 'Source Registry',
        recordId: src.id,
        message: `Source "${src.title}" has an invalid URL ("${src.officialUrl}").`,
        fixAction: 'Enter a valid https:// official reference URL.',
      });
    }
    if (src.verificationStatus === 'broken-or-inaccessible') {
      issues.push({
        id: `src-broken-${src.id}`,
        severity: 'error',
        code: 'BROKEN_SOURCE_URL',
        source: 'Source Registry',
        recordId: src.id,
        message: `Source "${src.title}" is marked broken or inaccessible.`,
        fixAction: 'Verify the URL manually or retire/replace the source.',
      });
    } else if (src.reliability === 'unclassified') {
      issues.push({
        id: `src-unclass-${src.id}`,
        severity: 'warning',
        code: 'UNCLASSIFIED_SOURCE',
        source: 'Source Registry',
        recordId: src.id,
        message: `Source "${src.title}" awaits human authority classification.`,
        fixAction: 'Review publisher authority in Source Registry and assign a tier.',
      });
    }
  }

  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;

  return {
    generatedAt: new Date().toISOString(),
    valid: errorCount === 0,
    errorCount,
    warningCount,
    issues,
    validatorSummary,
  };
}
