"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Flame, Lock } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { ExploreShell, MobileFrame } from "@/components/layout/MobileShell";
import { ActionButton } from "@/components/ui/Primitives";
import { CloudAuthCard } from "@/components/auth/CloudAuthCard";
import { KANA_DATA } from "@/data/kana";
import { READING_ITEMS } from "@/data/reading";
import { VOCAB_CARDS } from "@/data/vocab";

export default function HomePage() {
  const { state, hydrated } = useApp();

  if (!hydrated) {
    return (
      <MobileFrame>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[14px] text-[var(--text-muted)]">Memuat...</p>
        </div>
      </MobileFrame>
    );
  }

  if (!state.profile) {
    return (
      <MobileFrame>
        <div className="flex-1 px-5 py-8 flex flex-col justify-between gap-6">
          <div>
            <div className="w-12 h-12 rounded-[14px] bg-[var(--accent)] text-white flex items-center justify-center font-jp text-[24px] font-bold mb-5">
              あ
            </div>
            <h1 className="text-[25px] font-bold tracking-tight text-[var(--text-primary)] leading-snug">
              Belajar Bahasa Jepang dari Nol sampai N3
            </h1>
            <p className="text-[14px] text-[var(--text-muted)] mt-2.5 leading-relaxed">
              Daftar atau masuk dengan email & kata sandi untuk sinkronisasi progres otomatis, atau coba langsung lewat Mode Tamu.
            </p>
          </div>

          <CloudAuthCard mode="onboarding" />
        </div>
      </MobileFrame>
    );
  }

  const { profile, progress } = state;
  // Unlocked for early-stage testing so all levels can be inspected freely
  const level2Unlocked = true;
  const level3Unlocked = true;

  const currentStageLabel = !progress.level1Completed
    ? "Level 1 — Gerbang Kana"
    : !progress.level2Completed
    ? "Level 2 — Lancar Membaca"
    : !progress.level3Completed
    ? "Level 3 — Kosakata & Cerita"
    : "Siap Menuju Tier JLPT N5";

  const currentStageHref = !progress.level1Completed
    ? "/level-1"
    : !progress.level2Completed
    ? "/level-2"
    : "/level-3";

  return (
    <ExploreShell
      title={`Halo, ${profile.name}`}
      subtitle={`Target: JLPT ${profile.targetGoal.toUpperCase()}`}
      rightSlot={
        <div className="h-9 px-3 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--text-primary)]">
          <Flame className="w-4 h-4 text-[var(--warning)]" />
          <span>{profile.streak}h</span>
        </div>
      }
    >
      {/* Single clean Hero Progress Summary */}
      <section className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
        <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
          Misi Aktif Sekarang
        </div>
        <div className="text-[18px] font-bold text-[var(--text-primary)] mt-1">
          {currentStageLabel}
        </div>
        <p className="text-[13px] text-[var(--text-muted)] mt-1">
          Selesaikan latihan dan ujian gerbang untuk membuka level berikutnya.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <Link href={currentStageHref}>
            <ActionButton>
              <span>Lanjutkan Belajar</span>
              <ArrowRight className="w-4 h-4" />
            </ActionButton>
          </Link>
          <div className="grid grid-cols-2 gap-2">
            <Link href="/watch">
              <ActionButton variant="secondary" className="text-[13px] min-h-[42px] px-3">
                Video Shadowing
              </ActionButton>
            </Link>
            <Link href="/exams">
              <ActionButton variant="secondary" className="text-[13px] min-h-[42px] px-3">
                Pusat Ujian
              </ActionButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Vertical Level Map */}
      <section className="mt-6">
        <h2 className="text-[14px] font-semibold text-[var(--text-muted)] mb-3">
          Peta Perjalanan (0 → N3)
        </h2>

        <div className="space-y-3">
          <LevelNode
            levelNumber="1"
            title="Hiragana & Katakana"
            description={`Misi huruf dasar (${progress.kanaMasteredIds.length}/${KANA_DATA.length} huruf) + Ujian Tulis Canvas`}
            href="/level-1"
            unlocked={true}
            completed={progress.level1Completed}
            scoreLabel={
              progress.level1Completed ? `Nilai terbaik: ${progress.level1BestScore}%` : undefined
            }
          />

          <LevelNode
            levelNumber="2"
            title="Lancar Membaca & Audio"
            description={`Latihan baca & TTS (${progress.readingMasteredIds.length}/${READING_ITEMS.length} materi) + Ujian Baca`}
            href="/level-2"
            unlocked={level2Unlocked}
            completed={progress.level2Completed}
            lockedHint="Lulus Ujian Tulis Level 1 untuk membuka"
            scoreLabel={
              progress.level2Completed ? `Nilai terbaik: ${progress.level2BestScore}%` : undefined
            }
          />

          <LevelNode
            levelNumber="3"
            title="Kosakata, Cerita & Setoran"
            description={`Flashcard SRS (${VOCAB_CARDS.length} kata), cerita animasi, setoran hafalan & ujian sambung cerita`}
            href="/level-3"
            unlocked={level3Unlocked}
            completed={progress.level3Completed}
            lockedHint="Lulus Ujian Membaca Level 2 untuk membuka"
            scoreLabel={
              progress.level3Completed ? `Skor cerita: ${progress.level3BestScore}%` : undefined
            }
          />

          {/* Tier N5, N4, N3 */}
          <LevelNode
            levelNumber="N5"
            title="Tier JLPT N5 — Kanji, Bunpou & Simulasi"
            description={`Kanji N5 (${progress.kanjiN5MasteredIds.length} karakter), Bunpou (${progress.grammarN5CompletedIds.length} pola) & Simulasi Ujian 3 Sesi`}
            href="/n5"
            unlocked={true}
            completed={progress.jlptN5Passed}
            scoreLabel={
              progress.jlptN5BestScore > 0
                ? `Simulasi N5 terbaik: ${progress.jlptN5BestScore}%`
                : undefined
            }
          />

          <LevelNode
            levelNumber="N4"
            title="Tier JLPT N4 — Menengah Awal"
            description={`Kanji N4 (${progress.tierN4.kanjiMasteredIds.length} karakter), Bunpou (${progress.tierN4.grammarCompletedIds.length} pola) & Simulasi N4`}
            href="/n4"
            unlocked={true}
            completed={progress.tierN4.passed}
            scoreLabel={
              progress.tierN4.bestScore > 0
                ? `Simulasi N4 terbaik: ${progress.tierN4.bestScore}%`
                : undefined
            }
          />

          <LevelNode
            levelNumber="N3"
            title="Tier JLPT N3 — Menengah (Target Akhir)"
            description={`Kanji N3 (${progress.tierN3.kanjiMasteredIds.length} karakter), Bunpou (${progress.tierN3.grammarCompletedIds.length} pola) & Simulasi N3`}
            href="/n3"
            unlocked={true}
            completed={progress.tierN3.passed}
            scoreLabel={
              progress.tierN3.bestScore > 0
                ? `Simulasi N3 terbaik: ${progress.tierN3.bestScore}%`
                : undefined
            }
          />
        </div>
      </section>
    </ExploreShell>
  );
}

function LevelNode({
  levelNumber,
  title,
  description,
  href,
  unlocked,
  completed,
  lockedHint,
  scoreLabel,
}: {
  levelNumber: string;
  title: string;
  description: string;
  href: string;
  unlocked: boolean;
  completed: boolean;
  lockedHint?: string;
  scoreLabel?: string;
}) {
  const content = (
    <div
      className={`p-4 rounded-[16px] border transition-colors ${
        unlocked
          ? "bg-[var(--bg-elevated)] border-[var(--border-subtle)] hover:border-[var(--accent)]"
          : "bg-[var(--bg-surface)] border-[var(--border-subtle)] opacity-75"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div
            className={`w-9 h-9 rounded-[10px] shrink-0 flex items-center justify-center text-[14px] font-bold ${
              completed
                ? "bg-[var(--success-bg)] text-[var(--success)]"
                : unlocked
                ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                : "bg-[var(--bg-canvas)] text-[var(--text-muted)]"
            }`}
          >
            {completed ? <CheckCircle2 className="w-5 h-5" /> : levelNumber}
          </div>

          <div>
            <h3 className="text-[15px] font-bold text-[var(--text-primary)]">{title}</h3>
            <p className="text-[13px] text-[var(--text-muted)] mt-1 leading-relaxed">
              {unlocked ? description : lockedHint}
            </p>
            {scoreLabel ? (
              <p className="text-[12px] font-semibold text-[var(--success)] mt-1.5">
                {scoreLabel}
              </p>
            ) : null}
          </div>
        </div>

        <div className="pt-1 text-[var(--text-muted)]">
          {unlocked ? (
            <ArrowRight className="w-4 h-4 text-[var(--accent)]" />
          ) : (
            <Lock className="w-4 h-4" />
          )}
        </div>
      </div>
    </div>
  );

  if (!unlocked) return content;
  return (
    <Link href={href} className="block">
      {content}
    </Link>
  );
}
