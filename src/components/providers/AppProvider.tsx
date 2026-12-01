"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import {
  AppState,
  TargetGoal,
  ThemePreference,
  VocabCard,
  WatchHistoryItem,
} from "@/types/learning";
import {
  calculateNextSrs,
  clearAppState,
  createProfileState,
  INITIAL_APP_STATE,
  loadAppState,
  saveAppState,
  SrsRating,
  updateStreakIfNeeded,
} from "@/lib/storage";

interface AppContextValue {
  state: AppState;
  hydrated: boolean;
  createAccount: (name: string, targetGoal: TargetGoal) => void;
  setTheme: (theme: ThemePreference) => void;
  markKanaMastered: (kanaId: string) => void;
  passLevel1Exam: (score: number) => void;
  markReadingMastered: (readingId: string) => void;
  passLevel2Exam: (score: number) => void;
  reviewCard: (cardId: string, rating: SrsRating) => void;
  markRecallPassed: (cardId: string) => void;
  markStoryCompleted: (storyId: string, score: number) => void;
  markKanjiN5Mastered: (kanjiId: string) => void;
  markGrammarN5Completed: (lessonId: string) => void;
  recordJlptN5Result: (score: number, passed: boolean) => void;
  markTierKanjiMastered: (tier: "n4" | "n3", kanjiId: string) => void;
  markTierGrammarCompleted: (tier: "n4" | "n3", lessonId: string) => void;
  recordTierExamResult: (tier: "n4" | "n3", score: number, passed: boolean) => void;
  saveCustomVocabCard: (card: VocabCard) => void;
  removeCustomVocabCard: (cardId: string) => void;
  toggleMemorizedVocab: (cardId: string) => void;
  addWatchHistory: (item: WatchHistoryItem) => void;
  resetProgress: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

let storeSnapshot: AppState = INITIAL_APP_STATE;
let storeInitialized = false;
const listeners = new Set<() => void>();

function ensureStoreInitialized() {
  if (typeof window === "undefined" || storeInitialized) return;
  storeInitialized = true;
  const loaded = updateStreakIfNeeded(loadAppState());
  storeSnapshot = loaded;
  saveAppState(loaded);
}

function subscribeStore(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getClientSnapshot(): AppState {
  ensureStoreInitialized();
  return storeSnapshot;
}

function getServerSnapshot(): AppState {
  return INITIAL_APP_STATE;
}

function setStoreSnapshot(next: AppState) {
  storeSnapshot = next;
  saveAppState(next);
  listeners.forEach((l) => l());
}

const emptySubscribe = () => () => {};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(
    subscribeStore,
    getClientSnapshot,
    getServerSnapshot
  );
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!hydrated) return;
    const theme = state.profile?.theme ?? "light";
    const root = document.documentElement;
    if (theme === "system") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", theme);
    }
  }, [hydrated, state.profile?.theme]);

  const commit = useCallback((updater: (prev: AppState) => AppState) => {
    const next = updateStreakIfNeeded(updater(getClientSnapshot()));
    setStoreSnapshot(next);
  }, []);

  const createAccount = useCallback(
    (name: string, targetGoal: TargetGoal) => {
      const fresh = createProfileState(name, targetGoal, "light");
      setStoreSnapshot(fresh);
    },
    []
  );

  const setTheme = useCallback(
    (theme: ThemePreference) => {
      commit((prev) => {
        if (!prev.profile) return prev;
        return {
          ...prev,
          profile: { ...prev.profile, theme },
        };
      });
    },
    [commit]
  );

  const markKanaMastered = useCallback(
    (kanaId: string) => {
      commit((prev) => {
        if (prev.progress.kanaMasteredIds.includes(kanaId)) return prev;
        return {
          ...prev,
          progress: {
            ...prev.progress,
            kanaMasteredIds: [...prev.progress.kanaMasteredIds, kanaId],
          },
        };
      });
    },
    [commit]
  );

  const passLevel1Exam = useCallback(
    (score: number) => {
      commit((prev) => ({
        ...prev,
        progress: {
          ...prev.progress,
          level1Completed: true,
          level1BestScore: Math.max(prev.progress.level1BestScore, score),
        },
      }));
    },
    [commit]
  );

  const markReadingMastered = useCallback(
    (readingId: string) => {
      commit((prev) => {
        if (prev.progress.readingMasteredIds.includes(readingId)) return prev;
        return {
          ...prev,
          progress: {
            ...prev.progress,
            readingMasteredIds: [...prev.progress.readingMasteredIds, readingId],
          },
        };
      });
    },
    [commit]
  );

  const passLevel2Exam = useCallback(
    (score: number) => {
      commit((prev) => ({
        ...prev,
        progress: {
          ...prev.progress,
          level2Completed: true,
          level2BestScore: Math.max(prev.progress.level2BestScore, score),
        },
      }));
    },
    [commit]
  );

  const reviewCard = useCallback(
    (cardId: string, rating: SrsRating) => {
      commit((prev) => {
        const nextRecord = calculateNextSrs(prev.srs[cardId], cardId, rating);
        return {
          ...prev,
          srs: {
            ...prev.srs,
            [cardId]: nextRecord,
          },
        };
      });
    },
    [commit]
  );

  const markRecallPassed = useCallback(
    (cardId: string) => {
      commit((prev) => {
        if (prev.progress.recallPassedIds.includes(cardId)) return prev;
        return {
          ...prev,
          progress: {
            ...prev.progress,
            recallPassedIds: [...prev.progress.recallPassedIds, cardId],
          },
        };
      });
    },
    [commit]
  );

  const markStoryCompleted = useCallback(
    (storyId: string, score: number) => {
      commit((prev) => {
        const stories = prev.progress.storiesCompletedIds.includes(storyId)
          ? prev.progress.storiesCompletedIds
          : [...prev.progress.storiesCompletedIds, storyId];
        return {
          ...prev,
          progress: {
            ...prev.progress,
            storiesCompletedIds: stories,
            level3Completed: true,
            level3BestScore: Math.max(prev.progress.level3BestScore, score),
          },
        };
      });
    },
    [commit]
  );

  const markKanjiN5Mastered = useCallback(
    (kanjiId: string) => {
      commit((prev) => {
        if (prev.progress.kanjiN5MasteredIds.includes(kanjiId)) return prev;
        return {
          ...prev,
          progress: {
            ...prev.progress,
            kanjiN5MasteredIds: [...prev.progress.kanjiN5MasteredIds, kanjiId],
          },
        };
      });
    },
    [commit]
  );

  const markGrammarN5Completed = useCallback(
    (lessonId: string) => {
      commit((prev) => {
        if (prev.progress.grammarN5CompletedIds.includes(lessonId)) return prev;
        return {
          ...prev,
          progress: {
            ...prev.progress,
            grammarN5CompletedIds: [...prev.progress.grammarN5CompletedIds, lessonId],
          },
        };
      });
    },
    [commit]
  );

  const recordJlptN5Result = useCallback(
    (score: number, passed: boolean) => {
      commit((prev) => ({
        ...prev,
        progress: {
          ...prev.progress,
          jlptN5BestScore: Math.max(prev.progress.jlptN5BestScore, score),
          jlptN5Passed: prev.progress.jlptN5Passed || passed,
        },
      }));
    },
    [commit]
  );

  const markTierKanjiMastered = useCallback(
    (tier: "n4" | "n3", kanjiId: string) => {
      commit((prev) => {
        const key = tier === "n4" ? "tierN4" : "tierN3";
        const current = prev.progress[key];
        if (current.kanjiMasteredIds.includes(kanjiId)) return prev;
        return {
          ...prev,
          progress: {
            ...prev.progress,
            [key]: {
              ...current,
              kanjiMasteredIds: [...current.kanjiMasteredIds, kanjiId],
            },
          },
        };
      });
    },
    [commit]
  );

  const markTierGrammarCompleted = useCallback(
    (tier: "n4" | "n3", lessonId: string) => {
      commit((prev) => {
        const key = tier === "n4" ? "tierN4" : "tierN3";
        const current = prev.progress[key];
        if (current.grammarCompletedIds.includes(lessonId)) return prev;
        return {
          ...prev,
          progress: {
            ...prev.progress,
            [key]: {
              ...current,
              grammarCompletedIds: [...current.grammarCompletedIds, lessonId],
            },
          },
        };
      });
    },
    [commit]
  );

  const recordTierExamResult = useCallback(
    (tier: "n4" | "n3", score: number, passed: boolean) => {
      commit((prev) => {
        const key = tier === "n4" ? "tierN4" : "tierN3";
        const current = prev.progress[key];
        return {
          ...prev,
          progress: {
            ...prev.progress,
            [key]: {
              ...current,
              bestScore: Math.max(current.bestScore, score),
              passed: current.passed || passed,
            },
          },
        };
      });
    },
    [commit]
  );

  const saveCustomVocabCard = useCallback(
    (card: VocabCard) => {
      commit((prev) => {
        const exists = prev.customVocabCards.some(
          (c) => c.id === card.id || c.japanese === card.japanese
        );
        if (exists) return prev;
        return {
          ...prev,
          customVocabCards: [card, ...prev.customVocabCards],
        };
      });
    },
    [commit]
  );

  const removeCustomVocabCard = useCallback(
    (cardId: string) => {
      commit((prev) => ({
        ...prev,
        customVocabCards: prev.customVocabCards.filter((c) => c.id !== cardId),
        progress: {
          ...prev.progress,
          memorizedVocabIds: prev.progress.memorizedVocabIds.filter((id) => id !== cardId),
        },
      }));
    },
    [commit]
  );

  const toggleMemorizedVocab = useCallback(
    (cardId: string) => {
      commit((prev) => {
        const exists = prev.progress.memorizedVocabIds.includes(cardId);
        return {
          ...prev,
          progress: {
            ...prev.progress,
            memorizedVocabIds: exists
              ? prev.progress.memorizedVocabIds.filter((id) => id !== cardId)
              : [...prev.progress.memorizedVocabIds, cardId],
          },
        };
      });
    },
    [commit]
  );

  const addWatchHistory = useCallback(
    (item: WatchHistoryItem) => {
      commit((prev) => {
        const filtered = prev.watchHistory.filter((h) => h.videoId !== item.videoId);
        return {
          ...prev,
          watchHistory: [item, ...filtered].slice(0, 10),
        };
      });
    },
    [commit]
  );

  const resetProgress = useCallback(() => {
    clearAppState();
    storeSnapshot = INITIAL_APP_STATE;
    listeners.forEach((l) => l());
  }, []);

  return (
    <AppContext.Provider
      value={{
        state,
        hydrated,
        createAccount,
        setTheme,
        markKanaMastered,
        passLevel1Exam,
        markReadingMastered,
        passLevel2Exam,
        reviewCard,
        markRecallPassed,
        markStoryCompleted,
        markKanjiN5Mastered,
        markGrammarN5Completed,
        recordJlptN5Result,
        markTierKanjiMastered,
        markTierGrammarCompleted,
        recordTierExamResult,
        saveCustomVocabCard,
        removeCustomVocabCard,
        toggleMemorizedVocab,
        addWatchHistory,
        resetProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
