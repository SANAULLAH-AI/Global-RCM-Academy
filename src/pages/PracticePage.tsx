import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MetaRow } from '../components/ui/MetaText';
import { PageContainer } from '../components/ui/PageContainer';
import { SAMPLE_CASE_STUDIES, SAMPLE_FLASHCARD_DECKS, SAMPLE_QUIZZES } from '../data/practice';
import { useProgress } from '../hooks/useProgress';
import { ROUTES } from '../routes/routes';

type PracticeTab = 'quizzes' | 'flashcards' | 'cases';

export function PracticePage() {
  const { pathname } = useLocation();
  const trainingLabPath = pathname.startsWith('/learner')
    ? ROUTES.learnerTrainingLab
    : ROUTES.trainingLab;
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as PracticeTab) || 'quizzes';
  const [tab, setTab] = useState<PracticeTab>(
    ['quizzes', 'flashcards', 'cases'].includes(initialTab) ? initialTab : 'quizzes'
  );

  // Quiz state
  const [activeQuizId, setActiveQuizId] = useState<string>(SAMPLE_QUIZZES[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Flashcard state
  const deck = SAMPLE_FLASHCARD_DECKS[0];
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Case study state
  const [showResolution, setShowResolution] = useState(false);

  const { markQuizCompleted } = useProgress();
  const activeQuiz = SAMPLE_QUIZZES.find((q) => q.id === activeQuizId) ?? SAMPLE_QUIZZES[0];

  const handleTabChange = (next: PracticeTab) => {
    setTab(next);
    setSearchParams({ tab: next });
  };

  const correctCount = activeQuiz.questions.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    markQuizCompleted(activeQuiz.id);
  };

  const handleResetQuiz = (nextId?: string) => {
    if (nextId) setActiveQuizId(nextId);
    setAnswers({});
    setQuizSubmitted(false);
  };

  const currentCard = deck.cards[cardIndex];

  return (
    <div className="py-10 lg:py-12">
      <PageContainer>
        <Breadcrumbs items={[{ label: 'Home', to: ROUTES.home }, { label: 'Practice & Assessment' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0F766E]">Active Recall &amp; Applied Review</p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
            Practice &amp; Assessment
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
            Preview our original quiz, flashcard, and case-study layouts using starter foundation
            records. No third-party copyrighted question banks are used.
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-[#CBD5E1] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#0F766E]">New Interactive Simulator</p>
            <h2 className="mt-0.5 text-base font-semibold text-[#0B1F3A]">
              Practical Training Lab (8 Workflow Simulations)
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Practice patient registration, eligibility, benefits, charge entry, claims, payment
              posting, denial triage, and AR follow-up with scored feedback.
            </p>
          </div>
          <Link
            to={trainingLabPath}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#132D52] whitespace-nowrap"
          >
            <span>Open Training Lab</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="mt-8 inline-flex rounded-lg bg-[#E2E8F0]/70 p-1">
          {[
            { id: 'quizzes', label: 'Quizzes' },
            { id: 'flashcards', label: 'Flashcards' },
            { id: 'cases', label: 'Case Studies' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleTabChange(item.id as PracticeTab)}
              className={`rounded-md px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === item.id
                  ? 'bg-white text-[#0B1F3A] shadow-xs'
                  : 'text-[#475569] hover:text-[#0B1F3A]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Quizzes Tab */}
        {tab === 'quizzes' && (
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-3">
              {SAMPLE_QUIZZES.map((quiz) => {
                const selected = quiz.id === activeQuiz.id;
                return (
                  <button
                    key={quiz.id}
                    type="button"
                    onClick={() => handleResetQuiz(quiz.id)}
                    className={`w-full rounded-lg border p-5 text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#0F766E] bg-[#F0FDFA]'
                        : 'border-[#E2E8F0] bg-white hover:border-[#94A3B8]'
                    }`}
                  >
                    <MetaRow items={[quiz.level, `${quiz.questions.length} questions`]} className="mb-1.5" />
                    <h2 className="text-sm font-semibold text-[#0B1F3A]">{quiz.title}</h2>
                    <p className="mt-1 text-xs text-[#64748B] leading-relaxed">{quiz.description}</p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8">
              <Card padding="lg">
                <MetaRow
                  items={[activeQuiz.domain, activeQuiz.jurisdiction, `${activeQuiz.durationMinutes} min`]}
                  className="mb-2"
                />
                <h2 className="text-xl font-semibold text-[#0B1F3A]">{activeQuiz.title}</h2>

                <div className="mt-6 space-y-7 divide-y divide-[#E2E8F0]">
                  {activeQuiz.questions.map((q, idx) => {
                    const selectedIdx = answers[q.id];
                    const isCorrect = selectedIdx === q.correctIndex;
                    return (
                      <div key={q.id} className={idx > 0 ? 'pt-6' : ''}>
                        <p className="text-sm font-semibold text-[#0B1F3A]">
                          {idx + 1}. {q.prompt}
                        </p>
                        <div className="mt-3 space-y-2">
                          {q.options.map((opt, optIdx) => {
                            const chosen = selectedIdx === optIdx;
                            let style = 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#94A3B8]';
                            if (quizSubmitted) {
                              if (optIdx === q.correctIndex) {
                                style = 'border-[#0F766E] bg-[#F0FDFA] text-[#115E59] font-medium';
                              } else if (chosen) {
                                style = 'border-[#DC2626] bg-[#FEF2F2] text-[#991B1B]';
                              }
                            } else if (chosen) {
                              style = 'border-[#0B1F3A] bg-[#F3F6FA] text-[#0B1F3A] font-medium';
                            }

                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={quizSubmitted}
                                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                                className={`w-full rounded-md border px-4 py-3 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${style}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {quizSubmitted && (
                          <p className="mt-3 text-xs text-[#334155] bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-3 leading-relaxed">
                            <strong className={isCorrect ? 'text-[#0F766E]' : 'text-[#B45309]'}>
                              {isCorrect ? 'Correct — ' : 'Review — '}
                            </strong>
                            {q.explanation}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-5">
                  {quizSubmitted ? (
                    <>
                      <p className="text-sm font-semibold text-[#0B1F3A] tabular-nums">
                        Score: {correctCount} / {activeQuiz.questions.length}
                      </p>
                      <Button variant="outline" onClick={() => handleResetQuiz()}>
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                        <span>Retake Sample Quiz</span>
                      </Button>
                    </>
                  ) : (
                    <>
                      <p className="text-xs text-[#64748B] tabular-nums">
                        {Object.keys(answers).length} of {activeQuiz.questions.length} answered
                      </p>
                      <Button
                        variant="primary"
                        disabled={Object.keys(answers).length < activeQuiz.questions.length}
                        onClick={handleSubmitQuiz}
                      >
                        Check Answers
                      </Button>
                    </>
                  )}
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Flashcards Tab */}
        {tab === 'flashcards' && (
          <div className="mt-8 max-w-2xl">
            <MetaRow
              items={[deck.domain, deck.level, `Card ${cardIndex + 1} of ${deck.cards.length}`]}
              className="mb-3"
            />
            <button
              type="button"
              onClick={() => setFlipped((prev) => !prev)}
              className="flex min-h-[260px] w-full flex-col items-center justify-center rounded-lg border border-[#CBD5E1] bg-white p-8 text-center transition-colors hover:border-[#0F766E] cursor-pointer"
            >
              <span className="text-xs font-medium text-[#0F766E] mb-3">
                {flipped ? 'Definition (click to flip back)' : `${currentCard.category} · click to reveal`}
              </span>
              {flipped ? (
                <p className="text-base sm:text-lg text-[#0B1F3A] leading-relaxed max-w-lg">
                  {currentCard.back}
                </p>
              ) : (
                <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0B1F3A]">
                  {currentCard.front}
                </p>
              )}
            </button>

            <div className="mt-4 flex items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setFlipped(false);
                  setCardIndex((prev) => (prev - 1 + deck.cards.length) % deck.cards.length);
                }}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous Card</span>
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setFlipped(false);
                  setCardIndex((prev) => (prev + 1) % deck.cards.length);
                }}
              >
                <span>Next Card</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}

        {/* Case Studies Tab */}
        {tab === 'cases' && (
          <div className="mt-8 space-y-6 max-w-3xl">
            {SAMPLE_CASE_STUDIES.map((cs) => (
              <Card key={cs.id} padding="lg">
                <MetaRow
                  items={[cs.domain, cs.jurisdiction, cs.level, `${cs.durationMinutes} min`]}
                  className="mb-2"
                />
                <h2 className="text-2xl font-semibold text-[#0B1F3A]">{cs.title}</h2>
                <p className="mt-3 text-sm sm:text-base text-[#334155] leading-relaxed">{cs.scenario}</p>

                <div className="mt-6 grid gap-6 sm:grid-cols-2 border-t border-[#E2E8F0] pt-5">
                  <div>
                    <h3 className="text-xs font-semibold text-[#0B1F3A] mb-2">Learning objectives</h3>
                    <ul className="list-disc pl-4 space-y-1.5 text-sm text-[#475569]">
                      {cs.objectives.map((o, i) => (
                        <li key={i}>{o}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-[#0B1F3A] mb-2">Discussion prompts</h3>
                    <ul className="list-disc pl-4 space-y-1.5 text-sm text-[#475569]">
                      {cs.discussionPrompts.map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#E2E8F0] pt-5">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowResolution((prev) => !prev)}
                  >
                    {showResolution ? 'Hide sample resolution' : 'Reveal sample resolution'}
                  </Button>
                  {showResolution && (
                    <div className="mt-4 rounded-md bg-[#F3F6FA] p-4 text-sm text-[#334155] leading-relaxed">
                      <p className="text-xs font-semibold text-[#0F766E] mb-1">
                        Illustrative Approach (Educational Example)
                      </p>
                      <p>{cs.sampleResolution}</p>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </PageContainer>
    </div>
  );
}
