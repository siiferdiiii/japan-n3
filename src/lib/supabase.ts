import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { DEFAULT_PROGRESS, INITIAL_APP_STATE, updateStreakIfNeeded } from "@/lib/storage";
import type {
  AppState,
  SrsRecord,
  TargetGoal,
  ThemePreference,
  VocabCard,
  WatchHistoryItem,
} from "@/types/learning";

export interface CloudUser {
  id: string;
  email: string;
}

export type SyncStatus = "local" | "syncing" | "synced" | "error";

export interface AuthActionResult {
  ok: boolean;
  user?: CloudUser;
  error?: string;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? "";

let cachedClient: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl && supabaseAnonKey);
}

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!cachedClient) {
    cachedClient = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    });
  }
  return cachedClient;
}

function translateAuthError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("invalid login credentials")) {
    return "Email atau kata sandi salah.";
  }
  if (lower.includes("user already registered")) {
    return "Email ini sudah terdaftar. Silakan pindah ke tab Masuk.";
  }
  if (lower.includes("password should be at least")) {
    return "Kata sandi minimal 6 karakter.";
  }
  if (lower.includes("unable to validate email address") || lower.includes("invalid format")) {
    return "Format alamat email tidak valid.";
  }
  if (lower.includes("email not confirmed")) {
    return "Akun ini membutuhkan aktivasi karena 'Confirm email' di Supabase masih aktif. Matikan opsi Confirm email di Dashboard Supabase atau daftar dengan email lain setelah dimatikan.";
  }
  if (lower.includes("email rate limit exceeded") || lower.includes("rate limit")) {
    return "Terlalu banyak percobaan dalam waktu singkat. Coba lagi sebentar.";
  }
  return message;
}

export async function signUpCloud(
  email: string,
  password: string,
  name: string,
  targetGoal: TargetGoal,
): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return {
      ok: false,
      error: "Supabase belum dikonfigurasi (.env.local belum diisi NEXT_PUBLIC_SUPABASE_URL & NEXT_PUBLIC_SUPABASE_ANON_KEY).",
    };
  }

  const cleanEmail = email.trim();
  const cleanName = name.trim() || cleanEmail.split("@")[0] || "Pelajar";

  const { data, error } = await client.auth.signUp({
    email: cleanEmail,
    password,
    options: {
      data: {
        name: cleanName,
        target_goal: targetGoal,
      },
    },
  });

  if (error) {
    return { ok: false, error: translateAuthError(error.message) };
  }

  if (!data.session || !data.user) {
    return {
      ok: false,
      error:
        "Supabase masih mengaktifkan verifikasi email (Confirm email). Matikan dulu di Supabase Dashboard -> Authentication -> Sign In / Providers -> Email -> matikan Confirm email, lalu coba daftar lagi.",
    };
  }

  return {
    ok: true,
    user: {
      id: data.user.id,
      email: data.user.email ?? cleanEmail,
    },
  };
}

export async function signInCloud(
  email: string,
  password: string,
): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return {
      ok: false,
      error: "Supabase belum dikonfigurasi (.env.local belum diisi NEXT_PUBLIC_SUPABASE_URL & NEXT_PUBLIC_SUPABASE_ANON_KEY).",
    };
  }

  const cleanEmail = email.trim();
  const { data, error } = await client.auth.signInWithPassword({
    email: cleanEmail,
    password,
  });

  if (error) {
    return { ok: false, error: translateAuthError(error.message) };
  }

  if (!data.user) {
    return { ok: false, error: "Gagal mengambil data pengguna dari Supabase." };
  }

  return {
    ok: true,
    user: {
      id: data.user.id,
      email: data.user.email ?? cleanEmail,
    },
  };
}

export async function signOutCloud(): Promise<void> {
  const client = getSupabaseClient();
  if (!client) return;
  await client.auth.signOut();
}

interface ProfileRow {
  id: string;
  name: string;
  target_goal: TargetGoal;
  theme: ThemePreference;
  streak: number;
  last_active_date: string;
  created_at: string;
}

interface LearningStateRow {
  user_id: string;
  progress: Partial<AppState["progress"]> | null;
  srs: Record<string, SrsRecord> | null;
  custom_vocab_cards: VocabCard[] | null;
  watch_history: WatchHistoryItem[] | null;
}

export async function fetchCloudState(userId: string): Promise<{
  state: AppState | null;
  error?: string;
}> {
  const client = getSupabaseClient();
  if (!client) return { state: null, error: "Supabase belum dikonfigurasi." };

  const [profileRes, stateRes] = await Promise.all([
    client.from("profiles").select("*").eq("id", userId).maybeSingle<ProfileRow>(),
    client
      .from("learning_state")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle<LearningStateRow>(),
  ]);

  if (profileRes.error) {
    return { state: null, error: profileRes.error.message };
  }
  if (stateRes.error) {
    return { state: null, error: stateRes.error.message };
  }

  if (!profileRes.data) {
    return { state: null };
  }

  const p = profileRes.data;
  const s = stateRes.data;

  const state: AppState = {
    profile: {
      name: p.name,
      targetGoal: p.target_goal,
      theme: p.theme,
      streak: p.streak,
      lastActiveDate: p.last_active_date,
      createdAt: p.created_at,
    },
    progress: {
      ...DEFAULT_PROGRESS,
      ...(s?.progress ?? {}),
      tierN4: {
        ...DEFAULT_PROGRESS.tierN4,
        ...(s?.progress?.tierN4 ?? {}),
      },
      tierN3: {
        ...DEFAULT_PROGRESS.tierN3,
        ...(s?.progress?.tierN3 ?? {}),
      },
    },
    srs: s?.srs ?? INITIAL_APP_STATE.srs,
    customVocabCards: Array.isArray(s?.custom_vocab_cards) ? s.custom_vocab_cards : [],
    watchHistory: Array.isArray(s?.watch_history) ? s.watch_history : [],
  };

  return { state };
}

export async function upsertCloudState(
  userId: string,
  state: AppState,
): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseClient();
  if (!client) return { ok: false, error: "Supabase belum dikonfigurasi." };
  if (!state.profile) return { ok: true };

  const [profileRes, stateRes] = await Promise.all([
    client.from("profiles").upsert(
      {
        id: userId,
        name: state.profile.name,
        target_goal: state.profile.targetGoal,
        theme: state.profile.theme,
        streak: state.profile.streak,
        last_active_date: state.profile.lastActiveDate,
        created_at: state.profile.createdAt,
      },
      { onConflict: "id" },
    ),
    client.from("learning_state").upsert(
      {
        user_id: userId,
        progress: state.progress,
        srs: state.srs,
        custom_vocab_cards: state.customVocabCards,
        watch_history: state.watchHistory,
      },
      { onConflict: "user_id" },
    ),
  ]);

  if (profileRes.error) {
    return { ok: false, error: profileRes.error.message };
  }
  if (stateRes.error) {
    return { ok: false, error: stateRes.error.message };
  }

  return { ok: true };
}

function uniqueStrings(a: string[], b: string[]): string[] {
  return Array.from(new Set([...a, ...b]));
}

export function mergeAppStates(localState: AppState, cloudState: AppState): AppState {
  // Advance/reset both local and cloud streaks to today before merging so
  // an older cloud lastActiveDate never re-triggers an increment on refresh.
  const normalizedLocal = updateStreakIfNeeded(localState);
  const normalizedCloud = updateStreakIfNeeded(cloudState);
  const localProfile = normalizedLocal.profile;
  const cloudProfile = normalizedCloud.profile;
  const baseProfile = cloudProfile ?? localProfile;

  const latestDate =
    localProfile && cloudProfile
      ? localProfile.lastActiveDate >= cloudProfile.lastActiveDate
        ? localProfile.lastActiveDate
        : cloudProfile.lastActiveDate
      : (baseProfile?.lastActiveDate ?? "");

  const profile = baseProfile
    ? {
        ...baseProfile,
        streak: Math.max(
          localProfile?.streak ?? 1,
          cloudProfile?.streak ?? 1,
        ),
        lastActiveDate: latestDate,
      }
    : null;

  const lp = localState.progress;
  const cp = cloudState.progress;

  const mergedSrs: Record<string, SrsRecord> = { ...localState.srs };
  for (const [id, rec] of Object.entries(cloudState.srs)) {
    const existing = mergedSrs[id];
    if (
      !existing ||
      rec.lastReviewedAt > existing.lastReviewedAt ||
      rec.repetitions > existing.repetitions
    ) {
      mergedSrs[id] = rec;
    }
  }

  const customMap = new Map<string, VocabCard>();
  for (const card of localState.customVocabCards) customMap.set(card.id, card);
  for (const card of cloudState.customVocabCards) customMap.set(card.id, card);

  const watchMap = new Map<string, WatchHistoryItem>();
  for (const w of [...cloudState.watchHistory, ...localState.watchHistory]) {
    const prev = watchMap.get(w.videoId);
    if (!prev || w.watchedAt > prev.watchedAt) {
      watchMap.set(w.videoId, w);
    }
  }

  return {
    profile,
    progress: {
      level1Completed: lp.level1Completed || cp.level1Completed,
      level1BestScore: Math.max(lp.level1BestScore, cp.level1BestScore),
      kanaMasteredIds: uniqueStrings(lp.kanaMasteredIds, cp.kanaMasteredIds),
      kanaSoundsCompletedIds: uniqueStrings(
        lp.kanaSoundsCompletedIds ?? [],
        cp.kanaSoundsCompletedIds ?? []
      ),

      level2Completed: lp.level2Completed || cp.level2Completed,
      level2BestScore: Math.max(lp.level2BestScore, cp.level2BestScore),
      readingMasteredIds: uniqueStrings(lp.readingMasteredIds, cp.readingMasteredIds),
      countersCompletedIds: uniqueStrings(
        lp.countersCompletedIds ?? [],
        cp.countersCompletedIds ?? []
      ),

      level3Completed: lp.level3Completed || cp.level3Completed,
      level3BestScore: Math.max(lp.level3BestScore, cp.level3BestScore),
      storiesCompletedIds: uniqueStrings(lp.storiesCompletedIds, cp.storiesCompletedIds),
      recallPassedIds: uniqueStrings(lp.recallPassedIds, cp.recallPassedIds),

      kanjiN5MasteredIds: uniqueStrings(lp.kanjiN5MasteredIds, cp.kanjiN5MasteredIds),
      grammarN5CompletedIds: uniqueStrings(lp.grammarN5CompletedIds, cp.grammarN5CompletedIds),
      dokkaiCompletedIds: uniqueStrings(
        lp.dokkaiCompletedIds ?? [],
        cp.dokkaiCompletedIds ?? []
      ),
      jlptN5BestScore: Math.max(lp.jlptN5BestScore, cp.jlptN5BestScore),
      jlptN5Passed: lp.jlptN5Passed || cp.jlptN5Passed,

      tierN4: {
        kanjiMasteredIds: uniqueStrings(lp.tierN4.kanjiMasteredIds, cp.tierN4.kanjiMasteredIds),
        grammarCompletedIds: uniqueStrings(lp.tierN4.grammarCompletedIds, cp.tierN4.grammarCompletedIds),
        bestScore: Math.max(lp.tierN4.bestScore, cp.tierN4.bestScore),
        passed: lp.tierN4.passed || cp.tierN4.passed,
      },
      tierN3: {
        kanjiMasteredIds: uniqueStrings(lp.tierN3.kanjiMasteredIds, cp.tierN3.kanjiMasteredIds),
        grammarCompletedIds: uniqueStrings(lp.tierN3.grammarCompletedIds, cp.tierN3.grammarCompletedIds),
        bestScore: Math.max(lp.tierN3.bestScore, cp.tierN3.bestScore),
        passed: lp.tierN3.passed || cp.tierN3.passed,
      },

      memorizedVocabIds: uniqueStrings(lp.memorizedVocabIds, cp.memorizedVocabIds),
      mistakeQuestionIds: uniqueStrings(
        lp.mistakeQuestionIds ?? [],
        cp.mistakeQuestionIds ?? []
      ),
    },
    srs: mergedSrs,
    customVocabCards: Array.from(customMap.values()),
    watchHistory: Array.from(watchMap.values())
      .sort((a, b) => b.watchedAt.localeCompare(a.watchedAt))
      .slice(0, 10),
  };
}
