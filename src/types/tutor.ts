export type TutorExplanationLevel =
  | 'simple'
  | 'beginner'
  | 'intermediate'
  | 'professional'
  | 'expert';

export type TutorInteractionMode =
  | 'explain-concept'
  | 'simple-english'
  | 'compare-concepts'
  | 'explain-workflow'
  | 'practical-example'
  | 'learning-plan'
  | 'assessment-review'
  | 'recommend-lessons'
  | 'interview-prep'
  | 'terminology'
  | 'revision-summary'
  | 'revision-questions';

export type TutorJurisdictionFilter =
  | 'auto'
  | 'United States'
  | 'Global'
  | 'Comparative'
  | 'International';

export type TutorSourceType =
  | 'lesson'
  | 'lesson-section'
  | 'glossary'
  | 'taxonomy-domain'
  | 'taxonomy-concept'
  | 'learning-path'
  | 'training-simulation'
  | 'assessment'
  | 'career-resource'
  | 'library-reference';

export type VerificationTier = 'verified' | 'published' | 'educational-sample' | 'draft';

export type SourceClassificationLabel =
  | 'Academy Educational Content'
  | 'Official Reference Material'
  | 'Illustrative Example'
  | 'General Explanation'
  | 'Jurisdiction-Specific Guidance';

export interface RetrievedKnowledgeChunk {
  internalId: string;
  title: string;
  sourceType: TutorSourceType;
  excerpt: string;
  routeOrUrl: string;
  isExternalUrl?: boolean;
  jurisdiction: string;
  verificationStatus: VerificationTier;
  lastVerifiedDate?: string;
  classification: SourceClassificationLabel;
  score: number;
}

export interface TutorMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  createdAt: string;
  mode?: TutorInteractionMode;
  level?: TutorExplanationLevel;
  jurisdiction?: TutorJurisdictionFilter;
  providerUsed?: 'gemini' | 'demo-local' | 'safety-block' | 'unavailable';
  modelUsed?: string;
  groundedStatus?: 'grounded' | 'insufficient-evidence' | 'safety-refusal' | 'provider-error';
  sources?: RetrievedKnowledgeChunk[];
  followUpSuggestions?: string[];
  recommendedLinks?: { label: string; to: string; kind: 'lesson' | 'glossary' | 'simulation' | 'assessment' | 'career' }[];
  sourceLabels?: SourceClassificationLabel[];
  feedback?: 'helpful' | 'not-helpful';
  tokenEstimate?: { inputChars: number; outputChars: number };
}

export interface TutorConversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: TutorMessage[];
}

export interface TutorPersonalizationPrefs {
  useCompletedLessons: boolean;
  useAssessmentResults: boolean;
  useTrainingLabScores: boolean;
  useCareerPathway: boolean;
  useBookmarksAndGlossary: boolean;
}

export interface TutorLearnerContextSummary {
  completedLessonTitles: string[];
  selectedPathwayTitle?: string;
  savedRoleTitles: string[];
  assessmentSummary: string[];
  trainingLabSummary: string[];
  bookmarkedItems: string[];
  weakTopics: string[];
  note: string;
}

export type AIProviderId = 'gemini' | 'demo-local';

export interface TutorAdminConfig {
  activeProvider: AIProviderId;
  geminiModel: 'gemini-helium' | 'gemini-3.5-flash-lite';
  enabledSources: TutorSourceType[];
  verifiedOnly: boolean;
  rateLimitPerMinute: number;
  customTutorInstructions: string;
  updatedAt: string;
}

export interface TutorErrorLogEntry {
  id: string;
  timestamp: string;
  code: string;
  message: string;
  provider: string;
}

export interface TutorUsageSummary {
  totalRequests: number;
  liveGeminiRequests: number;
  demoRequests: number;
  safetyRefusals: number;
  rateLimitedCount: number;
  approxInputChars: number;
  approxOutputChars: number;
  lastRequestAt?: string;
}

export interface TutorHealthResponse {
  activeProvider: AIProviderId;
  effectiveMode: 'live-gemini' | 'demo-local' | 'unavailable';
  geminiConfigured: boolean;
  geminiModel: string;
  verifiedOnly: boolean;
  enabledSourcesCount: number;
  totalSourcesAvailable: number;
  rateLimitPerMinute: number;
  statusMessage: string;
}

export interface TutorAskRequest {
  message: string;
  mode: TutorInteractionMode;
  level: TutorExplanationLevel;
  jurisdiction: TutorJurisdictionFilter;
  history: { role: 'user' | 'assistant'; text: string }[];
  learnerContext?: Partial<TutorLearnerContextSummary>;
}

export interface TutorAskResponse {
  ok: boolean;
  reply: string;
  providerUsed: 'gemini' | 'demo-local' | 'safety-block' | 'unavailable';
  modelUsed?: string;
  groundedStatus: 'grounded' | 'insufficient-evidence' | 'safety-refusal' | 'provider-error';
  sources: RetrievedKnowledgeChunk[];
  sourceLabels: SourceClassificationLabel[];
  followUpSuggestions: string[];
  recommendedLinks: { label: string; to: string; kind: 'lesson' | 'glossary' | 'simulation' | 'assessment' | 'career' }[];
  tokenEstimate: { inputChars: number; outputChars: number };
  notice?: string;
}

export interface TutorState {
  version: 1;
  conversations: TutorConversation[];
  activeConversationId: string | null;
  personalization: TutorPersonalizationPrefs;
  updatedAt: string;
}

export interface TutorSyncAdapter {
  mode: 'local-storage';
  load: () => TutorState;
  save: (state: TutorState) => void;
}
