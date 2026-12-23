export type LabDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type LabSkillKey =
  | 'accuracy'
  | 'sequence'
  | 'missing-info'
  | 'decision-making'
  | 'operational-concepts';

export type LabWorkflowDiagramKind =
  | 'end-to-end-rcm'
  | 'claim-lifecycle'
  | 'payment-lifecycle'
  | 'denial-workflow'
  | 'ar-followup-workflow';

export interface LabCategoryDefinition {
  id: string;
  order: number;
  name: string;
  summary: string;
}

export interface FictionalRecordField {
  label: string;
  value: string;
  highlight?: 'neutral' | 'warning';
}

export interface FictionalRecordTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface FictionalRecordData {
  title: string;
  disclaimer: string;
  fields?: FictionalRecordField[];
  table?: FictionalRecordTable;
}

export type SimulationStepTask =
  | {
      kind: 'checklist-defects';
      instruction: string;
      options: { id: string; label: string; isDefect: boolean; detail: string }[];
    }
  | {
      kind: 'form-fields';
      instruction: string;
      fields: {
        id: string;
        label: string;
        placeholder: string;
        expectedValue: string;
        helper?: string;
      }[];
    }
  | {
      kind: 'numeric-calc';
      instruction: string;
      prompt: string;
      unitPrefix?: string;
      expectedValue: number;
      tolerance: number;
      formulaHint: string;
      explanation: string;
    }
  | {
      kind: 'single-choice';
      instruction: string;
      options: { id: string; label: string }[];
      correctOptionId: string;
      explanation: string;
    }
  | {
      kind: 'multi-select';
      instruction: string;
      options: { id: string; label: string }[];
      correctOptionIds: string[];
      explanation: string;
    }
  | {
      kind: 'workflow-order';
      instruction: string;
      steps: { id: string; label: string }[];
      correctOrder: string[];
      explanation: string;
    };

export interface SimulationStep {
  id: string;
  title: string;
  skill: LabSkillKey;
  points: number;
  hint: string;
  task: SimulationStepTask;
}

export interface SimulationScenario {
  id: string;
  slug: string;
  number: string;
  title: string;
  categoryId: string;
  difficulty: LabDifficulty;
  estimatedMinutes: number;
  summary: string;
  introContext: string;
  instructions: string[];
  learningObjectives: string[];
  prerequisites: string[];
  workflowDiagram: LabWorkflowDiagramKind;
  fictionalRecord: FictionalRecordData;
  steps: SimulationStep[];
  linkedLessonIds: string[];
  linkedGlossaryIds: string[];
  skillsCovered: LabSkillKey[];
  dataNotice: string;
}

export type StepAnswerValue =
  | string
  | string[]
  | Record<string, string>
  | number
  | undefined;

export type SimulationAnswersMap = Record<string, StepAnswerValue>;

export interface StepScoreResult {
  stepId: string;
  title: string;
  skill: LabSkillKey;
  earned: number;
  max: number;
  status: 'correct' | 'partial' | 'incorrect';
  feedback: string;
}

export interface SimulationAttemptReport {
  simulationId: string;
  completedAt: string;
  earnedPoints: number;
  totalPoints: number;
  scorePercent: number;
  passed: boolean;
  stepResults: StepScoreResult[];
  skillsDemonstrated: LabSkillKey[];
  skillsNeedsImprovement: LabSkillKey[];
}

export interface SavedSimulationProgress {
  simulationId: string;
  attempts: number;
  bestScore: number;
  latestScore: number;
  completed: boolean;
  lastCompletedAt?: string;
  lastReport?: SimulationAttemptReport;
  inProgress?: {
    currentStepIndex: number;
    answers: SimulationAnswersMap;
    updatedAt: string;
  };
}

export interface LabProgressState {
  simulations: Record<string, SavedSimulationProgress>;
  lastActiveSimulationId?: string;
  updatedAt: string;
}

/**
 * Adapter seam preparing Training Lab persistence for future
 * authenticated cloud synchronization (Firestore / PostgreSQL API).
 */
export interface LabSyncAdapter {
  readonly mode: 'local-demo' | 'cloud-sync';
  load(): Promise<LabProgressState | null>;
  save(state: LabProgressState): Promise<void>;
}

export const LAB_SKILL_LABELS: Record<LabSkillKey, string> = {
  accuracy: 'Data & Calculation Accuracy',
  sequence: 'Workflow Sequencing',
  'missing-info': 'Missing Info Detection',
  'decision-making': 'Decision-Making',
  'operational-concepts': 'Operational Understanding',
};
