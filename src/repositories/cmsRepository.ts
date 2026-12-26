import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import type { CmsGovernanceRecord, SourceRegistryRecord, StaffRole } from '../types/cms';

const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;

function sanitizeId(raw: string): string {
  const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);
  return cleaned && ID_PATTERN.test(cleaned) ? cleaned : `id-${Date.now()}`;
}

function clamp(text: string | undefined, max: number): string {
  return (text ?? '').slice(0, max);
}

function ensureHttpUrl(url: string): string {
  const trimmed = url.trim();
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed.slice(0, 1000);
  }
  throw new Error('Source URL must begin with http:// or https://');
}

export interface PersistedAuditLogDoc {
  logId: string;
  action: string;
  resourceType: string;
  resourceId: string;
  actorUid: string;
  actorRole: string;
  outcome: 'success' | 'denied' | 'error';
  summary: string;
  createdAt?: unknown;
}

export interface PersistedCmsRevisionDoc {
  revisionId: string;
  recordId: string;
  version: string;
  stage: string;
  title: string;
  summary: string;
  changeSummary: string;
  actorUid: string;
  actorName: string;
  createdAt?: unknown;
}

export interface PaginatedResult<T> {
  items: T[];
  hasMore: boolean;
}

export const cmsRepository = {
  async saveCmsRecordWithRevision(
    record: CmsGovernanceRecord,
    changeSummary: string,
    actorRole: StaffRole
  ): Promise<{ recordId: string; revisionId: string }> {
    const user = auth?.currentUser;
    if (!user) throw new Error('Sign in required to persist CMS records to Firestore.');
    const recordId = sanitizeId(record.id);
    const revisionId = sanitizeId(`rev-${record.version.replace(/\./g, '-')}-${Date.now()}`);
    const path = `cmsRecords/${recordId}`;

    try {
      const ref = doc(db, 'cmsRecords', recordId);
      const existing = await getDoc(ref);
      const batch = writeBatch(db);

      const baseFields = {
        id: recordId,
        slug: sanitizeId(record.slug),
        contentType: clamp(record.contentType, 64),
        title: clamp(record.title || 'Untitled', 240),
        summary: clamp(record.summary, 2000),
        body: clamp(record.body, 12000),
        jurisdiction: clamp(record.jurisdiction, 80),
        stage: record.stage,
        sensitivity: record.sensitivity,
        version: clamp(record.version, 32),
        includeInAiTutor: Boolean(record.includeInAiTutor),
        authorName: clamp(record.author || user.displayName || user.email || 'Staff', 120),
        assignedReviewer: clamp(record.assignedReviewer, 120),
        nextReviewDate: clamp(record.nextReviewDate, 32),
        sourceIds: (record.sourceIds ?? []).slice(0, 25).map((s) => clamp(s, 128)),
        updatedAt: serverTimestamp(),
      };

      if (existing.exists()) {
        batch.update(ref, baseFields);
      } else {
        batch.set(ref, {
          ...baseFields,
          authorUid: user.uid,
          createdAt: serverTimestamp(),
        });
      }

      const revRef = doc(db, 'cmsRecords', recordId, 'revisions', revisionId);
      batch.set(revRef, {
        revisionId,
        recordId,
        version: clamp(record.version, 32),
        stage: record.stage,
        title: clamp(record.title || 'Untitled', 240),
        summary: clamp(record.summary, 2000),
        changeSummary: clamp(changeSummary || 'Updated CMS record', 500),
        actorUid: user.uid,
        actorName: clamp(user.displayName || user.email || 'Staff', 120),
        createdAt: serverTimestamp(),
      });

      const logId = sanitizeId(`log-cms-${Date.now()}`);
      const logRef = doc(db, 'auditLogs', logId);
      batch.set(logRef, {
        logId,
        action: existing.exists() ? 'cms.record.update' : 'cms.record.create',
        resourceType: 'cmsRecord',
        resourceId: recordId,
        actorUid: user.uid,
        actorRole: clamp(actorRole, 40),
        outcome: 'success',
        summary: clamp(`${existing.exists() ? 'Updated' : 'Created'} ${record.title} (${record.stage}, v${record.version})`, 600),
        createdAt: serverTimestamp(),
      });

      await batch.commit();
      return { recordId, revisionId };
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },

  async listCmsRecords(pageSize = 50): Promise<PaginatedResult<Record<string, unknown>>> {
    const safeLimit = Math.max(1, Math.min(pageSize, 100));
    try {
      const q = query(
        collection(db, 'cmsRecords'),
        orderBy('updatedAt', 'desc'),
        limit(safeLimit)
      );
      const snap = await getDocs(q);
      return {
        items: snap.docs.map((d) => d.data() as Record<string, unknown>),
        hasMore: snap.size === safeLimit,
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'cmsRecords');
    }
  },

  async listRecordRevisions(recordId: string, pageSize = 25): Promise<PersistedCmsRevisionDoc[]> {
    const cleanId = sanitizeId(recordId);
    const path = `cmsRecords/${cleanId}/revisions`;
    try {
      const q = query(
        collection(db, 'cmsRecords', cleanId, 'revisions'),
        orderBy('createdAt', 'desc'),
        limit(Math.max(1, Math.min(pageSize, 50)))
      );
      const snap = await getDocs(q);
      return snap.docs.map((d) => d.data() as PersistedCmsRevisionDoc);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },

  async saveSourceRecord(source: SourceRegistryRecord, actorRole: StaffRole): Promise<string> {
    const user = auth?.currentUser;
    if (!user) throw new Error('Sign in required to persist Source Registry items.');
    const sourceId = sanitizeId(source.id);
    const path = `sourceRegistry/${sourceId}`;

    try {
      const ref = doc(db, 'sourceRegistry', sourceId);
      const existing = await getDoc(ref);
      const payload = {
        id: sourceId,
        organization: clamp(source.organization, 200),
        title: clamp(source.title, 240),
        officialUrl: ensureHttpUrl(source.officialUrl),
        category: clamp(source.category, 64),
        jurisdiction: clamp(source.jurisdiction, 80),
        verificationStatus: source.verificationStatus,
        reliability: clamp(source.reliability, 40),
        urlCheckStatus: source.urlCheckStatus,
        reviewNotes: clamp(source.reviewNotes, 1500),
        active: Boolean(source.active),
        updatedByUid: user.uid,
        updatedAt: serverTimestamp(),
      };
      if (existing.exists()) {
        await updateDoc(ref, payload);
      } else {
        await setDoc(ref, payload);
      }
      await this.appendAuditLog({
        action: existing.exists() ? 'source.update' : 'source.create',
        resourceType: 'sourceRegistry',
        resourceId: sourceId,
        actorRole,
        outcome: 'success',
        summary: `Saved source "${source.title}" (${source.verificationStatus})`,
      });
      return sourceId;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },

  async listAuditLogs(pageSize = 40): Promise<PersistedAuditLogDoc[]> {
    try {
      const q = query(
        collection(db, 'auditLogs'),
        orderBy('createdAt', 'desc'),
        limit(Math.max(1, Math.min(pageSize, 100)))
      );
      const snap = await getDocs(q);
      return snap.docs.map((d) => d.data() as PersistedAuditLogDoc);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'auditLogs');
    }
  },

  async appendAuditLog(entry: {
    action: string;
    resourceType: string;
    resourceId: string;
    actorRole: string;
    outcome: 'success' | 'denied' | 'error';
    summary: string;
  }): Promise<void> {
    const user = auth?.currentUser;
    if (!user) return;
    const logId = sanitizeId(`log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`);
    const path = `auditLogs/${logId}`;
    try {
      await setDoc(doc(db, 'auditLogs', logId), {
        logId,
        action: clamp(entry.action, 100),
        resourceType: clamp(entry.resourceType, 64),
        resourceId: clamp(entry.resourceId, 128),
        actorUid: user.uid,
        actorRole: clamp(entry.actorRole, 40),
        outcome: entry.outcome,
        summary: clamp(entry.summary, 600),
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  },

  async saveTutorPlatformSettings(
    settings: {
      tutorEnabled: boolean;
      verifiedOnlyDefault: boolean;
      rateLimitPerMinute: number;
      notes?: string;
    },
    actorRole: StaffRole
  ): Promise<void> {
    const user = auth?.currentUser;
    if (!user) throw new Error('Sign in required to save platform settings.');
    const path = 'platformSettings/ai-tutor';
    try {
      const ref = doc(db, 'platformSettings', 'ai-tutor');
      const existing = await getDoc(ref);
      const payload = {
        id: 'ai-tutor',
        tutorEnabled: Boolean(settings.tutorEnabled),
        verifiedOnlyDefault: Boolean(settings.verifiedOnlyDefault),
        rateLimitPerMinute: Math.max(1, Math.min(300, Number(settings.rateLimitPerMinute) || 20)),
        notes: clamp(settings.notes, 1000),
        updatedByUid: user.uid,
        updatedAt: serverTimestamp(),
      };
      if (existing.exists()) {
        await updateDoc(ref, payload);
      } else {
        await setDoc(ref, payload);
      }
      await this.appendAuditLog({
        action: 'settings.ai_tutor.update',
        resourceType: 'platformSetting',
        resourceId: 'ai-tutor',
        actorRole,
        outcome: 'success',
        summary: 'Updated AI Tutor governance settings in Firestore.',
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },
};
