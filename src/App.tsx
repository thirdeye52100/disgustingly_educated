import React, { useMemo, useRef, useState } from 'react';
import {
  Archive,
  Bookmark,
  CheckCircle2,
  Compass,
  DatabaseBackup,
  Flame,
  Shield,
  Sparkles,
} from 'lucide-react';
import { DailyRepsProvider, useDailyReps } from './context/DailyRepsContext';
import { isFridayToday } from './utils/storage';
import { GRC_BOOTCAMP_MODULES } from './data/grcData';
import { GrcPill } from './modules/GrcPill';
import { WritingPill } from './modules/WritingPill';
import { FrenchPill } from './modules/FrenchPill';
import { ReadingPill } from './modules/ReadingPill';
import { AccountingPill } from './modules/AccountingPill';
import { VaultPill } from './modules/VaultPill';
import { FashionPill } from './modules/FashionPill';
import { GrcStatusPill } from './components/GrcStatusPill';
import { BackupModal } from './components/BackupModal';
import { MarginNotesDrawer } from './components/MarginNotesDrawer';
import { FridaySynthesisModal } from './components/FridaySynthesisModal';
import { ArchiveAndGamesDrawer } from './components/ArchiveAndGamesDrawer';
import { CheckpointModal } from './components/CheckpointModal';
import type { PillId } from './types';

const PILL_CONFIG: {
  id: PillId;
  numeral: string;
  label: string;
  tier: 'Core Trio' | 'Expansion' | 'Deep Desk';
}[] = [
  { id: 'grc', numeral: '01', label: 'GRC', tier: 'Core Trio' },
  { id: 'writing', numeral: '02', label: 'Writing', tier: 'Core Trio' },
  { id: 'french', numeral: '03', label: 'French', tier: 'Core Trio' },
  { id: 'reading', numeral: '04', label: 'Reading', tier: 'Expansion' },
  { id: 'accounting', numeral: '05', label: 'Accounting', tier: 'Deep Desk' },
  { id: 'vault', numeral: '06', label: 'Word & Color Vault', tier: 'Deep Desk' },
  { id: 'fashion', numeral: '07', label: 'Soulaan Fashion', tier: 'Deep Desk' },
];

const StudyDeskShell: React.FC = () => {
  const {
    dailyState,
    annotations,
    deleteAnnotation,
    updateAnnotationNote,
    sendExcerptToRoute188,
    colorsStore,
    archiveStore,
    progress,
    isGrcPassedToday,
    grcTodayScorePct,
    grcLastPassedISO,
    deferGrcAsCarryOver,
    todaysReps,
    todaysCompletedPills,
    coreTrioCompletedToday,
    isStoryLocked,
    weekCompletedReps,
    isFridaySynthesisPassedThisWeek,
    markFridaySynthesisPassed,
    reloadAllFromStorage,
  } = useDailyReps();

  const activeGrcSessionTitle = useMemo(() => {
    for (const mod of GRC_BOOTCAMP_MODULES) {
      const sess = mod.sessions.find((s) => s.id === progress.activeGrcSessionId);
      if (sess) return sess.title;
    }
    return GRC_BOOTCAMP_MODULES[0].sessions[0].title;
  }, [progress.activeGrcSessionId]);

  const [activePill, setActivePill] = useState<PillId>('grc');
  const [backupOpen, setBackupOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [synthesisOpen, setSynthesisOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [checkpointOpen, setCheckpointOpen] = useState(false);

  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const selectPill = (pillId: PillId) => {
    setActivePill(pillId);
    tabRefs.current[pillId]?.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
      behavior: 'smooth',
    });
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = PILL_CONFIG[(idx + 1) % PILL_CONFIG.length];
      selectPill(next.id);
      tabRefs.current[next.id]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = PILL_CONFIG[(idx - 1 + PILL_CONFIG.length) % PILL_CONFIG.length];
      selectPill(prev.id);
      tabRefs.current[prev.id]?.focus();
    }
  };

  const archiveCarryOverCount = useMemo(() => {
    return Object.values(archiveStore.topicStatuses).filter((s) => s === 'carry_over').length;
  }, [archiveStore.topicStatuses]);

  const showFridayBanner =
    (isFridayToday() || weekCompletedReps.length >= 3) && !isFridaySynthesisPassedThisWeek;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Editorial Deep Espresso Header */}
      <header className="app-header bg-[var(--bg-header)] text-[#F7F3EB] border-b border-[#3A2724]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-gold)] bg-[var(--accent-burgundy)] font-display text-xl font-bold tracking-tight text-[#F7F3EB] shadow-sm">
              DR
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-[#F7F3EB] sm:text-3xl">
                The Daily Reps
              </h1>
              <p className="text-[11px] text-[#CBBBA8]">
                Editorial Study Desk · Retention Over Passive Collection
              </p>
            </div>
          </div>

          {/* Streak, Core Shield & Action Utilities */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Daily Rep Meter + 5-Rep Streak */}
            <div
              title="Complete >= 5 reps in a day to increment your full streak"
              className="flex items-center gap-2 rounded-md border border-[#4D3732] bg-[#2F201D] px-3 py-1.5 text-xs"
            >
              <Flame className="h-4 w-4 text-[var(--accent-gold)]" />
              <span className="font-mono-code font-bold text-[#F7F3EB]">
                {dailyState.streakCount}d Streak
              </span>
              <span className="text-[#B3A290]">·</span>
              <span className="font-mono-code text-[11px] text-[#EFE8DA]">
                Today: {todaysReps.length}/5
              </span>
            </div>

            {/* Minimum Viable Day Core Trio Shield */}
            <div
              title="Completing GRC + Writing + French activates the Minimum Viable Day Shield"
              className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-semibold ${
                coreTrioCompletedToday
                  ? 'border-[var(--accent-gold)] bg-[#3D2E14] text-[#F8DF8C]'
                  : 'border-[#4D3732] bg-[#2F201D] text-[#CBBBA8]'
              }`}
            >
              <Shield className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
              <span>
                Core Trio:{' '}
                {(['grc', 'writing', 'french'] as PillId[]).filter((id) =>
                  todaysCompletedPills.has(id)
                ).length}
                /3
              </span>
            </div>

            <button
              type="button"
              id="btn-open-checkpoint"
              onClick={() => setCheckpointOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#4D3732] bg-[#2F201D] px-2.5 py-1.5 text-xs font-semibold text-[#EFE8DA] transition hover:border-[var(--accent-gold)]"
            >
              <Compass className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
              Checkpoint
            </button>

            <button
              type="button"
              id="btn-open-notes"
              onClick={() => setNotesOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#4D3732] bg-[#2F201D] px-2.5 py-1.5 text-xs font-semibold text-[#EFE8DA] transition hover:border-[var(--accent-gold)]"
            >
              <Bookmark className="h-3.5 w-3.5 text-[var(--accent-magenta)]" />
              Notes ({annotations.length})
            </button>

            <button
              type="button"
              id="btn-open-archive"
              onClick={() => setArchiveOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#4D3732] bg-[#2F201D] px-2.5 py-1.5 text-xs font-semibold text-[#EFE8DA] transition hover:border-[var(--accent-gold)]"
            >
              <Archive className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
              Archive & Games
              {archiveCarryOverCount > 0 && (
                <span className="font-mono-code rounded bg-[var(--accent-gold)] px-1.5 text-[10px] font-bold text-[#1F1816]">
                  {archiveCarryOverCount}
                </span>
              )}
            </button>

            <button
              type="button"
              id="btn-open-backup"
              onClick={() => setBackupOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-burgundy)] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#991730]"
            >
              <DatabaseBackup className="h-3.5 w-3.5" />
              Backup
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Single-Row Horizontal 7-Pill Bar */}
      <nav
        aria-label="Study Desk Modules"
        className="pill-bar-wrapper sticky top-0 z-20 border-b border-[var(--border-strong)] bg-[var(--bg-surface)]/95 backdrop-blur-sm"
      >
        <div className="mx-auto max-w-7xl px-2 sm:px-6">
          <div
            role="tablist"
            aria-label="Seven Daily Reps Study Pills"
            className="pill-tablist"
          >
            {PILL_CONFIG.map((pill, idx) => {
              const selected = activePill === pill.id;
              const completedToday = todaysCompletedPills.has(pill.id);
              const hasCarryOver =
                Boolean(dailyState.carryOverPills[pill.id]) ||
                (pill.id === 'reading' && isStoryLocked);

              return (
                <button
                  key={pill.id}
                  id={`tab-${pill.id}`}
                  ref={(el) => {
                    tabRefs.current[pill.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectPill(pill.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className="pill-tab flex items-center gap-2 px-4 py-3 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]/70"
                >
                  <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                    {pill.numeral}
                  </span>
                  <span>{pill.label}</span>

                  {completedToday && (
                    <CheckCircle2
                      aria-label="Completed today"
                      className="h-3.5 w-3.5 text-[var(--ink-success)]"
                    />
                  )}

                  {hasCarryOver && (
                    <span className="font-mono-code rounded bg-[var(--accent-gold-tint)] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#664D07] ring-1 ring-[#C59B27]/60">
                      {pill.id === 'reading' && isStoryLocked && !dailyState.carryOverPills[pill.id]
                        ? 'STORY LOCK'
                        : 'CARRY-OVER'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Study Desk Surface */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {/* Friday Synthesis Banner (clears automatically once passed for the week) */}
        {showFridayBanner && (
          <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--accent-gold)] bg-[var(--accent-gold-tint)] px-4 py-3 text-xs">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 shrink-0 text-[#8A6A10]" />
              <div>
                <strong className="text-[#3E2E04]">Weekly Synthesis Check Ready:</strong>{' '}
                <span className="text-[#594307]">
                  Compiled strictly from your {weekCompletedReps.length} completed rep(s) this week. Pass (≥ 80%) to clear this card from the daily desk.
                </span>
              </div>
            </div>
            <button
              type="button"
              id="btn-open-friday-synthesis"
              onClick={() => setSynthesisOpen(true)}
              className="rounded-md bg-[var(--bg-header)] px-3.5 py-1.5 font-semibold text-[#F7F3EB] hover:bg-[#3A2724]"
            >
              Take Friday Synthesis Quiz →
            </button>
          </div>
        )}

        {/* Optional GRC status chip on pills 02–07 (informational only — never blocks) */}
        {activePill !== 'grc' && (
          <GrcStatusPill
            isGrcPassedToday={isGrcPassedToday}
            grcTodayScorePct={grcTodayScorePct}
            grcLastPassedISO={grcLastPassedISO}
            carryOverLabel={dailyState.carryOverPills.grc}
            activeSessionTitle={activeGrcSessionTitle}
            onGoToGrc={() => selectPill('grc')}
            onDeferAsCarryOver={deferGrcAsCarryOver}
          />
        )}

        <div
          role="tabpanel"
          aria-labelledby={`tab-${activePill}`}
          className="transition"
        >
          {activePill === 'grc' && <GrcPill />}
          {activePill === 'writing' && <WritingPill />}
          {activePill === 'french' && <FrenchPill />}
          {activePill === 'reading' && <ReadingPill />}
          {activePill === 'accounting' && <AccountingPill />}
          {activePill === 'vault' && <VaultPill />}
          {activePill === 'fashion' && <FashionPill />}
        </div>
      </main>

      {/* Subtle Editorial Colophon Footer */}
      <footer className="no-print border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 py-3.5 text-center text-[11px] text-[var(--text-muted)]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6">
          <span>
            The Daily Reps v1.0 · Local Namespace <code className="font-mono-code">daily_reps_v1_*</code> · Offline-First Editorial Study Desk
          </span>
          <button
            type="button"
            onClick={() => setSynthesisOpen(true)}
            className="font-semibold text-[var(--accent-burgundy)] hover:underline"
          >
            Open Weekly Synthesis Quiz ({weekCompletedReps.length} week reps)
          </button>
        </div>
      </footer>

      {/* Top-Layer Native Modals & Drawers */}
      <BackupModal
        open={backupOpen}
        onClose={() => setBackupOpen(false)}
        completedReps={dailyState.completedReps}
        annotations={annotations}
        savedColors={colorsStore.savedPalette}
        onAfterImport={() => {
          reloadAllFromStorage();
          setBackupOpen(false);
        }}
      />

      <MarginNotesDrawer
        open={notesOpen}
        onClose={() => setNotesOpen(false)}
        annotations={annotations}
        onDelete={deleteAnnotation}
        onUpdateNote={updateAnnotationNote}
        onPushToRoute188={(quote, note, sourceTitle) => {
          sendExcerptToRoute188(quote, note, sourceTitle);
        }}
      />

      <FridaySynthesisModal
        open={synthesisOpen}
        onClose={() => setSynthesisOpen(false)}
        weekReps={weekCompletedReps}
        alreadyPassedThisWeek={isFridaySynthesisPassedThisWeek}
        onPassSynthesis={markFridaySynthesisPassed}
      />

      <ArchiveAndGamesDrawer
        open={archiveOpen}
        onClose={() => setArchiveOpen(false)}
      />

      <CheckpointModal
        open={checkpointOpen}
        onClose={() => setCheckpointOpen(false)}
      />
    </div>
  );
};

export function App() {
  return (
    <DailyRepsProvider>
      <StudyDeskShell />
    </DailyRepsProvider>
  );
}

export default App;
