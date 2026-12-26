import { GoogleGenAI } from '@google/genai';
import {
  ALL_TUTOR_SOURCE_TYPES,
  retrieveTutorKnowledge,
} from '../src/utils/tutorRetrieval';
import {
  checkPromptSafety,
  TUTOR_SYSTEM_SAFETY_RULES,
} from '../src/utils/tutorSafety';
import type {
  AIProviderId,
  RetrievedKnowledgeChunk,
  SourceClassificationLabel,
  TutorAdminConfig,
  TutorAskRequest,
  TutorAskResponse,
  TutorErrorLogEntry,
  TutorExplanationLevel,
  TutorHealthResponse,
  TutorInteractionMode,
  TutorUsageSummary,
} from '../src/types/tutor';
import type { TutorGovernanceOverlay } from '../src/types/cms';

export interface TutorProviderInput {
  request: TutorAskRequest;
  chunks: RetrievedKnowledgeChunk[];
  hasSufficientEvidence: boolean;
  config: TutorAdminConfig;
}

export interface TutorProviderResult {
  reply: string;
  modelUsed?: string;
  providerUsed: 'gemini' | 'demo-local';
}

export interface TutorProvider {
  readonly id: AIProviderId;
  readonly label: string;
  isConfigured(): boolean;
  generateAnswer(input: TutorProviderInput): Promise<TutorProviderResult>;
}

const MODE_INSTRUCTIONS: Record<TutorInteractionMode, string> = {
  'explain-concept': 'Explain the concept clearly with definition, why it matters in RCM, and key points.',
  'simple-english': 'Use very simple, everyday English. Avoid jargon or immediately explain any acronym in plain words.',
  'compare-concepts': 'Compare the related concepts side-by-side (purpose, timing, examples, and key differences).',
  'explain-workflow': 'Lay out the end-to-end step-by-step workflow in chronological order.',
  'practical-example': 'Provide one concise, clearly labeled FICTIONAL practical example walkthrough (never real patient info).',
  'learning-plan': 'Give a focused, step-by-step learning plan grounded in Academy lessons, labs, and assessments.',
  'assessment-review': 'Explain why a misconception or quiz mistake happens and how to remember the accurate concept.',
  'recommend-lessons': 'Recommend the best next Academy lessons, glossary terms, simulations, and assessments based strictly on provided sources and learner context.',
  'interview-prep': 'Coach the learner for an interview question covering what interviewers test, key concepts, and common mistakes—without guaranteeing hiring.',
  'terminology': 'Define the medical billing terminology/abbreviation cleanly, including pronunciation/full form when present in sources.',
  'revision-summary': 'Provide a crisp revision summary with 4–6 bullet takeaways for fast review.',
  'revision-questions': 'Generate 3 short educational self-check revision questions grounded strictly in the retrieved excerpts, followed by concise answer hints.',
};

const LEVEL_INSTRUCTIONS: Record<TutorExplanationLevel, string> = {
  simple: 'Level: Simple English (complete beginner, zero prior healthcare experience).',
  beginner: 'Level: Beginner (introductory terminology with clear explanations).',
  intermediate: 'Level: Intermediate (operational workflow awareness and practical connections).',
  professional: 'Level: Professional (structured operational, compliance, and cross-team nuance).',
  expert: 'Level: Expert (systems-level perspective, governance, edge cases, and policy caveats).',
};

function buildRecommendedLinks(chunks: RetrievedKnowledgeChunk[]) {
  const seen = new Set<string>();
  const links: TutorAskResponse['recommendedLinks'] = [];
  for (const c of chunks) {
    if (seen.has(c.routeOrUrl)) continue;
    seen.add(c.routeOrUrl);
    let kind: TutorAskResponse['recommendedLinks'][number]['kind'] = 'lesson';
    if (c.sourceType === 'glossary') kind = 'glossary';
    else if (c.sourceType === 'training-simulation') kind = 'simulation';
    else if (c.sourceType === 'assessment') kind = 'assessment';
    else if (c.sourceType === 'career-resource') kind = 'career';
    links.push({ label: c.title, to: c.routeOrUrl, kind });
    if (links.length >= 5) break;
  }
  return links;
}

function buildFollowUps(mode: TutorInteractionMode, topicHint: string): string[] {
  const cleanHint = topicHint.slice(0, 60);
  const base = [
    `Explain ${cleanHint} more simply`,
    `Give a fictional practical example of ${cleanHint}`,
    `Create 3 revision questions about ${cleanHint}`,
  ];
  if (mode === 'explain-concept') {
    base.push(`Show the step-by-step workflow for ${cleanHint}`);
  } else {
    base.push(`Recommend the next lesson after ${cleanHint}`);
  }
  return base.slice(0, 4);
}

function deriveSourceLabels(
  chunks: RetrievedKnowledgeChunk[],
  mode: TutorInteractionMode
): SourceClassificationLabel[] {
  const set = new Set<SourceClassificationLabel>();
  for (const c of chunks) set.add(c.classification);
  if (mode === 'practical-example') set.add('Illustrative Example');
  if (set.size === 0) set.add('General Explanation');
  return Array.from(set);
}

// Lazily instantiated server-side Gemini client (never exported to client)
let cachedAiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  if (!cachedAiClient) {
    cachedAiClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedAiClient;
}

export class GeminiTutorProvider implements TutorProvider {
  readonly id: AIProviderId = 'gemini';
  readonly label = 'Gemini (Server-Side Interactions API)';

  isConfigured(): boolean {
    return Boolean(process.env.GEMINI_API_KEY?.trim());
  }

  async generateAnswer(input: TutorProviderInput): Promise<TutorProviderResult> {
    const ai = getGeminiClient();
    if (!ai) {
      throw new Error('GEMINI_API_KEY is not configured on the server.');
    }

    const { request, chunks, hasSufficientEvidence, config } = input;
    const contextBlock =
      chunks.length > 0
        ? chunks
            .map(
              (c, idx) =>
                `[Source ${idx + 1} | ID: ${c.internalId} | Type: ${c.sourceType} | Status: ${c.verificationStatus} | Jurisdiction: ${c.jurisdiction}${c.lastVerifiedDate ? ` | Last Verified: ${c.lastVerifiedDate}` : ''}]\nTitle: ${c.title}\nClassification: ${c.classification}\nExcerpt: ${c.excerpt}`
            )
            .join('\n\n')
        : 'No matching excerpts were found in the current Academy knowledge base.';

    const learnerCtx = request.learnerContext;
    const learnerLines: string[] = [];
    if (learnerCtx?.completedLessonTitles?.length) {
      learnerLines.push(`Completed lessons: ${learnerCtx.completedLessonTitles.slice(0, 8).join(', ')}`);
    }
    if (learnerCtx?.selectedPathwayTitle) {
      learnerLines.push(`Selected career pathway: ${learnerCtx.selectedPathwayTitle}`);
    }
    if (learnerCtx?.savedRoleTitles?.length) {
      learnerLines.push(`Saved career interests: ${learnerCtx.savedRoleTitles.slice(0, 5).join(', ')}`);
    }
    if (learnerCtx?.assessmentSummary?.length) {
      learnerLines.push(`Assessment performance: ${learnerCtx.assessmentSummary.slice(0, 5).join('; ')}`);
    }
    if (learnerCtx?.trainingLabSummary?.length) {
      learnerLines.push(`Training Lab performance: ${learnerCtx.trainingLabSummary.slice(0, 5).join('; ')}`);
    }
    if (learnerCtx?.weakTopics?.length) {
      learnerLines.push(`Identified focus/gap areas: ${learnerCtx.weakTopics.slice(0, 5).join(', ')}`);
    }
    if (learnerCtx?.bookmarkedItems?.length) {
      learnerLines.push(`Bookmarked/saved terms: ${learnerCtx.bookmarkedItems.slice(0, 6).join(', ')}`);
    }

    const systemInstruction = [
      TUTOR_SYSTEM_SAFETY_RULES,
      LEVEL_INSTRUCTIONS[request.level],
      MODE_INSTRUCTIONS[request.mode],
      request.jurisdiction !== 'auto'
        ? `Target jurisdiction filter: ${request.jurisdiction}. Clearly note if any excerpt comes from another jurisdiction.`
        : 'Jurisdiction mode: Auto-detect from question and explicitly label US vs. global scope.',
      hasSufficientEvidence
        ? 'Ground every factual claim in the provided Academy Source excerpts. Reference source titles inline (e.g., "[Source 1: Title]") without fabricating URLs or extra codes.'
        : 'IMPORTANT: The Academy knowledge base does NOT contain strong verified support for this exact question. Explicitly state that limitation first, share only safe high-level orientation if appropriate, and do NOT invent citations, code descriptions, or payer policies.',
      config.customTutorInstructions.trim()
        ? `Additional editorial guidance:\n${config.customTutorInstructions.trim()}`
        : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    const recentTurns = (request.history ?? [])
      .slice(-6)
      .map((t) => `${t.role === 'user' ? 'Learner' : 'Tutor'}: ${t.text.slice(0, 600)}`)
      .join('\n');

    const promptText = [
      `=== RETRIEVED ACADEMY KNOWLEDGE ===\n${contextBlock}`,
      learnerLines.length > 0
        ? `\n=== OPTIONAL LEARNER CONTEXT (DO NOT ASSUME UNSTATED MASTERY) ===\n${learnerLines.join('\n')}`
        : '',
      recentTurns ? `\n=== RECENT CONVERSATION ===\n${recentTurns}` : '',
      `\n=== CURRENT LEARNER QUESTION ===\n${request.message}`,
    ]
      .filter(Boolean)
      .join('\n');

    const GEMINI_TIMEOUT_MS = 20_000;
    let timeoutHandle: ReturnType<typeof setTimeout> | undefined;
    const interaction = await Promise.race([
      ai.interactions.create({
        model: config.geminiModel,
        input: promptText,
        system_instruction: systemInstruction,
        store: false,
      }),
      new Promise<never>((_, reject) => {
        timeoutHandle = setTimeout(() => {
          reject(new Error('Gemini request timed out after 20 seconds.'));
        }, GEMINI_TIMEOUT_MS);
      }),
    ]).finally(() => {
      if (timeoutHandle) clearTimeout(timeoutHandle);
    });

    const output = (interaction.output_text ?? '').trim();
    if (!output) {
      throw new Error('The AI provider returned an empty response.');
    }

    return {
      reply: output,
      modelUsed: config.geminiModel,
      providerUsed: 'gemini',
    };
  }
}

export class DemoLocalTutorProvider implements TutorProvider {
  readonly id: AIProviderId = 'demo-local';
  readonly label = 'Local Grounded Demo Mode (No Live LLM)';

  isConfigured(): boolean {
    return true;
  }

  async generateAnswer(input: TutorProviderInput): Promise<TutorProviderResult> {
    const { request, chunks, hasSufficientEvidence } = input;
    if (!hasSufficientEvidence || chunks.length === 0) {
      return {
        providerUsed: 'demo-local',
        modelUsed: 'retrieval-only-demo',
        reply: [
          'DEMO MODE (No Live AI Model Active):',
          '',
          'I searched the Global RCM Academy knowledge base, but there is not enough verified content matching your exact question to answer reliably.',
          '',
          'Try asking about core Academy topics such as Medical Billing, Revenue Cycle Management, Eligibility vs. Benefits, Clean Claims, Claim Rejections vs. Denials, CARC/RARC, EOB/ERA, Payment Posting, Prior Authorization, or Career Pathways.',
        ].join('\n'),
      };
    }

    const lines = [
      `DEMO MODE — Retrieval-Only Preview (${request.level} level · ${request.mode})`,
      '',
      'A live language model is currently turned off in Admin AI settings, so below are grounded excerpts directly from the Academy knowledge base:',
      '',
      ...chunks.slice(0, 3).map(
        (c, i) =>
          `${i + 1}. ${c.title} [${c.classification} · ${c.verificationStatus} · ${c.jurisdiction}]\n${c.excerpt}`
      ),
      '',
      'Note: Educational content only—never official payer policy, legal advice, or guaranteed reimbursement guidance.',
    ];

    return {
      providerUsed: 'demo-local',
      modelUsed: 'retrieval-only-demo',
      reply: lines.join('\n'),
    };
  }
}

const PROVIDERS: Record<AIProviderId, TutorProvider> = {
  gemini: new GeminiTutorProvider(),
  'demo-local': new DemoLocalTutorProvider(),
};

// In-memory runtime configuration, usage stats, error logs, and rate limiter
let adminConfig: TutorAdminConfig = {
  activeProvider: process.env.GEMINI_API_KEY?.trim() ? 'gemini' : 'demo-local',
  geminiModel: 'gemini-helium',
  enabledSources: [...ALL_TUTOR_SOURCE_TYPES],
  verifiedOnly: false,
  rateLimitPerMinute: 20,
  customTutorInstructions: '',
  updatedAt: new Date().toISOString(),
};

const usageSummary: TutorUsageSummary = {
  totalRequests: 0,
  liveGeminiRequests: 0,
  demoRequests: 0,
  safetyRefusals: 0,
  rateLimitedCount: 0,
  approxInputChars: 0,
  approxOutputChars: 0,
};

const errorLogs: TutorErrorLogEntry[] = [];
const rateBuckets = new Map<string, number[]>();

let governanceOverlay: TutorGovernanceOverlay = {
  excludedRecordIds: [],
  verifiedRecordIds: [],
  archivedSourceIds: [],
  lastReindexedAt: new Date().toISOString(),
  sourceNote: 'Default baseline — no CMS overrides pushed yet.',
};

export function applyCmsGovernanceOverlay(overlay: Partial<TutorGovernanceOverlay>) {
  const excludedRecordIds = Array.isArray(overlay.excludedRecordIds)
    ? overlay.excludedRecordIds.filter((id): id is string => typeof id === 'string').slice(0, 500)
    : [];
  const verifiedRecordIds = Array.isArray(overlay.verifiedRecordIds)
    ? overlay.verifiedRecordIds.filter((id): id is string => typeof id === 'string').slice(0, 500)
    : [];
  const archivedSourceIds = Array.isArray(overlay.archivedSourceIds)
    ? overlay.archivedSourceIds.filter((id): id is string => typeof id === 'string').slice(0, 200)
    : [];

  governanceOverlay = {
    excludedRecordIds: Array.from(new Set([...excludedRecordIds, ...archivedSourceIds])),
    verifiedRecordIds: Array.from(new Set(verifiedRecordIds)),
    archivedSourceIds: Array.from(new Set(archivedSourceIds)),
    lastReindexedAt: new Date().toISOString(),
    sourceNote: typeof overlay.sourceNote === 'string' ? overlay.sourceNote.slice(0, 200) : 'Synced from Admin CMS.',
  };

  return {
    excludedCount: governanceOverlay.excludedRecordIds.length,
    verifiedCount: governanceOverlay.verifiedRecordIds.length,
    archivedSourcesCount: governanceOverlay.archivedSourceIds.length,
    lastReindexedAt: governanceOverlay.lastReindexedAt,
  };
}

export function getCmsGovernanceStatus() {
  return {
    excludedCount: governanceOverlay.excludedRecordIds.length,
    verifiedCount: governanceOverlay.verifiedRecordIds.length,
    archivedSourcesCount: governanceOverlay.archivedSourceIds.length,
    lastReindexedAt: governanceOverlay.lastReindexedAt,
    sourceNote: governanceOverlay.sourceNote,
  };
}

function pushErrorLog(code: string, message: string, provider: string) {
  errorLogs.unshift({
    id: `err-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: new Date().toISOString(),
    code,
    message: message.slice(0, 220),
    provider,
  });
  if (errorLogs.length > 40) errorLogs.pop();
}

export function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const recent = (rateBuckets.get(clientKey) ?? []).filter((ts) => now - ts < windowMs);
  if (recent.length >= adminConfig.rateLimitPerMinute) {
    usageSummary.rateLimitedCount += 1;
    rateBuckets.set(clientKey, recent);
    return false;
  }
  recent.push(now);
  rateBuckets.set(clientKey, recent);
  return true;
}

export function getTutorHealth(): TutorHealthResponse {
  const geminiReady = PROVIDERS.gemini.isConfigured();
  let effectiveMode: TutorHealthResponse['effectiveMode'] = 'demo-local';
  let statusMessage = 'Running in clearly labeled Demo Mode (local Academy retrieval only).';

  if (adminConfig.activeProvider === 'gemini') {
    if (geminiReady) {
      effectiveMode = 'live-gemini';
      statusMessage = `Connected to server-side Gemini (${adminConfig.geminiModel}) grounded in Academy sources.`;
    } else {
      effectiveMode = 'unavailable';
      statusMessage = 'Gemini provider is selected, but GEMINI_API_KEY is not configured in server environment secrets.';
    }
  }

  return {
    activeProvider: adminConfig.activeProvider,
    effectiveMode,
    geminiConfigured: geminiReady,
    geminiModel: adminConfig.geminiModel,
    verifiedOnly: adminConfig.verifiedOnly,
    enabledSourcesCount: adminConfig.enabledSources.length,
    totalSourcesAvailable: ALL_TUTOR_SOURCE_TYPES.length,
    rateLimitPerMinute: adminConfig.rateLimitPerMinute,
    statusMessage,
  };
}

export function getTutorAdminState() {
  return {
    health: getTutorHealth(),
    config: adminConfig,
    usage: { ...usageSummary },
    errorLogs: [...errorLogs],
  };
}

const ALLOWED_MODELS = new Set(['gemini-helium', 'gemini-3.5-flash-lite']);
const ALLOWED_PROVIDERS = new Set<AIProviderId>(['gemini', 'demo-local']);
const ALLOWED_SOURCES = new Set<string>(ALL_TUTOR_SOURCE_TYPES);

export function updateTutorAdminConfig(raw: Partial<TutorAdminConfig>): TutorAdminConfig {
  const nextProvider =
    raw.activeProvider && ALLOWED_PROVIDERS.has(raw.activeProvider)
      ? raw.activeProvider
      : adminConfig.activeProvider;
  const nextModel =
    raw.geminiModel && ALLOWED_MODELS.has(raw.geminiModel)
      ? raw.geminiModel
      : adminConfig.geminiModel;
  const nextSources = Array.isArray(raw.enabledSources)
    ? raw.enabledSources.filter((s) => ALLOWED_SOURCES.has(s))
    : adminConfig.enabledSources;
  const nextRate =
    typeof raw.rateLimitPerMinute === 'number' && Number.isFinite(raw.rateLimitPerMinute)
      ? Math.max(5, Math.min(120, Math.round(raw.rateLimitPerMinute)))
      : adminConfig.rateLimitPerMinute;
  const nextInstructions =
    typeof raw.customTutorInstructions === 'string'
      ? raw.customTutorInstructions.slice(0, 1200)
      : adminConfig.customTutorInstructions;

  adminConfig = {
    activeProvider: nextProvider,
    geminiModel: nextModel,
    enabledSources: nextSources.length > 0 ? nextSources : [...ALL_TUTOR_SOURCE_TYPES],
    verifiedOnly: typeof raw.verifiedOnly === 'boolean' ? raw.verifiedOnly : adminConfig.verifiedOnly,
    rateLimitPerMinute: nextRate,
    customTutorInstructions: nextInstructions,
    updatedAt: new Date().toISOString(),
  };

  return adminConfig;
}

export async function handleTutorAsk(request: TutorAskRequest): Promise<TutorAskResponse> {
  usageSummary.totalRequests += 1;
  usageSummary.lastRequestAt = new Date().toISOString();

  // 1. Server-side PHI & clinical-advice safety guardrail
  const safety = checkPromptSafety(request.message);
  if (safety.blocked) {
    usageSummary.safetyRefusals += 1;
    return {
      ok: true,
      reply: safety.reason ?? 'Request declined by privacy and educational safety policy.',
      providerUsed: 'safety-block',
      groundedStatus: 'safety-refusal',
      sources: [],
      sourceLabels: ['General Explanation'],
      followUpSuggestions: [
        'What are the three main stages of the revenue cycle?',
        'How is a claim rejection different from a claim denial?',
        'What does HIPAA privacy require when sending records to payers?',
      ],
      recommendedLinks: [
        { label: 'Lesson: What Is Medical Billing?', to: '/lessons/what-is-medical-billing', kind: 'lesson' },
      ],
      tokenEstimate: { inputChars: request.message.length, outputChars: (safety.reason ?? '').length },
      notice: `Blocked signals: ${safety.matchedSignals.join(', ')}`,
    };
  }

  // 2. Grounded retrieval across active Academy sources (honoring CMS governance exclusions)
  const retrieval = retrieveTutorKnowledge(request.message, {
    enabledSources: adminConfig.enabledSources,
    verifiedOnly: adminConfig.verifiedOnly,
    jurisdiction: request.jurisdiction,
    topK: 6,
    excludedRecordIds: governanceOverlay.excludedRecordIds,
    verifiedRecordIds: governanceOverlay.verifiedRecordIds,
  });

  const sourceLabels = deriveSourceLabels(retrieval.chunks, request.mode);
  const recommendedLinks = buildRecommendedLinks(retrieval.chunks);
  const topicHint = retrieval.chunks[0]?.title.split(':')[0] ?? 'this RCM topic';
  const followUpSuggestions = buildFollowUps(request.mode, topicHint);

  // 3. Check selected provider availability honestly — fall back to retrieval-only excerpts if live AI is unavailable
  const provider = PROVIDERS[adminConfig.activeProvider];
  if (adminConfig.activeProvider === 'gemini' && !provider.isConfigured()) {
    pushErrorLog('CONFIG_MISSING', 'GEMINI_API_KEY is not configured in server environment.', 'gemini');
    const fallback = await PROVIDERS['demo-local'].generateAnswer({
      request,
      chunks: retrieval.chunks,
      hasSufficientEvidence: retrieval.hasSufficientEvidence,
      config: adminConfig,
    });
    usageSummary.demoRequests += 1;
    const inputChars = request.message.length + retrieval.chunks.reduce((s, c) => s + c.excerpt.length, 0);
    return {
      ok: true,
      reply: fallback.reply,
      providerUsed: 'demo-local',
      modelUsed: 'retrieval-only-fallback',
      groundedStatus: retrieval.hasSufficientEvidence ? 'grounded' : 'insufficient-evidence',
      sources: retrieval.chunks,
      sourceLabels,
      followUpSuggestions,
      recommendedLinks,
      tokenEstimate: { inputChars, outputChars: fallback.reply.length },
      notice: 'Live AI unavailable — showing grounded Academy retrieval excerpts only.',
    };
  }

  // 4. Execute provider call (with honest retrieval-only fallback on upstream failure)
  try {
    const result = await provider.generateAnswer({
      request,
      chunks: retrieval.chunks,
      hasSufficientEvidence: retrieval.hasSufficientEvidence,
      config: adminConfig,
    });

    if (result.providerUsed === 'gemini') usageSummary.liveGeminiRequests += 1;
    else usageSummary.demoRequests += 1;

    const inputChars = request.message.length + retrieval.chunks.reduce((s, c) => s + c.excerpt.length, 0);
    const outputChars = result.reply.length;
    usageSummary.approxInputChars += inputChars;
    usageSummary.approxOutputChars += outputChars;

    return {
      ok: true,
      reply: result.reply,
      providerUsed: result.providerUsed,
      modelUsed: result.modelUsed,
      groundedStatus: retrieval.hasSufficientEvidence ? 'grounded' : 'insufficient-evidence',
      sources: retrieval.chunks,
      sourceLabels,
      followUpSuggestions,
      recommendedLinks,
      tokenEstimate: { inputChars, outputChars },
    };
  } catch (err) {
    const rawMsg = err instanceof Error ? err.message : 'Unknown upstream AI error';
    const safeMsg = rawMsg.includes('429')
      ? 'Rate limit or quota reached on the live AI provider. Showing grounded Academy excerpts instead.'
      : rawMsg.includes('403') || rawMsg.includes('API_KEY')
        ? 'The live AI provider rejected the server key. Showing grounded Academy excerpts instead.'
        : 'The live AI provider is temporarily unavailable. Showing grounded Academy excerpts instead.';
    pushErrorLog('PROVIDER_ERROR', safeMsg, provider.id);
    const fallback = await PROVIDERS['demo-local'].generateAnswer({
      request,
      chunks: retrieval.chunks,
      hasSufficientEvidence: retrieval.hasSufficientEvidence,
      config: adminConfig,
    });
    usageSummary.demoRequests += 1;
    const inputChars = request.message.length + retrieval.chunks.reduce((s, c) => s + c.excerpt.length, 0);
    return {
      ok: true,
      reply: `${safeMsg}\n\n${fallback.reply}`,
      providerUsed: 'demo-local',
      modelUsed: 'retrieval-only-fallback',
      groundedStatus: retrieval.hasSufficientEvidence ? 'grounded' : 'insufficient-evidence',
      sources: retrieval.chunks,
      sourceLabels,
      followUpSuggestions,
      recommendedLinks,
      tokenEstimate: { inputChars, outputChars: fallback.reply.length + safeMsg.length },
      notice: 'Upstream provider fallback — grounded Academy excerpts returned without fabricated AI text.',
    };
  }
}
