import React, { useState } from 'react';
import { CheckCircle2, Copy, Download, FileSpreadsheet, Trash2, Upload } from 'lucide-react';
import { ModalDialog } from './ModalDialog';
import {
  clearAllDailyRepsStorage,
  escapeCsvCell,
  exportAllDailyRepsJSON,
  getTodayISO,
  importAllDailyRepsJSON,
} from '../utils/storage';
import type { Annotation, CompletedRepRecord, SavedColor } from '../types';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
  completedReps: CompletedRepRecord[];
  annotations: Annotation[];
  savedColors: SavedColor[];
  onAfterImport: () => void;
}

export const BackupModal: React.FC<BackupModalProps> = ({
  open,
  onClose,
  completedReps,
  annotations,
  savedColors,
  onAfterImport,
}) => {
  const [importText, setImportText] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const downloadFile = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJSON = () => {
    const json = exportAllDailyRepsJSON();
    downloadFile(json, `daily-reps-backup-${getTodayISO()}.json`, 'application/json');
    setStatusMsg({ type: 'ok', text: 'Downloaded full JSON snapshot (all daily_reps_v1_* keys).' });
  };

  const handleCopyJSON = async () => {
    const json = exportAllDailyRepsJSON();
    await navigator.clipboard.writeText(json);
    setStatusMsg({ type: 'ok', text: 'Copied full JSON backup to clipboard.' });
  };

  const handleExportCSV = () => {
    const rows: string[] = [
      ['RecordType', 'Date', 'ModuleOrCategory', 'TitleOrQuote', 'ScoreOrHex', 'TagOrTranslations', 'Notes'].join(','),
    ];

    for (const r of completedReps) {
      rows.push(
        [
          'COMPLETED_REP',
          escapeCsvCell(r.dateISO),
          escapeCsvCell(r.pillId.toUpperCase()),
          escapeCsvCell(r.title),
          escapeCsvCell(r.scorePct !== undefined ? `${r.scorePct}%` : 'PASS'),
          escapeCsvCell(r.itemId),
          escapeCsvCell(r.timestamp),
        ].join(',')
      );
    }

    for (const a of annotations) {
      rows.push(
        [
          'ANNOTATION',
          escapeCsvCell(a.createdAt.slice(0, 10)),
          escapeCsvCell(`${a.pillId.toUpperCase()} · ${a.sourceTitle}`),
          escapeCsvCell(a.quote),
          escapeCsvCell(a.color),
          escapeCsvCell(a.tag),
          escapeCsvCell(a.note),
        ].join(',')
      );
    }

    for (const c of savedColors) {
      rows.push(
        [
          'COLOR_VAULT',
          escapeCsvCell(c.added),
          'SAVED_PALETTE',
          escapeCsvCell(c.name),
          escapeCsvCell(c.hex),
          escapeCsvCell(`ES: ${c.spanish} | FR: ${c.french} | JA: ${c.japanese}`),
          '',
        ].join(',')
      );
    }

    downloadFile(rows.join('\n'), `daily-reps-ledger-${getTodayISO()}.csv`, 'text/csv;charset=utf-8;');
    setStatusMsg({
      type: 'ok',
      text: `Exported CSV ledger (${completedReps.length} reps, ${annotations.length} annotations, ${savedColors.length} colors).`,
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImportText(reader.result);
      }
    };
    reader.readAsText(file);
  };

  const handleImportCommit = () => {
    try {
      const { restoredKeys } = importAllDailyRepsJSON(importText);
      setStatusMsg({
        type: 'ok',
        text: `Restored ${restoredKeys} namespaced storage keys. Refreshing study desk...`,
      });
      setTimeout(() => {
        onAfterImport();
      }, 450);
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Invalid backup JSON format.',
      });
    }
  };

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title="Portability & Zero-Cloud Backup Vault"
      subtitle="Transfer full study progress across work and personal machines without cloud sign-ins (daily_reps_v1_*)"
    >
      <div className="space-y-6">
        {statusMsg && (
          <div
            className={`flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-sm ${
              statusMsg.type === 'ok'
                ? 'border-[#8FC7A8] bg-[var(--bg-success)] text-[var(--ink-success)]'
                : 'border-[#D98A98] bg-[var(--accent-burgundy-tint)] text-[var(--accent-burgundy)]'
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{statusMsg.text}</span>
          </div>
        )}

        <section className="desk-card rounded-lg p-4">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            1. Export Study Desk Snapshot
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            JSON captures 100% of checkpoints, streaks, Route 188 drafts, annotations, and Color Vault state for lossless restore. CSV exports a human-readable spreadsheet ledger.
          </p>
          <div className="mt-3.5 flex flex-wrap gap-2.5">
            <button
              type="button"
              id="btn-export-json"
              onClick={handleExportJSON}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-burgundy)] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-burgundy-hover)]"
            >
              <Download className="h-4 w-4" />
              Download Backup (.JSON)
            </button>
            <button
              type="button"
              id="btn-export-csv"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-burgundy)]"
            >
              <FileSpreadsheet className="h-4 w-4 text-[var(--accent-gold-deep)]" />
              Export Study Ledger (.CSV)
            </button>
            <button
              type="button"
              onClick={handleCopyJSON}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-burgundy)]"
            >
              <Copy className="h-4 w-4" />
              Copy JSON to Clipboard
            </button>
          </div>
        </section>

        <section className="desk-card rounded-lg p-4">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            2. Restore / Import JSON Snapshot
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Select a previously exported <code className="font-mono-code">.json</code> file or paste JSON below to restore on a restricted work browser.
          </p>
          <div className="mt-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-burgundy)]">
              <Upload className="h-3.5 w-3.5" />
              <span>Choose Backup .JSON File</span>
              <input type="file" accept=".json,application/json" onChange={handleFileUpload} className="sr-only" />
            </label>
          </div>
          <textarea
            rows={5}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder='Paste {"daily_reps_v1_progress": ...} backup payload here...'
            className="font-mono-code mt-3 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-2.5 text-xs text-[var(--text-primary)]"
          />
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              id="btn-restore-json"
              disabled={!importText.trim()}
              onClick={handleImportCommit}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--bg-header)] px-4 py-2 text-xs font-semibold text-[#F7F3EB] transition hover:bg-[#382623] disabled:opacity-40"
            >
              Restore Snapshot Now
            </button>
          </div>
        </section>

        <section className="desk-card rounded-lg p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                3. Shared Work Computer Cleanup
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Export your JSON backup first, then wipe local <code className="font-mono-code">daily_reps_v1_*</code> keys if leaving a shared workstation.
              </p>
            </div>
            {!confirmReset ? (
              <button
                type="button"
                id="btn-initiate-reset"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#C98A96] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-burgundy)] hover:bg-[var(--accent-burgundy-tint)]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Reset Local Desk State
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  id="btn-confirm-reset"
                  onClick={() => {
                    clearAllDailyRepsStorage();
                    setConfirmReset(false);
                    onAfterImport();
                  }}
                  className="rounded bg-[var(--accent-burgundy)] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  Confirm Reset to Fresh Seed
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </ModalDialog>
  );
};
