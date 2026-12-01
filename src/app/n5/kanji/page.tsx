"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Volume2 } from "lucide-react";
import { KANJI_N5_DATA } from "@/data/kanji-n5";
import { useApp } from "@/components/providers/AppProvider";
import { FocusShell, MobileFrame } from "@/components/layout/MobileShell";
import { KanaCanvas } from "@/components/canvas/KanaCanvas";
import { ActionButton } from "@/components/ui/Primitives";
import { StrokePoint } from "@/types/learning";
import { StrokeValidationResult, validateKanaStrokes } from "@/lib/stroke-validator";
import { speakText } from "@/lib/audio";

export default function KanjiN5Page() {
  const { state, hydrated, markKanjiN5Mastered } = useApp();
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"study" | "write">("study");
  const [strokes, setStrokes] = useState<StrokePoint[][]>([]);
  const [resetSignal, setResetSignal] = useState(0);
  const [checkResult, setCheckResult] = useState<StrokeValidationResult | null>(null);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof KANJI_N5_DATA>();
    for (const k of KANJI_N5_DATA) {
      const list = map.get(k.group) ?? [];
      list.push(k);
      map.set(k.group, list);
    }
    return Array.from(map.entries());
  }, []);

  const activeItems = useMemo(() => {
    if (!selectedGroup) return [];
    if (selectedGroup === "ALL") return KANJI_N5_DATA;
    return KANJI_N5_DATA.filter((k) => k.group === selectedGroup);
  }, [selectedGroup]);

  if (!hydrated) {
    return (
      <MobileFrame>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[14px] text-[var(--text-muted)]">Memuat Kanji N5...</p>
        </div>
      </MobileFrame>
    );
  }

  const startSession = (group: string) => {
    setSelectedGroup(group);
    setIndex(0);
    setPhase("study");
    setStrokes([]);
    setCheckResult(null);
    setResetSignal((s) => s + 1);
  };

  if (!selectedGroup) {
    const mastered = new Set(state.progress.kanjiN5MasteredIds);
    return (
      <MobileFrame>
        <header className="px-5 pt-5 pb-3 flex items-center gap-3 border-b border-[var(--border-subtle)]">
          <Link
            href="/n5"
            className="w-10 h-10 -ml-2 rounded-[12px] flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--bg-surface)]"
            aria-label="Kembali ke Tier N5"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-[18px] font-bold text-[var(--text-primary)]">
              Kanji N5 — Radikal & Canvas
            </h1>
            <p className="text-[13px] text-[var(--text-muted)]">
              {mastered.size}/{KANJI_N5_DATA.length} Kanji dipelajari
            </p>
          </div>
        </header>

        <main className="flex-1 px-5 py-5 space-y-5">
          <ActionButton onClick={() => startSession("ALL")}>
            Latih Semua Kanji ({KANJI_N5_DATA.length} Karakter)
          </ActionButton>

          <section className="space-y-3">
            <h2 className="text-[14px] font-semibold text-[var(--text-muted)]">
              Pilih Tema Kanji
            </h2>
            {grouped.map(([groupName, items]) => {
              const done = items.filter((i) => mastered.has(i.id)).length;
              return (
                <button
                  key={groupName}
                  type="button"
                  onClick={() => startSession(groupName)}
                  className="w-full p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-left flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="text-[15px] font-bold text-[var(--text-primary)]">
                      {groupName}
                    </div>
                    <div className="font-jp text-[18px] text-[var(--text-muted)] mt-1 tracking-widest">
                      {items.map((i) => i.char).join(" ")}
                    </div>
                  </div>
                  <div className="text-[13px] font-semibold text-[var(--accent)]">
                    {done === items.length ? (
                      <CheckCircle2 className="w-5 h-5 text-[var(--success)]" />
                    ) : (
                      `${done}/${items.length}`
                    )}
                  </div>
                </button>
              );
            })}
          </section>
        </main>
      </MobileFrame>
    );
  }

  const kanji = activeItems[index];

  const handleCheckStroke = () => {
    const res = validateKanaStrokes(strokes, kanji.strokes, false);
    setCheckResult(res);
    if (res.passed) {
      markKanjiN5Mastered(kanji.id);
      speakText(kanji.examples[0]?.reading ?? kanji.char, { lang: "ja-JP", rate: 0.95 });
    }
  };

  const handleNext = () => {
    if (index + 1 < activeItems.length) {
      setIndex(index + 1);
      setPhase("study");
      setStrokes([]);
      setCheckResult(null);
      setResetSignal((s) => s + 1);
    } else {
      setSelectedGroup(null);
    }
  };

  return (
    <FocusShell
      onCloseClick={() => setSelectedGroup(null)}
      progressPercent={((index + (phase === "write" ? 0.5 : 0)) / activeItems.length) * 100}
      counterLabel={`${index + 1}/${activeItems.length}`}
      centerStage={
        phase === "study" ? (
          <div className="space-y-4">
            {/* Main Kanji Focal Card */}
            <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-center">
              <div className="font-jp text-[68px] leading-none font-bold text-[var(--text-primary)]">
                {kanji.char}
              </div>
              <div className="text-[20px] font-bold text-[var(--accent)] mt-2">
                {kanji.meaningId}
              </div>

              <div className="flex justify-center gap-4 mt-3 text-[12px] text-[var(--text-muted)]">
                <span>On: {kanji.onyomi}</span>
                <span>·</span>
                <span>Kun: {kanji.kunyomi}</span>
              </div>

              {/* Radical breakdown */}
              <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] text-left space-y-2">
                <div className="text-[12px] font-semibold text-[var(--text-muted)] uppercase tracking-wide">
                  Komponen Radikal & Mnemonic
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {kanji.radicals.map((rad, rIdx) => (
                    <span
                      key={rIdx}
                      className="px-2.5 py-1 rounded-[8px] bg-[var(--bg-surface)] text-[12px] font-medium text-[var(--text-primary)]"
                    >
                      <span className="font-jp font-bold mr-1">{rad.symbol}</span>
                      {rad.nameId}
                    </span>
                  ))}
                </div>
                <p className="text-[13px] text-[var(--text-muted)] leading-relaxed">
                  {kanji.mnemonic}
                </p>
              </div>

              {/* Real Vocabulary Context (Jukugo) */}
              <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-left space-y-2">
                <div className="text-[12px] font-semibold text-[var(--text-muted)] uppercase tracking-wide">
                  Kosakata Nyata
                </div>
                {kanji.examples.map((ex, eIdx) => (
                  <button
                    key={eIdx}
                    type="button"
                    onClick={() => speakText(ex.reading, { lang: "ja-JP", rate: 0.95 })}
                    className="w-full px-3 py-2 rounded-[10px] bg-[var(--bg-surface)] flex items-center justify-between text-left cursor-pointer hover:opacity-90"
                  >
                    <div>
                      <span className="font-jp text-[16px] font-bold text-[var(--text-primary)]">
                        {ex.word}
                      </span>
                      <span className="text-[13px] text-[var(--text-muted)] ml-2">
                        ({ex.reading}) — {ex.meaning}
                      </span>
                    </div>
                    <Volume2 className="w-4 h-4 text-[var(--accent)] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="text-center mb-3">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Latihan Tulis Kanji ({kanji.meaningId})
              </div>
              <div className="font-jp text-[44px] leading-tight font-bold text-[var(--text-primary)]">
                {kanji.char}
              </div>
            </div>

            <KanaCanvas
              key={`${kanji.id}-${resetSignal}`}
              strokesGuide={kanji.strokes}
              showGuideDefault={true}
              allowHint={true}
              onStrokesChange={(next) => {
                setStrokes(next);
                if (checkResult && !checkResult.passed) setCheckResult(null);
              }}
            />
          </div>
        )
      }
      thumbZone={
        phase === "study" ? (
          <ActionButton
            onClick={() => {
              setPhase("write");
              setStrokes([]);
              setCheckResult(null);
              setResetSignal((s) => s + 1);
            }}
          >
            Lanjut Latihan Tulis Kanji
          </ActionButton>
        ) : (
          <div className="space-y-3">
            {checkResult ? (
              <div
                className={`p-3 rounded-[12px] text-[13px] font-medium ${
                  checkResult.passed
                    ? "bg-[var(--success-bg)] text-[var(--success)]"
                    : "bg-[var(--error-bg)] text-[var(--error)]"
                }`}
              >
                {checkResult.feedback}
              </div>
            ) : null}

            {!checkResult ? (
              <ActionButton onClick={handleCheckStroke} disabled={strokes.length === 0}>
                Periksa Goresan Kanji
              </ActionButton>
            ) : checkResult.passed ? (
              <ActionButton variant="success" onClick={handleNext}>
                {index + 1 < activeItems.length ? "Kanji Berikutnya" : "Selesai Modul"}
              </ActionButton>
            ) : (
              <ActionButton
                variant="secondary"
                onClick={() => {
                  setCheckResult(null);
                  setResetSignal((s) => s + 1);
                }}
              >
                Coba Tulis Ulang
              </ActionButton>
            )}
          </div>
        )
      }
    />
  );
}
