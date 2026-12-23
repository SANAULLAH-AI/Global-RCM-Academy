import { CheckCircle2, MessageSquare, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { GLOSSARY_RECORDS } from '../../data/glossary';
import { LEARNING_ENGINE_LESSONS } from '../../data/lessons';
import { useCareerStore } from '../../hooks/useCareerStore';
import { evaluateInterviewAnswer } from '../../utils/jobReadiness';
import type { InterviewCategory } from '../../types/career';

const INTERVIEW_CATEGORIES: ('All' | InterviewCategory)[] = [
  'All',
  'Medical Billing Fundamentals',
  'Medical Coding Fundamentals',
  'AR Calling',
  'Denial Management',
  'Payment Posting',
  'Eligibility Verification',
  'Claims Processing',
  'Insurance Knowledge',
  'RCM Workflows',
  'Professional Communication',
  'Behavioral',
  'Situational',
];

export function InterviewPracticePanel({ defaultRoleId }: { defaultRoleId?: string }) {
  const { roles, questions, state, addInterviewPractice } = useCareerStore();
  const [mode, setMode] = useState<'library' | 'practice' | 'history'>('library');
  const [categoryFilter, setCategoryFilter] = useState<'All' | InterviewCategory>('All');
  const [diffFilter, setDiffFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Senior'>('All');
  const [roleFilter, setRoleFilter] = useState<string>(defaultRoleId || 'All');

  // Interactive practice state
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [answerDraft, setAnswerDraft] = useState('');
  const [selfRating, setSelfRating] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [feedback, setFeedback] = useState<{
    matchedConcepts: string[];
    missedConcepts: string[];
    feedbackSummary: string;
  } | null>(null);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (categoryFilter !== 'All' && q.category !== categoryFilter) return false;
      if (diffFilter !== 'All' && q.difficulty !== diffFilter) return false;
      if (roleFilter !== 'All' && !q.roleIds.includes(roleFilter)) return false;
      return true;
    });
  }, [questions, categoryFilter, diffFilter, roleFilter]);

  const activeQuestion =
    filteredQuestions.length > 0
      ? filteredQuestions[practiceIdx % filteredQuestions.length]
      : undefined;

  const handleSubmitPractice = () => {
    if (!activeQuestion || !answerDraft.trim()) return;
    const evalRes = evaluateInterviewAnswer(answerDraft, activeQuestion.keyConcepts);
    setFeedback(evalRes);
    addInterviewPractice({
      id: `ip-${Date.now()}`,
      questionId: activeQuestion.id,
      roleId: roleFilter === 'All' ? activeQuestion.roleIds[0] ?? 'general' : roleFilter,
      difficulty: activeQuestion.difficulty,
      category: activeQuestion.category,
      answerText: answerDraft.trim(),
      matchedConcepts: evalRes.matchedConcepts,
      missedConcepts: evalRes.missedConcepts,
      selfRating,
      feedbackSummary: evalRes.feedbackSummary,
      createdAt: new Date().toISOString(),
    });
  };

  const handleNextQuestion = () => {
    setPracticeIdx((p) => p + 1);
    setAnswerDraft('');
    setFeedback(null);
    setSelfRating(3);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h2 className="text-xl font-semibold text-[#0B1F3A]">Interview Preparation Center</h2>
          <p className="mt-1 text-sm text-[#475569]">
            {questions.length} structured questions across 12 topics, plus interactive practice mode with concept feedback. Educational preparation only—no hiring outcomes are guaranteed.
          </p>
        </div>
        <div className="flex gap-1.5 shrink-0">
          {([
            ['library', 'Question Library'],
            ['practice', 'Practice Mode'],
            ['history', `History (${state.interviewHistory.length})`],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${
                mode === key
                  ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                  : 'border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F1F5F9]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Shared Filters */}
      {mode !== 'history' && (
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-medium text-[#475569] mb-1">Role</label>
            <select
              value={roleFilter}
              onChange={(e) => {
                setRoleFilter(e.target.value);
                setPracticeIdx(0);
                setFeedback(null);
              }}
              className="w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
            >
              <option value="All">All 20 Roles</option>
              {roles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#475569] mb-1">Topic Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value as 'All' | InterviewCategory);
                setPracticeIdx(0);
                setFeedback(null);
              }}
              className="w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
            >
              {INTERVIEW_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#475569] mb-1">Difficulty</label>
            <select
              value={diffFilter}
              onChange={(e) => {
                setDiffFilter(e.target.value as 'All' | 'Beginner' | 'Intermediate' | 'Senior');
                setPracticeIdx(0);
                setFeedback(null);
              }}
              className="w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Senior">Senior</option>
            </select>
          </div>
        </div>
      )}

      {/* Library View */}
      {mode === 'library' && (
        <div className="space-y-4">
          {filteredQuestions.length === 0 ? (
            <Card>
              <p className="text-sm text-[#475569]">
                No interview questions match those exact filters. Reset Role or Topic to browse all {questions.length} questions.
              </p>
            </Card>
          ) : (
            filteredQuestions.map((q) => (
              <Card key={q.id} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                  <span className="font-medium text-[#0F766E]">
                    {q.category} · {q.difficulty}
                  </span>
                  <span className="font-mono uppercase">{q.id}</span>
                </div>
                <h3 className="text-base font-semibold text-[#0B1F3A]">{q.question}</h3>
                <p className="text-sm text-[#475569]">
                  <span className="font-semibold text-[#0B1F3A]">What this tests:</span> {q.whatItTests}
                </p>
                <details className="text-sm">
                  <summary className="cursor-pointer font-medium text-[#0F766E] hover:underline">
                    View strong answer guide, key concepts &amp; common mistakes
                  </summary>
                  <div className="mt-3 space-y-3 border-t border-[#E2E8F0] pt-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#0B1F3A]">
                        Key Concepts to Cover
                      </p>
                      <p className="mt-1 text-sm text-[#334155]">{q.keyConcepts.join(' · ')}</p>
                    </div>
                    <div className="rounded-md bg-[#F0FDFA] border border-[#99F6E4] p-3">
                      <p className="text-xs font-semibold text-[#0F766E]">Example Answer</p>
                      <p className="mt-1 text-sm text-[#134E4A] leading-relaxed">{q.exampleAnswer}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#991B1B]">
                        Common Mistakes to Avoid
                      </p>
                      <ul className="mt-1 list-disc pl-5 text-sm text-[#475569] space-y-1">
                        {q.commonMistakes.map((m, i) => (
                          <li key={i}>{m}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs pt-1">
                      {q.relatedLessonIds.map((lid) => {
                        const l = LEARNING_ENGINE_LESSONS.find((x) => x.lessonId === lid);
                        return l ? (
                          <Link key={lid} to={`/lessons/${l.slug}`} className="text-[#0F766E] hover:underline font-medium">
                            Lesson: {l.title}
                          </Link>
                        ) : null;
                      })}
                      {q.relatedGlossaryIds.map((gid) => {
                        const g = GLOSSARY_RECORDS.find((x) => x.id === gid);
                        return g ? (
                          <Link key={gid} to={`/glossary/${g.slug}`} className="text-[#334155] hover:underline">
                            Glossary: {g.term}
                          </Link>
                        ) : null;
                      })}
                    </div>
                  </div>
                </details>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Interactive Practice Mode */}
      {mode === 'practice' && (
        <div>
          {!activeQuestion ? (
            <Card>
              <p className="text-sm text-[#475569]">
                No questions match the selected filters. Choose "All" for one of the filters to start practicing.
              </p>
            </Card>
          ) : (
            <Card padding="lg" className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#0F766E]">
                  Question {(practiceIdx % filteredQuestions.length) + 1} of {filteredQuestions.length} · {activeQuestion.category} · {activeQuestion.difficulty}
                </p>
                <Button variant="outline" size="sm" onClick={handleNextQuestion}>
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Next Question</span>
                </Button>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#0B1F3A]">{activeQuestion.question}</h3>
                <p className="mt-1 text-xs text-[#64748B]">Focus: {activeQuestion.whatItTests}</p>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1.5">
                  Your Draft Response (typed practice saved to your Learner Workspace)
                </label>
                <textarea
                  value={answerDraft}
                  onChange={(e) => setAnswerDraft(e.target.value)}
                  rows={5}
                  placeholder="Write your genuine answer here in 2–5 sentences..."
                  className="w-full rounded-md border border-[#CBD5E1] px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#475569]">
                  <span>Self-confidence rating:</span>
                  {([1, 2, 3, 4, 5] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setSelfRating(r)}
                      className={`h-7 w-7 rounded border text-xs font-semibold cursor-pointer ${
                        selfRating === r
                          ? 'border-[#0F766E] bg-[#0F766E] text-white'
                          : 'border-[#CBD5E1] bg-white text-[#334155]'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  disabled={!answerDraft.trim()}
                  onClick={handleSubmitPractice}
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Check Answer &amp; Save Practice</span>
                </Button>
              </div>

              {feedback && (
                <div className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-4 space-y-3">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-[#0B1F3A]">Structured Keyword Feedback</p>
                      <p className="mt-1 text-sm text-[#334155]">{feedback.feedbackSummary}</p>
                      <p className="mt-1 text-xs text-[#64748B]">
                        Note: Automated concept matching checks topic coverage only—it does not replace human recruiter feedback.
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2 text-xs">
                    <div className="rounded border border-[#99F6E4] bg-[#F0FDFA] p-3">
                      <p className="font-semibold text-[#0F766E]">Concepts Spotted ({feedback.matchedConcepts.length})</p>
                      <p className="mt-1 text-[#134E4A]">
                        {feedback.matchedConcepts.length > 0 ? feedback.matchedConcepts.join(', ') : 'None detected yet'}
                      </p>
                    </div>
                    <div className="rounded border border-[#E2E8F0] bg-white p-3">
                      <p className="font-semibold text-[#334155]">Consider Adding ({feedback.missedConcepts.length})</p>
                      <p className="mt-1 text-[#475569]">
                        {feedback.missedConcepts.length > 0 ? feedback.missedConcepts.join(', ') : 'All tracked concepts referenced!'}
                      </p>
                    </div>
                  </div>

                  <div className="rounded border border-[#CBD5E1] bg-white p-3">
                    <p className="text-xs font-semibold text-[#0B1F3A]">Reference Example Answer</p>
                    <p className="mt-1 text-sm text-[#334155]">{activeQuestion.exampleAnswer}</p>
                  </div>
                </div>
              )}
            </Card>
          )}
        </div>
      )}

      {/* History View */}
      {mode === 'history' && (
        <div className="space-y-3">
          {state.interviewHistory.length === 0 ? (
            <Card>
              <p className="text-sm text-[#475569]">
                No interview practice sessions saved yet. Switch to <strong>Practice Mode</strong> to answer your first question.
              </p>
            </Card>
          ) : (
            state.interviewHistory.map((item) => {
              const q = questions.find((x) => x.id === item.questionId);
              return (
                <Card key={item.id} className="space-y-2">
                  <div className="flex flex-wrap justify-between gap-2 text-xs text-[#64748B]">
                    <span className="font-medium text-[#0F766E]">
                      {item.category} · {item.difficulty} · Self-rating {item.selfRating}/5
                    </span>
                    <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-sm font-semibold text-[#0B1F3A]">
                    {q?.question ?? item.questionId}
                  </p>
                  <p className="text-sm text-[#334155] whitespace-pre-line">{item.answerText}</p>
                  <p className="text-xs text-[#475569]">{item.feedbackSummary}</p>
                </Card>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
