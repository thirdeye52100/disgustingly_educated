export type PillId =
  | 'grc'
  | 'writing'
  | 'french'
  | 'reading'
  | 'accounting'
  | 'vault'
  | 'fashion';

export type HighlightColor = 'gold' | 'burgundy' | 'magenta';
export type AnnotationTag = 'Craft' | 'Route 188' | 'Control' | 'Tax' | 'Vocab';

export interface Annotation {
  id: string;
  pillId: PillId;
  sourceId: string;
  sourceTitle: string;
  quote: string;
  color: HighlightColor;
  note: string;
  tag: AnnotationTag;
  createdAt: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  topicTag: string;
}

export interface GrcTerm {
  term: string;
  controlRef?: string;
  definition: string;
}

export interface GrcSession {
  id: string;
  title: string;
  durationMin: number;
  summary: string;
  sections: {
    heading: string;
    body: string;
    callout?: string;
  }[];
  diagramType: 'policy-hierarchy' | 'cia-triad' | 'risk-matrix' | 'control-grid' | 'policy-lifecycle' | 'framework-map' | 'audit-trail';
  terms: GrcTerm[];
  quiz: QuizQuestion[];
  socraticHints: {
    keywords: string[];
    guidance: string;
  }[];
}

export interface GrcModule {
  id: string;
  number: number;
  title: string;
  certAlignment: string;
  overview: string;
  sessions: GrcSession[];
}

export interface FrenchFlashcard {
  id: string;
  french: string;
  phonetic: string;
  english: string;
  exampleFr: string;
  exampleEn: string;
}

export interface FrenchDrill {
  id: string;
  prompt: string;
  sentenceBefore: string;
  sentenceAfter: string;
  acceptedAnswers: string[];
  hint: string;
  fullFrenchAudio: string;
}

export interface FrenchUnit {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  grammarNote: string;
  tableRows: { pronounOrKey: string; form: string; pronunciation: string; meaning: string }[];
  flashcards: FrenchFlashcard[];
  drills: FrenchDrill[];
  quiz: QuizQuestion[];
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  status: 'active' | 'queued' | 'completed';
  currentCheckpoint: string;
  totalPagesOrChapters: string;
  focusNote: string;
  recallPrompt: string;
}

export interface ShortStoryItem {
  id: string;
  title: string;
  author: string;
  year: string;
  postedDate: string;
  readingTimeMin: number;
  craftLens: string;
  paragraphs: string[];
  comprehensionQuestions: QuizQuestion[];
  craftReflectionPrompt: string;
}

export interface JournalLine {
  account: string;
  side: 'debit' | 'credit';
  amount: number;
}

export interface AccountingModule {
  id: string;
  number: number;
  title: string;
  grcBridge: string;
  overview: string;
  sections: {
    heading: string;
    body: string;
    formulaOrRule?: string;
  }[];
  ledgerChallenge: {
    scenario: string;
    availableAccounts: string[];
    expectedLines: JournalLine[];
    explanation: string;
  };
  quiz: QuizQuestion[];
  tutorKnowledge: {
    keywords: string[];
    response: string;
  }[];
}

export interface WordEntry {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: string;
  etymology: string;
  definition: string;
  family: {
    noun?: string;
    verb?: string;
    adjective?: string;
    adverb?: string;
  };
  examples: string[];
  quickCheck: QuizQuestion;
}

export interface SavedColor {
  name: string;
  hex: string;
  spanish: string;
  french: string;
  japanese: string;
  added: string;
}

export interface UnbankedColor {
  name: string;
  suggestedHex: string;
  suggestedSpanish: string;
  suggestedFrench: string;
  suggestedJapanese: string;
  status: 'unbanked' | 'graduated';
}

export interface FashionUnit {
  id: string;
  unitNumber: number;
  designerName: string;
  designerEra: string;
  designerBio: string;
  signatureTechniques: string[];
  fabricName: string;
  fabricOrigin: string;
  fabricSpecs: {
    weaveStructure: string;
    fiberContent: string;
    weightGsm: string;
    drapeAndHand: string;
    careAndFinish: string;
  };
  fabricHistory: string;
  studioPrompt: string;
  comprehensionCheck: QuizQuestion;
}

export interface ArchiveTopicItem {
  id: string;
  category: string;
  postedDate: string;
  title: string;
  detail?: string;
}

export interface CompletedRepRecord {
  id: string;
  pillId: PillId | 'synthesis';
  itemId: string;
  title: string;
  dateISO: string; // YYYY-MM-DD
  timestamp: string;
  scorePct?: number;
  quizPoolQuestions?: QuizQuestion[];
}

export interface Route188Draft {
  id: string;
  track: 'novel' | 'screenplay' | 'prompt';
  sceneTitle: string;
  location1998: string;
  povCharacter: 'Janie' | 'Oliver' | 'Dual / Camera';
  content: string;
  beatsCompleted: string[];
  updatedAt: string;
}

export interface BookLogEntry {
  id: string;
  bookId: string;
  bookTitle: string;
  checkpoint: string;
  takeaway: string;
  recallAnswer: string;
  dateISO: string;
}

export interface FashionPortfolioEntry {
  id: string;
  unitId: string;
  title: string;
  silhouetteTags: string[];
  fabricTags: string[];
  swatchHexes: string[];
  designNotes: string;
  referenceDataUrl?: string;
  createdAt: string;
}

export interface ParkingLotIdea {
  id: string;
  text: string;
  category: 'Route 188' | 'Soulaan' | 'GRC / Career' | 'Business / LLC' | 'Curiosity';
  createdAt: string;
  resolved: boolean;
}
