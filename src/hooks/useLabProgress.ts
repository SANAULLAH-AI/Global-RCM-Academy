import { useCallback, useEffect, useState } from 'react';
import type {
  LabProgressState,
  LabSyncAdapter,
  SimulationAnswersMap,
  SimulationAttemptReport,
} from '../types/trainingLab';

const STORAGE_KEY = 'global-rcm-academy-lab-v1';

const DEFAULT_STATE: LabProgressState = {
  simulations: {},
  updatedAt: '2026-12-22T12:00:00.000Z',
};

function readInitialLabState(): LabProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<LabProgressState>;
    return {
      simulations: parsed.simulations && typeof parsed.simulations === 'object' ? parsed.simulations : {},
      lastActiveSimulationId: parsed.lastActiveSimulationId,
      updatedAt: parsed.updatedAt ?? DEFAULT_STATE.updatedAt,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export const localLabSyncAdapter: LabSyncAdapter = {
  mode: 'local-demo',
  async load() {
    return readInitialLabState();
  },
  async save(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota restrictions
    }
  },
};

export function useLabProgress() {
  const [labState, setLabState] = useState<LabProgressState>(() => readInitialLabState());

  useEffect(() => {
    void localLabSyncAdapter.save(labState);
  }, [labState]);

  const saveInProgress = useCallback(
    (simulationId: string, currentStepIndex: number, answers: SimulationAnswersMap) => {
      setLabState((prev) => {
        const existing = prev.simulations[simulationId] ?? {
          simulationId,
          attempts: 0,
          bestScore: 0,
          latestScore: 0,
          completed: false,
        };
        return {
          ...prev,
          lastActiveSimulationId: simulationId,
          updatedAt: new Date().toISOString(),
          simulations: {
            ...prev.simulations,
            [simulationId]: {
              ...existing,
              inProgress: {
                currentStepIndex,
                answers,
                updatedAt: new Date().toISOString(),
              },
            },
          },
        };
      });
    },
    []
  );

  const recordCompletedAttempt = useCallback((report: SimulationAttemptReport) => {
    setLabState((prev) => {
      const existing = prev.simulations[report.simulationId] ?? {
        simulationId: report.simulationId,
        attempts: 0,
        bestScore: 0,
        latestScore: 0,
        completed: false,
      };
      return {
        ...prev,
        lastActiveSimulationId: report.simulationId,
        updatedAt: report.completedAt,
        simulations: {
          ...prev.simulations,
          [report.simulationId]: {
            simulationId: report.simulationId,
            attempts: existing.attempts + 1,
            bestScore: Math.max(existing.bestScore, report.scorePercent),
            latestScore: report.scorePercent,
            completed: true,
            lastCompletedAt: report.completedAt,
            lastReport: report,
            inProgress: undefined,
          },
        },
      };
    });
  }, []);

  const clearInProgress = useCallback((simulationId: string) => {
    setLabState((prev) => {
      const existing = prev.simulations[simulationId];
      if (!existing) return prev;
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        simulations: {
          ...prev.simulations,
          [simulationId]: {
            ...existing,
            inProgress: undefined,
          },
        },
      };
    });
  }, []);

  const replaceLabStateFromMerge = useCallback((merged: LabProgressState) => {
    setLabState(merged);
  }, []);

  return {
    labState,
    saveInProgress,
    recordCompletedAttempt,
    clearInProgress,
    replaceLabStateFromMerge,
  };
}
