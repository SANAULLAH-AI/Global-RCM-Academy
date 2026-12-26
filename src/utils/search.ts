import {
  AR_CALLING_SCENARIOS,
  DETAILED_CAREER_PATHWAYS,
  DETAILED_CAREER_ROLES,
  INTERVIEW_QUESTIONS,
  PROFESSIONAL_SKILL_MODULES,
} from '../data/career';
import { COURSES, LEARNING_PATHS, LESSONS } from '../data/courses';
import { DOMAINS } from '../data/domains';
import { GLOSSARY_RECORDS } from '../data/glossary';
import { HIERARCHY_LABELS, KNOWLEDGE_NODES } from '../data/hierarchy';
import { LEARNING_ENGINE_LESSONS } from '../data/lessons';
import { LIBRARY_RESOURCES } from '../data/library';
import { SAMPLE_CASE_STUDIES, SAMPLE_QUIZZES } from '../data/practice';
import { MASTER_DOMAINS, TAXONOMY_CONCEPTS } from '../data/taxonomy';
import { INITIAL_ASSESSMENTS, INITIAL_QUESTIONS } from '../data/assessments';
import { TRAINING_SIMULATIONS, getCategoryById } from '../data/trainingLab';
import {
  buildCoursePath,
  buildExploreDomainPath,
  buildKnowledgeNodePath,
  buildLessonPath,
  buildResourcePath,
  ROUTES,
} from '../routes/routes';
import type { EnrichedSearchResult, GroupedSearchResults, SearchAdapter } from '../types/glossary';
import type { SearchResult, SearchResultType } from '../types/models';

export const SUGGESTED_SEARCH_TERMS = [
  'RCM',
  'CARC',
  'Clean Claim',
  'HIPAA',
  'CMS-1500',
  'UB-04',
  'ICD-10-CM',
  'Prior Authorization',
  'Medical Necessity',
  'Deductible',
];

export const SEARCH_GROUP_LABELS: Record<SearchResultType, string> = {
  glossary: 'Medical Glossary',
  lesson: 'Lessons & Sections',
  course: 'Courses & Learning Paths',
  domain: 'Master Taxonomy Domains',
  hierarchy: 'Concepts & Knowledge Tree',
  resource: 'Knowledge Library',
  assessment: 'Assessments & Case Studies',
  career: 'Career Center',
};

const GROUP_ORDER: SearchResultType[] = [
  'glossary',
  'lesson',
  'course',
  'domain',
  'hierarchy',
  'resource',
  'assessment',
  'career',
];

interface IndexedEntry extends SearchResult {
  acronym?: string;
  synonyms?: string[];
  bodyText?: string;
}

function buildSearchIndex(): IndexedEntry[] {
  const results: IndexedEntry[] = [];

  for (const g of GLOSSARY_RECORDS) {
    results.push({
      id: `glossary-${g.id}`,
      type: 'glossary',
      title: g.abbreviation ? `${g.term} (${g.abbreviation})` : g.term,
      subtitle: g.oneLineDefinition,
      meta: `${g.domain} · ${g.jurisdiction} · ${g.level} · Glossary`,
      to: `/glossary/${g.slug}`,
      acronym: g.abbreviation,
      synonyms: g.altNames,
      keywords: [g.domain, g.level, ...g.payerApplicability],
      bodyText: `${g.beginnerExplanation} ${g.detailedExplanation} ${g.practicalExample}`,
    });
  }

  for (const ule of LEARNING_ENGINE_LESSONS) {
    if (ule.governance.contentStatus !== 'published') continue;
    results.push({
      id: `ule-${ule.lessonId}`,
      type: 'lesson',
      title: ule.title,
      subtitle: ule.oneLineDefinition,
      meta: `${ule.estimatedDurationMinutes} min · ${ule.difficulty} · Learning Engine`,
      to: `/lessons/${ule.slug}`,
      synonyms: ule.terminologyHighlights.map((t) => t.abbr).filter((a): a is string => Boolean(a)),
      keywords: [
        ule.lessonType,
        ule.taxonomy.domainTitle,
        ...ule.terminologyHighlights.map((t) => t.term),
      ],
      bodyText: `${ule.summary} ${ule.explanations.simple.body} ${ule.explanations.beginner.body}`,
    });

    // Also index individual sections for deep-link discovery
    for (const sec of ule.sections) {
      results.push({
        id: `ule-sec-${ule.lessonId}-${sec.id}`,
        type: 'lesson',
        title: `${sec.title} — ${ule.title}`,
        subtitle: sec.subtitle ?? ule.summary,
        meta: `Section · ${ule.difficulty} · Learning Engine`,
        to: `/lessons/${ule.slug}#${sec.id}`,
        keywords: [ule.title, ule.taxonomy.domainTitle],
        bodyText: sec.blocks
          .map((b) => ('text' in b ? b.text : 'body' in b ? b.body : 'definition' in b ? b.definition : ''))
          .join(' '),
      });
    }
  }

  for (const lp of LEARNING_PATHS) {
    results.push({
      id: `path-${lp.id}`,
      type: 'course',
      title: lp.title,
      subtitle: lp.summary,
      meta: `${lp.level} · ${lp.durationLabel} · Learning Path`,
      to: ROUTES.learningPaths,
      keywords: [lp.audience, lp.jurisdiction],
    });
  }

  for (const course of COURSES) {
    results.push({
      id: `course-${course.id}`,
      type: 'course',
      title: course.title,
      subtitle: course.subtitle,
      meta: `${course.level} · ${course.jurisdiction} · Sample Course`,
      to: buildCoursePath(course.id),
      keywords: [course.domainSlug, course.overview],
    });
  }

  for (const lesson of LESSONS) {
    results.push({
      id: `lesson-${lesson.id}`,
      type: 'lesson',
      title: lesson.title,
      subtitle: lesson.summary,
      meta: `${lesson.durationMinutes} min · ${lesson.level} · Course Lesson`,
      to: buildLessonPath(lesson.courseId, lesson.id),
      keywords: lesson.formats,
    });
  }

  for (const md of MASTER_DOMAINS) {
    results.push({
      id: `master-domain-${md.id}`,
      type: 'domain',
      title: `Domain ${String(md.number).padStart(2, '0')}: ${md.title}`,
      subtitle: md.summary,
      meta: `${md.departmentGroup} · ${md.jurisdiction} · Master Taxonomy`,
      to: `/taxonomy/${md.slug}`,
      keywords: md.categories.flatMap((c) => [c.title, ...c.topics.map((t) => t.title)]),
    });
  }

  for (const con of TAXONOMY_CONCEPTS) {
    const dom = MASTER_DOMAINS.find((d) => d.id === con.domainId);
    results.push({
      id: `tax-concept-${con.id}`,
      type: 'hierarchy',
      title: con.title,
      subtitle: con.shortDefinition,
      meta: `${con.classification} · ${con.jurisdiction} · Concept Record`,
      to: dom ? `/taxonomy/${dom.slug}?concept=${con.id}` : '/taxonomy',
      synonyms: con.altNames,
      keywords: [con.subtopic, ...con.payerApplicability],
      bodyText: con.detailedExplanationPlaceholder,
    });
  }

  for (const node of KNOWLEDGE_NODES) {
    results.push({
      id: `hierarchy-${node.id}`,
      type: 'hierarchy',
      title: node.title,
      subtitle: node.summary,
      meta: `${HIERARCHY_LABELS[node.level]} · ${node.jurisdiction} · Knowledge Tree`,
      to: buildKnowledgeNodePath(node.level, node.id),
      keywords: [node.level, node.slug],
    });
  }

  for (const domain of DOMAINS) {
    results.push({
      id: `domain-${domain.id}`,
      type: 'domain',
      title: domain.title,
      subtitle: domain.summary,
      meta: `${domain.recommendedLevel} · ${domain.jurisdiction} · ${domain.status === 'sample' ? 'Has Sample' : 'Planned Domain'}`,
      to: buildExploreDomainPath(domain.slug),
      keywords: domain.relatedTerms,
    });
  }

  for (const resource of LIBRARY_RESOURCES) {
    results.push({
      id: `resource-${resource.id}`,
      type: 'resource',
      title: resource.title,
      subtitle: resource.summary,
      meta: `${resource.publisher} · ${resource.jurisdiction} · Reference`,
      to: buildResourcePath(resource.id),
      keywords: [resource.category, resource.documentType],
      bodyText: resource.keyTakeaways.join(' '),
    });
  }

  for (const quiz of SAMPLE_QUIZZES) {
    results.push({
      id: `quiz-${quiz.id}`,
      type: 'assessment',
      title: quiz.title,
      subtitle: quiz.description,
      meta: `${quiz.level} · ${quiz.questions.length} questions · Quiz`,
      to: `/practice?tab=quizzes`,
      keywords: [quiz.domain, 'quiz', 'assessment'],
    });
  }

  for (const cs of SAMPLE_CASE_STUDIES) {
    results.push({
      id: `case-${cs.id}`,
      type: 'assessment',
      title: cs.title,
      subtitle: cs.scenario,
      meta: `${cs.level} · ${cs.durationMinutes} min · Case Study`,
      to: `/practice?tab=cases`,
      keywords: [cs.domain, 'case study', 'scenario'],
    });
  }

  for (const sim of TRAINING_SIMULATIONS) {
    const cat = getCategoryById(sim.categoryId);
    results.push({
      id: `sim-${sim.id}`,
      type: 'assessment',
      title: `Simulation ${sim.number}: ${sim.title}`,
      subtitle: sim.summary,
      meta: `${sim.difficulty} · ${sim.estimatedMinutes} min · Training Lab`,
      to: `/training-lab/${sim.slug}`,
      keywords: [cat?.name ?? '', 'simulation', 'training lab', 'practice'],
      bodyText: sim.introContext,
    });
  }

  for (const asmt of INITIAL_ASSESSMENTS) {
    results.push({
      id: `asmt-${asmt.id}`,
      type: 'assessment',
      title: `Assessment ${asmt.number}: ${asmt.title}`,
      subtitle: asmt.description,
      meta: `${asmt.difficultyLabel} · ${asmt.selectionRules.questionIds.length} questions · Assessment Engine`,
      to: `/assessments/${asmt.slug}`,
      keywords: [asmt.skillFocus, 'assessment', 'exam', 'quiz', 'certificate'],
      bodyText: asmt.instructions.join(' '),
    });
  }

  for (const role of DETAILED_CAREER_ROLES) {
    results.push({
      id: `career-${role.id}`,
      type: 'career',
      title: role.title,
      subtitle: role.overview,
      meta: `${role.track} · ${role.levelBand} · Career Role`,
      to: `/careers/roles/${role.slug}`,
      keywords: [...role.technicalSkills, ...role.marketScopes, ...role.interviewTopics],
      bodyText: role.typicalResponsibilities.join(' '),
    });
  }

  for (const pw of DETAILED_CAREER_PATHWAYS) {
    results.push({
      id: `career-pw-${pw.id}`,
      type: 'career',
      title: pw.title,
      subtitle: pw.summary,
      meta: `${pw.stages.length} stages · Career Pathway`,
      to: `/careers?tab=pathways`,
      keywords: ['pathway', 'roadmap', ...pw.stages.map((s) => s.roleTitle)],
    });
  }

  for (const sm of PROFESSIONAL_SKILL_MODULES) {
    results.push({
      id: `career-skill-${sm.id}`,
      type: 'career',
      title: sm.title,
      subtitle: sm.summary,
      meta: `${sm.category} · ${sm.difficulty} · Professional Skills`,
      to: `/careers?tab=skills`,
      keywords: [sm.category, 'soft skills', 'communication', ...sm.corePrinciples],
    });
  }

  for (const sc of AR_CALLING_SCENARIOS) {
    results.push({
      id: `career-ar-${sc.id}`,
      type: 'career',
      title: `AR Calling: ${sc.title}`,
      subtitle: sc.fictionalCaseSummary,
      meta: `${sc.scenarioType} · ${sc.difficulty} · Payer Communication`,
      to: `/careers?tab=ar-calling`,
      keywords: ['ar calling', 'payer call', 'script', sc.scenarioType],
    });
  }

  return results;
}

const INDEX = buildSearchIndex();

/** Lightweight bounded Levenshtein distance for basic typo tolerance. */
function editDistance(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = i - 1;
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[b.length];
}

function buildSnippet(entry: IndexedEntry, queryLower: string): string {
  const candidates = [entry.subtitle, entry.bodyText ?? ''];
  for (const text of candidates) {
    if (!text) continue;
    const idx = text.toLowerCase().indexOf(queryLower);
    if (idx !== -1) {
      const start = Math.max(0, idx - 55);
      const end = Math.min(text.length, idx + queryLower.length + 95);
      return `${start > 0 ? '…' : ''}${text.slice(start, end).trim()}${end < text.length ? '…' : ''}`;
    }
  }
  return entry.subtitle;
}

function hasFuzzyTokenMatch(haystack: string, token: string): boolean {
  if (token.length < 4) return false;
  const maxDist = token.length >= 7 ? 2 : 1;
  const words = haystack.split(/[^a-z0-9-]+/).filter((w) => w.length >= 3);
  for (const w of words) {
    if (editDistance(token, w) <= maxDist) return true;
  }
  return false;
}

export function searchPlatformEnriched(
  query: string,
  typeFilter?: SearchResultType | 'all'
): EnrichedSearchResult[] {
  const raw = query.trim();
  const pool = typeFilter && typeFilter !== 'all' ? INDEX.filter((item) => item.type === typeFilter) : INDEX;

  if (!raw) {
    return pool.slice(0, 12).map((item) => ({
      ...item,
      score: 1,
      matchedFields: [],
      matchKind: 'browse',
      snippet: item.subtitle,
    }));
  }

  // Phrase search if wrapped in quotes
  const isPhrase = /^".+"$/.test(raw);
  const cleaned = raw.replace(/^"|"$/g, '').trim().toLowerCase();
  const tokens = isPhrase ? [cleaned] : cleaned.split(/\s+/).filter(Boolean);

  return pool
    .map((item): EnrichedSearchResult | null => {
      const titleLower = item.title.toLowerCase();
      const acronymLower = (item.acronym ?? '').toLowerCase();
      const synonymList = (item.synonyms ?? []).filter((s): s is string => typeof s === 'string').map((s) => s.toLowerCase());
      const synonymJoined = synonymList.join(' ');
      const subtitleLower = item.subtitle.toLowerCase();
      const metaLower = item.meta.toLowerCase();
      const keywordText = (item.keywords ?? []).join(' ').toLowerCase();
      const bodyLower = (item.bodyText ?? '').toLowerCase();

      const matchedFields = new Set<string>();
      let matchKind: EnrichedSearchResult['matchKind'] = 'partial';
      let score = 0;

      // Exact phrase/title bonuses
      if (titleLower === cleaned) {
        score += 40;
        matchKind = 'exact';
        matchedFields.add('title');
      } else if (acronymLower && acronymLower === cleaned) {
        score += 36;
        matchKind = 'acronym';
        matchedFields.add('acronym');
      } else if (isPhrase) {
        const hay = `${titleLower} ${synonymJoined} ${subtitleLower} ${bodyLower}`;
        if (!hay.includes(cleaned)) return null;
        score += titleLower.includes(cleaned) ? 28 : 16;
        matchKind = 'phrase';
        matchedFields.add('phrase');
      }

      if (!isPhrase) {
        for (const token of tokens) {
          if (acronymLower && acronymLower === token) {
            score += 20;
            if (matchKind !== 'exact') matchKind = 'acronym';
            matchedFields.add('acronym');
          } else if (titleLower === token) {
            score += 18;
            matchKind = 'exact';
            matchedFields.add('title');
          } else if (titleLower.startsWith(token)) {
            score += 12;
            matchedFields.add('title');
          } else if (titleLower.includes(token)) {
            score += 8;
            matchedFields.add('title');
          } else if (synonymList.some((s) => s === token || s.includes(token))) {
            score += 9;
            if (matchKind === 'partial') matchKind = 'synonym';
            matchedFields.add('synonym');
          } else if (keywordText.includes(token)) {
            score += 5;
            matchedFields.add('keyword');
          } else if (subtitleLower.includes(token)) {
            score += 4;
            matchedFields.add('definition');
          } else if (bodyLower.includes(token) || metaLower.includes(token)) {
            score += 2;
            matchedFields.add('content');
          } else if (
            hasFuzzyTokenMatch(`${titleLower} ${acronymLower} ${synonymJoined} ${keywordText}`, token)
          ) {
            score += 1;
            matchKind = 'typo';
            matchedFields.add('similar spelling');
          } else {
            return null;
          }
        }
      }

      // Slight priority for canonical glossary entries and full lessons over deep sections
      if (item.type === 'glossary') score += 1.5;
      if (item.id.startsWith('ule-sec-')) score -= 1;

      return {
        id: item.id,
        type: item.type,
        title: item.title,
        subtitle: item.subtitle,
        meta: item.meta,
        to: item.to,
        keywords: item.keywords,
        score,
        matchedFields: Array.from(matchedFields),
        matchKind,
        snippet: buildSnippet(item, cleaned),
      };
    })
    .filter((entry): entry is EnrichedSearchResult => entry !== null)
    .sort((a, b) => b.score - a.score);
}

/** Backwards-compatible wrapper used by existing pages/components. */
export function searchPlatform(query: string, typeFilter?: SearchResultType | 'all'): SearchResult[] {
  return searchPlatformEnriched(query, typeFilter);
}

export function groupSearchResults(results: EnrichedSearchResult[]): GroupedSearchResults[] {
  const buckets = new Map<SearchResultType, EnrichedSearchResult[]>();
  for (const r of results) {
    const arr = buckets.get(r.type) ?? [];
    arr.push(r);
    buckets.set(r.type, arr);
  }
  return GROUP_ORDER.filter((t) => buckets.has(t)).map((type) => ({
    type,
    label: SEARCH_GROUP_LABELS[type],
    items: buckets.get(type) ?? [],
  }));
}

export function getSearchSuggestions(query: string): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return SUGGESTED_SEARCH_TERMS;
  const matched = new Set<string>();
  for (const g of GLOSSARY_RECORDS) {
    if (g.term.toLowerCase().includes(q) || g.abbreviation?.toLowerCase().includes(q)) {
      matched.add(g.abbreviation ? `${g.term} (${g.abbreviation})` : g.term);
    }
    if (matched.size >= 5) break;
  }
  return matched.size > 0 ? Array.from(matched) : SUGGESTED_SEARCH_TERMS.slice(0, 5);
}

/**
 * Local lexical search adapter conforming to the future remote API boundary.
 */
export const localSearchAdapter: SearchAdapter = {
  mode: 'local-lexical',
  async search(query, typeFilter = 'all') {
    return searchPlatformEnriched(query, typeFilter);
  },
};

export function getSearchIndexStats() {
  return {
    totalEntries: INDEX.length,
    glossaryCount: GLOSSARY_RECORDS.length,
    learningEngineLessonCount: LEARNING_ENGINE_LESSONS.length,
    masterDomainCount: MASTER_DOMAINS.length,
    trainingSimulationCount: TRAINING_SIMULATIONS.length,
    assessmentCount: INITIAL_ASSESSMENTS.length,
    questionBankCount: INITIAL_QUESTIONS.length,
    careerRoleCount: DETAILED_CAREER_ROLES.length,
    careerPathwayCount: DETAILED_CAREER_PATHWAYS.length,
    skillModuleCount: PROFESSIONAL_SKILL_MODULES.length,
    interviewQuestionCount: INTERVIEW_QUESTIONS.length,
    arScenarioCount: AR_CALLING_SCENARIOS.length,
  };
}
