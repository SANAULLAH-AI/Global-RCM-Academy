export type CareerLevelBand =
  | 'Beginner'
  | 'Entry-Level'
  | 'Intermediate'
  | 'Senior'
  | 'Leadership';

export type CareerMarketScope =
  | 'US RCM'
  | 'International'
  | 'Remote / Outsourcing'
  | 'Global / Comparative';

export type CareerReviewStatus = 'draft' | 'review' | 'verified' | 'published';

export type InterviewCategory =
  | 'Medical Billing Fundamentals'
  | 'Medical Coding Fundamentals'
  | 'AR Calling'
  | 'Denial Management'
  | 'Payment Posting'
  | 'Eligibility Verification'
  | 'Claims Processing'
  | 'Insurance Knowledge'
  | 'RCM Workflows'
  | 'Professional Communication'
  | 'Behavioral'
  | 'Situational';

export type SkillModuleCategory =
  | 'Communication'
  | 'Operations & Execution'
  | 'Critical Thinking'
  | 'Ethics & Compliance'
  | 'Career & Interview';

export interface RoleKPI {
  name: string;
  purpose: string;
  marketNote: string;
}

export interface WorkflowStep {
  step: number;
  title: string;
  detail: string;
}

export interface DetailedCareerRole {
  id: string;
  slug: string;
  number: number;
  title: string;
  track: string;
  levelBand: CareerLevelBand;
  marketScopes: CareerMarketScope[];
  jurisdictionNote: string;
  overview: string;
  typicalResponsibilities: string[];
  dailyWorkflow: WorkflowStep[];
  technicalSkills: string[];
  softSkills: string[];
  foundationalKnowledge: string[];
  commonSoftwareSystems: string[];
  kpis: RoleKPI[];
  entryRequirementsNote: string;
  typicalEntryPaths: string[];
  experienceProgression: string[];
  relatedDomainIds: string[];
  relatedPathwayIds: string[];
  relatedLessonIds: string[];
  relatedGlossaryIds: string[];
  relatedSimulationIds: string[];
  relatedAssessmentIds: string[];
  interviewTopics: string[];
  recommendedSkillModuleIds: string[];
  status: CareerReviewStatus;
  lastReviewed: string;
}

export interface PathwayStage {
  stageNumber: number;
  stageLabel: string;
  roleTitle: string;
  roleId?: string;
  levelBand: CareerLevelBand;
  focusSummary: string;
  requiredSkills: string[];
  recommendedLessonIds: string[];
  recommendedSimulationIds: string[];
  recommendedAssessmentIds: string[];
  recommendedSkillModuleIds: string[];
  milestones: string[];
}

export interface DetailedCareerPathway {
  id: string;
  slug: string;
  title: string;
  summary: string;
  marketNote: string;
  targetAudience: string;
  disclaimer: string;
  stages: PathwayStage[];
  status: CareerReviewStatus;
}

export interface SkillScenarioExercise {
  prompt: string;
  sampleStrongResponse: string;
  selfCheckChecklist: string[];
}

export interface ProfessionalSkillModule {
  id: string;
  slug: string;
  number: number;
  title: string;
  category: SkillModuleCategory;
  difficulty: CareerLevelBand;
  estimatedMinutes: number;
  summary: string;
  whyItMatters: string;
  corePrinciples: string[];
  practicalExamples: { context: string; weakExample: string; strongExample: string; takeaway: string }[];
  scenarioExercise: SkillScenarioExercise;
  keyTakeaways: string[];
  relatedLessonIds: string[];
  relatedGlossaryIds: string[];
  status: CareerReviewStatus;
}

export interface InterviewQuestion {
  id: string;
  category: InterviewCategory;
  difficulty: 'Beginner' | 'Intermediate' | 'Senior';
  roleIds: string[];
  question: string;
  whatItTests: string;
  keyConcepts: string[];
  exampleAnswer: string;
  commonMistakes: string[];
  relatedLessonIds: string[];
  relatedGlossaryIds: string[];
  status: CareerReviewStatus;
}

export interface ConversationLine {
  speaker: 'Agent' | 'Representative';
  line: string;
  note?: string;
}

export interface ARCallingScenario {
  id: string;
  slug: string;
  number: number;
  title: string;
  scenarioType:
    | 'Claim Status'
    | 'Pending Claim Follow-Up'
    | 'Missing Information'
    | 'Denial Clarification'
    | 'Payment Status'
    | 'Appeal Status'
    | 'Authorization Inquiry';
  difficulty: 'Beginner' | 'Intermediate' | 'Senior';
  educationalDisclaimer: string;
  fictionalCaseSummary: string;
  prepChecklist: string[];
  sampleOpening: string;
  questionStructures: string[];
  sampleScript: ConversationLine[];
  documentationTemplate: {
    field: string;
    guidance: string;
    placeholder: string;
  }[];
  outcomeExercisePrompt: string;
  sampleOutcomeOptions: string[];
  expectedNextAction: string;
  commonMistakes: string[];
  relatedLessonIds: string[];
  relatedGlossaryIds: string[];
  relatedSimulationIds: string[];
}

export interface ResumeSectionGuide {
  heading: string;
  purpose: string;
  guidance: string;
  fictionalExample?: string;
  placeholder: string;
}

export interface ResumeGuideTemplate {
  id: string;
  slug: string;
  title: string;
  targetRoleId: string;
  experienceTier: 'Entry-Level' | 'Intermediate / Experienced';
  summary: string;
  fictionalSampleProfile: {
    displayName: string;
    headline: string;
    locationLabel: string;
    summary: string;
    skills: string[];
    bullets: string[];
    educationNote: string;
  };
  sections: ResumeSectionGuide[];
  reviewChecklist: string[];
  status: CareerReviewStatus;
}

export interface JobReadinessDimension {
  key:
    | 'domain-knowledge'
    | 'workflow-understanding'
    | 'practical-simulation'
    | 'communication-skills'
    | 'problem-solving'
    | 'professional-readiness';
  label: string;
  score: number;
  evidence: string;
  status: 'Strong' | 'Developing' | 'Needs Focus';
}

export interface JobReadinessResult {
  id: string;
  roleId: string;
  roleTitle: string;
  computedAt: string;
  overallScore: number;
  readinessBand:
    | 'Exploring Foundations'
    | 'Building Readiness'
    | 'Developing Competence'
    | 'Interview Ready (Self-Assessment)';
  dimensions: JobReadinessDimension[];
  strengths: string[];
  knowledgeGaps: string[];
  completedTraining: {
    lessonsCompleted: number;
    lessonsTotalLinked: number;
    simulationsCompleted: number;
    simulationsTotalLinked: number;
    assessmentsPassed: number;
    assessmentsTotalLinked: number;
    skillModulesCompleted: number;
    skillModulesTotalLinked: number;
  };
  recommendedLessonIds: string[];
  recommendedSimulationIds: string[];
  recommendedAssessmentIds: string[];
  recommendedSkillModuleIds: string[];
  nextMilestone: string;
  disclaimer: string;
}

export interface InterviewPracticeRecord {
  id: string;
  questionId: string;
  roleId: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Senior';
  category: InterviewCategory;
  answerText: string;
  matchedConcepts: string[];
  missedConcepts: string[];
  selfRating: 1 | 2 | 3 | 4 | 5;
  feedbackSummary: string;
  createdAt: string;
}

export interface ARCallPracticeRecord {
  id: string;
  scenarioId: string;
  selectedOutcome: string;
  notesByField: Record<string, string>;
  nextActionNote: string;
  completedAt: string;
}

export interface ResumeDraft {
  templateId: string;
  fullName: string;
  headline: string;
  contactLine: string;
  sectionValues: Record<string, string>;
  updatedAt: string;
}

export interface CareerState {
  version: 1;
  savedRoleIds: string[];
  selectedPathwayId: string | null;
  completedSkillModuleIds: string[];
  skillExerciseNotes: Record<string, string>;
  interviewHistory: InterviewPracticeRecord[];
  arCallLogs: ARCallPracticeRecord[];
  resumeDrafts: Record<string, ResumeDraft>;
  interviewChecklistDone: string[];
  readinessHistory: JobReadinessResult[];
  customRoles: DetailedCareerRole[];
  customQuestions: InterviewQuestion[];
  roleStatusOverrides: Record<string, CareerReviewStatus>;
  questionStatusOverrides: Record<string, CareerReviewStatus>;
  updatedAt: string;
}

export interface CareerSyncAdapter {
  mode: 'local-storage';
  load: () => CareerState;
  save: (state: CareerState) => void;
}
