"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, BookText, CheckCircle2, GraduationCap, PenTool } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { MobileFrame } from "@/components/layout/MobileShell";
import { KANJI_N5_DATA } from "@/data/kanji-n5";
import { GRAMMAR_N5_DATA } from "@/data/grammar-n5";
import { DOKKAI_N5_PASSAGES } from "@/data/n5/dokkai-n5";

export default function TierN5Page() {
  const { state, hydrated } = useApp();

  if (!hydrated) {
    return (
      <MobileFrame>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[14px] text-[var(--text-muted)]">Memuat Tier N5...</p>
        </div>
      </MobileFrame>
    );
  }

  const { progress } = state;

  return (
    <MobileFrame>
      <header className="px-5 pt-5 pb-3 flex items-center gap-3 border-b border-[var(--border-subtle)]">
        <Link
          href="/"
          className="w-10 h-10 -ml-2 rounded-[12px] flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--bg-surface)]"
          aria-label="Kembali ke beranda"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-[18px] font-bold text-[var(--text-primary)]">
            Tier JLPT N5 — Fondasi
          </h1>
          <p className="text-[13px] text-[var(--text-muted)]">
            Kanji Radikal, Tata Bahasa & Simulasi Ujian
          </p>
        </div>
      </header>

      <main className="flex-1 px-5 py-5 space-y-4">
        <Link href="/n5/kanji" className="block">
          <div className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                <PenTool className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[15px] font-bold text-[var(--text-primary)]">
                  1. Modul Kanji N5 (Mode LEGO + Canvas)
                </div>
                <p className="text-[13px] text-[var(--text-muted)] mt-1 leading-relaxed">
                  Pecah radikal, rakit blok LEGO, kosakata majemuk &amp; goresan KanjiVG (
                  {progress.kanjiN5MasteredIds.length}/{KANJI_N5_DATA.length} Kanji).
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[var(--accent)] shrink-0" />
          </div>
        </Link>

        <Link href="/n5/grammar" className="block">
          <div className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                <BookText className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[15px] font-bold text-[var(--text-primary)]">
                  2. Tata Bahasa (Bunpou N5)
                </div>
                <p className="text-[13px] text-[var(--text-muted)] mt-1 leading-relaxed">
                  Partikel inti, konjugasi, Lab Konjugasi, &amp; Susun Kalimat ★ (
                  {progress.grammarN5CompletedIds.length}/{GRAMMAR_N5_DATA.length} pola).
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[var(--accent)] shrink-0" />
          </div>
        </Link>

        <Link href="/n5/dokkai" className="block">
          <div className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[15px] font-bold text-[var(--text-primary)]">
                  3. Bacaan Dokkai N5 (Tap-to-Peek)
                </div>
                <p className="text-[13px] text-[var(--text-muted)] mt-1 leading-relaxed">
                  Baca teks pendek bertingkat, ketuk kata untuk arti instan &amp; simpan ke SRS (
                  {(progress.dokkaiCompletedIds ?? []).filter((id) => id.startsWith("dok-n5-")).length}/
                  {DOKKAI_N5_PASSAGES.length} bacaan).
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[var(--accent)] shrink-0" />
          </div>
        </Link>

        <Link href="/n5/exam" className="block">
          <div className="p-4 rounded-[16px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0 ${
                  progress.jlptN5Passed
                    ? "bg-[var(--success-bg)] text-[var(--success)]"
                    : "bg-[var(--bg-elevated)] text-[var(--accent)]"
                }`}
              >
                {progress.jlptN5Passed ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <GraduationCap className="w-5 h-5" />
                )}
              </div>
              <div>
                <div className="text-[15px] font-bold text-[var(--text-primary)]">
                  4. Simulasi Ujian JLPT N5
                </div>
                <p className="text-[13px] text-[var(--text-muted)] mt-1 leading-relaxed">
                  Ujian bertimer 3 sesi: Mojigoi, Bunpou & Dokkai, serta Choukai dengan
                  evaluasi kelemahan.
                </p>
                {progress.jlptN5BestScore > 0 ? (
                  <p className="text-[12px] font-semibold text-[var(--success)] mt-1">
                    Skor terbaik: {progress.jlptN5BestScore}%{" "}
                    {progress.jlptN5Passed ? "(Lulus)" : "(Perlu latihan lagi)"}
                  </p>
                ) : null}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[var(--accent)] shrink-0" />
          </div>
        </Link>
      </main>
    </MobileFrame>
  );
}
