import { AppState, LevelProgress, SrsRecord, TargetGoal, ThemePreference } from "@/types/learning";

const STORAGE_KEY = "kanamichi_app_state_v1";

export const DEFAULT_PROGRESS: LevelProgress = {
  level1Completed: false,
  level1BestScore: 0,
  kanaMasteredIds: [],
  level2Completed: false,
  level2BestScore: 0,
  readingMasteredIds: [],
  level3Completed: false,
  level3BestScore: 0,
  storiesCompletedIds: [],
  recallPassedIds: [],

  kanjiN5MasteredIds: [],
  grammarN5CompletedIds: [],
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
};

export const INITIAL_APP_STATE: AppState = {
  profile: null,
  progress: DEFAULT_PROGRESS,
  srs: {},
  customVocabCards: [],
  watchHistory: [],
};

export function todayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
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
  if (state.profile.lastActiveDate === today) return state;

  const last = new Date(state.profile.lastActiveDate);
  const current = new Date(today);
  const diffDays = Math.round((current.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));

  return {
    ...state,
    profile: {
      ...state.profile,
      streak: diffDays === 1 ? state.profile.streak + 1 : 1,
      lastActiveDate: today,
    },
  };
}

export type SrsRating = "again" | "hard" | "good" | "easy";

/**
 * SM-2 Spaced Repetition calculation returning the next scheduled review.
 */
export function calculateNextSrs(
  existing: SrsRecord | undefined,
  cardId: string,
  rating: SrsRating
): SrsRecord {
  const now = new Date();
  let ease = existing?.easeFactor ?? 2.5;
  let reps = existing?.repetitions ?? 0;
  let intervalDays = existing?.intervalDays ?? 0;

  if (rating === "again") {
    reps = 0;
    intervalDays = 0; // Review again in 10 minutes
  } else {
    const quality = rating === "hard" ? 3 : rating === "good" ? 4 : 5;
    ease = Math.max(1.3, ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));

    if (reps === 0) {
      intervalDays = rating === "hard" ? 0.04 : rating === "good" ? 1 : 4; // ~1h, 1d, 4d
    } else if (reps === 1) {
      intervalDays = rating === "hard" ? 1 : rating === "good" ? 3 : 6;
    } else {
      const multiplier = rating === "hard" ? 1.2 : rating === "good" ? ease : ease * 1.3;
      intervalDays = Math.max(1, Math.round(intervalDays * multiplier));
    }
    reps += 1;
  }

  const dueMs =
    rating === "again"
      ? now.getTime() + 10 * 60 * 1000
      : now.getTime() + intervalDays * 24 * 60 * 60 * 1000;

  return {
    cardId,
    intervalDays,
    easeFactor: Number(ease.toFixed(2)),
    repetitions: reps,
    dueAt: new Date(dueMs).toISOString(),
    lastReviewedAt: now.toISOString(),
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
