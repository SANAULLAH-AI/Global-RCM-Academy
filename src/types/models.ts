export type DifficultyLevel =
  | 'Absolute Beginner'
  | 'Beginner'
  | 'Intermediate'
  | 'Advanced'
  | 'Professional';

export type JurisdictionScope = 'Global' | 'United States' | 'Comparative';

export type LessonFormat =
  | 'one-line-definition'
  | 'short-explanation'
  | 'detailed-theory'
  | 'comparison-table'
  | 'diagram'
  | 'workflow'
  | 'example'
  | 'practical-exercise'
  | 'quiz'
  | 'case-study';

export type ContentStatus = 'sample' | 'planned' | 'draft' | 'published';

export type UserRole = 'visitor' | 'learner' | 'staff';

/**
 * 8-Level Knowledge Hierarchy required for scalable medical billing & RCM taxonomy:
 * Domain -> Department -> Category -> Topic -> Subtopic -> Concept -> Lesson -> Learning Activity
 */
export type HierarchyLevel =
  | 'domain'
  | 'department'
  | 'category'
  | 'topic'
  | 'subtopic'
  | 'concept'
  | 'lesson'
  | 'activity';

export interface KnowledgeNode {
  id: string;
  slug: string;
  level: HierarchyLevel;
  title: string;
  summary: string;
  parentId: string | null;
  jurisdiction: JurisdictionScope;
  difficulty: DifficultyLevel;
  status: ContentStatus;
  relatedIds?: string[];
  linkedRoute?: string;
}

export interface SourceCitation {
  id: string;
  title: string;
  publisher: string;
  url: string;
  publishedDate: string;
  lastReviewedDate: string;
  jurisdiction: JurisdictionScope;
  licenseNote?: string;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  order: number;
}

export interface DomainCategory {
  id: string;
  slug: string;
  title: string;
  departmentId: string;
  summary: string;
  jurisdiction: JurisdictionScope;
  recommendedLevel: DifficultyLevel;
  status: ContentStatus;
  plannedModuleCount: number;
  relatedTerms?: string[];
}

export interface LearningPath {
  id: string;
  slug: string;
  title: string;
  audience: string;
  level: DifficultyLevel;
  jurisdiction: JurisdictionScope;
  durationLabel: string;
  summary: string;
  courseIds: string[];
  imageUrl?: string;
  imageAlt?: string;
}

export type LessonContentBlock =
  | {
      type: 'one-line-definition';
      term: string;
      text: string;
    }
  | {
      type: 'short-explanation';
      heading: string;
      paragraphs: string[];
    }
  | {
      type: 'detailed-theory';
      heading: string;
      sections: { subheading: string; body: string }[];
    }
  | {
      type: 'comparison-table';
      heading: string;
      caption?: string;
      columns: string[];
      rows: string[][];
    }
  | {
      type: 'workflow';
      heading: string;
      steps: { step: string; title: string; detail: string }[];
    }
  | {
      type: 'example';
      heading: string;
      scenario: string;
      walkthrough: string[];
    }
  | {
      type: 'practical-exercise';
      heading: string;
      prompt: string;
      checklist: string[];
    }
  | {
      type: 'assessment-link';
      heading: string;
      format: 'quiz' | 'case-study';
      description: string;
      targetId: string;
    };

export interface Lesson {
  id: string;
  courseId: string;
  moduleId: string;
  order: number;
  title: string;
  summary: string;
  durationMinutes: number;
  formats: LessonFormat[];
  level: DifficultyLevel;
  jurisdiction: JurisdictionScope;
  status: ContentStatus;
  blocks: LessonContentBlock[];
  citations: SourceCitation[];
  lastReviewedDate: string;
}

export interface Module {
  id: string;
  courseId: string;
  order: number;
  title: string;
  description: string;
  lessonIds: string[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  departmentId: string;
  domainSlug: string;
  level: DifficultyLevel;
  jurisdiction: JurisdictionScope;
  durationLabel: string;
  status: ContentStatus;
  overview: string;
  outcomes: string[];
  prerequisites: string[];
  modules: Module[];
  imageUrl?: string;
  imageAlt?: string;
  publishedDate: string;
  lastReviewedDate: string;
  citations: SourceCitation[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  abbreviation?: string;
  letter: string;
  domain: string;
  jurisdiction: JurisdictionScope;
  level: DifficultyLevel;
  oneLineDefinition: string;
  detailedExplanation: string;
  operationalContext: string;
  relatedTermIds: string[];
  citation: SourceCitation;
}

export interface Resource {
  id: string;
  slug: string;
  title: string;
  category:
    | 'Regulatory Guidance'
    | 'Standards & Specifications'
    | 'Terminology & Coding'
    | 'Privacy & Compliance'
    | 'International Policy';
  publisher: string;
  jurisdiction: JurisdictionScope;
  summary: string;
  keyTakeaways: string[];
  officialUrl: string;
  publishedDate: string;
  lastReviewedDate: string;
  documentType: string;
  status: ContentStatus;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  domain: string;
  jurisdiction: JurisdictionScope;
}

export interface Quiz {
  id: string;
  title: string;
  domain: string;
  level: DifficultyLevel;
  jurisdiction: JurisdictionScope;
  durationMinutes: number;
  description: string;
  questions: QuizQuestion[];
  status: ContentStatus;
}

export interface FlashcardDeck {
  id: string;
  title: string;
  domain: string;
  level: DifficultyLevel;
  jurisdiction: JurisdictionScope;
  description: string;
  cards: { id: string; front: string; back: string; category: string }[];
}

export interface CaseStudy {
  id: string;
  title: string;
  domain: string;
  level: DifficultyLevel;
  jurisdiction: JurisdictionScope;
  durationMinutes: number;
  scenario: string;
  objectives: string[];
  discussionPrompts: string[];
  sampleResolution: string;
}

export interface CareerRole {
  id: string;
  title: string;
  track: string;
  level: DifficultyLevel;
  jurisdiction: JurisdictionScope;
  summary: string;
  coreResponsibilities: string[];
  skillCategories: string[];
  recommendedDomains: string[];
}

export interface CareerPathway {
  id: string;
  title: string;
  description: string;
  stages: { stage: string; roleTitle: string; focus: string }[];
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: string[];
}

export interface LessonVisitRecord {
  lessonId: string;
  courseId?: string;
  title?: string;
  slug?: string;
  viewedAt: string;
}

export interface LessonHistoryEntry {
  lessonId: string;
  action: 'viewed' | 'completed' | 'uncompleted';
  timestamp: string;
}

export interface UserProgress {
  userId: string;
  enrolledCourseIds: string[];
  completedLessonIds: string[];
  bookmarkedIds: string[];
  notes: { id: string; title: string; body: string; linkedRoute?: string; updatedAt: string }[];
  lastAccessed?: {
    courseId: string;
    lessonId: string;
    timestamp: string;
  };
  studyStreakDays: number;
  weeklyGoalMinutes: number;
  weeklyCompletedMinutes: number;
  completedQuizIds: string[];
  recentlyViewed?: LessonVisitRecord[];
  sectionProgress?: Record<string, string[]>;
  activityDates?: string[];
  lessonHistory?: LessonHistoryEntry[];
  updatedAt: string;
}

export interface FaqItem {
  id: string;
  category: 'Platform' | 'Curriculum' | 'Global Scope' | 'Content & Legal' | 'Technical';
  question: string;
  answer: string;
}

export type SearchResultType =
  | 'course'
  | 'lesson'
  | 'glossary'
  | 'domain'
  | 'hierarchy'
  | 'resource'
  | 'career'
  | 'assessment';

export interface SearchResult {
  id: string;
  type: SearchResultType;
  title: string;
  subtitle: string;
  meta: string;
  to: string;
  keywords?: string[];
}

export interface UserJourney {
  id: string;
  title: string;
  persona: string;
  summary: string;
  steps: { step: string; label: string; description: string; to: string }[];
}
