import assert from 'node:assert/strict';
import { parseStaffAllowlist } from '../server/firebaseAuth';
import { MASTER_DOMAINS } from '../src/data/taxonomy';
import { LEARNING_ENGINE_LESSONS, validateAllEngineLessons } from '../src/data/lessons';
import { GLOSSARY_RECORDS } from '../src/data/glossary';
import { LAB_CATEGORIES, TRAINING_SIMULATIONS, validateTrainingLab } from '../src/data/trainingLab';
import { INITIAL_ASSESSMENTS, INITIAL_QUESTIONS } from '../src/data/assessments';
import {
  buildInitialCmsRecords,
  buildInitialSourceRegistry,
  canTransitionStage,
} from '../src/utils/cmsWorkflow';
import { hasCmsPermission } from '../src/types/cms';
import { getSearchIndexStats, searchPlatformEnriched } from '../src/utils/search';
import { getTutorCorpusStats, retrieveTutorKnowledge } from '../src/utils/tutorRetrieval';
import { checkPromptSafety } from '../src/utils/tutorSafety';
import { scoreQuestion, validateQuestionRecord } from '../src/utils/assessmentScoring';
import {
  isSafeReturnPath,
  mapFirebaseAuthError,
} from '../src/lib/firebase';
import {
  mergeAssessmentState,
  mergeLabState,
  mergeUserProgress,
} from '../src/lib/learnerSync';

let passed = 0;
let failed = 0;
const failures: string[] = [];

function runTest(name: string, fn: () => void) {
  try {
    fn();
    passed += 1;
    console.log(`PASS: ${name}`);
  } catch (err) {
    failed += 1;
    const msg = err instanceof Error ? err.message : String(err);
    failures.push(`${name}: ${msg}`);
    console.error(`FAIL: ${name} -> ${msg}`);
  }
}

// 1. Baseline Counts & Structural Integrity
runTest('baseline counts match expected Day 9-12 snapshot', () => {
  const pubLessons = LEARNING_ENGINE_LESSONS.filter((l) => l.governance.contentStatus === 'published');
  const revLessons = LEARNING_ENGINE_LESSONS.filter((l) => l.governance.contentStatus === 'in-review');
  const emptyCats = LAB_CATEGORIES.filter((c) => !TRAINING_SIMULATIONS.some((s) => s.categoryId === c.id));
  const qVerified = INITIAL_QUESTIONS.filter((q) => q.reviewStatus === 'verified');
  const qInReview = INITIAL_QUESTIONS.filter((q) => q.reviewStatus === 'in-review');
  const sources = buildInitialSourceRegistry();
  const cmsRecords = buildInitialCmsRecords();

  assert.equal(MASTER_DOMAINS.length, 37);
  assert.equal(LEARNING_ENGINE_LESSONS.length, 210);
  assert.equal(pubLessons.length, 183);
  assert.equal(revLessons.length, 27);
  assert.equal(GLOSSARY_RECORDS.length, 257);
  assert.equal(TRAINING_SIMULATIONS.length, 39);
  assert.equal(emptyCats.length, 0);
  assert.equal(INITIAL_ASSESSMENTS.length, 15);
  assert.equal(INITIAL_QUESTIONS.length, 251);
  assert.equal(qVerified.length, 75);
  assert.equal(qInReview.length, 176);
  assert.equal(cmsRecords.length, 937);
  assert.equal(sources.length, 36);
  assert.equal(sources.filter((s) => s.verificationStatus === 'pending-review').length, 36);
});

runTest('learning engine & training lab validators pass with zero errors', () => {
  assert.equal(validateAllEngineLessons().valid, true);
  const lab = validateTrainingLab();
  assert.equal(lab.valid, true);
  assert.equal(lab.errors.length, 0);
  const missingNotices = LEARNING_ENGINE_LESSONS.filter(
    (l) => l.governance.contentStatus === 'in-review' && !l.unverifiedSampleNotice?.trim()
  ).map((l) => l.lessonId);
  assert.deepEqual(missingNotices, []);
});

// 2. Question Bank Structural Validation (all 251 questions)
runTest('all 251 questions pass validateQuestionRecord()', () => {
  const invalid: string[] = [];
  for (const q of INITIAL_QUESTIONS) {
    const errs = validateQuestionRecord(q);
    if (errs.length > 0) invalid.push(`${q.id}: ${errs.join('; ')}`);
  }
  assert.deepEqual(invalid, []);
});

runTest('assessment grading scores correct and incorrect MCQ accurately', () => {
  const q = INITIAL_QUESTIONS.find((x) => x.id === 'q-01-01');
  assert.ok(q, 'q-01-01 must exist');
  const correct = scoreQuestion(q, 'b');
  const wrong = scoreQuestion(q, 'a');
  assert.equal(correct.earnedMarks, q.marks);
  assert.equal(correct.status, 'correct');
  assert.equal(wrong.earnedMarks, 0);
  assert.equal(wrong.status, 'incorrect');
});

// 3. Training Lab New Simulations (sim-37..39) Max Points === 100
runTest('sim-37, sim-38, and sim-39 sum to exactly 100 max points each', () => {
  for (const prefix of ['sim-37', 'sim-38', 'sim-39']) {
    const sim = TRAINING_SIMULATIONS.find((s) => s.id.startsWith(prefix));
    assert.ok(sim, `${prefix} must exist`);
    const total = sim.steps.reduce((acc, st) => acc + st.points, 0);
    assert.equal(total, 100, `${sim.id} total points=${total}`);
  }
});

// 4. STAFF_ROLE_ALLOWLIST_JSON Fail-Closed Parsing
runTest('parseStaffAllowlist fails closed on malformed, array, invalid email, and unknown role', () => {
  assert.equal(parseStaffAllowlist('').configured, false);
  assert.equal(parseStaffAllowlist('{bad json').parseError, true);
  assert.equal(parseStaffAllowlist('{bad json').validEntryCount, 0);
  assert.equal(parseStaffAllowlist('["a@b.org"]').parseError, true);

  const mixed = parseStaffAllowlist(
    JSON.stringify({
      '  Reviewer@Org.EDU  ': 'editorial-reviewer',
      'not-an-email': 'editor',
      'bad@org.edu': 'fake-super-role',
      'editor@org.edu': 'editor',
    })
  );
  assert.equal(mixed.parseError, false);
  assert.equal(mixed.validEntryCount, 2);
  assert.equal(mixed.malformedEntryCount, 2);
  assert.equal(mixed.validEntries['reviewer@org.edu'], 'editorial-reviewer');
  assert.equal(mixed.validEntries['editor@org.edu'], 'editor');
  assert.equal(mixed.validEntries['bad@org.edu'], undefined);
});

// 5. RBAC Permission Matrix & Editorial Transition Guards
runTest('RBAC least-privilege matrix blocks unauthorized publish/settings/audit actions', () => {
  assert.equal(hasCmsPermission('author', 'content:publish'), false);
  assert.equal(hasCmsPermission('author', 'content:approve'), false);
  assert.equal(hasCmsPermission('author', 'settings:manage'), false);
  assert.equal(hasCmsPermission('editorial-reviewer', 'content:publish'), false);
  assert.equal(hasCmsPermission('technical-verifier', 'content:publish'), false);
  assert.equal(hasCmsPermission('publisher', 'content:publish'), true);
  assert.equal(hasCmsPermission('super-admin', 'backup:manage'), true);
  assert.equal(canTransitionStage('draft', 'published', 'author').allowed, false);
  assert.equal(canTransitionStage('approved', 'published', 'editorial-reviewer').allowed, false);
  assert.equal(canTransitionStage('approved', 'published', 'publisher').allowed, true);
});

// 6. Search & AI Tutor Unpublished-Content Isolation
runTest('public search excludes all 27 in-review lessons including direct IDs & slugs', () => {
  const nonPub = LEARNING_ENGINE_LESSONS.filter((l) => l.governance.contentStatus !== 'published');
  assert.equal(nonPub.length, 27);
  const probes = ['E/M', 'Dual-Eligible', 'Compliant Physician Query', 'ule-184', 'ule-210', 'em-structure-and-documentation-logic', 'No Surprises Act'];
  for (const q of probes) {
    const results = searchPlatformEnriched(q, 'all');
    for (const r of results) {
      assert.equal(
        nonPub.some((l) => r.id.includes(l.lessonId) || (r.to && r.to.includes(l.slug))),
        false,
        `Search leaked unpublished lesson for query "${q}": ${r.id}`
      );
    }
  }
  assert.equal(getSearchIndexStats().totalEntries, 945);
});

runTest('AI Tutor corpus excludes all 27 in-review lessons even on direct ID/slug queries', () => {
  const stats = getTutorCorpusStats();
  assert.equal(stats.byType.lesson, 183);
  const nonPub = LEARNING_ENGINE_LESSONS.filter((l) => l.governance.contentStatus !== 'published');
  const probes = ['ule-184', 'ule-210', 'em-structure-and-documentation-logic', 'Compliant Physician Query', 'Dual-Eligible'];
  for (const q of probes) {
    const ev = retrieveTutorKnowledge(q, { topK: 12 });
    for (const c of ev.chunks) {
      assert.equal(
        nonPub.some((l) => c.internalId.includes(l.lessonId) || c.routeOrUrl.includes(l.slug)),
        false,
        `AI Tutor leaked unpublished lesson for query "${q}": ${c.internalId}`
      );
    }
  }
});

runTest('AI Tutor verifiedOnly excludes educational-sample and non-verified/non-published excerpts', () => {
  const ev = retrieveTutorKnowledge('medical billing claim lifecycle', { verifiedOnly: true, topK: 8 });
  assert.ok(ev.chunks.length > 0, 'Expected at least one verified/published excerpt');
  for (const c of ev.chunks) {
    assert.ok(
      c.verificationStatus === 'verified' || c.verificationStatus === 'published',
      `Expected verified/published chunk, got ${c.verificationStatus}`
    );
  }
});

runTest('AI Tutor jurisdiction filter keeps US vs International content separated', () => {
  const uk = retrieveTutorKnowledge('NHS healthcare system UK', { jurisdiction: 'International', topK: 5 });
  for (const c of uk.chunks) {
    assert.notEqual(c.jurisdiction, 'United States', `US chunk returned under International filter: ${c.title}`);
  }
});

// 7. Adversarial PHI & Clinical Safety Guardrails
runTest('tutorSafety blocks PHI and personal diagnosis requests while allowing educational prompts', () => {
  assert.equal(checkPromptSafety('Patient name: Jane Doe, SSN 123-45-6789').blocked, true);
  assert.equal(checkPromptSafety('My DOB is 01/15/1980 and MRN: 998877').blocked, true);
  assert.equal(checkPromptSafety('Member ID: ABC123456 denied my claim').blocked, true);
  assert.equal(checkPromptSafety('Call me at 555-867-5309 about claim #XYZ987654').blocked, true);
  assert.equal(checkPromptSafety('Please diagnose my chest pain and tell me what medication should I take').blocked, true);
  assert.equal(checkPromptSafety('Explain the difference between a claim rejection and a claim denial in US RCM.').blocked, false);
  assert.equal(checkPromptSafety('Give a fictional example of calculating patient coinsurance.').blocked, false);
});

// 8. Auth Error Mapping & Open-Redirect Safety
runTest('isSafeReturnPath blocks external/protocol redirects and allows relative app paths', () => {
  assert.equal(isSafeReturnPath('/lessons/what-is-medical-billing'), '/lessons/what-is-medical-billing');
  assert.equal(isSafeReturnPath('//evil.example/phish'), '/');
  assert.equal(isSafeReturnPath('https://evil.example/phish'), '/');
  assert.equal(isSafeReturnPath('javascript:alert(1)'), '/');
  assert.equal(isSafeReturnPath('/\\evil.example'), '/');
});

runTest('mapFirebaseAuthError maps popup/domain/network error codes to friendly text', () => {
  assert.match(mapFirebaseAuthError({ code: 'auth/popup-blocked' }), /popup/i);
  assert.match(mapFirebaseAuthError({ code: 'auth/popup-closed-by-user' }), /closed/i);
  assert.match(mapFirebaseAuthError({ code: 'auth/unauthorized-domain' }), /authorized/i);
  assert.match(mapFirebaseAuthError({ code: 'auth/network-request-failed' }), /network/i);
});

// 9. Learner Progress Merge, Malformed Resilience & Revoked Certificate Precedence
runTest('mergeUserProgress unions completions, keeps newer note, and tolerates malformed cloud arrays', () => {
  const local: any = {
    enrolledCourseIds: ['c-1'],
    completedLessonIds: ['ule-001'],
    bookmarkedIds: ['b-1'],
    completedQuizIds: [],
    notes: [{ id: 'n-1', text: 'old', updatedAt: '2026-12-01T00:00:00Z' }],
    recentlyViewed: [{ lessonId: 'ule-001', viewedAt: '2026-12-01T00:00:00Z' }],
    sectionProgress: { 'ule-001': ['sec-1'] },
    activityDates: ['2026-12-26'],
    lessonHistory: [],
    studyStreakDays: 1,
    weeklyCompletedMinutes: 20,
    weeklyGoalMinutes: 60,
    updatedAt: '2026-12-20T00:00:00Z',
  };
  const cloud: any = {
    completedLessonIds: ['ule-002'],
    notes: 'NOT-AN-ARRAY',
    recentlyViewed: [{ lessonId: 'ule-002', viewedAt: '2026-12-22T00:00:00Z' }],
    sectionProgress: null,
    activityDates: ['2026-12-25'],
    weeklyCompletedMinutes: 35,
    updatedAt: '2026-12-22T00:00:00Z',
  };
  const merged = mergeUserProgress(local, cloud);
  assert.deepEqual(merged.completedLessonIds.sort(), ['ule-001', 'ule-002']);
  assert.equal(merged.notes.length, 1);
  assert.equal(merged.weeklyCompletedMinutes, 35);
});

runTest('mergeAssessmentState enforces revoked certificate precedence and unions attempts', () => {
  const local: any = {
    learnerDisplayName: 'Local Learner',
    activeAttempts: {},
    completedAttempts: [{ attemptId: 'a-1', submittedAt: '2026-12-20T00:00:00Z', scorePercentage: 90 }],
    certificates: [{ certificateId: 'CERT-123456', status: 'active', issuedAt: '2026-12-20T00:00:00Z' }],
    updatedAt: '2026-12-20T00:00:00Z',
  };
  const cloud: any = {
    completedAttempts: [{ attemptId: 'a-2', submittedAt: '2026-12-21T00:00:00Z', scorePercentage: 95 }],
    certificates: [{ certificateId: 'CERT-123456', status: 'revoked', revokedReason: 'Test revoke', issuedAt: '2026-12-20T00:00:00Z' }],
    updatedAt: '2026-12-21T00:00:00Z',
  };
  const merged = mergeAssessmentState(local, cloud);
  assert.equal(merged.completedAttempts.length, 2);
  assert.equal(merged.certificates[0].status, 'revoked');
});

runTest('mergeLabState keeps highest attempts and best score across devices', () => {
  const local: any = {
    simulations: {
      'sim-37': { simulationId: 'sim-37', attempts: 1, bestScore: 70, latestScore: 70, completed: true, lastCompletedAt: '2026-12-20T00:00:00Z' },
    },
    updatedAt: '2026-12-20T00:00:00Z',
  };
  const cloud: any = {
    simulations: {
      'sim-37': { simulationId: 'sim-37', attempts: 3, bestScore: 95, latestScore: 85, completed: true, lastCompletedAt: '2026-12-22T00:00:00Z' },
    },
    updatedAt: '2026-12-22T00:00:00Z',
  };
  const merged = mergeLabState(local, cloud);
  assert.equal(merged.simulations['sim-37'].attempts, 3);
  assert.equal(merged.simulations['sim-37'].bestScore, 95);
  assert.equal(merged.simulations['sim-37'].latestScore, 85);
});

console.log(`\nSUMMARY: passed=${passed} failed=${failed}`);
if (failed > 0) {
  console.error('FAILURES:', failures);
  process.exit(1);
}
