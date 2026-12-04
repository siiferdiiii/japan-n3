"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { ExploreShell, MobileFrame } from "@/components/layout/MobileShell";

export default function ExamsPage() {
  const { state, hydrated } = useApp();

  if (!hydrated) {
    return (
      <MobileFrame>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[14px] text-[var(--text-muted)]">Memuat Ujian...</p>
        </div>
      </MobileFrame>
    );
  }

  const { progress } = state;

  return (
    <ExploreShell
      title="Pusat Ujian"
      subtitle="Gerbang naik level & Simulasi JLPT"
    >
      <section className="space-y-3">
        <h2 className="text-[14px] font-semibold text-[var(--text-muted)]">
          Tugas & Latihan Soal Mandiri
        </h2>

        <ExamCard
          title="Bank Tugas Latihan (Dasar → N3)"
          subtitle="10 paket tugas interaktif (80 soal) + Review Soal Salah (Mistake Bank)."
          href="/practice"
          unlocked={true}
          passed={false}
          bestScore={0}
        />

        {(progress.mistakeQuestionIds?.length ?? 0) > 0 ? (
          <ExamCard
            title={`Mistake Bank (${progress.mistakeQuestionIds.length} Soal Salah)`}
            subtitle="Ulangi khusus soal yang sempat keliru dari latihan maupun simulasi JLPT."
            href="/practice"
            unlocked={true}
            passed={false}
            bestScore={0}
          />
        ) : null}
      </section>

      <section className="mt-6 space-y-3">
        <h2 className="text-[14px] font-semibold text-[var(--text-muted)]">
          Ujian Gerbang Level (MVP)
        </h2>

        <ExamCard
          title="Ujian Tulis Canvas — Level 1"
          subtitle="Tes menulis Hiragana & Katakana tanpa panduan goresan."
          href="/level-1"
          unlocked={true}
          passed={progress.level1Completed}
          bestScore={progress.level1BestScore}
        />

        <ExamCard
          title="Ujian Membaca & Listening — Level 2"
          subtitle="Tes membaca cepat tanpa romaji dan pengenalan audio."
          href="/level-2"
          unlocked={true}
          passed={progress.level2Completed}
          bestScore={progress.level2BestScore}
        />

        <ExamCard
          title="Ujian Setoran & Sambung Cerita — Level 3"
          subtitle="Setoran hafalan aktif dan memilih kata penyambung cerita animasi."
          href="/level-3"
          unlocked={true}
          passed={progress.level3Completed}
          bestScore={progress.level3BestScore}
        />
      </section>

      <section className="mt-6 space-y-3">
        <h2 className="text-[14px] font-semibold text-[var(--text-muted)]">
          Simulasi JLPT Resmi
        </h2>

        <ExamCard
          title="Simulasi JLPT N5"
          subtitle="Mojigoi (5m) · Bunpou & Dokkai (7m) · Choukai 1x audio (5m)"
          href="/n5/exam"
          unlocked={true}
          passed={progress.jlptN5Passed}
          bestScore={progress.jlptN5BestScore}
        />

        <ExamCard
          title="Simulasi JLPT N4"
          subtitle="48 Soal (Mode Acak 24 / Penuh 48) · Mojigoi, Bunpou & Dokkai, Choukai"
          href="/n4/exam"
          unlocked={true}
          passed={progress.tierN4.passed}
          bestScore={progress.tierN4.bestScore}
        />

        <ExamCard
          title="Simulasi JLPT N3"
          subtitle="48 Soal (Mode Acak 24 / Penuh 48) · Mojigoi, Bunpou & Dokkai, Choukai"
          href="/n3/exam"
          unlocked={true}
          passed={progress.tierN3.passed}
          bestScore={progress.tierN3.bestScore}
        />
      </section>
    </ExploreShell>
  );
}

function ExamCard({
  title,
  subtitle,
  href,
  unlocked,
  passed,
  bestScore,
}: {
  title: string;
  subtitle: string;
  href: string;
  unlocked: boolean;
  passed: boolean;
  bestScore: number;
}) {
  const inner = (
    <div
      className={`p-4 rounded-[16px] border flex items-center justify-between gap-3 transition-colors ${
        unlocked
          ? "bg-[var(--bg-elevated)] border-[var(--border-subtle)] hover:border-[var(--accent)]"
          : "bg-[var(--bg-surface)] border-[var(--border-subtle)] opacity-75"
      }`}
    >
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[15px] font-bold text-[var(--text-primary)]">
            {title}
          </span>
          {passed ? <CheckCircle2 className="w-4 h-4 text-[var(--success)]" /> : null}
        </div>
        <p className="text-[13px] text-[var(--text-muted)] mt-1">{subtitle}</p>
        {passed ? (
          <p className="text-[12px] font-semibold text-[var(--success)] mt-1">
            Lulus · Skor terbaik {bestScore}%
          </p>
        ) : null}
      </div>

      {unlocked ? (
        <ArrowRight className="w-4 h-4 text-[var(--accent)] shrink-0" />
      ) : (
        <Lock className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
      )}
    </div>
  );

  if (!unlocked) return inner;
  return (
    <Link href={href} className="block">
      {inner}
    </Link>
  );
}
