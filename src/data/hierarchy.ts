import type { HierarchyLevel, KnowledgeNode, UserJourney } from '../types/models';

export const HIERARCHY_ORDER: HierarchyLevel[] = [
  'domain',
  'department',
  'category',
  'topic',
  'subtopic',
  'concept',
  'lesson',
  'activity',
];

export const HIERARCHY_LABELS: Record<HierarchyLevel, string> = {
  domain: 'Domain',
  department: 'Department',
  category: 'Category',
  topic: 'Topic',
  subtopic: 'Subtopic',
  concept: 'Concept',
  lesson: 'Lesson',
  activity: 'Learning Activity',
};

/**
 * Demonstration knowledge tree illustrating the full 8-level architecture:
 * Domain -> Department -> Category -> Topic -> Subtopic -> Concept -> Lesson -> Learning Activity
 * Designed to scale cleanly to thousands of authored nodes stored in Firestore / SQL.
 */
export const KNOWLEDGE_NODES: KnowledgeNode[] = [
  // Level 1: Domain
  {
    id: 'node-dom-rcm',
    slug: 'healthcare-rcm',
    level: 'domain',
    title: 'Healthcare Revenue Cycle Management',
    summary: 'Primary global umbrella encompassing financial operations from patient access through reconciliation and analytics.',
    parentId: null,
    jurisdiction: 'Global',
    difficulty: 'Absolute Beginner',
    status: 'sample',
    relatedIds: ['node-dept-claims', 'node-dept-front'],
  },

  // Level 2: Department
  {
    id: 'node-dept-front',
    slug: 'patient-access-front-end',
    level: 'department',
    title: 'Patient Access & Front-End RCM',
    summary: 'Registration accuracy, coverage discovery, benefits checks, and authorization readiness prior to service delivery.',
    parentId: 'node-dom-rcm',
    jurisdiction: 'Global',
    difficulty: 'Beginner',
    status: 'sample',
    relatedIds: ['node-dept-claims'],
  },
  {
    id: 'node-dept-claims',
    slug: 'claims-and-reimbursement',
    level: 'department',
    title: 'Claims, Remittance & Denial Operations',
    summary: 'Claim formatting, electronic validation, payer adjudication tracking, and systematic denial prevention.',
    parentId: 'node-dom-rcm',
    jurisdiction: 'United States',
    difficulty: 'Intermediate',
    status: 'sample',
    relatedIds: ['node-dept-front'],
  },

  // Level 3: Category
  {
    id: 'node-cat-eligibility',
    slug: 'eligibility-verification',
    level: 'category',
    title: 'Eligibility & Benefits Verification',
    summary: 'Pre-service confirmation of active insurance status, cost-sharing responsibilities, and coverage exclusions.',
    parentId: 'node-dept-front',
    jurisdiction: 'United States',
    difficulty: 'Beginner',
    status: 'planned',
  },
  {
    id: 'node-cat-lifecycle',
    slug: 'claims-management-category',
    level: 'category',
    title: 'Claims Management & Lifecycle',
    summary: 'End-to-end journey of a healthcare claim from charge capture through clearinghouse routing and adjudication.',
    parentId: 'node-dept-claims',
    jurisdiction: 'United States',
    difficulty: 'Intermediate',
    status: 'sample',
  },

  // Level 4: Topic
  {
    id: 'node-top-validation',
    slug: 'claim-validation-and-edits',
    level: 'topic',
    title: 'Pre-Submission Validation & Edits',
    summary: 'Automated front-end quality checks preventing formatting errors and incomplete claims before payer transmission.',
    parentId: 'node-cat-lifecycle',
    jurisdiction: 'United States',
    difficulty: 'Intermediate',
    status: 'sample',
  },
  {
    id: 'node-top-denial-root',
    slug: 'denial-root-cause-analysis',
    level: 'topic',
    title: 'Denial Root-Cause Analysis',
    summary: 'Classifying unpaid adjudication outcomes into actionable upstream process corrections.',
    parentId: 'node-cat-lifecycle',
    jurisdiction: 'Global',
    difficulty: 'Advanced',
    status: 'sample',
  },

  // Level 5: Subtopic
  {
    id: 'node-sub-rej-vs-den',
    slug: 'rejections-vs-denials',
    level: 'subtopic',
    title: 'Front-End Rejections vs. Payer Denials',
    summary: 'Distinguishing syntax/completeness stops at the clearinghouse from formal adjudication determinations.',
    parentId: 'node-top-validation',
    jurisdiction: 'United States',
    difficulty: 'Intermediate',
    status: 'sample',
    relatedIds: ['node-top-denial-root'],
  },

  // Level 6: Concept
  {
    id: 'node-con-clean-claim',
    slug: 'clean-claim-concept',
    level: 'concept',
    title: 'Clean Claim Standard',
    summary: 'A submitted claim passing all required data, syntax, and readiness checks on the first pass without manual correction.',
    parentId: 'node-sub-rej-vs-den',
    jurisdiction: 'Global',
    difficulty: 'Absolute Beginner',
    status: 'sample',
    linkedRoute: '/glossary?term=term-clean-claim',
  },

  // Level 7: Lesson
  {
    id: 'node-les-claims-101',
    slug: 'rejections-vs-denials-lesson',
    level: 'lesson',
    title: 'Lesson: Rejections vs. Denials in Claim Workflows',
    summary: 'Structured multi-format lesson mapping exactly where clearinghouse rejections and payer denials occur.',
    parentId: 'node-con-clean-claim',
    jurisdiction: 'United States',
    difficulty: 'Intermediate',
    status: 'sample',
    linkedRoute: '/courses/course-claims-lifecycle/lessons/lesson-claims-101',
  },

  // Level 8: Learning Activity
  {
    id: 'node-act-quiz-rcm',
    slug: 'claims-workflow-knowledge-check',
    level: 'activity',
    title: 'Activity: Claim Rejection vs. Denial Scenario Check',
    summary: 'Interactive graded practice item verifying distinction between pre-adjudication rejection and formal denial.',
    parentId: 'node-les-claims-101',
    jurisdiction: 'United States',
    difficulty: 'Beginner',
    status: 'sample',
    linkedRoute: '/practice?tab=quizzes',
  },
  {
    id: 'node-act-case-elig',
    slug: 'eligibility-denial-spike-case',
    level: 'activity',
    title: 'Activity: Eligibility Denial Spike Case Study',
    summary: 'Applied team scenario tracing an increase in unpaid claims back to front-end renewal verification.',
    parentId: 'node-top-denial-root',
    jurisdiction: 'Global',
    difficulty: 'Intermediate',
    status: 'sample',
    linkedRoute: '/practice?tab=cases',
  },
];

export function getKnowledgeNodeById(idOrSlug: string): KnowledgeNode | undefined {
  return KNOWLEDGE_NODES.find((n) => n.id === idOrSlug || n.slug === idOrSlug);
}

export function getKnowledgeChildren(parentId: string | null): KnowledgeNode[] {
  return KNOWLEDGE_NODES.filter((n) => n.parentId === parentId);
}

export function getKnowledgeAncestors(node: KnowledgeNode): KnowledgeNode[] {
  const chain: KnowledgeNode[] = [];
  let cursor = node.parentId ? getKnowledgeNodeById(node.parentId) : undefined;
  let guard = 0;
  while (cursor && guard < 12) {
    chain.unshift(cursor);
    cursor = cursor.parentId ? getKnowledgeNodeById(cursor.parentId) : undefined;
    guard += 1;
  }
  return chain;
}

export const USER_JOURNEYS: UserJourney[] = [
  {
    id: 'journey-visitor',
    title: 'First-Time Visitor Discovering the Platform',
    persona: 'Public Visitor',
    summary: 'Understand the mission, explore the 39-domain roadmap, and verify global vs. US regulatory scope before registering.',
    steps: [
      { step: '01', label: 'Public Home', description: 'Scan overview, metrics, and search preview.', to: '/' },
      { step: '02', label: 'About & Scope', description: 'Confirm educational mission and non-advice standards.', to: '/about' },
      { step: '03', label: 'Knowledge Hierarchy', description: 'See how Domain through Learning Activity connect.', to: '/knowledge' },
      { step: '04', label: 'Get Started', description: 'Preview learner onboarding.', to: '/get-started' },
    ],
  },
  {
    id: 'journey-new-learner',
    title: 'New Learner Choosing a Learning Path',
    persona: 'Beginner Learner',
    summary: 'Select a proficiency-matched track and enroll in a sample foundation course.',
    steps: [
      { step: '01', label: 'Learning Paths', description: 'Compare tracks by audience and jurisdiction.', to: '/learning-paths' },
      { step: '02', label: 'Explore Courses', description: 'Filter by department, difficulty, or region.', to: '/explore' },
      { step: '03', label: 'Course Outline', description: 'Review outcomes, prerequisites, and citations.', to: '/courses/course-rcm-orientation' },
    ],
  },
  {
    id: 'journey-returning',
    title: 'Returning Learner Continuing a Lesson',
    persona: 'Active Learner',
    summary: 'Open the Learner Workspace, resume the last accessed lesson, and record personal notes.',
    steps: [
      { step: '01', label: 'Learner Dashboard', description: 'Review progress stats and Continue Learning card.', to: '/learner/dashboard' },
      { step: '02', label: 'Resume Lesson', description: 'Pick up directly inside the multi-format lesson player.', to: '/courses/course-rcm-orientation/lessons/lesson-rcm-102' },
      { step: '03', label: 'My Notes & Bookmarks', description: 'Keep study takeaways organized.', to: '/learner/notes' },
    ],
  },
  {
    id: 'journey-glossary',
    title: 'Learner Searching a Medical Billing Term',
    persona: 'Any Learner',
    summary: 'Look up acronyms like CARC, RARC, EOB, or NPI via global search or A–Z index.',
    steps: [
      { step: '01', label: 'Global Search Page', description: 'Search across terms, lessons, and references.', to: '/search?q=CARC' },
      { step: '02', label: 'A–Z Glossary Entry', description: 'Inspect definition, context, and related terms.', to: '/glossary?term=term-carc' },
      { step: '03', label: 'Official Standards Link', description: 'Verify against authoritative X12 reference.', to: '/library/res-x12-code-lists' },
    ],
  },
  {
    id: 'journey-practice',
    title: 'Learner Practicing a Claim Scenario',
    persona: 'Intermediate Learner',
    summary: 'Apply conceptual lessons to an eligibility-denial scenario and review structured takeaways.',
    steps: [
      { step: '01', label: 'Practice Lab', description: 'Enter the scenario-based practice workspace.', to: '/practice?tab=cases' },
      { step: '02', label: 'Lesson Context', description: 'Cross-reference rejection vs. denial flow.', to: '/courses/course-claims-lifecycle/lessons/lesson-claims-101' },
      { step: '03', label: 'AI Tutor Prototype', description: 'Try suggested claim workflow prompts.', to: '/learner/ai-tutor' },
    ],
  },
  {
    id: 'journey-assessment',
    title: 'Learner Preparing for an Assessment',
    persona: 'Exam-Prep Learner',
    summary: 'Review acronyms via flashcards, attempt sample quizzes, and verify readiness in Assessments.',
    steps: [
      { step: '01', label: 'Flashcards', description: 'Drill core terminology with active recall.', to: '/practice?tab=flashcards' },
      { step: '02', label: 'Sample Assessments', description: 'Check completion status and readiness.', to: '/learner/assessments' },
      { step: '03', label: 'Certificates Preview', description: 'Review planned completion record layout.', to: '/learner/certificates' },
    ],
  },
  {
    id: 'journey-admin',
    title: 'Administrator Managing Educational Content',
    persona: 'Staff / Editor (Protected)',
    summary: 'Access the isolated Staff Console via role gate to inspect courses, modules, reviews, and citations.',
    steps: [
      { step: '01', label: 'Access Boundary', description: 'Protected route keeps learner nav clean.', to: '/admin' },
      { step: '02', label: 'Content Reviews', description: 'Inspect citation freshness & review queue.', to: '/admin/reviews' },
      { step: '03', label: 'Source Management', description: 'Track official public maintainers.', to: '/admin/sources' },
    ],
  },
];
