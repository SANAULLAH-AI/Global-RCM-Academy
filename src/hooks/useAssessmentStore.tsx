import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  INITIAL_ASSESSMENTS,
  INITIAL_QUESTIONS,
  QUESTION_CATEGORIES,
  getCategoryMap,
} from '../data/assessments';
import type {
  Assessment,
  AssessmentAttempt,
  AssessmentProgressState,
  AssessmentResult,
  AssessmentReview,
  AssessmentSyncAdapter,
  Certificate,
  LearnerAnswerValue,
  Question,
  ReviewStatus,
} from '../types/assessment';
import {
  buildEmptyResponseMap,
  computeGradeLabel,
  evaluateAssessmentAttempt,
  shuffleWithSeed,
} from '../utils/assessmentScoring';
import { auth } from '../lib/firebase';
import { publishPublicCertificate } from '../lib/learnerSync';

export const ASSESSMENT_STORAGE_KEY = 'global-rcm-academy-assessments-v1';

const DEFAULT_STATE: AssessmentProgressState = {
  learnerDisplayName: 'Demo Learner',
  activeAttempts: {},
  completedAttempts: [],
  certificates: [],
  customQuestions: [],
  customAssessments: [],
  assessmentOverrides: {},
  questionStatusOverrides: {},
  reviews: [],
  updatedAt: '2026-12-22T12:00:00.000Z',
};

function readInitialState(): AssessmentProgressState {
  try {
    const raw = window.localStorage.getItem(ASSESSMENT_STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AssessmentProgressState>;
    return {
      learnerDisplayName: parsed.learnerDisplayName?.trim() || DEFAULT_STATE.learnerDisplayName,
      activeAttempts:
        parsed.activeAttempts && typeof parsed.activeAttempts === 'object'
          ? parsed.activeAttempts
          : {},
      completedAttempts: Array.isArray(parsed.completedAttempts) ? parsed.completedAttempts : [],
      certificates: Array.isArray(parsed.certificates) ? parsed.certificates : [],
      customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [],
      customAssessments: Array.isArray(parsed.customAssessments) ? parsed.customAssessments : [],
      assessmentOverrides:
        parsed.assessmentOverrides && typeof parsed.assessmentOverrides === 'object'
          ? parsed.assessmentOverrides
          : {},
      questionStatusOverrides:
        parsed.questionStatusOverrides && typeof parsed.questionStatusOverrides === 'object'
          ? parsed.questionStatusOverrides
          : {},
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
      updatedAt: parsed.updatedAt ?? DEFAULT_STATE.updatedAt,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export const localAssessmentSyncAdapter: AssessmentSyncAdapter = {
  mode: 'local-demo',
  async load() {
    return readInitialState();
  },
  async save(state) {
    try {
      window.localStorage.setItem(ASSESSMENT_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota restrictions
    }
  },
};

function generateCertId(assessmentNumber: string, existingCount: number): string {
  const year = new Date().getFullYear();
  const token = Math.random().toString(36).slice(2, 6).toUpperCase();
  const seq = String(existingCount + 1).padStart(3, '0');
  return `GRCM-EDU-${year}-${assessmentNumber}-${seq}-${token}`;
}

export interface SubmitOutcome {
  duplicateBlocked: boolean;
  attempt: AssessmentAttempt;
  result: AssessmentResult;
  certificateIssued?: Certificate;
}

interface AssessmentContextValue {
  state: AssessmentProgressState;
  questions: Question[];
  questionsById: Map<string, Question>;
  assessments: Assessment[];
  categoriesById: Map<string, ReturnType<typeof getCategoryMap> extends Map<string, infer V> ? V : never>;
  setLearnerDisplayName: (name: string) => void;
  getStandardAttemptCount: (assessmentId: string) => number;
  getRemainingAttempts: (assessment: Assessment) => number | null;
  startAttempt: (
    assessment: Assessment,
    mode?: 'standard' | 'practice' | 'retry-incorrect',
    subsetQuestionIds?: string[]
  ) => { ok: boolean; reason?: string; attempt?: AssessmentAttempt };
  saveResponse: (
    assessmentId: string,
    questionId: string,
    answer: LearnerAnswerValue,
    flaggedForReview?: boolean
  ) => void;
  toggleFlagForReview: (assessmentId: string, questionId: string) => void;
  setCurrentQuestionIndex: (assessmentId: string, idx: number) => void;
  submitAttempt: (
    assessmentId: string,
    submissionId: string,
    expiredAutoSubmit?: boolean
  ) => SubmitOutcome | null;
  discardActiveAttempt: (assessmentId: string) => void;
  verifyCertificateById: (certificateId: string) => Certificate | undefined;
  replaceAssessmentStateFromMerge: (merged: AssessmentProgressState) => void;
  // Admin actions (kept gated inside AdminShell UI)
  saveCustomQuestion: (question: Question) => void;
  updateQuestionReviewStatus: (questionId: string, status: ReviewStatus, note?: string) => void;
  saveCustomAssessment: (assessment: Assessment) => void;
  updateAssessmentSettings: (
    assessmentId: string,
    patch: Partial<Pick<Assessment, 'status' | 'passingPercentage' | 'timeLimitMinutes' | 'maxAttempts'>>
  ) => void;
}

const AssessmentContext = createContext<AssessmentContextValue | null>(null);

export function AssessmentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AssessmentProgressState>(() => readInitialState());
  const submittedIdsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    void localAssessmentSyncAdapter.save(state);
  }, [state]);

  const categoriesById = useMemo(() => getCategoryMap(QUESTION_CATEGORIES), []);

  const questions = useMemo(() => {
    const overrides = state.questionStatusOverrides;
    const base = [...INITIAL_QUESTIONS, ...state.customQuestions];
    const dedup = new Map<string, Question>();
    for (const q of base) {
      const status = overrides[q.id];
      dedup.set(q.id, status ? { ...q, reviewStatus: status } : q);
    }
    return Array.from(dedup.values());
  }, [state.customQuestions, state.questionStatusOverrides]);

  const questionsById = useMemo(
    () => new Map(questions.map((q) => [q.id, q])),
    [questions]
  );

  const assessments = useMemo(() => {
    const overrides = state.assessmentOverrides;
    const combined = [...INITIAL_ASSESSMENTS, ...state.customAssessments];
    const dedup = new Map<string, Assessment>();
    for (const a of combined) {
      const patch = overrides[a.id];
      dedup.set(a.id, patch ? { ...a, ...patch } : a);
    }
    return Array.from(dedup.values());
  }, [state.customAssessments, state.assessmentOverrides]);

  const setLearnerDisplayName = useCallback((name: string) => {
    const cleaned = name.trim();
    if (!cleaned) return;
    setState((prev) => ({
      ...prev,
      learnerDisplayName: cleaned,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const getStandardAttemptCount = useCallback(
    (assessmentId: string) =>
      state.completedAttempts.filter(
        (a) => a.assessmentId === assessmentId && a.mode === 'standard'
      ).length,
    [state.completedAttempts]
  );

  const getRemainingAttempts = useCallback(
    (assessment: Assessment) => {
      if (!assessment.maxAttempts) return null;
      const used = getStandardAttemptCount(assessment.id);
      return Math.max(0, assessment.maxAttempts - used);
    },
    [getStandardAttemptCount]
  );

  const startAttempt = useCallback(
    (
      assessment: Assessment,
      mode: 'standard' | 'practice' | 'retry-incorrect' = 'standard',
      subsetQuestionIds?: string[]
    ) => {
      if (mode === 'standard' && assessment.maxAttempts) {
        const used = state.completedAttempts.filter(
          (a) => a.assessmentId === assessment.id && a.mode === 'standard'
        ).length;
        if (used >= assessment.maxAttempts) {
          return {
            ok: false,
            reason: `Maximum ${assessment.maxAttempts} standard attempts reached for this assessment.`,
          };
        }
      }

      const seed = `${assessment.id}-${Date.now()}`;
      const baseIds =
        subsetQuestionIds && subsetQuestionIds.length > 0
          ? subsetQuestionIds.filter((id) => questionsById.has(id))
          : assessment.selectionRules.questionIds.filter((id) => questionsById.has(id));

      const questionOrder =
        assessment.randomizeQuestions && mode !== 'retry-incorrect'
          ? shuffleWithSeed(baseIds, seed)
          : [...baseIds];

      const optionOrders: Record<string, string[]> = {};
      for (const qid of questionOrder) {
        const q = questionsById.get(qid);
        if (!q?.options || q.options.length === 0) continue;
        const optIds = q.options.map((o) => o.id);
        optionOrders[qid] =
          assessment.randomizeOptions && q.type !== 'workflow-sequencing'
            ? shuffleWithSeed(optIds, `${seed}-${qid}`)
            : q.type === 'workflow-sequencing'
              ? shuffleWithSeed(optIds, `wf-${seed}-${qid}`)
              : optIds;
      }

      const now = new Date();
      const applyTimer = mode === 'standard' && Boolean(assessment.timeLimitMinutes);
      const expiresAt = applyTimer
        ? new Date(now.getTime() + (assessment.timeLimitMinutes ?? 0) * 60_000).toISOString()
        : undefined;

      const attempt: AssessmentAttempt = {
        attemptId: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        assessmentId: assessment.id,
        mode,
        questionOrder,
        optionOrders,
        responses: buildEmptyResponseMap(questionOrder),
        currentQuestionIndex: 0,
        startedAt: now.toISOString(),
        expiresAt,
        status: 'in-progress',
      };

      setState((prev) => ({
        ...prev,
        activeAttempts: {
          ...prev.activeAttempts,
          [assessment.id]: attempt,
        },
        updatedAt: now.toISOString(),
      }));

      return { ok: true, attempt };
    },
    [state.completedAttempts, questionsById]
  );

  const saveResponse = useCallback(
    (
      assessmentId: string,
      questionId: string,
      answer: LearnerAnswerValue,
      flaggedForReview?: boolean
    ) => {
      setState((prev) => {
        const active = prev.activeAttempts[assessmentId];
        if (!active || active.status === 'submitted') return prev;
        const existing = active.responses[questionId];
        return {
          ...prev,
          activeAttempts: {
            ...prev.activeAttempts,
            [assessmentId]: {
              ...active,
              responses: {
                ...active.responses,
                [questionId]: {
                  questionId,
                  answer,
                  flaggedForReview: flaggedForReview ?? existing?.flaggedForReview ?? false,
                  updatedAt: new Date().toISOString(),
                },
              },
            },
          },
          updatedAt: new Date().toISOString(),
        };
      });
    },
    []
  );

  const toggleFlagForReview = useCallback((assessmentId: string, questionId: string) => {
    setState((prev) => {
      const active = prev.activeAttempts[assessmentId];
      if (!active || active.status === 'submitted') return prev;
      const existing = active.responses[questionId] ?? {
        questionId,
        answer: undefined,
        flaggedForReview: false,
        updatedAt: '',
      };
      return {
        ...prev,
        activeAttempts: {
          ...prev.activeAttempts,
          [assessmentId]: {
            ...active,
            responses: {
              ...active.responses,
              [questionId]: {
                ...existing,
                flaggedForReview: !existing.flaggedForReview,
                updatedAt: new Date().toISOString(),
              },
            },
          },
        },
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const setCurrentQuestionIndex = useCallback((assessmentId: string, idx: number) => {
    setState((prev) => {
      const active = prev.activeAttempts[assessmentId];
      if (!active) return prev;
      const clamped = Math.max(0, Math.min(idx, active.questionOrder.length - 1));
      return {
        ...prev,
        activeAttempts: {
          ...prev.activeAttempts,
          [assessmentId]: {
            ...active,
            currentQuestionIndex: clamped,
          },
        },
      };
    });
  }, []);

  const submitAttempt = useCallback(
    (
      assessmentId: string,
      submissionId: string,
      expiredAutoSubmit: boolean = false
    ): SubmitOutcome | null => {
      // Idempotency guard against accidental double-clicks or racing timer triggers
      const alreadySubmitted = state.completedAttempts.find(
        (a) => a.submissionId === submissionId
      );
      if (alreadySubmitted && alreadySubmitted.result) {
        return {
          duplicateBlocked: true,
          attempt: alreadySubmitted,
          result: alreadySubmitted.result,
        };
      }
      if (submittedIdsRef.current.has(submissionId)) {
        return null;
      }

      const active = state.activeAttempts[assessmentId];
      const assessment = assessments.find((a) => a.id === assessmentId);
      if (!active || !assessment || active.status === 'submitted') return null;

      submittedIdsRef.current.add(submissionId);
      const nowMs = Date.now();
      const result = evaluateAssessmentAttempt(
        assessment,
        active,
        questionsById,
        categoriesById,
        nowMs,
        expiredAutoSubmit
      );

      const promptSnapshots: Record<string, string> = {};
      for (const qid of active.questionOrder) {
        const q = questionsById.get(qid);
        if (q) promptSnapshots[qid] = q.prompt.slice(0, 240);
      }

      const finalized: AssessmentAttempt = {
        ...active,
        submissionId,
        submittedAt: new Date(nowMs).toISOString(),
        status: 'submitted',
        assessmentVersion: assessment.lastReviewed || '1.0',
        passingPercentageSnapshot: assessment.passingPercentage,
        questionPromptSnapshots: promptSnapshots,
        result,
      };

      let certificateIssued: Certificate | undefined;

      // Only issue certificate on genuine standard-mode pass when none exists yet for this assessment
      const eligible =
        finalized.mode === 'standard' &&
        Boolean(assessment.certificateEligible) &&
        result.passed;

      const existingCert = state.certificates.find((c) => c.assessmentId === assessment.id);
      if (eligible && !existingCert) {
        certificateIssued = {
          certificateId: generateCertId(assessment.number, state.certificates.length),
          learnerDisplayName: state.learnerDisplayName,
          assessmentId: assessment.id,
          title: assessment.certificateTitle ?? `${assessment.title} — Educational Completion Certificate`,
          issuedAt: finalized.submittedAt!,
          scorePercentage: result.percentage,
          gradeLabel: computeGradeLabel(result.percentage),
          academyName: 'Global RCM Academy',
          verificationNote: auth?.currentUser?.emailVerified
            ? 'Issued with optional public verification ID lookup enabled.'
            : 'Local educational completion record stored in this browser workspace.',
          disclaimer:
            'Educational Completion Certificate only. Not an AAPC, AHIMA, university, government, or other accredited professional certification.',
          status: 'active',
        };
        if (auth?.currentUser?.emailVerified) {
          const certRef = certificateIssued;
          void publishPublicCertificate(certRef)
            .then((published) => {
              if (!published) return;
              setState((prev) => ({
                ...prev,
                certificates: prev.certificates.map((c) =>
                  c.certificateId === certRef.certificateId
                    ? { ...c, cloudPublished: true }
                    : c
                ),
              }));
            })
            .catch((err) => {
              console.warn('[Certificates] Optional public verification sync skipped:', err);
            });
        }
      }

      setState((prev) => {
        if (prev.completedAttempts.some((a) => a.submissionId === submissionId)) {
          return prev;
        }
        const nextActive = { ...prev.activeAttempts };
        delete nextActive[assessmentId];
        return {
          ...prev,
          activeAttempts: nextActive,
          completedAttempts: [finalized, ...prev.completedAttempts],
          certificates: certificateIssued
            ? [certificateIssued, ...prev.certificates]
            : prev.certificates,
          updatedAt: finalized.submittedAt!,
        };
      });

      return {
        duplicateBlocked: false,
        attempt: finalized,
        result,
        certificateIssued,
      };
    },
    [state, assessments, questionsById, categoriesById]
  );

  const discardActiveAttempt = useCallback((assessmentId: string) => {
    setState((prev) => {
      const next = { ...prev.activeAttempts };
      delete next[assessmentId];
      return { ...prev, activeAttempts: next, updatedAt: new Date().toISOString() };
    });
  }, []);

  const verifyCertificateById = useCallback(
    (certificateId: string) => {
      const cleaned = certificateId.trim().toUpperCase();
      if (!cleaned) return undefined;
      return state.certificates.find((c) => c.certificateId.toUpperCase() === cleaned);
    },
    [state.certificates]
  );

  const replaceAssessmentStateFromMerge = useCallback((merged: AssessmentProgressState) => {
    setState(merged);
  }, []);

  const saveCustomQuestion = useCallback((question: Question) => {
    setState((prev) => {
      const existingIdx = prev.customQuestions.findIndex((q) => q.id === question.id);
      const nextCustom =
        existingIdx >= 0
          ? prev.customQuestions.map((q, i) => (i === existingIdx ? question : q))
          : [question, ...prev.customQuestions];
      return {
        ...prev,
        customQuestions: nextCustom,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const updateQuestionReviewStatus = useCallback(
    (questionId: string, status: ReviewStatus, note: string = 'Updated in Admin Question Bank.') => {
      const review: AssessmentReview = {
        id: `rev-${Date.now()}`,
        targetType: 'question',
        targetId: questionId,
        status,
        reviewerNote: note,
        reviewedAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        questionStatusOverrides: {
          ...prev.questionStatusOverrides,
          [questionId]: status,
        },
        reviews: [review, ...prev.reviews].slice(0, 50),
        updatedAt: review.reviewedAt,
      }));
    },
    []
  );

  const saveCustomAssessment = useCallback((assessment: Assessment) => {
    setState((prev) => {
      const existingIdx = prev.customAssessments.findIndex((a) => a.id === assessment.id);
      const nextCustom =
        existingIdx >= 0
          ? prev.customAssessments.map((a, i) => (i === existingIdx ? assessment : a))
          : [assessment, ...prev.customAssessments];
      return {
        ...prev,
        customAssessments: nextCustom,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const updateAssessmentSettings = useCallback(
    (
      assessmentId: string,
      patch: Partial<
        Pick<Assessment, 'status' | 'passingPercentage' | 'timeLimitMinutes' | 'maxAttempts'>
      >
    ) => {
      setState((prev) => ({
        ...prev,
        assessmentOverrides: {
          ...prev.assessmentOverrides,
          [assessmentId]: {
            ...(prev.assessmentOverrides[assessmentId] ?? {}),
            ...patch,
          },
        },
        updatedAt: new Date().toISOString(),
      }));
    },
    []
  );

  const value = useMemo(
    () => ({
      state,
      questions,
      questionsById,
      assessments,
      categoriesById,
      setLearnerDisplayName,
      getStandardAttemptCount,
      getRemainingAttempts,
      startAttempt,
      saveResponse,
      toggleFlagForReview,
      setCurrentQuestionIndex,
      submitAttempt,
      discardActiveAttempt,
      verifyCertificateById,
      replaceAssessmentStateFromMerge,
      saveCustomQuestion,
      updateQuestionReviewStatus,
      saveCustomAssessment,
      updateAssessmentSettings,
    }),
    [
      state,
      questions,
      questionsById,
      assessments,
      categoriesById,
      setLearnerDisplayName,
      getStandardAttemptCount,
      getRemainingAttempts,
      startAttempt,
      saveResponse,
      toggleFlagForReview,
      setCurrentQuestionIndex,
      submitAttempt,
      discardActiveAttempt,
      verifyCertificateById,
      replaceAssessmentStateFromMerge,
      saveCustomQuestion,
      updateQuestionReviewStatus,
      saveCustomAssessment,
      updateAssessmentSettings,
    ]
  );

  return <AssessmentContext.Provider value={value}>{children}</AssessmentContext.Provider>;
}

export function useAssessmentStore() {
  const ctx = useContext(AssessmentContext);
  if (!ctx) throw new Error('useAssessmentStore must be used inside AssessmentProvider');
  return ctx;
}
