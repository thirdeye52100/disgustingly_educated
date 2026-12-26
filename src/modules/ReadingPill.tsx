import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Feather,
  FileEdit,
  Lock,
  Plus,
  Printer,
  Unlock,
  Volume2,
} from 'lucide-react';
import { SHORT_STORY_QUEUE } from '../data/readingData';
import { useDailyReps } from '../context/DailyRepsContext';
import { AnnotatableContainer, HighlightedParagraph } from '../components/AnnotatableText';
import { speakText } from '../utils/speech';

export const ReadingPill: React.FC = () => {
  const {
    progress,
    setProgress,
    booksStore,
    setBooksStore,
    annotations,
    addAnnotation,
    sendExcerptToRoute188,
    currentReadingMode,
    isStoryLocked,
    customStoryParagraphs,
    saveCustomStoryText,
    recordCompletedRep,
    todaysCompletedPills,
    todayISO,
  } = useDailyReps();

  const [fontSizePx, setFontSizePx] = useState(18);
  const [mcAnswers, setMcAnswers] = useState<Record<string, number>>({});
  const [submittedStory, setSubmittedStory] = useState(false);
  const [exportToast, setExportToast] = useState<string | null>(null);
  const [showCustomTextEditor, setShowCustomTextEditor] = useState(false);
  const [customTextDraft, setCustomTextDraft] = useState('');

  // Book Tracker states
  const [checkpointInput, setCheckpointInput] = useState('');
  const [takeawayInput, setTakeawayInput] = useState('');
  const [recallInput, setRecallInput] = useState('');
  const [showAddBook, setShowAddBook] = useState(false);
  const [newBookTitle, setNewBookTitle] = useState('');
  const [newBookAuthor, setNewBookAuthor] = useState('');

  const activeStory = useMemo(() => {
    return (
      SHORT_STORY_QUEUE.find((s) => s.id === progress.activeStoryId) ||
      SHORT_STORY_QUEUE[0]
    );
  }, [progress.activeStoryId]);

  const renderedParagraphs = useMemo(() => {
    const custom = customStoryParagraphs[activeStory.id];
    return custom && custom.length > 0 ? custom : activeStory.paragraphs;
  }, [activeStory, customStoryParagraphs]);

  const storyAnnotations = useMemo(
    () => annotations.filter((a) => a.pillId === 'reading' && a.sourceId === activeStory.id),
    [activeStory.id, annotations]
  );

  const craftReflection = progress.storyReflections[activeStory.id] || '';

  const allStoryMcCorrect = useMemo(
    () =>
      activeStory.comprehensionQuestions.every(
        (q) => mcAnswers[q.id] === q.answerIndex
      ),
    [activeStory.comprehensionQuestions, mcAnswers]
  );

  const canUnlockStory = allStoryMcCorrect && craftReflection.trim().length >= 25;

  const handleTriggerPrint = (mode: 'clean' | 'notes') => {
    document.body.dataset.printMode = mode;
    window.print();
  };

  const handleCompleteStoryGate = () => {
    setSubmittedStory(true);
    if (!canUnlockStory) return;

    const currIdx = SHORT_STORY_QUEUE.findIndex((s) => s.id === activeStory.id);
    const nextStory = SHORT_STORY_QUEUE[currIdx + 1];

    setProgress((prev) => ({
      ...prev,
      completedStoryIds: prev.completedStoryIds.includes(activeStory.id)
        ? prev.completedStoryIds
        : [...prev.completedStoryIds, activeStory.id],
      activeStoryId: nextStory ? nextStory.id : prev.activeStoryId,
      storyLockedInProgress: false, // Unlocks alternation until next story day!
      readingModePreference: 'auto',
    }));

    recordCompletedRep({
      pillId: 'reading',
      itemId: activeStory.id,
      title: `Short Story — ${activeStory.title} (${activeStory.author})`,
      scorePct: 100,
      quizPoolQuestions: activeStory.comprehensionQuestions,
    });
    setMcAnswers({});
    setSubmittedStory(false);
  };

  const handlePushAllHighlightsToRoute188 = () => {
    if (storyAnnotations.length === 0) {
      sendExcerptToRoute188(
        renderedParagraphs[0].slice(0, 220) + '...',
        craftReflection || activeStory.craftLens,
        `${activeStory.title} (${activeStory.author})`
      );
      setExportToast('Sent opening craft lens & reflection to Route 188 drawer!');
      return;
    }
    for (const ann of storyAnnotations) {
      sendExcerptToRoute188(ann.quote, ann.note, ann.sourceTitle);
    }
    setExportToast(
      `Pushed ${storyAnnotations.length} highlighted excerpt(s) & margin notes into Route 188!`
    );
  };

  const activeBook = useMemo(() => {
    return (
      booksStore.shelf.find((b) => b.status === 'active') || booksStore.shelf[0]
    );
  }, [booksStore.shelf]);

  const handleSelectActiveBook = (bookId: string) => {
    setBooksStore((prev) => ({
      ...prev,
      shelf: prev.shelf.map((b) => ({
        ...b,
        status: b.id === bookId ? 'active' : b.status === 'completed' ? 'completed' : 'queued',
      })),
    }));
  };

  const handleAddCustomBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBookTitle.trim() || !newBookAuthor.trim()) return;
    setBooksStore((prev) => ({
      ...prev,
      shelf: [
        ...prev.shelf,
        {
          id: `bk-custom-${Date.now()}`,
          title: newBookTitle.trim(),
          author: newBookAuthor.trim(),
          status: 'queued',
          currentCheckpoint: 'Chapter 1 / Page 1',
          totalPagesOrChapters: 'Custom Edition',
          focusNote: 'Close-reading craft & structural tracking.',
          recallPrompt: 'What concrete image, argument, or turning point stood out in today’s pages—and why?',
        },
      ],
    }));
    setNewBookTitle('');
    setNewBookAuthor('');
    setShowAddBook(false);
  };

  const handleLogBookSession = () => {
    if (!checkpointInput.trim() || takeawayInput.trim().length < 15 || recallInput.trim().length < 15) {
      return;
    }
    const entryId = `bklog-${Date.now()}`;
    setBooksStore((prev) => ({
      shelf: prev.shelf.map((b) =>
        b.id === activeBook.id ? { ...b, currentCheckpoint: checkpointInput.trim() } : b
      ),
      logs: [
        {
          id: entryId,
          bookId: activeBook.id,
          bookTitle: `${activeBook.title} (${activeBook.author})`,
          checkpoint: checkpointInput.trim(),
          takeaway: takeawayInput.trim(),
          recallAnswer: recallInput.trim(),
          dateISO: todayISO,
        },
        ...prev.logs,
      ],
    }));
    recordCompletedRep({
      pillId: 'reading',
      itemId: entryId,
      title: `Book Checkpoint — ${activeBook.title} (${checkpointInput.trim()})`,
    });
    setCheckpointInput('');
    setTakeawayInput('');
    setRecallInput('');
  };

  return (
    <div className="space-y-6">
      {/* Mode Header & Alternation / Story Lock Rule Bar */}
      <section className="no-print desk-sheet rounded-xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-code rounded bg-[var(--accent-burgundy-tint)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-burgundy)]">
                First Expansion · Pill 4
              </span>
              {isStoryLocked ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FBE9EC] px-2.5 py-0.5 text-[11px] font-bold text-[var(--accent-burgundy)]">
                  <Lock className="h-3 w-3" />
                  STORY LOCK ACTIVE: Complete “{activeStory.title}” Questions to Unlock Alternation
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-success)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-success)]">
                  <Unlock className="h-3 w-3" />
                  Alternation Unlocked (Every-Other-Day Cycle)
                </span>
              )}
              {todaysCompletedPills.has('reading') && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-success)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-success)]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Reading Rep Logged
                </span>
              )}
            </div>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)]">
              Literary Study Desk — Alternating Books & Short Stories
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setProgress((prev) => ({
                  ...prev,
                  storyLockedInProgress: true,
                  readingModePreference: 'short_story',
                }))
              }
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                currentReadingMode === 'short_story'
                  ? 'bg-[var(--accent-burgundy)] text-white'
                  : 'border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
              }`}
            >
              Short Story Reader ({progress.completedStoryIds.length}/{SHORT_STORY_QUEUE.length})
            </button>
            <button
              type="button"
              disabled={isStoryLocked}
              title={
                isStoryLocked
                  ? 'Per Rule 3 (Story Lock), finish the active short story’s comprehension questions before switching modes.'
                  : 'Switch to Book Tracker mode'
              }
              onClick={() =>
                setProgress((prev) => ({
                  ...prev,
                  readingModePreference: 'books',
                }))
              }
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                currentReadingMode === 'books'
                  ? 'bg-[var(--accent-burgundy)] text-white'
                  : 'border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-45'
              }`}
            >
              Book Tracker ({booksStore.shelf.length} Books)
            </button>
          </div>
        </div>
      </section>

      {currentReadingMode === 'short_story' ? (
        <div className="grid gap-6 lg:grid-cols-[16.5rem_1fr]">
          {/* Left Queue Rail */}
          <aside className="no-print space-y-3">
            <div className="desk-sheet rounded-xl p-4">
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                13-Story Public-Domain Queue
              </h3>
              <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                Active story locks until all comprehension checks pass.
              </p>
              <div className="mt-3 max-h-[30rem] space-y-1.5 overflow-y-auto pr-1">
                {SHORT_STORY_QUEUE.map((st) => {
                  const done = progress.completedStoryIds.includes(st.id);
                  const isCurrent = st.id === activeStory.id;
                  const canSelect = !isStoryLocked || isCurrent || done;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      disabled={!canSelect}
                      onClick={() => {
                        setProgress((prev) => ({
                          ...prev,
                          activeStoryId: st.id,
                          storyLockedInProgress: !prev.completedStoryIds.includes(st.id),
                        }));
                        setMcAnswers({});
                        setSubmittedStory(false);
                      }}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left text-xs transition ${
                        isCurrent
                          ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] font-semibold text-white'
                          : canSelect
                          ? 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-surface)]'
                          : 'cursor-not-allowed border-[var(--border-subtle)] opacity-45'
                      }`}
                    >
                      <div>
                        <div className="line-clamp-1 font-semibold">{st.title}</div>
                        <div className="text-[10px] opacity-80">
                          {st.author} · {st.postedDate}
                        </div>
                      </div>
                      {done ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" />
                      ) : !canSelect ? (
                        <Lock className="h-3 w-3 shrink-0" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Main Reader & Comprehension Gate */}
          <div className="space-y-6">
            <article className="desk-sheet rounded-xl p-6 sm:p-9">
              {/* Reader Controls Bar */}
              <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Decrease font size"
                    onClick={() => setFontSizePx((s) => Math.max(14, s - 2))}
                    className="font-mono-code rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-bold hover:border-[var(--accent-burgundy)]"
                  >
                    A-
                  </button>
                  <span className="font-mono-code px-1 text-xs text-[var(--text-muted)]">
                    {fontSizePx}px
                  </span>
                  <button
                    type="button"
                    aria-label="Increase font size"
                    onClick={() => setFontSizePx((s) => Math.min(26, s + 2))}
                    className="font-mono-code rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-bold hover:border-[var(--accent-burgundy)]"
                  >
                    A+
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      speakText(
                        `${activeStory.title}, by ${activeStory.author}. ${renderedParagraphs.join(' ')}`,
                        'en-US',
                        0.95
                      )
                    }
                    className="ml-1 inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-semibold hover:border-[var(--accent-burgundy)]"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-[var(--accent-burgundy)]" />
                    Read Aloud
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setCustomTextDraft(renderedParagraphs.join('\n\n'));
                      setShowCustomTextEditor((v) => !v);
                    }}
                    className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-semibold hover:border-[var(--accent-burgundy)]"
                  >
                    <FileEdit className="h-3.5 w-3.5" />
                    Paste Full Edition Text
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleTriggerPrint('clean')}
                    className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-semibold hover:border-[var(--accent-burgundy)]"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Print Clean
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTriggerPrint('notes')}
                    className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-semibold hover:border-[var(--accent-burgundy)]"
                  >
                    <Printer className="h-3.5 w-3.5 text-[var(--accent-burgundy)]" />
                    Print with Margin Notes
                  </button>
                  <button
                    type="button"
                    id="btn-send-story-to-route188"
                    onClick={handlePushAllHighlightsToRoute188}
                    className="inline-flex items-center gap-1 rounded bg-[var(--accent-burgundy)] px-3 py-1 text-xs font-semibold text-white hover:bg-[var(--accent-burgundy-hover)]"
                  >
                    <Feather className="h-3.5 w-3.5" />
                    Send Excerpt & Notes to Route 188
                  </button>
                </div>
              </div>

              {exportToast && (
                <div className="no-print mb-4 rounded-md bg-[var(--bg-success)] px-3 py-2 text-xs font-semibold text-[var(--ink-success)]">
                  {exportToast}
                </div>
              )}

              {showCustomTextEditor && (
                <div className="no-print mb-5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3.5">
                  <label className="block text-xs font-bold text-[var(--text-primary)]">
                    Paste Unabridged Public-Domain Print Text (saved offline in `daily_reps_v1_custom_story_texts`)
                  </label>
                  <textarea
                    rows={6}
                    value={customTextDraft}
                    onChange={(e) => setCustomTextDraft(e.target.value)}
                    className="mt-2 w-full rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-2.5 font-literary text-sm"
                  />
                  <div className="mt-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        saveCustomStoryText(activeStory.id, []);
                        setShowCustomTextEditor(false);
                      }}
                      className="rounded border border-[var(--border-strong)] px-3 py-1 text-xs font-semibold"
                    >
                      Restore Default Craft Edition
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const paras = customTextDraft
                          .split(/\n\s*\n/)
                          .map((p) => p.trim())
                          .filter(Boolean);
                        if (paras.length > 0) {
                          saveCustomStoryText(activeStory.id, paras);
                        }
                        setShowCustomTextEditor(false);
                      }}
                      className="rounded bg-[var(--accent-burgundy)] px-3 py-1 text-xs font-semibold text-white"
                    >
                      Save Offline Story Text
                    </button>
                  </div>
                </div>
              )}

              {/* Literary Title Folio */}
              <header className="border-b border-[var(--border-subtle)] pb-4">
                <div className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent-burgundy)]">
                  {activeStory.author} · {activeStory.year} · ~{activeStory.readingTimeMin} min
                </div>
                <h2 className="mt-1 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                  {activeStory.title}
                </h2>
                <p className="mt-1.5 text-xs font-medium text-[var(--text-muted)]">
                  <strong>Craft Lens:</strong> {activeStory.craftLens}
                </p>
              </header>

              {/* Inline Highlightable Story Body */}
              <AnnotatableContainer
                pillId="reading"
                sourceId={activeStory.id}
                sourceTitle={`${activeStory.title} (${activeStory.author})`}
                defaultTag="Craft"
                annotations={storyAnnotations}
                onAddAnnotation={addAnnotation}
                onSendToRoute188={sendExcerptToRoute188}
                className="story-prose mt-6 space-y-5 font-literary text-[var(--text-primary)]"
              >
                {renderedParagraphs.map((para, idx) => (
                  <div key={idx} style={{ fontSize: `${fontSizePx}px`, lineHeight: 1.72 }}>
                    <HighlightedParagraph text={para} annotations={storyAnnotations} />
                  </div>
                ))}
              </AnnotatableContainer>

              {/* Print-with-Margin-Notes Appendix (rendered cleanly on paper in notes mode) */}
              <div className="print-margin-notes-section mt-8 border-t border-[var(--border-subtle)] pt-4">
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  Story Margin Notes & Highlights ({storyAnnotations.length})
                </h3>
                {storyAnnotations.length === 0 ? (
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Select any sentence in the text above to highlight in Gold, Burgundy, or Magenta and attach margin notes.
                  </p>
                ) : (
                  <ul className="mt-2.5 space-y-2 text-xs">
                    {storyAnnotations.map((ann) => (
                      <li
                        key={ann.id}
                        className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5"
                      >
                        <span className="font-mono-code font-semibold text-[var(--accent-burgundy)]">
                          [{ann.tag}]
                        </span>{' '}
                        <span className="font-literary italic">“{ann.quote}”</span>
                        {ann.note && (
                          <div className="mt-1 font-medium text-[var(--text-primary)]">
                            → Margin Note: {ann.note}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>

            {/* Story Lock Comprehension Gate */}
            <section className="no-print desk-sheet rounded-xl p-5 sm:p-7">
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Story Lock Comprehension & Craft Gate
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Answer all comprehension questions accurately and write your Route 188 craft reflection to unlock the next story in your queue.
              </p>

              <div className="mt-4 space-y-4">
                {activeStory.comprehensionQuestions.map((q, idx) => (
                  <div
                    key={q.id}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                  >
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {idx + 1}. {q.prompt}
                    </p>
                    <div className="mt-2.5 space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const chosen = mcAnswers[q.id] === optIdx;
                        const isRight = q.answerIndex === optIdx;
                        let cls = 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]';
                        if (submittedStory) {
                          if (isRight) cls = 'border-[#2E7D56] bg-[var(--bg-success)]';
                          else if (chosen)
                            cls = 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy-tint)]';
                        } else if (chosen) {
                          cls = 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy-tint)]';
                        }
                        return (
                          <label
                            key={optIdx}
                            className={`flex cursor-pointer items-start gap-2.5 rounded border p-2.5 text-xs ${cls}`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              checked={chosen}
                              onChange={() => {
                                if (submittedStory) setSubmittedStory(false);
                                setMcAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                              }}
                              className="mt-0.5"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                    {submittedStory && (
                      <p className="mt-2 text-xs text-[var(--text-muted)]">
                        <strong>Craft Insight:</strong> {q.explanation}
                      </p>
                    )}
                  </div>
                ))}

                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                  <label className="block text-xs font-bold text-[var(--text-primary)]">
                    {activeStory.craftReflectionPrompt}
                  </label>
                  <textarea
                    rows={3}
                    value={craftReflection}
                    onChange={(e) =>
                      setProgress((prev) => ({
                        ...prev,
                        storyReflections: {
                          ...prev.storyReflections,
                          [activeStory.id]: e.target.value,
                        },
                      }))
                    }
                    placeholder="Write 1–3 sentences connecting this craft mechanism to your own scenes (≥ 25 characters)..."
                    className="mt-2 w-full rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-2.5 text-xs"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                {submittedStory && !canUnlockStory && (
                  <span className="text-xs font-semibold text-[var(--accent-burgundy)]">
                    Ensure every multiple-choice answer is correct and your craft reflection is ≥ 25 characters.
                  </span>
                )}
                <button
                  type="button"
                  id="btn-unlock-next-story"
                  onClick={handleCompleteStoryGate}
                  className="ml-auto rounded-md bg-[var(--accent-burgundy)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-burgundy-hover)]"
                >
                  Pass Story Gate & Unlock Queue
                </button>
              </div>
            </section>
          </div>
        </div>
      ) : (
        /* Book Tracker Mode */
        <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
          <aside className="space-y-4">
            <div className="desk-sheet rounded-xl p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Assigned & Personal Shelf
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAddBook((v) => !v)}
                  className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] px-2 py-1 text-[11px] font-semibold hover:border-[var(--accent-burgundy)]"
                >
                  <Plus className="h-3 w-3" />
                  Add
                </button>
              </div>

              {showAddBook && (
                <form onSubmit={handleAddCustomBook} className="mt-2.5 space-y-2 rounded bg-[var(--bg-surface)] p-2.5">
                  <input
                    type="text"
                    value={newBookTitle}
                    onChange={(e) => setNewBookTitle(e.target.value)}
                    placeholder="Book title..."
                    className="w-full rounded border border-[var(--border-strong)] bg-white px-2 py-1 text-xs"
                  />
                  <input
                    type="text"
                    value={newBookAuthor}
                    onChange={(e) => setNewBookAuthor(e.target.value)}
                    placeholder="Author..."
                    className="w-full rounded border border-[var(--border-strong)] bg-white px-2 py-1 text-xs"
                  />
                  <button
                    type="submit"
                    className="w-full rounded bg-[var(--accent-burgundy)] py-1 text-xs font-semibold text-white"
                  >
                    Save to Shelf
                  </button>
                </form>
              )}

              <div className="mt-3 space-y-2">
                {booksStore.shelf.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => handleSelectActiveBook(b.id)}
                    className={`w-full rounded-lg border p-2.5 text-left text-xs transition ${
                      b.id === activeBook.id
                        ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-surface)]'
                    }`}
                  >
                    <div className="font-bold">{b.title}</div>
                    <div className="text-[11px] opacity-85">{b.author}</div>
                    <div className="mt-1 font-mono-code text-[10px] opacity-75">
                      At: {b.currentCheckpoint}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div className="space-y-6">
            <section className="desk-sheet rounded-xl p-5 sm:p-7">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
                <BookOpen className="h-4 w-4" />
                Active Book Checkpoint & Self-Test Recall
              </div>
              <h3 className="mt-1 font-display text-3xl font-bold text-[var(--text-primary)]">
                {activeBook.title}{' '}
                <span className="font-normal italic text-[var(--text-muted)]">
                  by {activeBook.author}
                </span>
              </h3>
              <p className="mt-2 rounded-lg border-l-4 border-l-[var(--accent-gold)] bg-[var(--bg-surface)] p-3 text-xs leading-relaxed">
                <strong>Craft Focus:</strong> {activeBook.focusNote}
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[var(--text-primary)]">
                    1. Chapter / Page Checkpoint Reached Today
                  </label>
                  <input
                    type="text"
                    value={checkpointInput}
                    onChange={(e) => setCheckpointInput(e.target.value)}
                    placeholder={`Current: ${activeBook.currentCheckpoint} -> e.g., Chapter 3 / p. 64`}
                    className="mt-1 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--text-primary)]">
                    2. Key Structural / Craft Takeaway Log
                  </label>
                  <textarea
                    rows={3}
                    value={takeawayInput}
                    onChange={(e) => setTakeawayInput(e.target.value)}
                    placeholder="Log what the author achieved structurally in these pages..."
                    className="mt-1 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-2.5 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--text-primary)]">
                    3. Closed-Book Self-Test Recall Check: {activeBook.recallPrompt}
                  </label>
                  <textarea
                    rows={3}
                    value={recallInput}
                    onChange={(e) => setRecallInput(e.target.value)}
                    placeholder="Answer from memory without glancing back at the page..."
                    className="mt-1 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-2.5 text-xs"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={
                      !checkpointInput.trim() ||
                      takeawayInput.trim().length < 15 ||
                      recallInput.trim().length < 15
                    }
                    onClick={handleLogBookSession}
                    className="rounded-md bg-[var(--accent-burgundy)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-burgundy-hover)] disabled:opacity-40"
                  >
                    Save Checkpoint & Complete Book Reading Rep
                  </button>
                </div>
              </div>
            </section>

            {booksStore.logs.length > 0 && (
              <section className="desk-sheet rounded-xl p-5">
                <h4 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Saved Book Reading Ledger ({booksStore.logs.length})
                </h4>
                <div className="mt-3 space-y-2.5">
                  {booksStore.logs.map((log) => (
                    <div
                      key={log.id}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs"
                    >
                      <div className="flex justify-between font-semibold text-[var(--accent-burgundy)]">
                        <span>
                          {log.bookTitle} — {log.checkpoint}
                        </span>
                        <span className="font-mono-code text-[var(--text-muted)]">
                          {log.dateISO}
                        </span>
                      </div>
                      <p className="mt-1 text-[var(--text-primary)]">
                        <strong>Takeaway:</strong> {log.takeaway}
                      </p>
                      <p className="mt-1 text-[var(--text-muted)]">
                        <strong>Recall:</strong> {log.recallAnswer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
