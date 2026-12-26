import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Copy,
  Palette,
  Shuffle,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  DAILY_WORDS_QUEUE,
  PREVIOUSLY_LOGGED_WORDS,
} from '../data/vaultAndFashionData';
import { useDailyReps } from '../context/DailyRepsContext';
import { speakText } from '../utils/speech';
import type { SavedColor, UnbankedColor } from '../types';

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  const num = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const srgb = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

function wcagContrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

function fallbackContrastInk(hex: string): '#1F1816' | '#FFFFFF' {
  return relativeLuminance(hex) > 0.28 ? '#1F1816' : '#FFFFFF';
}

export const VaultPill: React.FC = () => {
  const {
    progress,
    setProgress,
    colorsStore,
    graduateUnbankedColor,
    recordCompletedRep,
    todaysCompletedPills,
  } = useDailyReps();

  const [subTab, setSubTab] = useState<'word' | 'colors' | 'game'>('word');

  // Word states
  const activeWord = useMemo(() => {
    return (
      DAILY_WORDS_QUEUE.find((w) => w.id === progress.activeWordId) ||
      DAILY_WORDS_QUEUE[0]
    );
  }, [progress.activeWordId]);

  const userSentence = progress.wordSentences[activeWord.id] || '';
  const [wordMcChoice, setWordMcChoice] = useState<number | null>(null);
  const [wordSubmitted, setWordSubmitted] = useState(false);
  const [showWordArchive, setShowWordArchive] = useState(false);

  const sentenceUsesWordFamily = useMemo(() => {
    const lower = userSentence.toLowerCase();
    const forms = [
      activeWord.word,
      activeWord.family.noun,
      activeWord.family.verb,
      activeWord.family.adjective,
      activeWord.family.adverb,
    ]
      .filter(Boolean)
      .map((f) => (f as string).split(' ')[0].toLowerCase());
    const wordTokens = userSentence.trim().split(/\s+/).filter(Boolean);
    return wordTokens.length >= 6 && forms.some((f) => lower.includes(f.slice(0, Math.max(5, f.length - 2))));
  }, [activeWord, userSentence]);

  const handleCompleteWordRep = () => {
    setWordSubmitted(true);
    if (wordMcChoice === activeWord.quickCheck.answerIndex && sentenceUsesWordFamily) {
      const idx = DAILY_WORDS_QUEUE.findIndex((w) => w.id === activeWord.id);
      const next = DAILY_WORDS_QUEUE[(idx + 1) % DAILY_WORDS_QUEUE.length];
      setProgress((prev) => ({
        ...prev,
        completedWordIds: prev.completedWordIds.includes(activeWord.id)
          ? prev.completedWordIds
          : [...prev.completedWordIds, activeWord.id],
        activeWordId: next.id,
      }));
      recordCompletedRep({
        pillId: 'vault',
        itemId: activeWord.id,
        title: `Word Vault — ${activeWord.word}`,
        scorePct: 100,
        quizPoolQuestions: [activeWord.quickCheck],
      });
      setWordMcChoice(null);
      setWordSubmitted(false);
    }
  };

  // Unbanked color graduation states
  const [editingUnbanked, setEditingUnbanked] = useState<Record<string, { hex: string; es: string; fr: string; ja: string }>>({});
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [colorFilter, setColorFilter] = useState('');

  const getUnbankedDraft = (item: UnbankedColor) => {
    return (
      editingUnbanked[item.name] || {
        hex: item.suggestedHex,
        es: item.suggestedSpanish,
        fr: item.suggestedFrench,
        ja: item.suggestedJapanese,
      }
    );
  };

  const handleGraduateColor = (item: UnbankedColor) => {
    const draft = getUnbankedDraft(item);
    if (!/^#[0-9A-Fa-f]{6}$/.test(draft.hex)) return;
    graduateUnbankedColor(item.name, {
      hex: draft.hex,
      spanish: draft.es,
      french: draft.fr,
      japanese: draft.ja,
    });
    recordCompletedRep({
      pillId: 'vault',
      itemId: `color-grad-${item.name}`,
      title: `Color Vault Graduation — ${item.name} (${draft.hex.toUpperCase()})`,
    });
  };

  // Blind Swatch Recall Game & Contrast Pairing Studio
  const [gameMode, setGameMode] = useState<'swatch-to-name' | 'multilingual'>('swatch-to-name');
  const [gameSeed, setGameSeed] = useState(0);
  const [gameStreak, setGameStreak] = useState(0);
  const [gameSelected, setGameSelected] = useState<string | null>(null);

  const gameRound = useMemo(() => {
    const palette = colorsStore.savedPalette;
    const targetIdx = (gameSeed * 7 + 3) % palette.length;
    const target = palette[targetIdx];
    const distractors: SavedColor[] = [];
    let step = 5;
    while (distractors.length < 3) {
      const candidate = palette[(targetIdx + step) % palette.length];
      if (candidate.name !== target.name && !distractors.some((d) => d.name === candidate.name)) {
        distractors.push(candidate);
      }
      step += 9;
    }
    const choices = [target, ...distractors].sort((a, b) =>
      ((a.name.charCodeAt(0) + gameSeed) % 11) - ((b.name.charCodeAt(0) + gameSeed) % 11)
    );
    return { target, choices };
  }, [colorsStore.savedPalette, gameSeed]);

  const handleGamePick = (pickedName: string) => {
    if (gameSelected) return;
    setGameSelected(pickedName);
    if (pickedName === gameRound.target.name) {
      const nextStreak = gameStreak + 1;
      setGameStreak(nextStreak);
      if (nextStreak === 3) {
        recordCompletedRep({
          pillId: 'vault',
          itemId: `swatch-recall-${Date.now()}`,
          title: 'Color Vault — 3-in-a-Row Blind Swatch Recall Streak',
          scorePct: 100,
        });
      }
    } else {
      setGameStreak(0);
    }
  };

  // Harmony & WCAG Contrast Studio
  const [pairColorA, setPairColorA] = useState(colorsStore.savedPalette[6]?.hex || '#800020'); // Burgundy
  const [pairColorB, setPairColorB] = useState(colorsStore.savedPalette[15]?.hex || '#FFFFF0'); // Ivory
  const pairRatio = useMemo(() => wcagContrastRatio(pairColorA, pairColorB), [pairColorA, pairColorB]);

  const filteredSavedColors = useMemo(() => {
    if (!colorFilter.trim()) return colorsStore.savedPalette;
    const q = colorFilter.toLowerCase();
    return colorsStore.savedPalette.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.hex.toLowerCase().includes(q) ||
        c.french.toLowerCase().includes(q) ||
        c.spanish.toLowerCase().includes(q) ||
        c.japanese.toLowerCase().includes(q)
    );
  }, [colorFilter, colorsStore.savedPalette]);

  return (
    <div className="space-y-6">
      {/* Sub-Navigation Header */}
      <section className="desk-sheet rounded-xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono-code rounded bg-[var(--accent-burgundy-tint)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-burgundy)]">
                Deep Desk · Pill 6
              </span>
              {todaysCompletedPills.has('vault') && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-success)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-success)]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Vault Rep Logged
                </span>
              )}
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
              Lexicon & Chromatic Vault
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSubTab('word')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                subTab === 'word'
                  ? 'bg-[var(--accent-burgundy)] text-white'
                  : 'border border-[var(--border-strong)] bg-[var(--bg-canvas)]'
              }`}
            >
              Daily Word ({progress.completedWordIds.length + PREVIOUSLY_LOGGED_WORDS.length} Banked)
            </button>
            <button
              type="button"
              onClick={() => setSubTab('colors')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                subTab === 'colors'
                  ? 'bg-[var(--accent-burgundy)] text-white'
                  : 'border border-[var(--border-strong)] bg-[var(--bg-canvas)]'
              }`}
            >
              Color Vault ({colorsStore.savedPalette.length} Saved + {colorsStore.unbankedQueue.length} Unbanked)
            </button>
            <button
              type="button"
              onClick={() => setSubTab('game')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                subTab === 'game'
                  ? 'bg-[var(--accent-burgundy)] text-white'
                  : 'border border-[var(--border-strong)] bg-[var(--bg-canvas)]'
              }`}
            >
              Blind Swatch Game & WCAG Pairing
            </button>
          </div>
        </div>
      </section>

      {subTab === 'word' && (
        <div className="grid gap-6 lg:grid-cols-[1fr_18.5rem]">
          <section className="desk-sheet rounded-xl p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono-code text-xs font-semibold text-[var(--accent-burgundy)]">
                    {activeWord.partOfSpeech}
                  </span>
                  <span className="font-mono-code text-xs text-[var(--text-muted)]">
                    {activeWord.phonetic}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-4xl font-bold text-[var(--text-primary)]">
                  {activeWord.word}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => speakText(activeWord.word, 'en-US', 0.9)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-semibold hover:border-[var(--accent-burgundy)]"
                >
                  <Volume2 className="h-3.5 w-3.5 text-[var(--accent-burgundy)]" />
                  Pronounce
                </button>
                <select
                  aria-label="Select word from study queue"
                  value={activeWord.id}
                  onChange={(e) => {
                    setProgress((prev) => ({ ...prev, activeWordId: e.target.value }));
                    setWordMcChoice(null);
                    setWordSubmitted(false);
                  }}
                  className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-semibold"
                >
                  {DAILY_WORDS_QUEUE.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.word} {progress.completedWordIds.includes(w.id) ? '✓' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Definition
                </h4>
                <p className="mt-1 text-base font-medium text-[var(--text-primary)]">
                  {activeWord.definition}
                </p>
              </div>

              <div className="rounded-lg border-l-4 border-l-[var(--accent-gold)] bg-[var(--bg-surface)] p-3 text-xs">
                <strong>Etymology & Root Breakdown:</strong> {activeWord.etymology}
              </div>

              {/* Full Word Family */}
              <div className="grid gap-2 sm:grid-cols-4">
                {(['noun', 'verb', 'adjective', 'adverb'] as const).map((pos) => (
                  <div
                    key={pos}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-xs"
                  >
                    <div className="font-mono-code text-[10px] uppercase text-[var(--text-muted)]">
                      {pos}
                    </div>
                    <div className="mt-0.5 font-semibold text-[var(--text-primary)]">
                      {activeWord.family[pos] || '—'}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Practitioner & Literary Usage
                </h4>
                <ul className="mt-1.5 space-y-1.5 text-xs italic text-[var(--text-primary)]">
                  {activeWord.examples.map((ex, i) => (
                    <li key={i} className="border-l-2 border-[var(--border-strong)] pl-2.5">
                      “{ex}”
                    </li>
                  ))}
                </ul>
              </div>

              {/* Required Retention Checks */}
              <div className="space-y-4 border-t border-[var(--border-subtle)] pt-4">
                <div>
                  <p className="text-xs font-bold text-[var(--text-primary)]">
                    1. Root & Precision Check: {activeWord.quickCheck.prompt}
                  </p>
                  <div className="mt-2 space-y-1.5">
                    {activeWord.quickCheck.options.map((opt, idx) => (
                      <label
                        key={idx}
                        className={`flex cursor-pointer items-center gap-2 rounded border p-2 text-xs ${
                          wordMcChoice === idx
                            ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy-tint)] font-semibold'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
                        }`}
                      >
                        <input
                          type="radio"
                          name={activeWord.quickCheck.id}
                          checked={wordMcChoice === idx}
                          onChange={() => {
                            if (wordSubmitted) setWordSubmitted(false);
                            setWordMcChoice(idx);
                          }}
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--text-primary)]">
                    2. Required Original Sentence Check (use “{activeWord.word}” or a word-family form in a ≥ 6-word sentence):
                  </label>
                  <textarea
                    rows={2}
                    value={userSentence}
                    onChange={(e) =>
                      setProgress((prev) => ({
                        ...prev,
                        wordSentences: {
                          ...prev.wordSentences,
                          [activeWord.id]: e.target.value,
                        },
                      }))
                    }
                    placeholder={`Write your own sentence using "${activeWord.word}"...`}
                    className="mt-1.5 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-2.5 text-xs"
                  />
                  <div className="mt-1 text-[11px] text-[var(--text-muted)]">
                    {sentenceUsesWordFamily
                      ? '✓ Sentence includes target root and sufficient context.'
                      : 'Must contain the word (or family form) and at least 6 words.'}
                  </div>
                </div>

                {wordSubmitted && wordMcChoice !== activeWord.quickCheck.answerIndex && (
                  <p className="text-xs font-semibold text-[var(--accent-burgundy)]">
                    Re-check question 1: {activeWord.quickCheck.explanation}
                  </p>
                )}

                <div className="flex justify-end">
                  <button
                    type="button"
                    id="btn-complete-word-rep"
                    disabled={wordMcChoice === null || !sentenceUsesWordFamily}
                    onClick={handleCompleteWordRep}
                    className="rounded-md bg-[var(--accent-burgundy)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-burgundy-hover)] disabled:opacity-40"
                  >
                    Bank Word & Complete Lexicon Rep
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Previously Logged 40 Words Bank */}
          <aside className="desk-sheet rounded-xl p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Oct–Dec Word Bank (40)
              </h4>
              <button
                type="button"
                onClick={() => setShowWordArchive((v) => !v)}
                className="text-xs font-semibold text-[var(--accent-burgundy)] hover:underline"
              >
                {showWordArchive ? 'Compact' : 'Expand All'}
              </button>
            </div>
            <p className="mt-1 text-[11px] text-[var(--text-muted)]">
              Tap any previously logged word to hear its pronunciation aloud.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {(showWordArchive ? PREVIOUSLY_LOGGED_WORDS : PREVIOUSLY_LOGGED_WORDS.slice(0, 18)).map(
                (w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => speakText(w, 'en-US', 0.92)}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-1 text-xs font-medium hover:border-[var(--accent-burgundy)] hover:text-[var(--accent-burgundy)]"
                  >
                    {w}
                  </button>
                )
              )}
            </div>
          </aside>
        </div>
      )}

      {subTab === 'colors' && (
        <div className="space-y-6">
          {/* 13 Unbanked Backlog Queue for Verification & Graduation */}
          <section className="desk-sheet rounded-xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
              <div>
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Unbanked Color Queue ({colorsStore.unbankedQueue.length} Pending Graduation)
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Verify hex code and Spanish, French, and Japanese romanization to graduate a backlog pigment into your permanent Saved Palette.
                </p>
              </div>
            </div>

            {colorsStore.unbankedQueue.length === 0 ? (
              <p className="mt-4 text-xs font-semibold text-[var(--ink-success)]">
                All 13 backlog colors have been verified and graduated into your Saved Palette!
              </p>
            ) : (
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {colorsStore.unbankedQueue.map((item) => {
                  const draft = getUnbankedDraft(item);
                  return (
                    <div
                      key={item.name}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            aria-label={`Pick hex for ${item.name}`}
                            value={/^#[0-9A-Fa-f]{6}$/.test(draft.hex) ? draft.hex : item.suggestedHex}
                            onChange={(e) =>
                              setEditingUnbanked((prev) => ({
                                ...prev,
                                [item.name]: { ...draft, hex: e.target.value.toUpperCase() },
                              }))
                            }
                            className="h-8 w-8 cursor-pointer rounded border border-[var(--border-strong)]"
                          />
                          <div>
                            <div className="text-sm font-bold text-[var(--text-primary)]">
                              {item.name}
                            </div>
                            <input
                              type="text"
                              value={draft.hex}
                              onChange={(e) =>
                                setEditingUnbanked((prev) => ({
                                  ...prev,
                                  [item.name]: { ...draft, hex: e.target.value },
                                }))
                              }
                              className="font-mono-code w-24 rounded border border-[var(--border-subtle)] bg-white px-1.5 py-0.5 text-[11px]"
                            />
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleGraduateColor(item)}
                          className="rounded-md bg-[var(--accent-burgundy)] px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[var(--accent-burgundy-hover)]"
                        >
                          Graduate →
                        </button>
                      </div>

                      <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-[11px]">
                        <input
                          type="text"
                          value={draft.es}
                          aria-label={`${item.name} Spanish`}
                          onChange={(e) =>
                            setEditingUnbanked((prev) => ({
                              ...prev,
                              [item.name]: { ...draft, es: e.target.value },
                            }))
                          }
                          className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-1"
                          title="Spanish"
                        />
                        <input
                          type="text"
                          value={draft.fr}
                          aria-label={`${item.name} French`}
                          onChange={(e) =>
                            setEditingUnbanked((prev) => ({
                              ...prev,
                              [item.name]: { ...draft, fr: e.target.value },
                            }))
                          }
                          className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-1"
                          title="French"
                        />
                        <input
                          type="text"
                          value={draft.ja}
                          aria-label={`${item.name} Japanese`}
                          onChange={(e) =>
                            setEditingUnbanked((prev) => ({
                              ...prev,
                              [item.name]: { ...draft, ja: e.target.value },
                            }))
                          }
                          className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-1"
                          title="Japanese"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Saved 42+ Palette Grid */}
          <section className="desk-sheet rounded-xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
              <div>
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Saved Chromatic Archive ({colorsStore.savedPalette.length} Swatches)
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Multilingual pigment cards (Spanish · French · Japanese) with dynamic foreground contrast.
                </p>
              </div>
              <input
                type="search"
                value={colorFilter}
                onChange={(e) => setColorFilter(e.target.value)}
                placeholder="Filter by name, hex, French, Spanish, Japanese..."
                className="w-64 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs"
              />
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredSavedColors.map((c) => (
                <div
                  key={`${c.name}-${c.hex}`}
                  className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] shadow-sm"
                >
                  <div
                    style={
                      {
                        '--swatch-bg': c.hex,
                        '--swatch-fg-fallback': fallbackContrastInk(c.hex),
                      } as React.CSSProperties
                    }
                    className="swatch-dynamic flex h-24 flex-col justify-between p-3"
                  >
                    <div className="flex items-center justify-between text-[11px] font-semibold opacity-90">
                      <span>{c.added}</span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(c.hex);
                          setCopiedHex(c.hex);
                          setTimeout(() => setCopiedHex(null), 1200);
                        }}
                        className="font-mono-code inline-flex items-center gap-1 rounded bg-black/15 px-1.5 py-0.5 text-[10px]"
                      >
                        <Copy className="h-2.5 w-2.5" />
                        {copiedHex === c.hex ? 'Copied' : c.hex}
                      </button>
                    </div>
                    <div className="font-display text-xl font-bold leading-tight">{c.name}</div>
                  </div>
                  <div className="space-y-1 p-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[var(--text-muted)]">ES:</span>
                      <button
                        type="button"
                        onClick={() => speakText(c.spanish, 'es-ES')}
                        className="font-medium hover:text-[var(--accent-burgundy)]"
                      >
                        {c.spanish} 🔊
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[var(--text-muted)]">FR:</span>
                      <button
                        type="button"
                        onClick={() => speakText(c.french, 'fr-FR')}
                        className="font-medium hover:text-[var(--accent-burgundy)]"
                      >
                        {c.french} 🔊
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[var(--text-muted)]">JA:</span>
                      <span className="font-mono-code text-[11px] text-[var(--text-primary)]">
                        {c.japanese}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {subTab === 'game' && (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Blind Swatch Recall Game */}
          <section className="desk-sheet rounded-xl p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[var(--accent-burgundy)]" />
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Blind Swatch Recall Game
                </h3>
              </div>
              <span className="font-mono-code rounded bg-[var(--accent-gold-tint)] px-2.5 py-1 text-xs font-bold text-[#5E4708]">
                Streak: {gameStreak} (3 logs a rep!)
              </span>
            </div>

            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setGameMode('swatch-to-name');
                  setGameSelected(null);
                }}
                className={`rounded px-2.5 py-1 text-xs font-semibold ${
                  gameMode === 'swatch-to-name'
                    ? 'bg-[var(--bg-header)] text-white'
                    : 'border border-[var(--border-strong)]'
                }`}
              >
                Swatch → Pigment Name
              </button>
              <button
                type="button"
                onClick={() => {
                  setGameMode('multilingual');
                  setGameSelected(null);
                }}
                className={`rounded px-2.5 py-1 text-xs font-semibold ${
                  gameMode === 'multilingual'
                    ? 'bg-[var(--bg-header)] text-white'
                    : 'border border-[var(--border-strong)]'
                }`}
              >
                FR / ES / JA Clue → Swatch
              </button>
            </div>

            {gameMode === 'swatch-to-name' ? (
              <div
                style={{ backgroundColor: gameRound.target.hex }}
                className="mt-4 flex h-40 items-center justify-center rounded-xl border border-[var(--border-strong)] shadow-inner"
              >
                {gameSelected && (
                  <span className="font-mono-code rounded bg-black/65 px-3 py-1 text-xs font-bold text-white">
                    {gameRound.target.name} · {gameRound.target.hex}
                  </span>
                )}
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 text-center">
                <div className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Identify the English Pigment from Multilingual Clues
                </div>
                <div className="mt-2 font-display text-2xl font-bold text-[var(--accent-burgundy)]">
                  FR: “{gameRound.target.french}” · ES: “{gameRound.target.spanish}”
                </div>
                <div className="font-mono-code mt-1 text-xs text-[var(--text-muted)]">
                  JA: {gameRound.target.japanese}
                </div>
              </div>
            )}

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {gameRound.choices.map((ch) => {
                const isRight = ch.name === gameRound.target.name;
                const picked = gameSelected === ch.name;
                let cls = 'border-[var(--border-strong)] bg-[var(--bg-canvas)]';
                if (gameSelected) {
                  if (isRight) cls = 'border-[#2E7D56] bg-[var(--bg-success)] font-bold';
                  else if (picked)
                    cls = 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy-tint)]';
                }
                return (
                  <button
                    key={ch.name}
                    type="button"
                    onClick={() => handleGamePick(ch.name)}
                    className={`flex items-center justify-between rounded-lg border p-3 text-left text-xs transition ${cls}`}
                  >
                    <span>{ch.name}</span>
                    {gameMode === 'multilingual' && (
                      <span
                        style={{ backgroundColor: ch.hex }}
                        className="h-5 w-5 rounded-full border border-black/20"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between">
              {gameSelected ? (
                <span className="text-xs font-semibold">
                  {gameSelected === gameRound.target.name ? (
                    <span className="text-[var(--ink-success)]">
                      Spot on! {gameRound.target.name} ({gameRound.target.hex})
                    </span>
                  ) : (
                    <span className="text-[var(--accent-burgundy)]">
                      It was {gameRound.target.name} ({gameRound.target.hex}).
                    </span>
                  )}
                </span>
              ) : (
                <span className="text-xs text-[var(--text-muted)]">
                  Tap the matching pigment above.
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  setGameSeed((s) => s + 1);
                  setGameSelected(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-burgundy)] px-3.5 py-1.5 text-xs font-semibold text-white"
              >
                <Shuffle className="h-3.5 w-3.5" />
                Next Swatch
              </button>
            </div>
          </section>

          {/* WCAG Contrast & Harmony Pairing Preview */}
          <section className="desk-sheet rounded-xl p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Palette className="h-4 w-4 text-[var(--accent-burgundy)]" />
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Contrast & Harmony Pairing Studio
              </h3>
            </div>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Test editorial cover typography or Soulaan textile pairings across your 42+ Vault pigments.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold">Background Swatch</label>
                <select
                  value={pairColorA}
                  onChange={(e) => setPairColorA(e.target.value)}
                  className="mt-1 w-full rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs"
                >
                  {colorsStore.savedPalette.map((c) => (
                    <option key={`a-${c.name}`} value={c.hex}>
                      {c.name} ({c.hex})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold">Foreground / Accent Swatch</label>
                <select
                  value={pairColorB}
                  onChange={(e) => setPairColorB(e.target.value)}
                  className="mt-1 w-full rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs"
                >
                  {colorsStore.savedPalette.map((c) => (
                    <option key={`b-${c.name}`} value={c.hex}>
                      {c.name} ({c.hex})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div
              style={{ backgroundColor: pairColorA, color: pairColorB }}
              className="mt-4 rounded-xl border border-[var(--border-strong)] p-6 transition"
            >
              <div className="font-mono-code text-[11px] uppercase tracking-widest">
                SOULAAN ISSUE ONE · EDITORIAL SPREAD PREVIEW
              </div>
              <div className="mt-2 font-display text-3xl font-bold">
                Quiet Southern Light
              </div>
              <p className="mt-2 text-xs leading-relaxed">
                Testing body copy legibility, garment piping contrast, and masthead hierarchy between{' '}
                {pairColorA} and {pairColorB}.
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs">
              <div>
                WCAG Contrast Ratio:{' '}
                <strong className="font-mono-code text-sm">{pairRatio}:1</strong>
              </div>
              <div className="flex gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono-code text-[11px] font-bold ${
                    pairRatio >= 3.0
                      ? 'bg-[var(--bg-success)] text-[var(--ink-success)]'
                      : 'bg-[var(--accent-burgundy-tint)] text-[var(--accent-burgundy)]'
                  }`}
                >
                  Large Text AA (3:1): {pairRatio >= 3.0 ? 'PASS' : 'FAIL'}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono-code text-[11px] font-bold ${
                    pairRatio >= 4.5
                      ? 'bg-[var(--bg-success)] text-[var(--ink-success)]'
                      : 'bg-[var(--accent-burgundy-tint)] text-[var(--accent-burgundy)]'
                  }`}
                >
                  Body AA (4.5:1): {pairRatio >= 4.5 ? 'PASS' : 'FAIL'}
                </span>
              </div>
            </div>
            {pairRatio >= 7 && (
              <div className="mt-2 flex items-center gap-1 text-xs font-semibold text-[var(--ink-success)]">
                <Award className="h-3.5 w-3.5" />
                Achieves WCAG AAA (≥ 7.0:1) editorial print legibility.
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
