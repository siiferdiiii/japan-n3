"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Moon, RotateCcw, Sun, Monitor } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { ExploreShell, MobileFrame } from "@/components/layout/MobileShell";
import { ActionButton } from "@/components/ui/Primitives";
import { KANA_DATA } from "@/data/kana";
import { READING_ITEMS } from "@/data/reading";
import { VOCAB_CARDS } from "@/data/vocab";
import { ThemePreference } from "@/types/learning";

export default function ProfilePage() {
  const router = useRouter();
  const { state, hydrated, setTheme, resetProgress } = useApp();
  const [confirmReset, setConfirmReset] = useState(false);

  if (!hydrated) {
    return (
      <MobileFrame>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[14px] text-[var(--text-muted)]">Memuat Profil...</p>
        </div>
      </MobileFrame>
    );
  }

  const profile = state.profile;
  const { progress, srs } = state;
  const srsCount = Object.keys(srs).length;

  return (
    <ExploreShell
      title="Profil & Pengaturan"
      subtitle={profile ? `Target JLPT ${profile.targetGoal.toUpperCase()}` : "Belum masuk"}
    >
      {profile ? (
        <div className="space-y-6">
          <section className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
            <div className="text-[18px] font-bold text-[var(--text-primary)]">
              {profile.name}
            </div>
            <div className="text-[13px] text-[var(--text-muted)] mt-0.5">
              Streak aktif: {profile.streak} hari
            </div>

            <div className="grid grid-cols-3 gap-2.5 mt-4 pt-4 border-t border-[var(--border-subtle)] text-center">
              <div>
                <div className="text-[18px] font-bold text-[var(--text-primary)]">
                  {progress.kanaMasteredIds.length}/{KANA_DATA.length}
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">Kana</div>
              </div>
              <div>
                <div className="text-[18px] font-bold text-[var(--text-primary)]">
                  {progress.readingMasteredIds.length}/{READING_ITEMS.length}
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">Bacaan</div>
              </div>
              <div>
                <div className="text-[18px] font-bold text-[var(--text-primary)]">
                  {srsCount}/{VOCAB_CARDS.length}
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">Kosakata SRS</div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-[14px] font-semibold text-[var(--text-muted)] mb-3">
              Tema Tampilan
            </h2>
            <div className="grid grid-cols-3 gap-2.5">
              {(
                [
                  { id: "light", label: "Washi (Terang)", icon: Sun },
                  { id: "dark", label: "Sumi (Gelap)", icon: Moon },
                  { id: "system", label: "Sistem", icon: Monitor },
                ] as { id: ThemePreference; label: string; icon: typeof Sun }[]
              ).map((item) => {
                const Icon = item.icon;
                const active = profile.theme === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTheme(item.id)}
                    className={`min-h-[60px] p-2.5 rounded-[12px] border flex flex-col items-center justify-center gap-1.5 text-[12px] font-medium cursor-pointer transition-colors ${
                      active
                        ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                        : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="pt-2">
            {!confirmReset ? (
              <ActionButton
                variant="outline"
                onClick={() => setConfirmReset(true)}
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Progres Belajar</span>
              </ActionButton>
            ) : (
              <div className="p-4 rounded-[16px] bg-[var(--error-bg)] border border-[var(--error)]/40 space-y-3">
                <p className="text-[13px] font-medium text-[var(--error)]">
                  Semua progres Level 1–3 dan jadwal SRS akan dihapus dari perangkat ini.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <ActionButton
                    variant="secondary"
                    onClick={() => setConfirmReset(false)}
                  >
                    Batal
                  </ActionButton>
                  <ActionButton
                    variant="danger"
                    onClick={() => {
                      resetProgress();
                      router.push("/");
                    }}
                  >
                    Ya, Reset
                  </ActionButton>
                </div>
              </div>
            )}
          </section>
        </div>
      ) : (
        <ActionButton onClick={() => router.push("/")}>
          Buat Akun Terlebih Dahulu
        </ActionButton>
      )}
    </ExploreShell>
  );
}
