import React, { useMemo, useState } from 'react';
import {
  Archive,
  CheckCircle2,
  Gamepad2,
  Lightbulb,
  Pin,
  Printer,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { ModalDialog } from './ModalDialog';
import { OCT_DEC_ARCHIVE_TOPICS } from '../data/archiveData';
import { PREVIOUSLY_LOGGED_WORDS } from '../data/vaultAndFashionData';
import { useDailyReps } from '../context/DailyRepsContext';
import type { ParkingLotIdea } from '../types';

interface ArchiveAndGamesDrawerProps {
  open: boolean;
  onClose: () => void;
}

const SUDOKU_GIVENS: number[][] = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9],
];

const SUDOKU_SOLUTION: number[][] = [
  [5, 3, 4, 6, 7, 8, 9, 1, 2],
  [6, 7, 2, 1, 9, 5, 3, 4, 8],
  [1, 9, 8, 3, 4, 2, 5, 6, 7],
  [8, 5, 9, 7, 6, 1, 4, 2, 3],
  [4, 2, 6, 8, 5, 3, 7, 9, 1],
  [7, 1, 3, 9, 2, 4, 8, 5, 6],
  [9, 6, 1, 5, 3, 7, 2, 8, 4],
  [2, 8, 7, 4, 1, 9, 6, 3, 5],
  [3, 4, 5, 2, 8, 6, 1, 7, 9],
];

const CHESS_PUZZLES = [
  {
    id: 'ch-01',
    title: 'Tactic 01 · Back-Rank Pin & Deflection (Set Up on Your Physical Board)',
    turn: 'White to move and win decisive material (or mate in 2)',
    whiteSetup: 'White: King g1, Queen d3, Rook e1, Pawns f2, g2, h2',
    blackSetup: 'Black: King g8, Queen c7, Rook f8, Pawns f7, g7, h7',
    acceptedMoves: ['re8', 're8+', 'rook e8'],
    hint: 'Check Black’s 8th rank: if White plays 1. Re8, can Black’s f8-Rook capture without leaving something unguarded, or does 1...Rxe8 allow 2. Qh7# / back-rank collapse? Wait—look even sharper: with Queen on d3 and h7 guarded by f8/g8, test 1. Re8!',
    solution:
      '1. Re8! pins/challenges the back-rank defender on f8. If 1...Rxe8, White penetrates on the 8th rank or forks; always verify back-rank air ("luft") before trading heavy pieces.',
  },
  {
    id: 'ch-02',
    title: 'Tactic 02 · Classic Smothered / Opera-Style Mate in 2 (Physical Board)',
    turn: 'White to move — Forced Mate in 2',
    whiteSetup: 'White: King g1, Queen b3, Rook d1, Bishop g5',
    blackSetup: 'Black: King e8, Queen e7, Knight f6, Pawns d7, f7, c6',
    acceptedMoves: ['qb8+', 'qb8', 'rd8+'],
    hint: 'Echoing Morphy’s 1858 Opera Game: think about sacrificing the Queen on b8 if the d1-Rook and g5-Bishop control d8!',
    solution:
      'Inspired by Morphy’s Opera motif: sacrificing on the 8th rank (Qb8+! Nxb8, Rd8#) forces the defender off d8 so the Rook + Bishop deliver checkmate.',
  },
];

const TYPING_PASSAGES = [
  'Governance sets risk appetite and executive direction, whereas compliance verifies adherence to external laws and internal security standards.',
  'Heat rose off Route 188 in shimmering ribbons while Janie folded the paper highway map back along its worn Georgia crease.',
  'An adjusting entry at period close always pairs one Income Statement account with one Balance Sheet account and never touches Cash.',
];

function scrambleWord(word: string, seed: number): string {
  const arr = word.split('');
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = (i * 7 + seed * 3) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  const res = arr.join('');
  return res === word ? arr.reverse().join('') : res;
}

export const ArchiveAndGamesDrawer: React.FC<ArchiveAndGamesDrawerProps> = ({
  open,
  onClose,
}) => {
  const {
    archiveStore,
    setArchiveTopicStatus,
    addParkingLotIdea,
    toggleParkingLotIdea,
    deleteParkingLotIdea,
  } = useDailyReps();

  const [tab, setTab] = useState<'archive' | 'games' | 'parking'>('archive');

  // Archive filters
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'carry_over' | 'unverified' | 'completed'>('ALL');
  const [search, setSearch] = useState('');

  const categories = useMemo(() => {
    return ['ALL', ...Array.from(new Set(OCT_DEC_ARCHIVE_TOPICS.map((t) => t.category)))];
  }, []);

  const filteredTopics = useMemo(() => {
    return OCT_DEC_ARCHIVE_TOPICS.filter((item) => {
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) return false;
      const st = archiveStore.topicStatuses[item.id] || 'unverified';
      if (statusFilter !== 'ALL' && st !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.postedDate.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [archiveStore.topicStatuses, categoryFilter, search, statusFilter]);

  // Brain Games state
  const [gameTab, setGameTab] = useState<'sudoku' | 'chess' | 'anagram' | 'typing'>('sudoku');
  const [sudokuGrid, setSudokuGrid] = useState<number[][]>(() =>
    SUDOKU_GIVENS.map((r) => [...r])
  );
  const [sudokuMsg, setSudokuMsg] = useState<string | null>(null);

  const [chessIdx, setChessIdx] = useState(0);
  const [chessMove, setChessMove] = useState('');
  const [chessRevealed, setChessRevealed] = useState(false);

  const [anagramIdx, setAnagramIdx] = useState(0);
  const [anagramGuess, setAnagramGuess] = useState('');
  const targetWord = PREVIOUSLY_LOGGED_WORDS[anagramIdx % PREVIOUSLY_LOGGED_WORDS.length];
  const scrambled = useMemo(() => scrambleWord(targetWord, anagramIdx + 5), [anagramIdx, targetWord]);

  const [typingIdx, setTypingIdx] = useState(0);
  const [typingInput, setTypingInput] = useState('');
  const [typingStartTs, setTypingStartTs] = useState<number | null>(null);
  const targetPassage = TYPING_PASSAGES[typingIdx % TYPING_PASSAGES.length];

  const typingStats = useMemo(() => {
    if (!typingInput || !typingStartTs) return { wpm: 0, acc: 100 };
    const elapsedMin = Math.max(0.05, (Date.now() - typingStartTs) / 60000);
    const words = typingInput.length / 5;
    let matches = 0;
    for (let i = 0; i < typingInput.length; i += 1) {
      if (typingInput[i] === targetPassage[i]) matches += 1;
    }
    return {
      wpm: Math.round(words / elapsedMin),
      acc: Math.round((matches / typingInput.length) * 100),
    };
  }, [targetPassage, typingInput, typingStartTs]);

  // Parking Lot state
  const [ideaText, setIdeaText] = useState('');
  const [ideaCat, setIdeaCat] = useState<ParkingLotIdea['category']>('Route 188');

  const checkSudoku = () => {
    let filled = 0;
    let errors = 0;
    for (let r = 0; r < 9; r += 1) {
      for (let c = 0; c < 9; c += 1) {
        if (sudokuGrid[r][c] !== 0) {
          filled += 1;
          if (sudokuGrid[r][c] !== SUDOKU_SOLUTION[r][c]) errors += 1;
        }
      }
    }
    if (errors > 0) {
      setSudokuMsg(`Found ${errors} cell conflict(s) against the solution. Keep refining!`);
    } else if (filled === 81) {
      setSudokuMsg('Solved 81/81 cleanly with zero conflicts!');
    } else {
      setSudokuMsg(`All ${filled} entered cells are accurate so far (${81 - filled} remaining).`);
    }
  };

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      variant="drawer"
      title="Archive, Brain Games & Parking Lot"
      subtitle="Non-Gate Drawer · Oct–Dec 15-Page History, Printable Sudoku/Chess, and Idea Catcher"
    >
      <div className="space-y-4">
        {/* Drawer Switcher */}
        <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-[var(--bg-surface)] p-1">
          <button
            type="button"
            onClick={() => setTab('archive')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-md py-2 text-xs font-semibold transition ${
              tab === 'archive'
                ? 'bg-[var(--accent-burgundy)] text-white'
                : 'text-[var(--text-primary)]'
            }`}
          >
            <Archive className="h-3.5 w-3.5" />
            Oct–Dec Archive
          </button>
          <button
            type="button"
            onClick={() => setTab('games')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-md py-2 text-xs font-semibold transition ${
              tab === 'games'
                ? 'bg-[var(--accent-burgundy)] text-white'
                : 'text-[var(--text-primary)]'
            }`}
          >
            <Gamepad2 className="h-3.5 w-3.5" />
            Brain Games
          </button>
          <button
            type="button"
            onClick={() => setTab('parking')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-md py-2 text-xs font-semibold transition ${
              tab === 'parking'
                ? 'bg-[var(--accent-burgundy)] text-white'
                : 'text-[var(--text-primary)]'
            }`}
          >
            <Lightbulb className="h-3.5 w-3.5" />
            Parking Lot ({archiveStore.parkingLot.filter((i) => !i.resolved).length})
          </button>
        </div>

        {tab === 'archive' && (
          <div className="space-y-3">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs">
              <strong>Handoff Rule:</strong> “Posted does not mean completed.” Filter all{' '}
              <strong>{OCT_DEC_ARCHIVE_TOPICS.length}</strong> Oct–Dec entries from{' '}
              <code className="font-mono-code">Daily_Reps_Topics.pdf</code> and mark items{' '}
              <strong>Completed</strong> or pin unfinished ones as <strong>Carry-Over</strong>.
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              <select
                aria-label="Filter archive by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-semibold"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c === 'ALL' ? 'All 11 Handoff Sections' : c}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter archive by completion status"
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(
                    e.target.value as 'ALL' | 'carry_over' | 'unverified' | 'completed'
                  )
                }
                className="rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-semibold"
              >
                <option value="ALL">All Statuses</option>
                <option value="carry_over">Pinned Carry-Over Only</option>
                <option value="unverified">Unverified Only</option>
                <option value="completed">Completed Only</option>
              </select>
            </div>

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Fort Mose, Riley v. California, 457(b), Alice Ball, Sapelo, Thomasville..."
              className="w-full rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs"
            />

            <div className="max-h-[60svh] space-y-2 overflow-y-auto pr-1">
              {filteredTopics.map((item) => {
                const status = archiveStore.topicStatuses[item.id] || 'unverified';
                return (
                  <div
                    key={item.id}
                    className="desk-sheet rounded-lg p-3 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px] text-[var(--text-muted)]">
                      <span className="font-bold uppercase tracking-wider text-[var(--accent-burgundy)]">
                        {item.category}
                      </span>
                      <span className="font-mono-code">Posted: {item.postedDate}</span>
                    </div>
                    <p className="mt-1 font-semibold text-[var(--text-primary)]">{item.title}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setArchiveTopicStatus(item.id, 'completed')}
                        className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold ${
                          status === 'completed'
                            ? 'bg-[var(--bg-success)] text-[var(--ink-success)] ring-1 ring-[#2E7D56]'
                            : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
                        }`}
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        Completed
                      </button>
                      <button
                        type="button"
                        onClick={() => setArchiveTopicStatus(item.id, 'carry_over')}
                        className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold ${
                          status === 'carry_over'
                            ? 'bg-[var(--accent-gold-tint)] text-[#5E4708] ring-1 ring-[#C59B27]'
                            : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
                        }`}
                      >
                        <Pin className="h-3 w-3" />
                        Carry-Over
                      </button>
                      {status !== 'unverified' && (
                        <button
                          type="button"
                          onClick={() => setArchiveTopicStatus(item.id, 'unverified')}
                          className="text-[11px] text-[var(--text-muted)] hover:underline"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'games' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {(['sudoku', 'chess', 'anagram', 'typing'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGameTab(g)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold capitalize ${
                    gameTab === g
                      ? 'bg-[var(--bg-header)] text-[#F7F3EB]'
                      : 'border border-[var(--border-strong)] bg-[var(--bg-canvas)]'
                  }`}
                >
                  {g === 'chess'
                    ? 'Chess (Physical Board)'
                    : g === 'sudoku'
                    ? 'Sudoku (Print / Play)'
                    : g === 'anagram'
                    ? 'Vocab Anagram'
                    : 'Typing Cadence'}
                </button>
              ))}
            </div>

            {gameTab === 'sudoku' && (
              <div className="desk-sheet printable-sheet rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold">
                    9×9 Logic Sudoku (Interactive or Print)
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      document.body.dataset.printMode = 'clean';
                      window.print();
                    }}
                    className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] px-2.5 py-1 text-xs font-semibold hover:border-[var(--accent-burgundy)]"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Print Grid
                  </button>
                </div>

                <div className="mx-auto mt-3 grid max-w-[19rem] grid-cols-9 border-2 border-[#231715]">
                  {sudokuGrid.map((row, rIdx) =>
                    row.map((val, cIdx) => {
                      const isGiven = SUDOKU_GIVENS[rIdx][cIdx] !== 0;
                      return (
                        <input
                          key={`${rIdx}-${cIdx}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          readOnly={isGiven}
                          aria-label={`Row ${rIdx + 1} Column ${cIdx + 1}`}
                          value={val === 0 ? '' : String(val)}
                          onChange={(e) => {
                            const n = parseInt(e.target.value.slice(-1), 10);
                            setSudokuGrid((prev) =>
                              prev.map((rowArr, ri) =>
                                rowArr.map((cell, ci) =>
                                  ri === rIdx && ci === cIdx
                                    ? Number.isNaN(n) || n < 1 || n > 9
                                      ? 0
                                      : n
                                    : cell
                                )
                              )
                            );
                          }}
                          className={`font-mono-code h-8 w-full border border-[#D4C8B4] text-center text-xs ${
                            (cIdx + 1) % 3 === 0 && cIdx < 8 ? 'border-r-2 border-r-[#231715]' : ''
                          } ${
                            (rIdx + 1) % 3 === 0 && rIdx < 8 ? 'border-b-2 border-b-[#231715]' : ''
                          } ${
                            isGiven
                              ? 'bg-[var(--bg-surface)] font-bold text-[var(--text-primary)]'
                              : 'bg-white font-semibold text-[var(--accent-burgundy)]'
                          }`}
                        />
                      );
                    })
                  )}
                </div>

                {sudokuMsg && (
                  <p className="mt-3 text-center text-xs font-semibold text-[var(--accent-burgundy)]">
                    {sudokuMsg}
                  </p>
                )}

                <div className="mt-3 flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={checkSudoku}
                    className="rounded bg-[var(--accent-burgundy)] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Check Progress
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSudokuGrid(SUDOKU_GIVENS.map((r) => [...r]));
                      setSudokuMsg(null);
                    }}
                    className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                </div>
              </div>
            )}

            {gameTab === 'chess' && (
              <div className="desk-sheet rounded-xl p-4 text-xs">
                {(() => {
                  const p = CHESS_PUZZLES[chessIdx % CHESS_PUZZLES.length];
                  const solved = p.acceptedMoves.includes(chessMove.trim().toLowerCase());
                  return (
                    <div className="space-y-3">
                      <h3 className="font-display text-lg font-bold">{p.title}</h3>
                      <p className="font-semibold text-[var(--accent-burgundy)]">{p.turn}</p>
                      <div className="font-mono-code space-y-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3">
                        <div>{p.whiteSetup}</div>
                        <div>{p.blackSetup}</div>
                      </div>
                      <p className="text-[var(--text-muted)]">
                        Set these pieces on your physical board, calculate the forcing continuation, and enter White’s key move in algebraic notation (e.g., <code className="font-mono-code">Re8</code> or <code className="font-mono-code">Qb8+</code>):
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={chessMove}
                          onChange={(e) => setChessMove(e.target.value)}
                          placeholder="Enter key move..."
                          className="font-mono-code flex-1 rounded border border-[var(--border-strong)] bg-white px-3 py-1.5"
                        />
                        <button
                          type="button"
                          onClick={() => setChessRevealed((v) => !v)}
                          className="rounded border border-[var(--border-strong)] px-3 py-1.5 font-semibold"
                        >
                          {chessRevealed ? 'Hide Hint' : 'Show Hint'}
                        </button>
                      </div>
                      {solved && (
                        <div className="rounded bg-[var(--bg-success)] p-2.5 font-semibold text-[var(--ink-success)]">
                          ✓ Exact key move! {p.solution}
                        </div>
                      )}
                      {chessRevealed && !solved && (
                        <div className="rounded bg-[var(--bg-surface)] p-2.5">
                          <strong>Hint:</strong> {p.hint}
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setChessIdx((i) => i + 1);
                          setChessMove('');
                          setChessRevealed(false);
                        }}
                        className="font-semibold text-[var(--accent-burgundy)] hover:underline"
                      >
                        Next Physical-Board Tactic →
                      </button>
                    </div>
                  );
                })()}
              </div>
            )}

            {gameTab === 'anagram' && (
              <div className="desk-sheet rounded-xl p-4 text-xs space-y-3">
                <h3 className="font-display text-lg font-bold">
                  Oct–Dec Lexicon Anagram Recall
                </h3>
                <p className="text-[var(--text-muted)]">
                  Unscramble this previously banked Daily Reps vocabulary word:
                </p>
                <div className="font-mono-code rounded-lg bg-[var(--bg-surface)] p-4 text-center text-2xl font-bold tracking-widest text-[var(--accent-burgundy)] uppercase">
                  {scrambled}
                </div>
                <input
                  type="text"
                  value={anagramGuess}
                  onChange={(e) => setAnagramGuess(e.target.value)}
                  placeholder="Type unscrambled vocabulary word..."
                  className="w-full rounded border border-[var(--border-strong)] bg-white px-3 py-2 text-xs font-semibold"
                />
                {anagramGuess.trim().toLowerCase() === targetWord.toLowerCase() && (
                  <div className="rounded bg-[var(--bg-success)] p-2.5 font-bold text-[var(--ink-success)]">
                    ✓ Unscrambled: {targetWord}!
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">
                    First letter clue: <strong className="uppercase">{targetWord[0]}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setAnagramIdx((i) => i + 1);
                      setAnagramGuess('');
                    }}
                    className="font-semibold text-[var(--accent-burgundy)] hover:underline"
                  >
                    Next Word →
                  </button>
                </div>
              </div>
            )}

            {gameTab === 'typing' && (
              <div className="desk-sheet rounded-xl p-4 text-xs space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold">Editorial Typing Trainer</h3>
                  <span className="font-mono-code font-bold text-[var(--accent-burgundy)]">
                    {typingStats.wpm} WPM · {typingStats.acc}% Acc
                  </span>
                </div>
                <p className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 font-literary text-sm leading-relaxed">
                  {targetPassage}
                </p>
                <textarea
                  rows={3}
                  value={typingInput}
                  onChange={(e) => {
                    if (!typingStartTs) setTypingStartTs(Date.now());
                    setTypingInput(e.target.value);
                  }}
                  placeholder="Begin typing the passage above to measure cadence and accuracy..."
                  className="w-full rounded border border-[var(--border-strong)] bg-white p-2.5 text-xs"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTypingIdx((i) => i + 1);
                      setTypingInput('');
                      setTypingStartTs(null);
                    }}
                    className="rounded bg-[var(--accent-burgundy)] px-3 py-1.5 font-semibold text-white"
                  >
                    Next Passage
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'parking' && (
          <div className="space-y-4">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs">
              <strong>Anti-Scroll Shield:</strong> Dump stray curiosities, business tasks, or scene sparks here in 5 seconds—and go right back to finishing your current rep.
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!ideaText.trim()) return;
                addParkingLotIdea(ideaText.trim(), ideaCat);
                setIdeaText('');
              }}
              className="space-y-2"
            >
              <div className="flex gap-2">
                <select
                  value={ideaCat}
                  onChange={(e) => setIdeaCat(e.target.value as ParkingLotIdea['category'])}
                  className="rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-semibold"
                >
                  <option value="Route 188">Route 188</option>
                  <option value="Soulaan">Soulaan</option>
                  <option value="GRC / Career">GRC / Career</option>
                  <option value="Business / LLC">Business / LLC</option>
                  <option value="Curiosity">Curiosity</option>
                </select>
                <input
                  type="text"
                  value={ideaText}
                  onChange={(e) => setIdeaText(e.target.value)}
                  placeholder="Park an idea or errand without opening a new browser tab..."
                  className="flex-1 rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded bg-[var(--accent-burgundy)] py-2 text-xs font-semibold text-white hover:bg-[var(--accent-burgundy-hover)]"
              >
                Park Idea & Stay Focused
              </button>
            </form>

            <div className="space-y-2">
              {archiveStore.parkingLot.map((item) => (
                <div
                  key={item.id}
                  className="desk-sheet flex items-start justify-between gap-2 rounded-lg p-3 text-xs"
                >
                  <label className="flex cursor-pointer items-start gap-2">
                    <input
                      type="checkbox"
                      checked={item.resolved}
                      onChange={() => toggleParkingLotIdea(item.id)}
                      className="mt-0.5"
                    />
                    <div>
                      <span className="font-mono-code mr-1.5 text-[10px] font-bold text-[var(--accent-burgundy)]">
                        [{item.category}]
                      </span>
                      <span className={item.resolved ? 'line-through opacity-55' : ''}>
                        {item.text}
                      </span>
                    </div>
                  </label>
                  <button
                    type="button"
                    onClick={() => deleteParkingLotIdea(item.id)}
                    aria-label="Delete parked idea"
                    className="text-[var(--text-muted)] hover:text-[var(--accent-burgundy)]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ModalDialog>
  );
};
