import React, { useMemo, useState } from 'react';
import { Award, Bot, Calculator, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { ACCOUNTING_MODULES } from '../data/accountingData';
import { useDailyReps } from '../context/DailyRepsContext';
import { AnnotatableContainer, HighlightedParagraph } from '../components/AnnotatableText';
import { InPillTutorDrawer } from '../components/InPillTutorDrawer';
import type { JournalLine } from '../types';

export const AccountingPill: React.FC = () => {
  const {
    progress,
    setProgress,
    annotations,
    addAnnotation,
    recordCompletedRep,
    todaysCompletedPills,
  } = useDailyReps();

  const [tutorOpen, setTutorOpen] = useState(false);

  const activeMod = useMemo(() => {
    return (
      ACCOUNTING_MODULES.find((m) => m.id === progress.activeAccountingModuleId) ||
      ACCOUNTING_MODULES[0]
    );
  }, [progress.activeAccountingModuleId]);

  const [journalLines, setJournalLines] = useState<JournalLine[]>([
    { account: activeMod.ledgerChallenge.availableAccounts[0], side: 'debit', amount: 0 },
    { account: activeMod.ledgerChallenge.availableAccounts[1], side: 'credit', amount: 0 },
  ]);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const modAnnotations = useMemo(
    () => annotations.filter((a) => a.pillId === 'accounting' && a.sourceId === activeMod.id),
    [activeMod.id, annotations]
  );

  const handleSelectModule = (modId: string) => {
    const nextMod = ACCOUNTING_MODULES.find((m) => m.id === modId) || ACCOUNTING_MODULES[0];
    setProgress((prev) => ({ ...prev, activeAccountingModuleId: modId }));
    setJournalLines([
      { account: nextMod.ledgerChallenge.availableAccounts[0], side: 'debit', amount: 0 },
      { account: nextMod.ledgerChallenge.availableAccounts[1], side: 'credit', amount: 0 },
    ]);
    setQuizAnswers({});
    setSubmitted(false);
  };

  const totalDebits = useMemo(
    () =>
      journalLines
        .filter((l) => l.side === 'debit')
        .reduce((acc, l) => acc + (Number(l.amount) || 0), 0),
    [journalLines]
  );

  const totalCredits = useMemo(
    () =>
      journalLines
        .filter((l) => l.side === 'credit')
        .reduce((acc, l) => acc + (Number(l.amount) || 0), 0),
    [journalLines]
  );

  const isLedgerEntryAccurate = useMemo(() => {
    const expected = activeMod.ledgerChallenge.expectedLines;
    const nonZero = journalLines.filter((l) => Number(l.amount) > 0);
    if (nonZero.length !== expected.length) return false;
    return expected.every((exp) =>
      nonZero.some(
        (line) =>
          line.account === exp.account &&
          line.side === exp.side &&
          Number(line.amount) === exp.amount
      )
    );
  }, [activeMod.ledgerChallenge.expectedLines, journalLines]);

  const quizCorrectCount = useMemo(() => {
    let c = 0;
    for (const q of activeMod.quiz) {
      if (quizAnswers[q.id] === q.answerIndex) c += 1;
    }
    return c;
  }, [activeMod.quiz, quizAnswers]);

  const allQuizPassed = quizCorrectCount === activeMod.quiz.length;

  const handleVerifyModule = () => {
    setSubmitted(true);
    if (isLedgerEntryAccurate && allQuizPassed) {
      const idx = ACCOUNTING_MODULES.findIndex((m) => m.id === activeMod.id);
      const next = ACCOUNTING_MODULES[idx + 1];
      setProgress((prev) => ({
        ...prev,
        completedAccountingIds: prev.completedAccountingIds.includes(activeMod.id)
          ? prev.completedAccountingIds
          : [...prev.completedAccountingIds, activeMod.id],
        activeAccountingModuleId: next ? next.id : prev.activeAccountingModuleId,
      }));
      recordCompletedRep({
        pillId: 'accounting',
        itemId: activeMod.id,
        title: `Accounting & Tax — ${activeMod.title}`,
        scorePct: 100,
        quizPoolQuestions: activeMod.quiz,
      });
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[17.5rem_1fr]">
      {/* Practitioner Modules Rail */}
      <aside className="no-print space-y-4">
        <div className="desk-sheet rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
              Deep Desk · Pill 5
            </span>
            <span className="font-mono-code text-xs text-[var(--text-muted)]">
              {progress.completedAccountingIds.length}/{ACCOUNTING_MODULES.length}
            </span>
          </div>
          <h2 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
            Practitioner Refresher
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Accounting, Ratios, SOX Internal Controls & LLC Tax Mechanics.
          </p>

          <div className="mt-3 space-y-1.5">
            {ACCOUNTING_MODULES.map((m) => {
              const done = progress.completedAccountingIds.includes(m.id);
              const active = m.id === activeMod.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleSelectModule(m.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition ${
                    active
                      ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] font-semibold text-white'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-surface)]'
                  }`}
                >
                  <span className="line-clamp-2">{m.title}</span>
                  {done && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" />}
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main Ledger & Case Study Workspace */}
      <div className="space-y-6">
        <section className="desk-sheet rounded-xl p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-code rounded bg-[var(--accent-gold-tint)] px-2 py-0.5 text-[11px] font-semibold text-[#5E4708]">
                  {activeMod.grcBridge}
                </span>
                {todaysCompletedPills.has('accounting') && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-success)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-success)]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Accounting Rep Logged
                  </span>
                )}
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {activeMod.title}
              </h2>
            </div>

            <button
              type="button"
              id="btn-open-accounting-tutor"
              onClick={() => setTutorOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--bg-header)] px-3.5 py-1.5 text-xs font-semibold text-[#F7F3EB] hover:bg-[#382623]"
            >
              <Bot className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
              In-Pill Accounting Tutor
            </button>
          </div>

          <AnnotatableContainer
            pillId="accounting"
            sourceId={activeMod.id}
            sourceTitle={activeMod.title}
            defaultTag="Tax"
            annotations={modAnnotations}
            onAddAnnotation={addAnnotation}
            className="mt-5 space-y-5"
          >
            {activeMod.sections.map((sec) => (
              <div key={sec.heading} className="space-y-2">
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {sec.heading}
                </h3>
                <HighlightedParagraph
                  text={sec.body}
                  annotations={modAnnotations}
                  className="text-sm leading-relaxed text-[var(--text-primary)]"
                />
                {sec.formulaOrRule && (
                  <div className="font-mono-code rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-semibold text-[var(--accent-burgundy)]">
                    {sec.formulaOrRule}
                  </div>
                )}
              </div>
            ))}
          </AnnotatableContainer>
        </section>

        {/* Interactive T-Account & Balanced Journal Entry Builder */}
        <section className="desk-sheet rounded-xl p-5 sm:p-7">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--accent-burgundy)]">
            <Calculator className="h-4 w-4" />
            Interactive T-Account & Journal Entry Builder
          </div>
          <p className="mt-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-xs leading-relaxed font-medium text-[var(--text-primary)]">
            <strong>Practitioner Case:</strong> {activeMod.ledgerChallenge.scenario}
          </p>

          <div className="mt-4 space-y-2.5">
            {journalLines.map((line, idx) => (
              <div
                key={idx}
                className="grid items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 sm:grid-cols-[1fr_8.5rem_9rem_auto]"
              >
                <select
                  aria-label={`Journal line ${idx + 1} account`}
                  value={line.account}
                  onChange={(e) => {
                    if (submitted) setSubmitted(false);
                    setJournalLines((prev) =>
                      prev.map((l, i) => (i === idx ? { ...l, account: e.target.value } : l))
                    );
                  }}
                  className="rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-semibold"
                >
                  {activeMod.ledgerChallenge.availableAccounts.map((acct) => (
                    <option key={acct} value={acct}>
                      {acct}
                    </option>
                  ))}
                </select>

                <select
                  aria-label={`Journal line ${idx + 1} debit or credit`}
                  value={line.side}
                  onChange={(e) => {
                    if (submitted) setSubmitted(false);
                    setJournalLines((prev) =>
                      prev.map((l, i) =>
                        i === idx ? { ...l, side: e.target.value as 'debit' | 'credit' } : l
                      )
                    );
                  }}
                  className="font-mono-code rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-semibold uppercase"
                >
                  <option value="debit">DEBIT (DR)</option>
                  <option value="credit">CREDIT (CR)</option>
                </select>

                <div className="relative">
                  <span className="font-mono-code pointer-events-none absolute left-2.5 top-1.5 text-xs text-[var(--text-muted)]">
                    $
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={50}
                    aria-label={`Journal line ${idx + 1} dollar amount`}
                    value={line.amount || ''}
                    onChange={(e) => {
                      if (submitted) setSubmitted(false);
                      setJournalLines((prev) =>
                        prev.map((l, i) =>
                          i === idx ? { ...l, amount: Number(e.target.value) } : l
                        )
                      );
                    }}
                    placeholder="0"
                    className="font-mono-code w-full rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] py-1.5 pr-2.5 pl-6 text-xs font-semibold"
                  />
                </div>

                {journalLines.length > 2 && (
                  <button
                    type="button"
                    onClick={() =>
                      setJournalLines((prev) => prev.filter((_, i) => i !== idx))
                    }
                    aria-label="Remove journal line"
                    className="p-1 text-[var(--text-muted)] hover:text-[var(--accent-burgundy)]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                setJournalLines((prev) => [
                  ...prev,
                  {
                    account: activeMod.ledgerChallenge.availableAccounts[0],
                    side: 'debit',
                    amount: 0,
                  },
                ])
              }
              className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-semibold hover:border-[var(--accent-burgundy)]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Journal Line
            </button>

            <div className="font-mono-code flex items-center gap-4 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs">
              <span>
                DR: <strong>${totalDebits.toLocaleString()}</strong>
              </span>
              <span>
                CR: <strong>${totalCredits.toLocaleString()}</strong>
              </span>
              <span
                className={`font-bold ${
                  totalDebits > 0 && totalDebits === totalCredits
                    ? 'text-[var(--ink-success)]'
                    : 'text-[var(--accent-burgundy)]'
                }`}
              >
                {totalDebits > 0 && totalDebits === totalCredits ? 'BALANCED' : 'OUT OF BALANCE'}
              </span>
            </div>
          </div>

          {submitted && (
            <div
              className={`mt-3 rounded-lg border p-3 text-xs ${
                isLedgerEntryAccurate
                  ? 'border-[#2E7D56] bg-[var(--bg-success)] text-[var(--ink-success)]'
                  : 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy-tint)] text-[var(--accent-burgundy)]'
              }`}
            >
              <strong>{isLedgerEntryAccurate ? 'Journal Entry Verified:' : 'Check Entry Accounts/Amounts:'}</strong>{' '}
              {activeMod.ledgerChallenge.explanation}
            </div>
          )}
        </section>

        {/* Unit Test Quiz */}
        <section className="desk-sheet rounded-xl p-5 sm:p-7">
          <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            Module Case Drills ({activeMod.quiz.length} Questions)
          </h3>
          <div className="mt-4 space-y-4">
            {activeMod.quiz.map((q, idx) => (
              <div
                key={q.id}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
              >
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {idx + 1}. {q.prompt}
                </p>
                <div className="mt-2.5 space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const chosen = quizAnswers[q.id] === optIdx;
                    const isRight = q.answerIndex === optIdx;
                    let cls = 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]';
                    if (submitted) {
                      if (isRight) cls = 'border-[#2E7D56] bg-[var(--bg-success)]';
                      else if (chosen)
                        cls = 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy-tint)]';
                    } else if (chosen) {
                      cls = 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy-tint)]';
                    }
                    return (
                      <label
                        key={optIdx}
                        className={`flex cursor-pointer items-start gap-2.5 rounded border p-2.5 text-xs ${cls}`}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          checked={chosen}
                          onChange={() => {
                            if (submitted) setSubmitted(false);
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                          }}
                          className="mt-0.5"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
                {submitted && (
                  <p className="mt-2 text-xs text-[var(--text-muted)]">
                    <strong>Practitioner Note:</strong> {q.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
            {submitted && (
              <div className="flex items-center gap-2 text-xs font-bold">
                <Award
                  className={`h-4 w-4 ${
                    isLedgerEntryAccurate && allQuizPassed
                      ? 'text-[var(--ink-success)]'
                      : 'text-[var(--accent-burgundy)]'
                  }`}
                />
                <span>
                  {isLedgerEntryAccurate && allQuizPassed
                    ? 'Ledger & Case Drills Passed! Accounting rep recorded.'
                    : 'Ensure your T-Account journal entry matches the case and all drills are correct.'}
                </span>
              </div>
            )}
            <button
              type="button"
              id="btn-complete-accounting-rep"
              onClick={handleVerifyModule}
              className="ml-auto rounded-md bg-[var(--accent-burgundy)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-burgundy-hover)]"
            >
              Verify Journal Entry & Case Drills
            </button>
          </div>
        </section>
      </div>

      <InPillTutorDrawer
        open={tutorOpen}
        onClose={() => setTutorOpen(false)}
        domainTitle="Accounting, Ratios & LLC Tax"
        contextSummary={activeMod.title}
        suggestedPrompts={[
          'Remind me of DEALER normal balances',
          'Quick Ratio vs. Current Ratio?',
          'Which bank reconciliation items get GL entries?',
          'How does LLC Self-Employment tax work with owner draws?',
        ]}
        rules={activeMod.tutorKnowledge.map((k) => ({
          keywords: k.keywords,
          guidance: k.response,
        }))}
      />
    </div>
  );
};
