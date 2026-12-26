import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH10_MD33 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending Facility & Institutional Billing Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-24',
  nextReview: '2027-06-24',
  changeNote:
    'Authored in Curriculum Batch 10 (Prompt 20). United States-focused conceptual professional vs. facility/institutional billing education. Zero copyrighted form artwork, box numbers, invented revenue codes, or DRG/reimbursement rates.',
  reviewChecklistComplete: true,
};

const CIT_ACADEMY_MD33 = {
  id: 'cit-b10f-academy-us',
  title: 'Global RCM Academy Original Educational Synthesis',
  publisher: 'Global RCM Academy',
  classification: 'educational-interpretation' as const,
  jurisdiction: 'United States',
  lastVerified: '2026-12-24',
  notes: 'Original illustrative workflow synthesis strictly for educational use; not payer policy or legal advice.',
};

const CIT_CMS_PPS = {
  id: 'cit-b10f-cms-pps',
  title: 'CMS Prospective Payment Systems (PPS) Overview (Pending Verification)',
  publisher: 'Centers for Medicare & Medicaid Services (CMS)',
  url: 'https://www.cms.gov/medicare/payment/prospective-payment-systems',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  notes: 'Official US CMS portal for hospital/facility payment systems; pending human verification and URL check.',
};

const CIT_NUCC_REF = {
  id: 'cit-b10f-nucc',
  title: 'NUCC CMS-1500 Reference Portal (Link-Only, Pending Verification)',
  publisher: 'National Uniform Claim Committee (NUCC)',
  url: 'https://www.nucc.org/',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  notes: 'Link-only reference. Do not reproduce copyrighted NUCC form layouts or instruction manuals verbatim.',
};

const CIT_NUBC_REF = {
  id: 'cit-b10f-nubc',
  title: 'NUBC UB-04 Reference Portal (Link-Only, Pending Verification)',
  publisher: 'National Uniform Billing Committee (NUBC)',
  url: 'https://www.nubc.org/',
  classification: 'official-guidance' as const,
  jurisdiction: 'United States',
  notes: 'Link-only reference. Do not reproduce copyrighted NUBC UB-04 layouts or proprietary code tables.',
};

/**
 * Curriculum Batch 10 — Part B:
 * Domain md-33 — Hospital, Facility, Professional and Institutional Billing
 * Lessons: ule-144 through ule-151 (8 original US-primary, globally aware lessons).
 */
export const LESSONS_BATCH10_FACILITY_AND_PROF: UniversalLessonRecord[] = [
  // 9. ule-144
  {
    lessonId: 'ule-144',
    slug: 'introduction-to-professional-vs-facility-billing',
    title: 'Introduction to Professional vs. Facility and Institutional Billing',
    summary:
      'Clarifies the foundational US distinction between professional billing (clinician judgment and services) and facility/institutional billing (hospital rooms, nursing, equipment, supplies, and infrastructure)—and why patients often receive two legitimate bills from one visit.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-33',
      domainSlug: 'hospital-facility-institutional-billing',
      domainTitle: 'Hospital, Facility, Professional and Institutional Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-33-a',
      topicId: 'top-33-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Professional billing captures the work and clinical decision-making of individual providers, whereas facility (institutional) billing captures the hospital or facility resources—building, nursing, equipment, rooms, and supplies—supporting that care.',
    learningObjectives: [
      'Explain clearly why a single hospital or outpatient-department encounter can generate both a professional claim and a facility claim.',
      'Differentiate the types of costs represented on professional versus institutional claims.',
      'Communicate the dual-billing concept empathetically and accurately to confused patients.',
    ],
    whatYouShouldStudyFirst: 'Review Specialty Documentation, Authorization and Revenue Integrity (ule-143).',
    whatComesNext: 'Continue to Physician Office vs. Hospital Outpatient Department Workflows (ule-145).',
    prerequisites: ['ule-143'],
    previousLessonId: 'ule-143',
    nextLessonId: 'ule-145',
    explanations: {
      simple: {
        heading: 'One Visit, Two Separate Parts of Care',
        body: 'When you see a doctor inside a hospital, two things help you: the doctor’s medical skill, and the hospital’s building, nurses, beds, and machines. In the US, those two parts are often billed on two separate claims—even though you had just one visit.',
        analogy: 'Like taking a flight: you pay for the pilot’s expertise AND the airport terminal, runway, crew, and aircraft.',
      },
      beginner: {
        heading: 'Professional vs. Institutional Responsibilities',
        body: 'Professional billing covers physicians, nurse practitioners, physician assistants, and other qualified clinicians. Facility/institutional billing covers hospitals, hospital outpatient departments, skilled nursing facilities, and similar institutions providing operational infrastructure.',
        keyPoints: [
          'Two claims from one hospital visit do NOT automatically mean "double billing" when each bills only its own distinct component.',
          'Each claim follows different formats, department workflows, and payer reimbursement rules.',
        ],
      },
      intermediate: {
        heading: 'Two Claims, Shared Integrity Requirements',
        body: 'Although submitted separately (typically professional vs. institutional electronic formats), both claims must tell the exact same truthful story regarding patient identity, date(s) of service, rendering setting, and documented medical necessity.',
        keyPoints: [
          'Misaligned dates of service, coverage order, or authorizations frequently stall one claim while the other clears.',
          'Outside the US, many single-payer or public hospital systems bundle physician and hospital care into one budget or case payment.',
        ],
      },
      professional: {
        heading: 'Managing Dual-Entity Coordination',
        body: 'Even inside integrated health systems where the hospital employs the physicians, professional revenue-cycle teams (PB) and hospital/facility revenue-cycle teams (HB) often run distinct queues, edit libraries, statements, and reconciliation targets.',
        operationalFocus: [
          'Ensure patient-facing estimates and statements clearly label "Hospital / Facility Charge" vs. "Physician / Professional Charge."',
          'Coordinate provider enrollment, rendering location status, and place-of-service setup across both teams.',
        ],
      },
      expert: {
        heading: 'Structural Implications for Health-System Economics',
        body: 'Payment frameworks, site-of-service neutrality debates, and provider-based status rules directly shape how professional and facility claims are priced and audited in the US. Leadership must govern PB/HB alignment closely without duplicating billed resources.',
        strategicConsiderations: [
          'Verify all facility designation and reimbursement rules directly in current official CMS manuals and payer contracts.',
          'Treat dual-claim explanations as a core patient-financial-trust priority.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-144-1',
        title: 'Professional vs. Facility Relationship',
        subtitle: 'Visualizing how one encounter maps into two coordinated claims',
        blocks: [
          { type: 'diagram', diagramId: 'diag-144-prof-fac' },
          { type: 'comparison-table', tableId: 'tbl-144-prof-fac' },
          { type: 'glossary-ref', termIds: ['term-professional-billing', 'term-institutional-billing', 'term-facility-charges', 'term-professional-claim', 'term-split-billing'] },
        ],
      },
      {
        id: 'sec-144-2',
        title: 'Answering Patient Questions About "Two Bills"',
        blocks: [
          {
            type: 'professional-note',
            title: 'Preventing Confusion About Legitimate Dual Billing',
            body: 'Patients understandably worry that two statements from one visit represent a billing mistake. Calmly verify both statements first: if one clearly represents the facility (room/nursing/equipment) and the other represents the clinician’s service—with matching date and insurance processing—explain the distinction plainly.',
          },
          {
            type: 'key-takeaways',
            items: [
              'Professional billing reflects clinician services; institutional/facility billing reflects facility infrastructure and resources.',
              'Both claims must stay consistent on identity, date, setting, and clinical truth—never duplicate charges.',
              'Two-claim workflows are prominent in the US; global financing models frequently bundle both together.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-144-prof-fac',
        caption: 'Professional vs. Facility / Institutional Billing (US Conceptual Overview)',
        headers: ['Dimension', 'Professional Billing', 'Facility / Institutional Billing'],
        rows: [
          ['What It Covers', 'Clinician evaluation, judgment, procedure work', 'Facility space, nursing, beds, equipment, supplies'],
          ['Typical Entity', 'Physician group / individual practitioner', 'Hospital, HOPD, skilled nursing or rehab facility'],
          ['Common US Claim Family', 'Professional (CMS-1500 conceptual)', 'Institutional (UB-04 / CMS-1450 conceptual)'],
          ['Typical Data Structure', 'Clinician service lines & rendering role', 'Department/revenue categories & episode context'],
          ['Patient Statement Label', 'Physician / Provider Services', 'Hospital / Facility Services'],
        ],
        footnote: 'Conceptual educational comparison only; exact payer submission requirements vary by plan and jurisdiction.',
      },
    ],
    diagrams: [
      {
        id: 'diag-144-prof-fac',
        kind: 'professional-vs-facility-relationship',
        title: 'Professional vs. Facility Billing Relationship Map',
        description: 'Shows one clinical encounter branching cleanly into Professional (clinician) and Facility/Institutional (infrastructure) claim pathways.',
        caption: 'Conceptual US dual-billing architecture—both streams rely on aligned identity, encounter facts, and compliant documentation.',
        accessibleSummary: 'One patient encounter splits into two legitimate paths when hospital resources are used: Professional Billing (clinician expertise, typically CMS-1500 family) and Facility/Institutional Billing (rooms, nursing, equipment, supplies, typically UB-04 family), both converging on Payer Processing and Coordinated Reconciliation.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-professional-billing', 'term-institutional-billing', 'term-facility-charges', 'term-professional-claim', 'term-split-billing'],
    terminologyHighlights: [
      { abbr: 'PB / HB', term: 'Professional vs. Institutional Billing', glossaryId: 'term-institutional-billing', note: 'Separating clinician work from hospital infrastructure charges.' },
    ],
    relatedLessons: ['ule-145', 'ule-146', 'ule-150'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-144-1', front: 'Does receiving both a hospital bill and a doctor bill for one visit automatically mean double billing?', back: 'No—in the US, each covers distinct components: facility infrastructure vs. clinician services.', category: 'Concepts' },
      { id: 'fc-144-2', front: 'What resources belong on the facility/institutional side?', back: 'Rooms, nursing staff, hospital equipment, technical testing support, beds, and routine supplies.', category: 'Facility' },
      { id: 'fc-144-3', front: 'Must both professional and facility claims align on core encounter facts?', back: 'Yes—patient identity, dates, coverage order, and documented clinical necessity must stay consistent.', category: 'Integrity' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-144-1',
        prompt: 'A patient calls upset after seeing two claims for one hospital outpatient visit: one from the hospital and one from the specialist. After verifying neither duplicates the other, what is the accurate explanation?',
        options: [
          'The hospital claim covers facility resources (space, nursing, equipment), while the specialist claim covers the clinician’s professional medical service',
          'Both claims must be deleted automatically because only one bill is ever legal',
          'The patient should ignore both claims without contacting insurance',
          'Every country in the world uses identical two-claim hospital billing',
        ],
        correctIndex: 0,
        explanation: 'In the US, legitimate hospital outpatient encounters commonly produce coordinated facility and professional claims.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_PPS, CIT_ACADEMY_MD33],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Conceptual education only; verify specific facility designations and payer policies officially.',
    governance: GOV_BATCH10_MD33,
  },

  // 10. ule-145
  {
    lessonId: 'ule-145',
    slug: 'physician-office-vs-hospital-outpatient-department',
    title: 'Physician Office vs. Hospital Outpatient Department Workflows',
    summary:
      'Compares an independent freestanding physician office with a hospital-owned outpatient department (HOPD / provider-based clinic), highlighting how ownership, location classification, patient disclosures, and claim routing change operational workflows.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-33',
      domainSlug: 'hospital-facility-institutional-billing',
      domainTitle: 'Hospital, Facility, Professional and Institutional Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-33-a',
      topicId: 'top-33-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'An independent physician office generally submits one global professional claim, whereas a qualifying hospital outpatient department (HOPD) operates as part of the hospital—producing coordinated facility and professional claims with distinct location rules.',
    learningObjectives: [
      'Compare workflow, claim count, and overhead structures between independent offices and HOPDs.',
      'Explain why identical-looking exam rooms may bill very differently depending on hospital ownership and provider-based classification.',
      'Identify why accurate setting/location configuration in PM/EHR is essential for compliant billing.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Professional vs. Facility and Institutional Billing (ule-144).',
    whatComesNext: 'Continue to CMS-1500 vs. UB-04 Conceptual Comparison (ule-146).',
    prerequisites: ['ule-144'],
    previousLessonId: 'ule-144',
    nextLessonId: 'ule-146',
    explanations: {
      simple: {
        heading: 'Two Clinics Can Look Alike Outside Yet Bill Differently Inside',
        body: 'An independent doctor’s office pays its own rent and nurses, so it usually sends one bill. A clinic run as an official hospital outpatient department shares the hospital’s systems and staff, so insurance often receives both a hospital bill and a doctor bill.',
        analogy: 'Like comparing an independent neighborhood bakery with a bakery counter operating inside a full-service grocery store.',
      },
      beginner: {
        heading: 'How Location Classification Shapes Claims',
        body: 'Even if a clinic sits miles away from the main hospital building, it may be classified as an off-campus hospital outpatient department if it meets regulatory ownership and integration criteria. That status determines whether staff configure one global claim or dual facility/professional claims.',
        keyPoints: [
          'Never guess facility status based purely on street address—verify the organization’s official enrollment records.',
          'Patient out-of-pocket costs can differ substantially between freestanding offices and HOPDs depending on plan benefits.',
        ],
      },
      intermediate: {
        heading: 'Operational Differences in Intake & Registration',
        body: 'HOPDs typically share hospital patient-access rules, facility registration identifiers, medical-record systems, and hospital transparency/notice requirements. Independent offices focus on streamlined single-ledger professional intake.',
        keyPoints: [
          'Incorrect site-of-service setup in master tables is a major trigger for audits and recoupment.',
          'Keep active hospital-affiliation announcements updated across scheduling scripts and patient portals.',
        ],
      },
      professional: {
        heading: 'Preventing Clinic Acquisition & Rebrand Mismatches',
        body: 'When a health system acquires a previously independent office and converts it to a provider-based clinic, IT, enrollment, contracting, coding, and patient communications must switch in lockstep—never partially—to prevent wrong-form claims or surprise patient notices.',
        operationalFocus: [
          'Audit newly converted clinic locations after go-live to verify both facility and professional claims carry accurate setting metadata.',
          'Confirm authorization requests list the exact rendering facility entity and tax/enrollment status.',
        ],
      },
      expert: {
        heading: 'Policy Sensitivity & Site-Neutrality Awareness',
        body: 'In the US, payment differentials between freestanding offices and off-campus HOPDs attract active legislative and payer-contract scrutiny. Verify current federal rules, payer-specific site-of-care requirements, and patient disclosure obligations with compliance counsel.',
        strategicConsiderations: [
          'Do not quote static payment differentials or specific site-of-service codes without current official verification.',
          'Treat clear pre-visit patient cost awareness as a trust imperative when converting clinics.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-145-1',
        title: 'Freestanding Office vs. HOPD Side-by-Side',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-145-hopd' },
          {
            type: 'warning-compliance',
            title: 'Verify Actual Provider-Based Enrollment Status',
            body: 'Do not assume a clinic is or is not hospital-based from its building signage or distance from the main campus. Billing setting classifications depend on verified regulatory enrollment, ownership, and payer contracts.',
          },
          { type: 'glossary-ref', termIds: ['term-professional-billing', 'term-institutional-billing', 'term-outpatient-services', 'term-facility-charges'] },
        ],
      },
      {
        id: 'sec-145-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Freestanding offices typically bill one global professional claim covering practice overhead and clinician work.',
              'Hospital outpatient departments (HOPDs) coordinate facility and professional claims under hospital enrollment rules.',
              'Location master-table accuracy and upfront patient disclosures protect compliance and trust.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-145-hopd',
        caption: 'Independent Physician Office vs. Hospital Outpatient Department (Conceptual)',
        headers: ['Feature', 'Independent Physician Office', 'Hospital Outpatient Department (HOPD)'],
        rows: [
          ['Ownership / Enrollment', 'Standalone physician practice', 'Operated under hospital licensure/enrollment'],
          ['Usual Claim Structure', 'Single global professional claim', 'Coordinated facility + professional claims'],
          ['Infrastructure & Nursing', 'Included in office practice expense', 'Captured on the facility/institutional claim'],
          ['Patient Notice Need', 'Standard practice financial notice', 'Clear disclosure of hospital/facility charges'],
          ['Authorization Entity', 'Office practice & rendering clinician', 'Verify hospital facility entity & clinician'],
        ],
        footnote: 'General US conceptual overview; exact provider-based criteria and disclosure rules are policy-sensitive.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-professional-billing', 'term-institutional-billing', 'term-outpatient-services', 'term-facility-charges'],
    terminologyHighlights: [
      { abbr: 'HOPD', term: 'Hospital Outpatient Department', glossaryId: 'term-outpatient-services', note: 'Outpatient clinic operating under hospital facility billing rules.' },
    ],
    relatedLessons: ['ule-144', 'ule-146', 'ule-148'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-145-1', front: 'Can an off-campus clinic miles from a hospital still qualify as a hospital outpatient department?', back: 'Yes—if it meets official ownership, enrollment, and integration criteria as a provider-based department.', category: 'Settings' },
      { id: 'fc-145-2', front: 'How many claims typically arise from a routine visit at a standalone independent office?', back: 'Typically one global professional claim covering clinician work and practice overhead.', category: 'Billing' },
      { id: 'fc-145-3', front: 'Why check clinic site-of-service setup after a hospital acquisition?', back: 'Misconfigured location status causes wrong-form submissions, denials, and compliance risk.', category: 'Governance' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-145-1',
        prompt: 'A patient notices that the same doctor’s clinic moved into a newly hospital-owned outpatient wing and now generates both a hospital charge and a doctor charge. What explains this change?',
        options: [
          'The clinic likely shifted from a standalone physician-office setup to a hospital outpatient department (HOPD) billing structure',
          'A computer automatically doubles every bill whenever a building is repainted',
          'The doctor stopped providing medical care',
          'Insurance plans outlaw outpatient clinics from partnering with hospitals',
        ],
        correctIndex: 0,
        explanation: 'Hospital outpatient department status separates facility resources onto the hospital claim and clinician services onto the professional claim.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_PPS, CIT_ACADEMY_MD33],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Policy-sensitive US provider-based concepts; verify current CMS and payer rules independently.',
    governance: GOV_BATCH10_MD33,
  },

  // 11. ule-146
  {
    lessonId: 'ule-146',
    slug: 'cms-1500-vs-ub-04-conceptual-comparison',
    title: 'CMS-1500 vs. UB-04 Conceptual Comparison',
    summary:
      'Compares the purpose, data organization, typical users, and electronic claim counterparts of the CMS-1500 (professional) and UB-04 / CMS-1450 (institutional) claim frameworks—strictly conceptually, with zero copyrighted form artwork or invented box numbers.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-33',
      domainSlug: 'hospital-facility-institutional-billing',
      domainTitle: 'Hospital, Facility, Professional and Institutional Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-33-a',
      topicId: 'top-33-1',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'In the US, CMS-1500 represents the standard professional claim framework for individual clinicians and clinics, while UB-04 (CMS-1450) represents the standard institutional claim framework for hospitals and healthcare facilities—both transmitted predominantly via electronic HIPAA transaction equivalents.',
    learningObjectives: [
      'Match healthcare provider and facility types to the CMS-1500 vs. UB-04 conceptual frameworks.',
      'Compare how each framework organizes clinical diagnoses, service lines, and facility/encounter context.',
      'Explain why modern billing relies primarily on electronic equivalents rather than mailing paper forms.',
    ],
    whatYouShouldStudyFirst: 'Review Physician Office vs. Hospital Outpatient Department Workflows (ule-145).',
    whatComesNext: 'Continue to Inpatient Hospital Revenue Cycle and Admission-to-Discharge Workflows (ule-147).',
    prerequisites: ['ule-145'],
    previousLessonId: 'ule-145',
    nextLessonId: 'ule-147',
    explanations: {
      simple: {
        heading: 'Two Standard Envelopes for Two Kinds of Healthcare',
        body: 'Doctors and small clinics use one standard US claim layout (CMS-1500) to describe individual services. Hospitals and big facilities use a different standard layout (UB-04) that can summarize whole stays, rooms, labs, and department charges together.',
        analogy: 'Like a simple cafe receipt listing a few ordered items versus a multi-day hotel bill grouping room nights, meals, and conference space.',
      },
      beginner: {
        heading: 'Conceptual Structure—Without Memorizing Paper Boxes',
        body: 'Modern RCM professionals rarely type onto paper forms. Instead, billing software builds electronic claim files mapped conceptually to CMS-1500 (professional) or UB-04 (institutional) standards—governed respectively in the US by committees such as NUCC and NUBC.',
        keyPoints: [
          'Always verify current official implementation guides before referencing exact field numbers or formatting rules.',
          'Sending a facility charge in a professional layout (or vice versa) triggers immediate front-end rejection.',
        ],
      },
      intermediate: {
        heading: 'Key Conceptual Content Differences',
        body: 'Professional claims organize care around rendering clinician, place of service, individual procedure lines, and linked diagnoses. Institutional claims expand to include admission/discharge context, type-of-bill classification, departmental revenue categories, and inpatient/outpatient episode indicators.',
        keyPoints: [
          'Neither form replaces underlying clinical documentation—claims are structured summaries, not proof on their own.',
          'Electronic submission enables automated scrubbing, tracking acknowledgements, and faster adjudication.',
        ],
      },
      professional: {
        heading: 'Link-Only Licensing & Form-Standard Hygiene',
        body: 'Both NUCC (CMS-1500) and NUBC (UB-04) maintain official specifications under copyright/licensing terms. Academy training materials describe concepts strictly at an educational level and link directly to official portals—never reproducing proprietary artwork or code tables.',
        operationalFocus: [
          'Audit clearinghouse rejection trends tied to mismatched claim type, taxonomy, or facility metadata.',
          'Train dual-billing staff so they never paste professional-only assumptions onto institutional queues.',
        ],
      },
      expert: {
        heading: 'Global Perspective on Standardized Claims',
        body: 'While CMS-1500 and UB-04 anchor US payer interchange, other countries use distinct national e-claim schemas, hospital case-mix extracts, or direct public-budget reporting. Conceptual literacy transfers smoothly even when local form names change.',
        strategicConsiderations: [
          'Reference official NUCC/NUBC/ASC X12 documentation directly when building production EDI interfaces.',
          'Avoid relying on outdated printed cheat-sheets from past decades.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-146-1',
        title: 'Conceptual Diagram: CMS-1500 vs. UB-04',
        blocks: [
          { type: 'diagram', diagramId: 'diag-146-forms' },
          { type: 'comparison-table', tableId: 'tbl-146-forms' },
          {
            type: 'professional-note',
            title: 'Copyright & Link-Only Notice',
            body: 'This lesson presents a conceptual educational comparison only—zero copyrighted NUCC CMS-1500 or NUBC UB-04 form artwork, proprietary manuals, or verbatim box numbers are reproduced here.',
          },
          { type: 'glossary-ref', termIds: ['term-cms-1500', 'term-ub-04', 'term-professional-billing', 'term-institutional-billing', 'term-revenue-code'] },
        ],
      },
      {
        id: 'sec-146-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'CMS-1500 anchors US professional claims; UB-04 (CMS-1450) anchors US institutional/facility claims.',
              'Both frameworks are transmitted predominantly electronically inside modern HIPAA-regulated US workflows.',
              'Institutional claims add admission/discharge context, bill classification, and departmental revenue grouping.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-146-forms',
        caption: 'CMS-1500 vs. UB-04 Conceptual Comparison (Non-Proprietary Overview)',
        headers: ['Aspect', 'CMS-1500 (Professional)', 'UB-04 / CMS-1450 (Institutional)'],
        rows: [
          ['Primary Users', 'Physicians, NP/PAs, clinics, therapists', 'Hospitals, HOPDs, SNFs, home health, hospices'],
          ['Maintained Conceptually By', 'NUCC (link-only reference)', 'NUBC (link-only reference)'],
          ['Typical Scope', 'Clinician services & office procedures', 'Facility stays, rooms, labs, imaging, nursing'],
          ['Encounter Context', 'Date of service & rendering setting', 'Adds admission/discharge & episode metadata'],
          ['Service Grouping', 'Line-item service entries', 'Department/revenue category summaries + services'],
          ['Modern Transmission', 'Electronic professional transaction', 'Electronic institutional transaction'],
        ],
        footnote: 'Conceptual comparison ONLY. Official layouts, field definitions, and current transaction specs belong to NUCC, NUBC, and standards bodies.',
      },
    ],
    diagrams: [
      {
        id: 'diag-146-forms',
        kind: 'cms1500-vs-ub04-conceptual',
        title: 'CMS-1500 vs. UB-04 Conceptual Comparison',
        description: 'Side-by-side non-proprietary conceptual comparison of US professional and institutional claim frameworks.',
        caption: 'Original conceptual illustration—NOT official form artwork. Verify authoritative specifications directly via NUCC and NUBC.',
        accessibleSummary: 'Left panel: CMS-1500 (Professional) used by clinicians and offices, focusing on rendering provider, place of service, individual service lines, and diagnoses. Right panel: UB-04 / CMS-1450 (Institutional) used by hospitals and facilities, adding admission/discharge window, bill type classification, departmental revenue categories, and facility stay context. Both route primarily as electronic transactions.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-cms-1500', 'term-ub-04', 'term-professional-billing', 'term-institutional-billing', 'term-revenue-code'],
    terminologyHighlights: [
      { abbr: '1500', term: 'CMS-1500', glossaryId: 'term-cms-1500', note: 'Standard US professional claim framework.' },
      { abbr: 'UB-04', term: 'UB-04 (CMS-1450)', glossaryId: 'term-ub-04', note: 'Standard US institutional/facility claim framework.' },
    ],
    relatedLessons: ['ule-144', 'ule-147', 'ule-149'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-146-1', front: 'Which US claim framework is used by hospitals and skilled nursing facilities?', back: 'UB-04 (CMS-1450) institutional claim framework (typically sent electronically).', category: 'Forms' },
      { id: 'fc-146-2', front: 'Which organizations maintain the conceptual CMS-1500 and UB-04 standards?', back: 'NUCC maintains CMS-1500; NUBC maintains UB-04 (CMS-1450).', category: 'Standards' },
      { id: 'fc-146-3', front: 'What extra context do institutional claims carry that standalone office claims typically do not?', back: 'Admission/discharge context, institutional bill classification, and departmental revenue grouping.', category: 'Structure' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-146-1',
        prompt: 'Which claim framework is conceptually matched to a hospital billing for a patient’s three-day inpatient room, nursing care, and inpatient pharmacy charges?',
        options: [
          'UB-04 (CMS-1450) institutional claim framework (submitted electronically in modern workflows)',
          'CMS-1500 professional-only office layout',
          'A handwritten postcard sent to the patient',
          'A dental benefit claim exclusively',
        ],
        correctIndex: 0,
        explanation: 'Hospital inpatient facility resources are summarized under the institutional UB-04 (CMS-1450) framework.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [CIT_NUCC_REF, CIT_NUBC_REF, CIT_ACADEMY_MD33],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Non-proprietary conceptual comparison only. Official NUCC/NUBC links pending CMS verification.',
    governance: GOV_BATCH10_MD33,
  },

  // 12. ule-147
  {
    lessonId: 'ule-147',
    slug: 'inpatient-hospital-rcm-admission-to-discharge',
    title: 'Inpatient Hospital Revenue Cycle and Admission-to-Discharge Workflows',
    summary:
      'Maps the multi-day inpatient hospital revenue cycle from admission order and utilization review through concurrent CDI, discharge coding, final bill release (DNFB tracking), and case-based reimbursement concepts.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-33',
      domainSlug: 'hospital-facility-institutional-billing',
      domainTitle: 'Hospital, Facility, Professional and Institutional Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-33-a',
      topicId: 'top-33-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Inpatient hospital RCM spans an entire multi-day stay—coordinating admission status, concurrent clinical documentation, utilization review, department charge accumulation, post-discharge coding, and institutional claim release.',
    learningObjectives: [
      'Compare the multi-day inpatient episode workflow against same-day outpatient encounters.',
      'Explain conceptually how Discharged Not Final Billed (DNFB) queues arise during inpatient coding and charge reconciliation.',
      'Recognize why admission status (inpatient vs. outpatient/observation) must reflect clinical criteria rather than payment preference.',
    ],
    whatYouShouldStudyFirst: 'Review CMS-1500 vs. UB-04 Conceptual Comparison (ule-146).',
    whatComesNext: 'Continue to Outpatient Facility Billing, Observation Concepts and Ambulatory Settings (ule-148).',
    prerequisites: ['ule-146'],
    previousLessonId: 'ule-146',
    nextLessonId: 'ule-148',
    explanations: {
      simple: {
        heading: 'Following a Whole Hospital Stay From Check-In to Going Home',
        body: 'Unlike a 20-minute clinic visit, a hospital stay lasts days and involves nurses, labs, scans, medicines, and doctors around the clock. Hospital billing teams wait until discharge, double-check every department’s records, review the full chart, and then build one complete stay bill.',
        analogy: 'Like closing out a multi-day conference hotel account only after every room night, meal, and meeting-room charge is posted and verified.',
      },
      beginner: {
        heading: 'Core Milestones of an Inpatient Stay',
        body: '1) Pre-admission or ED admission order & insurance notice. 2) Daily utilization review confirming appropriate level of care. 3) Concurrent CDI clarifying incomplete notes while the patient is still hospitalized. 4) Daily room, nursing, lab, imaging, and pharmacy charge capture. 5) Discharge, HIM coding, final-bill review, and institutional claim release.',
        keyPoints: [
          'Inpatient claims wait through a brief late-charge/coding window after discharge before final release.',
          'Many payers reimburse inpatient hospital stays using bundled case-based concepts (such as DRG-style groupings conceptually) rather than pricing every gauze pad separately.',
        ],
      },
      intermediate: {
        heading: 'Understanding DNFB & Concurrent CDI',
        body: 'Discharged Not Final Billed (DNFB) tracks discharged hospital accounts that cannot yet release as clean claims—commonly awaiting unsigned discharge summaries, pending pathology/lab results, incomplete coding, or missing payer authorizations.',
        keyPoints: [
          'Concurrent CDI helps clinicians document clinical precision in real time rather than chasing questions weeks after discharge.',
          'Case-based grouping models exist in many countries globally, though exact classification systems and weights differ.',
        ],
      },
      professional: {
        heading: 'Protecting Inpatient Status & Documentation Integrity',
        body: 'Hospitals balance operational velocity (keeping DNFB low) against rigorous accuracy (verifying admission notification, medical necessity for inpatient status, principal diagnosis accuracy, and late-charge cutoffs before releasing the claim).',
        operationalFocus: [
          'Hold daily huddles across Utilization Management, CDI, HIM Coding, and Patient Financial Services on aged DNFB accounts.',
          'Monitor payer inpatient admission-notification requirements closely so late notices do not forfeit full stays.',
        ],
      },
      expert: {
        heading: 'Strategic Inpatient Episode Economics',
        body: 'Because bundled case-based payment methods decouple total payment from raw line-item volume, inpatient hospitals invest heavily in care-progression efficiency, readmission prevention, accurate comorbidity documentation (ethically grounded in real care), and denial-proof medical-necessity governance.',
        strategicConsiderations: [
          'Never invent DRG codes, severity weights, or dollar payments inside educational curricula.',
          'Keep utilization-review determinations clinician-led and evidence-based—never driven solely by margin targets.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-147-1',
        title: 'Inpatient vs. Outpatient Hospital RCM Flow',
        blocks: [
          { type: 'diagram', diagramId: 'diag-147-ip-op' },
          { type: 'comparison-table', tableId: 'tbl-147-inpatient' },
          { type: 'glossary-ref', termIds: ['term-inpatient-services', 'term-outpatient-services', 'term-institutional-billing', 'term-cdi', 'term-charge-capture'] },
        ],
      },
      {
        id: 'sec-147-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Inpatient billing covers an entire multi-day episode from admission order through discharge and final coding.',
              'DNFB queues protect claim accuracy by holding discharged accounts until documentation, coding, and late charges reconcile.',
              'Admission status must always reflect genuine clinical medical-necessity criteria and documented physician orders.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-147-inpatient',
        caption: 'Key Inpatient Hospital RCM Stages (Conceptual)',
        headers: ['Stage', 'Primary Team', 'Core Deliverable / Control'],
        rows: [
          ['Admission & Notice', 'Access / Utilization Review', 'Valid admission order & timely payer notification'],
          ['Concurrent Stay', 'Nursing, CDI, Dept Staff', 'Daily charge capture & real-time documentation clarity'],
          ['Discharge', 'Attending Clinician / HIM', 'Final discharge summary & verified discharge status'],
          ['DNFB / Coding Window', 'HIM Coding / Billing', 'Episode coding, late-charge reconciliation, auth match'],
          ['Institutional Claim Release', 'Hospital Billing (HB)', 'Clean scrubbed UB-04/electronic institutional submission'],
        ],
        footnote: 'Conceptual hospital workflow only; exact admission rules, notice windows, and case-payment systems vary by payer and country.',
      },
    ],
    diagrams: [
      {
        id: 'diag-147-ip-op',
        kind: 'inpatient-vs-outpatient-rcm',
        title: 'Inpatient vs. Outpatient Hospital RCM Flow',
        description: 'Contrasts a multi-day inpatient admission-to-discharge episode against a same-day outpatient facility visit.',
        caption: 'Conceptual hospital workflow showing where utilization review, concurrent CDI, and DNFB concentrate on inpatient stays.',
        accessibleSummary: 'Top lane Inpatient: Admission Order -> Multi-Day Stay & Concurrent CDI -> Utilization Review -> Discharge & DNFB Coding -> Institutional Episode Claim. Bottom lane Outpatient: Registration/Auth -> Same-Day Service/Procedure -> Department Charge Capture -> Facility Claim Release.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-inpatient-services', 'term-outpatient-services', 'term-institutional-billing', 'term-cdi', 'term-charge-capture'],
    terminologyHighlights: [
      { abbr: 'IP', term: 'Inpatient Services', glossaryId: 'term-inpatient-services', note: 'Multi-day formally admitted hospital stay workflows.' },
    ],
    relatedLessons: ['ule-146', 'ule-148', 'ule-151'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-147-1', front: 'What does DNFB stand for in hospital revenue cycle operations?', back: 'Discharged Not Final Billed—discharged accounts held before claim release awaiting coding, signatures, or reconciliation.', category: 'Operations' },
      { id: 'fc-147-2', front: 'Why do hospitals use concurrent CDI while the patient is still admitted?', back: 'To clarify ambiguous clinical records promptly while care facts are fresh rather than weeks post-discharge.', category: 'CDI' },
      { id: 'fc-147-3', front: 'What determines inpatient vs. outpatient admission status?', back: 'Documented clinical orders, patient acuity, and applicable payer medical-necessity criteria—never payment preference.', category: 'Compliance' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-147-1',
        prompt: 'Why is a discharged hospital inpatient account commonly held in DNFB status for a short period before releasing the institutional claim?',
        options: [
          'To confirm late department charges, finalized clinical/discharge documentation, and accurate episode coding are complete before submission',
          'Because hospitals never bill inpatient care electronically',
          'To wait several years before notifying the payer',
          'So staff can guess missing diagnoses without reviewing the chart',
        ],
        correctIndex: 0,
        explanation: 'Controlled DNFB queues prevent premature incomplete claims and reduce downstream rework and audits.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_PPS, CIT_ACADEMY_MD33],
    jurisdiction: 'United States (Primary Context; Global Case-Mix Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Conceptual education only; zero invented DRG codes, severity weights, or payer deadlines.',
    governance: GOV_BATCH10_MD33,
  },

  // 13. ule-148
  {
    lessonId: 'ule-148',
    slug: 'outpatient-facility-observation-ambulatory-settings',
    title: 'Outpatient Facility Billing, Observation Concepts and Ambulatory Settings',
    summary:
      'Explains outpatient hospital billing, observation-status concepts (care inside a hospital bed without formal inpatient admission), Ambulatory Surgery Centers (ASCs), and why patient cost-sharing expectations differ sharply across settings.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-33',
      domainSlug: 'hospital-facility-institutional-billing',
      domainTitle: 'Hospital, Facility, Professional and Institutional Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-33-a',
      topicId: 'top-33-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Outpatient facility services span same-day clinic/hospital visits, diagnostic departments, observation care (extended monitoring without formal inpatient admission), and freestanding Ambulatory Surgery Centers—each governed by distinct licensure and benefit rules.',
    learningObjectives: [
      'Distinguish outpatient observation care conceptually from formal inpatient admission—even when the patient stays overnight.',
      'Compare hospital outpatient departments (HOPDs) with freestanding Ambulatory Surgery Centers (ASCs).',
      'Explain why timely patient notification of observation status matters for trust and downstream coverage planning.',
    ],
    whatYouShouldStudyFirst: 'Review Inpatient Hospital Revenue Cycle and Admission-to-Discharge Workflows (ule-147).',
    whatComesNext: 'Continue to Facility Charge Capture, Revenue Codes and Service Department Handoffs (ule-149).',
    prerequisites: ['ule-147'],
    previousLessonId: 'ule-147',
    nextLessonId: 'ule-149',
    explanations: {
      simple: {
        heading: 'Staying Overnight Does Not Always Mean "Inpatient"',
        body: 'Sometimes a hospital monitors a patient overnight in a bed to see whether they can safely go home or need full admission. That monitoring is called observation care—and insurance treats it as outpatient care, which can affect patient costs and follow-up coverage.',
        analogy: 'Like resting in an airport lounge to see if a flight clears before booking a full multi-night hotel reservation.',
      },
      beginner: {
        heading: 'Understanding Key Outpatient Facility Settings',
        body: 'Outpatient facility care covers much more than clinic checkups: it includes hospital diagnostic testing, outpatient infusions, emergency room visits that go home, observation monitoring, and same-day surgeries at HOPDs or freestanding Ambulatory Surgery Centers (ASCs).',
        keyPoints: [
          'Observation status depends on the physician’s order and documented clinical monitoring—never assume from bed location alone.',
          'ASCs are specialized same-day surgery facilities operating separately from full-service acute-care hospitals.',
        ],
      },
      intermediate: {
        heading: 'Observation Notices & Status Transitions',
        body: 'In the US, Medicare and other payers maintain specific notice and documentation expectations around outpatient observation status, including how transitions from observation to inpatient (or vice versa) affect billing and post-acute coverage eligibility. Always verify active federal/payer rules—policies here evolve.',
        keyPoints: [
          'Track exact start/stop timestamps for observation hours factually per clinical orders and nursing notes.',
          'Separate self-administered home-type medications from facility-administered treatments according to payer policy.',
        ],
      },
      professional: {
        heading: 'Coordinating ASC vs. HOPD Scheduling & Clearance',
        body: 'For scheduled same-day procedures, pre-service teams confirm approved site-of-care (ASC vs. HOPD), verify both facility and surgeon/anesthesia network participation, and obtain separate authorizations where payers require them.',
        operationalFocus: [
          'Educate front-line staff to escalate status-change questions directly to Utilization Management—never improvise status edits in billing.',
          'Confirm observation notification checklists are completed and logged inside the encounter chart.',
        ],
      },
      expert: {
        heading: 'System Capacity & Ambulatory Shift Governance',
        body: 'Across US and international markets, care continues shifting toward outpatient and ambulatory surgery settings where appropriate. Strong RCM governance monitors site-of-service authorizations, transparent patient estimates, and quality outcomes equally.',
        strategicConsiderations: [
          'Treat specific Medicare observation-time thresholds and notice form timelines as policy-sensitive items requiring official verification.',
          'Never pressure clinicians to alter observation/inpatient orders for reimbursement outcomes.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-148-1',
        title: 'Comparing Ambulatory & Observation Settings',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-148-settings' },
          {
            type: 'warning-compliance',
            title: 'Time-Sensitive Policy Note on Observation Rules',
            body: 'Specific Medicare and commercial observation rules, patient-notice obligations, and post-acute coverage impacts are policy-sensitive and subject to regulatory updates. Always verify current rules directly through CMS.gov or the active payer manual.',
          },
          { type: 'glossary-ref', termIds: ['term-outpatient-services', 'term-inpatient-services', 'term-facility-charges', 'term-institutional-billing'] },
        ],
      },
      {
        id: 'sec-148-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Bed location or overnight stay alone does not prove inpatient status—physician orders and clinical criteria govern.',
              'Clear observation notices help patients understand outpatient cost-sharing and downstream benefit effects.',
              'Freestanding ASCs and HOPDs both handle same-day procedures under distinct licensure and payer-contract frameworks.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-148-settings',
        caption: 'Outpatient Facility & Ambulatory Setting Comparison (Conceptual)',
        headers: ['Setting', 'Typical Care Scope', 'Key Billing / Status Feature', 'Patient Trust Focus'],
        rows: [
          ['Hospital Outpatient (HOPD)', 'Clinics, imaging, labs, infusions, minor ops', 'Hospital facility claim + clinician claim', 'Clear dual-bill explanation'],
          ['Observation Care', 'Extended monitoring to decide admit vs. discharge', 'Outpatient status despite hospital bed/overnight stay', 'Timely written/verbal status disclosure'],
          ['Ambulatory Surgery Center (ASC)', 'Scheduled same-day surgical/procedural care', 'Separate ASC licensure & facility contract', 'Confirm facility, surgeon & anesthesia networks'],
        ],
        footnote: 'General conceptual overview only; exact notice rules, coverage impacts, and payment systems vary by payer and jurisdiction.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-outpatient-services', 'term-inpatient-services', 'term-facility-charges', 'term-institutional-billing'],
    terminologyHighlights: [
      { abbr: 'OP / Obs', term: 'Outpatient Services', glossaryId: 'term-outpatient-services', note: 'Same-day hospital, ASC, and observation-monitoring care.' },
    ],
    relatedLessons: ['ule-145', 'ule-147', 'ule-156'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-148-1', front: 'If a patient sleeps overnight in a hospital bed, are they automatically classified as inpatient?', back: 'No—they may be receiving outpatient observation care depending on the physician’s order and clinical criteria.', category: 'Status' },
      { id: 'fc-148-2', front: 'What is a freestanding Ambulatory Surgery Center (ASC)?', back: 'A specialized same-day surgical/procedural facility operating under distinct licensure and contracts outside an inpatient acute-care hospital.', category: 'Settings' },
      { id: 'fc-148-3', front: 'Who decides whether an observation order changes to formal inpatient status?', back: 'The attending clinician guided by medical-necessity criteria and utilization review—never billing staff alone.', category: 'Compliance' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-148-1',
        prompt: 'What is the most accurate statement regarding hospital observation care in the United States?',
        options: [
          'Observation is classified as outpatient care even if the patient stays overnight in a hospital bed, so status orders and clear patient notices matter greatly',
          'Any overnight hospital stay is legally forbidden from being observation',
          'Billing staff should rewrite observation orders to inpatient automatically whenever payments look higher',
          'Observation care requires no documentation or timestamps',
        ],
        correctIndex: 0,
        explanation: 'Accurate status orders, clinical review, and clear patient communication prevent surprises and compliance issues.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_PPS, CIT_ACADEMY_MD33],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Policy-sensitive observation notice concepts; verify current CMS and payer guidelines officially.',
    governance: GOV_BATCH10_MD33,
  },

  // 14. ule-149
  {
    lessonId: 'ule-149',
    slug: 'facility-charge-capture-revenue-codes-handoffs',
    title: 'Facility Charge Capture, Revenue Codes and Service Department Handoffs',
    summary:
      'Explains how hospitals capture charges across nursing units, ORs, labs, imaging, pharmacy, and supply rooms using Chargemaster (CDM) governance, conceptual revenue-code groupings, and daily department-to-billing reconciliation.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-33',
      domainSlug: 'hospital-facility-institutional-billing',
      domainTitle: 'Hospital, Facility, Professional and Institutional Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-33-a',
      topicId: 'top-33-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Facility charge capture translates documented hospital services—room, nursing, imaging, lab, pharmacy, supplies, and OR time—through a governed Chargemaster and conceptual revenue categories into complete, reconcilable institutional claims.',
    learningObjectives: [
      'Explain conceptually how a hospital Chargemaster (CDM) maps internal services to standardized billing categories.',
      'Describe the purpose of revenue-code categories on institutional claims without memorizing or inventing proprietary code tables.',
      'Identify practical daily reconciliation checks across clinical departments to catch missing or duplicate charges.',
    ],
    whatYouShouldStudyFirst: 'Review Outpatient Facility Billing, Observation Concepts and Ambulatory Settings (ule-148).',
    whatComesNext: 'Continue to Split Billing, Professional-Facility Coordination and Claim Integrity (ule-150).',
    prerequisites: ['ule-148'],
    previousLessonId: 'ule-148',
    nextLessonId: 'ule-150',
    explanations: {
      simple: {
        heading: 'Every Hospital Department Feeds One Master List',
        body: 'In a hospital, the lab, X-ray room, operating room, and pharmacy all help the same patient. Each department records what it actually did and sends those entries through a master catalog so the hospital bill groups items cleanly—without leaving real services out or counting anything twice.',
        analogy: 'Like a department store where electronics, bakery, and clothing registers all send organized category totals to one central receipt.',
      },
      beginner: {
        heading: 'Revenue Capture vs. Chargemaster Basics',
        body: 'The Charge Description Master (CDM / Chargemaster) is the hospital’s maintained inventory of billable services, supplies, departments, and standardized billing mappings. Revenue codes group facility charges conceptually by department or service type (for example: room & board, laboratory, radiology, pharmacy, or operating room—without reproducing proprietary tables).',
        keyPoints: [
          'A service enters the charge queue only after it is genuinely performed and documented—never automatically from an uncompleted order.',
          'Daily reconciliation compares departmental logs against posted charges to catch missed or duplicated items early.',
        ],
      },
      intermediate: {
        heading: 'Charge-Trigger Integrity & Late Charges',
        body: 'Hospitals mix automated triggers (EHR order-resulted, MAR scanned, barcode supply scanned) with manual charge sheets. Broken interface mappings, unmapped new supplies, or delayed pathology reports cause silent revenue leakage or messy late-charge rebills.',
        keyPoints: [
          'Keep strict change-control governance over CDM updates—random edits break interfaces and scrubbers.',
          'Reconcile supply/implant barcodes carefully against operative records before releasing surgical claims.',
        ],
      },
      professional: {
        heading: 'Running Cross-Department Revenue Capture Audits',
        body: 'Facility revenue-integrity teams partner with Pharmacy, Lab, Imaging, Nursing, and Supply Chain directors to review daily "charges vs. volume" variance reports, unbilled-test queues, and duplicate-charge alerts.',
        operationalFocus: [
          'Schedule recurring CDM reviews tied to official annual/quarterly standard code-set updates.',
          'Track late-charge frequency by department to fix upstream handoff lags rather than perpetually adjusting paid claims.',
        ],
      },
      expert: {
        heading: 'Transparency, Ethics & Pricing Governance',
        body: 'Chargemaster list prices rarely equal actual negotiated payer payments or self-pay discounts. Modern hospitals pair accurate revenue capture with formal price-transparency obligations, clear financial assistance policies, and ethical billing governance.',
        strategicConsiderations: [
          'Never invent revenue code numbers, CDM prices, or proprietary NUBC descriptors in training materials.',
          'Verify all US hospital price-transparency rules independently through official CMS sources.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-149-1',
        title: 'How Clinical Departments Feed Institutional Claims',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-149-depts' },
          {
            type: 'professional-note',
            title: 'No Proprietary Revenue Code Tables Reproduced',
            body: 'Actual revenue code numbers and definitions are proprietary standards maintained by NUBC. This lesson teaches conceptual department grouping and reconciliation workflows only—verify live codes through licensed official sources.',
          },
          { type: 'glossary-ref', termIds: ['term-revenue-capture', 'term-revenue-code', 'term-charge-capture', 'term-facility-charges', 'term-ub-04'] },
        ],
      },
      {
        id: 'sec-149-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Revenue capture ensures every genuinely delivered, documented department service transfers cleanly into billing.',
              'CDM governance aligns automated clinical triggers, supplies, and department categories safely.',
              'Daily department-volume reconciliation catches both missed charges and accidental duplicates before release.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-149-depts',
        caption: 'Sample Hospital Department Charge-Capture Handoffs (Conceptual)',
        headers: ['Department Area', 'Primary Source Evidence', 'Common Charge Trigger', 'Reconciliation Check'],
        rows: [
          ['Nursing / Room & Board', 'Census & bed-occupancy log', 'Midnight census / timestamp', 'Verify status matches active clinical order'],
          ['Laboratory', 'Completed lab result record', 'Result-verified interface', 'Match completed tests vs. posted charges'],
          ['Radiology / Imaging', 'Completed image + signed report', 'Exam-completed + report check', 'Confirm technical/facility component only'],
          ['Pharmacy', 'MAR administration & waste log', 'Barcode/MAR verification', 'Check units, route, and documented waste'],
          ['Operating Room / Supplies', 'Op note, OR log & implant record', 'OR stop time + barcode scan', 'Reconcile implants & start/stop timestamps'],
        ],
        footnote: 'Conceptual workflow illustration only; zero proprietary revenue code numbers or CDM price schedules included.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-revenue-capture', 'term-revenue-code', 'term-charge-capture', 'term-facility-charges', 'term-ub-04'],
    terminologyHighlights: [
      { abbr: 'CDM', term: 'Revenue Capture', glossaryId: 'term-revenue-capture', note: 'Converting documented hospital department care into accurate billing records.' },
    ],
    relatedLessons: ['ule-146', 'ule-147', 'ule-159'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-149-1', front: 'What is the purpose of a hospital Chargemaster (CDM)?', back: 'It serves as the governed master catalog mapping billable hospital services, supplies, and departments to standardized billing categories.', category: 'Systems' },
      { id: 'fc-149-2', front: 'Should an ordered lab test trigger a facility charge before the test is actually performed?', back: 'No—charges should only post after verified completion and supporting clinical documentation.', category: 'Integrity' },
      { id: 'fc-149-3', front: 'What causes "late charges" on hospital accounts?', back: 'Delayed documentation, unmapped new supplies/tests, or broken departmental-to-billing handoffs arriving after discharge.', category: 'Operations' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-149-1',
        prompt: 'During daily reconciliation, a hospital sees 60 completed imaging exams on the radiology log but only 54 posted facility charges. What is the safest first step?',
        options: [
          'Investigate the 6 missing exams in the interface/charge-review queue, confirm completed signed documentation, and verify no duplicate posting occurs',
          'Ignore the gap because most exams came through',
          'Add 6 random placeholder charges manually with no report check',
          'Disable CDM validation rules permanently',
        ],
        correctIndex: 0,
        explanation: 'Reconciling exact departmental logs against posted charges prevents silent revenue leakage and preserves documentation integrity.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_NUBC_REF, CIT_CMS_PPS, CIT_ACADEMY_MD33],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Conceptual education only; zero invented revenue codes, CDM prices, or proprietary NUBC tables.',
    governance: GOV_BATCH10_MD33,
  },

  // 15. ule-150
  {
    lessonId: 'ule-150',
    slug: 'split-billing-professional-facility-coordination',
    title: 'Split Billing, Professional-Facility Coordination and Claim Integrity',
    summary:
      'Explores how hospitals and physician groups coordinate split-billed encounters (separate professional and facility claims, plus technical/professional diagnostics) to avoid duplicate billing, date mismatches, and inconsistent clinical narratives.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-33',
      domainSlug: 'hospital-facility-institutional-billing',
      domainTitle: 'Hospital, Facility, Professional and Institutional Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-33-a',
      topicId: 'top-33-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Split billing and claim coordination keep two legitimately separate claims—facility and professional, or technical and professional components—accurately aligned on encounter facts with zero overlapping charges.',
    learningObjectives: [
      'Define split billing cleanly in both facility/professional and technical/professional diagnostic contexts.',
      'List recurring alignment failures (mismatched dates, wrong setting, duplicate global billing, conflicting coverage order).',
      'Design a lightweight cross-team handoff checklist between Hospital Billing (HB) and Professional Billing (PB).',
    ],
    whatYouShouldStudyFirst: 'Review Facility Charge Capture, Revenue Codes and Service Department Handoffs (ule-149).',
    whatComesNext: 'Continue to Facility Payment Reconciliation, Denials and Operational Governance (ule-151).',
    prerequisites: ['ule-149'],
    previousLessonId: 'ule-149',
    nextLessonId: 'ule-151',
    explanations: {
      simple: {
        heading: 'Two Teams Telling the Exact Same Honest Story',
        body: 'When a hospital and a doctor each send a separate bill for one visit, both bills must agree on who the patient is, what day the care happened, and who pays first—while making sure neither team accidentally bills for the other team’s part.',
        analogy: 'Like two coworkers writing separate halves of a project report: both must match dates and facts without copying each other’s chapter.',
      },
      beginner: {
        heading: 'Avoiding Overlap & Drift',
        body: 'Split billing occurs legitimately in two common ways: (1) hospital facility claim + physician professional claim for hospital visits, and (2) technical equipment/staff claim + professional interpretation claim for diagnostics. Error happens when one side accidentally bills globally (both parts together) or drops a critical alignment field.',
        keyPoints: [
          'Global billing by one entity PLUS component billing by the other = duplicate charge risk.',
          'Always verify coordination-of-benefits order consistently on both claims when a patient holds two insurance plans.',
        ],
      },
      intermediate: {
        heading: 'Typical Cross-Team Coordination Gaps',
        body: 'Even inside one health system, PB and HB queues may run different release schedules, hold edits, or EHR-to-PM interfaces. A date correction or insurance-ID fix made on the hospital side does not always auto-sync to the physician group unless governance links them.',
        keyPoints: [
          'Create shared exception queues for patient-ID merges, coverage updates, and retroactive authorizations.',
          'Ensure operative notes and signed diagnostic reports remain accessible to authorized coders on both sides.',
        ],
      },
      professional: {
        heading: 'Building High-Reliability PB–HB Alignment',
        body: 'Integrated systems measure "pair alignment" directly: checking whether linked HB and PB claims share matching subscriber IDs, primary payer order, injury/accident flags, and encounter dates prior to clearinghouse release.',
        operationalFocus: [
          'Flag any encounter where one claim bills a global service while an affiliated facility also drops a technical charge.',
          'Establish a shared escalation contact list between HB and PB directors for rapid denial triage.',
        ],
      },
      expert: {
        heading: 'Compliance & Audit Readiness in Dual-Billing Entities',
        body: 'Duplicate component payments and inconsistent medical-necessity narratives across affiliated entities attract heightened audit scrutiny. Periodic joint PB–HB internal audits catch systemic mapping defects early—protecting both compliance and patient trust.',
        strategicConsiderations: [
          'Verify specific modifier/split-claim requirements strictly inside current official licensed coding sources.',
          'Keep audit findings constructive and anchored in root-cause master-table fixes.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-150-1',
        title: 'Common Split-Billing Risks & Controls',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-150-coord' },
          { type: 'glossary-ref', termIds: ['term-split-billing', 'term-claim-coordination', 'term-professional-billing', 'term-institutional-billing'] },
        ],
      },
      {
        id: 'sec-150-2',
        title: 'Key Takeaways',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Split billing requires strict separation so neither party duplicates a component owned by the other.',
              'PB and HB claims for the same encounter must stay aligned on patient identity, date, coverage order, and accident flags.',
              'Shared update alerts prevent one team from fixing insurance while the other submits stale data.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-150-coord',
        caption: 'PB–HB Split-Billing Alignment Matrix (Conceptual)',
        headers: ['Risk Area', 'Example Failure', 'Preventive Control'],
        rows: [
          ['Component Overlap', 'Clinic bills global test while hospital also bills equipment', 'Master-table ownership flag & component scrub'],
          ['Coverage Order Drift', 'Hospital updates primary payer; clinic sends old plan', 'Shared eligibility/COB update alert'],
          ['Date/Status Mismatch', 'Inpatient admission date shifted without notifying PB', 'Automated status-change feed to PB queue'],
          ['Missing Auth Link', 'Auth lists office clinic instead of hospital facility', 'Verify entity/site on every split encounter'],
        ],
        footnote: 'Conceptual coordination matrix only; verify specific payer claim-splitting and modifier rules officially.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-split-billing', 'term-claim-coordination', 'term-professional-billing', 'term-institutional-billing'],
    terminologyHighlights: [
      { abbr: 'Split', term: 'Split Billing', glossaryId: 'term-split-billing', note: 'Separating facility/technical and professional charges cleanly.' },
    ],
    relatedLessons: ['ule-144', 'ule-151', 'ule-155'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-150-1', front: 'What happens if a clinic accidentally submits a global diagnostic claim while a hospital bills the technical component?', back: 'The equipment/technical portion is duplicated—triggering denials, overpayments, and compliance risk.', category: 'Integrity' },
      { id: 'fc-150-2', front: 'Why should insurance updates flow to BOTH hospital and physician billing teams?', back: 'So linked PB and HB claims never submit conflicting subscriber IDs or primary-payer orders.', category: 'Coordination' },
      { id: 'fc-150-3', front: 'Is legitimate split billing the same as fraudulent unbundling?', back: 'No—split billing properly separates distinct entities’ real components, whereas unbundling improperly breaks up charges to inflate payment.', category: 'Compliance' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-150-1',
        prompt: 'A patient’s hospital outpatient echo was fixed in Hospital Billing after discovering a newer primary insurance card, but Physician Billing was not notified. What is the likely result?',
        options: [
          'The professional interpretation claim will likely submit to stale coverage and face avoidable rejection or denial until synchronized',
          'Both claims automatically merge into a single paper check',
          'The stale payer must always pay anyway without question',
          'Physician Billing never needs accurate primary insurance information',
        ],
        correctIndex: 0,
        explanation: 'Coordinated PB–HB updates prevent mismatched coverage errors and rework across linked encounters.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_PPS, CIT_ACADEMY_MD33],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Conceptual education only; zero invented coding modifiers or payer-specific billing edits.',
    governance: GOV_BATCH10_MD33,
  },

  // 16. ule-151
  {
    lessonId: 'ule-151',
    slug: 'facility-payment-reconciliation-denials-governance',
    title: 'Facility Payment Reconciliation, Denials and Operational Governance',
    summary:
      'Closes Domain md-33 by showing how hospital and facility teams reconcile electronic remittances, detect contractual/underpayment variances on complex stays, route clinical vs. technical denials, and maintain audit-ready governance.',
    lessonType: 'process',
    taxonomy: {
      domainId: 'md-33',
      domainSlug: 'hospital-facility-institutional-billing',
      domainTitle: 'Hospital, Facility, Professional and Institutional Billing',
      departmentGroup: 'Specialties, Global & Career',
      categoryId: 'cat-33-a',
      topicId: 'top-33-1',
      conceptIds: [],
    },
    difficulty: 'Intermediate',
    estimatedDurationMinutes: 16,
    oneLineDefinition:
      'Facility payment reconciliation verifies that institutional remittances match bank deposits and active contract terms, routes complex clinical or authorization denials to specialized owners, and closes root-cause gaps across departments.',
    learningObjectives: [
      'Outline the three-way match connecting hospital remittances, posted ledger entries, and actual bank deposits.',
      'Differentiate recurring facility denial categories (status/medical necessity, authorization, late notice, technical/claim setup, and contract variance).',
      'Explain why collaborative cross-department governance lowers institutional denials more sustainably than isolated appeal queues.',
    ],
    whatYouShouldStudyFirst: 'Review Split Billing, Professional-Facility Coordination and Claim Integrity (ule-150).',
    whatComesNext: 'Continue to Telehealth Billing Fundamentals and Policy-Sensitive Rules (ule-152).',
    prerequisites: ['ule-150'],
    previousLessonId: 'ule-150',
    nextLessonId: 'ule-152',
    explanations: {
      simple: {
        heading: 'Checking That Every Hospital Payment Matches What Was Expected',
        body: 'After sending big hospital bills, teams match every payer payment notice to real cash arriving in the bank, check whether the amount agrees with the hospital’s contract, and send any denied bills to the right specialist team to investigate fairly.',
        analogy: 'Like matching a restaurant’s catering invoice, the client’s payment email, and the actual bank deposit—then following up politely on any missing item.',
      },
      beginner: {
        heading: 'Core Pillars of Facility Reconciliation',
        body: 'Because institutional claims often carry larger dollar values and bundled payment rules, hospitals check three things systematically: (1) cash-to-remittance tie-out, (2) expected-versus-paid contract verification, and (3) credit-balance review so overpayments are investigated and refunded properly.',
        keyPoints: [
          'Never auto-write off unexplained short payments on bundled hospital claims without contract review.',
          'Route credit balances promptly under applicable compliance rules—never leave overpayments unaddressed.',
        ],
      },
      intermediate: {
        heading: 'Triage of Complex Facility Denials',
        body: 'Institutional denials split across distinct expertise lanes: Access/Registration (eligibility, notice, authorization), Utilization Management/Clinicians (medical necessity, inpatient vs. observation status), HIM/CDI (coding/documentation support), and IT/CDM (mapping, revenue categories, duplicate edits).',
        keyPoints: [
          'Track denial root causes separately for PB and HB so interventions fix real departmental bottlenecks.',
          'Verify payer appeal timelines and documentation instructions directly inside active payer portals/contracts.',
        ],
      },
      professional: {
        heading: 'Governance Rhythm & Leadership Reporting',
        body: 'High-performing hospital RCM leaders hold structured monthly denial and reconciliation reviews connecting Finance, Contracting, Access, UM, HIM/CDI, and IT—turning repeat claim variances into permanent upstream SOP, template, or interface fixes.',
        operationalFocus: [
          'Separate "unworked backlog" from "true policy denial" inside aged AR reporting.',
          'Maintain strict audit trails documenting every contractual adjustment, write-off approval, and appeal packet.',
        ],
      },
      expert: {
        heading: 'Financial Stewardship & Compliance Resilience',
        body: 'Strong institutional governance protects operating margin lawfully so hospitals can sustain patient care, equipment, and staffing. Transparent variance analysis supports fair payer contract renewals without ever crossing into aggressive or unsupported billing.',
        strategicConsiderations: [
          'Never invent appeal deadlines, CARC/RARC codes, or benchmark denial targets.',
          'Pair US-focused institutional analytics with local financing rules when advising international hospitals.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-151-1',
        title: 'Facility Denial Ownership & Reconciliation',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-151-denials' },
          { type: 'glossary-ref', termIds: ['term-facility-reconciliation', 'term-payment-reconciliation', 'term-institutional-billing', 'term-claim-coordination'] },
        ],
      },
      {
        id: 'sec-151-2',
        title: 'Bridging Into Telehealth & Ancillary Services',
        blocks: [
          {
            type: 'key-takeaways',
            items: [
              'Cash-to-remittance tie-outs, contract-variance checks, and credit-balance governance protect institutional integrity.',
              'Route denials by root-cause expertise (Access, UM, HIM/CDI, IT/CDM) rather than relying solely on generic appeal scripts.',
              'Next, Domain md-34 explores telehealth, laboratory, radiology, surgery, therapy, and ancillary workflows.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-151-denials',
        caption: 'Facility Denial Lanes & Primary Owners (Conceptual)',
        headers: ['Denial Theme', 'Primary Owner', 'Root-Cause Fix'],
        rows: [
          ['Eligibility / Missing Notice', 'Patient Access / UM', 'Real-time checks & admission-notice alerts'],
          ['Medical Necessity / Status', 'Utilization Mgmt / Clinicians', 'Evidence-based clinical review & appeal support'],
          ['Documentation / Coding', 'HIM / CDI', 'Neutral clinician query & coding QA'],
          ['Technical / CDM / Duplicate', 'IT / Revenue Integrity', 'Master-table, interface & edit updates'],
          ['Contract / Underpayment', 'Managed Care / Finance', 'Contract-model check & payer escalation'],
        ],
        footnote: 'Conceptual ownership mapping only; zero invented CARC/RARC numbers or payer filing deadlines.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-facility-reconciliation', 'term-payment-reconciliation', 'term-institutional-billing', 'term-claim-coordination'],
    terminologyHighlights: [
      { abbr: 'Recon', term: 'Facility Reconciliation', glossaryId: 'term-facility-reconciliation', note: 'Tying hospital remittances, deposits, contracts & credit balances.' },
    ],
    relatedLessons: ['ule-147', 'ule-150', 'ule-152'],
    assessmentReferences: ['asmt-14-specialty-facility-ancillary'],
    flashcards: [
      { id: 'fc-151-1', front: 'What three items align in basic hospital cash reconciliation?', back: 'Electronic remittance advice, posted patient/insurance ledger entries, and actual bank deposits.', category: 'Reconciliation' },
      { id: 'fc-151-2', front: 'Why review credit balances promptly on hospital accounts?', back: 'Overpayments require verification and compliant refunding/adjustment under applicable rules.', category: 'Compliance' },
      { id: 'fc-151-3', front: 'Who should lead a medical-necessity or inpatient-status denial investigation?', back: 'Utilization Management and authorized clinicians—supported by documented evidence, not guesswork.', category: 'Denials' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-151-1',
        prompt: 'A hospital posts $48,000 in electronic remittances while the bank deposit shows $45,200. What must happen before closing the daily reconciliation batch?',
        options: [
          'Investigate and explain the $2,800 variance completely (e.g., pending EFT trace, payer recoupment/takeback, or posting error) and maintain an audit trail',
          'Force the numbers to match by writing off $2,800 silently',
          'Delete the remittance file and start over next month',
          'Ignore variances under $10,000 permanently',
        ],
        correctIndex: 0,
        explanation: 'Every cash-to-remittance variance must be traced and documented transparently rather than forced or ignored.',
        difficulty: 'Intermediate',
      },
    ],
    downloadableResources: [],
    citations: [CIT_CMS_PPS, CIT_ACADEMY_MD33],
    jurisdiction: 'United States (Primary Context; Global Variation Noted)',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'Conceptual education only; zero invented payer deadlines, CARC/RARC codes, or reimbursement benchmarks.',
    governance: GOV_BATCH10_MD33,
  },
];
