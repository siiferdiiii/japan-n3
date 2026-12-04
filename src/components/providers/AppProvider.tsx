"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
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
import {
  CloudUser,
  fetchCloudState,
  getSupabaseClient,
  isSupabaseConfigured,
  mergeAppStates,
  signInCloud,
  signOutCloud,
  signUpCloud,
  SyncStatus,
  upsertCloudState,
} from "@/lib/supabase";

interface AppContextValue {
  state: AppState;
  hydrated: boolean;
  cloudUser: CloudUser | null;
  syncStatus: SyncStatus;
  syncError: string | null;
  supabaseEnabled: boolean;
  createAccount: (name: string, targetGoal: TargetGoal) => void;
  signUpWithEmail: (
    email: string,
    password: string,
    name: string,
    targetGoal: TargetGoal,
  ) => Promise<{ ok: boolean; error?: string }>;
  signInWithEmail: (
    email: string,
    password: string,
  ) => Promise<{ ok: boolean; error?: string }>;
  signOutAccount: () => Promise<void>;
  syncNow: () => Promise<void>;
  setTheme: (theme: ThemePreference) => void;
  markKanaMastered: (kanaId: string) => void;
  markKanaSoundCompleted: (soundId: string) => void;
  passLevel1Exam: (score: number) => void;
  markReadingMastered: (readingId: string) => void;
  markCounterCompleted: (counterId: string) => void;
  passLevel2Exam: (score: number) => void;
  reviewCard: (cardId: string, rating: SrsRating, kind?: "vocab" | "grammar") => void;
  markRecallPassed: (cardId: string) => void;
  markStoryCompleted: (storyId: string, score: number) => void;
  markKanjiN5Mastered: (kanjiId: string) => void;
  markGrammarN5Completed: (lessonId: string) => void;
  markDokkaiCompleted: (passageId: string) => void;
  recordJlptN5Result: (score: number, passed: boolean) => void;
  markTierKanjiMastered: (tier: "n4" | "n3", kanjiId: string) => void;
  markTierGrammarCompleted: (tier: "n4" | "n3", lessonId: string) => void;
  recordTierExamResult: (tier: "n4" | "n3", score: number, passed: boolean) => void;
  recordMistakes: (questionIds: string[]) => void;
  resolveMistake: (questionId: string) => void;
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
  const supabaseEnabled = isSupabaseConfigured();
  const [cloudUser, setCloudUser] = useState<CloudUser | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("local");
  const [syncError, setSyncError] = useState<string | null>(null);
  const activeUserIdRef = useRef<string | null>(null);
  const syncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pushStateToCloud = useCallback(async (userId: string, snapshot: AppState) => {
    setSyncStatus("syncing");
    const res = await upsertCloudState(userId, snapshot);
    if (res.ok) {
      setSyncStatus("synced");
      setSyncError(null);
    } else {
      setSyncStatus("error");
      setSyncError(res.error ?? "Gagal menyinkronkan ke cloud.");
    }
  }, []);

  const scheduleCloudSync = useCallback(
    (snapshot: AppState) => {
      const userId = activeUserIdRef.current;
      if (!userId || !snapshot.profile) return;

      if (syncTimerRef.current) {
        clearTimeout(syncTimerRef.current);
      }
      setSyncStatus("syncing");
      syncTimerRef.current = setTimeout(() => {
        void pushStateToCloud(userId, snapshot);
      }, 650);
    },
    [pushStateToCloud]
  );

  useEffect(() => {
    if (!hydrated || !supabaseEnabled) return;
    const client = getSupabaseClient();
    if (!client) return;

    let cancelled = false;

    const hydrateFromSession = async (
      userId: string,
      email: string,
      metadata?: Record<string, unknown>
    ) => {
      if (cancelled) return;
      activeUserIdRef.current = userId;
      setCloudUser({ id: userId, email });
      setSyncStatus("syncing");

      const remote = await fetchCloudState(userId);
      if (cancelled) return;

      if (remote.error) {
        setSyncStatus("error");
        setSyncError(remote.error);
        return;
      }

      const local = getClientSnapshot();
      if (remote.state) {
        const next = updateStreakIfNeeded(
          local.profile ? mergeAppStates(local, remote.state) : remote.state
        );
        setStoreSnapshot(next);

        const streakOrDateChanged =
          Boolean(next.profile) &&
          (next.profile?.streak !== remote.state.profile?.streak ||
            next.profile?.lastActiveDate !== remote.state.profile?.lastActiveDate);

        if (streakOrDateChanged) {
          await pushStateToCloud(userId, next);
        } else {
          setSyncStatus("synced");
          setSyncError(null);
        }
      } else {
        const metaName =
          typeof metadata?.name === "string" && metadata.name.trim()
            ? metadata.name.trim()
            : email.split("@")[0] || "Pelajar";
        const metaGoal: TargetGoal =
          metadata?.target_goal === "n4" || metadata?.target_goal === "n3"
            ? metadata.target_goal
            : "n5";
        const fallback = local.profile
          ? local
          : createProfileState(metaName, metaGoal, "light");
        setStoreSnapshot(fallback);
        await pushStateToCloud(userId, fallback);
      }
    };

    void client.auth.getSession().then(({ data }) => {
      const user = data.session?.user;
      if (user && !cancelled) {
        void hydrateFromSession(
          user.id,
          user.email ?? "",
          user.user_metadata as Record<string, unknown> | undefined
        );
      }
    });

    const { data: authSub } = client.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT") {
        activeUserIdRef.current = null;
        setCloudUser(null);
        setSyncStatus("local");
        setSyncError(null);
      } else if (
        (event === "SIGNED_IN" || event === "TOKEN_REFRESHED") &&
        session?.user &&
        activeUserIdRef.current !== session.user.id
      ) {
        void hydrateFromSession(
          session.user.id,
          session.user.email ?? "",
          session.user.user_metadata as Record<string, unknown> | undefined
        );
      }
    });

    return () => {
      cancelled = true;
      if (syncTimerRef.current) {
        clearTimeout(syncTimerRef.current);
      }
      authSub.subscription.unsubscribe();
    };
  }, [hydrated, pushStateToCloud, supabaseEnabled]);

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

  const commit = useCallback(
    (updater: (prev: AppState) => AppState) => {
      const next = updateStreakIfNeeded(updater(getClientSnapshot()));
      setStoreSnapshot(next);
      scheduleCloudSync(next);
    },
    [scheduleCloudSync]
  );

  const createAccount = useCallback(
    (name: string, targetGoal: TargetGoal) => {
      const fresh = createProfileState(name, targetGoal, "light");
      setStoreSnapshot(fresh);
    },
    []
  );

  const signUpWithEmail = useCallback(
    async (
      email: string,
      password: string,
      name: string,
      targetGoal: TargetGoal
    ): Promise<{ ok: boolean; error?: string }> => {
      const res = await signUpCloud(email, password, name, targetGoal);
      if (!res.ok || !res.user) {
        return { ok: false, error: res.error };
      }

      const local = getClientSnapshot();
      const cleanName = name.trim() || email.split("@")[0] || "Pelajar";
      const nextState: AppState = local.profile
        ? {
            ...local,
            profile: {
              ...local.profile,
              name: cleanName,
              targetGoal,
            },
          }
        : createProfileState(cleanName, targetGoal, "light");

      activeUserIdRef.current = res.user.id;
      setCloudUser(res.user);
      setStoreSnapshot(nextState);
      await pushStateToCloud(res.user.id, nextState);
      return { ok: true };
    },
    [pushStateToCloud]
  );

  const signInWithEmail = useCallback(
    async (
      email: string,
      password: string
    ): Promise<{ ok: boolean; error?: string }> => {
      const res = await signInCloud(email, password);
      if (!res.ok || !res.user) {
        return { ok: false, error: res.error };
      }

      activeUserIdRef.current = res.user.id;
      setCloudUser(res.user);
      setSyncStatus("syncing");

      const remote = await fetchCloudState(res.user.id);
      if (remote.error) {
        setSyncStatus("error");
        setSyncError(remote.error);
        return { ok: false, error: remote.error };
      }

      const local = getClientSnapshot();
      if (remote.state) {
        const next = updateStreakIfNeeded(
          local.profile ? mergeAppStates(local, remote.state) : remote.state
        );
        setStoreSnapshot(next);
        if (local.profile) {
          await pushStateToCloud(res.user.id, next);
        } else {
          setSyncStatus("synced");
          setSyncError(null);
        }
      } else {
        const next = local.profile
          ? local
          : createProfileState(email.split("@")[0] || "Pelajar", "n5", "light");
        setStoreSnapshot(next);
        await pushStateToCloud(res.user.id, next);
      }

      return { ok: true };
    },
    [pushStateToCloud]
  );

  const signOutAccount = useCallback(async () => {
    const prevUserId = activeUserIdRef.current;
    if (syncTimerRef.current) {
      clearTimeout(syncTimerRef.current);
      syncTimerRef.current = null;
    }
    if (prevUserId) {
      const current = getClientSnapshot();
      if (current.profile) {
        await upsertCloudState(prevUserId, current);
      }
    }
    activeUserIdRef.current = null;
    await signOutCloud();
    clearAppState();
    storeSnapshot = INITIAL_APP_STATE;
    setCloudUser(null);
    setSyncStatus("local");
    setSyncError(null);
    listeners.forEach((l) => l());
  }, []);

  const syncNow = useCallback(async () => {
    const userId = activeUserIdRef.current;
    if (!userId) return;
    await pushStateToCloud(userId, getClientSnapshot());
  }, [pushStateToCloud]);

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

  const markKanaSoundCompleted = useCallback(
    (soundId: string) => {
      commit((prev) => {
        const list = prev.progress.kanaSoundsCompletedIds ?? [];
        if (list.includes(soundId)) return prev;
        return {
          ...prev,
          progress: {
            ...prev.progress,
            kanaSoundsCompletedIds: [...list, soundId],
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

  const markCounterCompleted = useCallback(
    (counterId: string) => {
      commit((prev) => {
        const list = prev.progress.countersCompletedIds ?? [];
        if (list.includes(counterId)) return prev;
        return {
          ...prev,
          progress: {
            ...prev.progress,
            countersCompletedIds: [...list, counterId],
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
    (cardId: string, rating: SrsRating, kind?: "vocab" | "grammar") => {
      commit((prev) => {
        const nextRecord = calculateNextSrs(prev.srs[cardId], cardId, rating, kind);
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
        const alreadyDone = prev.progress.grammarN5CompletedIds.includes(lessonId);
        const nextSrs = prev.srs[lessonId]
          ? prev.srs
          : {
              ...prev.srs,
              [lessonId]: calculateNextSrs(undefined, lessonId, "good", "grammar"),
            };
        if (alreadyDone && prev.srs[lessonId]) return prev;
        return {
          ...prev,
          srs: nextSrs,
          progress: {
            ...prev.progress,
            grammarN5CompletedIds: alreadyDone
              ? prev.progress.grammarN5CompletedIds
              : [...prev.progress.grammarN5CompletedIds, lessonId],
          },
        };
      });
    },
    [commit]
  );

  const markDokkaiCompleted = useCallback(
    (passageId: string) => {
      commit((prev) => {
        const list = prev.progress.dokkaiCompletedIds ?? [];
        if (list.includes(passageId)) return prev;
        return {
          ...prev,
          progress: {
            ...prev.progress,
            dokkaiCompletedIds: [...list, passageId],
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
        const alreadyDone = current.grammarCompletedIds.includes(lessonId);
        const nextSrs = prev.srs[lessonId]
          ? prev.srs
          : {
              ...prev.srs,
              [lessonId]: calculateNextSrs(undefined, lessonId, "good", "grammar"),
            };
        if (alreadyDone && prev.srs[lessonId]) return prev;
        return {
          ...prev,
          srs: nextSrs,
          progress: {
            ...prev.progress,
            [key]: {
              ...current,
              grammarCompletedIds: alreadyDone
                ? current.grammarCompletedIds
                : [...current.grammarCompletedIds, lessonId],
            },
          },
        };
      });
    },
    [commit]
  );

  const recordMistakes = useCallback(
    (questionIds: string[]) => {
      if (questionIds.length === 0) return;
      commit((prev) => {
        const existing = prev.progress.mistakeQuestionIds ?? [];
        const merged = Array.from(new Set([...existing, ...questionIds]));
        if (merged.length === existing.length) return prev;
        return {
          ...prev,
          progress: {
            ...prev.progress,
            mistakeQuestionIds: merged,
          },
        };
      });
    },
    [commit]
  );

  const resolveMistake = useCallback(
    (questionId: string) => {
      commit((prev) => {
        const existing = prev.progress.mistakeQuestionIds ?? [];
        if (!existing.includes(questionId)) return prev;
        return {
          ...prev,
          progress: {
            ...prev.progress,
            mistakeQuestionIds: existing.filter((id) => id !== questionId),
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
    const current = getClientSnapshot();
    clearAppState();
    if (activeUserIdRef.current && current.profile) {
      const fresh = createProfileState(
        current.profile.name,
        current.profile.targetGoal,
        current.profile.theme
      );
      setStoreSnapshot(fresh);
      void pushStateToCloud(activeUserIdRef.current, fresh);
      return;
    }
    storeSnapshot = INITIAL_APP_STATE;
    listeners.forEach((l) => l());
  }, [pushStateToCloud]);

  return (
    <AppContext.Provider
      value={{
        state,
        hydrated,
        cloudUser,
        syncStatus,
        syncError,
        supabaseEnabled,
        createAccount,
        signUpWithEmail,
        signInWithEmail,
        signOutAccount,
        syncNow,
        setTheme,
        markKanaMastered,
        markKanaSoundCompleted,
        passLevel1Exam,
        markReadingMastered,
        markCounterCompleted,
        passLevel2Exam,
        reviewCard,
        markRecallPassed,
        markStoryCompleted,
        markKanjiN5Mastered,
        markGrammarN5Completed,
        markDokkaiCompleted,
        recordJlptN5Result,
        markTierKanjiMastered,
        markTierGrammarCompleted,
        recordTierExamResult,
        recordMistakes,
        resolveMistake,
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
