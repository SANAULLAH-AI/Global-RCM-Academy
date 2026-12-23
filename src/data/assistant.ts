export interface PrototypePrompt {
  id: string;
  label: string;
  category: string;
  reply: string;
  relatedRoute?: { label: string; to: string };
}

export const SUGGESTED_ASSISTANT_PROMPTS: PrototypePrompt[] = [
  {
    id: 'p-rcm',
    label: 'What are the three main stages of the revenue cycle?',
    category: 'Foundations',
    reply:
      'In the sample foundation curriculum, the revenue cycle is organized into three stages: (1) Front-End (Pre-Service) covering scheduling, demographics, eligibility, and prior authorization; (2) Mid-Cycle (Service & Capture) covering clinical documentation, coding review, and charge entry; and (3) Back-End (Post-Service) covering claim submission, remittance posting, accounts receivable follow-up, and denial management.',
    relatedRoute: { label: 'Read Lesson: What Is RCM?', to: '/courses/course-rcm-orientation/lessons/lesson-rcm-101' },
  },
  {
    id: 'p-rej-den',
    label: 'How is a claim rejection different from a denial?',
    category: 'Claims',
    reply:
      'A clearinghouse or front-end rejection stops an incomplete or improperly formatted claim before it enters payer adjudication. A denial occurs after payer review and is communicated formally on a remittance advice (EOB/ERA) with standardized reason codes such as CARC and RARC.',
    relatedRoute: { label: 'Open Claims Lifecycle Lesson', to: '/courses/course-claims-lifecycle/lessons/lesson-claims-101' },
  },
  {
    id: 'p-global',
    label: 'Do US billing rules like CMS-1500 or HIPAA apply globally?',
    category: 'Global Scope',
    reply:
      'No. CMS-1500, UB-04, HIPAA, Medicare, and ICD-10-CM are specific to the United States healthcare system. Core operational concepts (like accurate registration, clean claim flow, and root-cause denial prevention) apply broadly, while regulatory rules always depend on national jurisdiction.',
    relatedRoute: { label: 'Compare Global vs. US Models', to: '/courses/course-rcm-orientation/lessons/lesson-rcm-102' },
  },
  {
    id: 'p-carc',
    label: 'What do CARC and RARC stand for?',
    category: 'Terminology',
    reply:
      'CARC stands for Claim Adjustment Reason Code, which explains the financial reason a payer adjusted a claim line differently than billed. RARC stands for Remittance Advice Remark Code, which supplies supplemental explanatory detail alongside a CARC entry. Both official code lists are maintained externally by X12.',
    relatedRoute: { label: 'View CARC in Glossary', to: '/glossary?term=term-carc' },
  },
];

export function matchPrototypeResponse(query: string): {
  reply: string;
  relatedRoute?: { label: string; to: string };
} {
  const normalized = query.trim().toLowerCase();

  if (normalized.includes('reject') || normalized.includes('denial')) {
    return SUGGESTED_ASSISTANT_PROMPTS[1];
  }
  if (normalized.includes('stage') || normalized.includes('cycle') || normalized.includes('what is rcm')) {
    return SUGGESTED_ASSISTANT_PROMPTS[0];
  }
  if (normalized.includes('global') || normalized.includes('hipaa') || normalized.includes('cms-1500') || normalized.includes('country')) {
    return SUGGESTED_ASSISTANT_PROMPTS[2];
  }
  if (normalized.includes('carc') || normalized.includes('rarc') || normalized.includes('remittance') || normalized.includes('era')) {
    return SUGGESTED_ASSISTANT_PROMPTS[3];
  }

  return {
    reply:
      'This AI Learning Assistant is currently a UI prototype running without a live language model. Try one of the suggested questions above, or use Global Search (Ctrl+K / Cmd+K) to explore available sample courses, glossary definitions, domains, and library resources.',
    relatedRoute: { label: 'Explore Curriculum', to: '/explore' },
  };
}
