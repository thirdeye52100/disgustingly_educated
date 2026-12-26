import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Sparkles } from 'lucide-react';
import { ModalDialog } from './ModalDialog';
import type { CompletedRepRecord, QuizQuestion } from '../types';

interface FridaySynthesisModalProps {
  open: boolean;
  onClose: () => void;
  weekReps: CompletedRepRecord[];
  alreadyPassedThisWeek: boolean;
  onPassSynthesis: (scorePct: number) => void;
}

export const FridaySynthesisModal: React.FC<FridaySynthesisModalProps> = ({
  open,
  onClose,
  weekReps,
  alreadyPassedThisWeek,
  onPassSynthesis,
}) => {
  // Compile questions strictly from items marked completed during the current week
  const compiledQuestions = useMemo<QuizQuestion[]>(() => {
    const seen = new Set<string>();
    const list: QuizQuestion[] = [];
    for (const rep of weekReps) {
      for (const q of rep.quizPoolQuestions || []) {
        if (!seen.has(q.id)) {
          seen.add(q.id);
          list.push(q);
        }
      }
    }
    return list.slice(0, 8);
  }, [weekReps]);

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const scoreInfo = useMemo(() => {
    if (!compiledQuestions.length) return { correct: 0, pct: 0 };
    let correct = 0;
    for (const q of compiledQuestions) {
      if (answers[q.id] === q.answerIndex) correct += 1;
    }
    return {
      correct,
      pct: Math.round((correct / compiledQuestions.length) * 100),
    };
  }, [answers, compiledQuestions]);

  const handleSubmit = () => {
    setSubmitted(true);
    if (scoreInfo.pct >= 80) {
      onPassSynthesis(scoreInfo.pct);
    }
  };

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title="Friday Synthesis Quiz"
      subtitle="Compiled strictly from lessons you completed during this week — zero unstudied material"
    >
      {compiledQuestions.length === 0 ? (
        <div className="desk-card rounded-lg p-6 text-center">
          <p className="font-display text-xl font-semibold text-[var(--text-primary)]">
            No Completed Quiz Items Logged Yet This Week
          </p>
          <p className="mt-1.5 text-xs text-[var(--text-muted)]">
            Per Rule 4, the Friday Synthesis Quiz only draws from reps you actually completed during the current week. Finish at least one lesson check first, then return here to test cumulative retention.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs">
            <span>
              Drawing <strong>{compiledQuestions.length}</strong> recall checks from{' '}
              <strong>{weekReps.length}</strong> completed rep(s) this week.
            </span>
            <span className="font-mono-code font-semibold text-[var(--accent-burgundy)]">
              Pass Threshold: 80%
            </span>
          </div>

          {alreadyPassedThisWeek && !submitted && (
            <div className="flex items-center gap-2 rounded-lg border border-[#8FC7A8] bg-[var(--bg-success)] px-3.5 py-2.5 text-xs font-medium text-[var(--ink-success)]">
              <Award className="h-4 w-4" />
              Passed for this week and cleared from the daily banner! You may still practice again below.
            </div>
          )}

          <div className="space-y-4">
            {compiledQuestions.map((q, idx) => (
              <div key={q.id} className="desk-sheet rounded-lg p-4">
                <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                  <span className="font-mono-code font-semibold text-[var(--accent-burgundy)]">
                    Q{idx + 1} · {q.topicTag}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">{q.prompt}</p>
                <div className="mt-3 space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const chosen = answers[q.id] === optIdx;
                    const isRight = q.answerIndex === optIdx;
                    let borderStyle = 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]';
                    if (submitted) {
                      if (isRight) borderStyle = 'border-[#2E7D56] bg-[var(--bg-success)]';
                      else if (chosen) borderStyle = 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy-tint)]';
                    } else if (chosen) {
                      borderStyle = 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy-tint)]';
                    }
                    return (
                      <label
                        key={optIdx}
                        className={`flex cursor-pointer items-start gap-2.5 rounded-md border p-2.5 text-xs transition ${borderStyle}`}
                      >
                        <input
                          type="radio"
                          name={`syn-${q.id}`}
                          checked={chosen}
                          onChange={() => {
                            if (submitted) setSubmitted(false);
                            setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                          }}
                          className="mt-0.5"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
                {submitted && (
                  <p className="mt-2.5 rounded bg-[var(--bg-surface)] p-2 text-xs text-[var(--text-muted)]">
                    <strong>Why:</strong> {q.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
            {submitted ? (
              <div className="flex items-center gap-2 text-sm font-semibold">
                <CheckCircle2
                  className={`h-4 w-4 ${
                    scoreInfo.pct >= 80 ? 'text-[var(--ink-success)]' : 'text-[var(--accent-burgundy)]'
                  }`}
                />
                <span>
                  Score: {scoreInfo.correct}/{compiledQuestions.length} ({scoreInfo.pct}%) —{' '}
                  {scoreInfo.pct >= 80
                    ? 'Synthesis Passed & Cleared from Daily Banner!'
                    : 'Review explanations and retry for >= 80%.'}
                </span>
              </div>
            ) : (
              <span className="text-xs text-[var(--text-muted)]">
                Answered {Object.keys(answers).length} of {compiledQuestions.length}
              </span>
            )}
            <button
              type="button"
              disabled={Object.keys(answers).length < compiledQuestions.length}
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-burgundy)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-burgundy-hover)] disabled:opacity-40"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Grade Synthesis Quiz
            </button>
          </div>
        </div>
      )}
    </ModalDialog>
  );
};
