import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BookmarkPlus, Feather, Highlighter, MessageSquarePlus, X } from 'lucide-react';
import type { Annotation, AnnotationTag, HighlightColor, PillId } from '../types';

interface AnnotatableContainerProps {
  pillId: PillId;
  sourceId: string;
  sourceTitle: string;
  defaultTag?: AnnotationTag;
  annotations: Annotation[];
  onAddAnnotation: (entry: Omit<Annotation, 'id' | 'createdAt'>) => void;
  onSendToRoute188?: (quote: string, note: string, sourceTitle: string) => void;
  children: React.ReactNode;
  className?: string;
}

const TAG_OPTIONS: AnnotationTag[] = ['Craft', 'Route 188', 'Control', 'Tax', 'Vocab'];

export const AnnotatableContainer: React.FC<AnnotatableContainerProps> = ({
  pillId,
  sourceId,
  sourceTitle,
  defaultTag = 'Craft',
  onAddAnnotation,
  onSendToRoute188,
  children,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const [selectedText, setSelectedText] = useState('');
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(null);
  const [color, setColor] = useState<HighlightColor>('gold');
  const [tag, setTag] = useState<AnnotationTag>(defaultTag);
  const [note, setNote] = useState('');
  const [showNoteInput, setShowNoteInput] = useState(false);

  useEffect(() => {
    setTag(defaultTag);
  }, [defaultTag]);

  const clearSelectionToolbar = useCallback(() => {
    setSelectedText('');
    setCoords(null);
    setNote('');
    setShowNoteInput(false);
  }, []);

  const handleMouseUp = useCallback(() => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed) {
      return;
    }
    const text = sel.toString().trim();
    if (text.length < 4 || !containerRef.current) {
      return;
    }
    const anchorNode = sel.anchorNode;
    const focusNode = sel.focusNode;
    if (
      !anchorNode ||
      !focusNode ||
      !containerRef.current.contains(anchorNode) ||
      !containerRef.current.contains(focusNode)
    ) {
      return;
    }
    const range = sel.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();

    setSelectedText(text);
    setCoords({
      top: Math.max(0, rect.top - containerRect.top - 52),
      left: Math.min(
        Math.max(8, rect.left - containerRect.left),
        Math.max(8, containerRect.width - 310)
      ),
    });
  }, []);

  useEffect(() => {
    const handleDocMouseDown = (e: MouseEvent) => {
      if (
        toolbarRef.current &&
        !toolbarRef.current.contains(e.target as Node) &&
        (!window.getSelection() || window.getSelection()?.isCollapsed)
      ) {
        clearSelectionToolbar();
      }
    };
    document.addEventListener('mousedown', handleDocMouseDown);
    return () => document.removeEventListener('mousedown', handleDocMouseDown);
  }, [clearSelectionToolbar]);

  const commitHighlight = (chosenColor: HighlightColor, alsoSendToWriting = false) => {
    if (!selectedText) return;
    onAddAnnotation({
      pillId,
      sourceId,
      sourceTitle,
      quote: selectedText,
      color: chosenColor,
      note: note.trim(),
      tag: alsoSendToWriting ? 'Route 188' : tag,
    });
    if (alsoSendToWriting && onSendToRoute188) {
      onSendToRoute188(selectedText, note.trim(), sourceTitle);
    }
    window.getSelection()?.removeAllRanges();
    clearSelectionToolbar();
  };

  return (
    <div ref={containerRef} onMouseUp={handleMouseUp} onTouchEnd={handleMouseUp} className={`relative ${className}`}>
      {coords && selectedText && (
        <div
          ref={toolbarRef}
          role="toolbar"
          aria-label="Text annotation toolbar"
          style={{ top: `${coords.top}px`, left: `${coords.left}px` }}
          className="floating-annotator absolute z-30 w-80 rounded-lg border border-[#4A3733] bg-[var(--bg-header)] p-2.5 text-xs text-[#F7F3EB] shadow-xl"
        >
          <div className="flex items-center justify-between gap-1.5">
            <span className="inline-flex items-center gap-1 font-medium text-[#E5D9C5]">
              <Highlighter className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
              Highlight:
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setColor('gold');
                  if (!showNoteInput) commitHighlight('gold');
                }}
                className={`rounded px-2 py-0.5 font-semibold transition ${
                  color === 'gold' ? 'ring-2 ring-white' : ''
                } bg-[#F6E3A1] text-[#1F1816]`}
              >
                Gold
              </button>
              <button
                type="button"
                onClick={() => {
                  setColor('burgundy');
                  if (!showNoteInput) commitHighlight('burgundy');
                }}
                className={`rounded px-2 py-0.5 font-semibold transition ${
                  color === 'burgundy' ? 'ring-2 ring-white' : ''
                } bg-[#F2CED5] text-[#5C0B1B]`}
              >
                Burgundy
              </button>
              <button
                type="button"
                onClick={() => {
                  setColor('magenta');
                  if (!showNoteInput) commitHighlight('magenta');
                }}
                className={`rounded px-2 py-0.5 font-semibold transition ${
                  color === 'magenta' ? 'ring-2 ring-white' : ''
                } bg-[#F7CEE2] text-[#731342]`}
              >
                Magenta
              </button>
              <button
                type="button"
                onClick={clearSelectionToolbar}
                aria-label="Dismiss selection toolbar"
                className="ml-1 rounded p-0.5 text-[#C8B9A6] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5 border-t border-[#3B2B27] pt-2">
            <select
              aria-label="Annotation tag"
              value={tag}
              onChange={(e) => setTag(e.target.value as AnnotationTag)}
              className="rounded border border-[#523E39] bg-[#2F201D] px-1.5 py-1 text-[11px] text-[#F7F3EB]"
            >
              {TAG_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  Tag: {t}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setShowNoteInput((v) => !v)}
              className="inline-flex items-center gap-1 rounded border border-[#523E39] bg-[#2F201D] px-2 py-1 text-[11px] text-[#EFE8DA] hover:border-[var(--accent-gold)]"
            >
              <MessageSquarePlus className="h-3 w-3" />
              Margin Note
            </button>

            {onSendToRoute188 && (
              <button
                type="button"
                onClick={() => commitHighlight(color, true)}
                className="inline-flex items-center gap-1 rounded bg-[var(--accent-burgundy)] px-2 py-1 text-[11px] font-medium text-white hover:bg-[#991730]"
              >
                <Feather className="h-3 w-3" />
                Route 188
              </button>
            )}
          </div>

          {showNoteInput && (
            <div className="mt-2 space-y-1.5">
              <textarea
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Write margin commentary or cross-reference..."
                className="w-full rounded border border-[#523E39] bg-[#1A1110] p-1.5 text-xs text-[#F7F3EB] placeholder:text-[#8E7D74]"
              />
              <button
                type="button"
                onClick={() => commitHighlight(color, false)}
                className="inline-flex w-full items-center justify-center gap-1 rounded bg-[var(--accent-gold)] px-2.5 py-1 font-semibold text-[#1F1816] hover:brightness-105"
              >
                <BookmarkPlus className="h-3.5 w-3.5" />
                Save Highlight & Margin Note
              </button>
            </div>
          )}
        </div>
      )}
      {children}
    </div>
  );
};

// Renders text with semantic <mark> elements for any saved quotes matching this source
export const HighlightedParagraph: React.FC<{
  text: string;
  annotations: Annotation[];
  className?: string;
}> = ({ text, annotations, className = '' }) => {
  if (!annotations.length) {
    return <p className={className}>{text}</p>;
  }

  // Sort longest quotes first to avoid fragmenting substrings
  const matching = annotations
    .filter((a) => a.quote && text.includes(a.quote))
    .sort((a, b) => b.quote.length - a.quote.length);

  if (!matching.length) {
    return <p className={className}>{text}</p>;
  }

  interface Segment {
    str: string;
    ann?: Annotation;
  }

  let segments: Segment[] = [{ str: text }];
  for (const ann of matching) {
    const next: Segment[] = [];
    for (const seg of segments) {
      if (seg.ann || !seg.str.includes(ann.quote)) {
        next.push(seg);
        continue;
      }
      const idx = seg.str.indexOf(ann.quote);
      if (idx > 0) next.push({ str: seg.str.slice(0, idx) });
      next.push({ str: ann.quote, ann });
      const rest = seg.str.slice(idx + ann.quote.length);
      if (rest) next.push({ str: rest });
    }
    segments = next;
  }

  return (
    <p className={className}>
      {segments.map((seg, i) =>
        seg.ann ? (
          <mark
            key={`${seg.ann.id}-${i}`}
            className={`hl-${seg.ann.color}`}
            title={seg.ann.note ? `[${seg.ann.tag}] ${seg.ann.note}` : `[${seg.ann.tag}]`}
          >
            {seg.str}
          </mark>
        ) : (
          <React.Fragment key={i}>{seg.str}</React.Fragment>
        )
      )}
    </p>
  );
};
