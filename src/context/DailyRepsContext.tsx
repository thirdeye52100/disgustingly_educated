import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  STORAGE_KEYS,
  getTodayISO,
  getWeekStartMondayISO,
  loadStorage,
  saveStorage,
} from '../utils/storage';
import { GRC_BOOTCAMP_MODULES } from '../data/grcData';
import { FRENCH_CURRICULUM } from '../data/frenchData';
import { INITIAL_BOOK_SHELF, SHORT_STORY_QUEUE } from '../data/readingData';
import { ACCOUNTING_MODULES } from '../data/accountingData';
import {
  DAILY_WORDS_QUEUE,
  FASHION_STUDIO_UNITS,
  INITIAL_SAVED_PALETTE,
  INITIAL_UNBANKED_COLORS,
} from '../data/vaultAndFashionData';
import type {
  Annotation,
  BookItem,
  BookLogEntry,
  CompletedRepRecord,
  FashionPortfolioEntry,
  ParkingLotIdea,
  PillId,
  QuizQuestion,
  Route188Draft,
  SavedColor,
  UnbankedColor,
} from '../types';

export interface ProgressState {
  activeGrcModuleId: string;
  activeGrcSessionId: string;
  completedGrcSessionIds: string[];
  activeFrenchUnitId: string;
  completedFrenchUnitIds: string[];
  activeAccountingModuleId: string;
  completedAccountingIds: string[];
  activeWordId: string;
  completedWordIds: string[];
  wordSentences: Record<string, string>;
  activeFashionUnitId: string;
  completedFashionIds: string[];
  activeStoryId: string;
  completedStoryIds: string[];
  storyReflections: Record<string, string>;
  storyLockedInProgress: boolean;
  readingModePreference: 'auto' | 'books' | 'short_story';
}

export interface DailyState {
  grcGatePassedDates: string[];
  carryOverOverrides: { dateISO: string; reason: string; timestamp: string }[];
  carryOverPills: Partial<Record<PillId, string>>; // pillId -> carry-over label
  completedReps: CompletedRepRecord[];
  passedSynthesisWeeks: string[]; // weekStartMondayISO[]
  streakCount: number;
  lastFiveRepStreakDate: string | null;
  coreShieldDates: string[];
}

export interface WritingStoreState {
  drafts: Route188Draft[];
  activeDraftId: string;
  importedExcerpts: {
    id: string;
    quote: string;
    note: string;
    sourceTitle: string;
    importedAt: string;
  }[];
}

export interface BooksStoreState {
  shelf: BookItem[];
  logs: BookLogEntry[];
}

export interface ColorsStoreState {
  savedPalette: SavedColor[];
  unbankedQueue: UnbankedColor[];
}

export interface ArchiveStoreState {
  topicStatuses: Record<string, 'unverified' | 'completed' | 'carry_over'>;
  parkingLot: ParkingLotIdea[];
}

const DEFAULT_PROGRESS: ProgressState = {
  activeGrcModuleId: GRC_BOOTCAMP_MODULES[0].id,
  activeGrcSessionId: GRC_BOOTCAMP_MODULES[0].sessions[0].id,
  completedGrcSessionIds: [],
  activeFrenchUnitId: FRENCH_CURRICULUM[0].id,
  completedFrenchUnitIds: [],
  activeAccountingModuleId: ACCOUNTING_MODULES[0].id,
  completedAccountingIds: [],
  activeWordId: DAILY_WORDS_QUEUE[0].id,
  completedWordIds: [],
  wordSentences: {},
  activeFashionUnitId: FASHION_STUDIO_UNITS[0].id,
  completedFashionIds: [],
  activeStoryId: SHORT_STORY_QUEUE[0].id,
  completedStoryIds: [],
  storyReflections: {},
  storyLockedInProgress: true, // Story of an Hour starts active per seedData.json ("currentMode": "short_story")
  readingModePreference: 'auto',
};

const DEFAULT_DAILY_STATE: DailyState = {
  grcGatePassedDates: [],
  carryOverOverrides: [],
  carryOverPills: {},
  completedReps: [],
  passedSynthesisWeeks: [],
  streakCount: 0,
  lastFiveRepStreakDate: null,
  coreShieldDates: [],
};

const DEFAULT_WRITING: WritingStoreState = {
  drafts: [
    {
      id: 'draft-r188-1',
      track: 'novel',
      sceneTitle: 'Chapter 1 · Before Dawn South of Thomasville',
      location1998: 'US-84 / Route 188 Junction, South Georgia — July 1998',
      povCharacter: 'Janie',
      content: '',
      beatsCompleted: [],
      updatedAt: new Date().toISOString(),
    },
  ],
  activeDraftId: 'draft-r188-1',
  importedExcerpts: [],
};

interface DailyRepsContextValue {
  todayISO: string;
  progress: ProgressState;
  dailyState: DailyState;
  annotations: Annotation[];
  writingStore: WritingStoreState;
  booksStore: BooksStoreState;
  colorsStore: ColorsStoreState;
  fashionPortfolio: FashionPortfolioEntry[];
  archiveStore: ArchiveStoreState;
  customStoryParagraphs: Record<string, string[]>;

  // Computed GRC status & streak metrics (GRC no longer gates pills 02–07)
  /** True once today's GRC retention check has been passed at >= 80%. */
  isGrcPassedToday: boolean;
  /** Best GRC score (%) logged today, if any. */
  grcTodayScorePct: number | null;
  /** Most recent date (ISO) a GRC session was passed, if ever. */
  grcLastPassedISO: string | null;
  /** True if GRC was explicitly deferred as a carry-over today. */
  isGrcDeferredToday: boolean;
  todaysReps: CompletedRepRecord[];
  todaysCompletedPills: Set<PillId>;
  coreTrioCompletedToday: boolean;
  currentReadingMode: 'books' | 'short_story';
  isStoryLocked: boolean;
  weekCompletedReps: CompletedRepRecord[];
  isFridaySynthesisPassedThisWeek: boolean;

  // Actions
  recordCompletedRep: (params: {
    pillId: PillId;
    itemId: string;
    title: string;
    scorePct?: number;
    quizPoolQuestions?: QuizQuestion[];
  }) => void;
  /** Explicitly pin today's GRC session as a CARRY-OVER (logged with a reason). Does not unlock anything. */
  deferGrcAsCarryOver: (reason: string) => void;
  pinCarryOver: (pillId: PillId, label: string) => void;
  clearCarryOver: (pillId: PillId) => void;
  setProgress: React.Dispatch<React.SetStateAction<ProgressState>>;
  addAnnotation: (entry: Omit<Annotation, 'id' | 'createdAt'>) => void;
  deleteAnnotation: (id: string) => void;
  updateAnnotationNote: (id: string, note: string) => void;
  sendExcerptToRoute188: (quote: string, note: string, sourceTitle: string) => void;
  setWritingStore: React.Dispatch<React.SetStateAction<WritingStoreState>>;
  setBooksStore: React.Dispatch<React.SetStateAction<BooksStoreState>>;
  graduateUnbankedColor: (
    colorName: string,
    verified: { hex: string; spanish: string; french: string; japanese: string }
  ) => void;
  addFashionPortfolioEntry: (entry: Omit<FashionPortfolioEntry, 'id' | 'createdAt'>) => void;
  setArchiveTopicStatus: (topicId: string, status: 'unverified' | 'completed' | 'carry_over') => void;
  addParkingLotIdea: (text: string, category: ParkingLotIdea['category']) => void;
  toggleParkingLotIdea: (id: string) => void;
  deleteParkingLotIdea: (id: string) => void;
  saveCustomStoryText: (storyId: string, paragraphs: string[]) => void;
  markFridaySynthesisPassed: (scorePct: number) => void;
  reloadAllFromStorage: () => void;
}

const DailyRepsContext = createContext<DailyRepsContextValue | null>(null);

export const DailyRepsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const todayISO = getTodayISO();

  const [progress, setProgress] = useState<ProgressState>(() =>
    loadStorage(STORAGE_KEYS.PROGRESS, DEFAULT_PROGRESS)
  );
  const [dailyState, setDailyState] = useState<DailyState>(() =>
    loadStorage(STORAGE_KEYS.DAILY_STATE, DEFAULT_DAILY_STATE)
  );
  const [annotations, setAnnotations] = useState<Annotation[]>(() =>
    loadStorage(STORAGE_KEYS.ANNOTATIONS, [])
  );
  const [writingStore, setWritingStore] = useState<WritingStoreState>(() =>
    loadStorage(STORAGE_KEYS.WRITING, DEFAULT_WRITING)
  );
  const [booksStore, setBooksStore] = useState<BooksStoreState>(() =>
    loadStorage(STORAGE_KEYS.BOOKS, { shelf: INITIAL_BOOK_SHELF, logs: [] })
  );
  const [colorsStore, setColorsStore] = useState<ColorsStoreState>(() =>
    loadStorage(STORAGE_KEYS.COLORS, {
      savedPalette: INITIAL_SAVED_PALETTE,
      unbankedQueue: INITIAL_UNBANKED_COLORS,
    })
  );
  const [fashionPortfolio, setFashionPortfolio] = useState<FashionPortfolioEntry[]>(() =>
    loadStorage(STORAGE_KEYS.FASHION_PORTFOLIO, [])
  );
  const [archiveStore, setArchiveStore] = useState<ArchiveStoreState>(() =>
    loadStorage(STORAGE_KEYS.ARCHIVE_STATUS, { topicStatuses: {}, parkingLot: [] })
  );
  const [customStoryParagraphs, setCustomStoryParagraphs] = useState<Record<string, string[]>>(() =>
    loadStorage(STORAGE_KEYS.CUSTOM_STORIES, {})
  );

  useEffect(() => saveStorage(STORAGE_KEYS.PROGRESS, progress), [progress]);
  useEffect(() => saveStorage(STORAGE_KEYS.DAILY_STATE, dailyState), [dailyState]);
  useEffect(() => saveStorage(STORAGE_KEYS.ANNOTATIONS, annotations), [annotations]);
  useEffect(() => saveStorage(STORAGE_KEYS.WRITING, writingStore), [writingStore]);
  useEffect(() => saveStorage(STORAGE_KEYS.BOOKS, booksStore), [booksStore]);
  useEffect(() => saveStorage(STORAGE_KEYS.COLORS, colorsStore), [colorsStore]);
  useEffect(() => saveStorage(STORAGE_KEYS.FASHION_PORTFOLIO, fashionPortfolio), [fashionPortfolio]);
  useEffect(() => saveStorage(STORAGE_KEYS.ARCHIVE_STATUS, archiveStore), [archiveStore]);
  useEffect(() => saveStorage(STORAGE_KEYS.CUSTOM_STORIES, customStoryParagraphs), [customStoryParagraphs]);

  const reloadAllFromStorage = useCallback(() => {
    setProgress(loadStorage(STORAGE_KEYS.PROGRESS, DEFAULT_PROGRESS));
    setDailyState(loadStorage(STORAGE_KEYS.DAILY_STATE, DEFAULT_DAILY_STATE));
    setAnnotations(loadStorage(STORAGE_KEYS.ANNOTATIONS, []));
    setWritingStore(loadStorage(STORAGE_KEYS.WRITING, DEFAULT_WRITING));
    setBooksStore(loadStorage(STORAGE_KEYS.BOOKS, { shelf: INITIAL_BOOK_SHELF, logs: [] }));
    setColorsStore(
      loadStorage(STORAGE_KEYS.COLORS, {
        savedPalette: INITIAL_SAVED_PALETTE,
        unbankedQueue: INITIAL_UNBANKED_COLORS,
      })
    );
    setFashionPortfolio(loadStorage(STORAGE_KEYS.FASHION_PORTFOLIO, []));
    setArchiveStore(loadStorage(STORAGE_KEYS.ARCHIVE_STATUS, { topicStatuses: {}, parkingLot: [] }));
    setCustomStoryParagraphs(loadStorage(STORAGE_KEYS.CUSTOM_STORIES, {}));
  }, []);

  const todaysReps = useMemo(
    () => dailyState.completedReps.filter((r) => r.dateISO === todayISO),
    [dailyState.completedReps, todayISO]
  );

  const todaysCompletedPills = useMemo(() => {
    const s = new Set<PillId>();
    for (const r of todaysReps) {
      if (r.pillId !== 'synthesis') s.add(r.pillId);
    }
    return s;
  }, [todaysReps]);

  // GRC status (informational only — pills 02–07 are always open).
  // A GRC rep is only ever recorded on a >= 80% pass, so these remain honest signals
  // for the streak meter, Core Trio shield, and Friday Synthesis pool.
  const isGrcPassedToday = dailyState.grcGatePassedDates.includes(todayISO) || todaysCompletedPills.has('grc');
  const grcTodayScorePct = useMemo(() => {
    const scores = todaysReps
      .filter((r) => r.pillId === 'grc' && typeof r.scorePct === 'number')
      .map((r) => r.scorePct as number);
    return scores.length ? Math.max(...scores) : null;
  }, [todaysReps]);
  const grcLastPassedISO = useMemo(() => {
    const dates = [...dailyState.grcGatePassedDates].sort();
    return dates.length ? dates[dates.length - 1] : null;
  }, [dailyState.grcGatePassedDates]);
  const isGrcDeferredToday = dailyState.carryOverOverrides.some((o) => o.dateISO === todayISO);

  const coreTrioCompletedToday =
    todaysCompletedPills.has('grc') &&
    todaysCompletedPills.has('writing') &&
    todaysCompletedPills.has('french');

  // Reading Alternation & Story Lock Rule:
  // Alternates Books and Short Story every other day, EXCEPT if Short Story is locked unfinished!
  const isStoryLocked =
    progress.storyLockedInProgress && !progress.completedStoryIds.includes(progress.activeStoryId);

  const currentReadingMode = useMemo<'books' | 'short_story'>(() => {
    if (isStoryLocked) return 'short_story';
    if (progress.readingModePreference !== 'auto') return progress.readingModePreference;
    const epochDay = Math.floor(new Date(`${todayISO}T12:00:00`).getTime() / 86400000);
    return epochDay % 2 === 0 ? 'short_story' : 'books';
  }, [isStoryLocked, progress.readingModePreference, todayISO]);

  const weekStartISO = getWeekStartMondayISO(todayISO);
  const weekCompletedReps = useMemo(
    () => dailyState.completedReps.filter((r) => r.dateISO >= weekStartISO && r.pillId !== 'synthesis'),
    [dailyState.completedReps, weekStartISO]
  );

  const isFridaySynthesisPassedThisWeek = dailyState.passedSynthesisWeeks.includes(weekStartISO);

  const recordCompletedRep = useCallback(
    ({
      pillId,
      itemId,
      title,
      scorePct,
      quizPoolQuestions,
    }: {
      pillId: PillId;
      itemId: string;
      title: string;
      scorePct?: number;
      quizPoolQuestions?: QuizQuestion[];
    }) => {
      setDailyState((prev) => {
        const alreadyLoggedSameItemToday = prev.completedReps.some(
          (r) => r.dateISO === todayISO && r.pillId === pillId && r.itemId === itemId
        );
        const newRecord: CompletedRepRecord = {
          id: `rep-${Date.now()}`,
          pillId,
          itemId,
          title,
          dateISO: todayISO,
          timestamp: new Date().toISOString(),
          scorePct,
          quizPoolQuestions,
        };
        const updatedReps = alreadyLoggedSameItemToday
          ? prev.completedReps
          : [newRecord, ...prev.completedReps];

        const todayCount = updatedReps.filter((r) => r.dateISO === todayISO).length;
        let streakCount = prev.streakCount;
        let lastFiveRepStreakDate = prev.lastFiveRepStreakDate;
        if (todayCount >= 5 && lastFiveRepStreakDate !== todayISO) {
          streakCount += 1;
          lastFiveRepStreakDate = todayISO;
        }

        const todayPills = new Set(
          updatedReps.filter((r) => r.dateISO === todayISO).map((r) => r.pillId)
        );
        const hasCoreTrio =
          todayPills.has('grc') && todayPills.has('writing') && todayPills.has('french');
        const coreShieldDates =
          hasCoreTrio && !prev.coreShieldDates.includes(todayISO)
            ? [...prev.coreShieldDates, todayISO]
            : prev.coreShieldDates;

        const nextCarryOver = { ...prev.carryOverPills };
        delete nextCarryOver[pillId];

        const grcGatePassedDates =
          pillId === 'grc' && !prev.grcGatePassedDates.includes(todayISO)
            ? [...prev.grcGatePassedDates, todayISO]
            : prev.grcGatePassedDates;

        return {
          ...prev,
          completedReps: updatedReps,
          grcGatePassedDates,
          carryOverPills: nextCarryOver,
          streakCount,
          lastFiveRepStreakDate,
          coreShieldDates,
        };
      });
    },
    [todayISO]
  );

  const deferGrcAsCarryOver = useCallback(
    (reason: string) => {
      setDailyState((prev) => ({
        ...prev,
        // Stored in the existing `carryOverOverrides` log so older backups stay compatible.
        carryOverOverrides: [
          ...prev.carryOverOverrides,
          {
            dateISO: todayISO,
            reason: reason.trim() || 'GRC session deferred as carry-over',
            timestamp: new Date().toISOString(),
          },
        ],
        carryOverPills: {
          ...prev.carryOverPills,
          grc: 'CARRY-OVER: GRC session deferred',
        },
      }));
    },
    [todayISO]
  );

  const pinCarryOver = useCallback((pillId: PillId, label: string) => {
    setDailyState((prev) => ({
      ...prev,
      carryOverPills: { ...prev.carryOverPills, [pillId]: label },
    }));
  }, []);

  const clearCarryOver = useCallback((pillId: PillId) => {
    setDailyState((prev) => {
      const next = { ...prev.carryOverPills };
      delete next[pillId];
      return { ...prev, carryOverPills: next };
    });
  }, []);

  const addAnnotation = useCallback((entry: Omit<Annotation, 'id' | 'createdAt'>) => {
    setAnnotations((prev) => [
      {
        ...entry,
        id: `ann-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  }, []);

  const deleteAnnotation = useCallback((id: string) => {
    setAnnotations((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const updateAnnotationNote = useCallback((id: string, note: string) => {
    setAnnotations((prev) => prev.map((a) => (a.id === id ? { ...a, note } : a)));
  }, []);

  const sendExcerptToRoute188 = useCallback((quote: string, note: string, sourceTitle: string) => {
    setWritingStore((prev) => ({
      ...prev,
      importedExcerpts: [
        {
          id: `ex-${Date.now()}`,
          quote,
          note,
          sourceTitle,
          importedAt: new Date().toISOString(),
        },
        ...prev.importedExcerpts,
      ],
    }));
  }, []);

  const graduateUnbankedColor = useCallback(
    (
      colorName: string,
      verified: { hex: string; spanish: string; french: string; japanese: string }
    ) => {
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const now = new Date();
      const addedLabel = `${monthNames[now.getMonth()]} ${now.getDate()}`;
      setColorsStore((prev) => ({
        savedPalette: [
          ...prev.savedPalette,
          {
            name: colorName,
            hex: verified.hex.toUpperCase(),
            spanish: verified.spanish,
            french: verified.french,
            japanese: verified.japanese,
            added: addedLabel,
          },
        ],
        unbankedQueue: prev.unbankedQueue.filter((c) => c.name !== colorName),
      }));
    },
    []
  );

  const addFashionPortfolioEntry = useCallback(
    (entry: Omit<FashionPortfolioEntry, 'id' | 'createdAt'>) => {
      setFashionPortfolio((prev) => [
        {
          ...entry,
          id: `sfs-port-${Date.now()}`,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);
    },
    []
  );

  const setArchiveTopicStatus = useCallback(
    (topicId: string, status: 'unverified' | 'completed' | 'carry_over') => {
      setArchiveStore((prev) => ({
        ...prev,
        topicStatuses: { ...prev.topicStatuses, [topicId]: status },
      }));
    },
    []
  );

  const addParkingLotIdea = useCallback((text: string, category: ParkingLotIdea['category']) => {
    setArchiveStore((prev) => ({
      ...prev,
      parkingLot: [
        {
          id: `idea-${Date.now()}`,
          text,
          category,
          createdAt: new Date().toISOString(),
          resolved: false,
        },
        ...prev.parkingLot,
      ],
    }));
  }, []);

  const toggleParkingLotIdea = useCallback((id: string) => {
    setArchiveStore((prev) => ({
      ...prev,
      parkingLot: prev.parkingLot.map((item) =>
        item.id === id ? { ...item, resolved: !item.resolved } : item
      ),
    }));
  }, []);

  const deleteParkingLotIdea = useCallback((id: string) => {
    setArchiveStore((prev) => ({
      ...prev,
      parkingLot: prev.parkingLot.filter((item) => item.id !== id),
    }));
  }, []);

  const saveCustomStoryText = useCallback((storyId: string, paragraphs: string[]) => {
    setCustomStoryParagraphs((prev) => ({ ...prev, [storyId]: paragraphs }));
  }, []);

  const markFridaySynthesisPassed = useCallback(
    (scorePct: number) => {
      setDailyState((prev) => ({
        ...prev,
        passedSynthesisWeeks: prev.passedSynthesisWeeks.includes(weekStartISO)
          ? prev.passedSynthesisWeeks
          : [...prev.passedSynthesisWeeks, weekStartISO],
        completedReps: [
          {
            id: `rep-syn-${Date.now()}`,
            pillId: 'synthesis',
            itemId: `syn-${weekStartISO}`,
            title: `Friday Synthesis Quiz (${weekStartISO})`,
            dateISO: todayISO,
            timestamp: new Date().toISOString(),
            scorePct,
          },
          ...prev.completedReps,
        ],
      }));
    },
    [todayISO, weekStartISO]
  );

  const value: DailyRepsContextValue = {
    todayISO,
    progress,
    dailyState,
    annotations,
    writingStore,
    booksStore,
    colorsStore,
    fashionPortfolio,
    archiveStore,
    customStoryParagraphs,
    isGrcPassedToday,
    grcTodayScorePct,
    grcLastPassedISO,
    isGrcDeferredToday,
    todaysReps,
    todaysCompletedPills,
    coreTrioCompletedToday,
    currentReadingMode,
    isStoryLocked,
    weekCompletedReps,
    isFridaySynthesisPassedThisWeek,
    recordCompletedRep,
    deferGrcAsCarryOver,
    pinCarryOver,
    clearCarryOver,
    setProgress,
    addAnnotation,
    deleteAnnotation,
    updateAnnotationNote,
    sendExcerptToRoute188,
    setWritingStore,
    setBooksStore,
    graduateUnbankedColor,
    addFashionPortfolioEntry,
    setArchiveTopicStatus,
    addParkingLotIdea,
    toggleParkingLotIdea,
    deleteParkingLotIdea,
    saveCustomStoryText,
    markFridaySynthesisPassed,
    reloadAllFromStorage,
  };

  return <DailyRepsContext.Provider value={value}>{children}</DailyRepsContext.Provider>;
};

export function useDailyReps(): DailyRepsContextValue {
  const ctx = useContext(DailyRepsContext);
  if (!ctx) {
    throw new Error('useDailyReps must be used inside DailyRepsProvider');
  }
  return ctx;
}
