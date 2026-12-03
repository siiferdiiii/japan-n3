export type ThemePreference = "light" | "dark" | "system";
export type TargetGoal = "n5" | "n4" | "n3";

export interface UserProfile {
  name: string;
  targetGoal: TargetGoal;
  theme: ThemePreference;
  streak: number;
  lastActiveDate: string;
  createdAt: string;
}

export interface TierProgressData {
  kanjiMasteredIds: string[];
  grammarCompletedIds: string[];
  bestScore: number;
  passed: boolean;
}

export interface LevelProgress {
  level1Completed: boolean;
  level1BestScore: number;
  kanaMasteredIds: string[];
  kanaSoundsCompletedIds: string[];

  level2Completed: boolean;
  level2BestScore: number;
  readingMasteredIds: string[];
  countersCompletedIds: string[];

  level3Completed: boolean;
  level3BestScore: number;
  storiesCompletedIds: string[];
  recallPassedIds: string[];

  kanjiN5MasteredIds: string[];
  grammarN5CompletedIds: string[];
  dokkaiCompletedIds: string[];
  jlptN5BestScore: number;
  jlptN5Passed: boolean;

  tierN4: TierProgressData;
  tierN3: TierProgressData;

  memorizedVocabIds: string[];
  mistakeQuestionIds: string[];
}

export interface SrsRecord {
  cardId: string;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  dueAt: string; // ISO timestamp
  lastReviewedAt: string;
  /** FSRS parameters (optional for backward compatibility) */
  difficulty?: number; // 1..10
  stability?: number; // days until retrievability drops to 90%
  lapses?: number;
  kind?: "vocab" | "grammar";
}

export interface WatchHistoryItem {
  videoId: string;
  url: string;
  title: string;
  segmentCount: number;
  watchedAt: string;
}

export interface AppState {
  profile: UserProfile | null;
  progress: LevelProgress;
  srs: Record<string, SrsRecord>;
  customVocabCards: VocabCard[];
  watchHistory: WatchHistoryItem[];
}

export interface StrokePoint {
  x: number; // 0..100 normalized
  y: number; // 0..100 normalized
}

export interface StrokeGuide {
  /** SVG path in 0..100 viewBox for tracing/hint guide */
  d: string;
  /** Ordered control points (0..100) representing start -> mid -> end */
  points: StrokePoint[];
}

export interface KanaCharacter {
  id: string;
  char: string;
  romaji: string;
  script: "hiragana" | "katakana";
  rowLabel: string;
  mnemonic: string;
  strokes: StrokeGuide[];
}

export interface KanaSoundQuiz {
  id: string;
  mode: "listen" | "read";
  promptId: string;
  promptJp?: string;
  audioText: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface KanaSoundPair {
  base?: string;
  derived: string;
  romaji: string;
  note?: string;
}

export interface KanaSoundModule {
  id: string;
  title: string;
  badge: string;
  summaryId: string;
  ruleTip: string;
  pairs: KanaSoundPair[];
  quizzes: KanaSoundQuiz[];
}

export interface CounterItem {
  valueLabel: string;
  japanese: string;
  reading: string;
  romaji: string;
  isIrregular?: boolean;
  note?: string;
}

export interface CounterQuiz {
  id: string;
  mode: "listen" | "read";
  promptId: string;
  promptJp?: string;
  audioText: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface CounterModule {
  id: string;
  title: string;
  badge: string;
  summaryId: string;
  ruleTip: string;
  items: CounterItem[];
  examples: {
    japanese: string;
    reading: string;
    indonesian: string;
  }[];
  quizzes: CounterQuiz[];
}

export interface FuriganaSegment {
  text: string;
  reading?: string;
  colorIdx?: number;
}

export interface ReadingItem {
  id: string;
  japanese: string;
  segments: FuriganaSegment[];
  romaji: string;
  indonesian: string;
  indonesianSpans?: { text: string; colorIdx: number | null }[];
  category: "word" | "phrase" | "sentence";
  tip?: string;
}

export interface ReadingExamQuestion {
  id: string;
  mode: "read" | "listen";
  promptJp: string;
  segments: FuriganaSegment[];
  audioText: string;
  questionText: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
  }[];
  explanation: string;
}

export interface DokkaiToken {
  text: string;
  reading?: string;
  romaji?: string;
  meaningId?: string;
  grammarNote?: string;
  partOfSpeech?: string;
  colorIdx?: number;
}

export interface DokkaiSentence {
  tokens: DokkaiToken[];
  indonesian: string;
  audioText: string;
}

export interface DokkaiQuestion {
  id: string;
  promptId: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
  }[];
  explanation: string;
}

export interface DokkaiPassage {
  id: string;
  tier: "n5" | "n4" | "n3";
  categoryBadge: string;
  titleJp: string;
  titleId: string;
  sentences: DokkaiSentence[];
  questions: DokkaiQuestion[];
}

export type VocabLevel = "dasar" | "n5" | "n4" | "n3" | "video";

export type VocabCategory =
  | "Waktu & Angka"
  | "Orang & Profesi"
  | "Tempat & Transportasi"
  | "Makanan & Belanja"
  | "Kata Kerja"
  | "Kata Sifat"
  | "Abstrak & Bisnis"
  | "Dari Video";

export interface VocabCard {
  id: string;
  japanese: string;
  reading: string;
  romaji: string;
  indonesian: string;
  partOfSpeech: string;
  level?: VocabLevel;
  category?: VocabCategory;
  kanjiNote?: string;
  exampleJp: string;
  exampleId: string;
  /** Alternative accepted answers for silent recall / STT */
  acceptedInputs: string[];
}

export type StoryVisualKey =
  | "morning-room"
  | "station-gate"
  | "konbini-counter"
  | "cafe-table"
  | "park-evening"
  | "ramen-shop"
  | "clinic-desk"
  | "shrine-gate"
  | "office-interview";

export interface StoryOption {
  id: string;
  text: string;
  reading: string;
  isCorrect: boolean;
  feedback: string;
}

export interface StoryScene {
  id: string;
  visualKey: StoryVisualKey;
  speaker: string;
  segments: FuriganaSegment[];
  indonesian: string;
  indonesianSpans?: { text: string; colorIdx: number | null }[];
  audioText: string;
  /** If present, user must pick the right word/particle to continue story */
  question?: {
    promptId: string;
    beforeBlank: string;
    afterBlank: string;
    options: StoryOption[];
  };
}

export interface StoryChapter {
  id: string;
  titleJp: string;
  titleId: string;
  levelLabel?: string;
  summary: string;
  scenes: StoryScene[];
}

export interface KanjiRadical {
  symbol: string;
  nameId: string;
  role?: "semantic" | "phonetic" | "pictograph";
}

export type KanjiCompositionType = "pictograph" | "kaii" | "keisei";

export interface KanjiExample {
  word: string;
  reading: string;
  meaning: string;
}

export interface KanjiN5Item {
  id: string;
  char: string;
  meaningId: string;
  onyomi: string;
  kunyomi: string;
  group: string;
  compositionType?: KanjiCompositionType;
  phoneticBase?: {
    symbol: string;
    reading: string;
  };
  radicals: KanjiRadical[];
  mnemonic: string;
  examples: KanjiExample[];
  strokes: StrokeGuide[];
}

export interface GrammarQuizItem {
  id: string;
  prompt: string;
  beforeBlank: string;
  afterBlank: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface GrammarScrambleItem {
  promptId: string;
  indonesianHint: string;
  /** Correct ordered tokens/chunks */
  tokens: string[];
  /** 0-based index of the ★ marked slot (JLPT style) */
  starIndex: number;
  explanation: string;
}

export interface DokkaiToken {
  text: string;
  reading?: string;
  romaji?: string;
  meaningId?: string;
  grammarNote?: string;
  partOfSpeech?: string;
  colorIdx?: number;
}

export interface DokkaiSentence {
  tokens: DokkaiToken[];
  indonesian: string;
  audioText: string;
}

export interface DokkaiQuestion {
  id: string;
  promptId: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
  }[];
  explanation: string;
}

export interface DokkaiPassage {
  id: string;
  tier: "n5" | "n4" | "n3";
  categoryBadge: string;
  titleJp: string;
  titleId: string;
  sentences: DokkaiSentence[];
  questions: DokkaiQuestion[];
}

export interface GrammarN5Lesson {
  id: string;
  pattern: string;
  titleId: string;
  summaryId: string;
  formula: string;
  contextHook?: string;
  compareNote?: {
    otherPattern: string;
    differenceId: string;
  };
  examples: {
    segments: FuriganaSegment[];
    plainJp: string;
    romaji: string;
    indonesian: string;
  }[];
  quizzes: GrammarQuizItem[];
  scramble?: GrammarScrambleItem;
}

export type JlptSectionId = "mojigoi" | "bunpou_dokkai" | "choukai";

export interface JlptQuestion {
  id: string;
  section: JlptSectionId;
  passageJp?: string;
  passageSegments?: FuriganaSegment[];
  audioText?: string;
  promptId: string;
  promptSegments?: FuriganaSegment[];
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
  }[];
  explanation: string;
}

export interface DokkaiToken {
  text: string;
  reading?: string;
  romaji?: string;
  meaningId?: string;
  grammarNote?: string;
  partOfSpeech?: string;
  colorIdx?: number;
}

export interface DokkaiSentence {
  tokens: DokkaiToken[];
  indonesian: string;
  audioText: string;
}

export interface DokkaiQuestion {
  id: string;
  promptId: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
  }[];
  explanation: string;
}

export interface DokkaiPassage {
  id: string;
  tier: "n5" | "n4" | "n3";
  categoryBadge: string;
  titleJp: string;
  titleId: string;
  sentences: DokkaiSentence[];
  questions: DokkaiQuestion[];
}
