import type { UniversalLessonRecord } from '../../types/lessonEngine';

const GOV_BATCH2 = {
  author: 'Global RCM Academy Curriculum Team',
  reviewer: 'Pending Technical Review',
  contentStatus: 'published' as const,
  version: '1.0',
  lastVerified: '2026-12-23',
  nextReview: '2027-06-23',
  changeNote: 'Authored in Curriculum Batch 2 (Prompt 12).',
  reviewChecklistComplete: true,
};

/**
 * Curriculum Batch 2 — Domains md-02 (Medical Terminology) & md-03 (Anatomy & Physiology)
 * Lessons ule-013 through ule-018. Global educational foundations.
 */
export const LESSONS_BATCH2_TERM_AND_ANATOMY: UniversalLessonRecord[] = [
  // =========================================================================
  // DOMAIN md-02: MEDICAL TERMINOLOGY (ule-013..ule-015)
  // =========================================================================
  {
    lessonId: 'ule-013',
    slug: 'introduction-to-medical-terminology',
    title: 'Introduction to Medical Terminology',
    summary:
      'Explains why healthcare relies on structured medical language and teaches how prefixes, word roots, combining vowels, and suffixes join together to form clear clinical and billing terms.',
    lessonType: 'terminology',
    taxonomy: {
      domainId: 'md-02',
      domainSlug: 'medical-terminology-and-language',
      domainTitle: 'Medical Terminology, Abbreviations and Healthcare Language',
      departmentGroup: 'Foundations & Clinical Context',
      categoryId: 'cat-02-a',
      conceptIds: [],
    },
    difficulty: 'Absolute Beginner',
    estimatedDurationMinutes: 18,
    oneLineDefinition:
      'Medical terminology is a standardized language built from predictable Greek- and Latin-derived word parts—prefixes, roots, combining vowels, and suffixes—so healthcare teams can describe body structures, conditions, and procedures accurately.',
    learningObjectives: [
      'Explain why standardized medical terminology matters across care delivery, coding, and billing.',
      'Identify the four core building blocks of medical words: prefix, root, combining vowel, and suffix.',
      'Use a reliable step-by-step method to break down unfamiliar medical terms safely.',
    ],
    whatYouShouldStudyFirst: 'Review Medical Billing vs Medical Coding (ule-003) to understand where clinical language meets administrative workflows.',
    whatComesNext: 'Continue to Common Medical Prefixes, Roots and Suffixes (ule-014) for practical word-building exercises.',
    prerequisites: ['ule-001'],
    previousLessonId: 'ule-012',
    nextLessonId: 'ule-014',
    explanations: {
      simple: {
        heading: 'Medical Words Work Like Building Blocks',
        body: 'Long medical words look intimidating only until you snap them apart like LEGO bricks. Most medical terms simply combine a front tag (prefix), a main body-part block (root), a smooth connector letter (usually "o"), and an ending block (suffix).',
        analogy: 'Think of "cardiology": "cardi" = heart, "o" = glue, "logy" = study of. Once you know three tiny pieces, you understand the entire word.',
      },
      beginner: {
        heading: 'Why Healthcare Needs One Shared Vocabulary',
        body: 'Everyday words vary between regions and speakers, whereas standardized medical terms carry exact meanings across hospitals, laboratories, coders, and payers.',
        keyPoints: [
          'Prefix: added at the start to modify direction, speed, amount, or absence (optional).',
          'Word Root: core element identifying the body part or system (every term has at least one).',
          'Combining Vowel: usually "o", making word combinations easier to pronounce.',
          'Suffix: ending describing a condition, diagnostic test, specialty, or procedure.',
        ],
      },
      intermediate: {
        heading: 'Reading Medical Terms Backwards First',
        body: 'When interpreting an unfamiliar term, experienced staff usually read the suffix first (what is happening), then the prefix (how/where/how much), and finally the root word (which structure is involved).',
        keyPoints: [
          'Start with the suffix to distinguish a condition ("-itis") from a procedure ("-ectomy").',
          'Keep the combining vowel before consonant suffixes ("gastr-o-scopy") and between two roots ("gastr-o-enter-itis").',
          'Drop the combining vowel before vowel-starting suffixes ("gastr-itis").',
        ],
      },
      professional: {
        heading: 'Documentation Precision & Administrative Boundaries',
        body: 'Accurate terminology recognition improves chart navigation, pre-authorization intake, and quality checks—yet billers never substitute their own interpretation for documented clinician findings.',
        operationalFocus: [
          'Verify unfamiliar spellings inside approved clinical dictionaries rather than guessing.',
          'Escalate unclear or misspelled terms in encounter notes to coding or clinical staff.',
        ],
      },
      expert: {
        heading: 'Cross-Team Data Quality & Terminology Governance',
        body: 'Global RCM leaders pair structured medical terminology training with QA sampling because subtle root/suffix errors (e.g., confusing "-otomy" incision with "-ectomy" removal) distort reporting, authorization requests, and revenue integrity.',
        strategicConsiderations: [
          'Train patient-access and AR teams on high-frequency specialty terms relevant to their clinic mix.',
          'Maintain strict separation between terminology literacy and clinical coding authority.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-13-blocks',
        title: 'The Four Medical Word Parts',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule013-parts' },
          {
            type: 'numbered-workflow',
            title: 'How to Decode Any Unfamiliar Medical Term',
            steps: [
              { stepNumber: '1', title: 'Identify the Suffix', owner: 'Learner / Reviewer', description: 'Look at the end first to see if the word describes a condition, test, specialty, or procedure.' },
              { stepNumber: '2', title: 'Spot Any Prefix', owner: 'Learner / Reviewer', description: 'Check the beginning for clues about location, size, quantity, or time.' },
              { stepNumber: '3', title: 'Locate the Root(s)', owner: 'Learner / Reviewer', description: 'Find the core body part or tissue anchor(s), noting any linking vowel ("o").' },
              { stepNumber: '4', title: 'Verify in Context', owner: 'Learner / Reviewer', description: 'Confirm meaning inside the surrounding record rather than guessing in isolation.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-prefix', 'term-root-word', 'term-suffix', 'term-combining-vowel', 'term-medical-coding'] },
          {
            type: 'common-mistakes',
            items: [
              { mistake: 'Trying to memorize thousands of medical terms one by one.', reality: 'Learning ~100 recurring roots, prefixes, and suffixes unlocks thousands of combinations logically.' },
              { mistake: 'Guessing a term’s meaning based on similar sound alone.', reality: 'Look-alike terms (e.g., "ilium" hip bone vs. "ileum" small intestine) have completely different meanings.' },
            ],
          },
          {
            type: 'key-takeaways',
            items: [
              'Every medical term relies on at least one root word, often paired with a prefix, combining vowel, and suffix.',
              'Suffix-first reading makes unfamiliar words dramatically easier to interpret.',
              'Terminology literacy supports RCM accuracy but never replaces documented clinician intent.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule013-parts',
        caption: 'Core Medical Word Elements (Original Educational Examples)',
        headers: ['Element', 'Position', 'Purpose', 'Original Example'],
        rows: [
          ['Prefix', 'Beginning (optional)', 'Modifies direction, quantity, time, or negation', '"brady-" (slow) + cardia = slow heart rate'],
          ['Word Root', 'Core (required)', 'Identifies main organ, tissue, or concept', '"derm" (skin) in dermatology'],
          ['Combining Vowel', 'Connector (usually "o")', 'Eases pronunciation between parts', '"neur/o" + "logy" → neurology'],
          ['Suffix', 'Ending (usually present)', 'Indicates condition, test, specialty, or action', '"-itis" (inflammation) in arthritis'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-prefix', 'term-root-word', 'term-suffix', 'term-combining-vowel', 'term-medical-coding'],
    terminologyHighlights: [
      { abbr: 'Combining Form', term: 'Root + Combining Vowel', note: 'Written with a slash, e.g., "cardi/o" (heart).' },
    ],
    relatedLessons: ['ule-014', 'ule-015', 'ule-003'],
    assessmentReferences: ['asmt-06-terminology-anatomy-access'],
    flashcards: [
      { id: 'fc-13-1', front: 'Which word element is present in every medical term?', back: 'At least one word root.', category: 'Terminology' },
      { id: 'fc-13-2', front: 'When do you typically drop the combining vowel "o"?', back: 'Before a suffix that begins with a vowel (e.g., gastr/o + -itis → gastritis).', category: 'Terminology' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-13-1',
        prompt: 'In the term "gastroscopy" (visual examination of the stomach), what is the function of the letter "o"?',
        options: ['Prefix meaning above', 'Combining vowel linking the root and consonant-starting suffix', 'Suffix indicating inflammation', 'Abbreviation for outpatient'],
        correctIndex: 1,
        explanation: 'The combining vowel "o" connects "gastr" (stomach) and "-scopy" (visual examination) smoothly.',
        difficulty: 'Absolute Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule013-1',
        title: 'Global RCM Academy Original Medical Terminology Synthesis',
        publisher: 'Global RCM Academy',
        classification: 'educational-interpretation',
        jurisdiction: 'Global',
        notes: 'Original educational overview; pending subject-matter review.',
      },
    ],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    unverifiedSampleNotice: 'General educational foundation applicable globally; not a substitute for certified coding instruction.',
    governance: GOV_BATCH2,
  },
  {
    lessonId: 'ule-014',
    slug: 'common-medical-prefixes-roots-suffixes',
    title: 'Common Medical Prefixes, Roots and Suffixes',
    summary:
      'Reference lesson covering high-frequency directional prefixes, anatomical roots, diagnostic and procedural suffixes, pluralization patterns, and practical word-breakdown exercises.',
    lessonType: 'terminology',
    taxonomy: {
      domainId: 'md-02',
      domainSlug: 'medical-terminology-and-language',
      domainTitle: 'Medical Terminology, Abbreviations and Healthcare Language',
      departmentGroup: 'Foundations & Clinical Context',
      categoryId: 'cat-02-a',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 22,
    oneLineDefinition:
      'Mastering recurring directional prefixes, organ roots, diagnostic/procedural suffixes, and classical singular-plural endings lets learners decode medical records systematically.',
    learningObjectives: [
      'Recognize common directional, positional, and quantity prefixes.',
      'Differentiate key diagnostic suffixes from surgical/procedural suffixes.',
      'Convert common classical singular medical nouns to their plural forms accurately.',
    ],
    whatYouShouldStudyFirst: 'Complete Introduction to Medical Terminology (ule-013).',
    whatComesNext: 'Proceed to Medical Abbreviations, Documentation and Terminology Accuracy (ule-015).',
    prerequisites: ['ule-013'],
    previousLessonId: 'ule-013',
    nextLessonId: 'ule-015',
    explanations: {
      simple: {
        heading: 'Changing One Word Part Changes the Whole Meaning',
        body: 'Just like changing "pre-" to "post-" flips "before" to "after", swapping one medical prefix or suffix can flip "too low" into "too high", or "looking inside" into "removing".',
        analogy: 'Compare "hyper-" (over, like hyperactive) with "hypo-" (under/low). One vowel changes the meaning completely.',
      },
      beginner: {
        heading: 'High-Frequency Building Blocks',
        body: 'Focus first on opposites and common organ roots that appear across everyday clinic notes and lab orders.',
        keyPoints: [
          'Quantity/Degree: hyper- (excessive/above), hypo- (below/deficient), poly- (many), brady- (slow), tachy- (fast).',
          'Position/Direction: sub- (under), peri- (around), inter- (between), intra- (within), trans- (across).',
          'Diagnostic vs. Procedural Suffixes: -scopy (visual exam), -graphy (imaging/recording), -otomy (incision), -ectomy (removal).',
        ],
      },
      intermediate: {
        heading: 'Singular vs. Plural Terminology Patterns',
        body: 'Many medical nouns retain Greek or Latin plural rules rather than simply adding "-s", which matters when reading imaging or multi-site notes.',
        keyPoints: [
          '-a → -ae (vertebra → vertebrae).',
          '-is → -es (diagnosis → diagnoses).',
          '-um → -a (bacterium → bacteria).',
          '-us → -i (bronchus → bronchi).',
          '-ix / -ex → -ices (appendix → appendices; cortex → cortices).',
        ],
      },
      professional: {
        heading: 'Why One Suffix Matters in Billing & Authorization',
        body: 'Operational teams encounter suffix distinctions constantly—for instance, "arthroscopy" (joint visual exam) versus "arthroplasty" (joint reconstruction) carry very different resource levels and pre-service review requirements.',
        operationalFocus: [
          'Double-check exact singular vs. plural wording when checking multi-site documentation.',
          'Never alter spelling on a referral or order without verifying the original signed document.',
        ],
      },
      expert: {
        heading: 'Quality Assurance & High-Risk Word Pairs',
        body: 'Look-alike roots and sound-alike prefixes drive avoidable clerical errors across order entry, intake notes, and coding handoffs.',
        strategicConsiderations: [
          'Build specialty quick-reference cards highlighting commonly confused pairs (e.g., perineal vs. peritoneal).',
          'Audit intake notes periodically for homonym or suffix transcription drift.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-14-ref',
        title: 'Reference Tables & Word-Decomposition Practice',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule014-prefixes' },
          { type: 'comparison-table', tableId: 'tbl-ule014-roots-suffixes' },
          { type: 'worked-example', exampleId: 'ex-ule014-decomp' },
          { type: 'glossary-ref', termIds: ['term-prefix', 'term-root-word', 'term-suffix', 'term-combining-vowel'] },
          {
            type: 'key-takeaways',
            items: [
              'Directional and degree prefixes often work in opposite pairs (hyper/hypo, brady/tachy, sub/supra).',
              'Procedural suffixes (-ectomy, -otomy, -ostomy, -plasty) each describe a distinct action.',
              'Classical plural endings (-ae, -es, -i, -a, -ices) signal whether one or multiple structures are documented.',
            ],
          },
        ],
      },
    ],
    examples: [
      {
        id: 'ex-ule014-decomp',
        title: 'Step-by-Step Decomposition Practice (Original Examples)',
        scenarioLabel: 'Educational Word-Building Drill',
        context: 'Break down three unfamiliar clinical terms into prefix, root/combining form, and suffix.',
        steps: [
          { label: 'Pericarditis', detail: 'peri- (around) + card (heart) + -itis (inflammation) = inflammation around the heart.' },
          { label: 'Subcutaneous', detail: 'sub- (under) + cutane (skin) + -ous (pertaining to) = pertaining to beneath the skin.' },
          { label: 'Arthroplasty', detail: 'arthr/o (joint) + -plasty (surgical repair/reconstruction) = surgical repair of a joint.' },
        ],
        outcome: 'All three terms become understandable by recognizing recurring prefixes, roots, and suffixes.',
        educationalNote: 'Original instructional drill; not drawn from any proprietary exam prep bank.',
      },
    ],
    tables: [
      {
        id: 'tbl-ule014-prefixes',
        caption: 'Common Directional, Positional & Quantity Prefixes',
        headers: ['Prefix', 'General Meaning', 'Paired Opposite', 'Example Term'],
        rows: [
          ['hyper-', 'Above / excessive', 'hypo- (below / deficient)', 'hypertension vs. hypotension'],
          ['tachy-', 'Fast / rapid', 'brady- (slow)', 'tachycardia vs. bradycardia'],
          ['sub-', 'Under / beneath', 'supra- (above)', 'subcutaneous vs. suprapubic'],
          ['endo- / intra-', 'Within / inside', 'exo- / extra- (outside)', 'intravenous vs. extracellular'],
          ['peri-', 'Around / surrounding', '—', 'pericardium'],
          ['a- / an-', 'Without / absence', '—', 'apnea (without breathing)'],
        ],
      },
      {
        id: 'tbl-ule014-roots-suffixes',
        caption: 'Selected Anatomical Roots & Procedural/Diagnostic Suffixes',
        headers: ['Element', 'Category', 'Meaning', 'Example'],
        rows: [
          ['cardi/o', 'Root', 'Heart', 'cardiology'],
          ['pulmon/o, pneum/o', 'Root', 'Lung / air', 'pulmonary'],
          ['neur/o', 'Root', 'Nerve / nervous system', 'neuropathy'],
          ['nephr/o, ren/o', 'Root', 'Kidney', 'nephritis'],
          ['arthr/o', 'Root', 'Joint', 'arthritis'],
          ['-scopy', 'Diagnostic Suffix', 'Visual examination', 'endoscopy'],
          ['-ectomy', 'Procedural Suffix', 'Surgical removal', 'appendectomy'],
          ['-otomy', 'Procedural Suffix', 'Surgical incision / cutting into', 'tracheotomy'],
          ['-ostomy', 'Procedural Suffix', 'Creating a surgical opening', 'colostomy'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-prefix', 'term-root-word', 'term-suffix', 'term-combining-vowel'],
    terminologyHighlights: [
      { abbr: '-ectomy vs -otomy', term: 'Removal vs Incision', note: 'Never confuse removing an organ (-ectomy) with cutting into it (-otomy).' },
    ],
    relatedLessons: ['ule-013', 'ule-015', 'ule-018'],
    assessmentReferences: ['asmt-06-terminology-anatomy-access'],
    flashcards: [
      { id: 'fc-14-1', front: 'What is the difference between "-ectomy" and "-otomy"?', back: '"-ectomy" means surgical removal; "-otomy" means making a surgical incision into a structure.', category: 'Suffixes' },
      { id: 'fc-14-2', front: 'What is the plural form of "diagnosis"?', back: '"Diagnoses" (-is changes to -es).', category: 'Plurals' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-14-1',
        prompt: 'Which prefix means "slow"?',
        options: ['tachy-', 'brady-', 'hyper-', 'peri-'],
        correctIndex: 1,
        explanation: '"brady-" means slow (as in bradycardia); "tachy-" means fast.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule014-1',
        title: 'Global RCM Academy Original Word-Building Reference',
        publisher: 'Global RCM Academy',
        classification: 'educational-interpretation',
        jurisdiction: 'Global',
        notes: 'Original educational material; pending review.',
      },
    ],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH2,
  },
  {
    lessonId: 'ule-015',
    slug: 'medical-abbreviations-documentation-accuracy',
    title: 'Medical Abbreviations, Documentation and Terminology Accuracy',
    summary:
      'Explains everyday healthcare abbreviations, highlights context-dependent and error-prone shortcuts, separates clinical documentation from billing terminology, and teaches safe escalation rules.',
    lessonType: 'terminology',
    taxonomy: {
      domainId: 'md-02',
      domainSlug: 'medical-terminology-and-language',
      domainTitle: 'Medical Terminology, Abbreviations and Healthcare Language',
      departmentGroup: 'Foundations & Clinical Context',
      categoryId: 'cat-02-b',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 17,
    oneLineDefinition:
      'Medical abbreviations save time only when unambiguous and organization-approved; billers must never guess undocumented clinical meaning and must escalate unclear entries for clarification.',
    learningObjectives: [
      'Recognize common healthcare abbreviations and explain why context changes their meaning.',
      'Explain patient-safety and billing risks of ambiguous or unapproved abbreviations.',
      'Apply the rule: do not independently interpret undocumented clinical information—escalate instead.',
    ],
    whatYouShouldStudyFirst: 'Review Common Medical Prefixes, Roots and Suffixes (ule-014).',
    whatComesNext: 'Start Domain 03 with Introduction to Human Anatomy and Physiology (ule-016).',
    prerequisites: ['ule-013'],
    previousLessonId: 'ule-014',
    nextLessonId: 'ule-016',
    explanations: {
      simple: {
        heading: 'Short Letters Can Mean Two Totally Different Things',
        body: 'In text messages, "LOL" once confused people—in healthcare, "MS" or "PT" can mean completely different conditions or roles depending on the clinic note. Guessing wrong can harm a patient or create a billing error.',
      },
      beginner: {
        heading: 'General Abbreviations vs. Organization Policy',
        body: 'Hospitals and clinics publish their own approved and "do-not-use" abbreviation lists. Always follow the specific facility’s policy rather than informal lists online.',
        keyPoints: [
          'Always verify abbreviations in context (e.g., "PT" can mean physical therapy, patient, or prothrombin time).',
          'Clinical documentation records the provider’s medical facts; billing terminology organizes administrative/claim data.',
          'When anything is unclear or contradictory, pause and escalate—never guess.',
        ],
      },
      intermediate: {
        heading: 'Why Ambiguous Abbreviations Cause Errors',
        body: 'Unclear shorthand creates incorrect authorization requests, wrong site/laterality confusion, coding delays, and payer medical-necessity denials during documentation audits.',
        keyPoints: [
          'Trailing zeros (e.g., "5.0") or missing leading zeros (".5") create serious misreading risks.',
          'Outdated shorthand like "U" for unit can easily be misread as "0".',
          'Each organization sets local rules governing allowable abbreviations.',
        ],
      },
      professional: {
        heading: 'Scope of Practice: Querying vs. Assuming',
        body: 'Medical billers and non-clinical staff are strictly prohibited from inferring diagnoses, altering signed clinical notes, or filling in missing clinical intent. Formal clarification requests (provider queries handled per policy by qualified staff) preserve compliance.',
        operationalFocus: [
          'Document neutral, factual escalation notes referencing the exact ambiguous text.',
          'Never edit a provider’s signed documentation to "make a claim pass."',
        ],
      },
      expert: {
        heading: 'Documentation Integrity & Audit Defensibility',
        body: 'Health systems enforce standardized abbreviation dictionaries inside EHR templates, reducing query volume while protecting clinical safety and audit readiness across multi-region teams.',
        strategicConsiderations: [
          'Align outsourced RCM onboarding to each client organization’s approved abbreviation list.',
          'Measure recurring ambiguous shorthand patterns to feed back into clinical documentation improvement (CDI).',
        ],
      },
    },
    sections: [
      {
        id: 'sec-15-abbr',
        title: 'Context-Dependent Abbreviations & Escalation Protocol',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule015-abbr' },
          {
            type: 'warning-compliance',
            title: 'Educational vs. Policy Rule',
            body: 'Examples below are general educational illustrations only. Always follow your healthcare organization’s official approved and prohibited abbreviation lists—and never infer undocumented clinical information.',
            jurisdictionNote: 'Global safety principle',
          },
          {
            type: 'common-mistakes',
            items: [
              { mistake: 'Assuming an abbreviation always means the same thing across departments.', reality: '"CA" can refer to cancer or cardiac arrest; "PT" can mean physical therapy, patient, or a lab test.' },
              { mistake: 'Trying to "help" by quietly translating vague notes into a specific diagnosis.', reality: 'Only qualified clinicians document diagnoses; billers escalate unclear documentation through formal channels.' },
            ],
          },
          { type: 'glossary-ref', termIds: ['term-medical-billing', 'term-medical-coding', 'term-medical-necessity'] },
          {
            type: 'key-takeaways',
            items: [
              'Context determines abbreviation meaning—ambiguous shorthand must never be guessed.',
              'Clinical documentation and billing terminology serve distinct, complementary roles.',
              'Follow organization-specific abbreviation policies and escalate unclear entries promptly.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule015-abbr',
        caption: 'Examples of Context-Dependent Medical Abbreviations (General Educational Guide)',
        headers: ['Abbreviation', 'Possible Meaning A', 'Possible Meaning B / C', 'Safe Administrative Action'],
        rows: [
          ['PT', 'Patient', 'Physical Therapy', 'Read surrounding sentence; verify order type'],
          ['MS', 'Multiple Sclerosis', 'Morphine Sulfate / Mitral Stenosis', 'Escalate if unclear—never assume'],
          ['BP', 'Blood Pressure', '— (standard in vitals context)', 'Confirm numeric format & units'],
          ['Dx / Px', 'Diagnosis / Procedure', '— (administrative shorthand)', 'Use full words in formal external messages'],
          ['PRN', 'As needed (Latin)', '— (medication/care frequency)', 'Verify exact documented instructions'],
        ],
        footnote: 'Do not substitute this table for an employer’s official approved abbreviation list.',
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-medical-billing', 'term-medical-coding', 'term-medical-necessity'],
    terminologyHighlights: [
      { abbr: 'CDI', term: 'Clinical Documentation Improvement', note: 'Structured program improving clarity and completeness of medical records.' },
      { abbr: 'Hx / Sx', term: 'History / Symptoms', note: 'Common note shorthand; verify exact wording inside the chart.' },
    ],
    relatedLessons: ['ule-013', 'ule-014', 'ule-003'],
    assessmentReferences: ['asmt-06-terminology-anatomy-access'],
    flashcards: [
      { id: 'fc-15-1', front: 'What should a medical biller do when an abbreviation in a clinical note is ambiguous?', back: 'Stop and escalate for formal clarification—never guess or invent undocumented clinical meaning.', category: 'Documentation Safety' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-15-1',
        prompt: 'Why is the abbreviation "PT" considered context-dependent?',
        options: ['It is only used in hospitals', 'It can mean patient, physical therapy, or prothrombin time depending on context', 'It is a billing form number', 'It is banned globally'],
        correctIndex: 1,
        explanation: 'Without reading the context or verifying the chart, "PT" can refer to multiple distinct concepts.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule015-1',
        title: 'Global RCM Academy Documentation Accuracy Synthesis',
        publisher: 'Global RCM Academy',
        classification: 'educational-interpretation',
        jurisdiction: 'Global',
        notes: 'Educational overview; always verify facility-specific abbreviation policies.',
      },
    ],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH2,
  },

  // =========================================================================
  // DOMAIN md-03: ANATOMY & PHYSIOLOGY (ule-016..ule-018)
  // =========================================================================
  {
    lessonId: 'ule-016',
    slug: 'introduction-to-human-anatomy-physiology',
    title: 'Introduction to Human Anatomy and Physiology',
    summary:
      'Distinguishes anatomy (structure) from physiology (function), illustrates the hierarchy from cells to organ systems, and explains why foundational body-level literacy matters in RCM.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-03',
      domainSlug: 'anatomy-physiology-body-systems',
      domainTitle: 'Anatomy, Physiology and Human Body Systems',
      departmentGroup: 'Foundations & Clinical Context',
      categoryId: 'cat-03-a',
      conceptIds: [],
    },
    difficulty: 'Absolute Beginner',
    estimatedDurationMinutes: 15,
    oneLineDefinition:
      'Anatomy describes the physical structure and location of body parts, while physiology describes how cells, tissues, organs, and organ systems function together to sustain life.',
    learningObjectives: [
      'Contrast anatomy (structure) with physiology (function) clearly.',
      'Order the levels of biological organization from cells through the complete organism.',
      'Explain why basic anatomy and physiology literacy helps billing, coding, and authorization teams.',
    ],
    whatYouShouldStudyFirst: 'Review Introduction to Medical Terminology (ule-013) so body-part roots feel familiar.',
    whatComesNext: 'Continue to Anatomical Directions, Positions and Body Regions (ule-017).',
    prerequisites: ['ule-013'],
    previousLessonId: 'ule-015',
    nextLessonId: 'ule-017',
    explanations: {
      simple: {
        heading: 'The Blueprint vs. How the Machine Runs',
        body: 'Imagine looking at a bicycle: naming the frame, wheels, and gears is like anatomy (structure). Explaining how pedaling turns the chain and moves the bike forward is like physiology (function).',
      },
      beginner: {
        heading: 'From Tiny Cells to Full Body Systems',
        body: 'The human body organizes itself in simple layered levels—each layer building on the one before it.',
        keyPoints: [
          'Cells: smallest living functional units.',
          'Tissues: groups of similar cells performing a shared task.',
          'Organs: distinct structures combining tissues (e.g., heart, lung, stomach).',
          'Organ Systems: coordinated organs working together (e.g., cardiovascular or respiratory system).',
        ],
      },
      intermediate: {
        heading: 'Homeostasis & Multi-System Interaction',
        body: 'Systems rarely act in isolation. For example, oxygen travels via the respiratory system into the bloodstream and is pumped by the cardiovascular system—explaining why complex encounters often reference multiple systems simultaneously.',
        keyPoints: [
          'Anatomical clarity explains "where" an issue or procedure occurs.',
          'Physiological findings explain "how" function is affected (supporting documented medical necessity).',
        ],
      },
      professional: {
        heading: 'Why RCM Staff Benefit from Body-Level Literacy',
        body: 'Recognizing whether an order relates to an organ, tissue test, or multi-system evaluation helps administrative staff route referrals, check prior-authorization requirements accurately, and spot obvious mismatch errors.',
        operationalFocus: [
          'Use anatomical knowledge to recognize workflow mismatches (e.g., cardiology referral routed to wrong specialty).',
          'Never make diagnostic or treatment judgments based on educational anatomy knowledge.',
        ],
      },
      expert: {
        heading: 'Building Scalable Clinical Literacy Across Non-Clinical Teams',
        body: 'High-performing RCM organizations provide foundational anatomy literacy—paired with clear scope boundaries—so coding, CDI, and prior-auth specialists collaborate smoothly with clinicians.',
        strategicConsiderations: [
          'Keep training focused on terminology recognition and documentation comprehension rather than clinical decision-making.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-16-levels',
        title: 'Levels of Human Body Organization',
        blocks: [
          { type: 'diagram', diagramId: 'diag-ule016-levels' },
          { type: 'glossary-ref', termIds: ['term-anatomy', 'term-physiology', 'term-cardiovascular-system', 'term-respiratory-system'] },
          {
            type: 'warning-compliance',
            title: 'Educational Scope Reminder',
            body: 'Anatomy and physiology lessons in Global RCM Academy provide non-clinical literacy for administrative and coding awareness—never medical diagnosis, triage, or treatment training.',
            jurisdictionNote: 'Global educational scope',
          },
          {
            type: 'key-takeaways',
            items: [
              'Anatomy = structure; Physiology = function.',
              'Body organization progresses: Cells → Tissues → Organs → Organ Systems → Organism.',
              'Recognizing body structure and function terms improves communication across RCM teams.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [],
    diagrams: [
      {
        id: 'diag-ule016-levels',
        kind: 'body-organization-levels',
        title: 'Biological Levels of Organization',
        description: 'Visual hierarchy showing how individual cells combine into tissues, organs, and coordinated organ systems.',
        caption: 'Original educational diagram illustrating the four primary structural layers before the complete organism.',
        accessibleSummary: 'Four sequential boxes labeled Level 01 Cells, Level 02 Tissues, Level 03 Organs, and Level 04 Organ Systems connected left to right by arrows.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-anatomy', 'term-physiology', 'term-cardiovascular-system', 'term-respiratory-system'],
    terminologyHighlights: [
      { abbr: 'Homeostasis', term: 'Internal Balance', note: 'Physiological maintenance of stable internal conditions.' },
    ],
    relatedLessons: ['ule-017', 'ule-018'],
    assessmentReferences: ['asmt-06-terminology-anatomy-access'],
    flashcards: [
      { id: 'fc-16-1', front: 'How do anatomy and physiology differ?', back: 'Anatomy studies body structure and location; physiology studies how body parts function.', category: 'Anatomy Basics' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-16-1',
        prompt: 'What is the correct order from simplest to most complex level of human body organization?',
        options: ['Organs → Cells → Tissues → Organ Systems', 'Cells → Tissues → Organs → Organ Systems', 'Tissues → Organ Systems → Cells → Organs', 'Organ Systems → Organs → Tissues → Cells'],
        correctIndex: 1,
        explanation: 'Cells combine to form tissues, tissues form organs, and organs coordinate as organ systems.',
        difficulty: 'Absolute Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule016-1',
        title: 'Global RCM Academy Anatomy & Physiology Foundations',
        publisher: 'Global RCM Academy',
        classification: 'educational-interpretation',
        jurisdiction: 'Global',
        notes: 'Original foundational content; pending review.',
      },
    ],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH2,
  },
  {
    lessonId: 'ule-017',
    slug: 'anatomical-directions-positions-body-regions',
    title: 'Anatomical Directions, Positions and Body Regions',
    summary:
      'Teaches the standard anatomical position, opposite directional pairs (superior/inferior, anterior/posterior, medial/lateral, proximal/distal, superficial/deep), primary planes, and major body cavities with an accessible SVG diagram.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-03',
      domainSlug: 'anatomy-physiology-body-systems',
      domainTitle: 'Anatomy, Physiology and Human Body Systems',
      departmentGroup: 'Foundations & Clinical Context',
      categoryId: 'cat-03-a',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 20,
    oneLineDefinition:
      'Anatomical directions, planes, and body-region terms describe exact locations consistently relative to the standard anatomical position—preventing left/right or site-location confusion.',
    learningObjectives: [
      'Describe the standard anatomical position accurately.',
      'Contrast superior/inferior, anterior/posterior, medial/lateral, proximal/distal, and superficial/deep.',
      'Identify the sagittal, frontal (coronal), and transverse (axial) planes and major body cavities.',
    ],
    whatYouShouldStudyFirst: 'Complete Introduction to Human Anatomy and Physiology (ule-016).',
    whatComesNext: 'Proceed to Major Body Systems for Medical Billing and Coding Professionals (ule-018).',
    prerequisites: ['ule-016'],
    previousLessonId: 'ule-016',
    nextLessonId: 'ule-018',
    explanations: {
      simple: {
        heading: 'A Universal Compass for the Human Body',
        body: 'Maps use North, South, East, and West so everyone points the same way. Healthcare uses its own body compass starting from one fixed pose—standing straight, facing forward, palms forward.',
      },
      beginner: {
        heading: 'Directional Terms Come in Opposite Pairs',
        body: 'Learning directional pairs together makes them easy to remember and apply when reading imaging or clinic notes.',
        keyPoints: [
          'Superior (upper/toward head) vs. Inferior (lower/toward feet).',
          'Anterior / Ventral (front) vs. Posterior / Dorsal (back).',
          'Medial (closer to midline) vs. Lateral (farther toward side).',
          'Proximal (closer to trunk/attachment) vs. Distal (farther down a limb).',
          'Superficial (near surface) vs. Deep (away from surface/internal).',
        ],
      },
      intermediate: {
        heading: 'Planes & Major Body Cavities',
        body: 'Diagnostic imaging and surgical notes frequently reference slices (planes) and protective spaces (cavities) housing vital organs.',
        keyPoints: [
          'Sagittal plane: left and right; Frontal (Coronal): front and back; Transverse (Axial): upper and lower.',
          'Dorsal cavities protect the nervous system: Cranial (brain) and Spinal/Vertebral (spinal cord).',
          'Ventral cavities house internal organs: Thoracic (heart/lungs), Abdominal, and Pelvic.',
        ],
      },
      professional: {
        heading: 'Location Precision & Laterality Safety',
        body: 'Always distinguish directional "lateral" (away from midline) from administrative "laterality" (left, right, bilateral). Inaccurate site or side reading drives avoidable coding queries and denials.',
        operationalFocus: [
          'Always interpret left and right from the PATIENT’s perspective, never the viewer’s.',
          'Check imaging order site wording carefully before routing prior authorizations.',
        ],
      },
      expert: {
        heading: 'Supporting Specificity in Documentation Review',
        body: 'Modern diagnostic classification systems demand exact anatomic specificity (proximal vs. distal segment, anterior vs. posterior surface, left vs. right side), underscoring why foundational directional mastery benefits mid-cycle teams.',
        strategicConsiderations: [
          'Use visual orientation references during onboarding to minimize left/right reversal errors.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-17-diagram',
        title: 'Anatomical Position, Directions & Planes',
        blocks: [
          { type: 'diagram', diagramId: 'diag-ule017-planes' },
          { type: 'comparison-table', tableId: 'tbl-ule017-directions' },
          { type: 'glossary-ref', termIds: ['term-anatomical-position', 'term-proximal', 'term-distal', 'term-medial', 'term-lateral'] },
          {
            type: 'key-takeaways',
            items: [
              'All directional terms reference the patient standing upright, facing forward, palms forward.',
              'Proximal/distal apply primarily to limbs; medial/lateral measure distance from the midline.',
              'Sagittal, frontal (coronal), and transverse (axial) planes guide diagnostic imaging orientation.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule017-directions',
        caption: 'Paired Anatomical Directional Terms (Relative to Anatomical Position)',
        headers: ['Term', 'Meaning', 'Opposite', 'Simple Example'],
        rows: [
          ['Superior', 'Above / toward the head', 'Inferior', 'Head is superior to the chest'],
          ['Anterior (Ventral)', 'Toward the front', 'Posterior (Dorsal)', 'Breastbone is anterior to the spine'],
          ['Medial', 'Closer to vertical midline', 'Lateral', 'Nose is medial to the ears'],
          ['Proximal', 'Closer to limb attachment/trunk', 'Distal', 'Elbow is proximal to the wrist'],
          ['Superficial', 'Closer to body surface', 'Deep', 'Skin is superficial to bone'],
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-ule017-planes',
        kind: 'anatomical-planes-directions',
        title: 'Anatomical Position, Directional Orientation & Primary Planes',
        description: 'Original reference illustration showing directional landmarks and the three primary anatomical planes.',
        caption: 'Accessible educational SVG diagram — directional terms always follow the patient’s own perspective in standard anatomical position.',
        accessibleSummary: 'Left side shows a front-facing human silhouette labeled superior, inferior, lateral, proximal, distal, midline, and transverse plane. Right side summarizes sagittal, frontal/coronal, and transverse/axial planes.',
      },
    ],
    formulas: [],
    glossaryReferences: ['term-anatomical-position', 'term-proximal', 'term-distal', 'term-medial', 'term-lateral'],
    terminologyHighlights: [
      { abbr: 'Anterior/Posterior', term: 'Front / Back', note: 'Also called ventral (front) and dorsal (back).' },
    ],
    relatedLessons: ['ule-016', 'ule-018'],
    assessmentReferences: ['asmt-06-terminology-anatomy-access'],
    flashcards: [
      { id: 'fc-17-1', front: 'Is the ankle proximal or distal to the knee?', back: 'Distal — it is farther away from the hip/trunk.', category: 'Directions' },
      { id: 'fc-17-2', front: 'Which plane divides the body into front (anterior) and back (posterior) portions?', back: 'The frontal (coronal) plane.', category: 'Planes' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-17-1',
        prompt: 'A clinician notes an abrasion on the "medial" side of the knee. Where is it located?',
        options: ['Toward the outer side away from the midline', 'Closer to the body’s vertical midline', 'Deep inside the joint capsule', 'On the back of the head'],
        correctIndex: 1,
        explanation: 'Medial means closer to the vertical midline of the body.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule017-1',
        title: 'Global RCM Academy Anatomical Orientation Reference',
        publisher: 'Global RCM Academy',
        classification: 'educational-interpretation',
        jurisdiction: 'Global',
        notes: 'Original educational diagram and text; pending review.',
      },
    ],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH2,
  },
  {
    lessonId: 'ule-018',
    slug: 'major-body-systems-billing-coding',
    title: 'Major Body Systems for Medical Billing and Coding Professionals',
    summary:
      'High-level guide to all 10 major organ systems—basic function, common medical word roots, and why recognizing each system helps non-clinical RCM staff read documentation accurately.',
    lessonType: 'concept',
    taxonomy: {
      domainId: 'md-03',
      domainSlug: 'anatomy-physiology-body-systems',
      domainTitle: 'Anatomy, Physiology and Human Body Systems',
      departmentGroup: 'Foundations & Clinical Context',
      categoryId: 'cat-03-b',
      conceptIds: [],
    },
    difficulty: 'Beginner',
    estimatedDurationMinutes: 24,
    oneLineDefinition:
      'Ten major human organ systems drive specialty grouping, terminology roots, and encounter documentation—understanding each system’s basic role equips RCM staff to navigate records safely without practicing medicine.',
    learningObjectives: [
      'Summarize the basic function of all 10 major body systems covered in this curriculum.',
      'Match common word roots and clinic specialties to each organ system.',
      'Respect the boundary between recognizing body-system terminology and clinical decision-making.',
    ],
    whatYouShouldStudyFirst: 'Review Anatomical Directions, Positions and Body Regions (ule-017).',
    whatComesNext: 'Continue to Patient Access with Patient Registration Workflow (ule-019).',
    prerequisites: ['ule-016', 'ule-017'],
    previousLessonId: 'ule-017',
    nextLessonId: 'ule-019',
    explanations: {
      simple: {
        heading: 'Ten Specialized Teams Inside One Body',
        body: 'Just like a hospital has different departments (heart care, breathing care, bone care), the human body has major organ systems—each with its own job and familiar word roots.',
      },
      beginner: {
        heading: 'Overview of the 10 Major Systems',
        body: 'Learn the plain-language role of each system alongside one or two clue roots you will see repeatedly in documentation.',
        keyPoints: [
          'Cardiovascular (heart/vessels), Respiratory (airways/lungs), Digestive (GI tract), Nervous (brain/spine/nerves), Musculoskeletal (bones/muscles/joints).',
          'Endocrine (hormones/glands), Urinary (kidneys/bladder), Reproductive (reproductive organs), Integumentary (skin/hair/nails), Immune & Lymphatic (defense/fluid balance).',
        ],
      },
      intermediate: {
        heading: 'Connecting Systems to Specialty Departments',
        body: 'Many outpatient clinics, referral checks, and prior-authorization teams organize queues directly by body system (e.g., Cardiology, Pulmonology, Orthopedics, Dermatology, Urology).',
        keyPoints: [
          'System recognition speeds up routing orders and locating the relevant section of an encounter note.',
          'Overlapping conditions often involve more than one system simultaneously (e.g., endocrine + cardiovascular).',
        ],
      },
      professional: {
        heading: 'Documentation Awareness Without Clinical Assumptions',
        body: 'Non-clinical RCM teams read system terminology purely for administrative accuracy—never inferring unrecorded diagnoses, suggesting treatments, or interpreting lab significance independently.',
        operationalFocus: [
          'Verify specialty and referral routing match the documented system/reason for visit.',
          'Escalate any clinical ambiguity directly to qualified clinical or coding staff.',
        ],
      },
      expert: {
        heading: 'Specialty-Specific RCM Operations',
        body: 'Different body-system specialties experience distinct workflow realities—such as global/episode structures in musculoskeletal care, high-frequency diagnostic testing in cardiovascular care, or frequent authorization reviews in advanced imaging.',
        strategicConsiderations: [
          'Tailor team micro-training to the actual specialty mix supported by the practice or health system.',
        ],
      },
    },
    sections: [
      {
        id: 'sec-18-systems',
        title: 'The 10 Major Organ Systems Reference Table',
        blocks: [
          { type: 'comparison-table', tableId: 'tbl-ule018-systems' },
          {
            type: 'warning-compliance',
            title: 'No Clinical Diagnosis or Treatment Guidance',
            body: 'This overview is strictly educational terminology orientation for administrative and RCM literacy. It does not teach clinical diagnosis, triage, or medical decision-making.',
            jurisdictionNote: 'Global educational scope',
          },
          { type: 'glossary-ref', termIds: ['term-cardiovascular-system', 'term-respiratory-system', 'term-anatomy', 'term-physiology'] },
          {
            type: 'key-takeaways',
            items: [
              'Every major body system pairs distinct physiological functions with recurring Greek/Latin roots.',
              'Recognizing body-system terminology aids clinic routing, record navigation, and clear communication.',
              'RCM learners must never translate educational anatomy literacy into clinical advice or unrecorded diagnoses.',
            ],
          },
        ],
      },
    ],
    examples: [],
    tables: [
      {
        id: 'tbl-ule018-systems',
        caption: 'Ten Major Human Body Systems for RCM Literacy',
        headers: ['Body System', 'Core Basic Function', 'Common Word Roots', 'Typical Documentation Context'],
        rows: [
          ['Cardiovascular', 'Pumps and circulates blood, oxygen & nutrients', 'cardi/o, angi/o, vascul/o', 'Heart rhythm, blood pressure, vascular studies'],
          ['Respiratory', 'Brings in oxygen & removes carbon dioxide', 'pneum/o, pulmon/o, bronch/o', 'Airway exams, breathing tests, lung imaging'],
          ['Digestive', 'Breaks down food & absorbs nutrients', 'gastr/o, enter/o, hepat/o', 'GI visits, endoscopy, abdominal evaluations'],
          ['Nervous', 'Coordinates brain, spinal cord & nerve signaling', 'neur/o, encephal/o, myel/o', 'Neurology consults, headaches, nerve studies'],
          ['Musculoskeletal', 'Supports movement, posture & organ protection', 'oste/o, arthr/o, my/o', 'Orthopedic injuries, joint exams, physical therapy'],
          ['Endocrine', 'Produces hormones regulating metabolism & growth', 'endocrin/o, thyroid/o', 'Thyroid labs, metabolic management visits'],
          ['Urinary', 'Filters blood waste & balances body fluids', 'nephr/o, ren/o, cyst/o', 'Kidney labs, bladder & urology notes'],
          ['Reproductive', 'Supports human reproduction & related hormones', 'gynec/o, hyster/o, prostat/o', 'OB/GYN, urology & preventive screenings'],
          ['Integumentary', 'Protects body via skin, hair & nails', 'derm/o, dermat/o, cutane/o', 'Dermatology exams, wound care, skin procedures'],
          ['Immune & Lymphatic', 'Defends against pathogens & drains lymph fluid', 'immun/o, lymph/o, splen/o', 'Allergy/immunology, lymph node evaluations'],
        ],
      },
    ],
    diagrams: [],
    formulas: [],
    glossaryReferences: ['term-cardiovascular-system', 'term-respiratory-system', 'term-anatomy', 'term-physiology'],
    terminologyHighlights: [
      { abbr: 'GI / MSK / GU', term: 'System Shorthand', note: 'Common shorthand for Gastrointestinal, Musculoskeletal, and Genitourinary.' },
    ],
    relatedLessons: ['ule-014', 'ule-016', 'ule-017'],
    assessmentReferences: ['asmt-06-terminology-anatomy-access'],
    flashcards: [
      { id: 'fc-18-1', front: 'Which body system regulates hormones such as thyroid hormone?', back: 'The endocrine system.', category: 'Body Systems' },
      { id: 'fc-18-2', front: 'Which system includes skin, hair, and nails?', back: 'The integumentary system.', category: 'Body Systems' },
    ],
    knowledgeChecks: [
      {
        id: 'kc-18-1',
        prompt: 'A medical record references "nephr/o" and kidney filtration. Which body system is involved?',
        options: ['Integumentary system', 'Urinary system', 'Musculoskeletal system', 'Endocrine system'],
        correctIndex: 1,
        explanation: 'The roots "nephr/o" and "ren/o" refer to the kidneys, part of the urinary system.',
        difficulty: 'Beginner',
      },
    ],
    downloadableResources: [],
    citations: [
      {
        id: 'cit-ule018-1',
        title: 'Global RCM Academy Body Systems Overview',
        publisher: 'Global RCM Academy',
        classification: 'educational-interpretation',
        jurisdiction: 'Global',
        notes: 'Original educational overview; pending review.',
      },
    ],
    jurisdiction: 'Global',
    payerApplicability: ['All Payers'],
    governance: GOV_BATCH2,
  },
];
