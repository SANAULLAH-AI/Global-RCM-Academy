import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  MessageSquarePlus,
  Send,
  ShieldCheck,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Trash2,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PageContainer } from '../components/ui/PageContainer';
import { INITIAL_ASSESSMENTS } from '../data/assessments';
import { DETAILED_CAREER_PATHWAYS } from '../data/career';
import { LEARNING_ENGINE_LESSONS } from '../data/lessons';
import { TRAINING_SIMULATIONS } from '../data/trainingLab';
import { useAssessmentStore } from '../hooks/useAssessmentStore';
import { useCareerStore } from '../hooks/useCareerStore';
import { useLabProgress } from '../hooks/useLabProgress';
import { useProgress } from '../hooks/useProgress';
import { useTutorStore } from '../hooks/useTutorStore';
import { ROUTES } from '../routes/routes';
import { checkPromptSafety } from '../utils/tutorSafety';
import { buildLearnerIntelligence } from '../utils/learnerIntelligence';
import type {
  TutorAskResponse,
  TutorExplanationLevel,
  TutorHealthResponse,
  TutorInteractionMode,
  TutorJurisdictionFilter,
  TutorLearnerContextSummary,
  TutorMessage,
} from '../types/tutor';

const TOPIC_STARTERS: { category: string; mode: TutorInteractionMode; prompt: string }[] = [
  { category: 'Foundations', mode: 'explain-concept', prompt: 'Explain Medical Billing and why clean claims matter in RCM.' },
  { category: 'Simple English', mode: 'simple-english', prompt: 'Explain Revenue Cycle Management in simple everyday English.' },
  { category: 'Comparison', mode: 'compare-concepts', prompt: 'Compare claim rejection vs. claim denial.' },
  { category: 'Workflow', mode: 'explain-workflow', prompt: 'Walk through the complete healthcare revenue cycle workflow step by step.' },
  { category: 'Terminology', mode: 'terminology', prompt: 'What do CARC, RARC, EOB, and ERA mean?' },
  { category: 'Global Scope', mode: 'explain-concept', prompt: 'Do US billing rules like CMS-1500 and HIPAA apply internationally?' },
  { category: 'Interview Prep', mode: 'interview-prep', prompt: 'Help me prepare for an AR Caller interview question about steps before calling a payer.' },
  { category: 'Study Guidance', mode: 'recommend-lessons', prompt: 'Based on my progress, what lesson or simulation should I study next?' },
];

const QUICK_ACTIONS: { label: string; mode: TutorInteractionMode; prefix: string }[] = [
  { label: 'Explain more simply', mode: 'simple-english', prefix: 'Explain this more simply:' },
  { label: 'Give a practical example', mode: 'practical-example', prefix: 'Give a fictional practical example of:' },
  { label: 'Show a workflow', mode: 'explain-workflow', prefix: 'Show the step-by-step workflow for:' },
  { label: 'Compare concepts', mode: 'compare-concepts', prefix: 'Compare related concepts around:' },
  { label: 'Create revision questions', mode: 'revision-questions', prefix: 'Create 3 revision questions about:' },
  { label: 'Summarize this topic', mode: 'revision-summary', prefix: 'Summarize this topic concisely:' },
  { label: 'Show related glossary terms', mode: 'terminology', prefix: 'List key terminology and definitions for:' },
  { label: 'Recommend the next lesson', mode: 'recommend-lessons', prefix: 'Recommend the next lesson after:' },
];

const MODE_OPTIONS: { value: TutorInteractionMode; label: string }[] = [
  { value: 'explain-concept', label: 'Explain Concept' },
  { value: 'simple-english', label: 'Simple English' },
  { value: 'compare-concepts', label: 'Compare Concepts' },
  { value: 'explain-workflow', label: 'Explain RCM Workflow' },
  { value: 'practical-example', label: 'Fictional Example' },
  { value: 'learning-plan', label: 'Step-by-Step Study Plan' },
  { value: 'assessment-review', label: 'Explain Quiz/Mistake' },
  { value: 'recommend-lessons', label: 'Recommend Next Lessons' },
  { value: 'interview-prep', label: 'Interview Prep Coach' },
  { value: 'terminology', label: 'Terminology & Abbreviations' },
  { value: 'revision-summary', label: 'Revision Summary' },
  { value: 'revision-questions', label: 'Revision Questions' },
];

export function AssistantPage() {
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const isLearnerContext = pathname.startsWith('/learner');

  const {
    state: tutorState,
    activeConversation,
    startNewConversation,
    selectConversation,
    appendMessages,
    setMessageFeedback,
    deleteConversation,
    clearAllConversations,
    updatePersonalization,
  } = useTutorStore();

  const { progress } = useProgress();
  const { labState } = useLabProgress();
  const { state: assessmentState } = useAssessmentStore();
  const { state: careerState, roles } = useCareerStore();

  const [health, setHealth] = useState<TutorHealthResponse | null>(null);
  const [mode, setMode] = useState<TutorInteractionMode>('explain-concept');
  const [level, setLevel] = useState<TutorExplanationLevel>('beginner');
  const [jurisdiction, setJurisdiction] = useState<TutorJurisdictionFilter>('auto');
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lastTopic, setLastTopic] = useState('Revenue Cycle Management');
  const [clientWarning, setClientWarning] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const topicParam = searchParams.get('topic')?.trim();
    const modeParam = searchParams.get('mode')?.trim() as TutorInteractionMode | undefined;
    if (modeParam && MODE_OPTIONS.some((m) => m.value === modeParam)) {
      setMode(modeParam);
    }
    if (topicParam) {
      setDraft(`Explain "${topicParam}" based on the Academy lesson, key terms, and practical takeaways.`);
      setLastTopic(topicParam.slice(0, 60));
    }
  }, [searchParams]);

  useEffect(() => {
    fetch('/api/tutor/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: TutorHealthResponse | null) => {
        if (data) setHealth(data);
      })
      .catch(() => setHealth(null));
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConversation?.messages.length, sending]);

  // Build learner personalization context strictly honoring learner's privacy toggles
  const learnerContext = useMemo<Partial<TutorLearnerContextSummary>>(() => {
    const p = tutorState.personalization;
    const ctx: Partial<TutorLearnerContextSummary> = {};

    if (p.useCompletedLessons) {
      ctx.completedLessonTitles = progress.completedLessonIds
        .map((id) => LEARNING_ENGINE_LESSONS.find((l) => l.lessonId === id)?.title ?? id)
        .slice(0, 8);
    }
    if (p.useAssessmentResults) {
      ctx.assessmentSummary = assessmentState.completedAttempts.slice(0, 4).map((a) => {
        const title = INITIAL_ASSESSMENTS.find((x) => x.id === a.assessmentId)?.title ?? a.assessmentId;
        return `${title}: ${a.result?.percentage ?? 0}% (${a.result?.passed ? 'Passed' : 'Needs Review'})`;
      });
      const intel = buildLearnerIntelligence(progress, assessmentState, labState);
      if (intel.weakTopics.length > 0) {
        ctx.weakTopics = intel.weakTopics.map((w) => `${w.domainTitle}: ${w.topic}`).slice(0, 5);
      }
    }
    if (p.useTrainingLabScores) {
      ctx.trainingLabSummary = Object.values(labState.simulations)
        .filter((s) => s.attempts > 0)
        .slice(0, 4)
        .map((s) => {
          const title = TRAINING_SIMULATIONS.find((x) => x.id === s.simulationId)?.title ?? s.simulationId;
          return `${title}: best ${s.bestScore}%`;
        });
    }
    if (p.useCareerPathway) {
      const pw = DETAILED_CAREER_PATHWAYS.find((x) => x.id === careerState.selectedPathwayId);
      if (pw) ctx.selectedPathwayTitle = pw.title;
      ctx.savedRoleTitles = careerState.savedRoleIds
        .map((id) => roles.find((r) => r.id === id)?.title ?? id)
        .slice(0, 4);
    }
    if (p.useBookmarksAndGlossary) {
      ctx.bookmarkedItems = progress.bookmarkedIds.slice(0, 6);
    }
    return ctx;
  }, [tutorState.personalization, progress, assessmentState, labState, careerState, roles]);

  const sendMessage = async (
    text: string,
    overrideMode?: TutorInteractionMode
  ) => {
    const trimmed = text.trim();
    if (!trimmed || sending) return;

    const chosenMode = overrideMode ?? mode;
    setClientWarning(null);

    // Pre-send client PHI warning (server also enforces authoritatively)
    const preCheck = checkPromptSafety(trimmed);
    const convId = activeConversation?.id ?? startNewConversation(trimmed);
    const nowIso = new Date().toISOString();

    const userMsg: TutorMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      createdAt: nowIso,
      mode: chosenMode,
      level,
      jurisdiction,
    };

    if (preCheck.blocked) {
      setClientWarning('Sensitive information detected and blocked before leaving your browser.');
      appendMessages(
        convId,
        [
          userMsg,
          {
            id: `a-${Date.now() + 1}`,
            role: 'assistant',
            text: preCheck.reason ?? 'Please remove sensitive personal or patient information.',
            createdAt: new Date().toISOString(),
            providerUsed: 'safety-block',
            groundedStatus: 'safety-refusal',
          },
        ],
        trimmed
      );
      setDraft('');
      return;
    }

    setLastTopic(trimmed.replace(/^(Explain|Compare|Summarize|Show|Give|Create|Recommend).*?:\s*/i, '').slice(0, 60));
    setDraft('');
    setSending(true);

    const priorHistory = (activeConversation?.messages ?? [])
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    try {
      const resp = await fetch('/api/tutor/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          mode: chosenMode,
          level,
          jurisdiction,
          history: priorHistory,
          learnerContext,
        }),
      });

      const data = (await resp.json()) as TutorAskResponse;
      const assistantMsg: TutorMessage = {
        id: `a-${Date.now() + 1}`,
        role: 'assistant',
        text: data.reply || 'Unable to generate a grounded response right now.',
        createdAt: new Date().toISOString(),
        mode: chosenMode,
        level,
        jurisdiction,
        providerUsed: data.providerUsed,
        modelUsed: data.modelUsed,
        groundedStatus: data.groundedStatus,
        sources: data.sources,
        sourceLabels: data.sourceLabels,
        followUpSuggestions: data.followUpSuggestions,
        recommendedLinks: data.recommendedLinks,
        tokenEstimate: data.tokenEstimate,
      };
      appendMessages(convId, [userMsg, assistantMsg], trimmed);
    } catch {
      appendMessages(
        convId,
        [
          userMsg,
          {
            id: `a-${Date.now() + 1}`,
            role: 'assistant',
            text: 'Could not reach the Academy AI Tutor server endpoint. Please verify the development server is running and try again.',
            createdAt: new Date().toISOString(),
            providerUsed: 'unavailable',
            groundedStatus: 'provider-error',
          },
        ],
        trimmed
      );
    } finally {
      setSending(false);
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted iframes
    }
  };

  const statusTone =
    health?.effectiveMode === 'live-gemini'
      ? 'text-[#0F766E]'
      : health?.effectiveMode === 'demo-local'
        ? 'text-[#B45309]'
        : 'text-[#64748B]';

  return (
    <div className="py-8 lg:py-10">
      <PageContainer width="wide">
        <Breadcrumbs
          items={[
            {
              label: isLearnerContext ? 'Workspace' : 'Home',
              to: isLearnerContext ? ROUTES.learnerDashboard : ROUTES.home,
            },
            { label: 'AI Tutor' },
          ]}
        />

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-[#E2E8F0] pb-5">
          <div className="max-w-3xl">
            <p className={`text-xs font-semibold flex items-center gap-1.5 ${statusTone}`}>
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {health?.effectiveMode === 'live-gemini'
                  ? `Live Grounded AI · Server-Side Gemini (${health.geminiModel})`
                  : health?.effectiveMode === 'demo-local'
                    ? 'Demo Mode · Local Academy Retrieval Only (No Live LLM)'
                    : 'AI Tutor · Checking Provider Status'}
              </span>
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#0B1F3A]">
              AI Tutor &amp; Personalized Learning Assistant
            </h1>
            <p className="mt-1.5 text-sm text-[#475569]">
              Grounded strictly in Global RCM Academy lessons, glossary terms, taxonomy concepts, simulations, assessments, career resources, and reference library entries.
            </p>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => startNewConversation('New Study Session')}
            className="shrink-0"
          >
            <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
            <span>New Conversation</span>
          </Button>
        </div>

        {/* Privacy, Open Access & Limits Banner */}
        <div className="mt-5 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 flex items-start gap-2.5 text-xs text-[#92400E]">
          <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Open Access, Limits &amp; Privacy Notice:</strong> No login is required to ask educational questions. Anonymous usage is rate-limited ({health?.rateLimitPerMinute ?? 20} requests/min, max 2,000 characters) and is not unlimited; if live AI is temporarily unavailable, grounded retrieval-only excerpts are returned. Do not enter real patient names, DOBs, SSNs, insurance/member IDs, MRNs, claim IDs, or medical records. Conversations save locally in this browser (<span className="font-mono">global-rcm-academy-tutor-v1</span>) and do not sync across devices.
          </p>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Left Sidebar: Conversations, Personalization, Starters */}
          <aside className="lg:col-span-4 xl:col-span-3 space-y-5">
            {/* Conversations */}
            <Card padding="sm" className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xs font-semibold uppercase tracking-wide text-[#0B1F3A]">
                  Conversations ({tutorState.conversations.length})
                </h2>
                {tutorState.conversations.length > 0 && (
                  <button
                    type="button"
                    onClick={clearAllConversations}
                    className="text-[11px] font-medium text-[#991B1B] hover:underline cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
              </div>
              {tutorState.conversations.length === 0 ? (
                <p className="text-xs text-[#64748B]">
                  No saved conversations yet. Start by asking a question or selecting a starter below.
                </p>
              ) : (
                <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
                  {tutorState.conversations.map((conv) => {
                    const isActive = activeConversation?.id === conv.id;
                    return (
                      <div
                        key={conv.id}
                        className={`flex items-center justify-between gap-2 rounded-md px-2.5 py-2 text-xs ${
                          isActive
                            ? 'bg-[#0B1F3A] text-white'
                            : 'bg-[#F8FAFC] text-[#334155] hover:bg-[#E2E8F0]/70'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => selectConversation(conv.id)}
                          className="truncate text-left flex-1 cursor-pointer font-medium"
                        >
                          {conv.title}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteConversation(conv.id)}
                          aria-label={`Delete conversation ${conv.title}`}
                          className={`shrink-0 cursor-pointer ${
                            isActive ? 'text-[#CBD5E1] hover:text-white' : 'text-[#94A3B8] hover:text-[#991B1B]'
                          }`}
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>

            {/* Personalization Context Controls */}
            <Card padding="sm" className="space-y-2.5">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-[#0B1F3A]">
                Learning Context Shared
              </h2>
              <p className="text-[11px] text-[#64748B]">
                Choose which local progress signals help tailor recommendations:
              </p>
              {([
                ['useCompletedLessons', 'Completed lessons'],
                ['useAssessmentResults', 'Assessment scores & gaps'],
                ['useTrainingLabScores', 'Training Lab scores'],
                ['useCareerPathway', 'Career pathway & saved roles'],
                ['useBookmarksAndGlossary', 'Saved bookmarks'],
              ] as const).map(([key, label]) => (
                <label key={key} className="flex items-center gap-2 text-xs text-[#334155] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={tutorState.personalization[key]}
                    onChange={(e) => updatePersonalization({ [key]: e.target.checked })}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </Card>

            {/* Topic-Based Starters */}
            <Card padding="sm" className="space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-[#0B1F3A]">
                Topic Starters
              </h2>
              <div className="space-y-1.5">
                {TOPIC_STARTERS.map((s) => (
                  <button
                    key={s.prompt}
                    type="button"
                    onClick={() => {
                      setMode(s.mode);
                      void sendMessage(s.prompt, s.mode);
                    }}
                    className="w-full text-left rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-2 hover:border-[#0F766E] transition-colors cursor-pointer"
                  >
                    <p className="text-[10px] font-semibold text-[#0F766E]">{s.category}</p>
                    <p className="text-xs text-[#0B1F3A] leading-snug mt-0.5">{s.prompt}</p>
                  </button>
                ))}
              </div>
            </Card>
          </aside>

          {/* Main Chat Workspace */}
          <section className="lg:col-span-8 xl:col-span-9 flex flex-col rounded-lg border border-[#E2E8F0] bg-white overflow-hidden min-h-[640px]">
            {/* Top Controls: Mode, Level, Jurisdiction */}
            <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] p-3.5 grid gap-3 sm:grid-cols-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                  Interaction Mode
                </label>
                <select
                  value={mode}
                  onChange={(e) => setMode(e.target.value as TutorInteractionMode)}
                  className="w-full rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#0F172A]"
                >
                  {MODE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                  Explanation Level
                </label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value as TutorExplanationLevel)}
                  className="w-full rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#0F172A]"
                >
                  <option value="simple">Simple English</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="professional">Professional</option>
                  <option value="expert">Expert</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                  Jurisdiction Scope
                </label>
                <select
                  value={jurisdiction}
                  onChange={(e) => setJurisdiction(e.target.value as TutorJurisdictionFilter)}
                  className="w-full rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#0F172A]"
                >
                  <option value="auto">Auto-detect (Label Clearly)</option>
                  <option value="United States">United States RCM</option>
                  <option value="Global">Global Foundations</option>
                  <option value="Comparative">Comparative Systems</option>
                  <option value="International">International</option>
                </select>
              </div>
            </div>

            {/* Message Thread */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {(!activeConversation || activeConversation.messages.length === 0) && (
                <div className="max-w-xl mx-auto text-center py-12 space-y-4">
                  <BookOpen className="mx-auto h-8 w-8 text-[#0F766E]" aria-hidden="true" />
                  <h2 className="text-xl font-semibold text-[#0B1F3A]">
                    Ask a grounded RCM question
                  </h2>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    Every answer searches the Academy’s lessons, glossary, taxonomy, simulations, assessments, career guides, and reference library first—attaching transparent source citations and disclosing gaps honestly.
                  </p>
                </div>
              )}

              {activeConversation?.messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[92%] sm:max-w-[85%] rounded-lg p-4 text-sm leading-relaxed space-y-3 ${
                        isUser
                          ? 'bg-[#0B1F3A] text-white'
                          : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A]'
                      }`}
                    >
                      {/* Assistant metadata pills */}
                      {!isUser && (
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#64748B]">
                          <span className="font-semibold text-[#0F766E]">
                            {msg.providerUsed === 'gemini'
                              ? `Gemini (${msg.modelUsed})`
                              : msg.providerUsed === 'demo-local'
                                ? 'Demo Mode (Retrieval Only)'
                                : msg.providerUsed === 'safety-block'
                                  ? 'Safety Guardrail'
                                  : 'Provider Unavailable'}
                          </span>
                          {msg.groundedStatus === 'insufficient-evidence' && (
                            <span className="font-medium text-[#B45309]">
                              · Limited Academy evidence
                            </span>
                          )}
                          {msg.sourceLabels?.map((lbl) => (
                            <span
                              key={lbl}
                              className="rounded bg-white border border-[#CBD5E1] px-1.5 py-0.5 text-[10px] text-[#334155]"
                            >
                              {lbl}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="whitespace-pre-line">{msg.text}</div>

                      {/* Retrieved Sources */}
                      {!isUser && msg.sources && msg.sources.length > 0 && (
                        <div className="border-t border-[#E2E8F0] pt-3 space-y-2">
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#475569]">
                            Retrieved Academy Sources ({msg.sources.length})
                          </p>
                          <div className="grid gap-1.5 sm:grid-cols-2">
                            {msg.sources.map((src) => (
                              <Link
                                key={src.internalId}
                                to={src.routeOrUrl}
                                className="rounded border border-[#E2E8F0] bg-white px-2.5 py-1.5 hover:border-[#0F766E] transition-colors text-[11px]"
                              >
                                <p className="font-semibold text-[#0B1F3A] truncate">{src.title}</p>
                                <p className="text-[#64748B] truncate">
                                  {src.verificationStatus} · {src.jurisdiction}
                                  {src.lastVerifiedDate ? ` · ${src.lastVerifiedDate}` : ''}
                                </p>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Recommended Quick Links */}
                      {!isUser && msg.recommendedLinks && msg.recommendedLinks.length > 0 && (
                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs pt-1">
                          {msg.recommendedLinks.slice(0, 3).map((lnk) => (
                            <Link
                              key={lnk.to}
                              to={lnk.to}
                              className="inline-flex items-center gap-1 font-medium text-[#0F766E] hover:underline"
                            >
                              <span>{lnk.label}</span>
                              <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                            </Link>
                          ))}
                        </div>
                      )}

                      {/* Follow-up suggestions */}
                      {!isUser && msg.followUpSuggestions && msg.followUpSuggestions.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {msg.followUpSuggestions.map((fu) => (
                            <button
                              key={fu}
                              type="button"
                              onClick={() => void sendMessage(fu)}
                              className="rounded border border-[#CBD5E1] bg-white px-2.5 py-1 text-[11px] text-[#334155] hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer"
                            >
                              {fu}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Copy & Feedback Controls */}
                      {!isUser && (
                        <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#E2E8F0] text-[11px] text-[#64748B]">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => void handleCopy(msg.id, msg.text)}
                              className="inline-flex items-center gap-1 hover:text-[#0B1F3A] cursor-pointer"
                            >
                              {copiedId === msg.id ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-[#0F766E]" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                          {activeConversation && (
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                aria-label="Mark response helpful"
                                onClick={() => setMessageFeedback(activeConversation.id, msg.id, 'helpful')}
                                className={`p-1 rounded cursor-pointer ${
                                  msg.feedback === 'helpful'
                                    ? 'bg-[#F0FDFA] text-[#0F766E]'
                                    : 'hover:text-[#0F766E]'
                                }`}
                              >
                                <ThumbsUp className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                aria-label="Mark response not helpful"
                                onClick={() => setMessageFeedback(activeConversation.id, msg.id, 'not-helpful')}
                                className={`p-1 rounded cursor-pointer ${
                                  msg.feedback === 'not-helpful'
                                    ? 'bg-[#FEF2F2] text-[#991B1B]'
                                    : 'hover:text-[#991B1B]'
                                }`}
                              >
                                <ThumbsDown className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {sending && (
                <div className="flex justify-start">
                  <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-xs text-[#475569]">
                    Retrieving Academy sources and preparing a grounded explanation…
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Interactive Quick Learning Actions */}
            <div className="border-t border-[#E2E8F0] bg-[#F8FAFC]/80 px-4 py-2 flex overflow-x-auto gap-1.5">
              {QUICK_ACTIONS.map((qa) => (
                <button
                  key={qa.label}
                  type="button"
                  onClick={() => {
                    setMode(qa.mode);
                    void sendMessage(`${qa.prefix} ${lastTopic}`, qa.mode);
                  }}
                  disabled={sending}
                  className="whitespace-nowrap rounded border border-[#CBD5E1] bg-white px-2.5 py-1 text-[11px] font-medium text-[#334155] hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer disabled:opacity-50"
                >
                  {qa.label}
                </button>
              ))}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(draft);
              }}
              className="border-t border-[#E2E8F0] p-4 bg-white space-y-2"
            >
              {clientWarning && (
                <p className="text-xs text-[#991B1B] flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  <span>{clientWarning}</span>
                </p>
              )}
              <div className="flex gap-2.5">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  maxLength={2000}
                  placeholder="Ask about billing concepts, RCM workflows, quiz mistakes, terminology, or interview prep..."
                  aria-label="Ask the AI Tutor"
                  className="h-11 flex-1 rounded-md border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                />
                <Button type="submit" variant="primary" size="md" className="h-11" disabled={sending || !draft.trim()}>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send</span>
                </Button>
              </div>
              <p className="text-[11px] text-[#64748B]">
                No PHI, patient identifiers, or real claim numbers. Anonymous limit: {health?.rateLimitPerMinute ?? 20} req/min, max 2,000 chars ({draft.length}/2,000). Verified Academy sources are prioritized automatically.
              </p>
            </form>
          </section>
        </div>
      </PageContainer>
    </div>
  );
}
