import React, { useState } from 'react';
import { CheckCircle2, ChevronRight, Clock3, ShieldCheck } from 'lucide-react';

interface GrcStatusPillProps {
  isGrcPassedToday: boolean;
  grcTodayScorePct: number | null;
  grcLastPassedISO: string | null;
  carryOverLabel: string | undefined;
  activeSessionTitle: string;
  onGoToGrc: () => void;
  onDeferAsCarryOver: (reason: string) => void;
}

function formatShortDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00`);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

/**
 * Optional, non-blocking GRC status indicator shown above pills 02–07.
 * GRC no longer gates the other pills; this simply surfaces today's GRC status
 * (passed at >= 80% / pending / pinned carry-over) with a shortcut back to Pill 01.
 */
export const GrcStatusPill: React.FC<GrcStatusPillProps> = ({
  isGrcPassedToday,
  grcTodayScorePct,
  grcLastPassedISO,
  carryOverLabel,
  activeSessionTitle,
  onGoToGrc,
  onDeferAsCarryOver,
}) => {
  const [reason, setReason] = useState('');

  const state: 'passed' | 'carry_over' | 'pending' = isGrcPassedToday
    ? 'passed'
    : carryOverLabel
    ? 'carry_over'
    : 'pending';

  const tone =
    state === 'passed'
      ? 'border-[#9CCBB1] bg-[var(--bg-success)] text-[var(--ink-success)]'
      : state === 'carry_over'
      ? 'border-[#D4AF37] bg-[var(--accent-gold-tint)] text-[#4F3B06]'
      : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]';

  return (
    <div
      role="group"
      aria-label="GRC status (optional)"
      className={`no-print mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-full border px-3.5 py-1.5 text-xs ${tone}`}
    >
      <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider opacity-80">
        01 · GRC
      </span>

      {state === 'passed' && (
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <ShieldCheck className="h-3.5 w-3.5" />
          Passed today{grcTodayScorePct !== null ? ` · ${grcTodayScorePct}%` : ''}
        </span>
      )}

      {state === 'carry_over' && (
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <span className="font-mono-code rounded bg-white/70 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ring-1 ring-[#C59B27]/60">
            Carry-Over
          </span>
          {activeSessionTitle}
        </span>
      )}

      {state === 'pending' && (
        <span className="inline-flex items-center gap-1.5">
          <Clock3 className="h-3.5 w-3.5 text-[var(--text-muted)]" />
          <span>
            Not yet today · next up: <strong>{activeSessionTitle}</strong>
          </span>
        </span>
      )}

      {!isGrcPassedToday && grcLastPassedISO && (
        <span className="inline-flex items-center gap-1 text-[11px] opacity-75">
          <CheckCircle2 className="h-3 w-3" />
          Last passed {formatShortDate(grcLastPassedISO)}
        </span>
      )}

      <span className="ml-auto flex flex-wrap items-center gap-2">
        {state === 'pending' && (
          <details className="group relative">
            <summary className="cursor-pointer list-none rounded-full px-2 py-0.5 text-[11px] font-semibold text-[var(--text-muted)] hover:text-[var(--accent-burgundy)]">
              Pin as carry-over
            </summary>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onDeferAsCarryOver(reason);
                setReason('');
              }}
              className="absolute right-0 z-10 mt-2 flex w-[min(22rem,80vw)] flex-col gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 shadow-lg"
            >
              <label htmlFor="grc-carryover-reason" className="text-[11px] text-[var(--text-muted)]">
                Logs today’s GRC session as a CARRY-OVER (kept until you pass it at ≥ 80%).
              </label>
              <input
                id="grc-carryover-reason"
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Optional reason (e.g., 'transit day — GRC tonight')"
                className="rounded-md border border-[var(--border-strong)] bg-white px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
              />
              <button
                type="submit"
                id="btn-grc-pin-carryover"
                className="self-end rounded-md bg-[var(--bg-header)] px-3 py-1.5 text-xs font-semibold text-[#F7F3EB] hover:bg-[#3A2724]"
              >
                Pin GRC Carry-Over
              </button>
            </form>
          </details>
        )}
        {state !== 'passed' && (
          <button
            type="button"
            id="btn-grc-status-go"
            onClick={onGoToGrc}
            className="inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-burgundy)] hover:underline"
          >
            Open GRC
            <ChevronRight className="h-3 w-3" />
          </button>
        )}
      </span>
    </div>
  );
};
