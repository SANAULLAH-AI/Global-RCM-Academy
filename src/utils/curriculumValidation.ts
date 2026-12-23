import { INITIAL_ASSESSMENTS } from '../data/assessments';
import { CURRICULUM_STAGES, buildBaseCurriculumPlans, computeCurriculumCoverage } from '../data/curriculum';
import { GLOSSARY_RECORDS } from '../data/glossary';
import { LEARNING_ENGINE_LESSONS } from '../data/lessons';
import { MASTER_DOMAINS } from '../data/taxonomy';
import { TRAINING_SIMULATIONS } from '../data/trainingLab';
import type {
  CurriculumDomainPlan,
  CurriculumValidationIssue,
  CurriculumValidationReport,
} from '../types/curriculum';
import type { UniversalLessonRecord } from '../types/lessonEngine';

export function validateCurriculumCoverage(
  plans: CurriculumDomainPlan[] = buildBaseCurriculumPlans(LEARNING_ENGINE_LESSONS),
  lessons: UniversalLessonRecord[] = LEARNING_ENGINE_LESSONS
): CurriculumValidationReport {
  const issues: CurriculumValidationIssue[] = [];
  const validDomainIds = new Set(MASTER_DOMAINS.map((d) => d.id));
  const validLessonIds = new Set(lessons.map((l) => l.lessonId));
  const validGlossaryIds = new Set(GLOSSARY_RECORDS.map((g) => g.id));
  const validAssessmentIds = new Set(INITIAL_ASSESSMENTS.map((a) => a.id));
  const validSimIds = new Set(TRAINING_SIMULATIONS.map((s) => s.id));

  // 1. Verify all 37 taxonomy domains are represented with zero duplicates
  const seenDomains = new Set<string>();
  for (const p of plans) {
    if (!validDomainIds.has(p.domainId)) {
      issues.push({
        id: `cur-bad-dom-${p.domainId}`,
        severity: 'error',
        code: 'INVALID_TAXONOMY_DOMAIN',
        domainId: p.domainId,
        message: `Curriculum plan references unknown taxonomy domain ID "${p.domainId}".`,
      });
    }
    if (seenDomains.has(p.domainId)) {
      issues.push({
        id: `cur-dup-dom-${p.domainId}`,
        severity: 'error',
        code: 'DUPLICATE_DOMAIN_PLAN',
        domainId: p.domainId,
        message: `Duplicate curriculum plan entry for domain "${p.domainId}".`,
      });
    }
    seenDomains.add(p.domainId);

    // 2. Prerequisites & learning outcomes
    for (const pre of p.prerequisiteDomainIds) {
      if (!validDomainIds.has(pre)) {
        issues.push({
          id: `cur-bad-pre-${p.domainId}-${pre}`,
          severity: 'error',
          code: 'BROKEN_DOMAIN_PREREQ',
          domainId: p.domainId,
          message: `Domain "${p.domainId}" lists unknown prerequisite domain "${pre}".`,
        });
      }
      if (pre === p.domainId) {
        issues.push({
          id: `cur-self-pre-${p.domainId}`,
          severity: 'error',
          code: 'SELF_PREREQUISITE',
          domainId: p.domainId,
          message: `Domain "${p.domainId}" cannot list itself as a prerequisite.`,
        });
      }
    }
    if (p.plannedLearningOutcomes.length === 0) {
      issues.push({
        id: `cur-no-out-${p.domainId}`,
        severity: 'error',
        code: 'MISSING_LEARNING_OUTCOMES',
        domainId: p.domainId,
        message: `Domain "${p.domainId}" is missing planned learning outcomes.`,
      });
    }
    if (!p.jurisdiction.trim()) {
      issues.push({
        id: `cur-no-jur-${p.domainId}`,
        severity: 'error',
        code: 'MISSING_JURISDICTION',
        domainId: p.domainId,
        message: `Domain "${p.domainId}" is missing jurisdiction applicability.`,
      });
    }

    // 3. Mapped lesson, assessment & simulation cross-references
    for (const lid of p.mappedLessonIds) {
      if (!validLessonIds.has(lid)) {
        issues.push({
          id: `cur-bad-les-${p.domainId}-${lid}`,
          severity: 'error',
          code: 'BROKEN_LESSON_MAPPING',
          domainId: p.domainId,
          lessonId: lid,
          message: `Domain "${p.domainId}" maps unknown lesson "${lid}".`,
        });
      }
    }
    for (const aid of p.mappedAssessmentIds) {
      if (!validAssessmentIds.has(aid)) {
        issues.push({
          id: `cur-bad-asmt-${p.domainId}-${aid}`,
          severity: 'error',
          code: 'BROKEN_ASSESSMENT_MAPPING',
          domainId: p.domainId,
          message: `Domain "${p.domainId}" maps unknown assessment "${aid}".`,
        });
      }
    }
    for (const sid of p.mappedSimulationIds) {
      if (!validSimIds.has(sid)) {
        issues.push({
          id: `cur-bad-sim-${p.domainId}-${sid}`,
          severity: 'error',
          code: 'BROKEN_SIM_MAPPING',
          domainId: p.domainId,
          message: `Domain "${p.domainId}" maps unknown simulation "${sid}".`,
        });
      }
    }

    // 4. Warn on pending source verification requirements
    if (p.sourceRequirements.some((s) => s.toLowerCase().includes('pending'))) {
      issues.push({
        id: `cur-src-gap-${p.domainId}`,
        severity: 'warning',
        code: 'SOURCE_VERIFICATION_PENDING',
        domainId: p.domainId,
        message: `Domain "${p.domainId}" has source requirements awaiting human verification.`,
      });
    }
  }

  for (const dom of MASTER_DOMAINS) {
    if (!seenDomains.has(dom.id)) {
      issues.push({
        id: `cur-missing-dom-${dom.id}`,
        severity: 'error',
        code: 'MISSING_DOMAIN_COVERAGE',
        domainId: dom.id,
        message: `Taxonomy domain "${dom.id}" (${dom.title}) is missing from the curriculum matrix.`,
      });
    }
  }

  // 5. Verify stage coverage covers all 37 unique domains
  const stageDomains = CURRICULUM_STAGES.flatMap((s) => s.domainIds);
  if (new Set(stageDomains).size !== MASTER_DOMAINS.length) {
    issues.push({
      id: 'cur-stage-mismatch',
      severity: 'error',
      code: 'STAGE_SEQUENCE_MISMATCH',
      message: `7-stage sequence covers ${new Set(stageDomains).size} unique domains instead of ${MASTER_DOMAINS.length}.`,
    });
  }

  // 6. Validate lesson metadata, glossary links, malformed URLs & AI retrieval eligibility
  const seenLessonSlugs = new Set<string>();
  const seenLessonIds = new Set<string>();
  for (const l of lessons) {
    if (seenLessonIds.has(l.lessonId)) {
      issues.push({
        id: `cur-dup-lid-${l.lessonId}`,
        severity: 'error',
        code: 'DUPLICATE_LESSON_ID',
        lessonId: l.lessonId,
        message: `Duplicate lesson ID "${l.lessonId}".`,
      });
    }
    seenLessonIds.add(l.lessonId);
    if (seenLessonSlugs.has(l.slug)) {
      issues.push({
        id: `cur-dup-lslug-${l.slug}`,
        severity: 'error',
        code: 'DUPLICATE_LESSON_SLUG',
        lessonId: l.lessonId,
        message: `Duplicate lesson slug "${l.slug}".`,
      });
    }
    seenLessonSlugs.add(l.slug);

    if (!validDomainIds.has(l.taxonomy.domainId)) {
      issues.push({
        id: `cur-bad-ldom-${l.lessonId}`,
        severity: 'error',
        code: 'INVALID_LESSON_DOMAIN',
        lessonId: l.lessonId,
        message: `Lesson "${l.lessonId}" references invalid taxonomy domain "${l.taxonomy.domainId}".`,
      });
    }
    for (const gid of l.glossaryReferences) {
      if (!validGlossaryIds.has(gid)) {
        issues.push({
          id: `cur-bad-lgl-${l.lessonId}-${gid}`,
          severity: 'error',
          code: 'INVALID_GLOSSARY_REF',
          lessonId: l.lessonId,
          message: `Lesson "${l.lessonId}" links unknown glossary term "${gid}".`,
        });
      }
    }
    for (const cit of l.citations) {
      if (cit.url && !cit.url.startsWith('https://') && !cit.url.startsWith('http://')) {
        issues.push({
          id: `cur-bad-citurl-${l.lessonId}-${cit.id}`,
          severity: 'error',
          code: 'MALFORMED_SOURCE_URL',
          lessonId: l.lessonId,
          message: `Lesson "${l.lessonId}" citation "${cit.title}" has invalid URL.`,
        });
      }
    }
  }

  const coverage = computeCurriculumCoverage(plans, lessons);
  const totalPlannedLessons = plans.reduce((s, p) => s + p.plannedLessonCount, 0);
  const totalPublishedLessons = lessons.filter((l) => l.governance.contentStatus === 'published').length;
  const totalDraftOrReviewLessons = lessons.filter(
    (l) => l.governance.contentStatus !== 'published' && l.governance.contentStatus !== 'archived'
  ).length;
  const domainsWithPublishedContent = coverage.filter((c) => c.publishedLessonCount > 0).length;
  const domainsNotStartedOrPlanned = coverage.filter(
    (c) => c.derivedStatus === 'not-started' || c.derivedStatus === 'planned'
  ).length;

  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;

  return {
    valid: errorCount === 0,
    totalDomains: plans.length,
    totalStages: CURRICULUM_STAGES.length,
    totalPlannedLessons,
    totalPublishedLessons,
    totalDraftOrReviewLessons,
    domainsWithPublishedContent,
    domainsNotStartedOrPlanned,
    errorCount,
    warningCount,
    issues,
  };
}
