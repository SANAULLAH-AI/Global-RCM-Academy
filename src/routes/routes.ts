export const ROUTES = {
  // Public
  home: '/',
  explore: '/explore',
  learningPaths: '/learning-paths',
  curriculum: '/curriculum',
  knowledge: '/knowledge',
  knowledgeNode: '/knowledge/:level/:nodeId',
  taxonomy: '/taxonomy',
  taxonomyDomain: '/taxonomy/:domainSlug',
  learningEngine: '/lessons',
  learningEngineLesson: '/lessons/:lessonSlug',
  courseDetail: '/courses/:courseId',
  lessonPlayer: '/courses/:courseId/lessons/:lessonId',
  glossary: '/glossary',
  glossaryTerm: '/glossary/:termSlug',
  library: '/library',
  resourceDetail: '/library/:resourceId',
  practice: '/practice',
  trainingLab: '/training-lab',
  trainingLabSim: '/training-lab/:simSlug',
  assessments: '/assessments',
  assessmentRunner: '/assessments/:assessmentSlug',
  certificateVerify: '/certificates/verify',
  certificateVerifyId: '/certificates/verify/:certificateId',
  careers: '/careers',
  careerRole: '/careers/roles/:roleSlug',
  about: '/about',
  contact: '/contact',
  help: '/help',
  faq: '/faq',
  search: '/search',
  sitemap: '/sitemap',
  login: '/login',
  getStarted: '/get-started',
  legal: '/legal/:doc',
  accessDenied: '/access-denied',

  // Learner Application Workspace (sidebar layout)
  learnerRoot: '/learner',
  learnerDashboard: '/learner/dashboard',
  learnerMyLearning: '/learner/my-learning',
  learnerCourses: '/learner/courses',
  learnerLearningPaths: '/learner/learning-paths',
  learnerCurriculum: '/learner/curriculum',
  learnerGlossary: '/learner/glossary',
  learnerLibrary: '/learner/library',
  learnerPractice: '/learner/practice',
  learnerTrainingLab: '/learner/training-lab',
  learnerTrainingLabSim: '/learner/training-lab/:simSlug',
  learnerAssessments: '/learner/assessments',
  learnerAssessmentRunner: '/learner/assessments/:assessmentSlug',
  learnerBookmarks: '/learner/bookmarks',
  learnerNotes: '/learner/notes',
  learnerCertificates: '/learner/certificates',
  learnerAiTutor: '/learner/ai-tutor',
  learnerCareers: '/learner/careers',
  learnerCareerRole: '/learner/careers/roles/:roleSlug',
  learnerSettings: '/learner/settings',

  // Backwards-compatible aliases from Milestone 1
  dashboard: '/dashboard',
  assistant: '/assistant',

  // Separate Admin Console (never exposed in learner/public nav)
  admin: '/admin',
  adminContent: '/admin/content',
  adminCourses: '/admin/courses',
  adminLearningPaths: '/admin/learning-paths',
  adminCurriculum: '/admin/curriculum',
  adminDepartments: '/admin/departments',
  adminModules: '/admin/modules',
  adminLessons: '/admin/lessons',
  adminGlossary: '/admin/glossary',
  adminResources: '/admin/resources',
  adminAssessments: '/admin/assessments',
  adminQuestionBank: '/admin/question-bank',
  adminCareers: '/admin/careers',
  adminAiTutor: '/admin/ai-tutor',
  adminUsers: '/admin/users',
  adminReports: '/admin/reports',
  adminReviews: '/admin/reviews',
  adminValidation: '/admin/validation',
  adminSources: '/admin/sources',
  adminSettings: '/admin/settings',
} as const;

export function buildCoursePath(courseId: string): string {
  return `/courses/${encodeURIComponent(courseId)}`;
}

export function buildLessonPath(courseId: string, lessonId: string): string {
  return `/courses/${encodeURIComponent(courseId)}/lessons/${encodeURIComponent(lessonId)}`;
}

export function buildResourcePath(resourceId: string): string {
  return `/library/${encodeURIComponent(resourceId)}`;
}

export function buildExploreDomainPath(domainSlug: string): string {
  return `/explore?domain=${encodeURIComponent(domainSlug)}`;
}

export function buildGlossaryTermPath(termId: string): string {
  return `/glossary?term=${encodeURIComponent(termId)}`;
}

export function buildKnowledgeNodePath(level: string, nodeId: string): string {
  return `/knowledge/${encodeURIComponent(level)}/${encodeURIComponent(nodeId)}`;
}

export function buildLegalPath(doc: 'privacy' | 'terms' | 'disclaimer' | 'accessibility'): string {
  return `/legal/${doc}`;
}

export function buildSearchPath(query: string, type?: string): string {
  const params = new URLSearchParams();
  if (query.trim()) params.set('q', query.trim());
  if (type && type !== 'all') params.set('type', type);
  const qs = params.toString();
  return qs ? `/search?${qs}` : '/search';
}
