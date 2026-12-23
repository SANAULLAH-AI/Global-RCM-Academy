import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import {
  DETAILED_CAREER_ROLES,
  INTERVIEW_QUESTIONS,
} from '../data/career';
import type {
  ARCallPracticeRecord,
  CareerReviewStatus,
  CareerState,
  CareerSyncAdapter,
  DetailedCareerRole,
  InterviewPracticeRecord,
  InterviewQuestion,
  JobReadinessResult,
  ResumeDraft,
} from '../types/career';

export const CAREER_STORAGE_KEY = 'global-rcm-academy-careers-v1';

function createEmptyCareerState(): CareerState {
  return {
    version: 1,
    savedRoleIds: [],
    selectedPathwayId: null,
    completedSkillModuleIds: [],
    skillExerciseNotes: {},
    interviewHistory: [],
    arCallLogs: [],
    resumeDrafts: {},
    interviewChecklistDone: [],
    readinessHistory: [],
    customRoles: [],
    customQuestions: [],
    roleStatusOverrides: {},
    questionStatusOverrides: {},
    updatedAt: new Date().toISOString(),
  };
}

export const localCareerSyncAdapter: CareerSyncAdapter = {
  mode: 'local-storage',
  load() {
    try {
      const raw = window.localStorage.getItem(CAREER_STORAGE_KEY);
      if (!raw) return createEmptyCareerState();
      const parsed = JSON.parse(raw) as Partial<CareerState>;
      if (parsed.version !== 1) return createEmptyCareerState();
      return {
        ...createEmptyCareerState(),
        ...parsed,
        savedRoleIds: Array.isArray(parsed.savedRoleIds) ? parsed.savedRoleIds : [],
        completedSkillModuleIds: Array.isArray(parsed.completedSkillModuleIds)
          ? parsed.completedSkillModuleIds
          : [],
        interviewHistory: Array.isArray(parsed.interviewHistory) ? parsed.interviewHistory : [],
        arCallLogs: Array.isArray(parsed.arCallLogs) ? parsed.arCallLogs : [],
        interviewChecklistDone: Array.isArray(parsed.interviewChecklistDone)
          ? parsed.interviewChecklistDone
          : [],
        readinessHistory: Array.isArray(parsed.readinessHistory) ? parsed.readinessHistory : [],
        customRoles: Array.isArray(parsed.customRoles) ? parsed.customRoles : [],
        customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [],
      };
    } catch {
      return createEmptyCareerState();
    }
  },
  save(next) {
    try {
      window.localStorage.setItem(CAREER_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota or storage restriction failures cleanly
    }
  },
};

interface CareerContextValue {
  state: CareerState;
  roles: DetailedCareerRole[];
  questions: InterviewQuestion[];
  toggleSavedRole: (roleId: string) => void;
  setSelectedPathway: (pathwayId: string | null) => void;
  toggleSkillModuleComplete: (moduleId: string) => void;
  saveSkillExerciseNote: (moduleId: string, note: string) => void;
  addInterviewPractice: (record: InterviewPracticeRecord) => void;
  addARCallLog: (record: ARCallPracticeRecord) => void;
  saveResumeDraft: (draft: ResumeDraft) => void;
  toggleInterviewChecklistItem: (item: string) => void;
  recordReadinessResult: (result: JobReadinessResult) => void;
  addCustomQuestion: (question: InterviewQuestion) => void;
  updateRoleStatus: (roleId: string, status: CareerReviewStatus) => void;
  updateQuestionStatus: (questionId: string, status: CareerReviewStatus) => void;
}

const CareerContext = createContext<CareerContextValue | null>(null);

export function CareerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CareerState>(() => localCareerSyncAdapter.load());

  const persist = useCallback((updater: (prev: CareerState) => CareerState) => {
    setState((prev) => {
      const updated = { ...updater(prev), updatedAt: new Date().toISOString() };
      localCareerSyncAdapter.save(updated);
      return updated;
    });
  }, []);

  const roles = useMemo<DetailedCareerRole[]>(() => {
    return [...DETAILED_CAREER_ROLES, ...state.customRoles].map((role) => {
      const override = state.roleStatusOverrides[role.id];
      return override ? { ...role, status: override } : role;
    });
  }, [state.customRoles, state.roleStatusOverrides]);

  const questions = useMemo<InterviewQuestion[]>(() => {
    return [...INTERVIEW_QUESTIONS, ...state.customQuestions].map((q) => {
      const override = state.questionStatusOverrides[q.id];
      return override ? { ...q, status: override } : q;
    });
  }, [state.customQuestions, state.questionStatusOverrides]);

  const toggleSavedRole = useCallback(
    (roleId: string) => {
      persist((prev) => {
        const exists = prev.savedRoleIds.includes(roleId);
        return {
          ...prev,
          savedRoleIds: exists
            ? prev.savedRoleIds.filter((id) => id !== roleId)
            : [...prev.savedRoleIds, roleId],
        };
      });
    },
    [persist]
  );

  const setSelectedPathway = useCallback(
    (pathwayId: string | null) => {
      persist((prev) => ({ ...prev, selectedPathwayId: pathwayId }));
    },
    [persist]
  );

  const toggleSkillModuleComplete = useCallback(
    (moduleId: string) => {
      persist((prev) => {
        const exists = prev.completedSkillModuleIds.includes(moduleId);
        return {
          ...prev,
          completedSkillModuleIds: exists
            ? prev.completedSkillModuleIds.filter((id) => id !== moduleId)
            : [...prev.completedSkillModuleIds, moduleId],
        };
      });
    },
    [persist]
  );

  const saveSkillExerciseNote = useCallback(
    (moduleId: string, note: string) => {
      persist((prev) => ({
        ...prev,
        skillExerciseNotes: { ...prev.skillExerciseNotes, [moduleId]: note },
      }));
    },
    [persist]
  );

  const addInterviewPractice = useCallback(
    (record: InterviewPracticeRecord) => {
      persist((prev) => ({
        ...prev,
        interviewHistory: [record, ...prev.interviewHistory].slice(0, 50),
      }));
    },
    [persist]
  );

  const addARCallLog = useCallback(
    (record: ARCallPracticeRecord) => {
      persist((prev) => ({
        ...prev,
        arCallLogs: [record, ...prev.arCallLogs].slice(0, 50),
      }));
    },
    [persist]
  );

  const saveResumeDraft = useCallback(
    (draft: ResumeDraft) => {
      persist((prev) => ({
        ...prev,
        resumeDrafts: { ...prev.resumeDrafts, [draft.templateId]: draft },
      }));
    },
    [persist]
  );

  const toggleInterviewChecklistItem = useCallback(
    (item: string) => {
      persist((prev) => {
        const exists = prev.interviewChecklistDone.includes(item);
        return {
          ...prev,
          interviewChecklistDone: exists
            ? prev.interviewChecklistDone.filter((x) => x !== item)
            : [...prev.interviewChecklistDone, item],
        };
      });
    },
    [persist]
  );

  const recordReadinessResult = useCallback(
    (result: JobReadinessResult) => {
      persist((prev) => ({
        ...prev,
        readinessHistory: [result, ...prev.readinessHistory].slice(0, 30),
      }));
    },
    [persist]
  );

  const addCustomQuestion = useCallback(
    (question: InterviewQuestion) => {
      persist((prev) => ({
        ...prev,
        customQuestions: [question, ...prev.customQuestions],
      }));
    },
    [persist]
  );

  const updateRoleStatus = useCallback(
    (roleId: string, status: CareerReviewStatus) => {
      persist((prev) => ({
        ...prev,
        roleStatusOverrides: { ...prev.roleStatusOverrides, [roleId]: status },
      }));
    },
    [persist]
  );

  const updateQuestionStatus = useCallback(
    (questionId: string, status: CareerReviewStatus) => {
      persist((prev) => ({
        ...prev,
        questionStatusOverrides: { ...prev.questionStatusOverrides, [questionId]: status },
      }));
    },
    [persist]
  );

  const value: CareerContextValue = {
    state,
    roles,
    questions,
    toggleSavedRole,
    setSelectedPathway,
    toggleSkillModuleComplete,
    saveSkillExerciseNote,
    addInterviewPractice,
    addARCallLog,
    saveResumeDraft,
    toggleInterviewChecklistItem,
    recordReadinessResult,
    addCustomQuestion,
    updateRoleStatus,
    updateQuestionStatus,
  };

  return <CareerContext.Provider value={value}>{children}</CareerContext.Provider>;
}

export function useCareerStore(): CareerContextValue {
  const ctx = useContext(CareerContext);
  if (!ctx) throw new Error('useCareerStore must be used inside CareerProvider');
  return ctx;
}
