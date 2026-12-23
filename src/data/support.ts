import type { FaqItem } from '../types/models';

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Platform',
    question: 'What is included in this first milestone of Global RCM Academy?',
    answer:
      'This milestone delivers the complete application architecture, design system, centralized routing, responsive page layouts, local sample search, and starter sample records. Full curriculum authoring, user accounts, database persistence, and live AI integration are planned for subsequent phases.',
  },
  {
    id: 'faq-2',
    category: 'Curriculum',
    question: 'Why are most domains labeled as curriculum placeholders?',
    answer:
      'Our mission is to build an authoritative, carefully reviewed knowledge library over time rather than publishing rushed or unverified filler. The 36+ domains establish our expandable navigation structure so future modules can be authored, cited, and reviewed systematically.',
  },
  {
    id: 'faq-3',
    category: 'Global Scope',
    question: 'Is Global RCM Academy only for the United States healthcare system?',
    answer:
      'No. Core concepts such as revenue cycle architecture, medical terminology, documentation ethics, and denial prevention apply worldwide. Whenever content covers US-specific rules—such as CMS-1500, HIPAA, Medicare, or ICD-10-CM—it is explicitly labeled "United States" to avoid confusion with other countries’ systems.',
  },
  {
    id: 'faq-4',
    category: 'Content & Legal',
    question: 'Does the platform copy proprietary coding manuals or paid courses?',
    answer:
      'No. Global RCM Academy is designed to host original educational explanations with transparent source citations, publication dates, review dates, and outbound links to official public bodies such as CMS, HHS, WHO, and X12.',
  },
  {
    id: 'faq-5',
    category: 'Content & Legal',
    question: 'Should educational materials be treated as legal, medical, or billing advice?',
    answer:
      'No. All materials are provided solely for educational orientation. Organizations and professionals should always confirm payer-specific contracts, national regulations, and official coding guidelines with qualified compliance or legal advisors.',
  },
  {
    id: 'faq-6',
    category: 'Technical',
    question: 'Is my learning progress saved right now?',
    answer:
      'Yes, sample lesson completion and enrollment toggles are saved locally in your browser via localStorage. The progress hook is already structured to connect cleanly to Firebase Authentication and Firestore in a later milestone.',
  },
  {
    id: 'faq-7',
    category: 'Technical',
    question: 'Is the AI Learning Assistant connected to a live language model?',
    answer:
      'Not yet. The Assistant page is clearly labeled as a UI prototype demonstrating the conversational layout and suggested questions. Responses are matched locally from starter sample records until a secure server-side Gemini API route is integrated.',
  },
];

export const HELP_GUIDES = [
  {
    id: 'guide-nav',
    title: 'Navigating the Curriculum Structure',
    summary: 'Explore domains by department, filter by difficulty or jurisdiction (Global vs. United States), and jump into sample courses from the Explore page.',
    actionLabel: 'Open Explore Learning',
    to: '/explore',
  },
  {
    id: 'guide-search',
    title: 'Using Global Search & Keyboard Shortcuts',
    summary: 'Press Ctrl+K (or Cmd+K on macOS) from any screen to search across sample courses, lessons, glossary definitions, abbreviations, domains, library references, and career roles.',
    actionLabel: 'Browse Glossary',
    to: '/glossary',
  },
  {
    id: 'guide-lessons',
    title: 'Working Through Multi-Format Lessons',
    summary: 'Lessons combine one-line definitions, concise explanations, structured comparison tables, workflow steps, and citations. Mark lessons complete to track progress in your Learner Dashboard.',
    actionLabel: 'View Learner Dashboard',
    to: '/dashboard',
  },
  {
    id: 'guide-sources',
    title: 'Reviewing Official Citations & Jurisdiction',
    summary: 'Every course, glossary term, and library resource lists its publisher, publication date, review date, and geographic scope so you always know which healthcare system a rule applies to.',
    actionLabel: 'Open Knowledge Library',
    to: '/library',
  },
];
