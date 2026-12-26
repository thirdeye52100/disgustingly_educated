import React, { useMemo, useState } from 'react';
import { Feather, Filter, Trash2 } from 'lucide-react';
import { ModalDialog } from './ModalDialog';
import type { Annotation, AnnotationTag } from '../types';

interface MarginNotesDrawerProps {
  open: boolean;
  onClose: () => void;
  annotations: Annotation[];
  onDelete: (id: string) => void;
  onUpdateNote: (id: string, note: string) => void;
  onPushToRoute188: (quote: string, note: string, sourceTitle: string) => void;
}

const ALL_TAGS: ('ALL' | AnnotationTag)[] = ['ALL', 'Craft', 'Route 188', 'Control', 'Tax', 'Vocab'];

export const MarginNotesDrawer: React.FC<MarginNotesDrawerProps> = ({
  open,
  onClose,
  annotations,
  onDelete,
  onUpdateNote,
  onPushToRoute188,
}) => {
  const [selectedTag, setSelectedTag] = useState<'ALL' | AnnotationTag>('ALL');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return annotations.filter((a) => {
      if (selectedTag !== 'ALL' && a.tag !== selectedTag) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          a.quote.toLowerCase().includes(q) ||
          a.note.toLowerCase().includes(q) ||
          a.sourceTitle.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [annotations, selectedTag, search]);

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      variant="drawer"
      title="Margin Notes & Highlights"
      subtitle={`${annotations.length} saved annotations across your study desk`}
    >
      <div className="space-y-4">
        <div className="space-y-2.5">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search highlighted passages or margin notes..."
            className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-xs text-[var(--text-primary)]"
          />
          <div className="flex flex-wrap items-center gap-1.5">
            <Filter className="h-3.5 w-3.5 text-[var(--text-muted)]" />
            {ALL_TAGS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setSelectedTag(t)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                  selectedTag === t
                    ? 'bg-[var(--accent-burgundy)] text-white'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="desk-card rounded-lg p-6 text-center text-xs text-[var(--text-muted)]">
            Select any passage inside Reading, GRC, Accounting, Writing, or Soulaan Fashion School to highlight in Gold, Burgundy, or Magenta and attach margin notes.
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((ann) => (
              <article key={ann.id} className="desk-sheet rounded-lg p-3.5">
                <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                  <span className="font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
                    {ann.pillId} · {ann.sourceTitle}
                  </span>
                  <span className="rounded bg-[var(--bg-surface)] px-2 py-0.5 font-medium text-[var(--text-primary)]">
                    {ann.tag}
                  </span>
                </div>
                <blockquote className="mt-2 border-l-2 border-[var(--accent-gold)] pl-3 font-literary text-sm italic text-[var(--text-primary)]">
                  <mark className={`hl-${ann.color}`}>“{ann.quote}”</mark>
                </blockquote>
                <textarea
                  rows={2}
                  value={ann.note}
                  onChange={(e) => onUpdateNote(ann.id, e.target.value)}
                  placeholder="Add or refine margin note..."
                  className="mt-2.5 w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2 text-xs text-[var(--text-primary)]"
                />
                <div className="mt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onPushToRoute188(ann.quote, ann.note, ann.sourceTitle)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-burgundy)] hover:underline"
                  >
                    <Feather className="h-3 w-3" />
                    Send to Route 188 Drawer
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(ann.id)}
                    aria-label="Delete annotation"
                    className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-burgundy)]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </ModalDialog>
  );
};
