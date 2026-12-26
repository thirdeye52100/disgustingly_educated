import React, { useState } from 'react';
import { CheckCircle2, Pin } from 'lucide-react';
import { ModalDialog } from './ModalDialog';
import { GRC_BOOTCAMP_MODULES } from '../data/grcData';
import { SHORT_STORY_QUEUE } from '../data/readingData';
import { FRENCH_CURRICULUM } from '../data/frenchData';
import { ACCOUNTING_MODULES } from '../data/accountingData';
import { useDailyReps } from '../context/DailyRepsContext';
import type { PillId } from '../types';

interface CheckpointModalProps {
  open: boolean;
  onClose: () => void;
}

const ALL_PILLS: { id: PillId; label: string }[] = [
  { id: 'grc', label: '01 · GRC' },
  { id: 'writing', label: '02 · Writing' },
  { id: 'french', label: '03 · French' },
  { id: 'reading', label: '04 · Reading' },
  { id: 'accounting', label: '05 · Accounting' },
  { id: 'vault', label: '06 · Vault' },
  { id: 'fashion', label: '07 · Soulaan Fashion' },
];

export const CheckpointModal: React.FC<CheckpointModalProps> = ({ open, onClose }) => {
  const {
    progress,
    setProgress,
    dailyState,
    pinCarryOver,
    clearCarryOver,
  } = useDailyReps();

  const [savedNotice, setSavedNotice] = useState(false);

  const flatGrc = GRC_BOOTCAMP_MODULES.flatMap((m) =>
    m.sessions.map((s) => ({ modId: m.id, modTitle: m.title, sessId: s.id, sessTitle: s.title }))
  );

  const handleSetGrcCheckpoint = (sessId: string) => {
    const idx = flatGrc.findIndex((x) => x.sessId === sessId);
    if (idx < 0) return;
    const priorSessionIds = flatGrc.slice(0, idx).map((x) => x.sessId);
    setProgress((prev) => ({
      ...prev,
      activeGrcModuleId: flatGrc[idx].modId,
      activeGrcSessionId: sessId,
      completedGrcSessionIds: Array.from(new Set([...prev.completedGrcSessionIds, ...priorSessionIds])),
    }));
    setSavedNotice(true);
  };

  const handleSetStoryCheckpoint = (storyId: string) => {
    const idx = SHORT_STORY_QUEUE.findIndex((s) => s.id === storyId);
    if (idx < 0) return;
    const priorStoryIds = SHORT_STORY_QUEUE.slice(0, idx).map((s) => s.id);
    setProgress((prev) => ({
      ...prev,
      activeStoryId: storyId,
      completedStoryIds: priorStoryIds,
      storyLockedInProgress: true,
    }));
    setSavedNotice(true);
  };

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title="Study Checkpoint & Carry-Over Manager"
      subtitle="Calibrate your exact starting module/story from Oct–Dec records without guessing"
    >
      <div className="space-y-5 text-xs">
        {savedNotice && (
          <div className="flex items-center gap-2 rounded-lg border border-[#8FC7A8] bg-[var(--bg-success)] px-3.5 py-2.5 font-semibold text-[var(--ink-success)]">
            <CheckCircle2 className="h-4 w-4" />
            Checkpoint updated and saved to `daily_reps_v1_progress`.
          </div>
        )}

        <div className="desk-card rounded-lg p-4 space-y-3">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            1. Active Curriculum Checkpoints
          </h2>

          <div>
            <label className="block font-bold text-[var(--text-primary)]">
              GRC Bootcamp Active Module & Session (prior sessions auto-marked completed):
            </label>
            <select
              value={progress.activeGrcSessionId}
              onChange={(e) => handleSetGrcCheckpoint(e.target.value)}
              className="mt-1 w-full rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-2 font-medium"
            >
              {flatGrc.map((item) => (
                <option key={item.sessId} value={item.sessId}>
                  {item.modTitle} — {item.sessTitle}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-bold text-[var(--text-primary)]">
              Active Short Story (locks current story until its questions are passed):
            </label>
            <select
              value={progress.activeStoryId}
              onChange={(e) => handleSetStoryCheckpoint(e.target.value)}
              className="mt-1 w-full rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-2 font-medium"
            >
              {SHORT_STORY_QUEUE.map((st, i) => (
                <option key={st.id} value={st.id}>
                  #{i + 1} ({st.postedDate}) · {st.title} — {st.author}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block font-bold text-[var(--text-primary)]">
                Active French Unit:
              </label>
              <select
                value={progress.activeFrenchUnitId}
                onChange={(e) => {
                  setProgress((prev) => ({ ...prev, activeFrenchUnitId: e.target.value }));
                  setSavedNotice(true);
                }}
                className="mt-1 w-full rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-2 font-medium"
              >
                {FRENCH_CURRICULUM.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-[var(--text-primary)]">
                Active Accounting & Tax Module:
              </label>
              <select
                value={progress.activeAccountingModuleId}
                onChange={(e) => {
                  setProgress((prev) => ({ ...prev, activeAccountingModuleId: e.target.value }));
                  setSavedNotice(true);
                }}
                className="mt-1 w-full rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-2 font-medium"
              >
                {ACCOUNTING_MODULES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="desk-card rounded-lg p-4">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            2. Pin or Clear Persistent `CARRY-OVER` Pill Badges
          </h2>
          <p className="mt-0.5 text-[var(--text-muted)]">
            Per Rule 2, unfinished lessons stay pinned across midnight with a <code className="font-mono-code">CARRY-OVER</code> badge until completed. Toggle manual carry-over flags below:
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {ALL_PILLS.map((p) => {
              const pinned = Boolean(dailyState.carryOverPills[p.id]);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() =>
                    pinned
                      ? clearCarryOver(p.id)
                      : pinCarryOver(p.id, `Unfinished ${p.label} rep carried over`)
                  }
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-semibold transition ${
                    pinned
                      ? 'border-[#C59B27] bg-[var(--accent-gold-tint)] text-[#5E4708]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                  }`}
                >
                  <Pin className="h-3 w-3" />
                  {p.label}: {pinned ? 'CARRY-OVER PINNED' : 'Clear'}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </ModalDialog>
  );
};
