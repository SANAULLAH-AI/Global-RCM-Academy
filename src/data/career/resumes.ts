import type { ResumeGuideTemplate } from '../../types/career';

export const RESUME_GUIDE_TEMPLATES: ResumeGuideTemplate[] = [
  {
    id: 'res-medical-billing',
    slug: 'medical-billing-resume',
    title: 'Medical Billing Specialist Resume Structure',
    targetRoleId: 'cr-01-medical-billing-specialist',
    experienceTier: 'Entry-Level',
    summary: 'Clean, factual layout highlighting billing lifecycle literacy, accuracy habits, and verifiable coursework or work experience.',
    fictionalSampleProfile: {
      displayName: 'Alex Rivera (Fictional Sample Only)',
      headline: 'Aspiring Medical Billing Specialist | Revenue Cycle Foundations',
      locationLabel: 'City, Country (Remote-Ready)',
      summary:
        'Detail-oriented healthcare administration learner with foundational knowledge of the US revenue cycle, claim scrubbing concepts, eligibility verification, and remittance reconciliation. Experienced in structured data accuracy and privacy-conscious documentation through academic projects and practice simulations.',
      skills: ['Claim Lifecycle (CMS-1500 / UB-04)', 'Eligibility & Benefits Verification', 'ERA/EOB Reconciliation', 'HIPAA Privacy Awareness', 'Excel Sorting & Balancing'],
      bullets: [
        'Completed educational simulations covering patient registration, charge entry review, and EOB/ERA payment posting (replace with your real achievements).',
        'Applied structured checklists to reduce avoidable data-entry discrepancies in academic or administrative projects.',
        'Documented clear, chronological status summaries using standardized templates.',
      ],
      educationNote: 'List only real degrees, diplomas, workshops, or completed educational courses. Never list external certifications you do not hold.',
    },
    sections: [
      {
        heading: 'Professional Summary (2–3 sentences)',
        purpose: 'Gives recruiters an instant snapshot of your real background and target role.',
        guidance: 'State your actual stage (student, graduate, career switcher, or experienced specialist) plus 2–3 core billing strengths.',
        placeholder: 'Write your own honest 2–3 sentence summary here...',
      },
      {
        heading: 'Core RCM & Technical Skills',
        purpose: 'Makes relevant competencies easy to scan cleanly without keyword stuffing.',
        guidance: 'Include only tools, workflows, and concepts you can explain confidently in an interview.',
        placeholder: 'List skills you genuinely possess (e.g., Claim lifecycle, Excel, HIPAA awareness)...',
      },
      {
        heading: 'Relevant Experience or Training Projects',
        purpose: 'Demonstrates practical reliability using genuine jobs, internships, or educational labs.',
        guidance: 'Begin each bullet with an action verb (Verified, Reconciled, Documented, Reviewed). Never fabricate clinics, dates, or savings.',
        placeholder: 'Enter real roles, volunteer work, or completed training lab projects...',
      },
      {
        heading: 'Education & Verified Learning',
        purpose: 'Confirms formal education and optional completed courses honestly.',
        guidance: 'Distinguish educational completion certificates from accredited external credentials.',
        placeholder: 'Degree / Institution / Year (or coursework completed)...',
      },
    ],
    reviewChecklist: [
      'Zero invented employers, dates, salaries, or certifications',
      'Contact email and phone number double-checked for typos',
      'Consistent verb tense and readable spacing (1 page recommended for entry-level)',
      'Every listed acronym can be explained aloud in an interview',
    ],
    status: 'published',
  },
  {
    id: 'res-medical-coding',
    slug: 'medical-coding-resume',
    title: 'Medical Coding Resume Structure',
    targetRoleId: 'cr-02-medical-coder',
    experienceTier: 'Entry-Level',
    summary: 'Structured format emphasizing medical terminology, guideline-based accuracy, privacy ethics, and specialty study focus.',
    fictionalSampleProfile: {
      displayName: 'Samira Patel (Fictional Sample Only)',
      headline: 'Medical Coding Trainee | Health Information & Documentation Foundations',
      locationLabel: 'City, Country',
      summary:
        'Analytical health-sciences graduate developing proficiency in clinical documentation reading, medical terminology, anatomy fundamentals, and ethical guideline-based coding concepts. Committed to compliance-first accuracy and continuous learning.',
      skills: ['Medical Terminology & Anatomy', 'ICD-10-CM / CPT / HCPCS Orientation', 'Non-Leading Query Concepts', 'HIPAA Confidentiality', 'Clinical Note Reading'],
      bullets: [
        'Analyzed fictional outpatient encounter scenarios to distinguish diagnosis vs. procedure coding responsibilities.',
        'Practiced identifying incomplete documentation requiring neutral provider clarification.',
        'Maintained organized study logs covering coding guidelines and medical necessity linkage.',
      ],
      educationNote: 'Only list active external credentials (with verified status) if you have genuinely earned them.',
    },
    sections: [
      {
        heading: 'Professional Summary',
        purpose: 'Positions your true coding/anatomy readiness accurately.',
        guidance: 'Clarify whether you are studying for coding, hold an apprentice status, or already code professionally.',
        placeholder: 'Write your truthful coding summary...',
      },
      {
        heading: 'Terminology, Anatomy & Classification Focus',
        purpose: 'Highlights foundational knowledge required across coding settings.',
        guidance: 'Specify the jurisdiction code sets you have studied (e.g., US ICD-10-CM/CPT/HCPCS vs. national systems).',
        placeholder: 'List code sets & subjects you have actually studied...',
      },
      {
        heading: 'Experience, Practicum, or Study Portfolio',
        purpose: 'Shows careful analytical habits and compliance ethics.',
        guidance: 'Highlight genuine clinical exposure, HIM internships, or fictional educational case reviews.',
        placeholder: 'Describe real work, internships, or study exercises...',
      },
    ],
    reviewChecklist: [
      'Jurisdiction of studied code sets stated clearly',
      'No unverified external credentials listed',
      'Compliance and ethical accuracy emphasized over speed alone',
    ],
    status: 'published',
  },
  {
    id: 'res-ar-specialist',
    slug: 'ar-specialist-resume',
    title: 'AR Specialist / AR Caller Resume Structure',
    targetRoleId: 'cr-04-ar-caller',
    experienceTier: 'Entry-Level',
    summary: 'Highlights clear spoken English, payer communication structure, reference documentation, and aging triage habits.',
    fictionalSampleProfile: {
      displayName: 'Bilal Ahmed (Fictional Sample Only)',
      headline: 'Entry-Level AR Follow-Up Associate | Payer Communication & Documentation',
      locationLabel: 'Lahore, Pakistan (Remote Shift Ready)',
      summary:
        'Communicative operations graduate with strong spoken English, active listening, and structured note-taking discipline. Trained through fictional US RCM simulations covering claim status follow-up, missing-information inquiries, denial clarification, and timely-filing triage.',
      skills: ['Clear Spoken English & Active Listening', 'Portal-First Claim Research', 'Call Reference Documentation', 'Aging Triage Concepts', 'HIPAA Verification Basics'],
      bullets: [
        'Practiced 7 fictional payer communication scripts covering claim status, pending follow-up, appeals, and authorizations.',
        'Applied structured call-note templates capturing rep ID, confirmation reference, root cause, and next follow-up date.',
        'Maintained consistent customer-resolution calm and clarity in prior support/academic teamwork.',
      ],
      educationNote: 'Tailor truthfully to your actual shift availability, communication experience, and location.',
    },
    sections: [
      {
        heading: 'Professional Summary',
        purpose: 'Signals readiness for disciplined payer communication and remote reliability.',
        guidance: 'Connect any real customer support, call handling, or teamwork experience to AR follow-up.',
        placeholder: 'Write your honest AR caller summary...',
      },
      {
        heading: 'Communication & RCM Follow-Up Skills',
        purpose: 'Spotlights portal-first research, documentation, and voice clarity.',
        guidance: 'List languages spoken, typing/documentation habits, and RCM areas learned.',
        placeholder: 'List real communication & AR workflow skills...',
      },
      {
        heading: 'Experience & Practice Scenarios',
        purpose: 'Evidences composure, listening, and follow-through.',
        guidance: 'Mention real service roles or completed practice simulations honestly (label simulations clearly).',
        placeholder: 'Add your real experience or practice labs...',
      },
    ],
    reviewChecklist: [
      'Educational simulations labeled clearly as practice (never as paid employment)',
      'Time-zone / remote readiness stated honestly if relevant',
      'Strong emphasis on active listening and complete documentation',
    ],
    status: 'published',
  },
  {
    id: 'res-denial-management',
    slug: 'denial-management-resume',
    title: 'Denial Management Specialist Resume Structure',
    targetRoleId: 'cr-05-denial-management-specialist',
    experienceTier: 'Intermediate / Experienced',
    summary: 'Demonstrates analytical root-cause diagnosis, factual appeal drafting, and cross-team prevention habits.',
    fictionalSampleProfile: {
      displayName: 'Jordan Lee (Fictional Sample Only)',
      headline: 'Denial Management Specialist | Root-Cause Analysis & Appeals Writing',
      locationLabel: 'City, Country',
      summary:
        'Experienced billing and follow-up professional focused on diagnosing preventable claim denials, drafting concise evidence-backed appeals, and collaborating with front-end and coding teams to reduce repeat errors.',
      skills: ['CARC/RARC Interpretation', 'Corrected Claim vs. Formal Appeal', 'Evidence-Based Appeal Drafting', 'Pivot Table Denial Trending', 'Timely Filing Controls'],
      bullets: [
        'Use verified numbers only from your own real work—e.g., categorized recurring denials by root cause to highlight top workflow gaps.',
        'Drafted concise reconsideration packets containing minimum-necessary supporting documentation.',
        'Partnered with access and coding teams to close feedback loops respectfully.',
      ],
      educationNote: 'Replace fictional phrasing exclusively with verifiable metrics from employers who permit sharing aggregate figures without PHI.',
    },
    sections: [
      {
        heading: 'Professional Summary',
        purpose: 'Shows investigative strength and revenue-integrity mindset.',
        guidance: 'Mention years of genuine relevant experience and core denial categories handled.',
        placeholder: 'Write your genuine denial-management summary...',
      },
      {
        heading: 'Analytical & Writing Competencies',
        purpose: 'Signals ability to move from single claims to systemic fixes.',
        guidance: 'Note spreadsheet analysis, remittance review, and factual writing skills.',
        placeholder: 'List analytical and appeal-writing skills...',
      },
      {
        heading: 'Key Contributions (PHI-Free & Verified)',
        purpose: 'Illustrates measurable workflow improvements safely.',
        guidance: 'Never paste patient names, claim IDs, or confidential employer fee schedules into a resume.',
        placeholder: 'Add your verified, anonymized real achievements...',
      },
    ],
    reviewChecklist: [
      'Zero confidential client or patient PHI included',
      'Any percentages/metrics reflect genuine verifiable work',
      'Distinguishes corrected claims from formal appeals clearly',
    ],
    status: 'published',
  },
  {
    id: 'res-rcm-analyst',
    slug: 'rcm-analyst-resume',
    title: 'RCM Analyst Resume Structure',
    targetRoleId: 'cr-13-rcm-analyst',
    experienceTier: 'Intermediate / Experienced',
    summary: 'Showcases KPI fluency, spreadsheet/BI rigor, clean data storytelling, and operational empathy.',
    fictionalSampleProfile: {
      displayName: 'Nadia Hassan (Fictional Sample Only)',
      headline: 'Healthcare RCM Analyst | KPI Reporting & Operational Insights',
      locationLabel: 'City, Country',
      summary:
        'Data-focused healthcare operations professional bridging revenue cycle workflows with clear spreadsheet and dashboard reporting. Skilled at validating raw claim/remittance extracts, tracking Days in AR and denial drivers, and presenting actionable insights in plain language.',
      skills: ['Net Collection Rate & Days in AR', 'Excel Pivot Tables & Lookups', 'Data Validation & Deduplication', 'Denial Root-Cause Reporting', 'Executive Storytelling'],
      bullets: [
        'Built sample anonymized KPI dashboard tracking aging buckets, rejection rates, and denial categories (replace with real work).',
        'Documented data assumptions and volume-vs-rate caveats clearly alongside every trend summary.',
        'Translated technical spreadsheets into concise action briefs for non-technical managers.',
      ],
      educationNote: 'Link only anonymized portfolio spreadsheets or charts built from fictional/synthetic datasets.',
    },
    sections: [
      {
        heading: 'Professional Summary',
        purpose: 'Frames your intersection of data literacy and RCM domain fluency.',
        guidance: 'Highlight only tools you can actually demonstrate live in an interview test.',
        placeholder: 'Write your factual RCM analyst summary...',
      },
      {
        heading: 'Analytics Tools & KPI Fluency',
        purpose: 'Helps hiring managers map your technical readiness quickly.',
        guidance: 'Separate "Proficient" from "Currently Learning" honestly.',
        placeholder: 'List tools (e.g., Excel, Power BI, SQL) with honest level...',
      },
      {
        heading: 'Portfolio / Reporting Highlights',
        purpose: 'Shows how your analysis drove real understanding or action.',
        guidance: 'Use synthetic/fictional datasets for public portfolio workbooks—never real clinic exports.',
        placeholder: 'Describe your real or synthetic anonymized analytics projects...',
      },
    ],
    reviewChecklist: [
      'Portfolio charts use synthetic/anonymized data only',
      'Tool proficiency levels stated honestly',
      'Companion metrics (e.g., Days in AR + Net Collection Rate) understood thoroughly',
    ],
    status: 'published',
  },
];

export const RESUME_TIER_GUIDANCE = [
  {
    tier: 'Entry-Level Resume Strategy',
    points: [
      'Keep layout clean, single-column, and 1 page when experience is under ~3 years.',
      'Highlight transferable strengths (accuracy, spreadsheets, communication, privacy discipline) alongside verified coursework.',
      'Label practice labs and academy projects honestly as "Educational Training Simulations."',
    ],
  },
  {
    tier: 'Experienced Professional Strategy',
    points: [
      'Lead each bullet with concrete workflow scope and verifiable, PHI-free impact (without inventing figures).',
      'Show progression in complexity (payer mix, specialty breadth, root-cause fixes, or peer coaching).',
      'Group technical systems cleanly so hiring managers see your platform familiarity at a glance.',
    ],
  },
  {
    tier: 'Skills & Portfolio Guidance',
    points: [
      'Maintain a simple, privacy-safe portfolio folder containing anonymized or fictional work samples.',
      'Strong beginner portfolio ideas: a clean KPI formula cheat-sheet, a fictional denial-triage table, or an AR call documentation template.',
      'Never publish real patient records, client names, payer contracts, or internal employer screenshots.',
    ],
  },
];

export const INTERVIEW_PREPARATION_CHECKLIST = [
  'Review the specific job description and mark which skills you genuinely have vs. want to learn.',
  'Re-read core lessons related to the role (RCM flow, clean claims, eligibility, denials, privacy).',
  'Prepare 3 truthful STAR stories (detail catch, deadline priority, helpful teamwork) — zero invented jobs.',
  'Practice answering at least 5 role-specific questions aloud in 60–90 seconds each.',
  'Rehearse 2 fictional AR calling or patient-communication scenarios if interviewing for voice roles.',
  'Test microphone, camera, quiet space, and backup internet connection ahead of virtual interviews.',
  'Prepare 2–3 thoughtful questions for the interviewer (e.g., onboarding, QA coaching, typical daily queues).',
  'Double-check your resume has zero typos and zero unverified claims before sending.',
];
