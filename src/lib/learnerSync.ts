import {
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { auth, db } from './firebase';
import type { UserProgress } from '../types/models';
import type { AssessmentProgressState, Certificate } from '../types/assessment';
import type { LabProgressState } from '../types/trainingLab';

export type CloudSyncStatus = 'local-only' | 'syncing' | 'synced' | 'error';

export interface PublicCertificateRecord {
  certificateId: string;
  holderUid: string;
  holderDisplayName: string;
  assessmentId: string;
  title: string;
  issuedAt: string;
  scorePercentage: number;
  gradeLabel: string;
  status: 'active' | 'revoked';
  revokedReason?: string;
  disclaimer: string;
}

const MAX_PAYLOAD_CHARS = 240_000;
const CERT_ID_PATTERN = /^[a-zA-Z0-9_-]{8,80}$/;

function parseTimeMs(iso?: string): number {
  if (!iso) return 0;
  const ms = Date.parse(iso);
  return Number.isNaN(ms) ? 0 : ms;
}

function uniqueStrings(a: string[] = [], b: string[] = []): string[] {
  return Array.from(new Set([...a, ...b].filter((x) => typeof x === 'string' && x.length > 0)));
}

/**
 * Computes consecutive daily learning streak strictly from real activity date strings (YYYY-MM-DD).
 * Returns 0 when no activity timestamps exist rather than inventing a fake streak.
 */
export function computeStreakFromDates(dates: string[] = [], now: Date = new Date()): number {
  const valid = new Set(dates.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)));
  if (valid.size === 0) return 0;
  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const todayStr = today.toISOString().slice(0, 10);
  const yesterday = new Date(today.getTime() - 86_400_000);
  const yesterdayStr = yesterday.toISOString().slice(0, 10);

  let cursor: Date | null = valid.has(todayStr)
    ? today
    : valid.has(yesterdayStr)
      ? yesterday
      : null;
  if (!cursor) return 0;

  let streak = 0;
  while (cursor && valid.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor = new Date(cursor.getTime() - 86_400_000);
  }
  return streak;
}

/**
 * Non-destructive merge for local and cloud learner progress.
 * Unions completions/bookmarks/enrollments/section progress, keeps newer note revisions,
 * prevents duplicates, and never silently discards newer timestamps.
 */
function safeArray<T>(val: unknown): T[] {
  return Array.isArray(val) ? (val as T[]) : [];
}

function safeRecord<T>(val: unknown): Record<string, T> {
  return val && typeof val === 'object' && !Array.isArray(val) ? (val as Record<string, T>) : {};
}

export function mergeUserProgress(local: UserProgress, cloud: Partial<UserProgress>): UserProgress {
  const noteMap = new Map<string, UserProgress['notes'][number]>();
  for (const n of [...safeArray<UserProgress['notes'][number]>(cloud.notes), ...safeArray<UserProgress['notes'][number]>(local.notes)]) {
    if (!n || typeof n !== 'object' || !n.id) continue;
    const prev = noteMap.get(n.id);
    if (!prev || parseTimeMs(n.updatedAt) >= parseTimeMs(prev.updatedAt)) {
      noteMap.set(n.id, n);
    }
  }
  const mergedNotes = Array.from(noteMap.values()).sort(
    (a, b) => parseTimeMs(b.updatedAt) - parseTimeMs(a.updatedAt)
  );

  const visitMap = new Map<string, NonNullable<UserProgress['recentlyViewed']>[number]>();
  for (const v of [
    ...safeArray<NonNullable<UserProgress['recentlyViewed']>[number]>(cloud.recentlyViewed),
    ...safeArray<NonNullable<UserProgress['recentlyViewed']>[number]>(local.recentlyViewed),
  ]) {
    if (!v || typeof v !== 'object' || !v.lessonId) continue;
    const prev = visitMap.get(v.lessonId);
    if (!prev || parseTimeMs(v.viewedAt) >= parseTimeMs(prev.viewedAt)) {
      visitMap.set(v.lessonId, v);
    }
  }
  const mergedRecent = Array.from(visitMap.values())
    .sort((a, b) => parseTimeMs(b.viewedAt) - parseTimeMs(a.viewedAt))
    .slice(0, 30);

  const sectionProgress: Record<string, string[]> = {};
  const cloudSections = safeRecord<string[]>(cloud.sectionProgress);
  const localSections = safeRecord<string[]>(local.sectionProgress);
  const allSectionKeys = new Set([
    ...Object.keys(cloudSections),
    ...Object.keys(localSections),
  ]);
  for (const k of allSectionKeys) {
    sectionProgress[k] = uniqueStrings(safeArray<string>(localSections[k]), safeArray<string>(cloudSections[k]));
  }

  const historyMap = new Map<string, NonNullable<UserProgress['lessonHistory']>[number]>();
  for (const h of [
    ...safeArray<NonNullable<UserProgress['lessonHistory']>[number]>(cloud.lessonHistory),
    ...safeArray<NonNullable<UserProgress['lessonHistory']>[number]>(local.lessonHistory),
  ]) {
    if (!h || typeof h !== 'object' || !h.lessonId) continue;
    historyMap.set(`${h.lessonId}|${h.action}|${h.timestamp}`, h);
  }
  const mergedHistory = Array.from(historyMap.values())
    .sort((a, b) => parseTimeMs(b.timestamp) - parseTimeMs(a.timestamp))
    .slice(0, 100);

  const activityDates = uniqueStrings(
    safeArray<string>(local.activityDates),
    safeArray<string>(cloud.activityDates)
  ).sort();
  const lastAccessed =
    parseTimeMs(local.lastAccessed?.timestamp) >= parseTimeMs(cloud.lastAccessed?.timestamp)
      ? local.lastAccessed ?? cloud.lastAccessed
      : cloud.lastAccessed ?? local.lastAccessed;

  const updatedAt =
    parseTimeMs(local.updatedAt) >= parseTimeMs(cloud.updatedAt)
      ? local.updatedAt
      : cloud.updatedAt ?? local.updatedAt;

  const computedStreak =
    activityDates.length > 0
      ? computeStreakFromDates(activityDates)
      : Math.max(local.studyStreakDays || 0, cloud.studyStreakDays || 0);

  return {
    ...local,
    enrolledCourseIds: uniqueStrings(local.enrolledCourseIds, cloud.enrolledCourseIds),
    completedLessonIds: uniqueStrings(local.completedLessonIds, cloud.completedLessonIds),
    bookmarkedIds: uniqueStrings(local.bookmarkedIds, cloud.bookmarkedIds),
    completedQuizIds: uniqueStrings(local.completedQuizIds, cloud.completedQuizIds),
    notes: mergedNotes,
    recentlyViewed: mergedRecent,
    sectionProgress,
    activityDates,
    lessonHistory: mergedHistory,
    lastAccessed,
    studyStreakDays: computedStreak,
    weeklyCompletedMinutes: Math.max(local.weeklyCompletedMinutes || 0, cloud.weeklyCompletedMinutes || 0),
    weeklyGoalMinutes:
      parseTimeMs(local.updatedAt) >= parseTimeMs(cloud.updatedAt)
        ? local.weeklyGoalMinutes
        : cloud.weeklyGoalMinutes ?? local.weeklyGoalMinutes,
    updatedAt,
  };
}

export function mergeAssessmentState(
  local: AssessmentProgressState,
  cloud: Partial<AssessmentProgressState>
): AssessmentProgressState {
  const attemptMap = new Map<string, AssessmentProgressState['completedAttempts'][number]>();
  for (const a of [...(cloud.completedAttempts ?? []), ...(local.completedAttempts ?? [])]) {
    const prev = attemptMap.get(a.attemptId);
    if (!prev || parseTimeMs(a.submittedAt) >= parseTimeMs(prev.submittedAt)) {
      attemptMap.set(a.attemptId, a);
    }
  }
  const completedAttempts = Array.from(attemptMap.values()).sort(
    (a, b) => parseTimeMs(b.submittedAt) - parseTimeMs(a.submittedAt)
  );

  const certMap = new Map<string, Certificate>();
  for (const c of [...(cloud.certificates ?? []), ...(local.certificates ?? [])]) {
    const prev = certMap.get(c.certificateId);
    if (!prev) {
      certMap.set(c.certificateId, c);
    } else if (prev.status === 'revoked' || c.status === 'revoked') {
      certMap.set(c.certificateId, prev.status === 'revoked' ? prev : c);
    }
  }

  const activeAttempts = { ...(cloud.activeAttempts ?? {}), ...local.activeAttempts };
  const cloudNewer = parseTimeMs(cloud.updatedAt) > parseTimeMs(local.updatedAt);

  return {
    ...local,
    learnerDisplayName: cloudNewer
      ? cloud.learnerDisplayName || local.learnerDisplayName
      : local.learnerDisplayName || cloud.learnerDisplayName || 'Demo Learner',
    activeAttempts,
    completedAttempts,
    certificates: Array.from(certMap.values()).sort(
      (a, b) => parseTimeMs(b.issuedAt) - parseTimeMs(a.issuedAt)
    ),
    updatedAt: cloudNewer ? cloud.updatedAt ?? local.updatedAt : local.updatedAt,
  };
}

export function mergeLabState(local: LabProgressState, cloud: Partial<LabProgressState>): LabProgressState {
  const mergedSims = { ...local.simulations };
  for (const [simId, cRec] of Object.entries(cloud.simulations ?? {})) {
    const lRec = mergedSims[simId];
    if (!lRec) {
      mergedSims[simId] = cRec;
      continue;
    }
    const cloudCompletedNewer = parseTimeMs(cRec.lastCompletedAt) > parseTimeMs(lRec.lastCompletedAt);
    const cloudInProgNewer =
      parseTimeMs(cRec.inProgress?.updatedAt) > parseTimeMs(lRec.inProgress?.updatedAt);
    mergedSims[simId] = {
      simulationId: simId,
      attempts: Math.max(lRec.attempts, cRec.attempts),
      bestScore: Math.max(lRec.bestScore, cRec.bestScore),
      latestScore: cloudCompletedNewer ? cRec.latestScore : lRec.latestScore,
      completed: lRec.completed || cRec.completed,
      lastCompletedAt: cloudCompletedNewer ? cRec.lastCompletedAt : lRec.lastCompletedAt,
      lastReport: cloudCompletedNewer ? cRec.lastReport : lRec.lastReport,
      inProgress: cloudInProgNewer ? cRec.inProgress : lRec.inProgress,
    };
  }
  const cloudNewer = parseTimeMs(cloud.updatedAt) > parseTimeMs(local.updatedAt);
  return {
    simulations: mergedSims,
    lastActiveSimulationId: cloudNewer
      ? cloud.lastActiveSimulationId ?? local.lastActiveSimulationId
      : local.lastActiveSimulationId ?? cloud.lastActiveSimulationId,
    updatedAt: cloudNewer ? cloud.updatedAt ?? local.updatedAt : local.updatedAt,
  };
}

async function writeSyncDoc(
  uid: string,
  docId: 'progress' | 'assessments' | 'lab' | 'career',
  payload: unknown,
  clientUpdatedAt: string
): Promise<void> {
  const serialized = JSON.stringify(payload);
  if (serialized.length > MAX_PAYLOAD_CHARS) {
    throw new Error(`Sync payload for ${docId} exceeds safe size limit.`);
  }
  await setDoc(doc(db, 'learners', uid, 'syncState', docId), {
    uid,
    docId,
    schemaVersion: '1.0',
    payloadJson: serialized,
    clientUpdatedAt: clientUpdatedAt.slice(0, 40),
    updatedAt: serverTimestamp(),
  });
}

async function readSyncDoc<T>(
  uid: string,
  docId: 'progress' | 'assessments' | 'lab' | 'career'
): Promise<Partial<T> | null> {
  const snap = await getDoc(doc(db, 'learners', uid, 'syncState', docId));
  if (!snap.exists()) return null;
  const raw = snap.data() as { payloadJson?: unknown };
  if (typeof raw.payloadJson !== 'string') return null;
  try {
    const parsed = JSON.parse(raw.payloadJson) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    return parsed as Partial<T>;
  } catch {
    return null;
  }
}

export async function syncLearnerSnapshot(
  localProgress: UserProgress,
  localAssessments: AssessmentProgressState,
  localLab: LabProgressState
): Promise<{
  ok: boolean;
  message: string;
  mergedProgress: UserProgress;
  mergedAssessments: AssessmentProgressState;
  mergedLab: LabProgressState;
  syncedAt?: string;
}> {
  const user = auth?.currentUser;
  if (!user) {
    return {
      ok: false,
      message: 'Sign in with Google to enable optional cross-device cloud sync.',
      mergedProgress: localProgress,
      mergedAssessments: localAssessments,
      mergedLab: localLab,
    };
  }

  const [cloudProg, cloudAsmt, cloudLab] = await Promise.all([
    readSyncDoc<UserProgress>(user.uid, 'progress'),
    readSyncDoc<AssessmentProgressState>(user.uid, 'assessments'),
    readSyncDoc<LabProgressState>(user.uid, 'lab'),
  ]);

  const mergedProgress = cloudProg ? mergeUserProgress(localProgress, cloudProg) : localProgress;
  const mergedAssessments = cloudAsmt
    ? mergeAssessmentState(localAssessments, cloudAsmt)
    : localAssessments;
  const mergedLab = cloudLab ? mergeLabState(localLab, cloudLab) : localLab;

  const nowIso = new Date().toISOString();
  await Promise.all([
    writeSyncDoc(user.uid, 'progress', mergedProgress, mergedProgress.updatedAt || nowIso),
    writeSyncDoc(user.uid, 'assessments', {
      learnerDisplayName: mergedAssessments.learnerDisplayName,
      activeAttempts: mergedAssessments.activeAttempts,
      completedAttempts: mergedAssessments.completedAttempts,
      certificates: mergedAssessments.certificates,
      updatedAt: mergedAssessments.updatedAt || nowIso,
    }, mergedAssessments.updatedAt || nowIso),
    writeSyncDoc(user.uid, 'lab', mergedLab, mergedLab.updatedAt || nowIso),
  ]);

  return {
    ok: true,
    message: 'Safely merged and synced local and cloud learner records.',
    mergedProgress,
    mergedAssessments,
    mergedLab,
    syncedAt: nowIso,
  };
}

export async function publishPublicCertificate(cert: Certificate): Promise<boolean> {
  const user = auth?.currentUser;
  if (!user || !user.emailVerified) return false;
  if (!CERT_ID_PATTERN.test(cert.certificateId)) return false;
  if (cert.scorePercentage < 70 || cert.scorePercentage > 100) return false;
  if (cert.status === 'revoked') return false;

  const cleanCertId = cert.certificateId.trim();
  const ref = doc(db, 'publicCertificates', cleanCertId);
  const existing = await getDoc(ref);
  if (existing.exists()) return true;

  await setDoc(ref, {
    certificateId: cleanCertId,
    holderUid: user.uid,
    holderDisplayName: (cert.learnerDisplayName || 'Academy Learner').slice(0, 100),
    assessmentId: cert.assessmentId.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 100),
    title: cert.title.slice(0, 200),
    issuedAt: cert.issuedAt.slice(0, 40),
    scorePercentage: Math.round(cert.scorePercentage),
    gradeLabel: cert.gradeLabel.slice(0, 40),
    status: 'active',
    disclaimer: cert.disclaimer.slice(0, 320),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return true;
}

export async function fetchPublicCertificate(
  certificateId: string
): Promise<PublicCertificateRecord | null> {
  const clean = certificateId.trim();
  if (!CERT_ID_PATTERN.test(clean)) return null;
  const snap = await getDoc(doc(db, 'publicCertificates', clean));
  if (!snap.exists()) return null;
  return snap.data() as PublicCertificateRecord;
}

export async function deleteLearnerCloudData(): Promise<number> {
  const user = auth?.currentUser;
  if (!user) throw new Error('Sign in required to delete cloud-synced data.');
  const docIds = ['progress', 'assessments', 'lab', 'career'] as const;
  let removed = 0;
  for (const id of docIds) {
    try {
      await deleteDoc(doc(db, 'learners', user.uid, 'syncState', id));
      removed += 1;
    } catch {
      // Ignore missing docs
    }
  }
  return removed;
}
