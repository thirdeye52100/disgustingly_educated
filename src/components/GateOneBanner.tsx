import React, { useState } from 'react';
import { AlertTriangle, Lock, ShieldAlert } from 'lucide-react';

interface GateOneBannerProps {
  isGrcGateOpenToday: boolean;
  isGrcOverriddenToday: boolean;
  onGoToGrc: () => void;
  onEmergencyOverride: (reason: string) => void;
}

export const GateOneBanner: React.FC<GateOneBannerProps> = ({
  isGrcGateOpenToday,
  isGrcOverriddenToday,
  onGoToGrc,
  onEmergencyOverride,
}) => {
  const [showOverrideForm, setShowOverrideForm] = useState(false);
  const [reason, setReason] = useState('');

  if (isGrcGateOpenToday && !isGrcOverriddenToday) {
    return null;
  }

  if (isGrcOverriddenToday) {
    return (
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#D4AF37] bg-[var(--accent-gold-tint)] px-4 py-2.5 text-xs text-[#4F3B06]">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 shrink-0 text-[#8A6A10]" />
          <span>
            <strong>CARRY-OVER ACTIVE:</strong> Gate 1 Emergency Override logged today. Your GRC session remains pinned with a <code className="font-mono-code font-semibold">CARRY-OVER</code> badge until passed.
          </span>
        </div>
        <button
          type="button"
          onClick={onGoToGrc}
          className="font-semibold text-[var(--accent-burgundy)] underline hover:no-underline"
        >
          Clear GRC Carry-Over Now →
        </button>
      </div>
    );
  }

  return (
    <div className="no-print mb-6 rounded-xl border-2 border-[var(--accent-burgundy)] bg-[var(--accent-burgundy-tint)] p-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-[var(--accent-burgundy)] p-2 text-white">
            <Lock className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--accent-burgundy)]">
              Gate 1 Soft Lock — GRC Comes First
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-[#4E1924]">
              Per Rule 1, pills after GRC remain soft-locked until today’s GRC session check passes (≥ 80%). If you are on a short transit break or must draft urgently, use the explicit Emergency Carry-Over Override below—which pins GRC as an audited carry-over rather than silently bypassing.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onGoToGrc}
            className="rounded-md bg-[var(--accent-burgundy)] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-burgundy-hover)]"
          >
            Go to Pill 1: GRC Session
          </button>
          <button
            type="button"
            id="btn-gate1-override-toggle"
            onClick={() => setShowOverrideForm((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#B87A86] bg-white/80 px-3 py-2 text-xs font-semibold text-[var(--accent-burgundy)] transition hover:bg-white"
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            Emergency Carry-Over Override
          </button>
        </div>
      </div>

      {showOverrideForm && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onEmergencyOverride(reason);
            setShowOverrideForm(false);
          }}
          className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[#DCABB4] pt-3"
        >
          <input
            type="text"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Log brief override reason (e.g., '10-min transit window — completing GRC tonight')..."
            className="min-w-[16rem] flex-1 rounded-md border border-[#C68E98] bg-white px-3 py-1.5 text-xs text-[var(--text-primary)]"
          />
          <button
            type="submit"
            id="btn-confirm-gate1-override"
            className="rounded-md bg-[var(--bg-header)] px-3.5 py-1.5 text-xs font-semibold text-[#F7F3EB] hover:bg-[#3A2724]"
          >
            Log Carry-Over Flag & Unlock Desk
          </button>
        </form>
      )}
    </div>
  );
};
