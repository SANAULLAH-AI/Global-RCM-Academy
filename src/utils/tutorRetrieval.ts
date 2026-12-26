import { INITIAL_ASSESSMENTS, INITIAL_QUESTIONS } from '../data/assessments';
import {
  AR_CALLING_SCENARIOS,
  DETAILED_CAREER_PATHWAYS,
  DETAILED_CAREER_ROLES,
  INTERVIEW_QUESTIONS,
  PROFESSIONAL_SKILL_MODULES,
} from '../data/career';
import { LEARNING_PATHS } from '../data/courses';
import { GLOSSARY_RECORDS } from '../data/glossary';
import { LEARNING_ENGINE_LESSONS } from '../data/lessons';
import { LIBRARY_RESOURCES } from '../data/library';
import { MASTER_DOMAINS, TAXONOMY_CONCEPTS } from '../data/taxonomy';
import { TRAINING_SIMULATIONS } from '../data/trainingLab';
import type {
  RetrievedKnowledgeChunk,
  SourceClassificationLabel,
  TutorJurisdictionFilter,
  TutorSourceType,
  VerificationTier,
} from '../types/tutor';

interface CorpusDoc {
  internalId: string;
  title: string;
  sourceType: TutorSourceType;
  excerpt: string;
  searchText: string;
  routeOrUrl: string;
  isExternalUrl?: boolean;
  jurisdiction: string;
  verificationStatus: VerificationTier;
  lastVerifiedDate?: string;
  classification: SourceClassificationLabel;
  keywords: string[];
}

export const ALL_TUTOR_SOURCE_TYPES: TutorSourceType[] = [
  'lesson',
  'lesson-section',
  'glossary',
  'taxonomy-domain',
  'taxonomy-concept',
  'learning-path',
  'training-simulation',
  'assessment',
  'career-resource',
  'library-reference',
];

export const TUTOR_SOURCE_LABELS: Record<TutorSourceType, string> = {
  lesson: 'Universal Learning Engine Lessons',
  'lesson-section': 'Lesson Sections',
  glossary: 'Medical Glossary',
  'taxonomy-domain': 'Master Taxonomy Domains',
  'taxonomy-concept': 'Taxonomy Concepts',
  'learning-path': 'Learning Paths',
  'training-simulation': 'Practical Training Lab',
  assessment: 'Assessment Explanations',
  'career-resource': 'Career Center Resources',
  'library-reference': 'Verified Reference Library',
};

const VERIFICATION_WEIGHT: Record<VerificationTier, number> = {
  verified: 1.35,
  published: 1.2,
  'educational-sample': 1.0,
  draft: 0.55,
};

function mapGlossaryStatus(status: string): VerificationTier {
  if (status === 'verified') return 'verified';
  if (status === 'published') return 'published';
  if (status === 'draft') return 'draft';
  return 'educational-sample';
}

function mapGovernanceStatus(status: string): VerificationTier {
  if (status === 'published' || status === 'approved') return 'verified';
  if (status === 'draft' || status === 'needs-verification') return 'draft';
  return 'educational-sample';
}

let cachedCorpus: CorpusDoc[] | null = null;

function buildCorpus(): CorpusDoc[] {
  if (cachedCorpus) return cachedCorpus;
  const docs: CorpusDoc[] = [];

  // 1. Universal Learning Engine Lessons & 2. Lesson Sections (published only)
  for (const l of LEARNING_ENGINE_LESSONS) {
    if (l.governance.contentStatus !== 'published') continue;
    const ver = mapGovernanceStatus(l.governance.contentStatus);
    docs.push({
      internalId: l.lessonId,
      title: l.title,
      sourceType: 'lesson',
      excerpt: `${l.oneLineDefinition} ${l.summary} Beginner view: ${l.explanations.beginner.body}`,
      searchText: `${l.title} ${l.oneLineDefinition} ${l.summary} ${l.explanations.simple.body} ${l.explanations.beginner.body} ${l.explanations.professional.body} ${l.learningObjectives.join(' ')}`,
      routeOrUrl: `/lessons/${l.slug}`,
      jurisdiction: l.jurisdiction,
      verificationStatus: ver,
      lastVerifiedDate: l.governance.lastVerified,
      classification:
        l.jurisdiction === 'United States'
          ? 'Jurisdiction-Specific Guidance'
          : 'Academy Educational Content',
      keywords: [l.taxonomy.domainTitle, ...l.terminologyHighlights.map((t) => t.term), ...l.terminologyHighlights.map((t) => t.abbr)],
    });

    for (const sec of l.sections) {
      const snippet = sec.blocks
        .map((b) => ('text' in b ? b.text : 'body' in b ? b.body : 'definition' in b ? b.definition : ''))
        .filter(Boolean)
        .join(' ')
        .slice(0, 380);
      if (!snippet) continue;
      docs.push({
        internalId: `${l.lessonId}:${sec.id}`,
        title: `${sec.title} (${l.title})`,
        sourceType: 'lesson-section',
        excerpt: snippet,
        searchText: `${sec.title} ${sec.subtitle ?? ''} ${l.title} ${snippet}`,
        routeOrUrl: `/lessons/${l.slug}#${sec.id}`,
        jurisdiction: l.jurisdiction,
        verificationStatus: ver,
        lastVerifiedDate: l.governance.lastVerified,
        classification: 'Academy Educational Content',
        keywords: [l.title, sec.title],
      });
    }
  }

  // 3. Medical Glossary
  for (const g of GLOSSARY_RECORDS) {
    const abbr = g.abbreviation ? ` (${g.abbreviation})` : '';
    docs.push({
      internalId: g.id,
      title: `${g.term}${abbr}`,
      sourceType: 'glossary',
      excerpt: `${g.oneLineDefinition} ${g.beginnerExplanation} Example: ${g.practicalExample}`,
      searchText: `${g.term} ${g.abbreviation ?? ''} ${g.altNames.join(' ')} ${g.oneLineDefinition} ${g.beginnerExplanation} ${g.detailedExplanation} ${g.practicalExample}`,
      routeOrUrl: `/glossary/${g.slug}`,
      jurisdiction: g.jurisdiction,
      verificationStatus: mapGlossaryStatus(g.contentStatus),
      lastVerifiedDate: g.lastVerifiedDate,
      classification:
        g.sources.some((s) => s.sourceType === 'official-regulatory' || s.sourceType === 'standards-organization')
          ? 'Official Reference Material'
          : 'Academy Educational Content',
      keywords: [g.term, g.abbreviation ?? '', ...g.altNames, g.domain].filter(Boolean),
    });
  }

  // 4. Master Taxonomy Domains & 5. Concepts
  for (const d of MASTER_DOMAINS) {
    docs.push({
      internalId: d.id,
      title: `Domain ${String(d.number).padStart(2, '0')}: ${d.title}`,
      sourceType: 'taxonomy-domain',
      excerpt: `${d.summary} Categories: ${d.categories.map((c) => c.title).join(', ')}.`,
      searchText: `${d.title} ${d.departmentGroup} ${d.summary} ${d.categories.map((c) => `${c.title} ${c.topics.map((t) => t.title).join(' ')}`).join(' ')}`,
      routeOrUrl: `/taxonomy/${d.slug}`,
      jurisdiction: d.jurisdiction,
      verificationStatus: 'published',
      classification: 'Academy Educational Content',
      keywords: [d.departmentGroup, ...d.categories.map((c) => c.title)],
    });
  }

  for (const c of TAXONOMY_CONCEPTS) {
    const dom = MASTER_DOMAINS.find((d) => d.id === c.domainId);
    docs.push({
      internalId: c.id,
      title: c.title,
      sourceType: 'taxonomy-concept',
      excerpt: `${c.shortDefinition} ${c.detailedExplanationPlaceholder}`,
      searchText: `${c.title} ${c.altNames.join(' ')} ${c.shortDefinition} ${c.detailedExplanationPlaceholder} ${c.subtopic}`,
      routeOrUrl: dom ? `/taxonomy/${dom.slug}?concept=${c.id}` : '/taxonomy',
      jurisdiction: c.jurisdiction,
      verificationStatus: c.lastVerifiedDate
        ? 'verified'
        : c.status === 'populated-sample'
          ? 'educational-sample'
          : 'draft',
      lastVerifiedDate: c.lastVerifiedDate ?? undefined,
      classification: 'Academy Educational Content',
      keywords: [c.subtopic, ...c.altNames],
    });
  }

  // 6. Learning Paths
  for (const lp of LEARNING_PATHS) {
    docs.push({
      internalId: lp.id,
      title: lp.title,
      sourceType: 'learning-path',
      excerpt: `${lp.summary} Audience: ${lp.audience}. Duration: ${lp.durationLabel}.`,
      searchText: `${lp.title} ${lp.summary} ${lp.audience} ${lp.level}`,
      routeOrUrl: '/learning-paths',
      jurisdiction: lp.jurisdiction,
      verificationStatus: 'published',
      classification: 'Academy Educational Content',
      keywords: ['learning path', 'roadmap', lp.level],
    });
  }

  const domainJurisdictionMap = new Map(MASTER_DOMAINS.map((d) => [d.id, d.jurisdiction]));
  const SIMULATION_JURISDICTION_OVERRIDES: Record<string, string> = {
    'sim-34-intl-healthcare-comparison': 'International Comparison',
    'sim-35-rcm-career-communication': 'Global',
    'sim-36-rcm-leadership-improvement': 'Global',
  };
  const ASSESSMENT_JURISDICTION_OVERRIDES: Record<string, string> = {
    'asmt-15-international-career-leadership': 'International Comparison',
  };
  const QUESTION_JURISDICTION_OVERRIDES: Record<string, string> = {
    'q-15-07': 'International Comparison',
  };
  const resolveSimJurisdiction = (simId: string): string => {
    if (SIMULATION_JURISDICTION_OVERRIDES[simId]) return SIMULATION_JURISDICTION_OVERRIDES[simId];
    return 'United States';
  };
  const resolveDomainJurisdiction = (domainId: string, override?: string): string => {
    if (override) return override;
    return domainJurisdictionMap.get(domainId) ?? 'United States';
  };

  // 7. Practical Training Lab Scenarios
  for (const sim of TRAINING_SIMULATIONS) {
    docs.push({
      internalId: sim.id,
      title: `Simulation ${sim.number}: ${sim.title}`,
      sourceType: 'training-simulation',
      excerpt: `${sim.summary} Objectives: ${sim.learningObjectives.join('; ')}.`,
      searchText: `${sim.title} ${sim.summary} ${sim.introContext} ${sim.learningObjectives.join(' ')}`,
      routeOrUrl: `/training-lab/${sim.slug}`,
      jurisdiction: resolveSimJurisdiction(sim.id),
      verificationStatus: 'published',
      classification: 'Illustrative Example',
      keywords: ['simulation', 'lab', 'practice', sim.difficulty],
    });
  }

  // 8. Assessment Explanations
  for (const asmt of INITIAL_ASSESSMENTS) {
    docs.push({
      internalId: asmt.id,
      title: `Assessment ${asmt.number}: ${asmt.title}`,
      sourceType: 'assessment',
      excerpt: `${asmt.description} Skill focus: ${asmt.skillFocus}. Passing benchmark: ${asmt.passingPercentage}%.`,
      searchText: `${asmt.title} ${asmt.description} ${asmt.skillFocus} ${asmt.instructions.join(' ')}`,
      routeOrUrl: `/assessments/${asmt.slug}`,
      jurisdiction: resolveDomainJurisdiction(
        asmt.taxonomyDomainId,
        ASSESSMENT_JURISDICTION_OVERRIDES[asmt.id]
      ),
      verificationStatus: asmt.reviewStatus === 'verified' || asmt.reviewStatus === 'published' ? 'verified' : 'educational-sample',
      lastVerifiedDate: asmt.lastReviewed,
      classification: 'Academy Educational Content',
      keywords: ['assessment', 'quiz', 'exam', asmt.skillFocus],
    });
  }

  for (const q of INITIAL_QUESTIONS) {
    docs.push({
      internalId: q.id,
      title: `Assessment Explanation: ${q.topic}`,
      sourceType: 'assessment',
      excerpt: `Q: ${q.prompt} Explanation: ${q.explanation} Common mistake: ${q.commonMistake}`,
      searchText: `${q.topic} ${q.prompt} ${q.explanation} ${q.commonMistake} ${q.learningObjective}`,
      routeOrUrl: '/assessments',
      jurisdiction: resolveDomainJurisdiction(
        q.taxonomyDomainId,
        QUESTION_JURISDICTION_OVERRIDES[q.id]
      ),
      verificationStatus: q.reviewStatus === 'verified' || q.reviewStatus === 'published' ? 'verified' : 'educational-sample',
      lastVerifiedDate: q.lastVerified,
      classification: q.isIllustrative ? 'Illustrative Example' : 'Academy Educational Content',
      keywords: [q.topic, q.type, q.difficulty],
    });
  }

  // 9. Career Resources
  for (const role of DETAILED_CAREER_ROLES) {
    docs.push({
      internalId: role.id,
      title: `Career Role: ${role.title}`,
      sourceType: 'career-resource',
      excerpt: `${role.overview} Typical tasks: ${role.typicalResponsibilities.slice(0, 3).join(' ')}`,
      searchText: `${role.title} ${role.track} ${role.overview} ${role.technicalSkills.join(' ')} ${role.interviewTopics.join(' ')}`,
      routeOrUrl: `/careers/roles/${role.slug}`,
      jurisdiction: role.marketScopes.join(', '),
      verificationStatus: role.status === 'published' || role.status === 'verified' ? 'verified' : 'draft',
      lastVerifiedDate: role.lastReviewed,
      classification: 'Academy Educational Content',
      keywords: ['career', 'job', 'role', role.track, role.levelBand],
    });
  }

  for (const pw of DETAILED_CAREER_PATHWAYS) {
    docs.push({
      internalId: pw.id,
      title: `Career Pathway: ${pw.title}`,
      sourceType: 'career-resource',
      excerpt: `${pw.summary} Stages: ${pw.stages.map((s) => s.roleTitle).join(' → ')}.`,
      searchText: `${pw.title} ${pw.summary} ${pw.stages.map((s) => s.roleTitle).join(' ')}`,
      routeOrUrl: '/careers?tab=pathways',
      jurisdiction: 'Global',
      verificationStatus: 'published',
      classification: 'Academy Educational Content',
      keywords: ['pathway', 'career progression'],
    });
  }

  for (const sm of PROFESSIONAL_SKILL_MODULES) {
    docs.push({
      internalId: sm.id,
      title: `Skill Module: ${sm.title}`,
      sourceType: 'career-resource',
      excerpt: `${sm.summary} Key takeaway: ${sm.keyTakeaways.join(' ')}`,
      searchText: `${sm.title} ${sm.category} ${sm.summary} ${sm.corePrinciples.join(' ')}`,
      routeOrUrl: '/careers?tab=skills',
      jurisdiction: 'Global',
      verificationStatus: 'published',
      classification: 'Academy Educational Content',
      keywords: [sm.category, 'communication', 'soft skills'],
    });
  }

  for (const iq of INTERVIEW_QUESTIONS.slice(0, 30)) {
    docs.push({
      internalId: iq.id,
      title: `Interview Prep (${iq.category}): ${iq.question}`,
      sourceType: 'career-resource',
      excerpt: `Focus: ${iq.whatItTests} Example answer: ${iq.exampleAnswer}`,
      searchText: `${iq.category} ${iq.question} ${iq.keyConcepts.join(' ')} ${iq.exampleAnswer}`,
      routeOrUrl: '/careers?tab=interviews',
      jurisdiction: 'Global',
      verificationStatus: 'published',
      classification: 'Academy Educational Content',
      keywords: ['interview', iq.category, ...iq.keyConcepts],
    });
  }

  for (const ar of AR_CALLING_SCENARIOS) {
    docs.push({
      internalId: ar.id,
      title: `AR Calling Script: ${ar.title}`,
      sourceType: 'career-resource',
      excerpt: `${ar.fictionalCaseSummary} Opening: ${ar.sampleOpening}`,
      searchText: `${ar.title} ${ar.scenarioType} ${ar.fictionalCaseSummary} ${ar.sampleOpening}`,
      routeOrUrl: '/careers?tab=ar-calling',
      jurisdiction: 'United States',
      verificationStatus: 'educational-sample',
      classification: 'Illustrative Example',
      keywords: ['ar calling', 'payer call', 'script', ar.scenarioType],
    });
  }

  // 10. Verified Reference Library
  for (const res of LIBRARY_RESOURCES) {
    docs.push({
      internalId: res.id,
      title: res.title,
      sourceType: 'library-reference',
      excerpt: `${res.summary} Publisher: ${res.publisher}. Key takeaways: ${res.keyTakeaways.join(' ')}`,
      searchText: `${res.title} ${res.publisher} ${res.summary} ${res.category} ${res.keyTakeaways.join(' ')}`,
      routeOrUrl: `/library/${res.id}`,
      jurisdiction: res.jurisdiction,
      verificationStatus: 'verified',
      lastVerifiedDate: res.lastReviewedDate,
      classification: 'Official Reference Material',
      keywords: [res.publisher, res.category, res.documentType],
    });
  }

  cachedCorpus = docs;
  return docs;
}

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'what', 'how', 'why', 'are', 'you', 'your',
  'can', 'could', 'would', 'should', 'tell', 'about', 'explain', 'give',
  'show', 'me', 'in', 'on', 'of', 'to', 'a', 'an', 'is', 'it', 'do', 'does',
  'from', 'this', 'that', 'these', 'those', 'between', 'difference', 'help',
  'please', 'simple', 'english', 'beginner', 'intermediate', 'expert', 'more',
]);

function tokenize(query: string): string[] {
  return query
    .toLowerCase()
    .split(/[^a-z0-9-]+/)
    .filter((tok) => tok.length >= 2 && !STOP_WORDS.has(tok));
}

export interface RetrievalOptions {
  enabledSources?: TutorSourceType[];
  verifiedOnly?: boolean;
  jurisdiction?: TutorJurisdictionFilter;
  topK?: number;
  excludedRecordIds?: string[];
  verifiedRecordIds?: string[];
}

export function retrieveTutorKnowledge(
  query: string,
  options: RetrievalOptions = {}
): {
  chunks: RetrievedKnowledgeChunk[];
  corpusSize: number;
  hasSufficientEvidence: boolean;
} {
  const corpus = buildCorpus();
  const enabledSet = new Set(options.enabledSources ?? ALL_TUTOR_SOURCE_TYPES);
  const excludedSet = new Set(options.excludedRecordIds ?? []);
  const verifiedOverrideSet = new Set(options.verifiedRecordIds ?? []);
  const topK = options.topK ?? 6;
  const queryLower = query.trim().toLowerCase();
  const tokens = tokenize(query);

  const scored: RetrievedKnowledgeChunk[] = [];

  let bestMatchedTokens = 0;

  for (const doc of corpus) {
    if (!enabledSet.has(doc.sourceType)) continue;
    // CMS governance: exclude archived, rejected, draft, or disabled source IDs (including child lesson sections)
    const parentId = doc.internalId.includes(':') ? doc.internalId.split(':', 1)[0] : doc.internalId;
    if (excludedSet.has(doc.internalId) || excludedSet.has(parentId)) continue;
    const effectiveStatus: VerificationTier =
      verifiedOverrideSet.has(doc.internalId) || verifiedOverrideSet.has(parentId)
        ? 'verified'
        : doc.verificationStatus;
    if (options.verifiedOnly && effectiveStatus !== 'verified' && effectiveStatus !== 'published') {
      continue;
    }

    const titleLower = doc.title.toLowerCase();
    const textLower = doc.searchText.toLowerCase();
    const kwLower = doc.keywords.join(' ').toLowerCase();

    let rawScore = 0;
    let matchedTokens = 0;

    // Exact phrase match bonus
    if (queryLower.length >= 4 && titleLower.includes(queryLower)) {
      rawScore += 14;
      matchedTokens = Math.max(matchedTokens, tokens.length);
    } else if (queryLower.length >= 6 && textLower.includes(queryLower)) {
      rawScore += 6;
      matchedTokens = Math.max(matchedTokens, tokens.length);
    }

    for (const tok of tokens) {
      const esc = tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const wordRe = new RegExp(`\\b${esc}\\b`);
      if (titleLower === tok) {
        rawScore += 10;
        matchedTokens++;
      } else if (wordRe.test(titleLower)) {
        rawScore += 4.5;
        matchedTokens++;
      } else if (wordRe.test(kwLower)) {
        rawScore += 3.2;
        matchedTokens++;
      } else if (wordRe.test(textLower)) {
        rawScore += 1.4;
        matchedTokens++;
      }
    }

    if (rawScore <= 0) continue;

    // Strict separation when learner explicitly chooses International or United States scope
    let jurWeight = 1.0;
    if (options.jurisdiction && options.jurisdiction !== 'auto') {
      const docJur = doc.jurisdiction.toLowerCase();
      const targetJur = options.jurisdiction.toLowerCase();
      if (targetJur === 'international' && docJur === 'united states') {
        continue;
      }
      if (targetJur === 'united states' && docJur === 'international') {
        continue;
      }
      if (docJur.includes(targetJur)) jurWeight = 1.25;
      else if (docJur.includes('global') || docJur.includes('comparative')) jurWeight = 1.05;
      else jurWeight = 0.85;
    }

    // Prioritize verified & published sources over educational-sample & draft
    const verWeight = VERIFICATION_WEIGHT[effectiveStatus];
    const finalScore = Math.round(rawScore * verWeight * jurWeight * 100) / 100;

    if (finalScore > (scored[0]?.score ?? 0) || (scored.length === 0)) {
      bestMatchedTokens = matchedTokens;
    } else if (matchedTokens > bestMatchedTokens && finalScore >= 4) {
      bestMatchedTokens = matchedTokens;
    }

    scored.push({
      internalId: doc.internalId,
      title: doc.title,
      sourceType: doc.sourceType,
      excerpt: doc.excerpt,
      routeOrUrl: doc.routeOrUrl,
      isExternalUrl: doc.isExternalUrl,
      jurisdiction: doc.jurisdiction,
      verificationStatus: effectiveStatus,
      lastVerifiedDate: doc.lastVerifiedDate,
      classification: doc.classification,
      score: finalScore,
    });
  }

  scored.sort((a, b) => b.score - a.score);
  const topChunks = scored.slice(0, topK);

  const minTokensNeeded = tokens.length >= 4 ? 2 : 1;
  const hasSufficientEvidence =
    topChunks.length > 0 &&
    topChunks[0].score >= 4.5 &&
    bestMatchedTokens >= minTokensNeeded;

  return {
    chunks: topChunks,
    corpusSize: corpus.length,
    hasSufficientEvidence,
  };
}

export function getTutorCorpusStats() {
  const corpus = buildCorpus();
  const byType: Record<string, number> = {};
  const byStatus: Record<string, number> = {};
  for (const d of corpus) {
    byType[d.sourceType] = (byType[d.sourceType] ?? 0) + 1;
    byStatus[d.verificationStatus] = (byStatus[d.verificationStatus] ?? 0) + 1;
  }
  return { totalDocs: corpus.length, byType, byStatus };
}
