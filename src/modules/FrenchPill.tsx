import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCw, Volume2, Award } from 'lucide-react';
import { FRENCH_CURRICULUM } from '../data/frenchData';
import { useDailyReps } from '../context/DailyRepsContext';
import { speakText } from '../utils/speech';

const ACCENT_CHARS = ['é', 'è', 'ê', 'à', 'ç', 'ù', 'î', 'ô', '’'];

export const FrenchPill: React.FC = () => {
  const {
    progress,
    setProgress,
    recordCompletedRep,
    todaysCompletedPills,
  } = useDailyReps();

  const [slowAudio, setSlowAudio] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [srsRatings, setSrsRatings] = useState<Record<string, 'Again' | 'Hard' | 'Good' | 'Easy'>>({});
  const [drillInputs, setDrillInputs] = useState<Record<string, string>>({});
  const [focusedDrillId, setFocusedDrillId] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const activeUnit = useMemo(() => {
    return (
      FRENCH_CURRICULUM.find((u) => u.id === progress.activeFrenchUnitId) ||
      FRENCH_CURRICULUM[0]
    );
  }, [progress.activeFrenchUnitId]);

  const audioRate = slowAudio ? 0.72 : 0.94;
  const activeCard = activeUnit.flashcards[cardIndex % activeUnit.flashcards.length];

  const isDrillCorrect = (drillId: string, accepted: string[]) => {
    const val = (drillInputs[drillId] || '').trim().toLowerCase().replace(/’/g, "'");
    return accepted.some((a) => a.toLowerCase().replace(/’/g, "'") === val);
  };

  const allDrillsSolved = useMemo(
    () => activeUnit.drills.every((d) => isDrillCorrect(d.id, d.acceptedAnswers)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeUnit.drills, drillInputs]
  );

  const quizAllCorrect = useMemo(
    () => activeUnit.quiz.every((q) => quizAnswers[q.id] === q.answerIndex),
    [activeUnit.quiz, quizAnswers]
  );

  const handleSelectUnit = (unitId: string) => {
    setProgress((prev) => ({ ...prev, activeFrenchUnitId: unitId }));
    setCardIndex(0);
    setCardFlipped(false);
    setDrillInputs({});
    setQuizAnswers({});
    setSubmitted(false);
  };

  const insertAccent = (ch: string) => {
    if (!focusedDrillId) return;
    setDrillInputs((prev) => ({
      ...prev,
      [focusedDrillId]: `${prev[focusedDrillId] || ''}${ch}`,
    }));
  };

  const handleRateCard = (rating: 'Again' | 'Hard' | 'Good' | 'Easy') => {
    setSrsRatings((prev) => ({ ...prev, [activeCard.id]: rating }));
    setCardFlipped(false);
    setCardIndex((i) => (i + 1) % activeUnit.flashcards.length);
  };

  const handleCompleteUnit = () => {
    setSubmitted(true);
    if (allDrillsSolved && quizAllCorrect) {
      const idx = FRENCH_CURRICULUM.findIndex((u) => u.id === activeUnit.id);
      const nextUnit = FRENCH_CURRICULUM[idx + 1];
      setProgress((prev) => ({
        ...prev,
        completedFrenchUnitIds: prev.completedFrenchUnitIds.includes(activeUnit.id)
          ? prev.completedFrenchUnitIds
          : [...prev.completedFrenchUnitIds, activeUnit.id],
        activeFrenchUnitId: nextUnit ? nextUnit.id : prev.activeFrenchUnitId,
      }));
      recordCompletedRep({
        pillId: 'french',
        itemId: activeUnit.id,
        title: `French — ${activeUnit.title}`,
        scorePct: 100,
        quizPoolQuestions: activeUnit.quiz,
      });
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[17rem_1fr]">
      {/* Ordered Curriculum Sidebar */}
      <aside className="no-print space-y-4">
        <div className="desk-sheet rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
              Core Trio · Pill 3
            </span>
            <span className="font-mono-code text-xs text-[var(--text-muted)]">
              {progress.completedFrenchUnitIds.length}/{FRENCH_CURRICULUM.length}
            </span>
          </div>
          <h2 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
            French Progression
          </h2>
          <div className="mt-3 space-y-1.5">
            {FRENCH_CURRICULUM.map((u) => {
              const done = progress.completedFrenchUnitIds.includes(u.id);
              const active = u.id === activeUnit.id;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => handleSelectUnit(u.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition ${
                    active
                      ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] font-semibold text-white'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:bg-[var(--bg-surface)]'
                  }`}
                >
                  <span className="line-clamp-2">{u.title}</span>
                  {done && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" />}
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main French Study Sheet */}
      <div className="space-y-6">
        <section className="desk-sheet rounded-xl p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono-code rounded bg-[var(--accent-burgundy-tint)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-burgundy)]">
                  Audio fr-FR Enabled
                </span>
                {todaysCompletedPills.has('french') && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-success)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-success)]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    French Rep Logged Today
                  </span>
                )}
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {activeUnit.title}
              </h2>
              <p className="text-xs text-[var(--text-muted)]">{activeUnit.subtitle}</p>
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-semibold">
              <input
                type="checkbox"
                checked={slowAudio}
                onChange={(e) => setSlowAudio(e.target.checked)}
              />
              <span>Slow Cadence (0.72×)</span>
            </label>
          </div>

          <div className="mt-4 rounded-lg border-l-4 border-l-[var(--accent-gold)] bg-[var(--bg-surface)] p-3.5 text-xs leading-relaxed text-[var(--text-primary)]">
            <strong>Phonetics & Structure Note:</strong> {activeUnit.grammarNote}
          </div>

          {/* Conjugation & Phrase Table with Read-Aloud */}
          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-strong)] text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  <th className="py-2 pr-3">Pronoun / Key</th>
                  <th className="py-2 pr-3">French Form</th>
                  <th className="py-2 pr-3">Phonetic Cue</th>
                  <th className="py-2 pr-3">English</th>
                  <th className="py-2 text-right">Audio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {activeUnit.tableRows.map((row) => (
                  <tr key={row.pronounOrKey} className="hover:bg-[var(--bg-surface)]/50">
                    <td className="py-2.5 pr-3 font-semibold">{row.pronounOrKey}</td>
                    <td className="font-mono-code py-2.5 pr-3 font-semibold text-[var(--accent-burgundy)]">
                      {row.form}
                    </td>
                    <td className="py-2.5 pr-3 italic text-[var(--text-muted)]">
                      {row.pronunciation}
                    </td>
                    <td className="py-2.5 pr-3">{row.meaning}</td>
                    <td className="py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          speakText(
                            row.pronounOrKey.includes('(') ? row.form : `${row.pronounOrKey} ${row.form}`,
                            'fr-FR',
                            audioRate
                          )
                        }
                        aria-label={`Pronounce ${row.form}`}
                        className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2 py-1 text-[11px] font-semibold hover:border-[var(--accent-burgundy)]"
                      >
                        <Volume2 className="h-3 w-3 text-[var(--accent-burgundy)]" />
                        Speak
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Spaced-Repetition Flashcard Deck */}
        <section className="desk-sheet rounded-xl p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Spaced-Repetition Flashcard Deck
            </h3>
            <span className="font-mono-code text-xs text-[var(--text-muted)]">
              Card {(cardIndex % activeUnit.flashcards.length) + 1} of{' '}
              {activeUnit.flashcards.length}
            </span>
          </div>

          <div className="mt-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-5 text-center shadow-sm">
            <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
              <span>
                {srsRatings[activeCard.id]
                  ? `Last rated: ${srsRatings[activeCard.id]}`
                  : 'Unrated this session'}
              </span>
              <button
                type="button"
                onClick={() => speakText(activeCard.french, 'fr-FR', audioRate)}
                className="inline-flex items-center gap-1 font-semibold text-[var(--accent-burgundy)] hover:underline"
              >
                <Volume2 className="h-3.5 w-3.5" />
                Play French Audio
              </button>
            </div>

            <div className="my-4">
              <p className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {activeCard.french}
              </p>
              <p className="mt-1 font-mono-code text-xs text-[var(--text-muted)]">
                [{activeCard.phonetic}]
              </p>
            </div>

            {cardFlipped ? (
              <div className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                <p className="text-base font-bold text-[var(--accent-burgundy)]">
                  {activeCard.english}
                </p>
                <p className="text-xs italic text-[var(--text-primary)]">
                  “{activeCard.exampleFr}” — {activeCard.exampleEn}
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-2 pt-1">
                  {(['Again', 'Hard', 'Good', 'Easy'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => handleRateCard(r)}
                      className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold hover:border-[var(--accent-burgundy)] hover:text-[var(--accent-burgundy)]"
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setCardFlipped(true)}
                className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-[var(--bg-header)] px-4 py-2 text-xs font-semibold text-[#F7F3EB] hover:bg-[#3A2724]"
              >
                <RotateCw className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                Reveal Meaning & Rate Recall
              </button>
            )}
          </div>
        </section>

        {/* Fill-in-the-Blank Drills + Unit Comprehension Gate */}
        <section className="desk-sheet rounded-xl p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
            <div>
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Conjugation Drills & Retention Check
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Solve all fill-in-the-blank drills and answer the phonetic/grammar check to complete this French rep.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              {ACCENT_CHARS.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => insertAccent(ch)}
                  className="font-mono-code rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2 py-0.5 text-xs font-semibold hover:border-[var(--accent-burgundy)]"
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {activeUnit.drills.map((d) => {
              const solved = isDrillCorrect(d.id, d.acceptedAnswers);
              return (
                <div
                  key={d.id}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--text-muted)]">
                      {d.prompt}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakText(d.fullFrenchAudio, 'fr-FR', audioRate)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-burgundy)] hover:underline"
                    >
                      <Volume2 className="h-3 w-3" />
                      Hear Sentence
                    </button>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-2 text-sm font-medium">
                    <span>{d.sentenceBefore}</span>
                    <input
                      type="text"
                      value={drillInputs[d.id] || ''}
                      onFocus={() => setFocusedDrillId(d.id)}
                      onChange={(e) => {
                        if (submitted) setSubmitted(false);
                        setDrillInputs((prev) => ({ ...prev, [d.id]: e.target.value }));
                      }}
                      placeholder="..."
                      className={`font-mono-code w-36 rounded border px-2.5 py-1 text-xs font-semibold ${
                        solved
                          ? 'border-[#2E7D56] bg-[var(--bg-success)] text-[var(--ink-success)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-elevated)]'
                      }`}
                    />
                    <span>{d.sentenceAfter}</span>
                    {solved && <CheckCircle2 className="h-4 w-4 text-[var(--ink-success)]" />}
                  </div>
                  <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">Hint: {d.hint}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-5 space-y-3 border-t border-[var(--border-subtle)] pt-4">
            {activeUnit.quiz.map((q, idx) => (
              <div
                key={q.id}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
              >
                <p className="text-xs font-bold text-[var(--text-primary)]">
                  Q{idx + 1}. {q.prompt}
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const chosen = quizAnswers[q.id] === optIdx;
                    return (
                      <label
                        key={optIdx}
                        className={`flex cursor-pointer items-center gap-2 rounded border p-2 text-xs ${
                          chosen
                            ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy-tint)] font-semibold'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]'
                        }`}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          checked={chosen}
                          onChange={() => {
                            if (submitted) setSubmitted(false);
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                          }}
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
                {submitted && (
                  <p className="mt-2 text-xs text-[var(--text-muted)]">
                    <strong>Note:</strong> {q.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
            {submitted && (
              <div className="flex items-center gap-2 text-xs font-bold">
                <Award
                  className={`h-4 w-4 ${
                    allDrillsSolved && quizAllCorrect
                      ? 'text-[var(--ink-success)]'
                      : 'text-[var(--accent-burgundy)]'
                  }`}
                />
                <span>
                  {allDrillsSolved && quizAllCorrect
                    ? 'Bravo ! French unit passed & Core Trio rep recorded.'
                    : 'Check remaining fill-in-the-blank spelling or quiz selections above.'}
                </span>
              </div>
            )}
            <button
              type="button"
              id="btn-complete-french-rep"
              onClick={handleCompleteUnit}
              className="ml-auto rounded-md bg-[var(--accent-burgundy)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-burgundy-hover)]"
            >
              Verify Drills & Complete French Rep
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
