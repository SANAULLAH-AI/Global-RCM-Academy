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
  buildBaseCurriculumPlans,
  computeCurriculumCoverage,
} from '../data/curriculum';
import { LEARNING_ENGINE_LESSONS } from '../data/lessons';
import { validateCurriculumCoverage } from '../utils/curriculumValidation';
import type {
  ComputedDomainCoverage,
  CurriculumDomainPlan,
  CurriculumSyncAdapter,
  CurriculumValidationReport,
} from '../types/curriculum';

const CURRICULUM_STORAGE_KEY = 'global-rcm-academy-curriculum-v1';

export const localCurriculumSyncAdapter: CurriculumSyncAdapter = {
  async loadOverrides() {
    try {
      const raw = window.localStorage.getItem(CURRICULUM_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as Record<string, Partial<CurriculumDomainPlan>>;
    } catch {
      return null;
    }
  },
  async saveOverrides(overrides) {
    try {
      window.localStorage.setItem(CURRICULUM_STORAGE_KEY, JSON.stringify(overrides));
    } catch {
      // Ignore storage quota errors
    }
  },
};

interface CurriculumContextValue {
  plans: CurriculumDomainPlan[];
  coverage: ComputedDomainCoverage[];
  validationReport: CurriculumValidationReport;
  updateDomainPlan: (domainId: string, patch: Partial<CurriculumDomainPlan>) => void;
  resetDomainPlan: (domainId: string) => void;
  totals: {
    totalDomains: number;
    domainsWithPublished: number;
    domainsPlannedOrNotStarted: number;
    domainsInProgress: number;
    totalPlannedLessons: number;
    totalPublishedLessons: number;
    totalDraftOrReview: number;
    overallCompletionPercent: number;
    sourceGapDomains: number;
  };
}

const CurriculumContext = createContext<CurriculumContextValue | null>(null);

export function CurriculumProvider({ children }: { children: ReactNode }) {
  const [overrides, setOverrides] = useState<Record<string, Partial<CurriculumDomainPlan>>>(() => {
    try {
      const raw = window.localStorage.getItem(CURRICULUM_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, Partial<CurriculumDomainPlan>>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    void localCurriculumSyncAdapter.saveOverrides(overrides);
  }, [overrides]);

  const plans = useMemo(() => {
    const base = buildBaseCurriculumPlans(LEARNING_ENGINE_LESSONS);
    return base.map((p) => (overrides[p.domainId] ? { ...p, ...overrides[p.domainId] } : p));
  }, [overrides]);

  const coverage = useMemo(
    () => computeCurriculumCoverage(plans, LEARNING_ENGINE_LESSONS),
    [plans]
  );

  const validationReport = useMemo(
    () => validateCurriculumCoverage(plans, LEARNING_ENGINE_LESSONS),
    [plans]
  );

  const totals = useMemo(() => {
    const totalDomains = coverage.length;
    const domainsWithPublished = coverage.filter((c) => c.publishedLessonCount > 0).length;
    const domainsPlannedOrNotStarted = coverage.filter(
      (c) => c.derivedStatus === 'not-started' || c.derivedStatus === 'planned'
    ).length;
    const domainsInProgress = coverage.filter(
      (c) => c.derivedStatus === 'in-progress' || c.derivedStatus === 'editorial-review' || c.derivedStatus === 'draft'
    ).length;
    const totalPlannedLessons = plans.reduce((s, p) => s + p.plannedLessonCount, 0);
    const totalPublishedLessons = LEARNING_ENGINE_LESSONS.filter(
      (l) => l.governance.contentStatus === 'published'
    ).length;
    const totalDraftOrReview = LEARNING_ENGINE_LESSONS.filter(
      (l) => l.governance.contentStatus !== 'published' && l.governance.contentStatus !== 'archived'
    ).length;
    const overallCompletionPercent = Math.round(
      (totalPublishedLessons / Math.max(1, totalPlannedLessons)) * 100
    );
    const sourceGapDomains = coverage.filter((c) => c.hasSourceGap).length;

    return {
      totalDomains,
      domainsWithPublished,
      domainsPlannedOrNotStarted,
      domainsInProgress,
      totalPlannedLessons,
      totalPublishedLessons,
      totalDraftOrReview,
      overallCompletionPercent,
      sourceGapDomains,
    };
  }, [coverage, plans]);

  const updateDomainPlan = useCallback((domainId: string, patch: Partial<CurriculumDomainPlan>) => {
    setOverrides((prev) => ({
      ...prev,
      [domainId]: { ...(prev[domainId] ?? {}), ...patch },
    }));
  }, []);

  const resetDomainPlan = useCallback((domainId: string) => {
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[domainId];
      return next;
    });
  }, []);

  return (
    <CurriculumContext.Provider
      value={{
        plans,
        coverage,
        validationReport,
        updateDomainPlan,
        resetDomainPlan,
        totals,
      }}
    >
      {children}
    </CurriculumContext.Provider>
  );
}

export function useCurriculumStore() {
  const ctx = useContext(CurriculumContext);
  if (!ctx) throw new Error('useCurriculumStore must be used inside CurriculumProvider');
  return ctx;
}
