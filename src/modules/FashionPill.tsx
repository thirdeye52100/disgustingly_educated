import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, ImagePlus, Scissors, Sparkles } from 'lucide-react';
import { FASHION_STUDIO_UNITS } from '../data/vaultAndFashionData';
import { useDailyReps } from '../context/DailyRepsContext';
import { AnnotatableContainer, HighlightedParagraph } from '../components/AnnotatableText';

const SILHOUETTE_TAGS = [
  'Internal Waist-Stay Gown',
  'Bias-Cut Column',
  'Relaxed Unlined Suiting',
  'Utility Fatigue Trouser',
  'Sculpted Ponte Sheath',
  'Cropped Boxy Jacket',
];

const FABRIC_TAGS = [
  'Silk Taffeta',
  'Silk Dupioni',
  'Handloom Cotton Madras',
  'High-Count Poplin',
  'Double-Knit Ponte',
  'Boiled Merino Wool',
  'Indigo Bògòlanfini',
];

export const FashionPill: React.FC = () => {
  const {
    progress,
    setProgress,
    colorsStore,
    annotations,
    addAnnotation,
    fashionPortfolio,
    addFashionPortfolioEntry,
    recordCompletedRep,
    todaysCompletedPills,
  } = useDailyReps();

  const activeUnit = useMemo(() => {
    return (
      FASHION_STUDIO_UNITS.find((u) => u.id === progress.activeFashionUnitId) ||
      FASHION_STUDIO_UNITS[0]
    );
  }, [progress.activeFashionUnitId]);

  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [title, setTitle] = useState('');
  const [selectedSilhouettes, setSelectedSilhouettes] = useState<string[]>([]);
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [selectedSwatches, setSelectedSwatches] = useState<string[]>([
    '#800020',
    '#CC7722',
  ]);
  const [designNotes, setDesignNotes] = useState('');
  const [referenceDataUrl, setReferenceDataUrl] = useState<string | undefined>(undefined);
  const [submitted, setSubmitted] = useState(false);

  const unitAnnotations = useMemo(
    () => annotations.filter((a) => a.pillId === 'fashion' && a.sourceId === activeUnit.id),
    [activeUnit.id, annotations]
  );

  const toggleItem = (list: string[], val: string, setter: (next: string[]) => void) => {
    setter(list.includes(val) ? list.filter((x) => x !== val) : [...list, val]);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setReferenceDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const quizCorrect = quizChoice === activeUnit.comprehensionCheck.answerIndex;
  const studioValid =
    title.trim().length >= 3 &&
    selectedSilhouettes.length >= 1 &&
    selectedFabrics.length >= 1 &&
    designNotes.trim().length >= 25;

  const handleArchiveAndComplete = () => {
    setSubmitted(true);
    if (!quizCorrect || !studioValid) return;

    addFashionPortfolioEntry({
      unitId: activeUnit.id,
      title: title.trim(),
      silhouetteTags: selectedSilhouettes,
      fabricTags: selectedFabrics,
      swatchHexes: selectedSwatches,
      designNotes: designNotes.trim(),
      referenceDataUrl,
    });

    const idx = FASHION_STUDIO_UNITS.findIndex((u) => u.id === activeUnit.id);
    const next = FASHION_STUDIO_UNITS[(idx + 1) % FASHION_STUDIO_UNITS.length];

    setProgress((prev) => ({
      ...prev,
      completedFashionIds: prev.completedFashionIds.includes(activeUnit.id)
        ? prev.completedFashionIds
        : [...prev.completedFashionIds, activeUnit.id],
      activeFashionUnitId: next.id,
    }));

    recordCompletedRep({
      pillId: 'fashion',
      itemId: activeUnit.id,
      title: `Soulaan Fashion Studio — ${activeUnit.designerName} / ${title.trim()}`,
      scorePct: 100,
      quizPoolQuestions: [activeUnit.comprehensionCheck],
    });

    setTitle('');
    setSelectedSilhouettes([]);
    setSelectedFabrics([]);
    setDesignNotes('');
    setReferenceDataUrl(undefined);
    setQuizChoice(null);
    setSubmitted(false);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[17rem_1fr]">
      {/* Studio Units Rail */}
      <aside className="no-print space-y-4">
        <div className="desk-sheet rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
              Deep Desk · Pill 7
            </span>
            <span className="font-mono-code text-xs text-[var(--text-muted)]">
              {progress.completedFashionIds.length}/{FASHION_STUDIO_UNITS.length}
            </span>
          </div>
          <h2 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
            Soulaan Fashion Studio
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Heritage couturiers, weave engineering & local portfolio log.
          </p>

          <div className="mt-3 space-y-1.5">
            {FASHION_STUDIO_UNITS.map((u) => {
              const done = progress.completedFashionIds.includes(u.id);
              const active = u.id === activeUnit.id;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => {
                    setProgress((prev) => ({ ...prev, activeFashionUnitId: u.id }));
                    setQuizChoice(null);
                    setSubmitted(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition ${
                    active
                      ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] font-semibold text-white'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-surface)]'
                  }`}
                >
                  <div>
                    <div className="font-bold">Unit {u.unitNumber}: {u.designerName.split(' (')[0]}</div>
                    <div className="text-[10px] opacity-80">{u.fabricName}</div>
                  </div>
                  {done && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" />}
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main Atelier Sheet */}
      <div className="space-y-6">
        <section className="desk-sheet rounded-xl p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono-code rounded bg-[var(--accent-burgundy-tint)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-burgundy)]">
                  {activeUnit.designerEra}
                </span>
                {todaysCompletedPills.has('fashion') && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-success)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-success)]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Studio Rep Logged
                  </span>
                )}
              </div>
              <h2 className="mt-1.5 font-display text-3xl font-bold text-[var(--text-primary)]">
                {activeUnit.designerName}
              </h2>
            </div>
          </div>

          <AnnotatableContainer
            pillId="fashion"
            sourceId={activeUnit.id}
            sourceTitle={`${activeUnit.designerName} & ${activeUnit.fabricName}`}
            defaultTag="Craft"
            annotations={unitAnnotations}
            onAddAnnotation={addAnnotation}
            className="mt-4 space-y-5"
          >
            <div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Heritage Couturier Spotlight
              </h3>
              <HighlightedParagraph
                text={activeUnit.designerBio}
                annotations={unitAnnotations}
                className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]"
              />
              <ul className="mt-2.5 space-y-1 text-xs text-[var(--text-muted)]">
                {activeUnit.signatureTechniques.map((tech) => (
                  <li key={tech}>• <strong className="text-[var(--text-primary)]">{tech}</strong></li>
                ))}
              </ul>
            </div>

            {/* Technical Textile Mill Sheet */}
            <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--accent-burgundy)]">
                <Scissors className="h-3.5 w-3.5" />
                Textile & Weave Specification — {activeUnit.fabricName}
              </div>
              <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                Origin: {activeUnit.fabricOrigin}
              </p>

              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                <div className="rounded bg-[var(--bg-elevated)] p-2.5 text-xs">
                  <span className="font-mono-code text-[10px] uppercase text-[var(--text-muted)]">
                    Weave / Knit Structure
                  </span>
                  <div className="mt-0.5 font-medium">{activeUnit.fabricSpecs.weaveStructure}</div>
                </div>
                <div className="rounded bg-[var(--bg-elevated)] p-2.5 text-xs">
                  <span className="font-mono-code text-[10px] uppercase text-[var(--text-muted)]">
                    Fiber & GSM Weight
                  </span>
                  <div className="mt-0.5 font-medium">
                    {activeUnit.fabricSpecs.fiberContent} · <strong>{activeUnit.fabricSpecs.weightGsm}</strong>
                  </div>
                </div>
                <div className="rounded bg-[var(--bg-elevated)] p-2.5 text-xs">
                  <span className="font-mono-code text-[10px] uppercase text-[var(--text-muted)]">
                    Drape & Hand
                  </span>
                  <div className="mt-0.5 font-medium">{activeUnit.fabricSpecs.drapeAndHand}</div>
                </div>
                <div className="rounded bg-[var(--bg-elevated)] p-2.5 text-xs">
                  <span className="font-mono-code text-[10px] uppercase text-[var(--text-muted)]">
                    Finishing & Atelier Care
                  </span>
                  <div className="mt-0.5 font-medium">{activeUnit.fabricSpecs.careAndFinish}</div>
                </div>
              </div>

              <HighlightedParagraph
                text={activeUnit.fabricHistory}
                annotations={unitAnnotations}
                className="mt-3 text-xs leading-relaxed text-[var(--text-primary)]"
              />
            </div>
          </AnnotatableContainer>
        </section>

        {/* Comprehension Check + Studio Design Assignment */}
        <section className="desk-sheet rounded-xl p-5 sm:p-7">
          <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            Textile Engineering Check & Studio Brief
          </h3>

          <div className="mt-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
            <p className="text-xs font-bold text-[var(--text-primary)]">
              1. Construction Check: {activeUnit.comprehensionCheck.prompt}
            </p>
            <div className="mt-2 space-y-1.5">
              {activeUnit.comprehensionCheck.options.map((opt, idx) => (
                <label
                  key={idx}
                  className={`flex cursor-pointer items-start gap-2 rounded border p-2 text-xs ${
                    quizChoice === idx
                      ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy-tint)] font-semibold'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]'
                  }`}
                >
                  <input
                    type="radio"
                    name={activeUnit.comprehensionCheck.id}
                    checked={quizChoice === idx}
                    onChange={() => {
                      if (submitted) setSubmitted(false);
                      setQuizChoice(idx);
                    }}
                    className="mt-0.5"
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
            {submitted && !quizCorrect && (
              <p className="mt-2 text-xs text-[var(--accent-burgundy)]">
                Review: {activeUnit.comprehensionCheck.explanation}
              </p>
            )}
          </div>

          <div className="mt-4 space-y-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
            <div className="rounded bg-[var(--bg-surface)] p-3 text-xs leading-relaxed">
              <strong>2. Studio Assignment:</strong> {activeUnit.studioPrompt}
            </div>

            <div>
              <label className="block text-xs font-bold">Look / Capsule Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Look 01 — Thomasville Dusk Shot-Taffeta Trench"
                className="mt-1 w-full rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold">Silhouette & Interior Architecture Tags (select ≥ 1)</label>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {SILHOUETTE_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleItem(selectedSilhouettes, tag, setSelectedSilhouettes)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                      selectedSilhouettes.includes(tag)
                        ? 'bg-[var(--accent-burgundy)] text-white'
                        : 'border border-[var(--border-strong)] bg-[var(--bg-elevated)]'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold">Mill & Fabric Tags (select ≥ 1)</label>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {FABRIC_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleItem(selectedFabrics, tag, setSelectedFabrics)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                      selectedFabrics.includes(tag)
                        ? 'bg-[var(--bg-header)] text-[#F7F3EB]'
                        : 'border border-[var(--border-strong)] bg-[var(--bg-elevated)]'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold">
                Colorway Swatches from Your Color Vault (tap to toggle)
              </label>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {colorsStore.savedPalette.slice(0, 14).map((c) => {
                  const active = selectedSwatches.includes(c.hex);
                  return (
                    <button
                      key={c.hex}
                      type="button"
                      onClick={() => toggleItem(selectedSwatches, c.hex, setSelectedSwatches)}
                      title={`${c.name} (${c.hex})`}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] ${
                        active
                          ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy-tint)] font-bold'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]'
                      }`}
                    >
                      <span
                        style={{ backgroundColor: c.hex }}
                        className="h-3.5 w-3.5 rounded-full border border-black/20"
                      />
                      <span>{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold">
                Construction, GSM & Seam Engineering Notes (≥ 25 characters)
              </label>
              <textarea
                rows={3}
                value={designNotes}
                onChange={(e) => setDesignNotes(e.target.value)}
                placeholder="Specify outer shell GSM, lining/waist-stay reinforcement, closure hardware, and Southern climate wearability..."
                className="mt-1 w-full rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-2.5 text-xs"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold hover:border-[var(--accent-burgundy)]">
                <ImagePlus className="h-3.5 w-3.5 text-[var(--accent-burgundy)]" />
                <span>{referenceDataUrl ? 'Reference Sketch Attached ✓' : 'Attach Optional Reference Image'}</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="sr-only" />
              </label>

              <button
                type="button"
                id="btn-complete-fashion-rep"
                onClick={handleArchiveAndComplete}
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-burgundy)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-burgundy-hover)]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Archive to Portfolio & Complete Studio Rep
              </button>
            </div>

            {submitted && (!quizCorrect || !studioValid) && (
              <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-burgundy)]">
                <Award className="h-4 w-4" />
                Complete the textile check, title, ≥ 1 silhouette & fabric tag, and ≥ 25 chars of construction notes.
              </p>
            )}
          </div>
        </section>

        {fashionPortfolio.length > 0 && (
          <section className="desk-sheet rounded-xl p-5">
            <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
              Local Portfolio Log ({fashionPortfolio.length})
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {fashionPortfolio.map((entry) => (
                <article
                  key={entry.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {entry.title}
                    </h4>
                    <div className="flex gap-1">
                      {entry.swatchHexes.map((hex) => (
                        <span
                          key={hex}
                          style={{ backgroundColor: hex }}
                          className="h-4 w-4 rounded-full border border-black/20"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {[...entry.silhouetteTags, ...entry.fabricTags].map((t) => (
                      <span
                        key={t}
                        className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 leading-relaxed text-[var(--text-primary)]">
                    {entry.designNotes}
                  </p>
                  {entry.referenceDataUrl && (
                    <img
                      src={entry.referenceDataUrl}
                      alt={entry.title}
                      className="mt-2 max-h-36 rounded border border-[var(--border-subtle)] object-cover"
                    />
                  )}
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
