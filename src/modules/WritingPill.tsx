import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Feather,
  Film,
  Plus,
  Quote,
  Sparkles,
  BookText,
} from 'lucide-react';
import { useDailyReps } from '../context/DailyRepsContext';
import { ROUTE_188_BEAT_TEMPLATES, WEEKLY_CRAFT_PROMPTS } from '../data/archiveData';
import type { Route188Draft } from '../types';

export const WritingPill: React.FC = () => {
  const {
    writingStore,
    setWritingStore,
    annotations,
    recordCompletedRep,
    todaysCompletedPills,
  } = useDailyReps();

  const [selectedPromptId, setSelectedPromptId] = useState(WEEKLY_CRAFT_PROMPTS[0].id);
  const [craftSelfCheck, setCraftSelfCheck] = useState('');
  const [repFeedback, setRepFeedback] = useState<string | null>(null);

  const activeDraft = useMemo(() => {
    return (
      writingStore.drafts.find((d) => d.id === writingStore.activeDraftId) ||
      writingStore.drafts[0]
    );
  }, [writingStore.activeDraftId, writingStore.drafts]);

  const wordCount = useMemo(() => {
    const trimmed = activeDraft.content.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }, [activeDraft.content]);

  const updateActiveDraft = (patch: Partial<Route188Draft>) => {
    setWritingStore((prev) => ({
      ...prev,
      drafts: prev.drafts.map((d) =>
        d.id === activeDraft.id
          ? { ...d, ...patch, updatedAt: new Date().toISOString() }
          : d
      ),
    }));
  };

  const handleCreateScene = (track: Route188Draft['track']) => {
    const newDraft: Route188Draft = {
      id: `draft-${Date.now()}`,
      track,
      sceneTitle:
        track === 'screenplay'
          ? 'EXT. US-84 TEXACO STATION - NIGHT (1998)'
          : track === 'prompt'
          ? WEEKLY_CRAFT_PROMPTS.find((p) => p.id === selectedPromptId)?.title || 'Craft Scene'
          : 'New Route 188 Novel Scene',
      location1998: 'South Georgia to East Texas · Summer 1998',
      povCharacter: track === 'screenplay' ? 'Dual / Camera' : 'Janie',
      content: '',
      beatsCompleted: [],
      updatedAt: new Date().toISOString(),
    };
    setWritingStore((prev) => ({
      ...prev,
      drafts: [newDraft, ...prev.drafts],
      activeDraftId: newDraft.id,
    }));
    setRepFeedback(null);
  };

  const insertSnippet = (snippet: string) => {
    const sep = activeDraft.content.endsWith('\n') || !activeDraft.content ? '' : '\n\n';
    updateActiveDraft({ content: `${activeDraft.content}${sep}${snippet}` });
  };

  const beats = ROUTE_188_BEAT_TEMPLATES[activeDraft.track];

  const toggleBeat = (beat: string) => {
    const exists = activeDraft.beatsCompleted.includes(beat);
    updateActiveDraft({
      beatsCompleted: exists
        ? activeDraft.beatsCompleted.filter((b) => b !== beat)
        : [...activeDraft.beatsCompleted, beat],
    });
  };

  // Combine Reading excerpts explicitly sent to Route 188 + any annotation tagged "Route 188" or "Craft"
  const inspirationCards = useMemo(() => {
    const routeAnns = annotations
      .filter((a) => a.tag === 'Route 188' || a.tag === 'Craft')
      .map((a) => ({
        id: a.id,
        quote: a.quote,
        note: a.note,
        sourceTitle: a.sourceTitle,
      }));
    const seen = new Set<string>();
    const merged: { id: string; quote: string; note: string; sourceTitle: string }[] = [];
    for (const item of [...writingStore.importedExcerpts, ...routeAnns]) {
      const key = `${item.sourceTitle}::${item.quote}`;
      if (!seen.has(key)) {
        seen.add(key);
        merged.push(item);
      }
    }
    return merged;
  }, [annotations, writingStore.importedExcerpts]);

  const canCompleteRep =
    wordCount >= 60 &&
    activeDraft.beatsCompleted.length >= 2 &&
    craftSelfCheck.trim().length >= 12;

  const handleLogWritingRep = () => {
    if (!canCompleteRep) return;
    recordCompletedRep({
      pillId: 'writing',
      itemId: activeDraft.id,
      title: `Route 188 (${activeDraft.track}) — ${activeDraft.sceneTitle} (${wordCount} words)`,
    });
    setRepFeedback(
      `Logged Writing Rep! ${wordCount} words saved locally under daily_reps_v1_writing.`
    );
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      {/* Distraction-Free Vellum Drafting Desk */}
      <div className="space-y-5">
        <section className="desk-sheet rounded-xl p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-code rounded bg-[var(--accent-burgundy-tint)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-burgundy)]">
                  Core Trio · Pill 2
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  Route 188 (1998 South GA → Texas · Janie & Oliver) — Direct Craft Focus
                </span>
                {todaysCompletedPills.has('writing') && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-success)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-success)]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Writing Rep Logged Today
                  </span>
                )}
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                Route 188 Drafting Room
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleCreateScene('novel')}
                className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-burgundy)]"
              >
                <BookText className="h-3.5 w-3.5 text-[var(--accent-burgundy)]" />
                + Novel Scene
              </button>
              <button
                type="button"
                onClick={() => handleCreateScene('screenplay')}
                className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-burgundy)]"
              >
                <Film className="h-3.5 w-3.5 text-[var(--accent-burgundy)]" />
                + Screenplay Scene
              </button>
              <button
                type="button"
                onClick={() => handleCreateScene('prompt')}
                className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-burgundy)]"
              >
                <Plus className="h-3.5 w-3.5 text-[var(--accent-gold-deep)]" />
                + Craft Prompt
              </button>
            </div>
          </div>

          {/* Scene Switcher & Metadata */}
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Saved Scenes ({writingStore.drafts.length})
              </label>
              <select
                value={activeDraft.id}
                onChange={(e) =>
                  setWritingStore((prev) => ({ ...prev, activeDraftId: e.target.value }))
                }
                className="mt-1 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-medium"
              >
                {writingStore.drafts.map((d) => (
                  <option key={d.id} value={d.id}>
                    [{d.track.toUpperCase()}] {d.sceneTitle}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                1998 Milepost / Setting
              </label>
              <input
                type="text"
                value={activeDraft.location1998}
                onChange={(e) => updateActiveDraft({ location1998: e.target.value })}
                className="mt-1 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                POV / Lens
              </label>
              <select
                value={activeDraft.povCharacter}
                onChange={(e) =>
                  updateActiveDraft({
                    povCharacter: e.target.value as Route188Draft['povCharacter'],
                  })
                }
                className="mt-1 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs"
              >
                <option value="Janie">Janie (Close 3rd / 1st)</option>
                <option value="Oliver">Oliver (Close 3rd / 1st)</option>
                <option value="Dual / Camera">Dual / Screenplay Camera</option>
              </select>
            </div>
          </div>

          <div className="mt-3">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Scene Heading / Chapter Title
            </label>
            <input
              type="text"
              value={activeDraft.sceneTitle}
              onChange={(e) => updateActiveDraft({ sceneTitle: e.target.value })}
              className="mt-1 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 font-display text-lg font-bold text-[var(--text-primary)]"
            />
          </div>

          {activeDraft.track === 'screenplay' && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5 rounded-md bg-[var(--bg-surface)] p-2 text-[11px]">
              <span className="font-mono-code font-semibold text-[var(--text-muted)]">
                1998 Script Blocks:
              </span>
              <button
                type="button"
                onClick={() => insertSnippet('INT. OLIVER’S BUICK - HIGHWAY 84 - NIGHT (1998)\n\n')}
                className="font-mono-code rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2 py-0.5 hover:border-[var(--accent-burgundy)]"
              >
                + SLUGLINE
              </button>
              <button
                type="button"
                onClick={() => insertSnippet('                    JANIE\n          ')}
                className="font-mono-code rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2 py-0.5 hover:border-[var(--accent-burgundy)]"
              >
                + JANIE
              </button>
              <button
                type="button"
                onClick={() => insertSnippet('                    OLIVER\n          ')}
                className="font-mono-code rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2 py-0.5 hover:border-[var(--accent-burgundy)]"
              >
                + OLIVER
              </button>
              <button
                type="button"
                onClick={() => insertSnippet('                                                  CUT TO:\n')}
                className="font-mono-code rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2 py-0.5 hover:border-[var(--accent-burgundy)]"
              >
                + CUT TO:
              </button>
            </div>
          )}

          {/* Main Editor */}
          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span>
                Track:{' '}
                <strong className="uppercase text-[var(--accent-burgundy)]">
                  {activeDraft.track}
                </strong>
              </span>
              <span className="font-mono-code font-semibold text-[var(--text-primary)]">
                {wordCount} words {wordCount < 60 ? '(target ≥ 60 words for daily rep)' : '✓'}
              </span>
            </div>
            <textarea
              id="route-188-editor"
              rows={14}
              value={activeDraft.content}
              onChange={(e) => updateActiveDraft({ content: e.target.value })}
              placeholder={
                activeDraft.track === 'screenplay'
                  ? 'EXT. SOUTH GEORGIA TWO-LANE - DUSK (JULY 1998)\n\nHeat shimmer rises off wet tar. JANIE (20s) unfolds a creased paper map across the hood while OLIVER checks the radiator...'
                  : 'Write the concrete 1998 image first—let physical objects and highway heat carry what Janie and Oliver refuse to name directly...'
              }
              className={`w-full rounded-xl border border-[var(--border-strong)] bg-[#FCFBF8] p-4 leading-relaxed text-[var(--text-primary)] shadow-inner focus:border-[var(--accent-burgundy)] focus:outline-none ${
                activeDraft.track === 'screenplay'
                  ? 'font-mono-code text-xs'
                  : 'font-literary text-base'
              }`}
            />
          </div>

          {/* Craft Verification Gate */}
          <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Scene Beat & Craft Verification Gate (Required to Complete Rep)
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              Check at least 2 craft beats achieved in today’s pages, draft ≥ 60 words, and log 1 line of honest self-critique.
            </p>
            <div className="mt-3 space-y-2">
              {beats.map((b) => (
                <label
                  key={b}
                  className="flex cursor-pointer items-start gap-2.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 text-xs"
                >
                  <input
                    type="checkbox"
                    checked={activeDraft.beatsCompleted.includes(b)}
                    onChange={() => toggleBeat(b)}
                    className="mt-0.5"
                  />
                  <span>{b}</span>
                </label>
              ))}
            </div>

            <div className="mt-3">
              <label className="block text-xs font-semibold text-[var(--text-primary)]">
                Rigorous Self-Critique Check: Which concrete image or subtext turn works hardest here—or what still needs cutting?
              </label>
              <input
                type="text"
                value={craftSelfCheck}
                onChange={(e) => setCraftSelfCheck(e.target.value)}
                placeholder="e.g., Cut 3 abstract emotion adjectives in para 2; let the warm cassette tape carry the tension..."
                className="mt-1.5 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-xs"
              />
            </div>

            {repFeedback && (
              <p className="mt-3 rounded-md bg-[var(--bg-success)] px-3 py-2 text-xs font-semibold text-[var(--ink-success)]">
                {repFeedback}
              </p>
            )}

            <div className="mt-3.5 flex justify-end">
              <button
                type="button"
                id="btn-complete-writing-rep"
                disabled={!canCompleteRep}
                onClick={handleLogWritingRep}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-burgundy)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-burgundy-hover)] disabled:opacity-40"
              >
                <Feather className="h-3.5 w-3.5" />
                Complete Today’s Route 188 Writing Rep
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Right Rail: Weekly Craft Prompts & Imported Reading Excerpts */}
      <aside className="space-y-5">
        <section className="desk-sheet rounded-xl p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-burgundy)]">
            <Sparkles className="h-3.5 w-3.5" />
            Weekly Craft & Scene Prompts
          </div>
          <select
            value={selectedPromptId}
            onChange={(e) => setSelectedPromptId(e.target.value)}
            className="mt-2.5 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-semibold"
          >
            {WEEKLY_CRAFT_PROMPTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
          {(() => {
            const p =
              WEEKLY_CRAFT_PROMPTS.find((item) => item.id === selectedPromptId) ||
              WEEKLY_CRAFT_PROMPTS[0];
            return (
              <div className="mt-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs">
                <div className="font-mono-code text-[10px] font-semibold text-[var(--accent-gold-deep)]">
                  {p.source}
                </div>
                <p className="mt-1 leading-relaxed text-[var(--text-primary)]">{p.prompt}</p>
                <button
                  type="button"
                  onClick={() => insertSnippet(`[Prompt Lens: ${p.title}]\n`)}
                  className="mt-2 font-semibold text-[var(--accent-burgundy)] hover:underline"
                >
                  Drop Prompt Header into Scene →
                </button>
              </div>
            );
          })()}
        </section>

        <section className="desk-sheet rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-burgundy)]">
              <Quote className="h-3.5 w-3.5" />
              Reading Excerpts Drawer
            </span>
            <span className="font-mono-code text-xs text-[var(--text-muted)]">
              {inspirationCards.length}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-[var(--text-muted)]">
            Quotes sent from the Reading pill (“Send Excerpt & Notes to Route 188”) appear here for one-click insertion.
          </p>

          {inspirationCards.length === 0 ? (
            <div className="mt-3 rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)] p-3 text-xs text-[var(--text-muted)]">
              No excerpts imported yet. Highlight any line in the Reading pill and click <strong>Route 188</strong> to pin craft models here.
            </div>
          ) : (
            <div className="mt-3 max-h-96 space-y-2.5 overflow-y-auto pr-1">
              {inspirationCards.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs"
                >
                  <div className="font-semibold text-[var(--accent-burgundy)]">
                    {item.sourceTitle}
                  </div>
                  <blockquote className="mt-1 border-l-2 border-[var(--accent-gold)] pl-2 font-literary italic text-[var(--text-primary)]">
                    “{item.quote}”
                  </blockquote>
                  {item.note && (
                    <p className="mt-1 text-[11px] text-[var(--text-muted)]">Note: {item.note}</p>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      insertSnippet(
                        `[Craft Epigraph — ${item.sourceTitle}]: "${item.quote}"${
                          item.note ? ` (${item.note})` : ''
                        }\n`
                      )
                    }
                    className="mt-2 inline-flex items-center gap-1 font-semibold text-[var(--accent-burgundy)] hover:underline"
                  >
                    Insert into Active Draft →
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </aside>
    </div>
  );
};
