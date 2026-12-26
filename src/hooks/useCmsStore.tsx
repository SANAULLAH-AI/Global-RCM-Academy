import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  buildInitialCmsRecords,
  buildInitialSourceRegistry,
  bumpVersion,
  canTransitionStage,
  computeNextReviewDate,
  DEFAULT_REVIEW_INTERVALS,
  isDateOverdue,
  isDateUpcoming,
} from '../utils/cmsWorkflow';
import { runUnifiedCmsValidation, validateSingleCmsRecord } from '../utils/cmsValidation';
import { auth, authorizedAdminFetch } from '../lib/firebase';
import { cmsRepository } from '../repositories/cmsRepository';
import {
  hasCmsPermission,
  STAFF_ROLE_LABELS,
  type CmsContentType,
  type CmsGovernanceRecord,
  type CmsJurisdictionScope,
  type CmsNotification,
  type CmsState,
  type CmsSyncAdapter,
  type CmsValidationReport,
  type CmsWorkflowStage,
  type ContentSensitivity,
  type ReviewIntervalConfig,
  type SourceRegistryRecord,
  type StaffRole,
  type TutorGovernanceOverlay,
} from '../types/cms';

const CMS_STORAGE_KEY = 'global-rcm-academy-cms-v1';

function buildInitialState(): CmsState {
  const records = buildInitialCmsRecords();
  const sources = buildInitialSourceRegistry();
  const today = new Date().toISOString().slice(0, 10);

  const overdueCount = records.filter((r) => r.stage === 'published' && isDateOverdue(r.nextReviewDate)).length;
  const awaitingCount = records.filter(
    (r) => r.stage === 'editorial-review' || r.stage === 'technical-verification'
  ).length;
  const unverifiedSources = sources.filter((s) => s.verificationStatus !== 'verified-by-human').length;

  const notifications: CmsNotification[] = [
    {
      id: 'notif-seed-1',
      kind: 'approval-pending',
      title: `${awaitingCount} record(s) awaiting editorial or technical review`,
      message: 'Local demo notification — review queued records inside the Content Reviews screen.',
      createdAt: new Date().toISOString(),
      dismissed: false,
    },
    {
      id: 'notif-seed-2',
      kind: 'info',
      title: `${unverifiedSources} Source Registry entries pending human verification`,
      message: 'Imported references are intentionally marked unclassified until a reviewer verifies publisher authority and live URLs.',
      createdAt: new Date().toISOString(),
      dismissed: false,
    },
  ];
  if (overdueCount > 0) {
    notifications.unshift({
      id: 'notif-seed-overdue',
      kind: 'review-overdue',
      title: `${overdueCount} published record(s) past review date`,
      message: 'Schedule updates or technical verification before relying on time-sensitive guidance.',
      createdAt: new Date().toISOString(),
      dismissed: false,
    });
  }

  return {
    schemaVersion: '1.0.0',
    activeStaffRole: 'super-admin',
    actorDisplayName: 'Staff Preview Operator',
    records,
    sources,
    reviewIntervals: DEFAULT_REVIEW_INTERVALS,
    notifications,
    lastAiSyncAt: null,
    lastAiSyncStatus: 'Not yet synchronized in this browser session.',
    updatedAt: today,
  };
}

export const localCmsSyncAdapter: CmsSyncAdapter = {
  async loadState(): Promise<CmsState | null> {
    try {
      const raw = window.localStorage.getItem(CMS_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<CmsState>;
      if (!Array.isArray(parsed.records) || !Array.isArray(parsed.sources)) return null;
      return {
        ...buildInitialState(),
        ...parsed,
        records: parsed.records,
        sources: parsed.sources,
        reviewIntervals: Array.isArray(parsed.reviewIntervals)
          ? parsed.reviewIntervals
          : DEFAULT_REVIEW_INTERVALS,
        notifications: Array.isArray(parsed.notifications) ? parsed.notifications : [],
      };
    } catch {
      return null;
    }
  },
  async saveState(state: CmsState): Promise<void> {
    try {
      window.localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  },
};

export interface ActionResult {
  ok: boolean;
  message: string;
}

interface CmsContextValue {
  state: CmsState;
  validationReport: CmsValidationReport;
  setActiveStaffRole: (role: StaffRole) => void;
  setActorDisplayName: (name: string) => void;
  createRecord: (draft: {
    contentType: CmsContentType;
    title: string;
    slug: string;
    summary: string;
    body: string;
    jurisdiction: CmsJurisdictionScope;
    sensitivity: ContentSensitivity;
    effectiveDate?: string;
    sourceIds: string[];
    includeInAiTutor: boolean;
  }) => ActionResult;
  updateRecord: (
    recordId: string,
    patch: Partial<
      Pick<
        CmsGovernanceRecord,
        | 'title'
        | 'slug'
        | 'summary'
        | 'body'
        | 'jurisdiction'
        | 'sensitivity'
        | 'effectiveDate'
        | 'nextReviewDate'
        | 'assignedReviewer'
        | 'sourceIds'
        | 'includeInAiTutor'
        | 'payerSpecificNote'
      >
    >,
    changeSummary: string
  ) => ActionResult;
  transitionRecordStage: (
    recordId: string,
    toStage: CmsWorkflowStage,
    comment: string
  ) => ActionResult;
  restoreRecordVersion: (recordId: string, version: string) => ActionResult;
  saveSource: (source: Omit<SourceRegistryRecord, 'updatedAt'>) => ActionResult;
  verifySourceUrlLive: (sourceId: string) => Promise<ActionResult>;
  updateReviewInterval: (config: ReviewIntervalConfig) => ActionResult;
  dismissNotification: (id: string) => void;
  syncWithAiTutor: () => Promise<ActionResult>;
  buildTutorOverlay: () => TutorGovernanceOverlay;
  stats: {
    total: number;
    published: number;
    draft: number;
    pendingReview: number;
    rejected: number;
    archived: number;
    overdue: number;
    upcoming: number;
    sourcesUnverified: number;
    sourcesBroken: number;
  };
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function CmsProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CmsState>(() => {
    try {
      const raw = window.localStorage.getItem(CMS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CmsState>;
        if (Array.isArray(parsed.records) && Array.isArray(parsed.sources)) {
          return {
            ...buildInitialState(),
            ...parsed,
            records: parsed.records,
            sources: parsed.sources,
            reviewIntervals: Array.isArray(parsed.reviewIntervals)
              ? parsed.reviewIntervals
              : DEFAULT_REVIEW_INTERVALS,
            notifications: Array.isArray(parsed.notifications) ? parsed.notifications : [],
          };
        }
      }
    } catch {
      // Fall back to fresh seed
    }
    return buildInitialState();
  });

  useEffect(() => {
    void localCmsSyncAdapter.saveState(state);
  }, [state]);

  const validationReport = useMemo(
    () => runUnifiedCmsValidation(state.records, state.sources),
    [state.records, state.sources]
  );

  const stats = useMemo(() => {
    const total = state.records.length;
    const published = state.records.filter((r) => r.stage === 'published').length;
    const draft = state.records.filter((r) => r.stage === 'draft' || r.stage === 'revision-requested').length;
    const pendingReview = state.records.filter(
      (r) =>
        r.stage === 'editorial-review' ||
        r.stage === 'technical-verification' ||
        r.stage === 'approved' ||
        r.stage === 'scheduled-for-review'
    ).length;
    const rejected = state.records.filter((r) => r.stage === 'rejected').length;
    const archived = state.records.filter((r) => r.stage === 'archived').length;
    const overdue = state.records.filter((r) => r.stage === 'published' && isDateOverdue(r.nextReviewDate)).length;
    const upcoming = state.records.filter(
      (r) => r.stage === 'published' && isDateUpcoming(r.nextReviewDate, 30)
    ).length;
    const sourcesUnverified = state.sources.filter((s) => s.verificationStatus !== 'verified-by-human' && s.active).length;
    const sourcesBroken = state.sources.filter((s) => s.verificationStatus === 'broken-or-inaccessible').length;
    return {
      total,
      published,
      draft,
      pendingReview,
      rejected,
      archived,
      overdue,
      upcoming,
      sourcesUnverified,
      sourcesBroken,
    };
  }, [state.records, state.sources]);

  const setActiveStaffRole = useCallback((role: StaffRole) => {
    setState((prev) => ({ ...prev, activeStaffRole: role, updatedAt: new Date().toISOString() }));
  }, []);

  const setActorDisplayName = useCallback((name: string) => {
    setState((prev) => ({
      ...prev,
      actorDisplayName: name.trim().slice(0, 60) || 'Staff Preview Operator',
    }));
  }, []);

  const createRecord = useCallback<CmsContextValue['createRecord']>(
    (draft) => {
      if (!hasCmsPermission(state.activeStaffRole, 'content:create')) {
        return {
          ok: false,
          message: `Role "${STAFF_ROLE_LABELS[state.activeStaffRole]}" does not have permission to create content.`,
        };
      }
      const cleanTitle = draft.title.trim();
      const cleanSlug =
        draft.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-') ||
        `cms-${Date.now()}`;
      if (!cleanTitle || !draft.summary.trim()) {
        return { ok: false, message: 'Title and summary are required to create a draft record.' };
      }
      if (state.records.some((r) => r.slug === cleanSlug)) {
        return { ok: false, message: `Slug "${cleanSlug}" already exists. Choose a unique slug.` };
      }

      const nowIso = new Date().toISOString().slice(0, 10);
      const id = `cms-custom-${Date.now()}`;
      const newRec: CmsGovernanceRecord = {
        id,
        slug: cleanSlug,
        contentType: draft.contentType,
        title: cleanTitle,
        summary: draft.summary.trim(),
        body: draft.body.trim() || draft.summary.trim(),
        isCustomRecord: true,
        author: state.actorDisplayName,
        assignedReviewer: 'Unassigned Reviewer',
        stage: 'draft',
        sensitivity: draft.sensitivity,
        jurisdiction: draft.jurisdiction,
        effectiveDate: draft.effectiveDate || undefined,
        createdAt: nowIso,
        lastModifiedAt: nowIso,
        lastVerifiedAt: null,
        nextReviewDate: computeNextReviewDate(
          draft.contentType,
          draft.sensitivity,
          state.reviewIntervals,
          nowIso
        ),
        version: '0.1',
        changeSummary: 'Created new draft in Admin CMS.',
        reviewerComments: '',
        sourceIds: draft.sourceIds,
        includeInAiTutor: draft.includeInAiTutor,
        approvalHistory: [
          {
            id: `evt-${Date.now()}`,
            timestamp: new Date().toISOString(),
            actorName: state.actorDisplayName,
            actorRole: state.activeStaffRole,
            fromStage: 'draft',
            toStage: 'draft',
            comment: 'Draft record created.',
          },
        ],
        versions: [
          {
            version: '0.1',
            savedAt: new Date().toISOString(),
            editorName: state.actorDisplayName,
            editorRole: state.activeStaffRole,
            stage: 'draft',
            changeSummary: 'Initial draft creation.',
            snapshot: {
              title: cleanTitle,
              summary: draft.summary.trim(),
              body: draft.body.trim() || draft.summary.trim(),
              jurisdiction: draft.jurisdiction,
              effectiveDate: draft.effectiveDate || undefined,
              sourceIds: draft.sourceIds,
            },
          },
        ],
      };

      setState((prev) => ({
        ...prev,
        records: [newRec, ...prev.records],
        updatedAt: new Date().toISOString(),
      }));
      if (auth?.currentUser) {
        void cmsRepository
          .saveCmsRecordWithRevision(newRec, 'Initial draft creation.', state.activeStaffRole)
          .catch((err) => {
            console.warn('[CMS] Deferred Firestore sync after createRecord:', err);
          });
      }
      return { ok: true, message: `Created draft "${cleanTitle}" (${id}).` };
    },
    [state]
  );

  const updateRecord = useCallback<CmsContextValue['updateRecord']>(
    (recordId, patch, changeSummary) => {
      if (!hasCmsPermission(state.activeStaffRole, 'content:edit')) {
        return {
          ok: false,
          message: `Role "${STAFF_ROLE_LABELS[state.activeStaffRole]}" cannot edit content records.`,
        };
      }
      const target = state.records.find((r) => r.id === recordId);
      if (!target) return { ok: false, message: 'Record not found.' };

      const nextTitle = patch.title?.trim() ?? target.title;
      const nextSummary = patch.summary?.trim() ?? target.summary;
      const nextBody = patch.body ?? target.body;
      const nextJur = patch.jurisdiction ?? target.jurisdiction;
      const nextSources = patch.sourceIds ?? target.sourceIds;
      const nextVersion = bumpVersion(target.version, false);
      const summaryText = changeSummary.trim() || 'Updated content metadata.';

      const updated: CmsGovernanceRecord = {
        ...target,
        ...patch,
        title: nextTitle,
        summary: nextSummary,
        body: nextBody,
        jurisdiction: nextJur,
        sourceIds: nextSources,
        version: nextVersion,
        changeSummary: summaryText,
        lastModifiedAt: new Date().toISOString().slice(0, 10),
        versions: [
          {
            version: nextVersion,
            savedAt: new Date().toISOString(),
            editorName: state.actorDisplayName,
            editorRole: state.activeStaffRole,
            stage: target.stage,
            changeSummary: summaryText,
            snapshot: {
              title: nextTitle,
              summary: nextSummary,
              body: nextBody,
              jurisdiction: nextJur,
              effectiveDate: patch.effectiveDate ?? target.effectiveDate,
              sourceIds: nextSources,
            },
          },
          ...target.versions,
        ].slice(0, 25),
      };

      setState((prev) => ({
        ...prev,
        records: prev.records.map((r) => (r.id === recordId ? updated : r)),
        updatedAt: new Date().toISOString(),
      }));
      if (auth?.currentUser) {
        void cmsRepository
          .saveCmsRecordWithRevision(updated, summaryText, state.activeStaffRole)
          .catch((err) => {
            console.warn('[CMS] Deferred Firestore sync after updateRecord:', err);
          });
      }
      return { ok: true, message: `Saved version ${nextVersion} of "${nextTitle}".` };
    },
    [state]
  );

  const transitionRecordStage = useCallback<CmsContextValue['transitionRecordStage']>(
    (recordId, toStage, comment) => {
      const target = state.records.find((r) => r.id === recordId);
      if (!target) return { ok: false, message: 'Record not found.' };

      const check = canTransitionStage(target.stage, toStage, state.activeStaffRole);
      if (!check.allowed) return { ok: false, message: check.reason ?? 'Transition not allowed.' };

      // Run pre-publish validation to prevent broken/unready content from publishing accidentally
      if (toStage === 'published') {
        const preIssues = validateSingleCmsRecord(
          { ...target, stage: 'published' },
          state.records,
          state.sources
        ).filter((i) => i.severity === 'error');
        if (preIssues.length > 0) {
          return {
            ok: false,
            message: `Publishing blocked by validation: ${preIssues[0].message}`,
          };
        }
      }

      const nowIso = new Date().toISOString();
      const today = nowIso.slice(0, 10);
      const nextVersion = toStage === 'published' ? bumpVersion(target.version, true) : target.version;
      const cleanComment = comment.trim() || `Transitioned to ${toStage}.`;
      const includeAi = toStage === 'archived' || toStage === 'rejected' ? false : target.includeInAiTutor;

      const updated: CmsGovernanceRecord = {
        ...target,
        stage: toStage,
        version: nextVersion,
        includeInAiTutor: includeAi,
        reviewerComments: cleanComment,
        lastModifiedAt: today,
        lastVerifiedAt:
          toStage === 'approved' || toStage === 'published' ? today : target.lastVerifiedAt,
        nextReviewDate:
          toStage === 'published'
            ? computeNextReviewDate(target.contentType, target.sensitivity, state.reviewIntervals, today)
            : target.nextReviewDate,
        changeSummary: cleanComment,
        approvalHistory: [
          {
            id: `evt-${Date.now()}`,
            timestamp: nowIso,
            actorName: state.actorDisplayName,
            actorRole: state.activeStaffRole,
            fromStage: target.stage,
            toStage,
            comment: cleanComment,
          },
          ...target.approvalHistory,
        ],
        versions:
          toStage === 'published'
            ? [
                {
                  version: nextVersion,
                  savedAt: nowIso,
                  editorName: target.author,
                  editorRole: state.activeStaffRole,
                  reviewerName: state.actorDisplayName,
                  stage: 'published' as const,
                  changeSummary: `Published v${nextVersion}: ${cleanComment}`,
                  snapshot: {
                    title: target.title,
                    summary: target.summary,
                    body: target.body,
                    jurisdiction: target.jurisdiction,
                    effectiveDate: target.effectiveDate,
                    sourceIds: target.sourceIds,
                  },
                },
                ...target.versions,
              ].slice(0, 25)
            : target.versions,
      };

      setState((prev) => ({
        ...prev,
        records: prev.records.map((r) => (r.id === recordId ? updated : r)),
        updatedAt: nowIso,
      }));
      if (auth?.currentUser) {
        void cmsRepository
          .saveCmsRecordWithRevision(updated, cleanComment, state.activeStaffRole)
          .catch((err) => {
            console.warn('[CMS] Deferred Firestore sync after transitionRecordStage:', err);
          });
      }
      return {
        ok: true,
        message: `"${target.title}" moved to ${toStage} (v${nextVersion}).`,
      };
    },
    [state]
  );

  const restoreRecordVersion = useCallback<CmsContextValue['restoreRecordVersion']>(
    (recordId, version) => {
      if (!hasCmsPermission(state.activeStaffRole, 'version:restore')) {
        return {
          ok: false,
          message: `Role "${STAFF_ROLE_LABELS[state.activeStaffRole]}" cannot restore previous versions.`,
        };
      }
      const target = state.records.find((r) => r.id === recordId);
      if (!target) return { ok: false, message: 'Record not found.' };
      const snap = target.versions.find((v) => v.version === version);
      if (!snap) return { ok: false, message: `Version ${version} not found.` };

      const newVer = bumpVersion(target.version, false);
      const nowIso = new Date().toISOString();
      const restored: CmsGovernanceRecord = {
        ...target,
        title: snap.snapshot.title,
        summary: snap.snapshot.summary,
        body: snap.snapshot.body,
        jurisdiction: snap.snapshot.jurisdiction,
        effectiveDate: snap.snapshot.effectiveDate,
        sourceIds: snap.snapshot.sourceIds,
        version: newVer,
        stage: 'draft', // Restored content returns to Draft so it must pass review before re-publishing
        lastModifiedAt: nowIso.slice(0, 10),
        changeSummary: `Restored content from v${version} as draft v${newVer}.`,
        approvalHistory: [
          {
            id: `evt-${Date.now()}`,
            timestamp: nowIso,
            actorName: state.actorDisplayName,
            actorRole: state.activeStaffRole,
            fromStage: target.stage,
            toStage: 'draft',
            comment: `Restored v${version} for re-review before publishing.`,
          },
          ...target.approvalHistory,
        ],
        versions: [
          {
            version: newVer,
            savedAt: nowIso,
            editorName: state.actorDisplayName,
            editorRole: state.activeStaffRole,
            stage: 'draft' as const,
            changeSummary: `Restored snapshot from v${version}.`,
            snapshot: { ...snap.snapshot },
          },
          ...target.versions,
        ].slice(0, 25),
      };

      setState((prev) => ({
        ...prev,
        records: prev.records.map((r) => (r.id === recordId ? restored : r)),
        updatedAt: nowIso,
      }));
      if (auth?.currentUser) {
        void cmsRepository
          .saveCmsRecordWithRevision(
            restored,
            `Restored content from v${version} as draft v${newVer}.`,
            state.activeStaffRole
          )
          .catch((err) => {
            console.warn('[CMS] Deferred Firestore sync after restoreRecordVersion:', err);
          });
      }
      return {
        ok: true,
        message: `Restored v${version} as Draft v${newVer}. Re-submit for review before publishing.`,
      };
    },
    [state]
  );

  const saveSource = useCallback<CmsContextValue['saveSource']>(
    (src) => {
      const needsVerify = src.verificationStatus === 'verified-by-human';
      if (needsVerify && !hasCmsPermission(state.activeStaffRole, 'source:verify')) {
        return {
          ok: false,
          message: `Role "${STAFF_ROLE_LABELS[state.activeStaffRole]}" cannot mark sources as verified.`,
        };
      }
      if (!needsVerify && !hasCmsPermission(state.activeStaffRole, 'source:manage')) {
        return {
          ok: false,
          message: `Role "${STAFF_ROLE_LABELS[state.activeStaffRole]}" cannot edit the Source Registry.`,
        };
      }
      if (!src.title.trim() || !src.organization.trim() || !src.officialUrl.trim()) {
        return { ok: false, message: 'Organization, title, and official URL are required.' };
      }

      const full: SourceRegistryRecord = {
        ...src,
        updatedAt: new Date().toISOString().slice(0, 10),
      };

      setState((prev) => {
        const exists = prev.sources.some((s) => s.id === full.id);
        return {
          ...prev,
          sources: exists
            ? prev.sources.map((s) => (s.id === full.id ? full : s))
            : [full, ...prev.sources],
          updatedAt: new Date().toISOString(),
        };
      });
      if (auth?.currentUser) {
        void cmsRepository.saveSourceRecord(full, state.activeStaffRole).catch((err) => {
          console.warn('[CMS] Deferred Firestore sync after saveSource:', err);
        });
      }
      return { ok: true, message: `Saved source "${src.title}" in Source Registry.` };
    },
    [state.activeStaffRole]
  );

  const verifySourceUrlLive = useCallback<CmsContextValue['verifySourceUrlLive']>(
    async (sourceId) => {
      if (!hasCmsPermission(state.activeStaffRole, 'source:verify')) {
        return {
          ok: false,
          message: `Role "${STAFF_ROLE_LABELS[state.activeStaffRole]}" lacks permission to run URL availability checks.`,
        };
      }
      const src = state.sources.find((s) => s.id === sourceId);
      if (!src) return { ok: false, message: 'Source not found.' };

      try {
        const resp = await authorizedAdminFetch('/api/cms/verify-url', {
          method: 'POST',
          body: JSON.stringify({ url: src.officialUrl }),
        });
        const data = (await resp.json()) as {
          ok: boolean;
          reachable?: boolean;
          status?: number;
          checkedAt?: string;
          message?: string;
        };

        const urlCheckStatus: SourceRegistryRecord['urlCheckStatus'] = data.reachable
          ? 'reachable'
          : data.status
            ? 'http-error'
            : 'unreachable';

        setState((prev) => ({
          ...prev,
          sources: prev.sources.map((s) =>
            s.id === sourceId
              ? {
                  ...s,
                  urlCheckStatus,
                  urlCheckHttpCode: data.status,
                  urlCheckedAt: data.checkedAt ?? new Date().toISOString(),
                  lastAccessedDate: data.reachable ? new Date().toISOString().slice(0, 10) : s.lastAccessedDate,
                  verificationStatus:
                    !data.reachable && s.verificationStatus !== 'retired'
                      ? 'broken-or-inaccessible'
                      : s.verificationStatus,
                  updatedAt: new Date().toISOString().slice(0, 10),
                }
              : s
          ),
        }));

        return {
          ok: Boolean(data.reachable),
          message:
            data.message ??
            (data.reachable
              ? `URL responded HTTP ${data.status}. Human authority review is still required.`
              : `URL could not be reached (${data.status ?? 'network error'}). Flagged for human review.`),
        };
      } catch {
        return {
          ok: false,
          message: 'Could not reach server URL check route (/api/cms/verify-url). Source left unverified.',
        };
      }
    },
    [state.activeStaffRole, state.sources]
  );

  const updateReviewInterval = useCallback<CmsContextValue['updateReviewInterval']>(
    (config) => {
      if (!hasCmsPermission(state.activeStaffRole, 'settings:manage')) {
        return {
          ok: false,
          message: `Role "${STAFF_ROLE_LABELS[state.activeStaffRole]}" cannot change review intervals.`,
        };
      }
      setState((prev) => ({
        ...prev,
        reviewIntervals: prev.reviewIntervals.map((i) =>
          i.contentType === config.contentType ? config : i
        ),
        updatedAt: new Date().toISOString(),
      }));
      return { ok: true, message: `Updated review cadence for ${config.contentType}.` };
    },
    [state.activeStaffRole]
  );

  const dismissNotification = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, dismissed: true } : n)),
    }));
  }, []);

  const buildTutorOverlay = useCallback((): TutorGovernanceOverlay => {
    const excludedRecordIds = state.records
      .filter(
        (r) =>
          !r.includeInAiTutor ||
          r.stage === 'archived' ||
          r.stage === 'rejected' ||
          r.stage === 'draft'
      )
      .map((r) => r.id);
    const verifiedRecordIds = state.records
      .filter((r) => r.stage === 'published' && Boolean(r.lastVerifiedAt))
      .map((r) => r.id);
    const archivedSourceIds = state.sources
      .filter((s) => !s.active || s.verificationStatus === 'retired' || s.verificationStatus === 'broken-or-inaccessible')
      .map((s) => s.id.replace(/^src-/, ''));
    return {
      excludedRecordIds,
      verifiedRecordIds,
      archivedSourceIds,
      lastReindexedAt: new Date().toISOString(),
      sourceNote: 'Synced from local Admin CMS governance overlay (dev-stage).',
    };
  }, [state.records, state.sources]);

  const syncWithAiTutor = useCallback<CmsContextValue['syncWithAiTutor']>(async () => {
    if (!hasCmsPermission(state.activeStaffRole, 'ai:sync')) {
      return {
        ok: false,
        message: `Role "${STAFF_ROLE_LABELS[state.activeStaffRole]}" cannot trigger AI Tutor re-indexing.`,
      };
    }
    const overlay = buildTutorOverlay();
    try {
      const resp = await authorizedAdminFetch('/api/cms/tutor-sync', {
        method: 'POST',
        body: JSON.stringify(overlay),
      });
      const data = (await resp.json()) as {
        ok?: boolean;
        message?: string;
        excludedCount?: number;
        verifiedCount?: number;
        lastReindexedAt?: string;
      };
      if (!resp.ok || !data.ok) {
        const msg = data.message ?? 'AI Tutor sync rejected by server.';
        setState((prev) => ({ ...prev, lastAiSyncStatus: `Error: ${msg}` }));
        return { ok: false, message: msg };
      }

      const ts = data.lastReindexedAt ?? new Date().toISOString();
      const msg = `Synced with AI Tutor: ${data.excludedCount ?? overlay.excludedRecordIds.length} excluded (draft/rejected/archived), ${data.verifiedCount ?? overlay.verifiedRecordIds.length} verified-eligible.`;
      setState((prev) => ({
        ...prev,
        lastAiSyncAt: ts,
        lastAiSyncStatus: msg,
        notifications: [
          {
            id: `notif-sync-${Date.now()}`,
            kind: 'ai-sync' as const,
            title: 'AI Tutor governance index updated',
            message: msg,
            createdAt: ts,
            dismissed: false,
          },
          ...prev.notifications,
        ].slice(0, 20),
      }));
      return { ok: true, message: msg };
    } catch {
      const msg = 'Could not reach /api/cms/tutor-sync on the Express server.';
      setState((prev) => ({ ...prev, lastAiSyncStatus: `Error: ${msg}` }));
      return { ok: false, message: msg };
    }
  }, [buildTutorOverlay, state.activeStaffRole]);

  return (
    <CmsContext.Provider
      value={{
        state,
        validationReport,
        setActiveStaffRole,
        setActorDisplayName,
        createRecord,
        updateRecord,
        transitionRecordStage,
        restoreRecordVersion,
        saveSource,
        verifySourceUrlLive,
        updateReviewInterval,
        dismissNotification,
        syncWithAiTutor,
        buildTutorOverlay,
        stats,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCmsStore() {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error('useCmsStore must be used inside CmsProvider');
  return ctx;
}
