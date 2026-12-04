import { AppState, LevelProgress, SrsRecord, TargetGoal, ThemePreference } from "@/types/learning";

const STORAGE_KEY = "kanamichi_app_state_v1";

export const DEFAULT_PROGRESS: LevelProgress = {
  level1Completed: false,
  level1BestScore: 0,
  kanaMasteredIds: [],
  kanaSoundsCompletedIds: [],
  level2Completed: false,
  level2BestScore: 0,
  readingMasteredIds: [],
  countersCompletedIds: [],
  level3Completed: false,
  level3BestScore: 0,
  storiesCompletedIds: [],
  recallPassedIds: [],

  kanjiN5MasteredIds: [],
  grammarN5CompletedIds: [],
  dokkaiCompletedIds: [],
  jlptN5BestScore: 0,
  jlptN5Passed: false,

  tierN4: {
    kanjiMasteredIds: [],
    grammarCompletedIds: [],
    bestScore: 0,
    passed: false,
  },
  tierN3: {
    kanjiMasteredIds: [],
    grammarCompletedIds: [],
    bestScore: 0,
    passed: false,
  },

  memorizedVocabIds: [],
  mistakeQuestionIds: [],
};

export const INITIAL_APP_STATE: AppState = {
  profile: null,
  progress: DEFAULT_PROGRESS,
  srs: {},
  customVocabCards: [],
  watchHistory: [],
};

export function todayDateKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateKeyUtcMs(dateKey: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec((dateKey || "").trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const ms = Date.UTC(year, month - 1, day);
  return Number.isFinite(ms) ? ms : null;
}

/**
 * Repository abstraction for local persistence (MVP).
 * Can be swapped with a Supabase/Postgres adapter later without changing UI code.
 */
export function loadAppState(): AppState {
  if (typeof window === "undefined") {
    return INITIAL_APP_STATE;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_APP_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      profile: parsed.profile ?? null,
      progress: {
        ...DEFAULT_PROGRESS,
        ...(parsed.progress ?? {}),
      },
      srs: parsed.srs ?? {},
      customVocabCards: Array.isArray(parsed.customVocabCards)
        ? parsed.customVocabCards
        : [],
      watchHistory: Array.isArray(parsed.watchHistory) ? parsed.watchHistory : [],
    };
  } catch {
    return INITIAL_APP_STATE;
  }
}

export function saveAppState(state: AppState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function clearAppState(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}

export function createProfileState(
  name: string,
  targetGoal: TargetGoal,
  theme: ThemePreference = "light"
): AppState {
  const now = new Date().toISOString();
  return {
    profile: {
      name: name.trim() || "Pembelajar",
      targetGoal,
      theme,
      streak: 1,
      lastActiveDate: todayDateKey(),
      createdAt: now,
    },
    progress: DEFAULT_PROGRESS,
    srs: {},
    customVocabCards: [],
    watchHistory: [],
  };
}

export function updateStreakIfNeeded(state: AppState): AppState {
  if (!state.profile) return state;
  const today = todayDateKey();
  const currentMs = parseDateKeyUtcMs(today);
  const lastMs = parseDateKeyUtcMs(state.profile.lastActiveDate);

  if (state.profile.lastActiveDate === today) return state;

  if (lastMs !== null && currentMs !== null) {
    const diffDays = Math.round((currentMs - lastMs) / (1000 * 60 * 60 * 24));
    // Guard against clock skew or timezone differences where lastActiveDate is ahead of today
    if (diffDays <= 0) return state;

    const currentStreak = Math.max(1, Number.isFinite(state.profile.streak) ? state.profile.streak : 1);
    return {
      ...state,
      profile: {
        ...state.profile,
        streak: diffDays === 1 ? currentStreak + 1 : 1,
        lastActiveDate: today,
      },
    };
  }

  return {
    ...state,
    profile: {
      ...state.profile,
      streak: 1,
      lastActiveDate: today,
    },
  };
}

export type SrsRating = "again" | "hard" | "good" | "easy";

const FSRS_INIT_STABILITY: Record<SrsRating, number> = {
  again: 0.4,
  hard: 1.2,
  good: 3.0,
  easy: 7.0,
};

const FSRS_INIT_DIFFICULTY: Record<SrsRating, number> = {
  again: 7.5,
  hard: 6.2,
  good: 4.8,
  easy: 3.0,
};

function clampDifficulty(d: number): number {
  return Math.max(1, Math.min(10, d));
}

/**
 * FSRS forgetting curve: R(t, S) = (1 + (19/81) * (t / S))^-0.5
 * Returns predicted probability of recall (0..1).
 */
export function getCardRetrievability(
  record: SrsRecord | undefined,
  nowTs: number = Date.now()
): number {
  if (!record) return 0;
  const stability = Math.max(0.1, record.stability ?? Math.max(0.5, record.intervalDays || 1));
  const lastTs = new Date(record.lastReviewedAt).getTime();
  if (!Number.isFinite(lastTs)) return 0.9;
  const elapsedDays = Math.max(0, (nowTs - lastTs) / (24 * 60 * 60 * 1000));
  return Math.pow(1 + (19 / 81) * (elapsedDays / stability), -0.5);
}

/**
 * FSRS-inspired Spaced Repetition calculation (Difficulty, Stability, Retrievability).
 * Reduces redundant reviews and avoids "Ease Hell" while keeping backward-compatible SrsRecord fields.
 */
export function calculateNextSrs(
  existing: SrsRecord | undefined,
  cardId: string,
  rating: SrsRating,
  kind: "vocab" | "grammar" = existing?.kind ?? "vocab"
): SrsRecord {
  const now = new Date();
  const nowTs = now.getTime();

  let reps = existing?.repetitions ?? 0;
  let lapses = existing?.lapses ?? 0;
  let difficulty = existing?.difficulty;
  let stability = existing?.stability;

  // Migrate legacy SM-2 records smoothly if difficulty/stability are absent
  if (existing && (difficulty === undefined || stability === undefined)) {
    const legacyEase = existing.easeFactor ?? 2.5;
    difficulty = clampDifficulty(10 - (legacyEase - 1.3) * 3.5);
    stability = Math.max(0.5, existing.intervalDays || 1);
  }

  let nextD: number;
  let nextS: number;

  if (!existing || (reps === 0 && stability === undefined)) {
    nextD = FSRS_INIT_DIFFICULTY[rating];
    nextS = FSRS_INIT_STABILITY[rating];
    reps = rating === "again" ? 0 : 1;
    lapses = rating === "again" ? lapses + 1 : lapses;
  } else {
    const prevD = difficulty ?? 4.8;
    const prevS = Math.max(0.2, stability ?? 1);
    const retrievability = getCardRetrievability(existing, nowTs);

    // Difficulty update with gentle mean reversion toward 4.8
    const ratingDelta =
      rating === "again" ? 1.4 : rating === "hard" ? 0.55 : rating === "good" ? -0.15 : -0.85;
    nextD = clampDifficulty(prevD + ratingDelta * 0.65 + (4.8 - prevD) * 0.12);

    if (rating === "again") {
      // Forget stability: retain partial memory trace instead of harsh reset
      nextS = Math.max(0.35, Math.min(prevS * 0.45, 2.5));
      reps = 0;
      lapses += 1;
    } else {
      const hardPenalty = rating === "hard" ? 0.72 : 1.0;
      const easyBonus = rating === "easy" ? 1.38 : 1.0;
      // Harder cards grow slower; successful recall at lower R boosts stability more
      const gainFactor =
        Math.exp(0.75) *
        (11 - nextD) *
        Math.pow(prevS, -0.18) *
        (Math.exp(1.15 * (1 - retrievability)) - 1) *
        hardPenalty *
        easyBonus;
      nextS = Math.max(prevS + 0.3, prevS * (1 + Math.max(0.15, gainFactor)));
      nextS = Math.min(365, nextS);
      reps += 1;
    }
  }

  // Desired retention = 90% => intervalDays ≈ Stability
  let intervalDays: number;
  if (rating === "again") {
    intervalDays = 0;
  } else if (nextS < 1) {
    intervalDays = Number(nextS.toFixed(2));
  } else {
    intervalDays = Math.max(1, Math.round(nextS));
  }

  const dueMs =
    rating === "again"
      ? nowTs + 10 * 60 * 1000
      : nowTs + intervalDays * 24 * 60 * 60 * 1000;

  // Keep easeFactor roughly aligned for legacy displays/merges
  const derivedEase = Number(Math.max(1.3, 2.8 - (nextD - 1) * 0.14).toFixed(2));

  return {
    cardId,
    intervalDays,
    easeFactor: derivedEase,
    repetitions: reps,
    dueAt: new Date(dueMs).toISOString(),
    lastReviewedAt: now.toISOString(),
    difficulty: Number(nextD.toFixed(2)),
    stability: Number(nextS.toFixed(2)),
    lapses,
    kind,
  };
}

export function formatIntervalLabel(
  existing: SrsRecord | undefined,
  rating: SrsRating
): string {
  if (rating === "again") return "10 mnt";
  const next = calculateNextSrs(existing, existing?.cardId ?? "preview", rating);
  if (next.intervalDays < 1) {
    const hours = Math.max(1, Math.round(next.intervalDays * 24));
    return `${hours} jam`;
  }
  return `${next.intervalDays} hari`;
}
