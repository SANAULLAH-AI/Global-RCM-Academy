import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  MessageSquare,
  Printer,
  Trash2,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CollapsibleExplanation,
  ComparisonTableBlock,
  ComplianceCautionPanel,
  DefinitionPanel,
  DownloadPlaceholderBlock,
  ExplanationLevelSwitcher,
  FlashcardDeckBlock,
  FormulaCalculationPanel,
  GlossaryReferenceBar,
  KnowledgeCheckBlock,
  NumberedWorkflowBlock,
  ProfessionalNotePanel,
  SourceCitationsBlock,
  WorkedExampleCard,
} from '../components/lesson-engine/ContentBlocks';
import { LessonDiagram } from '../components/lesson-engine/VisualDiagrams';
import { Button, ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MetaRow } from '../components/ui/MetaText';
import { PageContainer } from '../components/ui/PageContainer';
import { EmptyState } from '../components/ui/States';
import { getGlossaryRecordById } from '../data/glossary';
import { getEngineLessonById, getEngineLessonBySlug } from '../data/lessons';
import { useCmsStore } from '../hooks/useCmsStore';
import { useProgress } from '../hooks/useProgress';
import { buildGlossaryTermPath, ROUTES } from '../routes/routes';
import {
  CONTENT_STATUS_LABELS,
  LESSON_TYPE_LABELS,
  type ExplanationLevel,
  type LessonContentBlock,
  type UniversalLessonRecord,
} from '../types/lessonEngine';
import { isRecordPubliclyVisible } from '../utils/cmsWorkflow';

type TextScale = 'normal' | 'large' | 'xlarge';

const TEXT_SCALE_CLASSES: Record<TextScale, string> = {
  normal: 'text-[15px]',
  large: 'text-[17px]',
  xlarge: 'text-[19px]',
};

function renderContentBlock(block: LessonContentBlock, lesson: UniversalLessonRecord, key: string) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={key} className="my-4 leading-relaxed text-[#1E293B]">
          {block.text}
        </p>
      );
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul';
      return (
        <div key={key} className="my-4">
          {block.title && <p className="text-sm font-semibold text-[#0B1F3A] mb-2">{block.title}</p>}
          <Tag
            className={`space-y-2 text-[#334155] leading-relaxed pl-5 ${
              block.ordered ? 'list-decimal' : 'list-disc'
            }`}
          >
            {block.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </Tag>
        </div>
      );
    }
    case 'definition':
      return (
        <DefinitionPanel
          key={key}
          term={block.term}
          definition={block.definition}
          sourceClassification={block.sourceClassification}
        />
      );
    case 'explanation':
      return block.collapsible ? (
        <CollapsibleExplanation
          key={key}
          title={block.title}
          body={block.body}
          defaultOpen={block.defaultOpen}
        />
      ) : (
        <div key={key} className="my-5">
          <h3 className="text-base font-semibold text-[#0B1F3A]">{block.title}</h3>
          <p className="mt-1.5 leading-relaxed text-[#334155]">{block.body}</p>
        </div>
      );
    case 'professional-note':
      return <ProfessionalNotePanel key={key} title={block.title} body={block.body} />;
    case 'warning-compliance':
      return (
        <ComplianceCautionPanel
          key={key}
          title={block.title}
          body={block.body}
          jurisdictionNote={block.jurisdictionNote}
        />
      );
    case 'worked-example': {
      const example = lesson.examples.find((e) => e.id === block.exampleId);
      return example ? <WorkedExampleCard key={key} example={example} /> : null;
    }
    case 'comparison-table': {
      const table = lesson.tables.find((t) => t.id === block.tableId);
      return table ? <ComparisonTableBlock key={key} table={table} /> : null;
    }
    case 'numbered-workflow':
      return <NumberedWorkflowBlock key={key} title={block.title} steps={block.steps} />;
    case 'diagram': {
      const diagram = lesson.diagrams.find((d) => d.id === block.diagramId);
      return diagram ? <LessonDiagram key={key} diagram={diagram} /> : null;
    }
    case 'formula': {
      const formula = lesson.formulas.find((f) => f.id === block.formulaId);
      return formula ? <FormulaCalculationPanel key={key} formula={formula} /> : null;
    }
    case 'glossary-ref':
      return <GlossaryReferenceBar key={key} termIds={block.termIds} />;
    case 'related-links':
      return (
        <div key={key} className="my-5 grid gap-3 sm:grid-cols-2">
          {block.items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-lg border border-[#E2E8F0] bg-white p-4 hover:border-[#0F766E] transition-colors"
            >
              <p className="text-sm font-semibold text-[#0B1F3A]">{item.label}</p>
              <p className="mt-1 text-xs text-[#64748B]">{item.description}</p>
            </Link>
          ))}
        </div>
      );
    case 'common-mistakes':
      return (
        <div key={key} className="my-6 space-y-3">
          <h3 className="text-base font-semibold text-[#0B1F3A]">Common mistakes &amp; misconceptions</h3>
          <div className="divide-y divide-[#F1F5F9] rounded-lg border border-[#E2E8F0] bg-white">
            {block.items.map((item, i) => (
              <div key={i} className="p-4 grid gap-2 sm:grid-cols-2 sm:gap-5 text-sm">
                <div>
                  <p className="text-[11px] font-semibold text-[#92400E]">Common mistake</p>
                  <p className="mt-0.5 text-[#334155] leading-relaxed">{item.mistake}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-[#0F766E]">Accurate view</p>
                  <p className="mt-0.5 text-[#1E293B] leading-relaxed">{item.reality}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case 'best-practices':
      return (
        <div key={key} className="my-6 space-y-3">
          <h3 className="text-base font-semibold text-[#0B1F3A]">Best practices &amp; operational tips</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {block.items.map((item, i) => (
              <div key={i} className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm">
                <p className="font-semibold text-[#0B1F3A]">{item.practice}</p>
                <p className="mt-1 text-xs text-[#475569] leading-relaxed">{item.reason}</p>
              </div>
            ))}
          </div>
        </div>
      );
    case 'key-takeaways':
      return (
        <div key={key} className="my-6 rounded-lg border border-[#99F6E4] bg-[#F0FDFA] p-5">
          <h3 className="text-sm font-semibold text-[#115E59] mb-2.5">Key takeaways &amp; revision summary</h3>
          <ul className="space-y-2 text-sm text-[#115E59]">
            {block.items.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#0F766E]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case 'download-placeholder': {
      const resource = lesson.downloadableResources.find((r) => r.id === block.resourceId);
      if (!resource) return null;
      const summaryText = `${lesson.title}\n\nDefinition: ${lesson.oneLineDefinition}\n\nObjectives:\n${lesson.learningObjectives
        .map((o) => `- ${o}`)
        .join('\n')}\n\nSource: Global RCM Academy (Educational Sample)`;
      return <DownloadPlaceholderBlock key={key} resource={resource} summaryText={summaryText} />;
    }
    default:
      return null;
  }
}

export function UniversalLessonPage() {
  const { lessonSlug } = useParams();
  const lesson = lessonSlug ? getEngineLessonBySlug(lessonSlug) : undefined;
  const { progress, toggleLessonComplete, toggleBookmark, addNote, deleteNote, markQuizCompleted, markEngineLessonVisited, markSectionVisited } =
    useProgress();

  const [level, setLevel] = useState<ExplanationLevel>('beginner');
  const [textScale, setTextScale] = useState<TextScale>('normal');
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [noteText, setNoteText] = useState('');

  useEffect(() => {
    if (lesson && lesson.governance.contentStatus === 'published') {
      markEngineLessonVisited(lesson.lessonId, lesson.slug, lesson.title);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.lessonId]);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollPct(100);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100))));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [lessonSlug]);

  const currentPath = lesson ? `/lessons/${lesson.slug}` : '';
  const lessonNotes = useMemo(
    () => progress.notes.filter((n) => n.linkedRoute === currentPath),
    [progress.notes, currentPath]
  );

  const { state: cmsState } = useCmsStore();
  const isPublishedPublic = lesson
    ? lesson.governance.contentStatus === 'published' &&
      isRecordPubliclyVisible(lesson.lessonId, cmsState.records)
    : false;

  if (!lesson || !isPublishedPublic) {
    return (
      <PageContainer className="py-16">
        <EmptyState
          title={lesson ? 'Lesson not currently published' : 'Lesson not found'}
          description={
            lesson
              ? 'This lesson is not currently available for public viewing while editorial review or maintenance is in progress.'
              : 'This lesson may not be authored yet or the URL may have changed. Return to the Learning Engine library.'
          }
          action={
            <ButtonLink to="/lessons" variant="primary" size="sm">
              Browse Published Lessons
            </ButtonLink>
          }
        />
      </PageContainer>
    );
  }

  const isCompleted = progress.completedLessonIds.includes(lesson.lessonId);
  const isBookmarked = progress.bookmarkedIds.includes(lesson.lessonId);
  const prevLesson = lesson.previousLessonId ? getEngineLessonById(lesson.previousLessonId) : undefined;
  const nextLesson = lesson.nextLessonId ? getEngineLessonById(lesson.nextLessonId) : undefined;
  const relatedLessons = lesson.relatedLessons
    .map((id) => getEngineLessonById(id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const tocItems = [
    { id: 'explanation-depth', label: 'Explanation levels' },
    ...lesson.sections.map((s) => ({ id: s.id, label: s.title })),
    ...(lesson.flashcards.length > 0 ? [{ id: 'flashcards', label: 'Flashcards' }] : []),
    ...(lesson.knowledgeChecks.length > 0 ? [{ id: 'knowledge-check', label: 'Knowledge check' }] : []),
    { id: 'sources', label: 'Sources & governance' },
  ];

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    addNote(`${lesson.title} — Study Note`, noteText, currentPath);
    setNoteText('');
  };

  return (
    <div className="relative pb-16">
      {/* Thin Scroll Reading Progress Indicator (below 64px header) */}
      <div
        aria-hidden="true"
        className="sticky top-16 z-30 h-1 w-full bg-[#E2E8F0]"
      >
        <div
          className="h-full bg-[#0F766E] transition-all duration-150"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      <PageContainer width="wide" className="pt-8 lg:pt-10">
        {/* Breadcrumb Hierarchy */}
        <nav aria-label="Breadcrumb" className="mb-5 text-xs text-[#64748B] flex flex-wrap items-center gap-1.5">
          <Link to={ROUTES.home} className="hover:text-[#0B1F3A]">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/lessons" className="hover:text-[#0B1F3A]">Learning Engine</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/taxonomy/${lesson.taxonomy.domainSlug}`} className="hover:text-[#0B1F3A]">
            {lesson.taxonomy.domainTitle}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#0B1F3A] font-medium">{lesson.title}</span>
        </nav>

        {/* Lesson Header */}
        <header className="max-w-3xl pb-7 border-b border-[#E2E8F0]">
          <MetaRow
            items={[
              LESSON_TYPE_LABELS[lesson.lessonType],
              lesson.difficulty,
              `${lesson.estimatedDurationMinutes} min read`,
              lesson.jurisdiction,
              `v${lesson.governance.version}`,
            ]}
            className="mb-2.5"
          />
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] leading-tight">
            {lesson.title}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#475569] leading-relaxed">
            {lesson.oneLineDefinition}
          </p>

          {/* Compact Action Strip */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Button
              variant={isCompleted ? 'teal' : 'primary'}
              size="sm"
              onClick={() => toggleLessonComplete(lesson.lessonId, lesson.estimatedDurationMinutes)}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>{isCompleted ? 'Completed' : 'Mark as complete'}</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toggleBookmark(lesson.lessonId)}
              aria-pressed={isBookmarked}
            >
              <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current text-[#0F766E]' : ''}`} aria-hidden="true" />
              <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </Button>
            <Button variant="ghost" size="sm" onClick={() => window.print()}>
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print</span>
            </Button>
            <ButtonLink
              to={`${ROUTES.learnerAiTutor}?topic=${encodeURIComponent(lesson.title)}&mode=explain-concept`}
              variant="outline"
              size="sm"
            >
              <MessageSquare className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
              <span>Ask AI Tutor</span>
            </ButtonLink>
          </div>
        </header>

        {/* Mobile / Tablet Collapsible TOC & Tools */}
        <div className="lg:hidden mt-5 space-y-2">
          <div className="rounded-lg border border-[#E2E8F0] bg-white">
            <button
              type="button"
              onClick={() => setMobileTocOpen((o) => !o)}
              aria-expanded={mobileTocOpen}
              className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold text-[#0B1F3A] cursor-pointer"
            >
              <span>Lesson contents ({tocItems.length} sections)</span>
              <ChevronDown
                className={`h-4 w-4 text-[#64748B] transition-transform ${mobileTocOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {mobileTocOpen && (
              <nav aria-label="Lesson table of contents" className="border-t border-[#F1F5F9] px-4 py-3 space-y-1.5">
                {tocItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileTocOpen(false)}
                    className="block py-1 text-sm text-[#334155] hover:text-[#0F766E]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            )}
          </div>

          <div className="rounded-lg border border-[#E2E8F0] bg-white">
            <button
              type="button"
              onClick={() => setMobileToolsOpen((o) => !o)}
              aria-expanded={mobileToolsOpen}
              className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold text-[#0B1F3A] cursor-pointer"
            >
              <span>Reading size &amp; notes ({lessonNotes.length})</span>
              <ChevronDown
                className={`h-4 w-4 text-[#64748B] transition-transform ${mobileToolsOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {mobileToolsOpen && (
              <div className="border-t border-[#F1F5F9] p-4 space-y-4">
                <div>
                  <p className="text-xs font-medium text-[#64748B] mb-2">Lesson text size</p>
                  <div className="flex gap-1.5">
                    {(['normal', 'large', 'xlarge'] as TextScale[]).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setTextScale(s)}
                        className={`rounded-md border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                          textScale === s
                            ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                            : 'border-[#CBD5E1] bg-white text-[#334155]'
                        }`}
                      >
                        {s === 'normal' ? 'A' : s === 'large' ? 'A+' : 'A++'}
                      </button>
                    ))}
                  </div>
                </div>
                <form onSubmit={handleSaveNote} className="space-y-2">
                  <label className="text-xs font-medium text-[#0B1F3A] block">
                    Personal study note (local only · no PHI)
                  </label>
                  <textarea
                    rows={3}
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Capture a quick takeaway..."
                    className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-xs focus:border-[#0F766E] focus:outline-none"
                  />
                  <Button type="submit" variant="primary" size="sm">
                    Save note
                  </Button>
                </form>
                {lessonNotes.length > 0 && (
                  <ul className="divide-y divide-[#F1F5F9] border-t border-[#E2E8F0] pt-2">
                    {lessonNotes.map((n) => (
                      <li key={n.id} className="py-2 flex items-start justify-between gap-2 text-xs">
                        <p className="text-[#334155] leading-relaxed whitespace-pre-line">{n.body}</p>
                        <button
                          type="button"
                          onClick={() => deleteNote(n.id)}
                          aria-label="Delete note"
                          className="text-[#94A3B8] hover:text-[#DC2626] shrink-0 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Main 12-Col Desktop Layout: Left Sticky TOC + Readable Column + Right Sticky Notes/Tools */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 items-start">
          {/* Desktop Left Sticky Table of Contents */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#64748B] mb-2.5">In this lesson</p>
              <nav aria-label="Lesson table of contents" className="space-y-1 border-l border-[#E2E8F0] pl-3">
                {tocItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => markSectionVisited(lesson.lessonId, item.id)}
                    className="block py-1 text-xs font-medium text-[#475569] hover:text-[#0F766E] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0]">
              <p className="text-xs font-semibold text-[#64748B] mb-2">Reading progress</p>
              <p className="font-mono text-xs text-[#0B1F3A] tabular-nums">{scrollPct}% scrolled</p>
              <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#E2E8F0] overflow-hidden">
                <div className="h-full bg-[#0F766E]" style={{ width: `${scrollPct}%` }} />
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0]">
              <p className="text-xs font-semibold text-[#64748B] mb-2">Reading text size</p>
              <div className="inline-flex gap-1 rounded-md bg-[#F1F5F9] p-1">
                {(['normal', 'large', 'xlarge'] as TextScale[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setTextScale(s)}
                    className={`rounded px-2.5 py-1 text-xs font-medium cursor-pointer ${
                      textScale === s ? 'bg-white text-[#0B1F3A] shadow-xs' : 'text-[#475569]'
                    }`}
                  >
                    {s === 'normal' ? 'A' : s === 'large' ? 'A+' : 'A++'}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Primary Reading Column */}
          <article className={`lg:col-span-6 xl:col-span-6 min-w-0 space-y-10 ${TEXT_SCALE_CLASSES[textScale]}`}>
            {/* Unverified Sample Notice */}
            {lesson.unverifiedSampleNotice && (
              <div className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-xs text-[#475569] leading-relaxed">
                <strong className="text-[#0B1F3A]">Sample lesson notice:</strong>{' '}
                {lesson.unverifiedSampleNotice}
              </div>
            )}

            {/* Beginner-Friendly Path Orientation */}
            <Card tone="subtle" padding="md">
              <div className="space-y-4 text-sm">
                <div>
                  <h2 className="text-xs font-semibold text-[#0F766E] mb-1.5">
                    What you will know after this lesson
                  </h2>
                  <ul className="list-disc pl-5 space-y-1 text-[#1E293B] leading-relaxed">
                    {lesson.learningObjectives.map((obj, i) => (
                      <li key={i}>{obj}</li>
                    ))}
                  </ul>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 border-t border-[#E2E8F0] pt-3.5 text-xs">
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">What to study first</p>
                    <p className="mt-0.5 text-[#475569] leading-relaxed">{lesson.whatYouShouldStudyFirst}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">What comes next</p>
                    <p className="mt-0.5 text-[#475569] leading-relaxed">{lesson.whatComesNext}</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* 5-Level Explanation Switcher */}
            <div id="explanation-depth" className="scroll-mt-24">
              <ExplanationLevelSwitcher
                explanations={lesson.explanations}
                level={level}
                onChangeLevel={setLevel}
              />
            </div>

            {/* Key Abbreviations */}
            {lesson.terminologyHighlights.length > 0 && (
              <section>
                <h2 className="text-lg font-semibold text-[#0B1F3A] mb-3">
                  Key terminology &amp; abbreviations
                </h2>
                <div className="divide-y divide-[#F1F5F9] rounded-lg border border-[#E2E8F0] bg-white">
                  {lesson.terminologyHighlights.map((t) => (
                    <div key={t.abbr} className="px-4 py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 text-sm">
                      <div>
                        <span className="font-mono font-semibold text-[#0F766E] mr-2">{t.abbr}</span>
                        {t.glossaryId ? (
                          <Link
                            to={(() => {
                              const rec = getGlossaryRecordById(t.glossaryId);
                              return rec ? `/glossary/${rec.slug}` : buildGlossaryTermPath(t.glossaryId);
                            })()}
                            className="font-semibold text-[#0B1F3A] hover:text-[#0F766E] hover:underline"
                          >
                            {t.term}
                          </Link>
                        ) : (
                          <span className="font-semibold text-[#0B1F3A]">{t.term}</span>
                        )}
                      </div>
                      <p className="text-xs text-[#64748B]">{t.note}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Structured Content Sections */}
            {lesson.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 pt-2">
                <h2 className="font-display text-2xl font-semibold text-[#0B1F3A] leading-snug">
                  {section.title}
                </h2>
                {section.subtitle && (
                  <p className="mt-1 text-sm text-[#64748B]">{section.subtitle}</p>
                )}
                <div className="mt-3">
                  {section.blocks.map((block, bIdx) =>
                    renderContentBlock(block, lesson, `${section.id}-${bIdx}`)
                  )}
                </div>
              </section>
            ))}

            {/* Flashcards */}
            {lesson.flashcards.length > 0 && (
              <div id="flashcards" className="scroll-mt-24">
                <FlashcardDeckBlock flashcards={lesson.flashcards} />
              </div>
            )}

            {/* Knowledge Check */}
            {lesson.knowledgeChecks.length > 0 && (
              <div id="knowledge-check" className="scroll-mt-24">
                <KnowledgeCheckBlock
                  questions={lesson.knowledgeChecks}
                  quizId={lesson.lessonId}
                  onQuizCompleted={markQuizCompleted}
                />
              </div>
            )}

            {/* Sources & Governance Metadata */}
            <div id="sources" className="scroll-mt-24 space-y-5">
              <SourceCitationsBlock citations={lesson.citations} />

              <Card tone="subtle" padding="md">
                <h2 className="text-xs font-semibold text-[#0B1F3A] mb-3">
                  Editorial governance &amp; version metadata (admin-ready)
                </h2>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:grid-cols-3">
                  <div>
                    <dt className="text-[#64748B]">Status</dt>
                    <dd className="font-medium text-[#0B1F3A]">{CONTENT_STATUS_LABELS[lesson.governance.contentStatus]}</dd>
                  </div>
                  <div>
                    <dt className="text-[#64748B]">Version</dt>
                    <dd className="font-mono font-medium text-[#0B1F3A]">{lesson.governance.version}</dd>
                  </div>
                  <div>
                    <dt className="text-[#64748B]">Last Verified</dt>
                    <dd className="font-mono font-medium text-[#0B1F3A] tabular-nums">{lesson.governance.lastVerified}</dd>
                  </div>
                  <div>
                    <dt className="text-[#64748B]">Next Review</dt>
                    <dd className="font-mono font-medium text-[#0B1F3A] tabular-nums">{lesson.governance.nextReview}</dd>
                  </div>
                  <div>
                    <dt className="text-[#64748B]">Author</dt>
                    <dd className="font-medium text-[#0B1F3A]">{lesson.governance.author}</dd>
                  </div>
                  <div>
                    <dt className="text-[#64748B]">Reviewer</dt>
                    <dd className="font-medium text-[#0B1F3A]">{lesson.governance.reviewer}</dd>
                  </div>
                </dl>
                <p className="mt-3 border-t border-[#E2E8F0] pt-2.5 text-[11px] text-[#64748B]">
                  {lesson.governance.changeNote} · Payer applicability: {lesson.payerApplicability.join(', ')}.
                </p>
              </Card>
            </div>

            {/* Previous / Next Lesson Controls */}
            <nav aria-label="Lesson sequence navigation" className="grid gap-4 sm:grid-cols-2 border-t border-[#E2E8F0] pt-8">
              {prevLesson ? (
                <Link
                  to={`/lessons/${prevLesson.slug}`}
                  className="rounded-lg border border-[#E2E8F0] bg-white p-4 hover:border-[#0F766E] transition-colors"
                >
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Previous lesson
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#0B1F3A]">{prevLesson.title}</p>
                </Link>
              ) : (
                <div />
              )}
              {nextLesson ? (
                <Link
                  to={`/lessons/${nextLesson.slug}`}
                  className="rounded-lg border border-[#E2E8F0] bg-white p-4 text-right hover:border-[#0F766E] transition-colors"
                >
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                    Next lesson
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#0B1F3A]">{nextLesson.title}</p>
                </Link>
              ) : (
                <Link
                  to="/taxonomy"
                  className="rounded-lg border border-[#E2E8F0] bg-white p-4 text-right hover:border-[#0F766E] transition-colors"
                >
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                    Continue exploring
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#0B1F3A]">Master Taxonomy (37 Domains)</p>
                </Link>
              )}
            </nav>
          </article>

          {/* Desktop Right Sticky Notes & Related Lessons Panel */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-6">
            <Card padding="sm">
              <h2 className="text-sm font-semibold text-[#0B1F3A]">Personal notes</h2>
              <p className="mt-1 text-[11px] text-[#64748B]">
                Saved locally in browser storage. Never enter real PHI.
              </p>
              <form onSubmit={handleSaveNote} className="mt-3 space-y-2">
                <textarea
                  rows={4}
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Write a personal takeaway for this lesson..."
                  className="w-full rounded-md border border-[#CBD5E1] bg-white px-2.5 py-2 text-xs focus:border-[#0F766E] focus:outline-none"
                />
                <Button type="submit" variant="primary" size="sm" className="w-full">
                  Save note
                </Button>
              </form>
              {lessonNotes.length > 0 && (
                <ul className="mt-4 divide-y divide-[#F1F5F9] border-t border-[#E2E8F0] pt-2">
                  {lessonNotes.map((n) => (
                    <li key={n.id} className="py-2 flex items-start justify-between gap-2 text-xs">
                      <p className="text-[#334155] leading-relaxed whitespace-pre-line">{n.body}</p>
                      <button
                        type="button"
                        onClick={() => deleteNote(n.id)}
                        aria-label="Delete note"
                        className="text-[#94A3B8] hover:text-[#DC2626] shrink-0 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </Card>

            {relatedLessons.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold text-[#64748B] mb-2">Related lessons</h2>
                <ul className="space-y-2">
                  {relatedLessons.map((rel) => (
                    <li key={rel.lessonId}>
                      <Link
                        to={`/lessons/${rel.slug}`}
                        className="block rounded-md border border-[#E2E8F0] bg-white p-3 hover:border-[#0F766E] transition-colors"
                      >
                        <p className="text-xs font-semibold text-[#0B1F3A]">{rel.title}</p>
                        <p className="mt-0.5 text-[11px] text-[#64748B]">
                          {rel.difficulty} · {rel.estimatedDurationMinutes} min
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </PageContainer>
    </div>
  );
}
