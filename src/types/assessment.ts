export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type AssessmentFormat =
  | 'lesson-knowledge-check'
  | 'topic-quiz'
  | 'domain-assessment'
  | 'learning-path-assessment'
  | 'practical-lab-evaluation'
  | 'timed-practice-exam'
  | 'comprehensive-mock-exam'
  | 'final-course-assessment';

export const ASSESSMENT_FORMAT_LABELS: Record<AssessmentFormat, string> = {
  'lesson-knowledge-check': 'Lesson Knowledge Check',
  'topic-quiz': 'Topic Quiz',
  'domain-assessment': 'Domain Assessment',
  'learning-path-assessment': 'Learning Path Assessment',
  'practical-lab-evaluation': 'Practical Training Lab Evaluation',
  'timed-practice-exam': 'Timed Practice Exam',
  'comprehensive-mock-exam': 'Comprehensive Mock Exam',
  'final-course-assessment': 'Final Course Assessment',
};

export type QuestionType =
  | 'multiple-choice'
  | 'multiple-select'
  | 'true-false'
  | 'matching'
  | 'fill-in-blank'
  | 'scenario'
  | 'workflow-sequencing'
  | 'numeric-calculation';

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  'multiple-choice': 'Multiple Choice',
  'multiple-select': 'Multiple Select',
  'true-false': 'True / False',
  matching: 'Matching',
  'fill-in-blank': 'Fill in the Blank',
  scenario: 'Scenario-Based',
  'workflow-sequencing': 'Workflow Sequencing',
  'numeric-calculation': 'Numeric Calculation',
};

export type ReviewStatus = 'draft' | 'in-review' | 'verified' | 'published';

export type SourceClassification =
  | 'official-guidance'
  | 'educational-synthesis'
  | 'illustrative-example';

export interface QuestionCategory {
  id: string;
  name: string;
  description: string;
  domainId: string;
}

export interface QuestionOption {
  id: string;
  label: string;
}

export interface MatchingPromptPair {
  promptId: string;
  promptLabel: string;
  matchId: string;
  matchLabel: string;
}

export interface AnswerKey {
  correctOptionId?: string;
  correctOptionIds?: string[];
  correctBoolean?: boolean;
  /** Map from promptId -> expected matchId */
  correctMatches?: Record<string, string>;
  /** Accepted normalized strings for fill-in-blank */
  acceptedTextAnswers?: string[];
  /** Ordered array of step option IDs */
  correctOrder?: string[];
  /** Numeric target and inclusive tolerance */
  numericValue?: number;
  numericTolerance?: number;
  unitPrefix?: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  categoryId: string;
  taxonomyDomainId: string;
  topic: string;
  difficulty: DifficultyLevel;
  marks: number;
  prompt: string;
  scenarioContext?: string;
  options?: QuestionOption[];
  matchingPairs?: MatchingPromptPair[];
  answerKey: AnswerKey;
  explanation: string;
  commonMistake: string;
  learningObjective: string;
  relatedLessonIds: string[];
  relatedGlossaryIds: string[];
  relatedSimulationIds?: string[];
  sourceType: SourceClassification;
  sourceNote: string;
  reviewStatus: ReviewStatus;
  lastVerified: string;
  isIllustrative?: boolean;
}

export interface QuestionSelectionRules {
  mode: 'fixed' | 'random-subset';
  questionIds: string[];
  subsetCount?: number;
}

export interface Assessment {
  id: string;
  slug: string;
  number: string;
  title: string;
  description: string;
  instructions: string[];
  format: AssessmentFormat;
  associatedCourseId?: string;
  associatedLessonId?: string;
  taxonomyDomainId: string;
  skillFocus: string;
  difficultyLabel: string;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  passingPercentage: number;
  totalMarks: number;
  selectionRules: QuestionSelectionRules;
  timeLimitMinutes?: number;
  maxAttempts?: number;
  randomizeQuestions: boolean;
  randomizeOptions: boolean;
  feedbackMode: 'immediate' | 'end-of-exam';
  allowPracticeImmediateFeedback: boolean;
  status: 'published' | 'draft';
  certificateEligible?: boolean;
  certificateTitle?: string;
  sourceNote: string;
  reviewStatus: ReviewStatus;
  lastReviewed: string;
}

export type LearnerAnswerValue =
  | string
  | string[]
  | boolean
  | Record<string, string>
  | number
  | undefined;

export interface LearnerResponse {
  questionId: string;
  answer: LearnerAnswerValue;
  flaggedForReview?: boolean;
  updatedAt: string;
}

export interface ScoredQuestionBreakdown {
  questionId: string;
  categoryId: string;
  difficulty: DifficultyLevel;
  learningObjective: string;
  earnedMarks: number;
  maxMarks: number;
  status: 'correct' | 'partial' | 'incorrect' | 'unanswered';
  submittedAnswer: LearnerAnswerValue;
  expectedSummary: string;
  explanation: string;
  commonMistake: string;
}

export interface PerformanceSlice {
  key: string;
  label: string;
  earned: number;
  max: number;
  percentage: number;
  correctCount: number;
  totalCount: number;
}

export interface AssessmentResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  passed: boolean;
  correctCount: number;
  partialCount: number;
  incorrectCount: number;
  unansweredCount: number;
  timeTakenSeconds: number;
  expiredAutoSubmit: boolean;
  categoryBreakdown: PerformanceSlice[];
  difficultyBreakdown: PerformanceSlice[];
  objectiveMastery: PerformanceSlice[];
  questionBreakdown: ScoredQuestionBreakdown[];
  recommendedLessonIds: string[];
  recommendedGlossaryIds: string[];
  recommendedSimulationIds: string[];
}

export interface AssessmentAttempt {
  attemptId: string;
  submissionId?: string;
  assessmentId: string;
  mode: 'standard' | 'practice' | 'retry-incorrect';
  questionOrder: string[];
  optionOrders: Record<string, string[]>;
  responses: Record<string, LearnerResponse>;
  currentQuestionIndex: number;
  startedAt: string;
  expiresAt?: string;
  submittedAt?: string;
  status: 'in-progress' | 'submitted';
  /** Safe versioning snapshots recorded at submit time so later edits never alter historical records. */
  assessmentVersion?: string;
  passingPercentageSnapshot?: number;
  questionPromptSnapshots?: Record<string, string>;
  result?: AssessmentResult;
}

export interface Certificate {
  certificateId: string;
  learnerDisplayName: string;
  assessmentId: string;
  title: string;
  issuedAt: string;
  scorePercentage: number;
  gradeLabel: string;
  academyName: string;
  verificationNote: string;
  disclaimer: string;
  status?: 'active' | 'revoked';
  revokedAt?: string;
  revokedReason?: string;
  cloudPublished?: boolean;
}

export interface AssessmentReview {
  id: string;
  targetType: 'question' | 'assessment';
  targetId: string;
  status: ReviewStatus;
  reviewerNote: string;
  reviewedAt: string;
}

export interface AssessmentProgressState {
  learnerDisplayName: string;
  activeAttempts: Record<string, AssessmentAttempt>;
  completedAttempts: AssessmentAttempt[];
  certificates: Certificate[];
  customQuestions: Question[];
  customAssessments: Assessment[];
  assessmentOverrides: Record<string, Partial<Pick<Assessment, 'status' | 'passingPercentage' | 'timeLimitMinutes' | 'maxAttempts'>>>;
  questionStatusOverrides: Record<string, ReviewStatus>;
  reviews: AssessmentReview[];
  updatedAt: string;
}

export interface AssessmentSyncAdapter {
  readonly mode: 'local-demo' | 'cloud-sync';
  load(): Promise<AssessmentProgressState | null>;
  save(state: AssessmentProgressState): Promise<void>;
}
